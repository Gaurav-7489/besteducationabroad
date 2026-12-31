"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { useInView, useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, GraduationCap, Search } from "lucide-react";
import Flag from "../Flag";
import { Button } from "../ui/Button";

const HEADLINE = ["Your", "Dream", "University", "Abroad", "Starts", "Here."];
/** Photos behind the headline, in order. `at` keeps the landmark in view on narrow screens. */
const PLACES = [
  { slug: "finland", country: "Finland", at: "50% 50%" },
  { slug: "italy", country: "Italy", at: "78% 50%" },
  { slug: "germany", country: "Germany", at: "50% 50%" },
  { slug: "netherlands", country: "Netherlands", at: "60% 50%" },
  { slug: "japan", country: "Japan", at: "55% 50%" },
  { slug: "canada", country: "Canada", at: "72% 50%" },
];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * Home hero: the headline and a course search over full-size photos of the
 * destinations, which change by themselves until the visitor picks one.
 *
 * Entrance animations are CSS (see globals.css) so they stay smooth while the
 * page is still loading its JavaScript. The photos only fade and zoom.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.35]);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  // Photos are downloaded one step ahead, never all at once with the page.
  const [ready, setReady] = useState(1);

  useEffect(() => {
    if (picked || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = (active + 1) % PLACES.length;
    const load = setTimeout(() => setReady((r) => Math.max(r, next + 1)), 2500);
    const turn = setTimeout(() => setActive(next), 5500);
    return () => {
      clearTimeout(load);
      clearTimeout(turn);
    };
  }, [active, inView, picked]);

  const pick = (i: number) => {
    setPicked(true);
    setReady(PLACES.length);
    setActive(i);
  };

  return (
    <section ref={ref} className="relative bg-paper px-3 pb-3 md:pb-14">
      <div className="hero-pop relative isolate flex min-h-[calc(100svh-96px)] flex-col justify-end overflow-hidden rounded-[28px] bg-ink text-white md:min-h-[max(540px,calc(100svh-190px))] md:rounded-[40px]">
        {PLACES.slice(0, ready).map((p, i) => (
          <div key={p.slug} aria-hidden className={clsx("hero-photo absolute inset-0 -z-10", i === active && "is-on")}>
            <Image src={`/images/destinations/${p.slug}.webp`} alt="" fill sizes="100vw" priority={!i} fetchPriority={i ? undefined : "high"} loading={i ? "eager" : undefined} className="object-cover" style={{ objectPosition: p.at }} />
          </div>
        ))}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5 md:bg-gradient-to-tr md:from-ink/90 md:via-ink/45 md:to-transparent" />

        <div className="px-5 pb-6 pt-[clamp(2rem,calc(38svh-190px),10rem)] sm:px-10 md:px-14 md:pb-12 md:pt-28">
          <h1 className="max-w-[11.5em] text-[clamp(2.75rem,12.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.04em] md:text-[clamp(3.5rem,6.6vw,6.5rem)]">
            {HEADLINE.map((w, i) => (
              <span key={w} className="word-mask">
                <span style={d(0.15 + i * 0.07)}>
                  {w}
                  {i < HEADLINE.length - 1 && "\u00a0"}
                </span>
              </span>
            ))}
          </h1>
          <p className="rise mt-4 max-w-[46ch] text-[17px] leading-snug text-white/90 md:mt-5 md:text-xl" style={d(0.45)}>
            Find the right country, university and course, with a counsellor beside you at every step.
          </p>

          <div className="rise mt-6 flex flex-col gap-3 md:mt-8 lg:flex-row lg:items-center" style={d(0.55)}>
            <Form action="/find-out" role="search" className="flex h-16 w-full items-center gap-3 rounded-full bg-white p-2 pl-5 text-ink focus-within:ring-4 focus-within:ring-sun lg:max-w-[540px]">
              <Search aria-hidden className="size-5 shrink-0 text-muted" />
              <input name="q" type="search" maxLength={80} autoComplete="off" aria-label="Search courses, universities or countries" placeholder="Try “nursing in Finland”" className="h-full min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted" />
              <button type="submit" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-sun px-4 font-semibold transition-colors hover:bg-ink hover:text-white sm:px-6">
                <span className="max-sm:sr-only">Search</span> <ArrowRight aria-hidden className="size-5 sm:size-4" />
              </button>
            </Form>
            <div className="flex items-center gap-3 whitespace-nowrap sm:gap-4">
              <Button href="/for-students" variant="outline-light" size="lg" icon={<GraduationCap className="size-4" />}>For Students</Button>
              <Link href="/go-global" className="inline-flex min-h-11 items-center font-medium text-white/85 max-[379px]:hidden underline decoration-white/40 underline-offset-4 hover:text-white">For Universities</Link>
            </div>
          </div>

          <div role="group" aria-label="Show a destination" className="rise mt-6 flex gap-2 max-md:pr-16 md:mt-9" style={d(0.65)}>
            {PLACES.map((p, i) => (
              <button key={p.slug} type="button" onClick={() => pick(i)} aria-pressed={i === active} aria-label={p.country} className={clsx("inline-flex h-11 items-center gap-2 rounded-full p-1.5 text-[15px] font-medium transition-colors", i === active ? "bg-white pr-4 text-ink" : "bg-white/15 hover:bg-white/30 lg:pr-4", i > 3 && "max-sm:hidden")}>
                <Flag country={p.country} round size={30} />
                <span className={i === active ? "" : "max-lg:hidden"}>{p.country}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* darkens slightly as the featured country slides over */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: shade }} />
    </section>
  );
}
