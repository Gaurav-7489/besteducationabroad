import assert from "node:assert/strict";
import { test } from "node:test";
import { contact } from "../lib/site";
import { forms, kindChoices, kindTitles } from "../lib/smartconnect/forms";
import { openEnquiry, onOpenEnquiry, saveDraft, sourceName, startingValues } from "../lib/smartconnect/context";
import { emailBody, emailSubject, plainForWhatsapp, whatsappCaption } from "../lib/smartconnect/message";
import { createToken, TOKEN } from "../lib/smartconnect/reference";
import { buildDocument, templates } from "../lib/smartconnect/templates";
import { formatDay, localZone, quarterHours, zoneLabel, zones } from "../lib/smartconnect/time";
import type { EnquiryKind, FormValues } from "../lib/smartconnect/types";
import { multiLine, validate } from "../lib/smartconnect/validation";
import { updatesUrl, whatsappUrl } from "../lib/smartconnect/whatsapp";

const now = new Date("2026-12-29T10:00:00");
const meta = { token: "A7K92P", createdAt: now, source: "Home page" };
const person = { name: "Aditya Sharma", email: "aditya_s@example.com", phone: "+91 98000 00000" };

/** A valid value for every field a kind asks for. */
function complete(kind: EnquiryKind): FormValues {
  const v: Record<string, unknown> = { ...person };
  for (const f of forms[kind]) {
    if (f.name in v) continue;
    v[f.name] = f.type === "chips" ? f.options!.slice(0, 2) : f.type === "choice" ? f.options![0] : f.type === "date" ? "2027-01-15" : f.type === "time" ? "14:30" : f.type === "zone" ? "Asia/Kolkata" : `Some ${f.name}`;
  }
  return v as FormValues;
}
const build = (kind: EnquiryKind, values: FormValues) => {
  const r = validate(kind, values, now);
  assert.ok(r.enquiry, JSON.stringify(r.errors));
  return buildDocument(r.enquiry, meta);
};

