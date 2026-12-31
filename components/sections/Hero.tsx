"use client";

import Form from "next/form";
import Image from "next/image";
import { useInView, useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Flag from "../Flag";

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
    <section ref={ref} className="relative bg-ink">
      <div className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-white">
        {PLACES.slice(0, ready).map((p, i) => (
          <div key={p.slug} aria-hidden className={clsx("hero-photo absolute inset-0 -z-10", i === active && "is-on")}>
            <Image src={`/images/destinations/${p.slug}.webp`} alt="" fill sizes="100vw" priority={!i} fetchPriority={i ? undefined : "high"} loading={i ? "eager" : undefined} className="object-cover" style={{ objectPosition: p.at }} />
          </div>
        ))}
        {/* Dark only where words sit: the foot of the photo, and a breath behind the menu */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-ink/55 to-transparent" />

        {/* Same width as the header, so the headline starts under the logo. The space below keeps clear of the chat buttons. */}
        <div className="mx-auto w-full max-w-[1344px] px-5 pb-24 pt-32 md:pb-28">
          <h1 className="max-w-[11.5em] text-[clamp(2.75rem,12.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.045em] md:text-[clamp(3.5rem,6.4vw,6.75rem)]">
            {HEADLINE.map((w, i) => (
              <span key={w} className="word-mask">
                <span style={d(0.15 + i * 0.07)}>
                  {w}
                  {i < HEADLINE.length - 1 && "\u00a0"}
                </span>
              </span>
            ))}
          </h1>

          <div className="rise mt-7 flex flex-col gap-5 md:mt-10 lg:flex-row lg:items-center lg:justify-between" style={d(0.5)}>
            <Form action="/find-out" role="search" className="flex h-16 w-full items-center gap-3 rounded-full bg-white p-2 pl-6 text-ink focus-within:ring-4 focus-within:ring-sun lg:max-w-[520px]">
              <input name="q" type="search" maxLength={80} autoComplete="off" aria-label="Search courses, universities or countries" placeholder="What will you study?" className="h-full min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted" />
              <button type="submit" aria-label="Search" className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sun transition-colors hover:bg-ink hover:text-white">
                <ArrowRight aria-hidden className="size-5" />
              </button>
            </Form>

            <div role="group" aria-label="Show a destination" className="-ml-1.5 flex items-center sm:gap-1 lg:ml-0">
              {PLACES.map((p, i) => (
                <button key={p.slug} type="button" onClick={() => pick(i)} aria-pressed={i === active} aria-label={p.country} className="group inline-flex h-11 shrink-0 items-center p-1.5">
                  <span className={clsx("inline-flex shrink-0 rounded-full transition-[opacity,box-shadow] duration-500", i === active ? "shadow-[0_0_0_2px_var(--color-sun)]" : "opacity-65 group-hover:opacity-100")}>
                    <Flag country={p.country} round size={28} />
                  </span>
                  {/* the name of the place on screen slides open next to its flag */}
                  <span aria-hidden className={clsx("grid max-sm:hidden transition-[grid-template-columns,opacity] duration-700 ease-out-expo", i === active ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0")}>
                    <span className="overflow-hidden whitespace-nowrap text-[15px] font-medium"><span className="pl-2.5 pr-1">{p.country}</span></span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* darkens slightly as the featured country slides over */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: shade }} />
    </section>
  );
}
