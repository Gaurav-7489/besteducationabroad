import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, siteKnowledge } from "@/lib/assistant/knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Model is configurable from Vercel env without a code change.
const MODEL = process.env.BEA_ASSISTANT_MODEL || "claude-opus-5-5";
const FAST = process.env.BEA_ASSISTANT_FAST === "1"; // Opus 5.5 fast mode: faster output, 2x price

const MAX_TURNS = 20;
const MAX_CHARS = 2000;

// Built once per server instance; stable text so the prompt cache stays warm.
const SYSTEM = `${SYSTEM_PROMPT}\n\n${siteKnowledge()}`;

// Basic per-IP rate limit (per server instance): 20 messages / 5 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 5 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

type Turn = { role: "user" | "assistant"; content: string };

function validate(body: unknown): { messages: Turn[]; voice: boolean; lang: string } | null {
  if (!body || typeof body !== "object") return null;
  const b = body as { messages?: unknown; voice?: unknown; lang?: unknown };
  if (!Array.isArray(b.messages) || b.messages.length === 0) return null;
  const messages = b.messages.slice(-MAX_TURNS).filter(
    (m): m is Turn =>
      !!m &&
      typeof m === "object" &&
      ((m as Turn).role === "user" || (m as Turn).role === "assistant") &&
      typeof (m as Turn).content === "string" &&
      (m as Turn).content.trim().length > 0,
  );
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  for (const m of messages) m.content = m.content.slice(0, MAX_CHARS);
  const lang = typeof b.lang === "string" && /^[a-zA-Z-]{2,12}$/.test(b.lang) ? b.lang : "en";
  return { messages, voice: b.voice === true, lang };
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    // No key configured: the widget falls back to instant on-device answers.
    return Response.json({ offline: true }, { status: 503 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "anon";
  if (limited(ip)) return Response.json({ error: "Too many messages. Please wait a few minutes." }, { status: 429 });

  let parsed;
  try {
    parsed = validate(await req.json());
  } catch {
    parsed = null;
  }
  if (!parsed) return Response.json({ error: "Invalid request" }, { status: 400 });
  const { messages, voice, lang } = parsed;

  const client = new Anthropic();
  const enc = new TextEncoder();

  // Per-request guidance goes in a mid-conversation system message, so the
  // cached system prompt above stays byte-identical across visitors.
  const hints: string[] = [];
  if (lang !== "en") hints.push(`The visitor has the site set to language code "${lang}". Reply in that language.`);
  if (voice) hints.push("This reply will be read aloud: answer in 1–3 short spoken sentences, no markdown, no lists, no links.");
  const apiMessages: Anthropic.Beta.BetaMessageParam[] = [...messages];
  if (hints.length) apiMessages.push({ role: "system", content: hints.join(" ") });

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const s = client.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: 2048,
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            output_config: { effort: "low" }, // chat: fastest responses
            ...(FAST ? { speed: "fast" as const } : {}),
            system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
            messages: apiMessages,
          },
          { signal: req.signal },
        );
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(enc.encode(event.delta.text));
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(enc.encode("\n\nI can't help with that one. For anything about studying abroad, ask me or talk to a counsellor on WhatsApp +91-966-771-6185."));
        }
      } catch (err) {
        let msg = "Sorry, I couldn't answer just now. Please try again, or reach a counsellor on WhatsApp +91-966-771-6185.";
        if (err instanceof Anthropic.RateLimitError) msg = "I'm getting a lot of questions right now. Please try again in a moment.";
        else if (err instanceof Anthropic.APIUserAbortError) msg = "";
        else console.error("assistant error", err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : err);
        if (msg) controller.enqueue(enc.encode(msg));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
