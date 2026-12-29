import { createToken } from "./reference";
import { buildDocument } from "./templates";
import type { EnquiryKind, FormValues } from "./types";
import { validate } from "./validation";

export type Sent = { reference: string; card: File };

// Kept until the same details have gone through, so trying again repeats the
// same enquiry (same reference, same image) instead of creating a second one.
let pending: { key: string; token: string; card: File; reference: string } | undefined;

/**
 * Draws the card and hands it to the server, which emails and WhatsApps it to
 * BEA. Resolves only when a provider has accepted it; throws otherwise.
 */
export async function submitEnquiry(kind: EnquiryKind, values: FormValues, source: string, website: string): Promise<Sent> {
  const { enquiry } = validate(kind, values);
  if (!enquiry) throw new Error("invalid");
  const key = JSON.stringify([enquiry, source]);
  if (pending?.key !== key) {
    const { renderCard } = await import("./card/render");
    const token = createToken();
    const doc = buildDocument(enquiry, { token, createdAt: new Date(), source });
    pending = { key, token, card: await renderCard(doc), reference: doc.reference };
  }
  const { token, card, reference } = pending;

  const body = new FormData();
  body.set("enquiry", JSON.stringify({ kind, values: enquiry, token, website }));
  body.set("card", card);
  const res = await fetch("/api/enquiries", { method: "POST", body, signal: AbortSignal.timeout(70_000) });
  const reply = (await res.json().catch(() => ({}))) as { reference?: string };
  if (!res.ok || reply.reference !== reference) throw new Error(`Submission failed (${res.status})`);
  pending = undefined;
  return { reference, card };
}
