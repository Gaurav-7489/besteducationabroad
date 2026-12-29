import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import { deliver } from "../lib/smartconnect/delivery/deliver";
import { isCard } from "../lib/smartconnect/delivery/png";
import { createToken } from "../lib/smartconnect/reference";
import { buildDocument } from "../lib/smartconnect/templates";
import type { Enquiry } from "../lib/smartconnect/types";

// Provider calls are stubbed: these tests check what we send and how we react, not the real providers.
const png = new Uint8Array(readFileSync(new URL("../docs/smartconnect/samples/student.png", import.meta.url)));
const student: Enquiry = { kind: "student", name: "Aditya Sharma", email: "aditya@example.com", phone: "+91 98000 00000", country: "Finland", assistance: [] };
const callback: Enquiry = { kind: "callback", name: "Arjun Mehta", phone: "+91 98000 00000", time: "14:30", timezone: "Asia/Kolkata", topic: "Visa planning" };
const newDoc = (e: Enquiry = student) => buildDocument(e, { token: createToken(), createdAt: new Date(), source: "" });

type Call = { url: string; headers: Record<string, string>; body: any };
let calls: Call[] = [];
type Answer = () => Response | Promise<Response>;
const json = (status: number, body: object): Answer => () => Response.json(body, { status });
const lost = (code?: string): Answer => () => Promise.reject(Object.assign(new TypeError("fetch failed"), { cause: { code } }));
let answers: { resend: Answer[]; media: Answer[]; messages: Answer[] };
const count = (part: string) => calls.filter((c) => c.url.includes(part)).length;

globalThis.fetch = (async (url: string, init: RequestInit) => {
  calls.push({ url, headers: init.headers as Record<string, string>, body: init.body instanceof FormData ? init.body : JSON.parse(String(init.body)) });
  const list = url.includes("resend") ? answers.resend : url.endsWith("/media") ? answers.media : answers.messages;
  return (list.length > 1 ? list.shift()! : list[0])();
}) as typeof fetch;

beforeEach((t) => {
  calls = [];
  answers = { resend: [json(200, { id: "e1" })], media: [json(200, { id: "m1" })], messages: [json(200, { messages: [{ id: "wamid.1" }] })] };
  for (const k of Object.keys(process.env)) if (/^(EMAIL_|WHATSAPP_|BEA_)/.test(k)) delete process.env[k];
  Object.assign(process.env, { EMAIL_API_KEY: "ek", EMAIL_FROM: "BEA <enquiries@example.com>", WHATSAPP_ACCESS_TOKEN: "wt", WHATSAPP_PHONE_NUMBER_ID: "123" });
  const mock = (t as unknown as { mock?: { method: Function } }).mock;
  mock?.method(console, "log", () => {});
  mock?.method(console, "error", () => {});
});
const run = async (doc = newDoc()) => {
  const r = deliver(doc, png, [0, 0]);
  return { ok: await r.submitted, ...(await r.done) };
};

test("one submission sends the same PNG and reference to both official recipients", async () => {
  const doc = newDoc();
  const r = await run(doc);
  assert.deepEqual([r.ok, r.email.status, r.whatsapp.status], [true, "accepted", "accepted"]);

  const mail = calls.find((c) => c.url === "https://api.resend.com/emails")!;
  assert.deepEqual(mail.body.to, ["info@besteducationabroad.in"]);
  assert.equal(mail.body.from, "BEA <enquiries@example.com>");
  assert.equal(mail.body.reply_to, "aditya@example.com");
  assert.equal(mail.body.subject, `New Student Enquiry | ${doc.reference}`);
  assert.equal(mail.body.text, `Reference: ${doc.reference}\nName: Aditya Sharma\nPhone: +91 98000 00000\nEmail: aditya@example.com`);
  assert.equal(mail.body.attachments[0].filename, `BEA-Student-Enquiry-${doc.reference}.png`);
  assert.deepEqual(new Uint8Array(Buffer.from(mail.body.attachments[0].content, "base64")), png);
  assert.equal(mail.headers["Idempotency-Key"], `enquiry/${doc.reference}`);

  const media = calls.find((c) => c.url === "https://graph.facebook.com/v27.0/123/media")!;
  assert.equal(media.headers.Authorization, "Bearer wt");
  assert.deepEqual(new Uint8Array(await media.body.get("file").arrayBuffer()), png);
  assert.equal(media.body.get("file").type, "image/png");
  const msg = calls.find((c) => c.url.endsWith("/messages"))!.body;
  assert.equal(msg.to, "919667716185");
  assert.deepEqual(msg.image, { id: "m1", caption: `*Reference:* ${doc.reference}\n*Name:* Aditya Sharma\n*Phone:* +91 98000 00000\n*Email:* aditya@example.com` });
  assert.equal(msg.biz_opaque_callback_data, doc.reference);
});

