"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { BadgeCheck, Check } from "lucide-react";
import { useRef } from "react";
import { destinations, universities } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import Flag from "@/components/Flag";

function Card({ d, i, total, progress }: { d: (typeof destinations)[number]; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.035]);
  const unis = universities.filter((u) => u.country === d.country);

  return (
    <div className="sticky top-24 flex h-[calc(100dvh-7rem)] min-h-[560px] items-start" style={{ paddingTop: i * 18 }}>
      <motion.article
        style={{ scale }}
        className="relative grid h-full w-full origin-top overflow-hidden rounded-[36px] bg-white shadow-[0_-20px_60px_-30px_rgba(11,29,58,0.35)] ring-1 ring-line md:grid-cols-2"
        id={d.slug}
      >
        <div className="relative min-h-48 overflow-hidden">
          <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-6 left-6 flex gap-3">
            {d.flags.map((f) => (
              <motion.span key={f} whileHover={{ rotate: -6, scale: 1.06 }} className="block overflow-hidden rounded-lg shadow-xl ring-2 ring-white/80">
                <Flag country={f} size={54} className="!rounded-none !shadow-none" />
              </motion.span>
            ))}
          </div>
        </div>
        <div className="flex flex-col overflow-auto p-7 sm:p-10" data-lenis-prevent>
          <h2 className="flex items-center gap-3 text-4xl font-semibold sm:text-5xl">{d.country}</h2>
          <p className="mt-3 text-lg text-muted">{d.tagline}</p>
          <ul className="mt-6 space-y-2">
            {d.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <Check className="mt-1 size-4 shrink-0 text-leaf" />
                {h}
              </li>
            ))}
          </ul>
          {unis.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {unis.map((u) => (
                <span key={u.name} className="inline-flex items-center gap-1 rounded-full bg-paper px-3 py-1.5 text-sm ring-1 ring-line">
                  {u.official && <BadgeCheck className="size-3.5 text-leaf" />}
                  {u.name}
                </span>
              ))}
            </div>
          )}
          <div className="mt-auto pt-8">
            <Button href="#enquire">Plan {d.country === "Europe & USA" ? "my options" : `${d.country}`}</Button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function DestinationStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} className="container-x relative py-20">
      {destinations.map((d, i) => (
        <Card key={d.slug} d={d} i={i} total={destinations.length} progress={scrollYProgress} />
      ))}
    </section>
  );
}
