import { createHmac, timingSafeEqual } from "node:crypto";
import { logDelivery } from "@/lib/smartconnect/delivery/deliver";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Meta calls this once, when the webhook is added in the app dashboard. */
export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const token = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN;
  if (!token || q.get("hub.mode") !== "subscribe" || q.get("hub.verify_token") !== token) return new Response(null, { status: 403 });
  return new Response(q.get("hub.challenge") ?? "", { headers: { "Content-Type": "text/plain" } });
}

type Status = { id?: string; status?: string; biz_opaque_callback_data?: string; errors?: { code?: number }[] };
type Payload = { entry?: { changes?: { value?: { statuses?: Status[] } }[] }[] };

/** Delivery updates from Meta: the only proof that a card really arrived, or that it was refused after being accepted. */
export async function POST(req: Request) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret) return new Response(null, { status: 404 });
  const body = await req.text();
  if (!same(req.headers.get("x-hub-signature-256") ?? "", `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`)) return new Response(null, { status: 401 });

  let payload: Payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }
  const statuses = (payload.entry ?? []).flatMap((e) => e.changes ?? []).flatMap((c) => c.value?.statuses ?? []);
  for (const s of statuses) {
    // Only our own references, so nothing else can end up in the logs.
    const reference = /^BEA-[A-Z]{3}-[A-Z0-9]{6}$/.test(s.biz_opaque_callback_data ?? "") ? s.biz_opaque_callback_data! : "unknown";
    if (s.status === "delivered") logDelivery(reference, "whatsapp", { status: "delivered", id: s.id });
    if (s.status === "failed") logDelivery(reference, "whatsapp", { status: "failed", id: s.id, reason: `delivery: code ${s.errors?.[0]?.code ?? "none"}` });
  }
  return new Response(null, { status: 200 });
}
