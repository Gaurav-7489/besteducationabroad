import type { FormValues } from "@/lib/smartconnect/types";

export type Counsel = { title: string; message: string; topic: string; values?: FormValues };
export type Panel = { open: "preferences" } | { open: "plan" } | ({ open: "counsel" } & Counsel);

// Any button can open a panel without loading it (same pattern as SmartConnect).
let listener: ((p: Panel) => void) | undefined;
export const openPanel = (p: Panel) => listener?.(p);
export function onOpenPanel(fn: (p: Panel) => void) {
  listener = fn;
  return () => {
    if (listener === fn) listener = undefined;
  };
}
