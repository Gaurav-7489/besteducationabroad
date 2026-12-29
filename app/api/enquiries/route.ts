import { after } from "next/server";
import { CARD_LIMIT } from "@/lib/smartconnect/config";
import { deliver } from "@/lib/smartconnect/delivery/deliver";
import { isCard } from "@/lib/smartconnect/delivery/png";
import { forms } from "@/lib/smartconnect/forms";
import { TOKEN } from "@/lib/smartconnect/reference";
import { buildDocument } from "@/lib/smartconnect/templates";
import type { EnquiryKind, FormValues } from "@/lib/smartconnect/types";
import { validate } from "@/lib/smartconnect/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Basic per-IP limit (per server instance): 10 submissions / 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const times = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  times.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, times);
  return times.length > 10;
}

/** Browsers always send Origin with a POST, so anything else isn't our form. */
function sameSite(req: Request) {
  try {
    return new URL(req.headers.get("origin") ?? "").host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

const refuse = (status: number, error: string) => Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Takes a finished enquiry (details plus the card drawn in the browser), checks
 * it again and sends it to BEA. Recipients come from server settings only.
 */
export async function POST(req: Request) {
  if (!sameSite(req)) return refuse(403, "forbidden");
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "anon";
  if (limited(ip)) return refuse(429, "too_many");
  const length = Number(req.headers.get("content-length"));
  if (!length) return refuse(411, "length_required");
  if (length > CARD_LIMIT + 64 * 1024) return refuse(413, "too_large");

  let input: { kind?: unknown; values?: unknown; token?: unknown; website?: unknown };
  let card: FormDataEntryValue | null;
  try {
    const form = await req.formData();
    card = form.get("card");
    input = JSON.parse(String(form.get("enquiry")));
  } catch {
    return refuse(400, "invalid_request");
  }
  const { kind, values, token, website } = input ?? {};
  // "website" is a field people never see. Only form-filling bots complete it.
  if (website || typeof kind !== "string" || !Object.hasOwn(forms, kind) || !values || typeof values !== "object" || typeof token !== "string" || !TOKEN.test(token)) return refuse(400, "invalid_request");

  // The visitor's "today" can be up to 12 hours behind the server's.
  const now = new Date();
  const { enquiry } = validate(kind as EnquiryKind, values as FormValues, new Date(now.getTime() - 12 * 60 * 60_000));
  if (!enquiry) return refuse(422, "invalid_enquiry");

  if (!(card instanceof File) || card.size > CARD_LIMIT) return refuse(422, "invalid_image");
  const png = new Uint8Array(await card.arrayBuffer());
  if (!isCard(png)) return refuse(422, "invalid_image");

  const doc = buildDocument(enquiry, { token, createdAt: now, source: "" });
  const { submitted, done } = deliver(doc, png);
  // The visitor hears back once one channel has the enquiry; the other finishes behind the scenes.
  after(done);
  if (!(await submitted)) return refuse(502, "not_delivered");
  return Response.json({ reference: doc.reference }, { headers: { "Cache-Control": "no-store" } });
}
