"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";

type Mode = "ink" | "tiles" | "blinds";
type Cover = { id: number; mode: Mode; x: number; y: number; label: string };

const MODES: Mode[] = ["ink", "tiles", "blinds"];
const COVER_MS = 720; // time until the screen is fully covered
const ease = [0.76, 0, 0.24, 1] as const;

function labelFor(path: string) {
  if (path.startsWith("/blogs/")) return "Reading";
  return nav.find((n) => n.href === path)?.label ?? "Loading";
}

/* 1. Ink drop: a chocolate circle grows out of the click point, then implodes to the centre. */
function Ink({ x, y }: { x: number; y: number }) {
  return (
    <motion.div
      className="absolute inset-0 bg-ink"
      initial={{ clipPath: `circle(0px at ${x}px ${y}px)` }}
      animate={{ clipPath: `circle(150vmax at ${x}px ${y}px)`, transition: { duration: 0.7, ease } }}
      exit={{ clipPath: "circle(0px at 50% 50%)", transition: { duration: 0.65, ease } }}
    />
  );
}

/* 2. Tiles: a mosaic flips in, rippling outward from the click point; ripples out from the centre on exit. */
function Tiles({ x, y }: { x: number; y: number }) {
  const w = typeof window !== "undefined" ? window.innerWidth : 1440;
  const h = typeof window !== "undefined" ? window.innerHeight : 900;
  const cols = w < 640 ? 5 : 10;
  const size = w / cols;
  const rows = Math.ceil(h / size);
  const max = Math.hypot(w, h);
  return (
    <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridAutoRows: size }}>
      {Array.from({ length: cols * rows }).map((_, i) => {
        const cx = (i % cols) * size + size / 2;
        const cy = Math.floor(i / cols) * size + size / 2;
        const inD = (Math.hypot(cx - x, cy - y) / max) * 0.45;
        const outD = (Math.hypot(cx - w / 2, cy - h / 2) / max) * 0.4;
        return (
          <motion.span
            key={i}
            className="block bg-ink"
            style={{ outline: "1px solid var(--color-ink)" }}
            initial={{ scale: 0, rotate: -45, borderRadius: "40%" }}
            animate={{ scale: 1.02, rotate: 0, borderRadius: "0%", transition: { duration: 0.32, delay: inD, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ scale: 0, rotate: 45, borderRadius: "40%", transition: { duration: 0.32, delay: outD, ease: [0.7, 0, 0.84, 0] } }}
          />
        );
      })}
    </div>
  );
}

/* 3. Blinds: vertical stripes drop in, starting with the one nearest the click; they keep falling on exit. */
function Blinds({ x }: { x: number }) {
  const w = typeof window !== "undefined" ? window.innerWidth : 1440;
  const n = w < 640 ? 5 : 8;
  const origin = Math.min(n - 1, Math.floor((x / w) * n));
  return (
    <div className="absolute inset-0 flex">
      {Array.from({ length: n }).map((_, i) => {
        const d = Math.abs(i - origin) * 0.06;
        return (
          <motion.span
            key={i}
            className="relative h-full flex-1 bg-ink"
            style={{ marginLeft: -1 }}
            initial={{ y: "-101%" }}
            animate={{ y: "0%", transition: { duration: 0.5, delay: d, ease } }}
            exit={{ y: "101%", transition: { duration: 0.5, delay: d, ease } }}
          >
            <span className="absolute inset-x-0 bottom-0 h-2 bg-sun" />
          </motion.span>
        );
      })}
    </div>
  );
}

/**
 * Branded route change that starts where the visitor clicked.
 * Cycles through three styles so navigation never feels repetitive.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [cover, setCover] = useState<Cover | null>(null);
  const pending = useRef<{ id: number; href: string } | null>(null);
  const turn = useRef(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || !a.href) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (pending.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();

      // Keyboard activation has no pointer position: start from the link's centre.
      let { clientX: x, clientY: y } = e;
      if (x === 0 && y === 0) {
        const r = a.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      const id = Date.now();
      const mode = MODES[turn.current++ % MODES.length];
      pending.current = { id, href: url.pathname + url.search + url.hash };
      setCover({ id, mode, x, y, label: labelFor(url.pathname) });
      setTimeout(() => pending.current?.id === id && router.push(pending.current.href), COVER_MS);
      // Safety net: never leave the screen covered if navigation stalls.
      setTimeout(() => {
        if (pending.current?.id === id) pending.current = null;
        setCover((c) => (c?.id === id ? null : c));
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    const { id } = pending.current;
    pending.current = null;
    const t = setTimeout(() => setCover((c) => (c?.id === id ? null : c)), 200);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {cover && (
        <motion.div key={cover.id} className="fixed inset-0 z-[100] overflow-hidden" aria-hidden exit={{ opacity: 1, transition: { duration: 0.9 } }}>
          {cover.mode === "ink" && <Ink x={cover.x} y={cover.y} />}
          {cover.mode === "tiles" && <Tiles x={cover.x} y={cover.y} />}
          {cover.mode === "blinds" && <Blinds x={cover.x} />}

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-paper">
            <motion.span
              initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0, transition: { delay: 0.35, type: "spring", stiffness: 260, damping: 18 } }}
              exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.25 } }}
              className="relative block size-20 overflow-hidden rounded-full ring-4 ring-sun/50"
            >
              <Image src="/images/logo-sm.png" alt="" fill unoptimized className="object-cover" />
            </motion.span>
            <div className="mt-5 overflow-hidden px-4">
              <motion.p
                initial={{ y: "110%" }}
                animate={{ y: "0%", transition: { delay: 0.42, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ y: "-110%", transition: { duration: 0.3 } }}
                className="text-center font-display text-4xl font-semibold text-sun sm:text-6xl"
              >
                {cover.label}
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
