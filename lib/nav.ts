// Contact details and menu. In their own file because every page needs them, but not the rest of lib/site.ts.

export const contact = {
  phoneDisplay: "+91-966-771-6185",
  phoneHref: "tel:+919667716185",
  email: "info@besteducationabroad.in",
  whatsapp: "https://wa.me/919667716185",
  address: "First Floor, Enkay Tower, Plot No. B B1, Vanijya Nikunj, Udyog Vihar Phase V, Gurugram, Haryana, India 122016",
  city: "Gurugram, Haryana, India",
};

const mapQuery = encodeURIComponent("Enkay Tower, Vanijya Nikunj, Udyog Vihar Phase V, Gurugram, Haryana 122016");
export const maps = {
  open: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  embed: `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`,
};

export const socials = {
  instagram: "https://www.instagram.com/besteducationabroad?igsh=eTJ2Ym53OXJkOGk0",
  facebook: "https://www.facebook.com/BestEducationAbroad",
  youtube: "https://youtube.com/@besteducationabroad9314",
  whatsapp: contact.whatsapp,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/for-students", label: "Study" },
  { href: "/destination", label: "Destination" },
  { href: "/contact-us", label: "Contact" },
  { href: "/blogs", label: "Blogs" },
];
/** Shown as a highlighted item after the main menu. */
export const findOut = { href: "/find-out", label: "Find Out" };
/** The page for institutions: linked from the utility bar, the hero and the footer. */
export const forUniversities = { href: "/go-global", label: "For Universities" };
