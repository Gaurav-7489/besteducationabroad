import { contact, destinations, destinationServices, programmes, studentServices, universities, universityServices } from "@/lib/site";

/**
 * Instant, free, on-device answers from the site's own data. Used when the AI
 * service isn't configured or can't be reached, so the assistant always replies.
 */
const has = (q: string, ...words: string[]) => words.some((w) => q.includes(w));

function uniList(country: string) {
  const all = universities.filter((u) => u.country === country);
  const list = all.slice(0, 10);
  const link = `/destination/${destinations.find((d) => d.country === country)?.slug}`;
  if (!all.length) return `BEA can help you plan ${country}: programme selection, eligibility and applications. See [${country}](${link}) or search in [Find Out](/find-out).`;
  return `${all.length} universit${all.length === 1 ? "y" : "ies"} in ${country}:\n${list
    .map((u) => `- ${u.name}${u.recommended ? " (recommended)" : ""}`)
    .join("\n")}${all.length > list.length ? `\n- and ${all.length - list.length} more` : ""}\n\nSee them on the [${country} page](${link}).`;
}

export function localAnswer(input: string): string {
  const q = input.toLowerCase();

  if (has(q, "whatsapp", "call", "phone", "contact", "email", "number", "address", "office", "reach", "talk"))
    return `You can reach a BEA counsellor on WhatsApp or phone ${contact.phoneDisplay}, by email at ${contact.email}, or through the form on [Contact](/contact-us). The office is in ${contact.address}.`;

  for (const c of destinations.map((d) => d.country)) if (new RegExp(`\\b${c.toLowerCase()}\\b`).test(q)) {
    if (c === "Finland" && has(q, "engineer")) return `Finland is a great choice for engineering: Bachelor's and Master's in fields like Automation, IT, Data Sciences, Mechatronics, AI and Mechanical Engineering. WhatsApp "FINLAND" to ${contact.phoneDisplay} for a free profile assessment, or see [Degree programmes](/#programmes).`;
    if (c === "Finland" && has(q, "fee")) return `An application fee has been introduced in Finland for the 2026–27 intake. For exact amounts for your programme, ask a counsellor on [Contact](/contact-us) or WhatsApp ${contact.phoneDisplay}.`;
    return uniList(c);
  }

  if (has(q, "our university", "our institution", "institution", "recruit", "india market", "represent", "go global", "partner with", "market development"))
    return `For universities, BEA builds your India market: ${universityServices.join(", ")}. See [For Universities](/go-global).`;

  if (has(q, "universit", "college", "partner"))
    return `BEA works with ${universities.length} universities across ${new Set(universities.map((u) => u.country)).size} countries. Finland is the main focus: BEA recommends Haaga-Helia, SeAMK, Lapland AMK, Humak, Satakunta UAS and the University of Turku, among others. Browse them on the [home page](/#universities) or by country on [Destinations](/destination).`;

  if (has(q, "programme", "program", "course", "degree", "mba", "bba", "nursing", "engineering", "diploma", "bachelor", "master"))
    return `Degree programmes include:\n${programmes.map((p) => `- ${p.title}`).join("\n")}\n\nTap any of them on [Degree programmes](/#programmes) for the full list.`;

  if (has(q, "visa", "scholarship", "fee", "cost", "deadline", "intake", "eligib", "ielts", "apply", "admission", "accommodation", "housing"))
    return `BEA helps with every step: ${destinationServices.slice(0, 8).join(", ")} and more. Admissions are open for the 2026 and 2027 intakes. For exact fees, deadlines or visa questions, a counsellor can check your profile for free: [Contact](/contact-us) or WhatsApp ${contact.phoneDisplay}.`;

  if (has(q, "student", "help", "service", "support", "guidance", "counsel"))
    return `For students, BEA offers ${studentServices.map((s) => s.toLowerCase()).join(", ")}. See [Study](/for-students), search courses in [Find Out](/find-out) or get a free eligibility assessment on [Contact](/contact-us).`;

  if (has(q, "blog", "article", "news"))
    return `You'll find guides on studying in Finland, Japan and more on the [Blog](/blogs).`;

  if (/\b(hi|hello|hey|namaste|hii+)\b/.test(q))
    return `Hi! I can help you choose a country, university or programme, or connect you with a counsellor. What would you like to know?`;

  return `I can help with study destinations, universities, degree programmes and BEA's services. For a personal answer, a counsellor is one tap away on WhatsApp ${contact.phoneDisplay} or [Contact](/contact-us).`;
}
