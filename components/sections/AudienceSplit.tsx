"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { studentServices, universityServices, videos } from "@/lib/site";
import { Button } from "../ui/Button";
import { Reveal, SplitHeading } from "../ui/Reveal";
import YouTube from "../YouTube";

export default function AudienceSplit() {
  return (
    <section className="container-x py-24" id="services">
      <SplitHeading text="What we do" className="mb-12 text-4xl font-semibold sm:text-5xl" />

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-[32px] bg-ink p-7 text-paper sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-sun">For universities</p>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Build your India market</h3>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {universityServices.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}
                  className="flex items-center gap-3 text-white/85"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sun/15 text-sun">
                    <Check className="size-3.5" />
                  </span>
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

        <Reveal delay={0.1}>
          <div className="h-full rounded-[32px] bg-paper-2 p-7 ring-1 ring-line sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-leaf">For students & parents</p>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Plan your Finland education</h3>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {studentServices.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                    <Check className="size-3.5" />
                  </span>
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
