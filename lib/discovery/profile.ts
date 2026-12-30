import { destinations } from "../site";
import type { FieldKey, Level } from "./types";

export type Education = "class10" | "class12-now" | "class12" | "diploma" | "bachelor-now" | "bachelor" | "master";
export type Subject = "pcm" | "pcb" | "commerce" | "humanities" | "business" | "engineering" | "it" | "health" | "other";
export type Grading = "percent" | "cgpa10" | "gpa4";
export type English = "passed" | "booked" | "medium" | "none";
export type Aid = "need" | "nice" | "no";

/** What a student tells the tools about themselves. No names, contact details or documents, ever. */
export type Profile = {
  education?: Education;
  subject?: Subject;
  marks?: number;
  grading?: Grading;
  year?: number;
  level?: Level;
  field?: FieldKey;
  destination?: string;
  intake?: string;
  /** Per year, tuition and living together, in rupees. */
  budgetInr?: number;
  english?: English;
  ielts?: number;
  aid?: Aid;
};

type Option<T extends string> = { value: T; label: string; short?: string };
export const educationOptions: Option<Education>[] = [
  { value: "class10", label: "Class 10" }, { value: "class12-now", label: "In Class 12 now" }, { value: "class12", label: "Class 12 finished" },
  { value: "diploma", label: "Diploma after school" }, { value: "bachelor-now", label: "In a Bachelor's now" }, { value: "bachelor", label: "Bachelor's finished" }, { value: "master", label: "Master's finished" },
];
export const subjectOptions: Option<Subject>[] = [
  { value: "pcm", label: "Science with Maths" }, { value: "pcb", label: "Science with Biology" }, { value: "commerce", label: "Commerce" }, { value: "humanities", label: "Arts and Humanities" },
  { value: "business", label: "Business degree" }, { value: "engineering", label: "Engineering" }, { value: "it", label: "Computer Science or IT" }, { value: "health", label: "Nursing or Health" }, { value: "other", label: "Something else" },
];
export const gradingOptions: Option<Grading>[] = [{ value: "percent", label: "Percentage" }, { value: "cgpa10", label: "CGPA out of 10" }, { value: "gpa4", label: "GPA out of 4" }];
export const levelOptions: Option<Level>[] = [{ value: "bachelor", label: "Bachelor's degree", short: "Bachelor's" }, { value: "master", label: "Master's degree", short: "Master's" }, { value: "diploma", label: "Diploma or certificate", short: "Diploma" }];
export const fieldOptions: Option<FieldKey>[] = [
  { value: "computing", label: "Computer Science and AI" }, { value: "engineering", label: "Engineering" }, { value: "automation", label: "Automation and Robotics" }, { value: "business", label: "Business" },
  { value: "health", label: "Healthcare and Nursing" }, { value: "environment", label: "Environmental Studies" }, { value: "tourism", label: "Tourism and Outdoors" }, { value: "other", label: "Other fields" },
];
export const englishOptions: Option<English>[] = [
  { value: "passed", label: "I have a test result" }, { value: "booked", label: "I'm preparing for a test" }, { value: "medium", label: "I studied in English, no test" }, { value: "none", label: "Not started" },
];
export const aidOptions: Option<Aid>[] = [{ value: "need", label: "I need one" }, { value: "nice", label: "It would help" }, { value: "no", label: "Not needed" }];
export const destinationOptions = destinations.map((d) => ({ value: d.slug, label: d.country }));

/** The next few autumn and spring starts from today. */
export function intakeOptions(now = new Date()): Option<string>[] {
  const y = now.getFullYear();
  const all = [y, y + 1, y + 2].flatMap((n) => [{ value: `spring-${n}`, label: `Spring ${n}`, end: new Date(n, 1, 1) }, { value: `autumn-${n}`, label: `Autumn ${n}`, end: new Date(n, 8, 1) }]);
  return all.filter((o) => o.end > now).slice(0, 4).map(({ value, label }) => ({ value, label }));
}
export const intakeLabel = (v: string) => v.replace(/^(\w)(\w+)-(\d+)$/, (_, a: string, b: string, c: string) => `${a.toUpperCase()}${b} ${c}`);

export const maxMarks: Record<Grading, number> = { percent: 100, cgpa10: 10, gpa4: 4 };
export const labelOf = <T extends string>(options: Option<T>[], v?: T) => options.find((o) => o.value === v)?.label;

const oneOf = <T extends string>(options: Option<T>[], v: unknown) => (options.some((o) => o.value === v) ? (v as T) : undefined);
const inRange = (v: unknown, min: number, max: number) => (typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : undefined);

/** Accepts anything (old storage, a hand-edited value) and keeps only what is valid. */
export function cleanProfile(raw: unknown): Profile {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const grading = oneOf(gradingOptions, r.grading);
  const p: Profile = {
    education: oneOf(educationOptions, r.education), subject: oneOf(subjectOptions, r.subject), grading, marks: inRange(r.marks, 0, maxMarks[grading ?? "percent"]),
    year: inRange(r.year, 1980, 2040), level: oneOf(levelOptions, r.level), field: oneOf(fieldOptions, r.field), destination: oneOf(destinationOptions, r.destination),
    intake: typeof r.intake === "string" && /^(spring|autumn)-20\d\d$/.test(r.intake) ? r.intake : undefined,
    budgetInr: inRange(r.budgetInr, 1, 1e9), english: oneOf(englishOptions, r.english), ielts: inRange(r.ielts, 0, 9), aid: oneOf(aidOptions, r.aid),
  };
  return Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined));
}

/** The short lines shown in "My preferences". */
export function profileSummary(p: Profile): string[] {
  return [
    labelOf(levelOptions, p.level), labelOf(fieldOptions, p.field), destinationOptions.find((d) => d.value === p.destination)?.label, p.intake && intakeLabel(p.intake),
    p.budgetInr && `₹${p.budgetInr.toLocaleString("en-IN")} a year`,
  ].filter((x): x is string => !!x);
}
