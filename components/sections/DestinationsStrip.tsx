"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { destinations, universities } from "@/lib/site";
import Flag from "../Flag";
import { Reveal, SplitHeading } from "../ui/Reveal";

// Bento layout: Finland is the hero tile; sizes vary on purpose.
const spans = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1 md:col-span-4",
];
// Pin positions on the 139×70 dotted map (from dotted-map's getPin for each city).
const VB = { w: 139, h: 70 };
const india = { x: 101.5, y: 29.4 };
const pins: Record<string, { x: number; y: number; flag: string; label: string }[]> = {
  finland: [{ x: 80, y: 11.3, flag: "Finland", label: "Finland" }],
  ireland: [{ x: 67, y: 16.5, flag: "Ireland", label: "Ireland" }],
  canada: [{ x: 36.5, y: 22.5, flag: "Canada", label: "Canada" }],
  japan: [{ x: 127, y: 26.8, flag: "Japan", label: "Japan" }],
  "europe-usa": [
    { x: 73, y: 18.2, flag: "Europe", label: "Europe" },
    { x: 39, y: 23.4, flag: "USA", label: "USA" },
  ],
};

function arc(to: { x: number; y: number }) {
  const mx = (india.x + to.x) / 2;
  const lift = Math.min(18, Math.abs(india.x - to.x) * 0.28 + 4);
  const my = Math.min(india.y, to.y) - lift;
  return `M ${india.x} ${india.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

/** A simple dotted world map with India and the destinations; a dashed flight path draws to the active one. */
function WorldMap({ active }: { active: string }) {
  const all = Object.entries(pins).flatMap(([slug, ps]) => ps.map((p) => ({ ...p, slug })));
  return (
    <div aria-hidden className="pointer-events-none relative mb-8 overflow-hidden rounded-[28px] bg-white/60 ring-1 ring-line [aspect-ratio:107/36]">
      {/* the full map, shifted so the band shows Canada → Japan */}
      <div className="absolute [aspect-ratio:139/70]" style={{ width: `${(139 / 107) * 100}%`, left: `${(-28 / 107) * 100}%`, top: `${(-3 / 36) * 100}%` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/world-dots.svg" alt="" className="absolute inset-0 size-full opacity-[0.22]" loading="lazy" />
        <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className="absolute inset-0 size-full overflow-visible">
          <AnimatePresence>
            {(pins[active] ?? []).map((p) => (
              <motion.path
                key={active + p.label}
                d={arc(p)}
                fill="none"
                stroke="var(--color-sun-deep)"
                strokeWidth={0.45}
                strokeDasharray="1.2 1"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
            ))}
          </AnimatePresence>
        </svg>
        {/* India: starting point */}
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(india.x / VB.w) * 100}%`, top: `${(india.y / VB.h) * 100}%` }}>
          <span className="absolute inset-0 -m-1 animate-ping rounded-full bg-sun/50 [animation-duration:2.4s] sm:-m-2" />
          <Flag country="India" round size={22} className="relative size-5 ring-2 ring-sun sm:size-[22px]" />
          <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-paper">India</span>
        </span>
        {all.map((p) => {
          const on = p.slug === active;
          return (
            <motion.span
              key={p.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(p.x / VB.w) * 100}%`, top: `${(p.y / VB.h) * 100}%` }}
              animate={{ scale: on ? 1.25 : 0.85, opacity: on ? 1 : 0.55 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <Flag country={p.flag} round size={22} className="size-5 ring-1 ring-white sm:size-[22px] sm:ring-2" />
              <AnimatePresence>
                {on && (
                  <motion.span
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-ink shadow"
                  >
                    {p.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Study destinations bento. The whole section's background is the flag of the
 * country you point at (cross-fading between them); left alone, it cycles
 * through the destinations. Soft fades at the top and bottom, like the
 * Destinations page.
 */
export default function DestinationsStrip() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (hovering || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % destinations.length), 3200);
    return () => clearInterval(t);
  }, [hovering, inView]);

  const current = destinations[active];

  return (
    <div ref={ref} className="relative">
      <section className="container-x relative py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SplitHeading text="Study destinations" className="text-4xl font-bold sm:text-6xl" />
          <Reveal>
            <Link href="/destination" className="group inline-flex items-center gap-1 min-h-11 rounded-full bg-white/90 px-4 py-2 text-sm font-medium">
              All destinations <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
        <WorldMap active={current.slug} />
        <div
          className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4"
          onMouseLeave={() => setHovering(false)}
        >
          {destinations.map((d, i) => {
            const count = universities.filter((u) => u.country === d.country).length;
            const on = i === active;
            return (
              <motion.div
                key={d.slug}
                initial={{ opacity: 0, scale: 0.86, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
                className={spans[i]}
              >
                <Link
                  href={`/destination#${d.slug}`}
                  onMouseEnter={() => {
                    setHovering(true);
                    setActive(i);
                  }}
                  onFocus={() => setActive(i)}
                  className={clsx(
                    "group relative block h-full overflow-hidden rounded-[24px] bg-ink shadow-[0_20px_40px_-24px_rgba(0,0,0,0.55)] ring-white transition-[box-shadow,transform] duration-500",
                    on ? "-translate-y-1 ring-4" : "ring-0",
                  )}
                >
                  <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className={clsx("object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:opacity-100", on ? "scale-110 opacity-100" : "opacity-80")} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex gap-1.5">
                    {d.flags.map((f) => (
                      <Flag key={f} country={f} round size={36} className="ring-2 ring-white" />
                    ))}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-paper">
                    <h3 className={i === 0 ? "font-display text-4xl font-bold sm:text-5xl" : "font-display text-xl font-bold"}>{d.country}</h3>
                    {count > 0 && <p className="text-xs text-white/70">{count} universit{count === 1 ? "y" : "ies"}</p>}
                  </div>
                  <span className={`absolute bottom-4 right-4 inline-flex size-9 translate-y-2 items-center justify-center rounded-full bg-sun text-ink transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 ${on ? "translate-y-0 opacity-100" : "opacity-0"}`}>
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
