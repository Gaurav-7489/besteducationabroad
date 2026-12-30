import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseLists } from "../lib/discovery/data/courses";
import { details } from "../lib/discovery/data/universities";
import { filterCourses, search } from "../lib/discovery/search";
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
    if (u.photo.src.includes("/campuses/")) assert.ok(u.photo.credit, `${u.slug}: photo needs a credit`);
    for (const f of u.facts) assert.match(f.url, /^https:\/\//);
    const ids = u.courses.map((c) => `${c.level}|${c.title}|${c.detail}`);
    assert.equal(new Set(ids).size, ids.length, `${u.slug}: duplicate course`);
    if (u.courses.length) assert.ok(u.courseList, `${u.slug}: courses need their official page`);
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

test("search: level words choose the level", () => {
  assert.ok(search("master's in computer science").matches.every((m) => m.courses.every((c) => c.level === "master")));
  assert.ok(search("mba").matches.length > 0 && search("mba").matches.every((m) => m.courses.every((c) => c.level === "master")));
  assert.ok(search("bba in canada").matches.every((m) => m.university.country === "Canada" && m.courses.every((c) => c.level === "bachelor")));
  assert.ok(!slugs("bachelors in finland").includes("helsinki-university"));
});

test("search: no fit still leads somewhere, and says so", () => {
  const none = search("zzqqxx");
  assert.equal(none.kind, "close");
  assert.ok(none.matches.length > 0);
  const germany = search("mechanical engineering in germany");
  assert.deepEqual([germany.kind, germany.country, germany.matches.length], ["close", "Germany", 0]);
  assert.equal(search("south korea").country, "South Korea");
});

test("course filter on a university page uses the same rules", () => {
  const { courses } = findUniversity("conestoga")!;
  assert.equal(filterCourses(courses, "").length, courses.length);
  assert.ok(filterCourses(courses, "animaton").some((c) => c.title === "Animation"));
  assert.equal(filterCourses(courses, "zzqqxx").length, 0);
});
