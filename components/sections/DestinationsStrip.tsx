"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { destinations, universities } from "@/lib/site";
import Flag from "../Flag";
import { Reveal, SplitHeading } from "../ui/Reveal";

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
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {destinations.map((d, i) => {
          const count = universities.filter((u) => u.country === d.country).length;
          return (
            <Reveal key={d.slug} delay={i * 0.06} className={i === 0 ? "col-span-2 md:col-span-1" : ""}>
              <Link href={`/destination#${d.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[24px] bg-ink">
                <Image src={d.image} alt="" fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover opacity-80 transition duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute left-4 top-4 flex gap-1.5">
                  {d.flags.map((f) => (
                    <motion.span key={f} whileHover={{ scale: 1.15, rotate: -8 }} className="block">
                      <Flag country={f} round size={36} className="ring-2 ring-white" />
                    </motion.span>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-paper">
                  <h3 className="font-display text-xl font-semibold">{d.country}</h3>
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
