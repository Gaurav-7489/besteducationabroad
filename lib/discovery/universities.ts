import { destinations, universities, type Region } from "../site";
import { courseLists } from "./data/courses";
import { details } from "./data/universities";
import type { Course, Level, UniversityDetails } from "./types";

export type FullUniversity = (typeof universities)[number] & UniversityDetails & { destination: string; region: Region; courses: Course[] };

export const levelNames: Record<Level, string> = { foundation: "Foundation", bachelor: "Bachelor's", master: "Master's", diploma: "Diplomas and certificates", doctorate: "Doctorate" };
export const levels = Object.keys(levelNames) as Level[];

const parse = (slug: string): Course[] =>
  levels.flatMap((level) =>
    (courseLists[slug]?.[level] ?? "").split("\n").filter((l) => l.trim()).map((line) => {
      const [title, detail] = line.split(" | ");
      return { title, detail, level };
    }),
  );

const rank = (country: string) => destinations.findIndex((d) => d.country === country);
const place = (country: string) => {
  const d = destinations.find((x) => x.country === country)!;
  return { destination: d.slug, region: d.region };
};

/** Every BEA university with its details and courses, in BEA's order: Finland, the rest of Europe, then everywhere else. */
export const allUniversities: FullUniversity[] = universities.map((u) => ({
  ...u, ...details[u.slug], ...place(u.country), courses: parse(u.slug),
})).sort((a, b) => rank(a.country) - rank(b.country));

export const findUniversity = (slug: string) => allUniversities.find((u) => u.slug === slug);

export const inRegion = (region: Region) => allUniversities.filter((u) => u.region === region);
export const inCountry = (country: string) => allUniversities.filter((u) => u.country === country);
