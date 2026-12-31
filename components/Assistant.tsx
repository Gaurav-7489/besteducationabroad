"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { ArrowRight, ArrowUp, Mic, MessageCircle, Square, Volume2, VolumeX, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { localAnswer } from "@/lib/assistant/local";
import { MESSAGE_LIMIT } from "@/lib/smartconnect/config";
import { openEnquiry } from "@/lib/smartconnect/context";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = ["Which universities are in Finland?", "How do I apply?", "Engineering in Finland", "Talk to a counsellor"];

// Language picked in the site's language switcher (Google Translate cookie).
function siteLang() {
  if (typeof document === "undefined") return "en";
  return document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/)?.[1] ?? "en";
}
const speechLang = (l: string) =>
  ({ en: "en-IN", hi: "hi-IN", pa: "pa-IN", bn: "bn-IN", ta: "ta-IN", te: "te-IN", mr: "mr-IN", gu: "gu-IN", fi: "fi-FI", ja: "ja-JP", fr: "fr-FR", de: "de-DE", es: "es-ES" })[l] ?? l;

// Minimal SpeechRecognition typing (Web Speech API; free, built into Chrome, Edge, Safari).
type Rec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
function getRecognition(): Rec | null {
  if (typeof window === "undefined") return null;
  const C = (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }).SpeechRecognition ??
    (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition;
  return C ? new C() : null;
}

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_#`>]/g, "").replace(/^\s*-\s+/gm, "");

// Only site paths and our own contact links are clickable.
const safeHref = (u: string) =>
  (u.startsWith("/") && !u.startsWith("//")) || u.startsWith("tel:") || u.startsWith("mailto:") || u.startsWith("https://api.whatsapp.com/") || u.startsWith("https://wa.me/")
    ? u
    : null;

function Inline({ text, onNav }: { text: string; onNav: () => void }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
          const href = safeHref(link[2]);
          if (!href) return <span key={i}>{link[1]}</span>;
          return href.startsWith("/") ? (
            <Link key={i} href={href} onClick={onNav} className="font-semibold text-ink underline decoration-sun decoration-2 underline-offset-2">
              {link[1]}
            </Link>
          ) : (
            <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="font-semibold text-ink underline decoration-sun decoration-2 underline-offset-2">
              {link[1]}
            </a>
          );
        }
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function Rich({ text, onNav }: { text: string; onNav: () => void }) {
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length)
      out.push(
        <ul key={`l${out.length}`} className="my-1 list-disc space-y-0.5 pl-5">
          {list.map((l, i) => (
            <li key={i}>
              <Inline text={l} onNav={onNav} />
            </li>
          ))}
        </ul>,
      );
    list = [];
  };
  lines.forEach((l) => {
    const m = l.match(/^\s*[-•]\s+(.*)/);
    if (m) return list.push(m[1]);
    flush();
    if (l.trim()) out.push(<p key={`p${out.length}`}><Inline text={l} onNav={onNav} /></p>);
  });
  flush();
  return <div className="space-y-2">{out}</div>;
}

/**
 * BEA Assistant: streaming AI chat (Claude, via /api/assistant) with free
 * voice in and out through the browser's Web Speech API. Falls back to
 * instant on-device answers when the AI service isn't configured.
 */
