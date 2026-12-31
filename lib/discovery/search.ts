import { destinations, programmes, type Region } from "../site";
import { filler, topics as topicLines } from "./data/topics";
import type { Course, Level } from "./types";
import { allUniversities, type FullUniversity } from "./universities";

export type Match = { university: FullUniversity; courses: Course[] };
export type SearchResult = {
  /**
   * "none": nothing typed, so these are BEA's recommendations. "exact": everything asked for is there.
   * "close": no exact fit, so these are the nearest. "nothing": the words mean nothing to the search.
   */
  kind: "none" | "exact" | "close" | "nothing";
  matches: Match[];
  /** Universities with neighbouring subjects, shown under an exact result. */
  related: Match[];
  /** Matching courses from BEA's own programme list that aren't tied to one university. */
  programmes: { title: string; group: string }[];
  /** Words that describe a course, for filtering the list on a university page. */
  subject: string;
  country?: string;
  region?: Region;
  level?: Level;
};

export const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const ignored = new Set(filler.map(plain));
const levelWords: Record<string, Level> = {
  bachelor: "bachelor", bachelors: "bachelor", undergraduate: "bachelor", undergraduates: "bachelor", undergrad: "bachelor", graduation: "bachelor", ug: "bachelor", bsc: "bachelor", ba: "bachelor", btech: "bachelor",
  master: "master", masters: "master", postgraduate: "master", postgraduation: "master", pg: "master", msc: "master", ma: "master", mtech: "master", ms: "master",
  diploma: "diploma", diplomas: "diploma", certificate: "diploma", certificates: "diploma", vocational: "diploma",
  phd: "doctorate", doctorate: "doctorate", doctoral: "doctorate", foundation: "foundation",
};
/** Degree names that carry both a level and a subject. */
const degreeWords: Record<string, Level> = { bba: "bachelor", bcom: "bachelor", bca: "bachelor", llb: "bachelor", barch: "bachelor", bhm: "bachelor", bpharm: "bachelor", bpt: "bachelor", mba: "master", mca: "master", llm: "master", march: "master", mpharm: "master", mpt: "master", msw: "master" };
const countryWords: Record<string, string> = {
  ...Object.fromEntries(destinations.map((d) => [plain(d.country), d.country])),
  england: "UK", britain: "UK", scotland: "UK", "united kingdom": "UK", usa: "USA", america: "USA", "united states": "USA", korea: "South Korea", holland: "Netherlands",
  dubai: "UAE", emirates: "UAE", suomi: "Finland", italia: "Italy", moscow: "Russia",
};
/** A country in "Finnish nursing degree", but a subject when typed alone: "German". */
const peopleWords: Record<string, string> = { finnish: "Finland", italian: "Italy", german: "Germany", japanese: "Japan", canadian: "Canada", irish: "Ireland", dutch: "Netherlands", russian: "Russia" };
const regionWords: Record<string, Region> = { europe: "Europe", european: "Europe", schengen: "Europe", eu: "Europe" };
/** Region of a search such as "nursing in Europe": Finland is in Europe too. */
const inside = (u: FullUniversity, region: Region) => u.region === region || (region === "Europe" && u.region === "Finland");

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

type Topic = { typed: string[]; same: string[]; near: string[] };
const topics: Topic[] = topicLines.trim().split("\n").map((line) => {
  const [typed, same, near] = line.split("|").map((part) => part.split(",").map((w) => (w.trim().endsWith(".") ? `${plain(w)}.` : plain(w))).filter(Boolean));
  return { typed, same, near };
});
/** Everything a typed word or phrase stands for. A word can sit in more than one topic. */
const meaning = new Map<string, { same: Set<string>; near: Set<string> }>();
for (const t of topics) for (const w of t.typed) {
  const m = meaning.get(w) ?? { same: new Set<string>(), near: new Set<string>() };
  t.same.forEach((x) => m.same.add(x));
  t.near.forEach((x) => m.near.add(x));
  meaning.set(w, m);
}
const phrases = [...meaning.keys()].filter((w) => w.includes(" ")).sort((a, b) => b.length - a.length);

