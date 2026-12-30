export type Level = "bachelor" | "master" | "diploma";
export type FieldKey = "computing" | "engineering" | "business" | "health" | "automation" | "environment" | "tourism" | "other";
export type Currency = "EUR" | "JPY" | "CAD" | "GBP";

/** Where a figure comes from and the day BEA last checked it. */
export type Source = { label: string; url: string; checked: string };

export type Fee = { level: Level; label?: string; amount: number; max?: number; currency: Currency; note?: string; source: Source };

/** An application window. `to` is inclusive. */
export type Window = { name: string; from: string; to: string; source: Source };

/** Entry rules an institution publishes. Anything left out is not confirmed and is shown that way. */
export type EntryRules = {
  level: Level;
  /** Education the student must hold: finished Class 12, or a bachelor's degree. */
  needs: "class12" | "diploma-or-degree" | "bachelor";
  text: string;
  /** Lowest Class 12 percentage, when the institution states one for Indian applicants. */
  minPercent?: number;
  ielts?: number;
  englishText?: string;
  /** Steps that a rule check can't answer: interviews, entrance exams, subject requirements. */
  alsoAsked?: string[];
  source: Source;
};

/** recommended / listed: in BEA's own list. general: a public listing BEA adds for orientation, with no relationship implied. */
export type Relation = "recommended" | "listed" | "general";
export type Kind = "University" | "University of applied sciences" | "College" | "Professional institute";

export type Institution = {
  slug: string;
  name: string;
  country: string;
  destination: string;
  relation: Relation;
  kind: Kind;
  note: string;
  logo?: string;
  city?: string;
  about: string;
  website?: string;
  levels: Level[];
  fields: FieldKey[];
  fees: Fee[];
  feeNote?: string;
  rules: EntryRules[];
  windows: Window[];
};

/** official: on the institution's own site. bea: told to BEA, exact title and details still to be confirmed. */
export type Programme = {
  id: string;
  institution: string;
  title: string;
  level: Level;
  field: FieldKey;
  years?: number;
  credits?: number;
  city?: string;
  status: "official" | "bea";
  note?: string;
  fee?: Fee;
  source?: Source;
};

export type Scholarship = {
  id: string;
  name: string;
  destination: string;
  /** Institution slugs; empty when it isn't tied to one of BEA's institutions. */
  institutions: string[];
  by: string;
  levels: Level[];
  amount: string;
  /** What the budget tool can apply. Only set when the published rule is a plain percentage or amount. */
  saving?: { percent?: number; amount?: number; when: "first" | "later" | "first-two" | "every" };
  eligibility: string;
  deadline: string;
  source: Source;
};

export type Guide = {
  destination: string;
  country: string;
  intro: string;
  system: string;
  institutions: string;
  accommodation: string;
  lifestyle: string;
  career: string;
  apply: string[];
  /** Monthly living figure used by a government body or the national student service. */
  living?: { monthly: number; max?: number; currency: Currency; text: string; source: Source };
  tuition: string;
  resources: { label: string; url: string }[];
};
