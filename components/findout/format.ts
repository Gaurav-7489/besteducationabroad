import type { Institution, Window } from "@/lib/discovery/types";
import { windowState } from "@/lib/discovery/search";

/** "2027-01-07" as "7 Jan 2027", the same in every time zone. */
export const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

export function windowText(w: Window): string {
  const s = windowState(w);
  return s === "open" ? `Open until ${day(w.to)}` : s === "soon" ? `Opens ${day(w.from)}` : `Closed ${day(w.to)}`;
}

export const relationText: Record<Institution["relation"], string> = { recommended: "Recommended", listed: "In BEA's list", general: "General listing" };
export const levelShort = { bachelor: "Bachelor's", master: "Master's", diploma: "Diploma" } as const;
