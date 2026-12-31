"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "motion/react";
import * as motion from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Flag from "./Flag";
import { Reveal, SplitHeading } from "./ui/Reveal";

export type Tile = { slug: string; country: string; image: string; count: number };

// Bento layout: the first country is the big tile, the next two are wide, the rest are even tiles.
const spans = ["col-span-2 row-span-2", "col-span-2 row-span-1", "col-span-2 row-span-1"];
// Wide tiles at the end when needed, so the last row is always full on large screens.
const span = (i: number, n: number) => spans[i] ?? (n - i <= (4 - ((n - 3) % 4)) % 4 ? "md:col-span-2" : undefined);
// Pin positions on the 139×70 dotted map (Mercator; one main city per country).
const VB = { w: 139, h: 70 };
const india = { x: 101.5, y: 29.4 };
const pins: Record<string, { x: number; y: number }> = {
  italy: { x: 74.7, y: 23.3 },
  japan: { x: 127, y: 26.8 },
  finland: { x: 80, y: 11.3 },
  germany: { x: 75, y: 17 },
  netherlands: { x: 71.5, y: 17.1 },
  uk: { x: 69.5, y: 17.7 },
  usa: { x: 38.9, y: 23.9 },
  canada: { x: 36.5, y: 22.5 },
  "south-korea": { x: 122, y: 25.5 },
  malta: { x: 75.5, y: 26.4 },
  latvia: { x: 79.5, y: 13.9 },
  cyprus: { x: 83.3, y: 26.7 },
  georgia: { x: 88, y: 23.4 },
  ireland: { x: 67, y: 16.5 },
  mauritius: { x: 93.2, y: 50 },
  serbia: { x: 78, y: 21.4 },
  uae: { x: 92.3, y: 30.9 },
  kazakhstan: { x: 102.5, y: 18.2 },
  russia: { x: 85, y: 14.7 },
  malaysia: { x: 110.8, y: 39 },
  singapore: { x: 112.2, y: 40.6 },
};

function arc(to: { x: number; y: number }) {
  const mx = (india.x + to.x) / 2;
  const lift = Math.min(18, Math.abs(india.x - to.x) * 0.28 + 4);
  const my = Math.min(india.y, to.y) - lift;
  return `M ${india.x} ${india.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

/** A dotted world map with India and the destinations; a dashed flight path draws to the active one. */
function WorldMap({ destinations, active }: { destinations: Tile[]; active: string }) {
  const to = pins[active];
  const country = destinations.find((d) => d.slug === active)?.country ?? "";
  const at = (p: { x: number; y: number }) => ({ left: `${(p.x / VB.w) * 100}%`, top: `${(p.y / VB.h) * 100}%` });
  return (
    <div aria-hidden className="pointer-events-none relative mb-8 overflow-hidden rounded-[28px] bg-white/60 ring-1 ring-line [aspect-ratio:107/52]">
      {/* the full map, shifted so the frame shows North America → Japan → Mauritius */}
      <div className="absolute [aspect-ratio:139/70]" style={{ width: `${(139 / 107) * 100}%`, left: `${(-28 / 107) * 100}%`, top: `${(-3 / 52) * 100}%` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/world-dots.webp" alt="" className="absolute inset-0 size-full opacity-[0.22]" loading="lazy" />
        <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className="absolute inset-0 size-full overflow-visible">
          <motion.path
            key={active}
            d={arc(to)}
            fill="none"
            stroke="var(--color-sun-deep)"
            strokeWidth={0.45}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>
        {/* Europe is crowded, so countries are dots until they are the active one. */}
        {destinations.map((d) => (
          <span key={d.slug} className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/55 sm:size-2.5" style={at(pins[d.slug])} />
        ))}
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={at(india)}>
          <span className="absolute inset-0 -m-1 animate-ping rounded-full bg-sun/50 [animation-duration:2.4s] sm:-m-2" />
          <Flag country="India" round size={22} className="relative size-5 ring-2 ring-sun sm:size-[22px]" />
          <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-paper">India</span>
        </span>
        <span key={active} className="absolute -translate-x-1/2 -translate-y-1/2" style={at(to)}>
          <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="block">
            <Flag country={country} round size={30} className="size-6 ring-2 ring-white sm:size-[30px]" />
            <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-ink shadow sm:text-xs">{country}</span>
          </motion.span>
        </span>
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
export default function DestinationBento({ destinations }: { destinations: Tile[] }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (hovering || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % destinations.length), 3200);
    return () => clearInterval(t);
  }, [hovering, inView, destinations.length]);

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
        <WorldMap destinations={destinations} active={current.slug} />
        <div
          className="grid auto-rows-[136px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:grid-cols-4"
          onMouseLeave={() => setHovering(false)}
        >
          {destinations.map((d, i) => {
            const on = i === active;
            return (
              <motion.div
                key={d.slug}
                initial={{ opacity: 0, scale: 0.86, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
                className={span(i, destinations.length)}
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
                  <Image src={d.image} alt="" fill sizes={i < 3 ? "(min-width:768px) 620px, 100vw" : "(min-width:768px) 310px, 50vw"} className={clsx("object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:opacity-100", on ? "scale-110 opacity-100" : "opacity-80")} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex gap-1.5">
                    <Flag country={d.country} round size={i < 3 ? 36 : 28} className="ring-2 ring-white" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-paper">
                    <h3 className={clsx("font-display font-bold", i === 0 ? "text-4xl sm:text-5xl" : i < 3 ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")}>{d.country}</h3>
                    {d.count > 0 && <p className="text-xs text-white/70">{d.count} universit{d.count === 1 ? "y" : "ies"}</p>}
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
