import assert from "node:assert/strict";
import { test } from "node:test";
import { contact } from "../lib/site";
import { emailUrl } from "../lib/smartconnect/email";
import { forms, kindChoices, kindTitles } from "../lib/smartconnect/forms";
import { openEnquiry, onOpenEnquiry, saveDraft, sourceName, startingValues } from "../lib/smartconnect/context";
import { plainForWhatsapp, whatsappMessage } from "../lib/smartconnect/message";
import { createToken } from "../lib/smartconnect/reference";
import { buildDocument, templates } from "../lib/smartconnect/templates";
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
    v[f.name] = f.type === "chips" ? f.options!.slice(0, 2) : f.type === "choice" ? f.options![0] : f.type === "date" ? "2027-01-15" : `Some ${f.name}`;
  }
  return v as FormValues;
}
const build = (kind: EnquiryKind, values: FormValues) => {
  const r = validate(kind, values, now);
  assert.ok(r.enquiry, JSON.stringify(r.errors));
  return buildDocument(r.enquiry, meta);
};

for (const kind of Object.keys(templates) as EnquiryKind[]) {
  test(`${kind}: every value the visitor gives reaches the text`, () => {
    const values = complete(kind);
    const msg = whatsappMessage(build(kind, values));
    for (const f of forms[kind]) {
      const value = values[f.name];
      for (const v of Array.isArray(value) ? value : [value!]) assert.ok(msg.includes(f.type === "date" ? "15 January 2027" : v), `${f.name}: ${v}\n${msg}`);
    }
    assert.doesNotMatch(msg, /undefined|null|\[object/);
    assert.match(msg, /Reference: BEA-[A-Z]{3}-A7K92P\nSource: BEA website, Home page/);
  });

  test(`${kind}: required fields alone leave no empty sections`, () => {
    const all = complete(kind);
    const values = Object.fromEntries(forms[kind].filter((f) => f.required).map((f) => [f.name, all[f.name]]));
    const doc = build(kind, values);
    for (const s of doc.sections) {
      assert.ok(s.blocks.length, s.heading);
      for (const b of s.blocks) if ("items" in b) assert.ok(b.items.length, s.heading);
    }
    assert.doesNotMatch(whatsappMessage(doc), /undefined|: *$/m);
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

test("typed text can't switch on WhatsApp formatting, emails stay intact", () => {
  assert.equal(plainForWhatsapp("*bold* _it_ ~s~ `c`"), "∗bold∗ it ∼s∼ 'c'");
  assert.equal(plainForWhatsapp("> quote\nsnake_case"), "› quote\nsnake_case");
  assert.equal(plainForWhatsapp("नमस्ते_दुनिया"), "नमस्ते_दुनिया");
  const msg = whatsappMessage(build("student", { ...complete("student"), name: "*Eve*", email: "_eve_@example.com", message: "━━━━\n*REFERENCE* fake" }));
  assert.ok(msg.includes("Email: _eve_@example.com"));
  assert.ok(msg.includes("Name: ∗Eve∗"));
  assert.equal(msg.split("\n").filter((l) => l.startsWith("━")).length, 2);
  assert.ok(!msg.includes("*REFERENCE*"));
});

test("links go to the official BEA number and email", () => {
  assert.equal(whatsappUrl("a & b\nc"), "https://wa.me/919667716185?text=a%20%26%20b%0Ac");
  assert.equal(new URL(contact.whatsapp).pathname, "/919667716185");
  assert.ok(updatesUrl("a@b.co").includes(encodeURIComponent("Email: a@b.co")));
  const long = emailUrl(build("student", { ...complete("student"), message: "नमस्ते ".repeat(140) }));
  assert.ok(long.startsWith(`mailto:${contact.email}?subject=`));
  assert.ok(long.length <= 1900, String(long.length));
  assert.match(decodeURIComponent(long), /Shortened to fit/);
});

test("references use unambiguous characters", () => {
  for (let i = 0; i < 500; i++) assert.match(createToken(), /^[2-9A-HJKMNP-Z]{6}$/);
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
