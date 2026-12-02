"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

export default function StepsTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-4 pl-10">
      <span className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 bg-line" />
      <motion.span style={{ scaleY }} className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 origin-top bg-sun-deep" />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group relative rounded-[24px] bg-white p-6 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(13,13,15,0.35)]"
        >
          <span className="absolute -left-10 top-6 inline-flex size-8 items-center justify-center rounded-full bg-paper font-display text-xs font-semibold ring-2 ring-sun-deep transition-colors duration-300 group-hover:bg-sun">
            {i + 1}
          </span>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="mt-1.5 text-muted">{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
