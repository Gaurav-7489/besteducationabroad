import { bea } from "./config";

/** Opens the official BEA chat, with text ready to send if given. wa.me cannot attach files. */
export const whatsappUrl = (text?: string) => `https://wa.me/${bea.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Opening line for the general WhatsApp buttons, so BEA knows what the chat is about. */
export const whatsappHello = (about?: string) => whatsappUrl(`Hello BEA, I'm on your website and ${about ? `would like to ask about ${about}` : "have a question"}.`);

/** Request for email updates. The visitor sends it themselves; nothing is subscribed by the site. */
export const updatesUrl = (email: string) =>
  whatsappUrl(`*BEST EDUCATION ABROAD*\n*EDUCATION UPDATES REQUEST*\n\nEmail: ${email}\n\nPlease send me intake and scholarship updates by email.`);
