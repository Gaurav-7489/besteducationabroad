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
const flagFile: Record<string, string> = { Finland: "fi", Ireland: "ie", Canada: "ca", Japan: "jp", Europe: "eu", USA: "us" };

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
      {/* flag backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_140px,black_calc(100%-140px),transparent)]"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={current.slug}
            className="absolute inset-0 flex"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          >
            {current.flags.map((f) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f} src={`/flags/${flagFile[f]}.svg`} alt="" className="h-full min-w-0 flex-1 object-cover" />
            ))}
          </motion.div>
        </AnimatePresence>
        {/* keep the heading readable and the flags calm */}
        <div className="absolute inset-0 bg-gradient-to-b from-paper/80 via-paper/10 to-black/15" />
      </div>

      <section className="container-x relative py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SplitHeading text="Study destinations" className="text-4xl font-semibold sm:text-6xl" />
          <Reveal>
            <Link href="/destination" className="group inline-flex items-center gap-1 rounded-full bg-white/80 px-4 py-2 text-sm font-medium backdrop-blur">
              All destinations <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
        <div
          className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4"
          onMouseLeave={() => setHovering(false)}
        >
          {destinations.map((d, i) => {
            const count = universities.filter((u) => u.country === d.country).length;
            const on = i === active;
            return (
              <Reveal key={d.slug} delay={i * 0.06} className={spans[i]}>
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
                  <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover opacity-80 transition duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex gap-1.5">
                    {d.flags.map((f) => (
                      <Flag key={f} country={f} round size={36} className="ring-2 ring-white" />
                    ))}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-paper">
                    <h3 className={i === 0 ? "font-display text-4xl font-semibold sm:text-5xl" : "font-display text-xl font-semibold"}>{d.country}</h3>
                    {count > 0 && <p className="text-xs text-white/70">{count} universit{count === 1 ? "y" : "ies"}</p>}
                  </div>
                  <span className="absolute bottom-4 right-4 inline-flex size-9 translate-y-2 items-center justify-center rounded-full bg-sun text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
