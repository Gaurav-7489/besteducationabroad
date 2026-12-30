import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { parseSpotlight } from "@/lib/spotlight/content";
import { canStore, readSpotlight, saveSpotlight } from "@/lib/spotlight/store";

export const runtime = "nodejs";

// Slows down password guessing. Per server instance, like the assistant's limit.
const WINDOW = 15 * 60_000;
const MAX_WRONG = 8;
const wrong = new Map<string, number[]>();
const MAX_BODY = 4_000_000;

const digest = (s: string) => createHash("sha256").update(s).digest();
const reply = (status: number, error: string) => NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Weekly panel editor. The password travels with each request and is never
 * stored in the browser or in this repository: it is the BEA_ADMIN_PASSWORD
 * environment variable.
 */
export async function POST(req: Request) {
  const password = process.env.BEA_ADMIN_PASSWORD;
  if (!password || !canStore()) return reply(503, "Editing isn't switched on yet. Set BEA_ADMIN_PASSWORD and connect Blob storage in Vercel, then redeploy.");

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const now = Date.now();
  const misses = (wrong.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (misses.length >= MAX_WRONG) return reply(429, "Too many wrong passwords. Try again in 15 minutes.");

  const text = await req.text();
  if (text.length > MAX_BODY) return reply(413, "Those images are too large. Try smaller ones.");
  let body: { password?: unknown; content?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return reply(400, "Nothing to save.");
  }
  if (typeof body?.password !== "string" || !timingSafeEqual(digest(body.password), digest(password))) {
    if (wrong.size > 5000) wrong.clear();
    wrong.set(ip, [...misses, now]);
    return reply(401, "That password isn't right.");
  }
  wrong.delete(ip);

  // Password only: unlock the editor with what is live now.
  if (body.content === undefined) return NextResponse.json({ content: await readSpotlight() }, { headers: { "Cache-Control": "no-store" } });

  const parsed = parseSpotlight(body.content);
  if (!parsed.content) return reply(400, parsed.error);
  try {
    const content = await saveSpotlight(parsed.content);
    revalidatePath("/");
    revalidatePath("/for-students");
    return NextResponse.json({ content }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("Spotlight: save failed", e);
    return reply(502, "Couldn't save. Your changes are still here, so try again in a moment.");
  }
}
