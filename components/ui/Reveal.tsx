"use client";

import { motion, type Variants } from "motion/react";
import clsx from "clsx";

const ease = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  );
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

/** Word-by-word masked heading reveal (triggered by the heading, not each clipped word). */
export function SplitHeading({
  text,
  className,
  as = "h2",
  delay = 0,
  highlight,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  highlight?: string[];
}) {
  const M = motion[as];
  const words = text.split(" ");
  const word: Variants = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 0.9, ease, delay: delay + i * 0.04 } }),
  };
  return (
    <M className={clsx(className)} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -40px 0px" }}>
      {words.map((w, i) => {
        const hl = highlight?.some((h) => w.toLowerCase().replace(/[^a-z]/g, "").startsWith(h.toLowerCase()));
        return (
          <span key={i} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top" aria-hidden>
            <motion.span custom={i} variants={word} className={clsx("inline-block", hl && "pr-[0.08em] italic text-sun-deep")}>
              {w}
              {i < words.length - 1 && "\u00A0"}
            </motion.span>
          </span>
        );
      })}
    </M>
  );
}

export function Eyebrow({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium uppercase tracking-[0.14em]",
        dark ? "border-white/15 text-white/70" : "border-line text-muted",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-leaf" />
      {children}
    </span>
  );
}
