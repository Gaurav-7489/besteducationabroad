"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { destinations, universities } from "@/lib/site";
import Flag from "../Flag";
import { countryThemes } from "@/lib/countries";
import { Reveal, SplitHeading } from "../ui/Reveal";

// Bento layout: Finland is the hero tile; sizes and corner shapes vary on purpose.
const spans = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1 md:col-span-4",
];
const shapes = Array(5).fill("rounded-[24px]");

export default function DestinationsStrip() {
  return (
    <section className="container-x py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SplitHeading text="Study destinations" className="text-4xl font-semibold sm:text-6xl" />
        <Reveal>
          <Link href="/destination" className="group inline-flex items-center gap-1 text-sm font-medium">
            All destinations <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
      <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4">
        {destinations.map((d, i) => {
          const count = universities.filter((u) => u.country === d.country).length;
          return (
            <Reveal key={d.slug} delay={i * 0.06} className={spans[i]}>
              <Link href={`/destination#${d.slug}`} data-country={d.flags[0]} className={`group relative block h-full overflow-hidden bg-ink ${shapes[i]}`}>
                <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover opacity-80 transition duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:opacity-100" />
                <div className="absolute inset-0 opacity-90 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `linear-gradient(to top, ${countryThemes[d.flags[0]].primary}, ${countryThemes[d.flags[0]].primary}33 45%, transparent 70%)` }} />
                <div className="absolute left-4 top-4 flex gap-1.5">
                  {d.flags.map((f) => (
                    <motion.span key={f} className="block">
                      <Flag country={f} round size={36} className="ring-2 ring-white" />
                    </motion.span>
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
  );
}
