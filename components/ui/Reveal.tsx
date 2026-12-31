"use client";

import { type Variants } from "motion/react";
import * as motion from "motion/react-m";
import { useEffect, useState } from "react";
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
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, ease, delay }}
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

/** True while Google Translate is translating the page (googtrans cookie set to a non-English language). */
export function useTranslating() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const m = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
    setOn(!!m && m[1] !== "en");
  }, []);
  return on;
}

/**
 * Word-by-word masked heading reveal (triggered by the heading, not each clipped word).
 * While the page is being translated it renders the heading as one piece of
 * text, so Google Translate can translate the whole sentence, not word by word.
 */
export function SplitHeading({
  text,
  className,
  as = "h2",
  delay = 0,}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}) {
  const M = motion[as];
  const translating = useTranslating();
  const words = text.split(" ");
  const word: Variants = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 0.9, ease, delay: delay + i * 0.04 } }),
  };
  if (translating) {
    return (
      <M className={clsx(className)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay }}>
        {text}
      </M>
    );
  }
  return (
    <M className={clsx(className)} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -40px 0px" }}>
      {words.map((w, i) => {
                return (
          <span key={i} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top" aria-hidden>
            <motion.span custom={i} variants={word} className="inline-block">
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
    <p className={clsx("text-xs font-medium uppercase tracking-[0.14em]", dark ? "text-white/60" : "text-muted", className)}>{children}</p>
  );
}
