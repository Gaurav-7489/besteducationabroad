import { contact } from "../site";

/** Everything here derives from the official contact details in lib/site.ts. */
export const bea = {
  /** International format, digits only, as WhatsApp requires. */
  whatsappNumber: contact.phoneHref.replace(/\D/g, ""),
  phoneDisplay: contact.phoneDisplay,
  phoneHref: contact.phoneHref,
  email: contact.email,
  website: "besteducationabroad.in",
};

export const MESSAGE_LIMIT = 1000;
/** Largest card accepted. WhatsApp takes images up to 5 MB and Vercel request bodies up to 4.5 MB. */
export const CARD_LIMIT = 4 * 1024 * 1024;

export const PRIVACY_NOTE = "Your details go to Best Education Abroad by email and WhatsApp so we can reply. You won't be added to any mailing list.";
