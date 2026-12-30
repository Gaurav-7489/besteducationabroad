"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Compass, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";

const BANNER_BG = "#e5e5e5"; // the banner's own background, so it blends edge to edge
const BRAND_BLUE = "#0b3b8c"; // the banner headline's blue
const HEADLINE = ["Your", "Dream", "University", "Abroad", "Starts", "Here."];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * Home hero. Desktop: BEA's "Your Dream University Abroad Starts Here." banner
 * settles in as the intro lifts. Phones: the banner's text would be tiny, so
 * the headline is real text at full size (words slide up one by one) with the
 * students photo cropped large underneath.
 *
 * Entrance animations are CSS (see globals.css) so they stay smooth while the
 * page is still loading its JavaScript.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <section ref={ref} className="relative -mt-[84px] flex flex-col overflow-hidden pt-[84px] md:landscape:min-h-[100svh] lg:landscape:min-h-[calc(100svh-40px)]" style={{ backgroundColor: BANNER_BG }}>
      {/* The banner's headline is part of the image, so give the page a real heading for search engines and screen readers. */}
      <h1 className="sr-only">Best Education Abroad, official university partner: your dream university abroad starts here</h1>

      {/* Phones: headline as text + large photo */}
      <div className="md:hidden" aria-hidden>
        <div className="container-x pt-4">
          <p className="rise text-[11px] font-bold uppercase tracking-[0.18em]" style={{ ...d(0), color: BRAND_BLUE }}>
            Best Education Abroad <span className="text-ink/45">· Official university partner</span>
          </p>
          <p className="mt-3 font-display text-[clamp(2.3rem,10.8vw,3.4rem)] font-bold leading-[1] tracking-[-0.035em]" style={{ color: BRAND_BLUE }}>
            {HEADLINE.map((w, i) => (
              <span key={w} className="word-mask">
                <span style={d(0.08 + i * 0.07)}>
                  {w}
                  {i < HEADLINE.length - 1 && " "}
                </span>
              </span>
            ))}
          </p>
        </div>
        <div className="relative mt-3 h-[clamp(250px,40svh,360px)] overflow-hidden">
          <motion.div style={{ y: bannerY }} className="absolute inset-0">
            <div className="hero-pop absolute inset-0" style={d(0.35)}>
              <div className="float-slow absolute inset-0">
                <Image
                  src="/images/hero-banner.webp"
                  alt=""
                  width={1851}
                  height={785}
                  priority
                  fetchPriority="high"
                  sizes="200vw"
                  // Scaled up and anchored bottom-right so only the students and the globe are in
                  // frame (the banner's own text sits off to the left, outside the crop).
                  className="absolute bottom-[-14%] right-0 h-auto w-[235%] max-w-none [mask-image:linear-gradient(to_right,transparent,black_18%)]"
                />
              </div>
            </div>
          </motion.div>
          {/* soft bottom edge into the intro text */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10" style={{ background: `linear-gradient(to top, ${BANNER_BG}, transparent)` }} />
          {/* a small plane crossing toward the globe */}
          <svg viewBox="0 0 24 24" className="plane-fly absolute left-[14%] top-[16%] size-7" style={{ color: BRAND_BLUE }} fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(60 12 12)" />
          </svg>
        </div>
      </div>

      {/* Desktop and tablet: the banner */}
      <div className="relative mx-auto hidden w-full max-w-[1520px] items-center justify-center px-6 pt-2 md:flex md:flex-1">
        <motion.div style={{ y: bannerY }} className="relative w-full">
          <div className="hero-settle">
            <Image
              src="/images/hero-banner.webp"
              alt="Best Education Abroad, official university partner. Your dream university abroad starts here."
              width={1851}
              height={785}
              priority
              fetchPriority="high"
              sizes="(min-width:1520px) 1520px, 100vw"
              className="mx-auto h-auto max-h-[calc(100svh-340px)] w-auto max-w-full object-contain [mask-image:linear-gradient(to_left,transparent,black_7%)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Intro + actions */}
      <div className="container-x relative pb-8 pt-4 md:pb-24 md:pt-2">
        <div className="grid items-end gap-5 border-t border-ink/10 pt-5 md:gap-6 md:pt-6 lg:grid-cols-12">
          <p className="rise max-w-[46ch] text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink/80 sm:text-xl lg:col-span-6" style={d(0.45)}>
            Find the right country, university and course, check your eligibility and plan your budget, with a counsellor beside you at every step.
          </p>
          <div className="rise grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center lg:col-span-6 lg:justify-end" style={d(0.55)}>
            <Button href="/find-out" variant="sun" size="lg" icon={<Compass className="size-4" />} mobileFull>
              Find my university
            </Button>
            <Button href="/for-students" size="lg" icon={<GraduationCap className="size-4" />} mobileFull>
              For Students
            </Button>
            <Link href="/go-global" className="inline-flex min-h-11 items-center justify-center px-2 font-medium text-ink/70 underline decoration-ink/25 underline-offset-4 hover:text-ink">
              For Universities
            </Link>
          </div>
        </div>
      </div>

      {/* darkens slightly as the Finland panel slides over */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
    </section>
  );
}
