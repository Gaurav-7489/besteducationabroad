import type { Block, EnquiryDocument, Field } from "./templates";

const RULE = "━━━━━━━━━━━━━━━━━━";

/**
 * Stops typed text from switching WhatsApp formatting on (*bold*, _italic_,
 * ~strike~, `code`, > quote) or imitating the message's own dividers. Underscores
 * inside words are left alone because WhatsApp ignores them and emails need them.
 */
export function plainForWhatsapp(s: string) {
  return s
    .replace(/\*/g, "∗")
    .replace(/~/g, "∼")
    .replace(/`/g, "'")
    .replace(/━/g, "-")
    .replace(/(?<![\p{L}\p{M}\p{N}])_+|_+(?![\p{L}\p{M}\p{N}])/gu, " ")
    .replace(/^>/gm, "›")
    .replace(/ {2,}/g, " ")
    .replace(/^ | $/gm, "");
}

/** Emails and numbers must stay exactly as typed so they can be tapped and copied. */
const isContact = (label: string) => /email|mobile|number/i.test(label);

export const formatDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const formatCreated = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** The plain facts in a block, used for text versions of the card. */
export function blockFields(b: Block): Field[] {
  switch (b.type) {
    case "place":
      return [{ label: b.label, value: b.country }];
    case "programme":
      return [...(b.programme ? [{ label: b.label, value: b.programme }] : []), ...b.details];
    case "university":
      return [{ label: b.label, value: b.name }, ...(b.country ? [{ label: "Country", value: b.country }] : [])];
    case "person":
      return [{ label: b.label, value: b.name }, ...(b.role ? [{ label: "Designation", value: b.role }] : [])];
    case "schedule":
      return [...(b.date ? [{ label: "Date", value: formatDate(b.date) }] : []), { label: "Time", value: b.time }, ...(b.timezone ? [{ label: "Time zone", value: b.timezone }] : [])];
    case "steps":
      return [{ label: b.label, value: b.current }];
    case "highlight":
      return [{ label: b.label, value: b.value }];
    case "rows":
      return b.items;
    case "tags":
    case "text":
      return [];
  }
}

type Style = { bold: (s: string) => string; italic: (s: string) => string; safe: (s: string) => string; rule: string };
const whatsapp: Style = { bold: (s) => `*${s}*`, italic: (s) => `_${s}_`, safe: plainForWhatsapp, rule: RULE };
const plain: Style = { bold: (s) => s, italic: (s) => s, safe: (s) => s, rule: "-".repeat(32) };

function write(doc: EnquiryDocument, s: Style) {
  const line = ({ label, value }: Field) => `${label}: ${isContact(label) ? value : s.safe(value)}`;
  const block = (b: Block) => (b.type === "tags" ? b.items.map((i) => `• ${s.safe(i)}`) : b.type === "text" ? [s.safe(b.text)] : blockFields(b).map(line));
  const institution = doc.look === "institution";
  const parts = [
    `${s.bold("BEST EDUCATION ABROAD")}\n${s.bold(doc.textHeading.toUpperCase())}`,
    s.rule,
    s.bold(doc.identityHeading.toUpperCase()),
    [
      { label: "Name", value: doc.identity.name },
      ...(institution ? [{ label: "Country", value: doc.identity.role }] : []),
      ...doc.contacts,
    ]
      .map(line)
      .join("\n"),
    ...doc.sections.flatMap((x) => [s.bold(x.heading.toUpperCase()), x.blocks.flatMap(block).join("\n")]),
    s.rule,
    `Reference: ${doc.reference}\nSource: BEA website, ${doc.source}`,
    s.italic(doc.textClosing),
  ];
  return parts.join("\n\n");
}

export const whatsappMessage = (doc: EnquiryDocument) => write(doc, whatsapp);
export const plainMessage = (doc: EnquiryDocument) => write(doc, plain);
