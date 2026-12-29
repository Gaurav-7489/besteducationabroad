import { contact } from "../site";

/** Everything here derives from the official contact details in lib/site.ts. */
export const bea = {
  /** International format, digits only, as WhatsApp requires. */
  whatsappNumber: contact.phoneHref.replace(/\D/g, ""),
  phoneDisplay: contact.phoneDisplay,
  phoneHref: contact.phoneHref,
  email: contact.email,
};

export const MESSAGE_LIMIT = 1000;
