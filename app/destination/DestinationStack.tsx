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
    // Phones: each card is a normal block that scrolls with the page (no inner scrollbar,
    // so the button is always reachable). From md up the cards stack and stick as before.
    <div id={d.slug} className="flex items-start md:sticky md:top-24 md:h-[calc(100dvh-7rem)] md:min-h-[560px]" style={{ paddingTop: i * 18 }}>
      <motion.article
        style={{ scale }}
        className="relative grid w-full origin-top overflow-hidden will-change-transform rounded-[36px] bg-white shadow-[0_-20px_60px_-30px_rgba(13,13,15,0.35)] ring-1 ring-line md:h-full md:grid-cols-2"
      >
        <div className="relative min-h-48 overflow-hidden">
          <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-6 left-6 flex gap-3">
            {d.flags.map((f) => (
              <motion.span key={f} className="block overflow-hidden rounded-lg shadow-xl ring-2 ring-white/80">
                <Flag country={f} size={54} className="!rounded-none !shadow-none" />
              </motion.span>
            ))}
          </div>
        </div>
        <div className="flex flex-col p-7 sm:p-10 md:overflow-auto">
          <h2 className="flex items-center gap-3 text-4xl font-bold sm:text-5xl">{d.country}</h2>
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

/**
 * Flags behind the stack: the flag of the country whose card is on top fills
 * the screen and cross-fades into the next as you scroll. The backdrop fades in
 * and out softly at the top and bottom of the section, so there's no hard edge.
 */
function FlagLayer({ d, i, n, progress }: { d: (typeof destinations)[number]; i: number; n: number; progress: MotionValue<number> }) {
  const a = (i - 0.35) / n;
  const b = (i + 0.35) / n;
  const c = (i + 0.65) / n;
  const e = (i + 1.35) / n;
  const opacity = useTransform(
    progress,
    i === 0 ? [0, c, e] : i === n - 1 ? [a, b, 1] : [a, b, c, e],
    i === 0 ? [1, 1, 0] : i === n - 1 ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const scale = useTransform(progress, [Math.max(0, a), Math.min(1, e)], [1.12, 1]);
  return (
    <motion.div className="absolute inset-0 flex will-change-transform" style={{ opacity, scale }}>
      {d.flags.map((f) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={f} src={`/flags/${flagFile[f]}.svg`} alt="" className="h-full min-w-0 flex-1 object-cover" />
      ))}
    </motion.div>
  );
}

const flagFile: Record<string, string> = { Finland: "fi", Ireland: "ie", Canada: "ca", Japan: "jp", Europe: "eu", USA: "us" };

export default function DestinationStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = destinations.length;

  return (
    <div className="relative">
      {/* flag backdrop: sticks to the viewport while the cards scroll */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {destinations.map((d, i) => (
            <FlagLayer key={d.slug} d={d} i={i} n={n} progress={scrollYProgress} />
          ))}
          {/* gentle wash so the flags stay vivid but calm behind the white cards */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
        </div>
        {/* soft fade into the page at the top and bottom (cheaper than masking the animated flags) */}
        <div className="absolute inset-x-0 top-0 h-[260px] bg-gradient-to-b from-paper to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-t from-paper to-transparent" />
      </div>
      <section ref={ref} className="container-x relative py-16 md:py-24">
        {destinations.map((d, i) => (
          <Card key={d.slug} d={d} i={i} total={n} progress={scrollYProgress} />
        ))}
      </section>
    </div>
  );
}
