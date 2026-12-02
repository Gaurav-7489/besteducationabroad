"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { studentServiceIcons } from "@/lib/icons";

export default function StepsTimeline({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-4 pl-10">
      <span className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 bg-line" />
      <motion.span style={{ scaleY }} className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 origin-top bg-sun-deep" />
      {steps.map((s, i) => (
        <motion.li
          key={s}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group relative rounded-[24px] bg-white p-6 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(11,29,58,0.35)]"
        >
          <span className="absolute -left-10 top-6 inline-flex size-8 items-center justify-center rounded-full bg-paper font-display text-xs font-semibold ring-2 ring-sun-deep transition-colors duration-300 group-hover:bg-sun">
            {i + 1}
          </span>
          <div className="flex items-center gap-4">
            {(() => {
              const Icon = studentServiceIcons[i];
              return (
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-leaf/12 text-leaf transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
              );
            })()}
            <h3 className="text-xl font-semibold">{s}</h3>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
