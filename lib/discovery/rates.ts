import type { Currency, Fee } from "./types";

/** Units of each currency per euro, with where and when they were published. */
export type Rates = { perEur: Partial<Record<Currency | "INR", number>>; date: string; source: string };

export const toEur = (amount: number, currency: Currency, rates?: Rates | null): number | undefined => {
  if (currency === "EUR") return amount;
  const r = rates?.perEur[currency];
  return r ? amount / r : undefined;
};

const symbols: Record<Currency | "INR", string> = { EUR: "€", JPY: "¥", CAD: "CAD ", GBP: "£", INR: "₹" };
export const money = (n: number, currency: Currency | "INR" = "EUR") => `${symbols[currency]}${Math.round(n).toLocaleString(currency === "INR" ? "en-IN" : "en-GB")}`;
export const feeText = (f: Pick<Fee, "amount" | "max" | "currency">) => (f.max ? `${money(f.amount, f.currency)} to ${money(f.max, f.currency)}` : money(f.amount, f.currency));

/** Reads the European Central Bank's daily reference file. */
export function parseEcb(xml: string): Rates | null {
  const date = xml.match(/time=['"](\d{4}-\d\d-\d\d)['"]/)?.[1];
  const perEur: Rates["perEur"] = {};
  for (const [, c, r] of xml.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g)) {
    if (c === "INR" || c === "JPY" || c === "CAD" || c === "GBP") perEur[c] = Number(r);
  }
  return date && perEur.INR ? { perEur, date, source: "European Central Bank reference rate" } : null;
}
