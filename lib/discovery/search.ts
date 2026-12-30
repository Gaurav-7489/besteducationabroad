import { destinations } from "../site";
import type { Course, Level } from "./types";
import { allUniversities, type FullUniversity } from "./universities";

export type Match = { university: FullUniversity; courses: Course[] };
export type SearchResult = {
  /** "none": nothing typed. "close": no exact match, so these are BEA's suggestions. */
  kind: "none" | "exact" | "close";
  matches: Match[];
  /** Words that describe a course, for filtering the list on a university page. */
  subject: string;
  country?: string;
};

export const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const ignored = new Set("a an and at best bea can cheap college colleges cost country course courses degree degrees do fee fees find for from good i in is like looking me my need of on or program programme programmes programs scholarship scholarships show study studying take teach that the to top universities university want which with abroad".split(" "));
const levelWords: Record<string, Level> = {
  bachelor: "bachelor", bachelors: "bachelor", undergraduate: "bachelor", ug: "bachelor", bsc: "bachelor", ba: "bachelor", btech: "bachelor",
  master: "master", masters: "master", postgraduate: "master", pg: "master", msc: "master", ma: "master", mtech: "master",
  diploma: "diploma", diplomas: "diploma", certificate: "diploma", certificates: "diploma",
  phd: "doctorate", doctorate: "doctorate", doctoral: "doctorate",
};
/** What students type, and the words that stand for it in course titles. Any one of them counts. */
const same: Record<string, string[]> = {
  it: ["information technology"], cs: ["computer science"], ai: ["artificial intelligence", "ai"], ml: ["machine learning"], hr: ["human resource"], hrm: ["human resource"],
  bba: ["business administration", "business"], mba: ["mba", "business administration", "business management", "international business"], ece: ["electronic"],
  computing: ["comput", "software", "information technology"], computer: ["comput"], computers: ["comput"], coding: ["programming", "software"], tech: ["technology"],
  accountancy: ["accounting"], hotel: ["hospitality", "hotel"], travel: ["tourism"], doctor: ["medicine", "doctor"], mbbs: ["medicine"], nurse: ["nursing"], engineer: ["engineering"],
  automation: ["automation", "automated"], logistics: ["logistics", "supply chain"], games: ["game"], gaming: ["game"], teacher: ["teach", "education"], sports: ["sport"], maths: ["mathematic"], cybersecurity: ["cybersecurity", "cyber security"],
};
const countryWords: Record<string, string> = { ...Object.fromEntries(destinations.map((d) => [plain(d.country), d.country])), england: "UK", britain: "UK", us: "USA", america: "USA", korea: "South Korea", holland: "Netherlands" };

/** Letters to change, add, drop or swap to turn one word into the other. */
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}
const allowed = (w: string) => (w.length < 5 ? 0 : w.length < 8 ? 1 : 2);

const index = allUniversities.map((university) => ({
  university,
  name: plain(`${university.name} ${university.city ?? ""} ${university.slug}`),
  courses: university.courses.map((course) => ({ course, text: plain(`${course.title} ${course.detail ?? ""}`) })),
}));
const vocabulary = [...new Set([...index.flatMap((i) => [i.name, ...i.courses.map((c) => c.text)]).join(" ").split(" "), ...Object.keys(countryWords), ...Object.keys(levelWords)])].filter((w) => w.length > 3);
const known = new Set([...vocabulary, ...Object.keys(same), ...ignored]);

/** Puts a mistyped word right ("nursng" to "nursing"). Words that begin a known word are left alone. */
function correct(word: string) {
  if (known.has(word) || !allowed(word) || vocabulary.some((v) => v.startsWith(word))) return word;
  let best = word, score = allowed(word) + 1;
  for (const v of vocabulary) {
    if (Math.abs(v.length - word.length) >= score) continue;
    const n = distance(word, v);
    if (n < score) [best, score] = [v, n];
  }
  return best;
}
const hits = (text: string, word: string) => (same[word] ?? [word]).some((w) => ` ${text}`.includes(` ${w}`));

export function search(query: string): SearchResult {
  let words = plain(query).split(" ").filter(Boolean).map(correct);
  let country: string | undefined;
  const phrase = Object.keys(countryWords).filter((c) => c.includes(" ") && words.join(" ").includes(c))[0];
  if (phrase) {
    country = countryWords[phrase];
    words = words.join(" ").replace(phrase, "").split(" ").filter(Boolean);
  }
  let level: Level | undefined;
  const subject: string[] = [];
  for (const w of words) {
    if (countryWords[w]) country = countryWords[w];
    else if (levelWords[w]) level = levelWords[w];
    else if (!ignored.has(w)) subject.push(w);
  }
  if (words.includes("mba")) level = "master";
  if (words.includes("bba")) level = "bachelor";

  const recommended = (): Match[] => allUniversities.filter((u) => u.recommended && (!country || u.country === country)).map((university) => ({ university, courses: [] }));
  if (!subject.length && !country && !level) return { kind: "none", matches: recommended(), subject: "" };

  const found = index.flatMap((i) => {
    if (country && i.university.country !== country) return [];
    const inName = subject.filter((w) => hits(i.name, w));
    const rest = subject.filter((w) => !inName.includes(w));
    const ofLevel = i.courses.filter((c) => !level || c.course.level === level);
    if (level && !ofLevel.length) return [];
    const courses = rest.length ? ofLevel.filter((c) => rest.every((w) => hits(c.text, w))) : [];
    // A word such as "helsinki" can sit in both the name and a course title: the name is enough.
    if (rest.length && !courses.length) return [];
    const starts = courses.filter((c) => rest.length && hits(c.text.slice(0, 40), rest[0]) && c.text.startsWith((same[rest[0]] ?? [rest[0]])[0]));
    const score = inName.length * 100 + (i.university.recommended ? 10 : 0) + (starts.length ? 20 : 0) + Math.min(courses.length, 9);
    return [{ score, match: { university: i.university, courses: [...new Set([...starts, ...courses])].map((c) => c.course) }, rest }];
  });
  if (found.length) {
    found.sort((a, b) => b.score - a.score);
    return { kind: "exact", matches: found.map((f) => f.match), subject: found[0].rest.join(" "), country };
  }
  // Nothing fits every word: suggest what fits the country, else BEA's recommendations.
  const near = country ? allUniversities.filter((u) => u.country === country).map((university) => ({ university, courses: [] })) : recommended();
  return { kind: "close", matches: near, subject: "", country };
}

/** Filters one university's course list with the same rules as the main search. */
export function filterCourses(courses: Course[], query: string) {
  const words = plain(query).split(" ").filter((w) => w && !ignored.has(w)).map(correct);
  return words.length ? courses.filter((c) => words.every((w) => (levelWords[w] ? c.level === levelWords[w] : hits(plain(`${c.title} ${c.detail ?? ""}`), w)))) : courses;
}
