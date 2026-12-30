import assert from "node:assert/strict";
import { test } from "node:test";
import { calculate, cleanBudget, emptyBudget } from "../lib/discovery/budget";
import { findInstitution, institutions } from "../lib/discovery/data/institutions";
import { programmes } from "../lib/discovery/data/programmes";
import { guides } from "../lib/discovery/data/guides";
import { scholarships } from "../lib/discovery/data/scholarships";
import { checkEligibility } from "../lib/discovery/eligibility";
import { cleanProfile, intakeOptions } from "../lib/discovery/profile";
import { parseEcb, toEur } from "../lib/discovery/rates";
import { autoDone, roadmap } from "../lib/discovery/roadmap";
import { programmeFee, searchInstitutions, searchProgrammes, searchScholarships, windowState } from "../lib/discovery/search";
import { defaultSpotlight, parseSpotlight } from "../lib/spotlight/content";
import { destinations } from "../lib/site";

const now = new Date("2026-12-30T10:00:00Z");
const at = (s: string) => findInstitution(s)!;

test("data: every record points at something real, with unique ids", () => {
  assert.equal(new Set(institutions.map((i) => i.slug)).size, institutions.length);
  assert.equal(new Set(programmes.map((p) => p.id)).size, programmes.length);
  for (const p of programmes) assert.ok(findInstitution(p.institution), p.id);
  for (const p of programmes) assert.equal(p.status === "official", !!p.source, `${p.id}: official needs a source`);
  for (const s of scholarships) s.institutions.forEach((i) => assert.ok(findInstitution(i), s.id));
  assert.deepEqual(new Set(guides.map((g) => g.destination)), new Set(destinations.map((d) => d.slug)));
  for (const i of institutions) for (const r of [...i.fees, ...i.rules, ...i.windows]) assert.match(r.source.url, /^https:\/\//);
  for (const i of institutions.filter((x) => x.relation === "general")) assert.equal(i.fees.length + i.rules.length, 0);
});

test("budget: first year, later years and total add up", () => {
  const t = calculate({ ...emptyBudget, tuition: 9500, housing: 400, food: 250, transport: 50, personal: 100, insurance: 300, travel: 700, application: 550, years: 3 });
  assert.equal(t.monthlyLiving, 800);
  assert.equal(t.firstYear, 9500 + 9600 + 300 + 700 + 550);
  assert.equal(t.recurring, 9500 + 9600 + 300 + 700);
  assert.equal(t.total, t.firstYear + 2 * t.recurring);
  assert.deepEqual(t.missing, []);
});
test("budget: scholarships by percent, amount and year", () => {
  const b = { ...emptyBudget, tuition: 10000, years: 3 };
  assert.equal(calculate({ ...b, scholarship: 10, scholarshipWhen: "first" }).saved, 1000);
  assert.equal(calculate({ ...b, scholarship: 30, scholarshipWhen: "later" }).saved, 6000);
  assert.equal(calculate({ ...b, scholarship: 4000, scholarshipKind: "amount", scholarshipWhen: "first-two" }).saved, 8000);
  assert.equal(calculate({ ...b, scholarship: 99999, scholarshipKind: "amount" }).total, 0, "never below zero");
  assert.equal(calculate({ ...b, scholarship: 30, scholarshipWhen: "later" }).recurring, 7000);
});
test("budget: half years, one-year degrees and missing amounts", () => {
  assert.equal(calculate({ ...emptyBudget, tuition: 10000, years: 3.5 }).total, 35000);
  const one = calculate({ ...emptyBudget, tuition: 10000, years: 1 });
  assert.equal(one.recurring, 0);
  assert.equal(one.firstYear, one.total);
  assert.ok(one.missing.includes("Food"));
  assert.equal(calculate({ ...emptyBudget, mode: "published", published: 800, years: 1 }).total, 9600);
  assert.deepEqual(cleanBudget({ tuition: -5, food: "x", years: 99, mode: "?" }), { ...emptyBudget, years: 3 });
});

test("eligibility: all four outcomes, with reasons", () => {
  const good = { education: "class12", level: "bachelor", marks: 78, grading: "percent", english: "passed", ielts: 6.5 } as const;
  const meets = checkEligibility(good, at("limerick"), undefined, now);
  assert.equal(meets.title, "Appears to meet published requirements");
  const low = checkEligibility({ ...good, marks: 60 }, at("limerick"), undefined, now);
  assert.equal(low.title, "Some requirements may not be met");
  assert.match(low.checks.find((c) => c.id === "marks")!.reason, /60% is below the published 70%/);
  assert.equal(checkEligibility({ ...good, english: "booked" }, at("limerick"), undefined, now).title, "Additional information required");
  assert.equal(checkEligibility(good, at("karelia"), undefined, now).title, "Manual counsellor review recommended");
  assert.equal(checkEligibility({ ...good, marks: 7.8, grading: "cgpa10" }, at("limerick"), undefined, now).title, "Manual counsellor review recommended");
});
test("eligibility: Master's needs a Bachelor's; empty profile asks for more; no chances or guarantees", () => {
  assert.equal(checkEligibility({ education: "class12", level: "master" }, at("university-of-oulu"), undefined, now).outcome, "may-not");
  assert.equal(checkEligibility({ education: "bachelor-now", level: "master", english: "passed", ielts: 7 }, at("university-of-oulu"), undefined, now).outcome, "more-info");
  assert.equal(checkEligibility({}, at("seamk"), undefined, now).outcome, "more-info");
  for (const i of institutions) assert.doesNotMatch(JSON.stringify(checkEligibility({ level: "bachelor", education: "class12" }, i, undefined, now)), /guarantee|chance|probab/i);
});

test("search: text, accents, filters and missing fees", () => {
  assert.deepEqual(searchInstitutions({ q: "abo" }).map((i) => i.slug), ["abo-akademi"]);
  assert.ok(searchInstitutions({ q: "nursing finland" }).some((i) => i.slug === "seamk"));
  assert.deepEqual(searchInstitutions({ destination: "finland" }).slice(0, 5).map((i) => i.slug), ["haaga-helia", "seamk", "lapland-amk", "humak", "xamk"]);
  const cheap = searchInstitutions({ destination: "finland", level: "bachelor", maxFee: 10000 });
  assert.deepEqual(cheap.map((i) => i.slug), ["seamk", "lapland-amk", "karelia", "centria"]);
  assert.ok(searchInstitutions({ list: "general" }).every((i) => i.relation === "general"));
  assert.equal(searchInstitutions({ q: "zzz" }).length, 0);
  assert.ok(searchInstitutions({ open: true }, null, now).some((i) => i.slug === "humak"));
  assert.ok(!searchInstitutions({ open: true }, null, new Date("2027-06-10")).some((i) => i.slug === "centria"));
  assert.equal(windowState({ from: "2027-01-07", to: "2027-01-21" }, now), "soon");
});
test("search: programmes, their fees and scholarships by profile", () => {
  assert.ok(searchProgrammes({ field: "automation" }).length >= 2);
  const fee = (id: string) => programmeFee(programmes.find((p) => p.id === id)!)?.amount;
  assert.equal(fee("tokyo-international-university--data-science-and-ai"), 1400000);
  assert.equal(fee("maynooth--business-bachelor-s-degree"), 17000);
  assert.equal(fee("seamk--nursing"), 9500);
  assert.equal(fee("haaga-helia--international-business"), undefined);
  assert.equal(fee("maynooth--computer-science-bachelor-s-degree"), 18000);
  assert.equal(fee("limerick--accounting"), undefined, "no guess when the fee depends on the course");
  assert.ok(searchScholarships({ destination: "finland", level: "master" }).every((s) => s.destination === "finland" && s.levels.includes("master")));
});

test("profile: only valid values survive, and unknown fields such as contact details are dropped", () => {
  assert.deepEqual(cleanProfile({ level: "bachelor", field: "nope", marks: 12, grading: "cgpa10", email: "a@b.c", phone: "1", destination: "finland" }), { level: "bachelor", destination: "finland", grading: "cgpa10" });
  assert.deepEqual(cleanProfile(null), {});
  assert.deepEqual(intakeOptions(now).map((o) => o.value), ["spring-2027", "autumn-2027", "spring-2028", "autumn-2028"]);
});

test("roadmap: one recommended stage, done stages from activity and ticks", () => {
  const a = { profile: { destination: "finland", field: "business", level: "bachelor" }, shortlist: ["seamk"], checked: false, done: [] } as const;
  assert.deepEqual(autoDone({ ...a, shortlist: [...a.shortlist], done: [] }), ["opportunities", "shortlist"]);
  const r = roadmap({ ...a, shortlist: [...a.shortlist], done: [] });
  assert.equal(r.length, 8);
  assert.deepEqual(r.filter((s) => s.state === "recommended").map((s) => s.id), ["requirements"]);
});

test("rates: reads the ECB file and converts", () => {
  const r = parseEcb(`<Cube time='2026-12-30'><Cube currency='JPY' rate='160.0'/><Cube currency='INR' rate='100.5'/></Cube>`)!;
  assert.equal(r.date, "2026-12-30");
  assert.equal(toEur(1600, "JPY", r), 10);
  assert.equal(toEur(100, "CAD", r), undefined);
  assert.equal(parseEcb("<html>blocked</html>"), null);
});

test("spotlight: valid content passes, bad content is refused", () => {
  assert.ok(!("error" in parseSpotlight(defaultSpotlight)), "default is valid");
  assert.ok("error" in parseSpotlight({ ...defaultSpotlight, country: "Atlantis" }));
  assert.ok("error" in parseSpotlight({ ...defaultSpotlight, poster: "javascript:alert(1)" }));
});