/** Other names people use for a university. */
const uas = "university of applied sciences uas amk";
const aliases: Record<string, string> = {
  "tokyo-international-university": "tiu", "haaga-helia": uas, seamk: `seinajoki ${uas}`, "lapland-amk": `lapin ${uas}`, humak: uas, xamk: `south eastern finland ${uas}`,
  karelia: uas, diaconia: `diak ${uas}`, centria: uas, limerick: "ul", maynooth: "mu", "helsinki-university": "university of helsinki",
  samk: `samk ${uas}`, vamk: `vaasa ${uas}`, hamk: `hame ${uas}`, "university-of-turku": "utu", "tampere-university": "tuni tau",
  pisa: "unipi", bologna: "unibo", sapienza: "la sapienza uniroma1", florence: "unifi firenze", padua: "unipd padova", turin: "unito torino", "milano-bicocca": "unimib milan", "naples-federico-ii": "unina napoli",
  venice: "unive venezia", "rome-tor-vergata": "torvergata uniroma2 roma", genoa: "unige genova", pavia: "unipv", siena: "unisi", marche: "univpm politecnica delle marche", laquila: "univaq aquila", messina: "unime", macerata: "unimc", camerino: "unicam",
};
const nameOf = (u: FullUniversity) => plain(`${u.name} ${u.slug} ${u.city ?? ""} ${aliases[u.slug] ?? ""}`);

const index = allUniversities.map((university) => ({
  university,
  name: nameOf(university),
  courses: university.courses.map((course) => ({ course, text: plain(`${course.title} ${course.detail ?? ""}`) })),
}));
const programmeIndex = programmes.flatMap((p) => p.items.map((title) => ({ title, group: p.title, text: plain(title) })));
const spelled = new Set([...index.flatMap((i) => [i.name, ...i.courses.map((c) => c.text)]), ...programmeIndex.map((p) => p.text)].join(" ").split(" "));
const vocabulary = [...new Set([...spelled, ...[...meaning.keys()].flatMap((w) => w.split(" ")), ...Object.keys(countryWords), ...Object.keys(levelWords)])].filter((w) => w.length > 3);
const known = new Set([...vocabulary, ...meaning.keys(), ...ignored, ...Object.keys(regionWords), ...Object.keys(peopleWords), ...Object.keys(degreeWords)]);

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
const starts = (text: string, w: string) => (w.endsWith(".") ? ` ${text} `.includes(` ${w.slice(0, -1)} `) : ` ${text}`.includes(` ${w}`));
/** The word itself. Short whole words such as "art" match whole, so they don't find "artificial". */
const literal = (text: string, w: string) => (w.length < 4 && (spelled.has(w) || meaning.has(w)) ? ` ${text} `.includes(` ${w} `) : starts(text, w));
const hits = (text: string, word: string) => literal(text, word) || [...(meaning.get(word)?.same ?? [])].some((w) => starts(text, w));
/** The first title word of a topic is the closest in meaning. */
const main = (word: string) => [...(meaning.get(word)?.same ?? [word])][0];
const nears = (text: string, word: string) => [...(meaning.get(word)?.near ?? [])].some((w) => starts(text, w));

/** 0 to 1: how close a neighbouring title is. Earlier words in the topic are closer. */
function nearness(text: string, word: string) {
  const near = [...(meaning.get(word)?.near ?? [])];
  const at = near.findIndex((w) => starts(text, w));
  return at < 0 ? 0 : 1 - at / near.length;
}

/** Turns what was typed into a country, a level and the subjects asked for. */
function read(query: string) {
  let text = ` ${plain(query).split(" ").filter(Boolean).map(correct).join(" ")} `;
  const full = text.trim();
  let country: string | undefined, region: Region | undefined, level: Level | undefined;
  const take = (phrase: string) => {
    if (!text.includes(` ${phrase} `)) return false;
    text = text.replace(` ${phrase} `, " ");
    return true;
  };
  for (const p of ["taught in english", "in english", "english taught", "english medium", "applied sciences", "applied science"]) if (full !== p) take(p);
  for (const c of Object.keys(countryWords).sort((a, b) => b.length - a.length)) if (c.includes(" ") && take(c)) country = countryWords[c];
  const terms: string[] = [];
  for (const p of phrases) if (take(p)) terms.push(p);
  const words = text.split(" ").filter(Boolean);
  // "us" is a country in "MBA in us", but only a pronoun in "tell us".
  if (/\b(in|to|the) us\b/.test(full)) country = "USA";
  for (const w of words) {
    if (countryWords[w]) country = countryWords[w];
    else if (peopleWords[w] && words.length + terms.length > 1) country = peopleWords[w];
    else if (regionWords[w]) region = regionWords[w];
    else if (degreeWords[w]) { level = degreeWords[w]; terms.push(w); }
    else if (levelWords[w]) level = levelWords[w];
    else if (w === "it" ? /(^it\b|\bit$|\bin it\b|\bit (course|job|degree|engineer|in|field|sector|bachelor|master|diploma))/.test(full) : !ignored.has(w)) terms.push(w);
  }
  if (words.includes("btech") || words.includes("mtech")) terms.push("engineering");
  return { country, region, level, terms: [...new Set(terms)], scholarship: /\bscholarships?\b/.test(full), full };
}

