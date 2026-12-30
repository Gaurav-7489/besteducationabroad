/** All amounts in euros. An empty field stays undefined, so the result can say what's missing instead of counting it as zero. */
export type Budget = {
  tuition?: number;
  /** published: one monthly figure from a government or student service. own: the five items below. */
  mode: "published" | "own";
  published?: number;
  housing?: number;
  food?: number;
  transport?: number;
  personal?: number;
  insurance?: number;
  application?: number;
  travel?: number;
  months: number;
  years: number;
  scholarship?: number;
  scholarshipKind: "percent" | "amount";
  scholarshipWhen: "first" | "later" | "first-two" | "every";
};

export const emptyBudget: Budget = { mode: "own", months: 12, years: 3, scholarshipKind: "percent", scholarshipWhen: "every" };

export type Line = { key: string; label: string; first: number; total: number; missing: boolean };
export type Totals = { monthlyLiving: number; firstYear: number; recurring: number; total: number; saved: number; lines: Line[]; missing: string[] };

const monthly = [["housing", "Accommodation"], ["food", "Food"], ["transport", "Local transport"], ["personal", "Personal expenses"]] as const;

/** Part of study year `i` (0-based) that is studied: a 3.5-year degree has a half fourth year. */
const share = (years: number, i: number) => Math.max(0, Math.min(1, years - i));

function savingInYear(b: Budget, i: number): number {
  const applies = b.scholarshipWhen === "every" || (b.scholarshipWhen === "first" && i === 0) || (b.scholarshipWhen === "later" && i > 0) || (b.scholarshipWhen === "first-two" && i < 2);
  if (!applies || !b.scholarship || !b.tuition) return 0;
  const full = b.scholarshipKind === "percent" ? (b.tuition * Math.min(b.scholarship, 100)) / 100 : b.scholarship;
  return Math.min(full, b.tuition) * share(b.years, i);
}

export function calculate(b: Budget): Totals {
  const items = b.mode === "published" ? ([["published", "Living costs"]] as const) : monthly;
  const n = Math.ceil(b.years);
  const studied = Array.from({ length: n }, (_, i) => share(b.years, i));
  const years = studied.reduce((a, s) => a + s, 0);
  const firstShare = studied[0] ?? 0;

  const lines: Line[] = [
    { key: "tuition", label: "Tuition", first: (b.tuition ?? 0) * firstShare, total: (b.tuition ?? 0) * years, missing: b.tuition === undefined },
    ...items.map(([key, label]) => {
      const perYear = (b[key] ?? 0) * b.months;
      return { key, label, first: perYear * firstShare, total: perYear * years, missing: b[key] === undefined };
    }),
    // Insurance and trips are bought per started year, even when the last one is half a year.
    { key: "insurance", label: "Insurance", first: b.insurance ?? 0, total: (b.insurance ?? 0) * n, missing: b.insurance === undefined },
    { key: "travel", label: "Travel", first: b.travel ?? 0, total: (b.travel ?? 0) * n, missing: b.travel === undefined },
    { key: "application", label: "Application and visa costs", first: b.application ?? 0, total: b.application ?? 0, missing: b.application === undefined },
  ];
  const savings = Array.from({ length: n }, (_, i) => savingInYear(b, i));
  const saved = savings.reduce((a, s) => a + s, 0);
  const sum = (k: "first" | "total") => lines.reduce((a, l) => a + l[k], 0);
  const monthlyLiving = items.reduce((a, [key]) => a + (b[key] ?? 0), 0);
  // A full later year, with the scholarship as it applies in year two.
  const second = { ...b, years: Math.max(b.years, 2) };
  const recurring = n > 1 ? (b.tuition ?? 0) + monthlyLiving * b.months + (b.insurance ?? 0) + (b.travel ?? 0) - savingInYear(second, 1) : 0;

  return { monthlyLiving, firstYear: sum("first") - (savings[0] ?? 0), recurring, total: sum("total") - saved, saved, lines, missing: lines.filter((l) => l.missing).map((l) => l.label) };
}

const num = (v: unknown, max = 1e7) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= max ? v : undefined);
export function cleanBudget(raw: unknown): Budget {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const b: Budget = {
    mode: r.mode === "published" ? "published" : "own", months: Math.max(1, num(r.months, 12) ?? 12), years: Math.min(6, Math.max(0.5, num(r.years, 6) ?? 3)),
    scholarshipKind: r.scholarshipKind === "amount" ? "amount" : "percent", scholarshipWhen: (["first", "later", "first-two", "every"] as const).find((w) => w === r.scholarshipWhen) ?? "every",
  };
  for (const k of ["tuition", "published", "housing", "food", "transport", "personal", "insurance", "application", "travel", "scholarship"] as const) {
    const v = num(r[k]);
    if (v !== undefined) b[k] = v;
  }
  return b;
}
