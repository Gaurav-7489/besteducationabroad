import type { EnquiryKind, FieldName } from "./types";
import * as o from "./options";
import { ANY_TIME, quarterHours } from "./time";

export type FieldDef = {
  name: FieldName;
  label: string;
  type: "text" | "email" | "tel" | "date" | "time" | "zone" | "choice" | "chips" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
  /** Takes the full row on wider screens. */
  wide?: boolean;
  /** Sits under "Add more detail". */
  extra?: boolean;
  maxLength?: number;
};

const name: FieldDef = { name: "name", label: "Full name", type: "text", required: true, wide: true, autoComplete: "name", maxLength: 100 };
const email: FieldDef = { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", maxLength: 254 };
const phone: FieldDef = { name: "phone", label: "Mobile number", type: "tel", required: true, autoComplete: "tel", maxLength: 24 };
const country: FieldDef = { name: "country", label: "Where do you want to study?", type: "choice", options: o.countries, required: true, placeholder: "Choose a country" };
const programme: FieldDef = { name: "programme", label: "Degree programme", type: "choice", options: o.programmeNames, placeholder: "Choose a programme" };
const degree: FieldDef = { name: "degree", label: "Degree level", type: "choice", options: o.degrees, extra: true };
const intake: FieldDef = { name: "intake", label: "Intake", type: "choice", options: o.intakes, extra: true };
const assistance: FieldDef = { name: "assistance", label: "What would you like help with?", type: "chips", options: o.assistance, wide: true, extra: true };
const message: FieldDef = { name: "message", label: "Your message", type: "textarea", wide: true };
const topic: FieldDef = { name: "topic", label: "Topic", type: "choice", options: o.topics, required: true, placeholder: "Choose a topic" };
const method: FieldDef = { name: "method", label: "How should we contact you?", type: "choice", options: o.methods, required: true };
const time: FieldDef = { name: "time", label: "Preferred time", type: "time", options: [ANY_TIME, ...quarterHours], required: true, placeholder: "Choose a time" };
const timezone: FieldDef = { name: "timezone", label: "Your time zone", type: "zone", required: true, placeholder: "Choose a time zone" };
const qualification: FieldDef = { name: "qualification", label: "Highest qualification", type: "choice", options: o.qualifications, required: true };

const study = [name, email, phone, country, programme, message, degree, intake, assistance];

/** Which fields each enquiry asks for, in order. */
export const forms: Record<EnquiryKind, FieldDef[]> = {
  student: study,
  destination: study,
  university: [
    { name: "university", label: "University", type: "choice", options: o.universityNames, required: true, wide: true, placeholder: "Choose a university" },
    name,
    email,
    phone,
    programme,
    { ...intake, extra: false },
    { ...message, label: "Your questions about admission" },
    degree,
    { name: "interests", label: "Academic interests", type: "text", extra: true, maxLength: 160 },
  ],
  consultation: [
    name,
    email,
    phone,
    { ...topic, label: "What would you like to discuss?", wide: true },
    { name: "date", label: "Preferred date", type: "date", hint: "Leave empty if you're not sure." },
    time,
    method,
    timezone,
    message,
    { name: "counsellor", label: "Preferred counsellor", type: "choice", options: o.counsellors, placeholder: "No preference", extra: true, wide: true },
  ],
  expert: [
    { name: "counsellor", label: "Expert", type: "choice", options: o.counsellors, required: true, wide: true },
    name,
    email,
    phone,
    { ...topic, label: "What would you like to discuss?" },
    method,
    message,
  ],
  assessment: [
    name,
    email,
    phone,
    qualification,
    { name: "performance", label: "Marks or grade", type: "text", hint: "For example 78% or 8.1 CGPA", maxLength: 40 },
    country,
    programme,
    { ...message, label: "What should we look at?" },
    { ...degree, label: "Degree you want" },
    intake,
    { name: "language", label: "English test", type: "choice", options: o.languageStatus, extra: true, wide: true },
  ],
  scholarship: [
    name,
    email,
    phone,
    qualification,
    country,
    programme,
    { name: "funding", label: "Funding you need", type: "choice", options: o.funding, required: true },
    { ...message, label: "Your scholarship questions" },
  ],
  visa: [
    name,
    email,
    phone,
    { ...country, label: "Destination country" },
    { name: "stage", label: "Where are you in the process?", type: "choice", options: o.visaStages, required: true },
    { name: "visaNeeds", label: "What would you like help with?", type: "chips", options: o.visaNeeds, wide: true },
    { ...message, label: "Your questions", hint: "Please leave out passport numbers and ID documents." },
  ],
  callback: [
    { ...name },
    { ...phone, label: "Number to call" },
    { ...time, label: "Preferred callback time" },
    { ...topic, label: "What is it about?" },
    timezone,
    message,
  ],
  other: [name, email, phone, { ...message, label: "What are you looking for?", required: true }],
  partnership: [
    { name: "institution", label: "Institution name", type: "text", required: true, wide: true, autoComplete: "organization", maxLength: 140 },
    { name: "institutionCountry", label: "Country", type: "text", required: true, autoComplete: "country-name", maxLength: 60 },
    { name: "designation", label: "Your designation", type: "text", required: true, autoComplete: "organization-title", maxLength: 100 },
    { ...name, label: "Your name" },
    { ...email, label: "Official email" },
    { ...phone, label: "Contact number" },
    { name: "partnership", label: "Partnership interests", type: "chips", options: o.partnershipInterests, wide: true },
    { ...message, label: "What would you like to achieve in India?" },
  ],
};

/** Choices in the "How can we help?" picker. Destination and expert enquiries start from their own cards. */
export const kindChoices: { kind: EnquiryKind; label: string; hint: string }[] = [
  { kind: "student", label: "General admission enquiry", hint: "Countries, programmes and applications" },
  { kind: "university", label: "A specific university", hint: "Ask about one university" },
  { kind: "consultation", label: "Book a consultation", hint: "Request a date and time" },
  { kind: "assessment", label: "Profile assessment", hint: "Have a counsellor review your profile" },
  { kind: "scholarship", label: "Scholarship information", hint: "Funding, scholarships and loans" },
  { kind: "visa", label: "Visa assistance", hint: "Documents, application and travel" },
  { kind: "callback", label: "Request a callback", hint: "We call you" },
  { kind: "partnership", label: "University partnership", hint: "For institutions entering India" },
  { kind: "other", label: "Something else / not sure", hint: "Tell us in your own words" },
];

export const kindTitles: Record<EnquiryKind, string> = {
  student: "Ask about studying abroad",
  destination: "Plan your destination",
  university: "Ask about a university",
  consultation: "Request a consultation",
  expert: "Talk to an expert",
  assessment: "Get your profile assessed",
  scholarship: "Ask about scholarships",
  visa: "Get visa assistance",
  callback: "Request a callback",
  partnership: "Discuss a partnership",
  other: "How can we help?",
};

/** First line of the WhatsApp message and subject of the email. */
export const kindSubjects: Record<EnquiryKind, string> = {
  student: "New Student Enquiry",
  destination: "New Destination Enquiry",
  university: "New University Enquiry",
  consultation: "New Consultation Request",
  expert: "New Expert Consultation Request",
  assessment: "New Profile Assessment Request",
  scholarship: "New Scholarship Enquiry",
  visa: "New Visa Assistance Enquiry",
  callback: "New Callback Request",
  partnership: "New University Partnership",
  other: "New General Enquiry",
};
