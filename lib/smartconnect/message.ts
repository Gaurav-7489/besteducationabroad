import { bea } from "./config";
import { forms, kindSubjects } from "./forms";
import type { Enquiry, FieldName } from "./types";
import { ANY_TIME, formatDay, parseDay, zoneLabel } from "./time";
import { whatsappUrl } from "./whatsapp";

const labels: Record<Exclude<FieldName, "timezone">, string> = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  institution: "Institution",
  institutionCountry: "Country",
  designation: "Designation",
  partnership: "Interested in",
  country: "Destination",
  university: "University",
  programme: "Programme",
  degree: "Degree",
  intake: "Intake",
  interests: "Academic interests",
  qualification: "Qualification",
  performance: "Marks",
  language: "English test",
  funding: "Funding",
  stage: "Visa stage",
  counsellor: "Counsellor",
  topic: "Topic",
  date: "Date",
  time: "Time",
  method: "Contact by",
  assistance: "Help with",
  visaNeeds: "Help with",
  message: "Message",
};
const order = Object.keys(labels) as (keyof typeof labels)[];

/** Stops typed text from switching WhatsApp's *bold*, _italic_, ~strike~ and `code` on. */
export const plainForWhatsapp = (s: string) =>
  s
    .replace(/\*/g, "∗")
    .replace(/~/g, "∼")
    .replace(/`/g, "'")
    .replace(/(?<![\p{L}\p{M}\p{N}])_+|_+(?![\p{L}\p{M}\p{N}])/gu, " ")
    .replace(/ {2,}/g, " ")
    .trim();

/** What the visitor filled in, one short line each. Anything left empty is left out. */
export function details(enquiry: Enquiry): [label: string, value: string][] {
  const e = enquiry as Partial<Record<FieldName, string | string[]>>;
  const asked = new Set(forms[enquiry.kind].map((f) => f.name));
  const day = typeof e.date === "string" ? parseDay(e.date) : new Date();
  return order.flatMap((name): [string, string][] => {
    const raw = asked.has(name) ? e[name] : undefined;
    if (!raw?.length) return [];
    let value = Array.isArray(raw) ? raw.join(", ") : raw;
    if (name === "date") value = formatDay(day);
    if (name === "time" && value !== ANY_TIME && typeof e.timezone === "string") value += `, ${zoneLabel(e.timezone, day)}`;
    return [[labels[name], value]];
  });
}

export const enquiryWhatsappUrl = (e: Enquiry) =>
  whatsappUrl(`*${kindSubjects[e.kind]}*\n\n${details(e).map(([label, value]) => `*${label}:* ${label === "Email" ? value : plainForWhatsapp(value)}`).join("\n")}`);

const emailText = (e: Enquiry) => details(e).map(([label, value]) => `${label}: ${value}`).join("\n");
export const enquiryText = (e: Enquiry) => `${kindSubjects[e.kind]}\n\n${emailText(e)}`;
const subject = (e: Enquiry) => `${kindSubjects[e.kind]}: ${e.name}`;

// Some desktop mail apps refuse longer links.
const MAILTO_LIMIT = 1900;
export function enquiryMailto(e: Enquiry) {
  const base = `mailto:${bea.email}?subject=${encodeURIComponent(subject(e))}&body=`;
  const encode = (s: string) => encodeURIComponent(s.replace(/\n/g, "\r\n"));
  const chars = [...emailText(e)];
  if (base.length + encode(chars.join("")).length <= MAILTO_LIMIT) return base + encode(chars.join(""));
  const ending = "... (shortened to fit)";
  while (chars.length && base.length + encode(chars.join("") + ending).length > MAILTO_LIMIT) chars.length = Math.max(0, chars.length - 10);
  return base + encode(chars.join("") + ending);
}

/** For computers without a mail app. */
export const enquiryGmailUrl = (e: Enquiry) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${bea.email}&su=${encodeURIComponent(subject(e))}&body=${encodeURIComponent(emailText(e))}`;
