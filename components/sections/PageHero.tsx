"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Eyebrow, SplitHeading } from "../ui/Reveal";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  highlight,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  highlight?: string[];
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section ref={ref} className="relative -mt-[76px] overflow-hidden pt-36">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-sun/30 blur-[120px]" />
      <div className="container-x relative">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <SplitHeading as="h1" text={title} highlight={highlight} className="mt-6 max-w-5xl text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-7xl" />
        {intro && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8 }} className="mt-8 flex flex-wrap gap-3">
            {children}
          </motion.div>
        )}
      </div>
      {image && (
        <div className="px-3 pt-14">
          <motion.div
            initial={{ clipPath: "inset(18% 10% 0% 10% round 36px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 36px)" }}
            transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="relative mx-auto h-[46vh] max-w-[1400px] overflow-hidden rounded-[36px] sm:h-[62vh]"
          >
            <motion.div style={{ y, scale }} className="absolute inset-0">
              <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
            </motion.div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
