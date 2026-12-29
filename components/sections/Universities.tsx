"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { universities, type University } from "@/lib/site";
import { Reveal, SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";
import { EnquiryOverlay } from "../smartconnect/EnquiryButton";

const order: University["country"][] = ["Finland", "Ireland", "Canada", "Japan"];

export function LogoMarquee() {
  const withLogos = universities.filter((u) => u.logo);
  const row = [...withLogos, ...withLogos];
  return (
    <div className="group relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 [--marquee-duration:55s] group-hover:[animation-play-state:paused]">
        {row.map((u, i) => (
          <div key={i} className={`flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-5 ring-1 ring-line`}>
            <Image src={`/images/unis/${u.logo}.webp`} alt={u.name} width={140} height={56} loading="eager" className="max-h-12 w-auto object-contain" />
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
    <span className="font-display text-lg font-bold text-muted">{u.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
  );
}

const AskAbout = ({ u }: { u: University }) => <EnquiryOverlay enquiry={{ kind: "university", values: { university: u.name }, source: "universities list" }} label={`Ask about ${u.name}`} />;

function PartnerCard({ u, i }: { u: University; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group relative flex w-full flex-col justify-between gap-6 rounded-[26px] bg-white p-5 ring-1 ring-line sm:w-[calc(50%-0.5rem)]"
    >
      <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-sun px-2.5 py-1 text-[11px] font-semibold text-ink">
        <BadgeCheck className="size-3.5" /> Official partner
      </span>
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.15 + (i % 4) * 0.06 }}
        className="flex h-20 w-28 origin-left items-center"
      >
        <Logo u={u} size={110} />
      </motion.div>
      <div>
        <h4 className="font-display text-xl font-bold leading-snug">{u.name}</h4>
        {u.note && <p className="mt-1 text-sm text-muted">{u.note}</p>}
      </div>
      <AskAbout u={u} />
    </motion.li>
  );
}

function Chip({ u, i }: { u: University; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: (i % 5) * 0.06 }}
      whileHover={{ y: -4 }}
      // Phones: a full-width row with a bigger logo and the full name/course (no cut-off text).
      className="group relative flex w-full items-center gap-3 rounded-[22px] bg-white py-2.5 pl-2.5 pr-4 ring-1 ring-line sm:w-auto sm:max-w-full sm:rounded-full sm:py-2 sm:pl-2 sm:pr-5"
    >
      <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-paper p-1.5 sm:size-12 sm:rounded-full">
        <Logo u={u} size={52} />
      </span>
      <span className="min-w-0">
        <span className="block font-display font-bold leading-snug sm:truncate">{u.name}</span>
        {u.note && <span className="mt-0.5 block text-[13px] leading-snug text-muted sm:truncate sm:text-xs">{u.note}</span>}
      </span>
      <AskAbout u={u} />
    </motion.li>
  );
}

export default function Universities() {
  return (
    <section className="py-16 md:py-24" id="universities">
      <div className="container-x">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SplitHeading text="Popular universities" className="text-5xl font-bold sm:text-7xl" />
          <Reveal className="text-sm text-muted md:text-right">
            {universities.length} universities across {order.length} countries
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
                  <motion.div
                    initial={{ opacity: 0, rotate: -10, scale: 0.6 }}
                    whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 14 }}
                    className="inline-block overflow-hidden rounded-xl shadow-lg ring-4 ring-white"
                  >
                    <Flag country={country} size={72} className="!rounded-none !shadow-none" />
                  </motion.div>
                  <h3 className="mt-5 text-4xl font-bold sm:text-5xl">{country}</h3>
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
