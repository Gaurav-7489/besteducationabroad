import { bea } from "../config";
import type { EnquiryDocument } from "../templates";
import { sendEmail } from "./email";
import type { Channel, Outcome } from "./outcome";
import { sendWhatsapp } from "./whatsapp";

const senders: Record<Channel, (doc: EnquiryDocument, png: Uint8Array) => Promise<Outcome>> = { email: sendEmail, whatsapp: sendWhatsapp };
const channels = Object.keys(senders) as Channel[];

/** References and outcomes only. Nothing here identifies a person. */
export function logDelivery(reference: string, channel: Channel, outcome: { status: string; id?: string; reason?: string }) {
  const line = JSON.stringify({ event: "enquiry_delivery", reference, channel, ...outcome });
  if (outcome.status === "failed" || outcome.status === "unknown" || outcome.status === "not_configured") console.error(line);
  else console.log(line);
}

async function attempt(channel: Channel, doc: EnquiryDocument, png: Uint8Array, delays: number[]): Promise<Outcome> {
  for (let i = 0; ; i++) {
    const outcome = await senders[channel](doc, png).catch((e: Error): Outcome => ({ status: "unknown", reason: e.name }));
    logDelivery(doc.reference, channel, outcome);
    if (outcome.status !== "failed" || !outcome.retry || i >= delays.length) return outcome;
    await new Promise((r) => setTimeout(r, delays[i]));
  }
}

/**
 * Recent submissions on this server instance, so a second click or a retry
 * never repeats a channel that already worked. Memory only: it is lost on a
 * restart and not shared between instances (see docs/smartconnect/README.md).
 */
type Entry = { at: number; runs: Partial<Record<Channel, { promise: Promise<Outcome>; outcome?: Outcome }>> };
const recent = new Map<string, Entry>();
const KEEP = 60 * 60_000;

/**
 * Sends to both channels at once. `submitted` settles as soon as one provider
 * accepts, or when both have given up; `done` when nothing is left running.
 */
export function deliver(doc: EnquiryDocument, png: Uint8Array, delays = [1000, 3000]): { submitted: Promise<boolean>; done: Promise<Record<Channel, Outcome>> } {
  const { VERCEL_ENV, BEA_ENQUIRY_EMAIL, BEA_WHATSAPP_RECIPIENT } = process.env;
  if (VERCEL_ENV === "production" && ((BEA_ENQUIRY_EMAIL && BEA_ENQUIRY_EMAIL !== bea.email) || (BEA_WHATSAPP_RECIPIENT && BEA_WHATSAPP_RECIPIENT.replace(/\D/g, "") !== bea.whatsappNumber)))
    console.warn("Enquiries are going to a recipient that isn't BEA's official address in lib/site.ts");

  const now = Date.now();
  for (const [key, e] of recent) if (now - e.at > KEEP) recent.delete(key);
  const entry = recent.get(doc.reference) ?? { at: now, runs: {} };
  recent.set(doc.reference, entry);

  const anyAccepted = channels.some((c) => entry.runs[c]?.outcome?.status === "accepted");
  for (const channel of channels) {
    const last = entry.runs[channel];
    // Running, accepted, or possibly sent while the other channel has it for certain: leave it alone.
    if (last && (!last.outcome || last.outcome.status === "accepted" || (last.outcome.status === "unknown" && anyAccepted))) continue;
    const run: NonNullable<typeof last> = { promise: attempt(channel, doc, png, delays) };
    run.promise = run.promise.then((o) => (run.outcome = o));
    entry.runs[channel] = run;
  }

  const runs = channels.map((c) => entry.runs[c]!.promise);
  const submitted = new Promise<boolean>((resolve) => {
    let left = runs.length;
    for (const r of runs) void r.then((o) => (o.status === "accepted" ? resolve(true) : --left === 0 && resolve(false)));
  });
  return { submitted, done: Promise.all(runs).then(([email, whatsapp]) => ({ email, whatsapp })) };
}
