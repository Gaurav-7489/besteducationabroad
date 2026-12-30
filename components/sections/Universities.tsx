"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { allUniversities } from "@/lib/discovery/universities";
import { destinations, universities } from "@/lib/site";
import { Reveal, SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";
import UniversityCard from "../universities/UniversityCard";

const order = destinations.map((d) => d.country).filter((c) => universities.some((u) => u.country === c));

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
          const list = allUniversities.filter((u) => u.country === country);
          const recommended = list.filter((u) => u.recommended);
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
                    {recommended.length > 0 && ` · ${recommended.length} recommended`}
                  </p>
                  <p className="mt-4">
                    <Link href={`/find-out?q=${encodeURIComponent(country)}`} data-label="Find Out" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-sun-deep decoration-2 underline-offset-4">
                      Search courses <ArrowUpRight className="size-4" />
                    </Link>
                  </p>
                </div>
              </div>
              {/* Phones: one swipeable row per country. Larger screens: a grid. */}
              <ul className="flex min-w-0 snap-x gap-4 overflow-x-auto [scrollbar-width:none] max-sm:-mx-5 max-sm:scroll-px-5 max-sm:px-5 sm:grid sm:grid-cols-2 sm:gap-y-8 lg:col-span-8 [&::-webkit-scrollbar]:hidden">
                {list.map((u, i) => (
                  <motion.li
                    key={u.slug}
                    className={`shrink-0 snap-start ${list.length > 1 ? "max-sm:w-[78%]" : "max-sm:w-full"}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <UniversityCard u={u} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 80vw" />
                  </motion.li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
