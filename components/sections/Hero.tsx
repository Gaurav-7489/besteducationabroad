"use client";

import Image from "next/image";
import Link from "next/link";
import { useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { useRef } from "react";
import { Compass, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";

const PHOTO_BG = "#e5e5e5"; // the photo's own background, so it blends into the page
const BRAND_BLUE = "#0b3b8c";
const HEADLINE = ["Your", "Dream", "University", "Abroad", "Starts", "Here."];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * Home hero: a real text headline with the students photo beside it, or under
 * it on phones, where both students are in full view.
 *
 * Entrance animations are CSS (see globals.css) so they stay smooth while the
 * page is still loading its JavaScript.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <section ref={ref} className="relative -mt-[84px] flex flex-col overflow-hidden pt-[84px] md:landscape:min-h-[100svh] lg:landscape:min-h-[calc(100svh-40px)]" style={{ backgroundColor: PHOTO_BG }}>
      <div className="relative flex flex-col md:flex-1 md:justify-center">
        <div className="container-x relative z-10 w-full pt-4 md:py-16">
          <p className="rise text-[11px] font-bold uppercase tracking-[0.18em] sm:text-sm" style={{ ...d(0), color: BRAND_BLUE }}>
            Best Education Abroad <span className="block text-ink/60 min-[420px]:inline">Trusted study abroad guidance</span>
          </p>
          <h1 className="mt-3 text-[clamp(2.7rem,12.6vw,4rem)] font-bold leading-[1] tracking-[-0.035em] md:mt-5 md:w-1/2 md:text-[clamp(3rem,5.7vw,5.6rem)]" style={{ color: BRAND_BLUE }}>
            {HEADLINE.map((w, i) => (
              <span key={w} className="word-mask">
                <span style={d(0.08 + i * 0.07)}>
                  {w}
                  {i < HEADLINE.length - 1 && "\u00a0"}
                </span>
              </span>
            ))}
          </h1>
        </div>
        {/* The photo has no hard edge on the left or top, so it needs no mask (masks are slow to animate on phones). */}
        <div className="hero-pop relative ml-auto mt-1 w-[min(100%,46svh)] md:absolute md:bottom-0 md:right-0 md:mt-0 md:h-[min(100%,54vw)] md:w-auto" style={d(0.25)}>
          <Image
            src="/images/hero-students.webp"
            alt="Two smiling students with a laptop and books, in front of a globe"
            width={829}
            height={757}
            priority
            fetchPriority="high"
            className="block h-auto w-full md:h-full md:w-auto"
          />
        </div>
      </div>

      {/* Intro + actions */}
      <div className="relative z-10 border-t border-ink/10" style={{ backgroundColor: PHOTO_BG }}>
        <div className="container-x grid items-center gap-5 pb-10 pt-5 md:gap-6 md:pb-12 md:pt-8 lg:grid-cols-12">
          <p className="rise max-w-[46ch] text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink/80 max-sm:order-last sm:text-xl lg:col-span-6" style={d(0.45)}>
            Find the right country, university and course, check your eligibility and plan your budget, with a counsellor beside you at every step.
          </p>
          <div className="rise grid grid-cols-1 gap-3 max-sm:pr-16 sm:flex sm:flex-wrap sm:items-center lg:col-span-6 lg:justify-end" style={d(0.55)}>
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
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: shade }} />
    </section>
  );
}
