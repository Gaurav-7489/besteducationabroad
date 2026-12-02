"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { BadgeCheck, Building2, GraduationCap } from "lucide-react";
import { useLenis } from "lenis/react";
import { Button } from "../ui/Button";
import Flag from "../Flag";
import { introDelay } from "@/lib/intro";

const ease = [0.16, 1, 0.3, 1] as const;
const settle = [0.68, 0, 0, 1] as const; // Bhoomi hero settle curve
const BANNER_BG = "#e5e5e5"; // the banner's own background, so it blends edge to edge
const ticker = ["Finland", "Ireland", "Canada", "Japan", "Europe", "USA"];

/**
 * Home hero: BEA's "Your Dream University Abroad Starts Here." banner settles
 * in as the intro lifts, with the intro line + CTAs below and a destinations
 * ticker running along the bottom.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [d] = useState(introDelay);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <section ref={ref} className="relative -mt-[76px] flex flex-col overflow-hidden pt-[76px] md:min-h-[100svh] lg:min-h-[calc(100svh-40px)]" style={{ backgroundColor: BANNER_BG }}>
      {/* Banner */}
      <div className="relative mx-auto flex w-full max-w-[1520px] items-center justify-center px-4 pt-4 md:flex-1 md:px-6 md:pt-2">
        <motion.div style={{ y: bannerY }} className="relative w-full">
          <motion.div
            initial={{ clipPath: "inset(8% 6% 8% 6% round 28px)", scale: 1.12, opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: settle, delay: d }}
          >
            <Image
              src="/images/hero-banner.webp"
              alt="Best Education Abroad, official university partner. Your dream university abroad starts here."
              width={1851}
              height={785}
              priority
              fetchPriority="high"
              sizes="(min-width:1520px) 1520px, 100vw"
              className="mx-auto h-auto w-full object-contain [mask-image:linear-gradient(to_left,transparent,black_7%)] md:max-h-[calc(100svh-340px)] md:w-auto md:max-w-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Intro + actions */}
      <div className="container-x relative pb-6 pt-2">
        <div className="grid items-end gap-6 border-t border-ink/10 pt-6 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: d + 0.35 }}
            className="max-w-[46ch] text-lg font-semibold leading-snug tracking-[-0.015em] text-ink/80 sm:text-xl lg:col-span-6"
          >
            We help universities build their presence, partnerships and student pipeline in India, and guide students to the right programme abroad.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: d + 0.42 }}
            className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end"
          >
            <Button href="/go-global" size="lg" icon={<Building2 className="size-4" />}>
              For Universities
            </Button>
            <Button href="/for-students" variant="sun" size="lg" icon={<GraduationCap className="size-4" />}>
              For Students
            </Button>
            <button
              type="button"
              onClick={() => lenis?.scrollTo(ref.current?.offsetHeight ?? window.innerHeight, { duration: 1.2 })}
              className="ml-2 hidden text-sm font-bold tracking-[-0.01em] text-ink/60 transition-colors hover:text-ink lg:inline"
              aria-label="Scroll to content"
            >
              (scroll)
            </button>
          </motion.div>
        </div>
      </div>

      {/* Destinations ticker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: d + 0.5 }}
        className="relative overflow-hidden bg-ink py-4 text-paper"
        aria-label="Destinations: Finland, Ireland, Canada, Japan, Europe, USA"
      >
        <div className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap [--marquee-duration:38s]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-6" aria-hidden={copy === 1}>
              {ticker.map((c) => (
                <span key={c} className="flex items-center gap-3 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                  <Flag country={c} round size={30} />
                  {c}
                  <span className="mx-3 text-sun">✦</span>
                </span>
              ))}
              <span className="flex items-center gap-2 text-2xl font-bold tracking-[-0.03em] text-sun sm:text-3xl">
                <BadgeCheck className="size-7" /> Official university partner
                <span className="mx-3">✦</span>
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* darkens slightly as the Finland panel slides over */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
    </section>
  );
}
