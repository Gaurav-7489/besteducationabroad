"use client";

import { motion } from "motion/react";
import { Plane } from "lucide-react";
import Flag from "./Flag";

/** India → destination flight path with a plane travelling along it. */
export default function RouteCard({ to = "Finland", label = "Delhi NCR → Helsinki" }: { to?: string; label?: string }) {
  const d = "M 20 70 Q 150 -10 280 70";
  return (
    <div className="w-[300px] rounded-3xl bg-white/95 p-4 shadow-[0_24px_50px_-20px_rgba(11,29,58,0.45)] ring-1 ring-line backdrop-blur">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="flex items-center gap-2">
          <Flag country="India" round size={24} /> India
        </span>
        <span className="flex items-center gap-2">
          {to} <Flag country={to} round size={24} />
        </span>
      </div>
      <svg viewBox="0 0 300 80" className="mt-1 h-16 w-full overflow-visible" aria-hidden>
        <path d={d} fill="none" stroke="rgb(11 29 58 / 0.15)" strokeWidth="2" strokeDasharray="4 6" />
        <motion.path
          d={d}
          fill="none"
          stroke="var(--color-sun-deep)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1] }}
          transition={{ duration: 4, times: [0, 0.7, 1], repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="20" cy="70" r="5" fill="var(--color-ink)" />
        <circle cx="280" cy="70" r="5" fill="var(--color-leaf)" />
        <motion.g
          style={{ offsetPath: `path("${d}")`, offsetRotate: "auto" }}
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: ["0%", "100%", "100%"] }}
          transition={{ duration: 4, times: [0, 0.7, 1], repeat: Infinity, ease: "easeInOut" }}
        >
          <g transform="translate(-10 -10) rotate(45 10 10)">
            <Plane width={20} height={20} className="fill-ink text-ink" />
          </g>
        </motion.g>
      </svg>
      <p className="text-center text-[11px] uppercase tracking-[0.16em] text-muted">{label}</p>
    </div>
  );
}
