"use client";

import Image from "next/image";
import { useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { useRef } from "react";
import { EnquiryButton } from "../smartconnect/EnquiryButton";
import Flag from "../Flag";

export default function Announcement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);

  return (
    <section ref={ref} className="px-3">
      <motion.div style={{ scale }} className="relative mx-auto will-change-transform max-w-[1400px] overflow-hidden rounded-[36px] bg-ink">
        <motion.div style={{ y }} className="absolute inset-[-12%_0] will-change-transform">
          <Image src="/images/blog/magic-finland.webp" alt="" fill sizes="100vw" className="object-cover opacity-55" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="relative px-7 py-14 md:py-20 sm:px-14 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun py-1 pl-1 pr-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            <Flag country="Finland" round size={20} />
            Finland update
          </span>
          <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.05] text-paper sm:text-6xl">
            Application fee introduced in Finland
          </h2>
          <p className="mt-4 text-lg text-white/70">For the 2026-27 intake.</p>
          <div className="mt-8">
            <EnquiryButton enquiry={{ kind: "destination", values: { country: "Finland" } }} variant="sun" size="lg">Ask a counsellor</EnquiryButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
