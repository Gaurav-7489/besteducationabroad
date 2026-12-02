"use client";

import { motion } from "motion/react";
import { BadgeCheck, Check, Quote } from "lucide-react";
import { journeySupport, successStories } from "@/lib/site";
import Flag from "@/components/Flag";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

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
          <motion.li
            key={st.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
            className={
              st.quote
                ? "flex flex-col justify-between gap-6 rounded-[28px] bg-[#003580] p-6 text-white sm:col-span-2 lg:col-span-1 lg:row-span-2"
                : "flex items-center gap-4 rounded-[24px] bg-white p-5 ring-1 ring-line"
            }
          >
            {st.quote ? (
              <>
                <Quote className="size-10 text-sun" />
                <blockquote className="text-2xl font-bold leading-snug">&ldquo;{st.quote}&rdquo;<span className="mt-2 block text-base font-medium text-white/70">— {st.quoteBy}</span></blockquote>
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
                <div className="min-w-0">
                  <p className="text-lg font-bold">{st.name}</p>
                  <p className="text-sm text-muted">{st.outcome} ({st.country})</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-leaf">
                    <BadgeCheck className="size-3.5" /> Placed with BEA
                  </p>
                </div>
              </>
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
