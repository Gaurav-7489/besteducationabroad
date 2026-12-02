"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { universities, type University } from "@/lib/site";
import { countryThemes } from "@/lib/countries";
import { play } from "@/lib/sound";
import { SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";

const order: University["country"][] = ["Finland", "Ireland", "Canada", "Japan"];

export function LogoMarquee() {
  const withLogos = universities.filter((u) => u.logo);
  const row = [...withLogos, ...withLogos];
  return (
    <div className="group relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 [--marquee-duration:55s] group-hover:[animation-play-state:paused]">
        {row.map((u, i) => (
          <div key={i} className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-5 ring-1 ring-line">
            <Image src={`/images/unis/${u.logo}.webp`} alt={u.name} width={140} height={56} className="max-h-12 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Tile({ u, i }: { u: University; i: number }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.035, duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
      whileHover={{ y: -3 }}
      className="group relative flex flex-col rounded-2xl bg-white p-2 shadow-[0_1px_0_rgba(13,13,15,0.04)] ring-1 ring-black/5"
      title={u.note || u.name}
    >
      {u.official && (
        <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-leaf px-1.5 py-0.5 text-[10px] font-semibold text-white">
          <BadgeCheck className="size-3" />
          <span className="hidden sm:inline">Partner</span>
        </span>
      )}
      <div className="flex h-11 items-center justify-center sm:h-14">
        {u.logo ? (
          <Image src={`/images/unis/${u.logo}.webp`} alt="" width={96} height={56} className="max-h-9 w-auto object-contain transition duration-500 group-hover:scale-105 sm:max-h-12" />
        ) : (
          <span className="font-display text-lg font-semibold text-muted">{u.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
        )}
      </div>
      <p className="mt-1.5 line-clamp-2 text-center text-[11px] font-semibold leading-snug sm:text-[13px]">{u.name}</p>
      {u.note && <p className="mt-0.5 line-clamp-2 hidden text-center text-[11px] leading-snug text-muted sm:block">{u.note}</p>}
    </motion.li>
  );
}

/** Country-wise universities in one compact panel themed with the country's flag colours. */
export default function Universities() {
  const [country, setCountry] = useState<University["country"]>("Finland");
  const list = universities.filter((u) => u.country === country);
  const partners = list.filter((u) => u.official).length;
  const t = countryThemes[country];

  return (
    <section className="py-20 sm:py-24" id="universities">
      <div className="container-x flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <SplitHeading text="Popular universities" className="text-5xl font-semibold sm:text-7xl" />
        <p className="text-sm text-muted">
          {universities.length} universities · {order.length} countries
        </p>
      </div>

      <LogoMarquee />

      <div className="container-x">
        <LayoutGroup>
          <div role="tablist" aria-label="Choose a country" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-3 [scrollbar-width:none]">
            {order.map((c) => {
              const active = c === country;
              const n = universities.filter((u) => u.country === c).length;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (c !== country) play("select");
                    setCountry(c);
                  }}
                  className={clsx(
                    "relative flex shrink-0 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors",
                    active ? "text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink/30",
                  )}
                >
                  {active && (
                    <motion.span layoutId="uni-country" className="absolute inset-0 rounded-full" style={{ background: countryThemes[c].primary }} transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">
                    <Flag country={c} round size={28} />
                  </span>
                  <span className="relative">{c}</span>
                  <span className={clsx("relative rounded-full px-1.5 text-xs", active ? "bg-white/20" : "bg-paper-2")}>{n}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div
          animate={{ backgroundColor: t.soft, borderColor: t.primary }}
          transition={{ duration: 0.5 }}
          className="relative mt-2 overflow-hidden rounded-[28px] border-2 p-4 sm:p-6"
        >
          {/* flag-colour band */}
          <motion.div aria-hidden animate={{ background: `linear-gradient(90deg, ${t.primary}, ${t.secondary === "#ffffff" ? t.primary : t.secondary})` }} className="absolute inset-x-0 top-0 h-1.5" />

          <div className="flex flex-wrap items-center gap-4 pb-4">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={country}
                initial={{ rotateY: -90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden rounded-lg shadow-md ring-2 ring-white"
              >
                <Flag country={country} size={40} className="!rounded-none !shadow-none" />
              </motion.div>
            </AnimatePresence>
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl" style={{ color: t.primary }}>
                {country}
              </h3>
              <p className="text-sm text-muted">
                {list.length} universit{list.length === 1 ? "y" : "ies"}
                {partners > 0 && (
                  <>
                    {" · "}
                    <span className="font-medium text-leaf">
                      {partners} official partner{partners === 1 ? "" : "s"}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          <motion.ul layout className="grid grid-cols-3 gap-2 sm:gap-2.5 lg:grid-cols-5">
            <AnimatePresence mode="popLayout">
              {list.map((u, i) => (
                <Tile key={u.name} u={u} i={i} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
