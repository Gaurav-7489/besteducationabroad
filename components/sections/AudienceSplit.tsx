"use client";

import * as motion from "motion/react-m";
import { universityServiceIcons, studentServiceIcons } from "@/lib/icons";
import Flag from "../Flag";
import { studentServices, universityServices, videos } from "@/lib/site";
import { EnquiryButton } from "../smartconnect/EnquiryButton";
import { Button } from "../ui/Button";
import { Reveal, SplitHeading } from "../ui/Reveal";
import YouTube from "../YouTube";

function IconBadge({ Icon, tone }: { Icon: React.ComponentType<{ className?: string }>; tone: "sun" | "leaf" }) {
  return (
    <motion.span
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

/** Two flags side by side across the top of a card, blended in the middle, showing the direction of the service. */
function FlagBackdrop({ from, to, overlay }: { from: string; to: string; overlay: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 [mask-image:linear-gradient(to_bottom,black_50%,transparent)] sm:h-64">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/flags/${from}.svg`} alt="" loading="lazy" decoding="async" className="absolute inset-y-0 left-0 h-full w-[58%] object-cover [mask-image:linear-gradient(to_right,black_70%,transparent)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/flags/${to}.svg`} alt="" loading="lazy" decoding="async" className="absolute inset-y-0 right-0 h-full w-[58%] object-cover [mask-image:linear-gradient(to_left,black_70%,transparent)]" />
      <div className="absolute inset-0" style={{ background: overlay }} />
    </div>
  );
}

function RouteChip({ from, to, dark }: { from: string; to: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-1 text-xs font-medium ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white text-ink ring-1 ring-line"}`}
    >
      <Flag country={from} round size={22} />
      {from}
      <span aria-hidden>→</span>
      {to}
      <Flag country={to} round size={22} />
    </span>
  );
}

export default function AudienceSplit() {
  return (
    <section className="container-x py-16 md:py-24" id="services">
      <div className="mb-12 flex items-end justify-between gap-6">
        <SplitHeading text="What we do" className="text-5xl font-bold sm:text-7xl" />
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-12">
        <Reveal className="relative min-w-0 lg:col-span-7">
          <div className="relative isolate h-full overflow-hidden rounded-[32px] bg-paper-2 p-5 pt-7 ring-1 ring-line sm:p-10">
            <FlagBackdrop from="in" to="fi" overlay="rgba(239,236,227,0.7)" />
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.2em] text-leaf">For students & parents</p>
              <RouteChip from="India" to="Finland" />
            </div>
            <h3 className="relative mt-3 text-3xl font-bold sm:text-4xl [text-shadow:0_1px_12px_rgba(239,236,227,1),0_0_2px_rgba(239,236,227,1)]">Plan your education abroad</h3>
            <ul className="relative mt-8 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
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
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/find-out" variant="sun">Find Out</Button>
              <EnquiryButton enquiry={{ kind: "assessment" }}>Get your eligibility assessment</EnquiryButton>
            </div>
            {/* Phones: the player runs to the card's edges, so it is as wide as it can be. */}
            <div className="-mx-5 -mb-5 mt-8 sm:mx-0 sm:mb-0 sm:mt-10">
              <YouTube id={videos.students} title="BEA for students" bleed />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:mt-16">
          <div className="relative isolate h-full overflow-hidden rounded-[32px] bg-ink p-5 pt-7 text-paper sm:p-10">
            <FlagBackdrop from="fi" to="in" overlay="rgba(13,13,15,0.58)" />
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.2em] text-sun">For universities</p>
              <RouteChip from="Finland" to="India" dark />
            </div>
            <h3 className="relative mt-3 text-3xl font-bold [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] sm:text-4xl">Build your India market</h3>
            <ul className="relative mt-8 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-1">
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
              <Button href="/go-global" variant="sun">Work with BEA</Button>
            </div>
            {/* Phones: the player runs to the card's edges, so it is as wide as it can be. */}
            <div className="-mx-5 -mb-5 mt-8 sm:mx-0 sm:mb-0 sm:mt-10">
              <YouTube id={videos.universities} title="BEA for universities" bleed />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
