import { contact } from "../site";

/** Everything here derives from the official contact details in lib/site.ts. */
export const bea = {
  /** International format, digits only, as wa.me requires. */
  whatsappNumber: contact.phoneHref.replace(/\D/g, ""),
  phoneDisplay: contact.phoneDisplay,
  phoneHref: contact.phoneHref,
  email: contact.email,
  website: "besteducationabroad.in",
};

export const MESSAGE_LIMIT = 1000;

export const PRIVACY_NOTE =
  "Your enquiry card is made on your device. When you choose to share it, your information goes to the app you pick.";
