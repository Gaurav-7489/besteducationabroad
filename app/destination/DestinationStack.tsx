"use client";

import Image from "next/image";
import { useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import * as motion from "motion/react-m";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Check } from "lucide-react";
import { memo, useRef, useState } from "react";
import { destinations, universities } from "@/lib/site";
import { EnquiryButton } from "@/components/smartconnect/EnquiryButton";
import Flag, { flagCode } from "@/components/Flag";

const countries = destinations.filter((d) => d.region === "Europe");
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * `moving`: the card is on top, about to arrive or just being covered, so it animates.
 * `gone`: it is completely covered, so the browser doesn't draw it at all.
 *
 * All the cards used to animate all the time. Browsers ran out of graphics memory and
 * drew them see-through, blank or black. Now only the few in play do, and a card is
 * never transparent itself.
 */
const Card = memo(function Card({ d, i, total, progress, moving, gone }: { d: (typeof destinations)[number]; i: number; total: number; progress: MotionValue<number>; moving: boolean; gone: boolean }) {
  const start = i / total;
  const scale = useTransform(progress, [start, Math.min(1, (i + 3) / total)], [1, i === total - 1 ? 1 : 0.92]);
  // Cards that have been covered dim a little, so the stack reads as a pile.
  const dim = useTransform(progress, [i / total, Math.min(1, (i + 1.5) / total)], [0, i === total - 1 ? 0 : 0.18]);
  const imgScale = useTransform(progress, [Math.max(0, (i - 1) / total), start], [1.18, 1]);
  const unis = universities.filter((u) => u.country === d.country);

  return (
    // A stacked card collection on every screen: each card sticks below the header
    // and the next one slides up over it. On phones the card is compact so all of it
    // (including the button) fits on screen; on very short screens (landscape phones)
    // the cards simply scroll, so nothing is ever cut off.
    <div
      id={d.slug}
      className="flex items-start pb-4 [@media(min-height:600px)]:sticky [@media(min-height:600px)]:top-[76px] md:pb-0 md:[@media(min-height:600px)]:top-24 md:h-[calc(100dvh-7rem)] md:min-h-[560px]"
      style={{ paddingTop: `calc(${i} * var(--stack-step))`, visibility: gone ? "hidden" : undefined }}
    >
      <motion.article
        style={{ scale: moving ? scale : 1 }}
        initial={{ y: 60 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease }}
        className="relative grid w-full grid-cols-1 origin-top overflow-hidden rounded-[28px] bg-white shadow-[0_-20px_60px_-30px_rgba(13,13,15,0.35)] ring-1 ring-line md:h-full md:grid-cols-2 md:rounded-[36px]"
      >
        <div data-photo className="relative h-[clamp(130px,21svh,190px)] overflow-hidden md:h-auto md:min-h-48">
          <motion.div style={{ scale: moving ? imgScale : 1 }} className="absolute inset-0">
            <Image src={d.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-4 left-5 flex gap-3 md:bottom-6 md:left-6">
            {[d.country].map((f, k) => (
              <motion.span
                key={f}
                initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.25 + k * 0.1 }}
                className="block overflow-hidden rounded-lg shadow-xl ring-2 ring-white/80"
              >
                <Flag country={f} size={54} className="!h-9 !w-12 !rounded-none !shadow-none md:!h-[54px] md:!w-[72px]" />
              </motion.span>
            ))}
          </div>
          <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold tabular-nums text-ink md:hidden">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <div className="flex min-w-0 flex-col p-5 sm:p-10 md:overflow-auto">
          <h2 className="flex items-center gap-3 text-[2rem] font-bold sm:text-5xl">{d.country}</h2>
          <p className="mt-2 text-[15px] leading-snug text-muted sm:mt-3 sm:text-lg">{d.tagline}</p>
          <ul className="mt-4 space-y-1.5 text-[15px] leading-snug sm:mt-6 sm:space-y-2 sm:text-base">
            {d.highlights.map((h, k) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.15 + k * 0.06 }}
                className="flex items-start gap-2.5 sm:gap-3"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-leaf sm:mt-1" />
                {h}
              </motion.li>
            ))}
          </ul>
          {unis.length > 0 && (
            // Phones: one swipeable row. Larger screens: wrap.
            <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {unis.slice(0, 6).map((u) => (
                <Link key={u.slug} href={`/universities/${u.slug}`} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-paper px-3 py-1.5 text-sm ring-1 ring-line transition-colors hover:bg-sun">
                  {u.recommended && <BadgeCheck className="size-3.5 text-leaf" aria-label="Recommended" />}
                  {u.name}
                </Link>
              ))}
              {unis.length > 6 && <Link href={`/destination/${d.slug}`} className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-paper px-3 py-1.5 text-sm font-medium ring-1 ring-line transition-colors hover:bg-sun">and {unis.length - 6} more</Link>}
            </div>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 sm:pt-8">
            <EnquiryButton enquiry={{ kind: "destination", values: { country: d.country } }}>Plan {d.country}</EnquiryButton>
                        <Link href={`/destination/${d.slug}`} className="inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-sun-deep decoration-2 underline-offset-4">
                See {d.country} <ArrowUpRight className="size-4" />
              </Link>
          </div>
        </div>
        {/* darkens once the next card covers this one */}
        {moving && <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />}
      </motion.article>
    </div>
  );
});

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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/flags/${flagCode[d.country]}.svg`} alt="" className="h-full min-w-0 flex-1 object-cover" />
    </motion.div>
  );
}

export default function DestinationStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = countries.length;
  // The card on top. Everything costly (full-screen flags, moving cards) only exists next to it.
  const [top, setTop] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setTop(Math.min(n - 1, Math.floor(v * n))));

  return (
    <div className="relative">
      {/* flag backdrop: sticks to the viewport while the cards scroll */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {countries.map((d, i) => Math.abs(i - top) < 2 && <FlagLayer key={d.slug} d={d} i={i} n={n} progress={scrollYProgress} />)}
          {/* gentle wash so the flags stay vivid but calm behind the white cards */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
        </div>
        {/* soft fade into the page at the top and bottom (cheaper than masking the animated flags) */}
        <div className="absolute inset-x-0 top-0 h-[260px] bg-gradient-to-b from-paper to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-t from-paper to-transparent" />
      </div>
      <section ref={ref} className="container-x relative py-16 [--stack-step:2px] md:py-24 md:[--stack-step:4px]">
        {countries.map((d, i) => (
          <Card key={d.slug} d={d} i={i} total={n} progress={scrollYProgress} moving={Math.abs(i - top) < 2} gone={i < top - 1} />
        ))}
      </section>
    </div>
  );
}
