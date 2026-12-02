"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { BadgeCheck, Check } from "lucide-react";
import { useRef } from "react";
import { destinations, universities } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import Flag from "@/components/Flag";
import { countryThemes } from "@/lib/countries";

function Card({ d, i, total, progress }: { d: (typeof destinations)[number]; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.035]);
  const unis = universities.filter((u) => u.country === d.country);
  const t = countryThemes[d.flags[0]];

  return (
    <div id={d.slug} className="sticky top-24 flex h-[calc(100dvh-7rem)] min-h-[560px] items-start" style={{ paddingTop: i * 18 }}>
      <motion.article
        className="relative grid h-full w-full origin-top overflow-hidden rounded-[36px] border-2 shadow-[0_-20px_60px_-30px_rgba(13,13,15,0.35)] md:grid-cols-2"
        style={{ scale, backgroundColor: t.soft, borderColor: t.primary }}
      >
        <div className="relative min-h-48 overflow-hidden">
          <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${t.primary}cc, transparent 60%)` }} />
          <div className="absolute bottom-6 left-6 flex gap-3">
            {d.flags.map((f) => (
              <motion.span key={f} className="block overflow-hidden rounded-lg shadow-xl ring-2 ring-white/80">
                <Flag country={f} size={54} className="!rounded-none !shadow-none" />
              </motion.span>
            ))}
          </div>
        </div>
        <div className="flex flex-col overflow-auto p-7 sm:p-10">
          <span className="mb-4 h-1.5 w-16 rounded-full" style={{ background: `linear-gradient(90deg, ${t.primary}, ${t.secondary === "#ffffff" ? t.primary : t.secondary})` }} />
          <h2 className="flex items-center gap-3 text-4xl font-semibold sm:text-5xl" style={{ color: t.primary }}>{d.country}</h2>
          <p className="mt-3 text-lg text-muted">{d.tagline}</p>
          <ul className="mt-6 space-y-2">
            {d.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <Check className="mt-1 size-4 shrink-0" style={{ color: t.primary }} />
                {h}
              </li>
            ))}
          </ul>
          {unis.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {unis.map((u) => (
                <span key={u.name} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line">
                  {u.official && <BadgeCheck className="size-3.5 text-leaf" />}
                  {u.name}
                </span>
              ))}
            </div>
          )}
          <div className="mt-auto pt-8">
            <Button href="#enquire" country={d.flags[0]}>Plan {d.country === "Europe & USA" ? "my options" : `${d.country}`}</Button>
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
