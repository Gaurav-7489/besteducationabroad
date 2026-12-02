"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { universities, type University } from "@/lib/site";
import { Reveal, SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";

const order: University["country"][] = ["Finland", "Ireland", "Canada", "Japan"];

export function LogoMarquee() {
  const withLogos = universities.filter((u) => u.logo);
  const row = [...withLogos, ...withLogos];
  return (
    <div className="group relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 [--marquee-duration:55s] group-hover:[animation-play-state:paused]">
        {row.map((u, i) => (
          <div key={i} className={`flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-5 ring-1 ring-line ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
            <Image src={`/images/unis/${u.logo}.webp`} alt={u.name} width={140} height={56} className="max-h-12 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Logo({ u, size }: { u: University; size: number }) {
  return u.logo ? (
    <Image src={`/images/unis/${u.logo}.webp`} alt="" width={size} height={size} className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-110" />
  ) : (
    <span className="font-display text-lg font-semibold text-muted">{u.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
  );
}

function PartnerCard({ u, i }: { u: University; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
      className="group relative flex w-full flex-col justify-between gap-6 rounded-[26px] bg-white p-5 ring-1 ring-line sm:w-[calc(50%-0.5rem)]"
    >
      <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-sun px-2.5 py-1 text-[11px] font-semibold text-ink">
        <BadgeCheck className="size-3.5" /> Official partner
      </span>
      <div className="flex h-20 w-28 items-center">
        <Logo u={u} size={110} />
      </div>
      <div>
        <h4 className="font-display text-xl font-semibold leading-snug">{u.name}</h4>
        {u.note && <p className="mt-1 text-sm text-muted">{u.note}</p>}
      </div>
    </motion.li>
  );
}

function Chip({ u, i }: { u: University; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (i % 5) * 0.05 }}
      whileHover={{ y: -4 }}
      className="group flex max-w-full items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 ring-1 ring-line"
    >
      <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-paper p-1.5">
        <Logo u={u} size={44} />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display font-semibold">{u.name}</span>
        {u.note && <span className="block truncate text-xs text-muted">{u.note}</span>}
      </span>
    </motion.li>
  );
}

export default function Universities() {
  return (
    <section className="py-24" id="universities">
      <div className="container-x">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SplitHeading text="Popular universities" className="text-5xl font-semibold sm:text-7xl" />
          <Reveal className="text-sm text-muted md:text-right">
            {universities.length} universities across {order.length} countries.
            <br className="hidden md:block" /> Yellow badge = official BEA partner.
          </Reveal>
        </div>
      </div>

      <div className="mt-6">
        <LogoMarquee />
      </div>

      <div className="container-x mt-10 space-y-6">
        {order.map((country, gi) => {
          const list = universities.filter((u) => u.country === country);
          const partners = list.filter((u) => u.official);
          const others = list.filter((u) => !u.official);
          return (
            <div
              key={country}
              className={`grid grid-cols-1 gap-6 rounded-[36px] p-5 sm:p-8 lg:grid-cols-12 ${gi % 2 ? "bg-paper-2" : "bg-white/60 ring-1 ring-line"}`}
            >
              <div className="min-w-0 lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <motion.div whileHover={{ rotate: -4, scale: 1.04 }} className="inline-block overflow-hidden rounded-xl shadow-lg ring-4 ring-white">
                    <Flag country={country} size={72} className="!rounded-none !shadow-none" />
                  </motion.div>
                  <h3 className="mt-5 text-4xl font-semibold sm:text-5xl">{country}</h3>
                  <p className="mt-1 text-muted">
                    {list.length} universit{list.length === 1 ? "y" : "ies"}
                    {partners.length > 0 && ` · ${partners.length} official partner${partners.length === 1 ? "" : "s"}`}
                  </p>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-8">
                {partners.length > 0 && (
                  <ul className="flex flex-wrap gap-4">
                    {partners.map((u, i) => (
                      <PartnerCard key={u.name} u={u} i={i} />
                    ))}
                  </ul>
                )}
                {others.length > 0 && (
                  <ul className={`flex flex-wrap gap-3 ${partners.length ? "mt-5" : ""}`}>
                    {others.map((u, i) => (
                      <Chip key={u.name} u={u} i={i} />
                    ))}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
