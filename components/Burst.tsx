"use client";

import { motion } from "motion/react";

const colors = ["var(--color-sun)", "var(--color-leaf)", "var(--color-caramel)", "var(--color-ink)"];

/** Small celebratory burst in brand colours, centred on its parent. */
export default function Burst({ count = 22 }: { count?: number }) {
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.2;
        const dist = 70 + ((i * 37) % 60);
        return (
          <motion.span
            key={i}
            className="absolute block h-2.5 w-1.5 rounded-[2px]"
            style={{ background: colors[i % colors.length] }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist + 30, opacity: 0, rotate: 260 + i * 20, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        );
      })}
    </span>
  );
}
