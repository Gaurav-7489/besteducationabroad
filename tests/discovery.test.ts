import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseLists } from "../lib/discovery/data/courses";
import { details } from "../lib/discovery/data/universities";
import { filterCourses, popular, search, suggest } from "../lib/discovery/search";
import { allUniversities, findUniversity } from "../lib/discovery/universities";
import { universities } from "../lib/site";

const slugs = (q: string) => search(q).matches.map((m) => m.university.slug);
const titles = (q: string, slug: string) => search(q).matches.find((m) => m.university.slug === slug)?.courses.map((c) => c.title) ?? [];

test("data: every university has details, a photo that exists and unique courses", () => {
  const known = universities.map((u) => u.slug).sort();
  assert.deepEqual(Object.keys(details).sort(), known);
  assert.ok(Object.keys(courseLists).every((s) => known.includes(s)));
  for (const u of allUniversities) {
    assert.ok(existsSync(`public${u.photo.src}`), u.photo.src);
    assert.ok(u.photo.alt, `${u.slug}: photo needs a description`);
    if (u.photo.src.includes("/campuses/")) assert.ok(u.photo.credit || u.photo.source, `${u.slug}: photo needs a credit`);
    for (const f of u.facts) if (f.url) assert.match(f.url, /^https:\/\//); else assert.ok(u.fromGuide || u.country === "Italy", `${u.slug}: ${f.label} needs its source`);
    const ids = u.courses.map((c) => `${c.level}|${c.title}|${c.detail}`);
    assert.equal(new Set(ids).size, ids.length, `${u.slug}: duplicate course`);
    if (u.courses.length && !u.fromGuide) assert.ok(u.courseList, `${u.slug}: courses need their official page`);
  }
});

test("search: nothing typed shows BEA's recommendations", () => {
  for (const q of ["", "  ", "university", "study in"]) assert.equal(search(q).kind, "none", q);
  assert.ok(search("").matches.length > 5 && search("").matches.every((m) => m.university.recommended));
});

test("search: course and country together", () => {
  const r = search("nursing in Finland");
  assert.equal(r.kind, "exact");
  assert.equal(r.subject, "nursing");
  assert.ok(r.matches.every((m) => m.university.country === "Finland" && m.courses.every((c) => /nursing/i.test(c.title))));
  assert.ok(["seamk", "lapland-amk", "xamk", "diaconia", "centria"].every((s) => slugs("nursing in finland").includes(s)));
});

test("search: spelling, accents, short forms and part of a word", () => {
  assert.deepEqual(slugs("nursng finlnd"), slugs("nursing finland"));
  assert.equal(slugs("Abo Akademi")[0], "abo-akademi");
  assert.equal(slugs("limrick")[0], "limerick");
  assert.equal(slugs("haaga helia")[0], "haaga-helia");
  assert.equal(slugs("tiu")[0], "tokyo-international-university");
  assert.ok(titles("AI", "trent").includes("Artificial Intelligence"));
  assert.ok(titles("IT", "xamk").includes("Information Technology"));
  assert.ok(slugs("nurs").includes("seamk"));
  assert.ok(slugs("Seinajoki").includes("seamk"));
});

test("search: other names for a university, and its own name, find it", () => {
  for (const [q, slug] of [["TIU", "tokyo-international-university"], ["Diak", "diaconia"], ["Lapland University of Applied Sciences", "lapland-amk"], ["Seinäjoki UAS", "seamk"], ["University of Helsinki", "helsinki-university"], ["Helsinki University", "helsinki-university"]]) {
    assert.equal(search(q).kind, "exact", q);
    assert.equal(slugs(q)[0], slug, q);
  }
  for (const u of allUniversities) assert.ok(slugs(u.name).includes(u.slug), u.name);
});

test("search: level words choose the level", () => {
  assert.ok(search("master's in computer science").matches.every((m) => m.courses.every((c) => c.level === "master")));
  assert.ok(search("mba").matches.length > 0 && search("mba").matches.every((m) => m.courses.every((c) => c.level === "master")));
  assert.ok(search("bba in canada").matches.every((m) => m.university.country === "Canada" && m.courses.every((c) => c.level === "bachelor")));
  assert.ok(!slugs("bachelors in finland").includes("helsinki-university"));
});

test("search: when nothing fits it says so and shows nothing else", () => {
  for (const q of ["zzqqxx", "south korea"]) {
    assert.equal(search(q).kind, "nothing", q);
    assert.equal(search(q).matches.length, 0, q);
  }
  assert.equal(search("south korea").country, "South Korea");
});

test("search: full sentences and everyday words find the subject", () => {
  for (const q of ["nursing course for indian students", "I want to study nursing abroad", "best nursing colleges", "nurse", "nurses"]) assert.deepEqual(slugs(q).sort(), slugs("nursing").sort(), q);
  assert.ok(slugs("nursing").length >= 17);
  const finds: [string, RegExp][] = [["lawyer", /law|legal/i], ["doctor", /medicine/i], ["cooking", /culinary|baking|restaurant/i], ["pilot", /aviation|aeronaut/i], ["car", /motive|vehicle|automo/i], ["hotel management", /hospitality|hotel|restaurant|culinary/i], ["teacher", /teach|educat/i], ["coding", /software|programming|comput/i], ["hacker", /cyber|security/i]];
  for (const [q, title] of finds) {
    const r = search(q);
    assert.equal(r.kind, "exact", q);
    for (const m of r.matches) assert.match(m.courses[0].title, title, `${q}: ${m.university.slug}`);
  }
  assert.deepEqual(slugs("cheap mbbs in georgia"), ["gruni", "ciu"]);
  assert.ok(!titles("art", "conestoga").includes("Applied Artificial Intelligence and Machine Learning"));
});

test("search: when nothing fits exactly it offers the nearest and says so", () => {
  for (const q of ["mechanical engineering in germany", "animation in finland", "nursing in italy", "mba in usa", "phd in finland"]) {
    const r = search(q);
    assert.equal(r.kind, "close", q);
    assert.ok(r.matches.length, q);
  }
  assert.ok(search("mechanical engineering in germany").matches.every((m) => m.courses.length));
});

test("search: Finland comes first when titles match equally, and related subjects are kept apart", () => {
  assert.ok(search("nursing").matches.slice(0, 5).every((m) => m.university.country === "Finland"));
  const r = search("business");
  assert.ok(!r.related.some((x) => r.matches.some((m) => m.university.slug === x.university.slug)));
  assert.equal(allUniversities[0].country, "Finland");
  assert.deepEqual(allUniversities.slice(5, 10).map((u) => u.slug), ["samk", "university-of-turku", "vamk", "tampere-university", "hamk"]);
});

test("suggestions: fit what is typed, and each one has results", () => {
  const texts = (q: string) => suggest(q).map((s) => s.text);
  assert.deepEqual(texts(""), popular);
  assert.ok(texts("nur").includes("Nursing"));
  assert.ok(texts("nursing in").includes("Nursing in Finland"));
  assert.deepEqual(texts("nursing in fi"), ["Nursing in Finland"]);
  assert.ok(texts("fin").includes("Finland"));
  assert.ok(texts("haag").includes("Haaga-Helia"));
  assert.ok(texts("computer sceince").some((t) => t.startsWith("Computer Science")));
  assert.deepEqual(texts("zzqqxx"), []);
  assert.ok(!texts("germany").includes("germany"));
  for (const q of ["", "a", "b", "co", "eng", "ma", "mba", "it", "ai", "business", "bba in canada", "masters in data", "lim", "tokyo", "design", "nursing in", "phd"]) {
    const list = texts(q);
    assert.ok(list.length <= 7 && new Set(list).size === list.length, q);
    for (const t of list) assert.equal(search(t).kind, "exact", `${q} -> ${t}`);
  }
});

test("search: every course title finds its own university", () => {
  for (const u of allUniversities) for (const c of u.courses) assert.ok(slugs(c.title).includes(u.slug), `${u.slug}: ${c.title}`);
});

test("course filter on a university page uses the same rules", () => {
  const { courses } = findUniversity("conestoga")!;
  assert.equal(filterCourses(courses, "").length, courses.length);
  assert.ok(filterCourses(courses, "animaton").some((c) => c.title === "Animation"));
  assert.equal(filterCourses(courses, "zzqqxx").length, 0);
});
