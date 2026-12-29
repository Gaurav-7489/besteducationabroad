import { MESSAGE_LIMIT } from "./config";
import { forms, type FieldDef } from "./forms";
import { isZone, TIME } from "./time";
import type { Enquiry, EnquiryKind, FormErrors, FormValues } from "./types";

const EMAIL = /^[^\s@<>(),;:"[\]\\]+@[^\s@.,;:<>()]+(\.[^\s@.,;:<>()]+)+$/;
const PHONE = /^\+?[\d\s().-]+$/;
const MAX_LINES = 20;
const MAX_CHIPS = 20;

/** Drops control and invisible direction characters, which could garble the card or the message. */
const clean = (s: string) => s.replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u202a-\u202e\u2028\u2029\u2060-\u2069\ufeff]/g, " ");

export const singleLine = (s: string) => clean(s).replace(/\s+/g, " ").trim();

/** Keeps paragraphs, but never more than one blank line or an unreasonable number of rows. */
export function multiLine(s: string) {
  const lines = clean(s.replace(/\r\n?/g, "\n"))
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .split("\n");
  return lines.length <= MAX_LINES ? lines.join("\n") : [...lines.slice(0, MAX_LINES - 1), lines.slice(MAX_LINES - 1).filter(Boolean).join(" ")].join("\n");
}

/** Local calendar date as yyyy-mm-dd, the format date inputs use. */
export const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function check(f: FieldDef, value: string, now: Date): string | undefined {
  if (!value) {
    if (!f.required) return;
    return f.type === "choice" || f.type === "zone" ? "Please choose an option." : f.type === "time" ? "Please choose a time." : f.type === "date" ? "Please choose a date." : "Please fill in this field.";
  }
  if (f.type === "email" && !EMAIL.test(value)) return "Check the email address, for example name@example.com.";
  if (f.type === "tel") {
    const digits = value.replace(/\D/g, "").length;
    if (!PHONE.test(value) || digits < 7 || digits > 15) return "Enter a number with 7 to 15 digits. Include the country code if you are outside India.";
  }
  if (f.type === "choice" && !f.options?.includes(value)) return "Please choose an option from the list.";
  if (f.type === "time" && !TIME.test(value)) return "Please choose a time.";
  if (f.type === "zone" && !isZone(value)) return "Please choose a time zone from the list.";
  if (f.type === "date") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) return "Please choose a valid date.";
    if (value < isoDate(now)) return "Please choose today or a later date.";
  }
  const max = f.type === "textarea" ? MESSAGE_LIMIT : f.maxLength;
  if (max && value.length > max) return `Please keep this under ${max} characters.`;
}

/** Runs in the browser and again on the server. Checks format only. A valid number or email is not a verified one, and nothing should say it is. */
export function validate(kind: EnquiryKind, values: FormValues, now = new Date()): { enquiry: Enquiry; errors?: undefined } | { errors: FormErrors; enquiry?: undefined } {
  const errors: FormErrors = {};
  const out: Record<string, unknown> = { kind };
  for (const f of forms[kind]) {
    const raw = values[f.name];
    if (f.type === "chips") {
      out[f.name] = Array.isArray(raw) ? raw.filter((x) => typeof x === "string").map((x) => singleLine(x).slice(0, 80)).filter(Boolean).slice(0, MAX_CHIPS) : [];
      continue;
    }
    const value = typeof raw === "string" ? (f.type === "textarea" ? multiLine(raw) : singleLine(raw)) : "";
    const error = check(f, value, now);
    if (error) errors[f.name] = error;
    else if (value) out[f.name] = value;
  }
  // The registry guarantees that every required field of this kind is present by now.
  return Object.keys(errors).length ? { errors } : { enquiry: out as Enquiry };
}
