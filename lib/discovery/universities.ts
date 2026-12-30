import { destinations, universities } from "../site";
import { courseLists } from "./data/courses";
import { details } from "./data/universities";
import type { Course, Level, UniversityDetails } from "./types";

export type FullUniversity = (typeof universities)[number] & UniversityDetails & { destination: string; courses: Course[] };

export const levelNames: Record<Level, string> = { bachelor: "Bachelor's", master: "Master's", diploma: "Diplomas and certificates", doctorate: "Doctorate" };
export const levels = Object.keys(levelNames) as Level[];

const parse = (slug: string): Course[] =>
  levels.flatMap((level) =>
    (courseLists[slug]?.[level] ?? "").split("\n").filter((l) => l.trim()).map((line) => {
      const [title, detail] = line.split(" | ");
      return { title, detail, level };
    }),
  );

/** Every BEA university with its details and courses, in BEA's order. */
export const allUniversities: FullUniversity[] = universities.map((u) => ({
  ...u, ...details[u.slug], destination: destinations.find((d) => d.country === u.country)!.slug, courses: parse(u.slug),
}));

export const findUniversity = (slug: string) => allUniversities.find((u) => u.slug === slug);