type Asked = { terms: string[]; country?: string; region?: Region; level?: Level };
type Found = { score: number; match: Match; rest: string[] };
const order = new Map(allUniversities.map((u, i) => [u.slug, i]));

/** Universities that fit everything asked. `near` also lets a neighbouring subject count. */
function find({ terms, country, region, level }: Asked, full: string, near = false): Found[] {
  return index.flatMap((i) => {
    const u = i.university;
    if ((country && u.country !== country) || (region && !inside(u, region))) return [];
    const named = terms.length > 0 && !(meaning.has(full) && plain(u.name) !== full) && [u.name, aliases[u.slug] ?? ""].some((n) => ` ${plain(n)} `.includes(` ${full} `));
    // Subject words sit in many names ("Business School"), so there they only count when the whole name is typed.
    const inName = terms.filter((w) => literal(i.name, w) && (named || !meaning.has(w)));
    const rest = terms.filter((w) => !inName.includes(w));
    const ofLevel = i.courses.filter((c) => !level || c.course.level === level);
    if (level && !ofLevel.length) return [];
    const courses = rest.length ? ofLevel.filter((c) => rest.every((w) => hits(c.text, w) || (near && nears(c.text, w)))) : [];
    // A word such as "helsinki" can sit in both the name and a course title: the name is enough.
    if (rest.length && !courses.length) return [];
    // Titles that say the word itself come first, then those that begin with it.
    const rank = (t: string) => rest.reduce((n, w) => n + (literal(t, w) ? 4 : starts(t, main(w)) ? 3 : hits(t, w) ? 2 : nearness(t, w)) + ([w, ...(meaning.get(w)?.same ?? [])].some((x) => t.startsWith(x.replace(".", ""))) ? 1 : 0), 0);
    const sorted = courses.map((c, n) => ({ c, n, r: rank(c.text) })).sort((a, b) => b.r - a.r || a.n - b.n);
    // Finland is BEA's priority, then its other recommendations.
    const score = (named ? 500 : 0) + inName.length * 100 + (sorted[0]?.r ?? 0) * 10 + (u.region === "Finland" ? 12 : u.region === "Europe" ? 6 : 0) + (u.recommended ? 6 : 0) + Math.min(courses.length, 6);
    return [{ score, match: { university: u, courses: [...new Set(sorted.map((s) => s.c.course))] }, rest }];
  }).sort((a, b) => b.score - a.score || order.get(a.match.university.slug)! - order.get(b.match.university.slug)!);
}

/** Does the word mean anything to any course or university? */
const means = new Map<string, boolean>();
const useful = (w: string) => {
  if (!means.has(w)) means.set(w, index.some((i) => literal(i.name, w) || i.courses.some((c) => hits(c.text, w) || nears(c.text, w))));
  return means.get(w)!;
};

export const featured = (): Match[] => allUniversities.filter((u) => u.recommended).map((university) => ({ university, courses: [] }));

