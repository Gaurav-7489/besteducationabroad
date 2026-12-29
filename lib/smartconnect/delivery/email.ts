import { bea } from "../config";
import { emailBody, emailSubject } from "../message";
import type { EnquiryDocument } from "../templates";
import { post, type Outcome } from "./outcome";

/**
 * Sends the card to BEA through Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email).
 * The idempotency key makes repeats safe: Resend sends one email per key within 24 hours.
 */
export async function sendEmail(doc: EnquiryDocument, png: Uint8Array): Promise<Outcome> {
  const key = process.env.EMAIL_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { status: "not_configured", reason: `${key ? "EMAIL_FROM" : "EMAIL_API_KEY"} is not set` };

  const res = await post(
    "https://api.resend.com/emails",
    key,
    {
      from,
      to: [process.env.BEA_ENQUIRY_EMAIL || bea.email],
      ...(doc.sender.email ? { reply_to: doc.sender.email } : {}),
      subject: emailSubject(doc),
      text: emailBody(doc),
      attachments: [{ filename: doc.fileName, content: Buffer.from(png).toString("base64"), content_type: "image/png" }],
    },
    { "Idempotency-Key": `enquiry/${doc.reference}` },
  );
  if (res.ok) return typeof res.body.id === "string" ? { status: "accepted", id: res.body.id } : { status: "unknown", reason: "no id in reply" };
  if (!("body" in res)) return { status: "failed", reason: res.reason, retry: true };
  const name = typeof res.body.name === "string" ? res.body.name : "";
  // A used-up daily or monthly quota won't recover within this request.
  const retry = res.status >= 500 || name === "rate_limit_exceeded" || name === "concurrent_idempotent_requests";
  return { status: "failed", reason: `${res.status} ${name}`.trim(), retry };
}
