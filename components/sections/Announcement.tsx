"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "../ui/Button";

export default function Announcement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);

  return (
    <section ref={ref} className="px-3">
      <motion.div style={{ scale }} className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-ink">
        <motion.div style={{ y }} className="absolute inset-[-12%_0]">
          <Image src="/images/finland-campus.webp" alt="" fill sizes="100vw" className="object-cover opacity-55" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="relative px-7 py-20 sm:px-14 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/60" />
              <span className="relative inline-flex size-2 rounded-full bg-ink" />
            </span>
            Update
          </span>
          <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.05] text-paper sm:text-6xl">
            Application fee introduced in Finland
          </h2>
          <p className="mt-4 text-lg text-white/70">For the 2026–27 intake. Talk to us before you apply so nothing catches you off guard.</p>
          <div className="mt-8">
            <Button href="/contact-us" variant="sun" size="lg">Ask a counsellor</Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
