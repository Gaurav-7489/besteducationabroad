"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { universities } from "@/lib/site";
import { Reveal, SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";

const tabs = ["All", "Finland", "Ireland", "Canada", "Japan"] as const;

export function LogoMarquee() {
  const withLogos = universities.filter((u) => u.logo);
  const row = [...withLogos, ...withLogos];
  return (
    <div className="group relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 [--marquee-duration:55s] group-hover:[animation-play-state:paused]">
        {row.map((u, i) => (
          <div key={i} className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-5 ring-1 ring-line">
            <Image src={`/images/unis/${u.logo}.webp`} alt={u.name} width={140} height={56} className="max-h-12 w-auto object-contain grayscale transition duration-500 hover:grayscale-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Universities({ limit }: { limit?: number }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const list = useMemo(() => {
    const l = tab === "All" ? universities : universities.filter((u) => u.country === tab);
    return limit ? l.slice(0, limit) : l;
  }, [tab, limit]);

  return (
    <section className="py-24" id="universities">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal className="text-xs uppercase tracking-[0.2em] text-muted">Partners & popular choices</Reveal>
            <SplitHeading text="Popular universities" className="mt-3 text-4xl font-semibold sm:text-6xl" />
          </div>
          <LayoutGroup>
            <div className="flex flex-wrap gap-1 rounded-full bg-paper-2 p-1 ring-1 ring-line">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={clsx("relative rounded-full px-4 py-2 text-sm transition-colors", tab === t ? "text-paper" : "text-ink/70 hover:text-ink")}
                >
                  {tab === t && <motion.span layoutId="uni-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="relative flex items-center gap-1.5">{t !== "All" && <Flag country={t} round size={16} />}{t}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>
      </div>

      <div className="mt-8">
        <LogoMarquee />
      </div>

      <div className="container-x">
        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((u) => (
              <motion.li
                layout
                key={u.name}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_20px_40px_-24px_rgba(11,29,58,0.35)]"
              >
                <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-paper p-2">
                  {u.logo ? (
                    <Image src={`/images/unis/${u.logo}.webp`} alt="" width={72} height={72} className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-110" />
                  ) : (
                    <span className="font-display text-xl font-semibold text-muted">{u.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">
                    <Flag country={u.country} size={12} />
                    {u.country}
                    {u.official && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-leaf/12 px-2 py-0.5 normal-case tracking-normal text-leaf">
                        <BadgeCheck className="size-3" /> Official partner
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug">{u.name}</h3>
                  {u.note && <p className="mt-0.5 text-sm text-muted">{u.note}</p>}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