export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speak, setSpeak] = useState(false);
  const [micOk, setMicOk] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const rec = useRef<Rec | null>(null);
  const spokenUpTo = useRef(0);

  useEffect(() => setMicOk(!!getRecognition()), []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    if (!open) {
      abort.current?.abort();
      rec.current?.stop();
      window.speechSynthesis?.cancel();
    }
  }, [open]);

  const say = useCallback((text: string) => {
    const t = plain(text).trim();
    if (!t || typeof window === "undefined" || !window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = speechLang(siteLang());
    u.rate = 1.05;
    window.speechSynthesis.speak(u);
  }, []);

  // Speak finished sentences while the reply is still streaming.
  const speakProgress = useCallback(
    (full: string, done: boolean) => {
      const rest = full.slice(spokenUpTo.current);
      const cut = done ? rest.length : Math.max(rest.lastIndexOf(". "), rest.lastIndexOf("? "), rest.lastIndexOf("! "), rest.lastIndexOf("। "), rest.lastIndexOf("\n"));
      if (cut > 0) {
        say(rest.slice(0, cut + 1));
        spokenUpTo.current += cut + 1;
      }
    },
    [say],
  );

  const send = useCallback(
    async (text: string, viaVoice = false) => {
      const q = text.trim().slice(0, 2000);
      if (!q || busy) return;
      window.speechSynthesis?.cancel();
      const voiceOut = speak || viaVoice;
      if (viaVoice) setSpeak(true);
      const history: Msg[] = [...msgs, { role: "user", content: q }];
      setMsgs([...history, { role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);
      spokenUpTo.current = 0;
      const setReply = (content: string) =>
        setMsgs((m) => {
          const copy = m.slice();
          copy[copy.length - 1] = { role: "assistant", content };
          return copy;
        });

      abort.current = new AbortController();
      let reply = "";
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, voice: voiceOut, lang: siteLang() }),
          signal: abort.current.signal,
        });
        if (res.status === 429) {
          reply = (await res.json().catch(() => null))?.error ?? "Too many messages. Please wait a moment.";
          setReply(reply);
        } else if (!res.ok || !res.body) {
          reply = localAnswer(q); // AI not configured or unreachable: instant on-device answer
          setReply(reply);
        } else {
          const reader = res.body.getReader();
          const dec = new TextDecoder();
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            reply += dec.decode(value, { stream: true });
            setReply(reply);
            if (voiceOut) speakProgress(reply, false);
          }
          if (!reply.trim()) {
            reply = localAnswer(q);
            setReply(reply);
          }
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          reply = localAnswer(q);
          setReply(reply);
        }
      } finally {
        setBusy(false);
        if (voiceOut && reply) speakProgress(reply, true);
      }
    },
    [busy, msgs, speak, speakProgress],
  );

  const toggleMic = () => {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const r = getRecognition();
    if (!r) return;
    window.speechSynthesis?.cancel();
    rec.current = r;
    r.lang = speechLang(siteLang());
    r.interimResults = true;
    r.continuous = false;
    let finalText = "";
    r.onresult = (e) => {
      let interim = "";
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText = res[0].transcript;
        else interim += res[0].transcript;
      }
      setInput(finalText || interim);
    };
    r.onerror = () => setListening(false);
    r.onend = () => {
      setListening(false);
      if (finalText.trim()) send(finalText, true);
    };
    setListening(true);
    r.start();
  };

  // Only the latest question goes along, in a form where the visitor can change or delete it.
  const handOver = () => {
    const question = msgs.findLast((m) => m.role === "user")?.content ?? "";
    setOpen(false);
    openEnquiry({ kind: "student", values: { message: question.slice(0, MESSAGE_LIMIT) } });
  };

  const closeOnNav = () => {
    if (window.innerWidth < 768) setOpen(false);
  };

  return (
    <>
      {/* launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 1.2 } }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open the BEA assistant"
            data-floating
            className="group fixed bottom-4 left-4 z-40 inline-flex h-12 items-center rounded-full bg-ink p-1 md:bottom-5 md:left-5 md:h-14 md:p-2 text-paper shadow-[0_14px_34px_-12px_rgba(13,13,15,0.6)]"
          >
            <span className="relative inline-flex size-10 items-center justify-center rounded-full bg-sun text-ink">
              <MessageCircle className="size-5" />
              <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full bg-leaf ring-2 ring-ink" />
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-500 ease-out-expo group-hover:ml-2.5 group-hover:mr-3 group-hover:max-w-24 group-focus-visible:ml-2.5 group-focus-visible:mr-3 group-focus-visible:max-w-24">Ask BEA</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="BEA assistant"
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            style={{ transformOrigin: "bottom left" }}
            className="notranslate fixed inset-x-2 bottom-2 z-[85] flex h-[82dvh] flex-col overflow-hidden rounded-[28px] bg-paper shadow-[0_30px_80px_-20px_rgba(13,13,15,0.5)] ring-1 ring-line md:inset-x-auto md:bottom-5 md:left-5 md:h-[min(640px,80vh)] md:w-[400px]"
            translate="no"
          >
            <header className="flex items-center gap-3 bg-ink px-4 py-3 text-paper">
              <span className="relative block size-10 overflow-hidden rounded-full ring-2 ring-sun/60">
                <Image src="/images/logo.webp" alt="" fill unoptimized className="object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight">BEA Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-paper/60">
                  <span className="size-1.5 rounded-full bg-leaf" /> Ask by typing or by voice
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSpeak((s) => !s);
                  window.speechSynthesis?.cancel();
                }}
                aria-pressed={speak}
                aria-label={speak ? "Stop reading replies aloud" : "Read replies aloud"}
                className={clsx("inline-flex size-10 items-center justify-center rounded-full transition-colors", speak ? "bg-sun text-ink" : "hover:bg-white/10")}
              >
                {speak ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="inline-flex size-10 items-center justify-center rounded-full hover:bg-white/10">
                <X className="size-5" />
              </button>
            </header>

            <div ref={scroller} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-[15px] leading-relaxed">
              <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white px-4 py-3 ring-1 ring-line">
                Hi! I&apos;m the BEA Assistant. Ask me about study destinations, universities, programmes or our services. You can also tap the mic and just talk.
              </div>
              {msgs.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => send(s)} className="rounded-full bg-white px-3.5 py-2 text-sm font-medium ring-1 ring-line transition hover:bg-sun hover:ring-sun">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {msgs.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-ink px-4 py-2.5 text-paper">
                    {m.content}
                  </div>
                ) : (
                  <div key={i} className="max-w-[90%] rounded-2xl rounded-tl-md bg-white px-4 py-3 ring-1 ring-line">
                    {m.content ? (
                      <Rich text={m.content} onNav={closeOnNav} />
                    ) : (
                      <span className="inline-flex gap-1 py-1" aria-label="Thinking">
                        {[0, 1, 2].map((d) => (
                          <motion.span key={d} className="size-2 rounded-full bg-ink/40" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.12 }} />
                        ))}
                      </span>
                    )}
                  </div>
                ),
              )}
              {!busy && msgs.length > 0 && (
                <button type="button" onClick={handOver} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-line transition hover:bg-sun hover:ring-sun">
                  Ask a counsellor this question <ArrowRight className="size-4" />
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-line bg-paper p-3"
            >
              {listening && (
                <p className="mb-2 flex items-center gap-2 px-1 text-sm font-medium text-leaf">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf/60" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-leaf" />
                  </span>
                  Listening… speak now
                </p>
              )}
              <div className="flex items-end gap-2">
                <label className="flex min-h-12 flex-1 items-center rounded-3xl bg-white px-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-ink">
                  <span className="sr-only">Your question</span>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={2000}
                    placeholder={listening ? "Listening…" : "Ask anything about studying abroad"}
                    className="w-full bg-transparent py-3 text-base outline-none sm:text-[15px]"
                    autoFocus
                  />
                </label>
                {micOk && (
                  <motion.button
                    type="button"
                    onClick={toggleMic}
                    whileTap={{ scale: 0.9 }}
                    aria-pressed={listening}
                    aria-label={listening ? "Stop listening" : "Speak your question"}
                    className={clsx("inline-flex size-12 shrink-0 items-center justify-center rounded-full transition-colors", listening ? "bg-leaf text-white" : "bg-paper-2 text-ink hover:bg-sun")}
                  >
                    {listening ? <Square className="size-4 fill-current" /> : <Mic className="size-5" />}
                  </motion.button>
                )}
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.9 }}
                  disabled={!input.trim() || busy}
                  aria-label="Send"
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-opacity disabled:opacity-40"
                >
                  <ArrowUp className="size-5" />
                </motion.button>
              </div>
              <p className="mt-2 px-1 text-[11px] text-muted">AI answers can be wrong. Confirm important details with a counsellor.</p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
