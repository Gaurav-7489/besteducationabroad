/**
 * Colour themes taken from each country's flag. Used to tint a section
 * (and the page transition) whenever that country is the subject.
 *  - primary: the flag's dominant colour (accents, glass tint)
 *  - secondary: the second flag colour (small details)
 *  - soft: a pale wash of the primary for section backgrounds
 *  - onPrimary: readable text colour on top of `primary`
 */
export type CountryTheme = { primary: string; secondary: string; soft: string; onPrimary: string };

export const countryThemes: Record<string, CountryTheme> = {
  Finland: { primary: "#003580", secondary: "#ffffff", soft: "#eaf1fb", onPrimary: "#ffffff" },
  Ireland: { primary: "#169b62", secondary: "#ff883e", soft: "#eaf7f0", onPrimary: "#ffffff" },
  Canada: { primary: "#d80621", secondary: "#ffffff", soft: "#fdecee", onPrimary: "#ffffff" },
  Japan: { primary: "#bc002d", secondary: "#ffffff", soft: "#fbeef1", onPrimary: "#ffffff" },
  Europe: { primary: "#003399", secondary: "#ffcc00", soft: "#ebf0fb", onPrimary: "#ffffff" },
  USA: { primary: "#0a3161", secondary: "#b31942", soft: "#edf1f7", onPrimary: "#ffffff" },
  India: { primary: "#ff9933", secondary: "#138808", soft: "#fff4e8", onPrimary: "#0d0d0f" },
};

/** Map a destination slug / anchor (e.g. "finland", "europe-usa") to a country name. */
export function countryFromSlug(slug?: string | null): string | null {
  if (!slug) return null;
  const s = slug.toLowerCase();
  if (s.startsWith("europe")) return "Europe";
  return Object.keys(countryThemes).find((c) => c.toLowerCase() === s) ?? null;
}

/** CSS custom properties so any section can use var(--c-primary) etc. */
export function themeVars(country: string): React.CSSProperties {
  const t = countryThemes[country];
  if (!t) return {};
  return {
    ["--c-primary" as string]: t.primary,
    ["--c-secondary" as string]: t.secondary,
    ["--c-soft" as string]: t.soft,
    ["--c-on" as string]: t.onPrimary,
  } as React.CSSProperties;
}
