import { bea } from "./config";
import { plainMessage } from "./message";
import type { EnquiryDocument } from "./templates";

// Some desktop mail apps (Outlook on Windows) reject mailto links beyond about 2,000 characters.
const MAILTO_LIMIT = 1900;

export function emailUrl(doc: EnquiryDocument) {
  const base = `mailto:${bea.email}?subject=${encodeURIComponent(`${doc.title}: ${doc.identity.name} (${doc.reference})`)}&body=`;
  const encode = (s: string) => encodeURIComponent(s.replace(/\n/g, "\r\n"));
  const full = plainMessage(doc);
  if (base.length + encode(full).length <= MAILTO_LIMIT) return base + encode(full);
  const ending = "…\n\n(Shortened to fit. The full enquiry is on the attached enquiry card.)";
  const chars = [...full];
  let keep = chars.length;
  while (keep > 0 && base.length + encode(chars.slice(0, keep).join("") + ending).length > MAILTO_LIMIT) keep -= 20;
  return base + encode(chars.slice(0, Math.max(0, keep)).join("") + ending);
}
