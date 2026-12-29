import { team, universities } from "../site";
import { NOT_SURE, OTHER_PROGRAMME, visaStages } from "./options";
import type { Enquiry, EnquiryKind, EnquiryMeta, EnquiryOf } from "./types";

/**
 * Template registry. Each enquiry kind turns into one EnquiryDocument, and the
 * card, the WhatsApp text, the email and the screen-reader version are all
 * made from that document. To add a template, see docs/smartconnect/README.md.
 */
export type Field = { label: string; value: string };

export type Block =
  | { type: "place"; label: string; country: string }
  | { type: "programme"; label: string; programme?: string; details: Field[] }
  | { type: "university"; label: string; name: string; country?: string; logo?: string }
  | { type: "person"; label: string; name: string; role?: string }
  | { type: "schedule"; date?: string; time: string; timezone?: string }
  | { type: "steps"; label: string; steps: string[]; current: string }
  | { type: "highlight"; label: string; value: string }
  | { type: "rows"; items: Field[] }
  | { type: "tags"; items: string[] }
  | { type: "text"; text: string };

export type Section = { heading: string; blocks: Block[]; note?: string };

/** Header treatments. All share the same grid, type and footer. */
export type Look = "profile" | "destination" | "institution" | "ticket" | "report" | "compact";

export type EnquiryDocument = {
  look: Look;
  reference: string;
  fileName: string;
  title: string;
  subtitle: string;
  /** Short line under the title: what this is, and for when. */
  strap: string;
  textHeading: string;
  textClosing: string;
  identityHeading: string;
  identity: { name: string; role: string; country?: string };
  contacts: Field[];
  /** Flag shown in the header of destination cards. */
  country?: string;
  sections: Section[];
  createdAt: Date;
  source: string;
};

type Template<E> = {
  /** Three-letter code in the reference, e.g. BEA-STU-A7K92P. */
  code: string;
  /** Middle of the file name, e.g. BEA-Student-Enquiry-BEA-STU-A7K92P.png. */
  file: string;
  look: Look;
  build: (e: E) => Pick<EnquiryDocument, "title" | "subtitle" | "strap" | "textHeading" | "sections"> &
    Partial<Pick<EnquiryDocument, "identityHeading" | "identity" | "contacts" | "country" | "textClosing">>;
};

const row = (label: string, value?: string): Field[] => (value ? [{ label, value }] : []);
const section = (heading: string, blocks: Block[], note?: string): Section[] => (blocks.length ? [{ heading, blocks, note }] : []);
const tags = (items?: string[]): Block[] => (items?.length ? [{ type: "tags", items }] : []);
const text = (heading: string, message?: string) => section(heading, message ? [{ type: "text", text: message }] : []);

const programmeBlock = (e: { programme?: string; degree?: string; intake?: string }): Block[] =>
  e.programme || e.degree || e.intake
    ? [{ type: "programme", label: "Programme", programme: e.programme, details: [...row("Degree", e.degree), ...row("Intake", e.intake)] }]
    : [];

/** "Admission enquiry / 2027 intake", or just the first part when no intake was chosen. */
const withIntake = (label: string, intake?: string) => (intake && intake !== NOT_SURE ? `${label} / ${intake}` : label);
const roleOf = (name?: string) => team.find((m) => m.name === name)?.role;

const study = (e: EnquiryOf<"student"> | EnquiryOf<"destination">) => [
  ...section("Education preferences", [{ type: "place", label: "Destination", country: e.country }, ...programmeBlock(e)]),
  ...section("Assistance required", tags(e.assistance)),
  ...text("Personal message", e.message),
];

