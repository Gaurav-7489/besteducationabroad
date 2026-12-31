import type { EnquiryKind, EnquiryRequest, FormValues } from "./types";

const topics: Record<string, string> = {
  "/go-global": "developing our university's presence in India",
  "/for-students": "studying abroad",
  "/destination": "study destinations",
  "/find-out": "finding the right university",
};
export const pageTopic = (path: string): string | undefined => topics[path];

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
