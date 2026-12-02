"use client";

import { motion } from "motion/react";
import { universityServiceIcons, studentServiceIcons } from "@/lib/icons";
import Flag, { FlagStack } from "../Flag";
import { studentServices, universityServices, videos } from "@/lib/site";
import { Button } from "../ui/Button";
import { Reveal, SplitHeading } from "../ui/Reveal";
import YouTube from "../YouTube";

function IconBadge({ Icon, tone }: { Icon: React.ComponentType<{ className?: string }>; tone: "sun" | "leaf" }) {
  return (
    <motion.span
      whileHover={{ rotate: -10, scale: 1.12 }}
      className={
        tone === "sun"
          ? "inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-sun/15 text-sun"
          : "inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-sun/40 text-ink"
      }
    >
      <Icon className="size-[18px]" />
    </motion.span>
  );
}

export default function AudienceSplit() {
  return (
    <section className="container-x py-24" id="services">
      <div className="mb-12 flex items-end justify-between gap-6">
        <SplitHeading text="What we do" className="text-5xl font-semibold sm:text-7xl" />
        <p className="hidden max-w-[16rem] text-right text-sm text-muted md:block">Two audiences, one local team in India.</p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="h-full rounded-[32px] rounded-tr-[120px] bg-ink p-7 text-paper sm:p-10">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-sun">For universities</p>
              <span className="inline-flex items-center gap-2 text-xs text-white/60">
                <Flag country="Finland" round size={22} /> → <Flag country="India" round size={22} />
              </span>
            </div>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Build your India market</h3>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {universityServices.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}
                  className="flex items-center gap-3 text-white/85"
                >
                  <IconBadge Icon={universityServiceIcons[i]} tone="sun" />
                  {s}
                </motion.li>
              ))}
            </ul>
            <div className="mt-9">
              <Button href="/go-global" variant="sun">Partner with BEA</Button>
            </div>
            <div className="mt-10">
              <YouTube id={videos.universities} title="BEA for universities" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative lg:col-span-5 lg:mt-28">
          <span className="absolute -top-4 left-8 z-10 -rotate-3 rounded-full bg-sun px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-md">
            Students & parents
          </span>
          <div className="h-full rounded-[32px] rounded-bl-[120px] bg-paper-2 p-7 ring-1 ring-line sm:p-10">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-caramel">For students & parents</p>
              <FlagStack countries={["Finland", "Europe", "USA", "Japan"]} size={24} />
            </div>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Plan your Finland education</h3>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {studentServices.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <IconBadge Icon={studentServiceIcons[i]} tone="leaf" />
                  {s}
                </motion.li>
              ))}
            </ul>
            <div className="mt-9">
              <Button href="/contact-us">Get your eligibility assessment</Button>
            </div>
            <div className="mt-10">
              <YouTube id={videos.students} title="BEA for students" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