test("approved template: image header plus contact values, with a separate template when there is no email", async () => {
  process.env.WHATSAPP_TEMPLATE_NAME = "bea_enquiry";
  const doc = newDoc(callback);
  await run();
  await run(doc);
  const [a, b] = calls.filter((c) => c.url.endsWith("/messages")).map((c) => c.body.template);
  assert.equal(a.name, "bea_enquiry");
  assert.equal(a.components[1].parameters.length, 4);
  assert.equal(b.name, "bea_enquiry_no_email");
  assert.deepEqual(b.components[0], { type: "header", parameters: [{ type: "image", image: { id: "m1" } }] });
  assert.deepEqual(b.components[1].parameters.map((p: any) => p.text), [doc.reference, "Arjun Mehta", "+91 98000 00000"]);
  assert.ok(!("reply_to" in calls.filter((c) => c.url.includes("resend"))[1].body));
});

test("missing credentials: nothing is sent and nothing is claimed", async () => {
  delete process.env.EMAIL_API_KEY;
  delete process.env.WHATSAPP_ACCESS_TOKEN;
  const r = await run();
  assert.deepEqual([r.ok, r.email.status, r.whatsapp.status, calls.length], [false, "not_configured", "not_configured", 0]);
});

test("one channel down: the enquiry counts, the other is retried a limited number of times", async () => {
  answers.resend = [json(500, { name: "internal_server_error" })];
  const r = await run();
  assert.deepEqual([r.ok, r.email.status, r.whatsapp.status], [true, "failed", "accepted"]);
  assert.equal(count("resend"), 3);
  assert.equal(count("/messages"), 1);
});

test("a retry after both failed repeats only what is needed", async () => {
  const doc = newDoc();
  answers.resend = [json(403, { name: "invalid_api_key" })];
  answers.messages = [json(400, { error: { code: 131047 } })];
  assert.equal((await run(doc)).ok, false);
  assert.equal(count("resend"), 1, "permanent errors aren't retried");
  answers.resend = [json(200, { id: "e2" })];
  assert.equal((await run(doc)).ok, true);
  const sentBefore = count("resend");
  await run(doc);
  assert.equal(count("resend"), sentBefore, "an accepted channel is never sent again");
});

test("double submission at the same moment sends once", async () => {
  const doc = newDoc();
  await Promise.all([run(doc), run(doc)]);
  assert.deepEqual([count("resend"), count("/messages")], [1, 1]);
});

test("timeouts: email repeats under its idempotency key, WhatsApp is not repeated once it may have been sent", async () => {
  answers.resend = [lost(), json(200, { id: "e1" })];
  answers.messages = [lost()];
  const r = await run();
  assert.deepEqual([r.email.status, count("resend"), r.whatsapp.status, count("/messages")], ["accepted", 2, "unknown", 1]);
});

test("WhatsApp is retried when it was throttled, unreachable, or failed during upload", async () => {
  answers.media = [json(500, {}), json(200, { id: "m1" })];
  answers.messages = [json(400, { error: { code: 130429 } }), lost("ENOTFOUND"), json(200, { messages: [{ id: "w" }] })];
  const doc = newDoc();
  const r = deliver(doc, png, [0, 0, 0]);
  assert.equal((await r.done).whatsapp.status, "accepted");
});

test("logs hold references and outcomes, never personal details", async (t) => {
  const lines: string[] = [];
  t.mock.method(console, "log", (l: string) => lines.push(l));
  t.mock.method(console, "error", (l: string) => lines.push(l));
  answers.messages = [json(400, { error: { code: 100, message: "bad +919667716185 Aditya" } })];
  await run();
  assert.equal(lines.length, 2);
  assert.doesNotMatch(lines.join(), /Aditya|98000|9667|example\.com/);
});

test("only a complete, card-shaped PNG is accepted", () => {
  assert.ok(isCard(png));
  assert.ok(!isCard(png.subarray(0, png.length - 5)), "cut off");
  assert.ok(!isCard(new Uint8Array([...png, 1])), "extra data");
  assert.ok(!isCard(new Uint8Array([0xff, 0xd8, ...png.subarray(2)])), "not a PNG");
  assert.ok(!isCard(new TextEncoder().encode("<svg/>".repeat(20))));
  const wide = png.slice();
  wide[18] = 0x20;
  assert.ok(!isCard(wide), "wrong size");
});
