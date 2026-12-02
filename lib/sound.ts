/**
 * Tiny UI sound kit, synthesised with the Web Audio API.
 * No audio files, no licences, nothing to download.
 */
type Tone = "click" | "hover" | "pop" | "close" | "select" | "success" | "error" | "whoosh";

let ctx: AudioContext | null = null;
let muted = false;
const listeners = new Set<(m: boolean) => void>();

if (typeof window !== "undefined") muted = localStorage.getItem("bea-sound") === "off";

export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  localStorage.setItem("bea-sound", m ? "off" : "on");
  listeners.forEach((l) => l(m));
}
export function onMuteChange(fn: (m: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function blip(c: AudioContext, { f0, f1, dur, type = "sine", vol = 0.08, at = 0 }: { f0: number; f1?: number; dur: number; type?: OscillatorType; vol?: number; at?: number }) {
  const t = c.currentTime + at;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noiseSweep(c: AudioContext, dur: number) {
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.2;
  const t = c.currentTime;
  bp.frequency.setValueAtTime(350, t);
  bp.frequency.exponentialRampToValueAtTime(2600, t + dur * 0.6);
  bp.frequency.exponentialRampToValueAtTime(900, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.07, t + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur);
}

let lastHover = 0;

export function play(tone: Tone) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  switch (tone) {
    case "click":
      blip(c, { f0: 620, f1: 380, dur: 0.07, vol: 0.07 });
      break;
    case "hover": {
      const now = performance.now();
      if (now - lastHover < 90) return;
      lastHover = now;
      blip(c, { f0: 1900, dur: 0.025, vol: 0.012 });
      break;
    }
    case "pop":
      blip(c, { f0: 280, f1: 720, dur: 0.11, type: "triangle", vol: 0.08 });
      break;
    case "close":
      blip(c, { f0: 640, f1: 260, dur: 0.1, type: "triangle", vol: 0.06 });
      break;
    case "select":
      blip(c, { f0: 880, dur: 0.06, type: "triangle", vol: 0.06 });
      blip(c, { f0: 1320, dur: 0.08, type: "sine", vol: 0.04, at: 0.045 });
      break;
    case "success":
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => blip(c, { f0: f, dur: 0.22, type: "triangle", vol: 0.07, at: i * 0.075 }));
      break;
    case "error":
      blip(c, { f0: 220, dur: 0.09, type: "square", vol: 0.03 });
      blip(c, { f0: 180, dur: 0.12, type: "square", vol: 0.03, at: 0.1 });
      break;
    case "whoosh":
      noiseSweep(c, 0.75);
      break;
  }
}