export function search(query: string): SearchResult {
  const { country, region, level, terms: typed, scholarship, full } = read(query);
  const terms = typed.filter(useful);
  const base = { related: [] as Match[], programmes: [] as SearchResult["programmes"], subject: "", country, region, level };
  if (!typed.length && !country && !level && !region) {
    const all = featured();
    // "scholarship" on its own: the ones with a scholarship on record come first.
    if (scholarship) return { ...base, kind: "exact", matches: allUniversities.filter((u) => u.facts.some((f) => f.label === "Scholarship")).map((university) => ({ university, courses: [] })) };
    return { ...base, kind: "none", matches: all };
  }
  if (typed.length && !terms.length) return { ...base, kind: "nothing", matches: [] };

  const listed = terms.length && (!country || country === "Finland") ? programmeIndex.filter((p) => terms.every((w) => hits(p.text, w))).map(({ title, group }) => ({ title, group })) : [];
  const asked = { terms, country, region, level };
  const exact = find(asked, full);
  if (exact.length) {
    const have = new Set(exact.map((f) => f.match.university.slug));
    const related = exact[0].rest.length ? find(asked, full, true).filter((f) => !have.has(f.match.university.slug)).map((f) => f.match) : [];
    return { ...base, kind: "exact", matches: exact.map((f) => f.match), related, programmes: listed, subject: exact[0].rest.join(" ") };
  }

  // Nothing fits everything, so give way one step at a time: neighbouring subject, level, country, then any one of the subjects.
  const either = (o: Omit<Asked, "terms">) => terms.flatMap((w) => find({ ...o, terms: [w] }, full));
  const steps: (() => Found[])[] = [
    () => find(asked, full, true),
    () => find({ ...asked, level: undefined }, full, true),
    () => find({ terms, level }, full),
    () => find({ terms }, full, true),
    () => either({ country, region, level }),
    () => either({}),
    () => (country || region ? find({ terms: [], country, region }, full) : []),
  ];
  const close: Found[] = [];
  for (const step of terms.length ? steps : steps.slice(1, 2)) {
    for (const f of step()) if (!close.some((c) => c.match.university.slug === f.match.university.slug)) close.push(f);
    if (close.length >= 3) break;
  }
  return { ...base, kind: close.length ? "close" : "nothing", matches: close.slice(0, 12).map((f) => f.match), programmes: listed, subject: close[0]?.rest.join(" ") ?? "" };
}

export type Suggestion = { text: string; kind: "course" | "university" | "country" };
export const popular = ["Nursing in Finland", "Business in Finland", "Artificial Intelligence", "Italy", "MBBS", "MBA"];
const awardWords: Record<Level, string> = { foundation: "Foundation", bachelor: "Bachelor's", master: "Master's", diploma: "diploma", doctorate: "PhD" };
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
  const { matches, country, level, subject, kind } = search(query);
  const words = q.split(" ");
  for (const u of allUniversities) {
    const name = nameOf(u);
    if (words.every((w) => ` ${name}`.includes(` ${w}`)) || (subject && !country && literal(name, subject))) out.push({ text: u.name, kind: "university" });
  }

  // Titles taught at the most universities come first, after those that begin with what was typed.
  const titles = new Map<string, { title: string; count: number }>();
  const short = (t: string) => t.replace(/ \(.*?\)/g, "").replace(" - ", ", ");
  const wanted = read(query).terms;
  if (kind === "exact") for (const m of matches) for (const t of new Set(m.courses.map((c) => short(c.title)))) if (wanted.every((w) => hits(plain(t), w))) titles.set(plain(t), { title: t, count: (titles.get(plain(t))?.count ?? 0) + 1 });
  const ending = `${level ? ` ${awardWords[level]}` : ""}${country ? ` in ${country}` : ""}`;
  const begins = [subject, ...(meaning.get(subject)?.same ?? [])];
  const first = (t: string) => (begins.findIndex((x) => plain(t).startsWith(x)) + begins.length + 1) % (begins.length + 1);
  const ranked = [...titles.values()].sort((a, b) => first(a.title) - first(b.title) || b.count - a.count || a.title.length - b.title.length);
  for (const { title } of ranked) out.push({ text: title + ending, kind: "course" });

  // Short forms can put a level into a title, such as "(BBA)", so make sure each one still finds something.
  return out.filter((x) => plain(x.text) !== q).slice(0, limit * 3).filter((x) => search(x.text).kind === "exact").slice(0, limit);
}

/** Filters one university's course list with the same rules as the main search. */
export function filterCourses(courses: Course[], query: string) {
  const { terms, level } = read(query);
  if (!terms.length && !level) return courses;
  const text = (c: Course) => plain(`${c.title} ${c.detail ?? ""}`);
  const list = courses.filter((c) => (!level || c.level === level) && terms.every((w) => hits(text(c), w)));
  return list.length ? list : courses.filter((c) => (!level || c.level === level) && terms.length > 0 && terms.every((w) => hits(text(c), w) || nears(text(c), w)));
}
