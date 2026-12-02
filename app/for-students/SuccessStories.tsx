"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Check, Quote } from "lucide-react";
import { ExpandPanel, useExpand } from "@/components/ExpandPanel";
import { journeySupport, successStories } from "@/lib/site";
import Flag, { flagCode } from "@/components/Flag";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

type Story = (typeof successStories)[number] & { quote?: string; quoteBy?: string };

/** One success story: tap/click to expand it into a 70% side panel. */
function StoryCard({ st, i }: { st: Story; i: number }) {
  const { open, side, ref, close, trigger } = useExpand();
  const id = `story-${i}`;
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
      className={st.quote ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
    >
      <div ref={ref as React.RefObject<HTMLDivElement>} className="h-full cursor-pointer" aria-label={`Read ${st.name}'s story`} {...trigger}>
        {!open ? (
          <motion.div
            layoutId={id}
            transition={{ duration: 0.6, ease }}
            whileHover={{ y: -4 }}
            className={
              st.quote
                ? "flex h-full flex-col justify-between gap-6 rounded-[28px] bg-[#003580] p-6 text-white"
                : "flex h-full items-center gap-4 rounded-[24px] bg-white p-5 ring-1 ring-line"
            }
          >
            {st.quote ? (
              <>
                <Quote className="size-10 text-sun" />
                <blockquote className="text-2xl font-bold leading-snug">
                  &ldquo;{st.quote}&rdquo;<span className="mt-2 block text-base font-medium text-white/70">— {st.quoteBy}</span>
                </blockquote>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-white font-bold text-[#003580]">{initials(st.name)}</span>
                  <div>
                    <p className="font-bold">{st.name}</p>
                    <p className="flex items-center gap-1.5 text-sm text-white/80">
                      {st.outcome} · <Flag country={st.country} round size={16} /> {st.country}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <span className="relative inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-paper-2 text-lg font-bold">
                  {initials(st.name)}
                  <span className="absolute -bottom-1 -right-1">
                    <Flag country={st.country} round size={22} className="ring-2 ring-white" />
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold">{st.name}</p>
                  <p className="text-sm text-muted">
                    {st.outcome} ({st.country})
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-leaf">
                    <BadgeCheck className="size-3.5" /> Placed with BEA
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-muted" />
              </>
            )}
          </motion.div>
        ) : (
          <div className={st.quote ? "h-full min-h-64 rounded-[28px] bg-paper-2" : "h-[88px] rounded-[24px] bg-paper-2"} />
        )}
      </div>

      <ExpandPanel
        id={id}
        open={open}
        side={side}
        onClose={close}
        label={`${st.name}'s story`}
        media={
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/flags/${flagCode[st.country]}.svg`} alt={`${st.country} flag`} className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span className="absolute bottom-6 left-6 inline-flex size-24 items-center justify-center rounded-full bg-white text-3xl font-bold text-ink shadow-xl">
              {initials(st.name)}
            </span>
          </div>
        }
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Success story</p>
          <h3 className="mt-4 text-4xl font-bold leading-[0.98] sm:text-6xl">{st.name}</h3>
          <p className="mt-4 text-xl text-paper/80">{st.outcome}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-lg text-paper/70">
            <Flag country={st.country} round size={24} /> {st.country}
          </p>
          <p className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-leaf/20 px-3 py-1 text-sm font-medium text-[#9be3a3]">
            <BadgeCheck className="size-4" /> Placed with Best Education Abroad
          </p>
          {st.quote && (
            <blockquote className="mt-8 max-w-md text-2xl font-bold leading-snug">
              &ldquo;{st.quote}&rdquo;
              <span className="mt-2 block text-base font-medium text-paper/60">— {st.quoteBy}</span>
            </blockquote>
          )}
        </div>
        <Link href="/contact-us#enquire" onClick={close} className="inline-flex w-fit items-center gap-2 rounded-full bg-sun px-5 py-3 text-sm font-bold text-ink">
          Start your journey <ArrowUpRight className="size-4" />
        </Link>
      </ExpandPanel>
    </motion.li>
  );
}

export default function SuccessStories() {
  return (
    <section className="container-x py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitHeading text="Your Success Stories, Our Commitment." className="text-4xl font-bold sm:text-5xl" />
        </div>
        <Reveal className="lg:col-span-7">
          <ul className="grid gap-3 sm:grid-cols-2">
            {journeySupport.map((s) => (
              <li key={s} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="font-medium leading-snug">{s}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {successStories.map((st, i) => (
          <StoryCard key={st.name} st={st} i={i} />
        ))}
      </ul>
    </section>
  );
}
