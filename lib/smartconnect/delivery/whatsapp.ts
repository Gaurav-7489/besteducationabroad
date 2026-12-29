import { bea } from "../config";
import { contactLines, plainForWhatsapp, whatsappCaption } from "../message";
import type { EnquiryDocument } from "../templates";
import { post, type NoReply, type Outcome, type Reply } from "./outcome";

/** Meta's codes for "too fast, try later". The message was refused, so repeating it is safe. */
const THROTTLED = new Set([4, 80007, 130429, 131056]);

function failure(step: string, res: Reply | NoReply): { reason: string; throttled: boolean } {
  if (!("body" in res)) return { reason: `${step}: ${res.reason}`, throttled: false };
  const code = (res.body.error as { code?: number } | undefined)?.code;
  return { reason: `${step}: ${res.status}${code ? ` code ${code}` : ""}`, throttled: res.status === 429 || (code !== undefined && THROTTLED.has(code)) };
}

/**
 * Sends the card to BEA through Meta's official WhatsApp Cloud API: upload the
 * PNG, then send it as a real image message.
 *
 * Without WHATSAPP_TEMPLATE_NAME it is an image with a caption, which Meta only
 * delivers while BEA has written to the sending number in the last 24 hours.
 * With it, the approved image template is used, which is charged per message.
 */
export async function sendWhatsapp(doc: EnquiryDocument, png: Uint8Array): Promise<Outcome> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) return { status: "not_configured", reason: `${token ? "WHATSAPP_PHONE_NUMBER_ID" : "WHATSAPP_ACCESS_TOKEN"} is not set` };
  const base = `https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION || "v27.0"}/${phoneId}`;

  const form = new FormData();
  form.set("messaging_product", "whatsapp");
  form.set("type", "image/png");
  form.set("file", new Blob([png as Uint8Array<ArrayBuffer>], { type: "image/png" }), doc.fileName);
  const upload = await post(`${base}/media`, token, form);
  const mediaId = "body" in upload && upload.ok ? upload.body.id : undefined;
  if (typeof mediaId !== "string") {
    // Nothing reaches anyone's phone at this stage, so repeating it is always safe.
    const f = failure("upload", upload);
    return { status: "failed", reason: f.reason, retry: f.throttled || upload.status === 0 || upload.status >= 500 };
  }

  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  const content = template
    ? {
        type: "template",
        template: {
          // Meta templates can't leave a line out, so enquiries without an email use their own.
          name: doc.sender.email ? template : `${template}_no_email`,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en" },
          components: [
            { type: "header", parameters: [{ type: "image", image: { id: mediaId } }] },
            { type: "body", parameters: contactLines(doc).map(([label, value]) => ({ type: "text", text: label === "Name" ? plainForWhatsapp(value) : value })) },
          ],
        },
      }
    : { type: "image", image: { id: mediaId, caption: whatsappCaption(doc) } };

  const sent = await post(`${base}/messages`, token, {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: (process.env.BEA_WHATSAPP_RECIPIENT || bea.whatsappNumber).replace(/\D/g, ""),
    // Comes back in delivery updates, so they can be matched to the enquiry without storing anything.
    biz_opaque_callback_data: doc.reference,
    ...content,
  });
  if (sent.ok) {
    const id = (sent.body.messages as { id?: string }[] | undefined)?.[0]?.id;
    return id ? { status: "accepted", id } : { status: "unknown", reason: "no id in reply" };
  }
  const f = failure("message", sent);
  // WhatsApp has no idempotency key. If the answer got lost, a repeat could arrive twice.
  if ((sent.status === 0 && !("neverSent" in sent && sent.neverSent)) || sent.status >= 500) return { status: "unknown", reason: f.reason };
  return { status: "failed", reason: f.reason, retry: f.throttled || sent.status === 0 };
}
