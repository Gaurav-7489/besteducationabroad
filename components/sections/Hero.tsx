"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Building2, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";
import Flag from "../Flag";

const countries = ["Finland", "Europe", "USA", "Japan", "Canada", "Ireland"];
const ease = [0.16, 1, 0.3, 1] as const;
const BANNER_BG = "#e5e5e5"; // the banner's own background, so it blends edge to edge

/** Home hero: BEA's "Your Dream University Abroad Starts Here." banner, with real CTAs below it. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bannerScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      ref={ref}
      className="relative -mt-[76px] flex min-h-[100svh] flex-col overflow-hidden pt-[76px] lg:min-h-[calc(100svh-40px)]"
      style={{ backgroundColor: BANNER_BG }}
    >
      {/* Banner */}
      <div className="container-x relative flex items-center justify-center pt-4 md:flex-1 md:pt-0">
        <motion.div
          style={{ y: bannerY, scale: bannerScale }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          className="relative w-full"
        >
          <Image
            src="/images/hero-banner.webp"
            alt="Best Education Abroad, official university partner. Your dream university abroad starts here."
            width={1851}
            height={785}
            priority
            fetchPriority="high"
            sizes="(min-width:1240px) 1240px, 100vw"
            className="mx-auto h-auto w-full object-contain [mask-image:linear-gradient(to_left,transparent,black_7%)] md:max-h-[62svh] md:w-auto md:max-w-full"
          />
        </motion.div>
      </div>

      {/* Actions */}
      <div className="container-x relative pb-8 pt-2 sm:pb-10">
        <div className="flex flex-col gap-6 border-t border-ink/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.35 }}
            className="max-w-xl text-[17px] leading-relaxed text-ink/75"
          >
            We help universities build their presence, partnerships and student pipeline in India, and guide students to the right programme abroad.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
            className="flex flex-wrap gap-3"
          >
            <Button href="/go-global" size="lg" icon={<Building2 className="size-4" />}>
              For Universities
            </Button>
            <Button href="/for-students" variant="sun" size="lg" icon={<GraduationCap className="size-4" />}>
              For Students
            </Button>
          </motion.div>
        </div>
        <motion.ul
          initial="h"
          animate="s"
          variants={{ s: { transition: { staggerChildren: 0.05, delayChildren: 0.6 } } }}
          className="mt-5 flex flex-wrap gap-2"
          aria-label="Destinations"
        >
          {countries.map((c) => (
            <motion.li
              key={c}
              variants={{ h: { opacity: 0, y: 8 }, s: { opacity: 1, y: 0 } }}
              className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-sm ring-1 ring-black/5"
            >
              <Flag country={c} round size={22} />
              {c}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
