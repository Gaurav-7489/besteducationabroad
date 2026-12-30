import { institutions } from "./data/institutions";
import { programmes, programmesOf } from "./data/programmes";
import { scholarships } from "./data/scholarships";
import type { Profile } from "./profile";
import { toEur, type Rates } from "./rates";
import type { FieldKey, Institution, Kind, Level, Programme, Scholarship } from "./types";

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const matches = (haystack: string, query: string) => plain(query).split(/\s+/).every((w) => plain(haystack).includes(w));

export type InstitutionFilter = { q?: string; destination?: string; level?: Level; field?: FieldKey; kind?: Kind; maxFee?: number; scholarship?: boolean; open?: boolean; list?: "bea" | "general" };

export const scholarshipsOf = (i: Institution): Scholarship[] => scholarships.filter((s) => s.institutions.includes(i.slug));

/** Lowest published yearly fee in euros, or undefined when none is published or can't be converted. */
export function lowestFee(i: Institution, level?: Level, rates?: Rates | null): number | undefined {
  const all = i.fees.filter((f) => !level || f.level === level).map((f) => toEur(f.amount, f.currency, rates)).filter((n): n is number => n !== undefined);
  return all.length ? Math.min(...all) : undefined;
}

export type WindowState = "open" | "soon" | "closed";
export function windowState(w: { from: string; to: string }, now = new Date()): WindowState {
  const today = now.toISOString().slice(0, 10);
  return today < w.from ? "soon" : today > w.to ? "closed" : "open";
}

export function searchInstitutions(f: InstitutionFilter, rates?: Rates | null, now = new Date()): Institution[] {
  return institutions.filter((i) => {
    if (f.q && !matches([i.name, i.country, i.city, i.note, ...programmesOf(i.slug).map((p) => p.title)].join(" "), f.q)) return false;
    if (f.destination && i.destination !== f.destination) return false;
    if (f.level && !i.levels.includes(f.level)) return false;
    if (f.field && !i.fields.includes(f.field)) return false;
    if (f.kind && i.kind !== f.kind) return false;
    if (f.list && (i.relation === "general") !== (f.list === "general")) return false;
    if (f.scholarship && !scholarshipsOf(i).length) return false;
    if (f.open && !i.windows.some((w) => windowState(w, now) !== "closed")) return false;
    if (f.maxFee !== undefined) {
      const fee = lowestFee(i, f.level, rates);
      if (fee === undefined || fee > f.maxFee) return false;
    }
    return true;
  });
}

export type ProgrammeFilter = { q?: string; field?: FieldKey; level?: Level; destination?: string; institution?: string };
export function searchProgrammes(f: ProgrammeFilter): (Programme & { at: Institution })[] {
  return programmes
    .map((p) => ({ ...p, at: institutions.find((i) => i.slug === p.institution)! }))
    .filter((p) => (!f.q || matches([p.title, p.at.name, p.at.country, p.city].join(" "), f.q)) && (!f.field || p.field === f.field) && (!f.level || p.level === f.level) && (!f.destination || p.at.destination === f.destination) && (!f.institution || p.institution === f.institution));
}

/** Published fee that applies to a programme: its own, or the institution's only fee for that level. */
export function programmeFee(p: Programme) {
  if (p.fee) return p.fee;
  const fees = institutions.find((i) => i.slug === p.institution)!.fees.filter((f) => f.level === p.level);
  return fees.find((f) => f.label && plain(f.label).split(/[,\s]+/).filter((w) => w.length > 3).some((w) => plain(p.title).includes(w))) ?? (fees.length === 1 && !fees[0].label ? fees[0] : undefined);
}

export function searchScholarships(p: Pick<Profile, "destination" | "level">, institution?: string): Scholarship[] {
  return scholarships.filter((s) => (!p.destination || s.destination === p.destination) && (!p.level || s.levels.includes(p.level)) && (!institution || s.institutions.includes(institution)));
}
