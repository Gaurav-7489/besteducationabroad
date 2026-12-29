import type { EnquiryKind, EnquiryRequest, FormValues } from "./types";

const pages: Record<string, { name: string; topic?: string }> = {
  "/": { name: "Home page" },
  "/go-global": { name: "For Universities page", topic: "a university partnership" },
  "/for-students": { name: "For Students page", topic: "studying abroad" },
  "/destination": { name: "Destinations page", topic: "study destinations" },
  "/contact-us": { name: "Contact page" },
  "/blogs": { name: "Blog" },
};
const page = (path: string) => pages[path] ?? (path.startsWith("/blogs/") ? { name: "Blog article" } : { name: "Website" });

export const pageTopic = (path: string) => page(path).topic;
export const sourceName = (path: string, detail?: string) => (detail ? `${page(path).name}, ${detail}` : page(path).name);

/** e.g. "Asia/Kolkata (GMT+5:30)" */
export function localTimezone() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone.replace("Asia/Calcutta", "Asia/Kolkata");
    const offset = new Intl.DateTimeFormat("en", { timeZone: zone, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value;
    return offset ? `${zone} (${offset})` : zone;
  } catch {
    return "";
  }
}

// What the visitor typed, kept in memory only until the page is closed or reloaded.
let draft: { kind: EnquiryKind; values: FormValues } | undefined;
export const saveDraft = (kind: EnquiryKind, values: FormValues) => {
  draft = { kind, values };
};

/** What the visitor just clicked wins over anything typed earlier; contact details carry over between forms. */
export function startingValues({ kind, values }: EnquiryRequest): FormValues {
  const { name, email, phone } = draft?.values ?? {};
  return { ...(draft?.kind === kind ? draft.values : { name, email, phone }), ...values };
}

// Buttons anywhere on the site ask for the sheet through here, so none of them load it.
let listener: ((r: EnquiryRequest) => void) | undefined;
export const openEnquiry = (r: EnquiryRequest) => listener?.(r);
export function onOpenEnquiry(fn: (r: EnquiryRequest) => void) {
  listener = fn;
  return () => {
    if (listener === fn) listener = undefined;
  };
}