export const templates: { [K in EnquiryKind]: Template<EnquiryOf<K>> } = {
  student: {
    code: "STU",
    file: "Student-Enquiry",
    look: "profile",
    build: (e) => ({
      title: "Student profile",
      subtitle: "International education enquiry",
      strap: withIntake("Admission enquiry", e.intake),
      textHeading: "New student enquiry",
      sections: study(e),
    }),
  },
  destination: {
    code: "DES",
    file: "Destination-Enquiry",
    look: "destination",
    build: (e) => {
      const chosen = e.country !== NOT_SURE;
      return {
        title: chosen ? `Study in ${placeName(e.country)}` : "Study abroad",
        subtitle: "Destination enquiry",
        strap: withIntake("Admission enquiry", e.intake),
        textHeading: "New destination enquiry",
        country: chosen ? e.country : undefined,
        sections: study(e),
      };
    },
  },
  university: {
    code: "ADM",
    file: "University-Enquiry",
    look: "profile",
    build: (e) => {
      const u = universities.find((x) => x.name === e.university);
      return {
        title: "University enquiry",
        subtitle: "Admission to a selected university",
        strap: withIntake("Admission enquiry", e.intake),
        textHeading: "New university enquiry",
        sections: [
          ...section("Selected university", [{ type: "university", label: "University", name: e.university, country: u?.country, logo: u?.logo }]),
          ...section("Study plans", [...programmeBlock(e), ...rows(row("Academic interests", e.interests))]),
          ...text("Admission questions", e.message),
        ],
      };
    },
  },
  consultation: {
    code: "CON",
    file: "Consultation",
    look: "ticket",
    build: (e) => ({
      title: "Consultation request",
      subtitle: "Requested time, not yet confirmed",
      strap: "Appointment request",
      textHeading: "Consultation request",
      textClosing: "This is a request. Please confirm a time that works.",
      sections: [
        ...section("Requested time", [{ type: "schedule", date: e.date, time: e.time, timezone: e.timezone }], "BEA will confirm the appointment."),
        ...section("Consultation", [
          { type: "highlight", label: "Topic", value: e.topic },
          ...rows([...row("Preferred counsellor", e.counsellor && withRole(e.counsellor)), ...row("Contact by", e.method)]),
        ]),
        ...text("Personal message", e.message),
      ],
    }),
  },
  expert: {
    code: "EXP",
    file: "Expert-Consultation",
    look: "ticket",
    build: (e) => ({
      title: "Expert consultation",
      subtitle: "Requested, not yet confirmed",
      strap: "Consultation request",
      textHeading: "Expert consultation request",
      textClosing: "This is a request. Please let me know when we can talk.",
      sections: [
        ...section("Selected expert", [{ type: "person", label: "Expert", name: e.counsellor, role: roleOf(e.counsellor) }]),
        ...section("Consultation", [{ type: "highlight", label: "Topic", value: e.topic }, ...rows(row("Contact by", e.method))]),
        ...text("Personal message", e.message),
      ],
    }),
  },
  assessment: {
    code: "ASM",
    file: "Profile-Assessment",
    look: "report",
    build: (e) => ({
      title: "Academic profile",
      subtitle: "For assessment by a BEA counsellor",
      strap: withIntake("Assessment request", e.intake),
      textHeading: "Profile assessment request",
      textClosing: "Please assess my profile and advise me on my options.",
      sections: [
        ...section("Academic background", rows([...row("Qualification", e.qualification), ...row("Marks or grade", e.performance), ...row("English test", e.language)]), "Details as given by the student."),
        ...section("Study goal", [{ type: "place", label: "Destination", country: e.country }, ...programmeBlock(e)]),
        ...text("Assessment request", e.message),
      ],
    }),
  },
  scholarship: {
    code: "SCH",
    file: "Scholarship-Enquiry",
    look: "report",
    build: (e) => ({
      title: "Funding profile",
      subtitle: "Scholarship and funding enquiry",
      strap: "Scholarship enquiry",
      textHeading: "Scholarship enquiry",
      sections: [
        ...section("Funding required", [{ type: "highlight", label: "Support needed", value: e.funding }]),
        ...section("Study plans", [{ type: "place", label: "Destination", country: e.country }, ...programmeBlock(e), ...rows(row("Qualification", e.qualification))]),
        ...text("Scholarship questions", e.message),
      ],
    }),
  },
  visa: {
    code: "VIS",
    file: "Visa-Assistance",
    look: "destination",
    build: (e) => ({
      title: "Visa assistance",
      subtitle: e.country === NOT_SURE ? "Student mobility enquiry" : `Student mobility to ${placeName(e.country)}`,
      strap: "Visa enquiry",
      textHeading: "Visa assistance enquiry",
      country: e.country === NOT_SURE ? undefined : e.country,
      sections: [
        ...section("Application stage", [
          { type: "steps", label: "Current stage", steps: visaStages, current: e.stage },
          { type: "rows", items: row("Destination country", e.country) },
        ]),
        ...section("Assistance required", tags(e.visaNeeds)),
        ...text("Questions", e.message),
      ],
    }),
  },
  callback: {
    code: "CBK",
    file: "Callback-Request",
    look: "compact",
    build: (e) => ({
      title: "Callback request",
      subtitle: "Please call me back",
      strap: "Callback",
      textHeading: "Callback request",
      textClosing: "Please call me back.",
      identityHeading: "Contact details",
      identity: { name: e.name, role: "Website visitor" },
      contacts: [],
      sections: [
        ...section("Call", [
          { type: "highlight", label: "Number to call", value: e.phone },
          { type: "schedule", time: e.time, timezone: e.timezone },
        ]),
        ...section("Reason", rows(row("Topic", e.topic))),
        ...text("Personal message", e.message),
      ],
    }),
  },
  partnership: {
    code: "UNI",
    file: "University-Partnership",
    look: "institution",
    build: (e) => ({
      title: "Partnership enquiry",
      subtitle: "India market development",
      strap: "Institutional enquiry",
      textHeading: "New university partnership enquiry",
      textClosing: "We would welcome a conversation about working together.",
      identityHeading: "Institution",
      identity: { name: e.institution, role: e.institutionCountry, country: e.institutionCountry },
      contacts: [],
      sections: [
        ...section("Representative", [
          { type: "person", label: "Representative", name: e.name, role: e.designation },
          { type: "rows", items: [...row("Email", e.email), ...row("Contact number", e.phone)] },
        ]),
        ...section("Partnership interests", tags(e.partnership)),
        ...text("Collaboration requirements", e.message),
      ],
    }),
  },
};

function rows(items: Field[]): Block[] {
  return items.length ? [{ type: "rows", items }] : [];
}
function withRole(name: string) {
  const role = roleOf(name);
  return role ? `${name}, ${role}` : name;
}

/** Country as it reads in a sentence. */
export const placeName = (country: string) => ({ "Europe (other)": "Europe", USA: "the USA" })[country] ?? country;
export const isUndecided = (value: string) => value === NOT_SURE || value === OTHER_PROGRAMME;

export function buildDocument(enquiry: Enquiry, meta: EnquiryMeta): EnquiryDocument {
  const t = templates[enquiry.kind] as Template<Enquiry>;
  const reference = `BEA-${t.code}-${meta.token}`;
  return {
    look: t.look,
    reference,
    fileName: `BEA-${t.file}-${reference}.png`,
    identityHeading: "Student details",
    identity: { name: enquiry.name, role: "Prospective student" },
    contacts: "email" in enquiry ? [...row("Email", enquiry.email), ...row("Mobile", enquiry.phone)] : [],
    textClosing: "Please assist me with my enquiry.",
    createdAt: meta.createdAt,
    source: meta.source,
    ...t.build(enquiry),
  };
}
