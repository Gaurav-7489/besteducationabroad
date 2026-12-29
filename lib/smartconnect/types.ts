/**
 * SmartConnect domain types. An enquiry is what the visitor filled in; an
 * EnquiryDocument (see templates.ts) is what gets drawn, written out as text
 * and read by screen readers.
 */
type Person = { name: string; email: string; phone: string };
type Studies = { programme?: string; degree?: string; intake?: string };

export type Enquiry =
  | ({ kind: "student"; country: string; assistance: string[]; message?: string } & Person & Studies)
  | ({ kind: "destination"; country: string; assistance: string[]; message?: string } & Person & Studies)
  | ({ kind: "university"; university: string; interests?: string; message?: string } & Person & Studies)
  | ({ kind: "consultation"; topic: string; counsellor?: string; date: string; time: string; timezone?: string; method: string; message?: string } & Person)
  | ({ kind: "expert"; counsellor: string; topic: string; method: string; message?: string } & Person)
  | ({
      kind: "assessment";
      qualification: string;
      performance?: string;
      country: string;
      language?: string;
      message?: string;
    } & Person &
      Studies)
  | ({ kind: "scholarship"; qualification: string; country: string; programme?: string; funding: string; message?: string } & Person)
  | ({ kind: "visa"; country: string; stage: string; visaNeeds: string[]; message?: string } & Person)
  | { kind: "callback"; name: string; phone: string; time: string; timezone?: string; topic: string; message?: string }
  | ({
      kind: "partnership";
      institution: string;
      institutionCountry: string;
      designation: string;
      partnership: string[];
      message?: string;
    } & Person);

export type EnquiryKind = Enquiry["kind"];
export type EnquiryOf<K extends EnquiryKind> = Extract<Enquiry, { kind: K }>;

type KeysOf<T> = T extends unknown ? keyof T : never;
/** Every field any enquiry can hold (minus the discriminant). */
export type FieldName = Exclude<KeysOf<Enquiry>, "kind">;
export type ListField = "assistance" | "visaNeeds" | "partnership";

/** Raw form state: text for every field, lists for the multi-selects. */
export type FormValues = Partial<Record<Exclude<FieldName, ListField>, string> & Record<ListField, string[]>>;
export type FormErrors = Partial<Record<FieldName, string>>;

/** Facts about the document itself, fixed when the review opens. */
export type EnquiryMeta = { token: string; createdAt: Date; source: string };

/** What a button, card or form hands over when it opens SmartConnect. */
export type EnquiryRequest = {
  kind: EnquiryKind;
  /** Context known from where the visitor clicked. Always editable. */
  values?: FormValues;
  /** Readable name of the page or section, e.g. "Destinations page". */
  source?: string;
  /** "review" skips the form because the page's own form was already valid. */
  step?: "form" | "review";
  /** The page's own form is still on screen, so "Edit details" returns to it. */
  inline?: boolean;
};
