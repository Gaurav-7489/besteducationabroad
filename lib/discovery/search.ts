import { destinations } from "../site";
import type { Course, Level } from "./types";
import { allUniversities, type FullUniversity } from "./universities";

export type Match = { university: FullUniversity; courses: Course[] };
export type SearchResult = {
  /** "none": nothing typed, so these are BEA's recommendations. "nothing": no university or course fits. */
  kind: "none" | "exact" | "nothing";
  matches: Match[];
  /** Words that describe a course, for filtering the list on a university page. */
  subject: string;
  country?: string;
  level?: Level;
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
  it: ["information technology"], cs: ["computer science"], ai: ["artificial intelligence"], ml: ["machine learning"], hr: ["human resource"], hrm: ["human resource"],
  bba: ["business administration", "business"], mba: ["business administration", "business management", "international business"], ece: ["electronic"],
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

/** Other names people use for a university. */
const uas = "university of applied sciences uas amk";
const aliases: Record<string, string> = {
  "tokyo-international-university": "tiu", "haaga-helia": uas, seamk: `seinajoki ${uas}`, "lapland-amk": `lapin ${uas}`, humak: uas, xamk: `south eastern finland ${uas}`,
  karelia: uas, diaconia: `diak ${uas}`, centria: uas, limerick: "ul", maynooth: "mu", "helsinki-university": "university of helsinki",
};
const nameOf = (u: FullUniversity) => plain(`${u.name} ${u.slug} ${u.city ?? ""} ${aliases[u.slug] ?? ""}`);

const index = allUniversities.map((university) => ({
  university,
  name: nameOf(university),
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
/** Words match from their start. Short forms such as "IT" match what they stand for, or themselves as a whole word. */
const hits = (text: string, word: string) => (same[word] ? ` ${text} `.includes(` ${word} `) || same[word].some((w) => ` ${text}`.includes(` ${w}`)) : ` ${text}`.includes(` ${word}`));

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

  const recommended = (): Match[] => allUniversities.filter((u) => u.recommended).map((university) => ({ university, courses: [] }));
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
    // Typing a university's full name puts it above others in the same city.
    const full = subject.length > 0 && [i.university.name, aliases[i.university.slug] ?? ""].some((n) => plain(n).includes(plain(query)));
    const score = (full ? 500 : 0) + inName.length * 100 + (i.university.recommended ? 10 : 0) + (starts.length ? 20 : 0) + Math.min(courses.length, 9);
    return [{ score, match: { university: i.university, courses: [...new Set([...starts, ...courses])].map((c) => c.course) }, rest }];
  });
  if (found.length) {
    found.sort((a, b) => b.score - a.score);
    return { kind: "exact", matches: found.map((f) => f.match), subject: found[0].rest.join(" "), country, level };
  }
  return { kind: "nothing", matches: [], subject: "", country, level };
}

export type Suggestion = { text: string; kind: "course" | "university" | "country" };
export const popular = ["Nursing in Finland", "MBA", "Artificial Intelligence", "Business in Ireland", "Animation"];
const awardWords: Record<Level, string> = { bachelor: "Bachelor's", master: "Master's", diploma: "diploma", doctorate: "PhD" };
const countries = destinations.map((d) => d.country).filter((c) => allUniversities.some((u) => u.country === c));

/** Searches to offer while the student types. Every one of them has results. */
export function suggest(query: string, limit = 7): Suggestion[] {
  const q = plain(query);
  if (!q) return popular.map((text) => ({ text, kind: "course" }));
  const out: Suggestion[] = [];

  // "nursing in", "nursing in fi": finish it with the countries that teach it.
  const [, topic, start] = q.match(/^(.+?) in ?([a-z ]*)$/) ?? [];
  if (topic && search(topic).kind === "exact" && !search(topic).country) {
    for (const c of countries) if (plain(c).startsWith(start) && search(`${topic} in ${c}`).kind === "exact") out.push({ text: `${topic[0].toUpperCase()}${topic.slice(1)} in ${c}`, kind: "course" });
    if (out.some((s) => plain(s.text) !== q)) return out.slice(0, limit);
    out.length = 0;
  }

  for (const c of countries) if (plain(c).startsWith(q)) out.push({ text: c, kind: "country" });
  const { matches, country, level, subject } = search(query);
  const words = q.split(" ");
  for (const u of allUniversities) {
    const name = nameOf(u);
    if (words.every((w) => ` ${name}`.includes(` ${w}`)) || (subject && !country && hits(name, subject))) out.push({ text: u.name, kind: "university" });
  }

  // Titles taught at the most universities come first, after those that begin with what was typed.
  const titles = new Map<string, { title: string; count: number }>();
  const short = (t: string) => t.replace(/ \(.*?\)/g, "").replace(" - ", ", ");
  const wanted = subject.split(" ").filter(Boolean);
  for (const m of matches) for (const t of new Set(m.courses.map((c) => short(c.title)))) if (wanted.every((w) => hits(plain(t), w))) titles.set(plain(t), { title: t, count: (titles.get(plain(t))?.count ?? 0) + 1 });
  const ending = `${level ? ` ${awardWords[level]}` : ""}${country ? ` in ${country}` : ""}`;
  const starts = [subject, ...(same[subject] ?? [])];
  const first = (t: string) => (starts.findIndex((x) => plain(t).startsWith(x)) + starts.length + 1) % (starts.length + 1);
  const ranked = [...titles.values()].sort((a, b) => first(a.title) - first(b.title) || b.count - a.count || a.title.length - b.title.length);
  for (const { title } of ranked) out.push({ text: title + ending, kind: "course" });

  // Short forms can put a level into a title, such as "(BBA)", so make sure each one still finds something.
  return out.filter((x) => plain(x.text) !== q).slice(0, limit * 3).filter((x) => search(x.text).kind === "exact").slice(0, limit);
}

/** Filters one university's course list with the same rules as the main search. */
export function filterCourses(courses: Course[], query: string) {
  const words = plain(query).split(" ").filter((w) => w && !ignored.has(w)).map(correct);
  return words.length ? courses.filter((c) => words.every((w) => (levelWords[w] ? c.level === levelWords[w] : hits(plain(`${c.title} ${c.detail ?? ""}`), w)))) : courses;
}
