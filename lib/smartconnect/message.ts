import type { EnquiryDocument } from "./templates";

/**
 * Stops typed text from switching WhatsApp formatting on (*bold*, _italic_,
 * ~strike~, `code`, > quote). Underscores inside words are left alone because
 * WhatsApp ignores them.
 */
export function plainForWhatsapp(s: string) {
  return s
    .replace(/\*/g, "∗")
    .replace(/~/g, "∼")
    .replace(/`/g, "'")
    .replace(/(?<![\p{L}\p{M}\p{N}])_+|_+(?![\p{L}\p{M}\p{N}])/gu, " ")
    .replace(/^>/gm, "›")
    .replace(/ {2,}/g, " ")
    .trim();
}

/** The short text that goes with the image. Everything else is on the card. Phone and email stay exactly as typed so they can be tapped. */
export function contactLines({ reference, sender }: EnquiryDocument): [label: string, value: string][] {
  return [["Reference", reference], ["Name", sender.name], ["Phone", sender.phone], ...(sender.email ? [["Email", sender.email] as [string, string]] : [])];
}

export const whatsappCaption = (doc: EnquiryDocument) =>
  contactLines(doc)
    .map(([label, value]) => `*${label}:* ${label === "Name" ? plainForWhatsapp(value) : value}`)
    .join("\n");

export const emailSubject = (doc: EnquiryDocument) => `${doc.subject} | ${doc.reference}`;
export const emailBody = (doc: EnquiryDocument) => contactLines(doc).map(([label, value]) => `${label}: ${value}`).join("\n");