for (const kind of Object.keys(templates) as EnquiryKind[]) {
  test(`${kind}: every value the visitor gives reaches the card, and only contact details reach the text`, () => {
    const values = complete(kind);
    const doc = build(kind, values);
    const card = JSON.stringify(doc);
    for (const f of forms[kind]) {
      const value = values[f.name];
      for (const v of Array.isArray(value) ? value : [value!]) assert.ok(card.includes(f.type === "date" ? "2027-01-15" : f.type === "zone" ? "India (IST)" : v), `${f.name}: ${v}`);
    }
    assert.doesNotMatch(card, /undefined|\[object|Asia\//);
    const email = kind === "callback" ? "" : `\n*Email:* ${person.email}`;
    assert.equal(whatsappCaption(doc), `*Reference:* ${doc.reference}\n*Name:* ${person.name}\n*Phone:* ${person.phone}${email}`);
    assert.equal(emailBody(doc), whatsappCaption(doc).replace(/\*/g, ""));
    assert.match(emailSubject(doc), /^New [A-Z][A-Za-z ]+ \| BEA-[A-Z]{3}-A7K92P$/);
  });

  test(`${kind}: required fields alone leave no empty sections`, () => {
    const all = complete(kind);
    const values = Object.fromEntries(forms[kind].filter((f) => f.required).map((f) => [f.name, all[f.name]]));
    const doc = build(kind, values);
    for (const s of doc.sections) {
      assert.ok(s.blocks.length, s.heading);
      for (const b of s.blocks) if ("items" in b) assert.ok(b.items.length, s.heading);
    }
  });

  test(`${kind}: missing required fields are reported`, () => {
    const { errors } = validate(kind, {}, now);
    assert.deepEqual(Object.keys(errors!).sort(), forms[kind].filter((f) => f.required).map((f) => f.name).sort());
  });
}

test("reference codes and file names are unique per template", () => {
  const codes = Object.values(templates).map((t) => t.code);
  assert.equal(new Set(codes).size, codes.length);
  assert.equal(build("student", complete("student")).fileName, "BEA-Student-Enquiry-BEA-STU-A7K92P.png");
  assert.equal(build("partnership", complete("partnership")).fileName, "BEA-University-Partnership-BEA-UNI-A7K92P.png");
  for (const k of kindChoices) assert.ok(kindTitles[k.kind]);
});

test("email and mobile formats", () => {
  const errorsFor = (v: FormValues) => validate("student", { ...person, country: "Finland", ...v }, now).errors;
  for (const email of ["a@b.co", "first.last+tag@uni.ac.in"]) assert.equal(errorsFor({ email }), undefined, email);
  for (const email of ["a@b", "a b@c.com", "@c.com", "a@@c.com", "a@c..com"]) assert.ok(errorsFor({ email })?.email, email);
  for (const phone of ["9800000000", "+358 40 123 4567", "(0124) 400-1234"]) assert.equal(errorsFor({ phone }), undefined, phone);
  for (const phone of ["12345", "98000abc00", "+1234567890123456", "+-+-+-+"]) assert.ok(errorsFor({ phone })?.phone, phone);
});

test("consultation dates in the past are refused, today is allowed", () => {
  const v = complete("consultation");
  assert.ok(validate("consultation", { ...v, date: "2026-12-28" }, now).errors?.date);
  assert.ok(validate("consultation", { ...v, date: "2026-12-29" }, now).enquiry);
});

test("message length is limited and line breaks are bounded", () => {
  assert.ok(validate("student", { ...complete("student"), message: "x".repeat(1001) }, now).errors?.message);
  const many = multiLine(Array.from({ length: 200 }, (_, i) => `l${i}`).join("\n"));
  assert.equal(many.split("\n").length, 20);
  assert.ok(many.includes("l199"));
  assert.equal(multiLine("a\r\n\r\n\r\n\r\nb"), "a\n\nb");
});

test("typed text can't switch on WhatsApp formatting or add lines, emails stay intact", () => {
  assert.equal(plainForWhatsapp("*bold* _it_ ~s~ `c`"), "∗bold∗ it ∼s∼ 'c'");
  assert.equal(plainForWhatsapp("नमस्ते_दुनिया"), "नमस्ते_दुनिया");
  const doc = build("student", { ...complete("student"), name: "*Eve*\n*Phone:* 1", email: "_eve_@example.com" });
  assert.deepEqual(whatsappCaption(doc).split("\n").slice(1), ["*Name:* ∗Eve∗ ∗Phone:∗ 1", `*Phone:* ${person.phone}`, "*Email:* _eve_@example.com"]);
  assert.equal(emailBody(doc).split("\n").length, 4);
});

test("WhatsApp contact links go to the official BEA number", () => {
  assert.equal(whatsappUrl("a & b\nc"), "https://wa.me/919667716185?text=a%20%26%20b%0Ac");
  assert.equal(new URL(contact.whatsapp).pathname, "/919667716185");
  assert.ok(updatesUrl("a@b.co").includes(encodeURIComponent("Email: a@b.co")));
});

test("dates, times and time zones read simply", () => {
  assert.equal(formatDay(new Date(2026, 11, 29)), "29 Dec 2026");
  assert.equal(formatDay(new Date(2026, 8, 1)), "1 Sep 2026");
  assert.deepEqual([quarterHours[0], quarterHours[58], quarterHours.at(-1), quarterHours.length], ["00:00", "14:30", "23:45", 96]);
  const winter = new Date(2027, 0, 15, 12);
  const summer = new Date(2027, 6, 15, 12);
  for (const [id, w, s] of [
    ["Asia/Kolkata", "India (IST)", "India (IST)"],
    ["Europe/London", "United Kingdom (GMT)", "United Kingdom (BST)"],
    ["Europe/Berlin", "Germany (CET)", "Germany (CEST)"],
    ["Europe/Dublin", "Ireland (GMT)", "Ireland (IST)"],
    ["Asia/Dubai", "UAE (GST)", "UAE (GST)"],
    ["Australia/Sydney", "Australia, Sydney (AEDT)", "Australia, Sydney (AEST)"],
    ["Asia/Tashkent", "Tashkent (GMT+5)", "Tashkent (GMT+5)"],
  ]) {
    assert.equal(zoneLabel(id, winter), w);
    assert.equal(zoneLabel(id, summer), s);
  }
  assert.equal(new Set(zones.map((z) => z.id)).size, zones.length);
  // Zones listed without a summer name really don't change their clocks, and the others do.
  for (const z of zones) assert.equal(zoneLabel(z.id, winter) !== zoneLabel(z.id, summer), !!z.summer, z.id);
  assert.doesNotThrow(localZone);
});

test("choices, times and zones outside the lists are refused", () => {
  const bad = (v: object) => Object.keys(validate("callback", { ...complete("callback"), ...v } as FormValues, now).errors ?? {});
  for (const time of ["2:30 PM", "24:00", "14:60", "Afternoon"]) assert.deepEqual(bad({ time }), ["time"], time);
  assert.deepEqual(bad({ timezone: "Mars/Base" }), ["timezone"]);
  assert.deepEqual(bad({ topic: "<b>x</b>" }), ["topic"]);
  const chips = validate("student", { ...complete("student"), assistance: ["x".repeat(500), { a: 1 }] } as unknown as FormValues, now).enquiry as { assistance: string[] };
  assert.deepEqual(chips.assistance, ["x".repeat(80)]);
});

test("references use unambiguous characters", () => {
  for (let i = 0; i < 500; i++) assert.match(createToken(), TOKEN);
});

test("context: the latest click wins, contact details carry over", () => {
  saveDraft("student", { ...person, country: "Canada", message: "Hi" });
  assert.deepEqual(startingValues({ kind: "destination", values: { country: "Finland" } }), { ...person, country: "Finland" });
  assert.equal(startingValues({ kind: "student", values: { country: "Finland" } }).country, "Finland");
  assert.equal(startingValues({ kind: "student" }).message, "Hi");
  assert.equal(sourceName("/destination", "Finland card"), "Destinations page, Finland card");
  assert.equal(sourceName("/blogs/some-post"), "Blog article");
  let got: string | undefined;
  const off = onOpenEnquiry((r) => (got = r.kind));
  openEnquiry({ kind: "visa" });
  off();
  assert.equal(got, "visa");
});
