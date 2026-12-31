"use client";

import { useInView } from "motion/react";
import * as motion from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { destinations } from "@/lib/site";
import Flag from "./Flag";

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
function WorldMap({ active }: { active: string }) {
  const to = pins[active];
  const country = destinations.find((d) => d.slug === active)?.country ?? "";
  const at = (p: { x: number; y: number }) => ({ left: `${(p.x / VB.w) * 100}%`, top: `${(p.y / VB.h) * 100}%` });
  return (
    <div aria-hidden className="pointer-events-none relative overflow-hidden rounded-[28px] bg-white/60 ring-1 ring-line [aspect-ratio:107/52]">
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
 * The map above the destination tiles. It flies to whichever tile you point at
 * and otherwise tours the countries. Only the map re-renders: the tiles are passed in.
 */
export default function DestinationMap({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(destinations[0].slug);
  const [held, setHeld] = useState(false);
  const map = useRef<HTMLDivElement>(null);
  const inView = useInView(map, { amount: 0.3 });

  useEffect(() => {
    if (held || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => destinations[(destinations.findIndex((d) => d.slug === a) + 1) % destinations.length].slug), 3200);
    return () => clearInterval(t);
  }, [held, inView]);

  const point = (e: React.SyntheticEvent) => {
    const slug = (e.target as HTMLElement).closest<HTMLElement>("[data-country]")?.dataset.country;
    if (slug) setActive(slug);
    setHeld(!!slug);
  };
  return (
    <div onPointerOver={(e) => e.pointerType === "mouse" && point(e)} onPointerLeave={() => setHeld(false)} onFocus={point}>
      <div ref={map}><WorldMap active={active} /></div>
      {children}
    </div>
  );
}
