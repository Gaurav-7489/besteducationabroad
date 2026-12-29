/**
 * What we know about one delivery attempt. "accepted" means the provider took
 * the message, not that anyone has received it. "unknown" means the request
 * may or may not have gone through, so sending again could create a duplicate.
 */
export type Outcome =
  | { status: "accepted"; id?: string }
  | { status: "failed"; reason: string; retry: boolean }
  | { status: "unknown"; reason: string }
  | { status: "not_configured"; reason: string };

export type Channel = "email" | "whatsapp";

const TIMEOUT = 10_000;
// Failures from before the request left us, so nothing can have been sent.
const NEVER_SENT = new Set(["ECONNREFUSED", "ENOTFOUND", "EAI_AGAIN", "UND_ERR_CONNECT_TIMEOUT"]);

export type Reply = { ok: boolean; status: number; body: Record<string, unknown> };
export type NoReply = { ok: false; status: 0; neverSent: boolean; reason: string };

export async function post(url: string, token: string, body: FormData | object, headers: Record<string, string> = {}): Promise<Reply | NoReply> {
  const form = body instanceof FormData;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, ...(form ? {} : { "Content-Type": "application/json" }), ...headers },
      body: form ? body : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT),
    });
    return { ok: res.ok, status: res.status, body: (await res.json().catch(() => ({}))) as Record<string, unknown> };
  } catch (e) {
    const code = ((e as Error).cause as { code?: string } | undefined)?.code ?? "";
    return { ok: false, status: 0, neverSent: NEVER_SENT.has(code), reason: code || (e as Error).name };
  }
}
