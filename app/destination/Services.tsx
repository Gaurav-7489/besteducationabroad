"use client";

import { motion } from "motion/react";
import { BadgeCheck, Compass, FileCheck2, FileText, Globe2, House, Landmark, Languages, Luggage, Mic, PlaneLanding, School } from "lucide-react";
import { destinationServices } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/Reveal";

const icons = [Languages, Compass, Globe2, School, FileText, Landmark, FileCheck2, BadgeCheck, Luggage, PlaneLanding, House, Mic];

export default function Services() {
  return (
    <>
      <section className="container-x py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading text="For Profile Assessment & Guidance" className="max-w-2xl text-4xl font-bold sm:text-5xl" />
          <Button href="/contact-us" size="lg">Book a Consultation for complete guidance</Button>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {destinationServices.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
                className="group flex flex-col gap-5 rounded-[22px] bg-white p-5 ring-1 ring-line transition-colors hover:bg-sun"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-paper-2 transition-colors group-hover:bg-white">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-xs font-bold text-muted group-hover:text-ink/60">Step {String(i + 1).padStart(2, "0")}</span>
                </div>
                <span className="font-bold leading-snug">{s}</span>
              </motion.li>
            );
          })}
        </ol>
      </section>
      <section className="bg-ink py-16 text-center text-paper">
        <p className="container-x text-3xl font-bold leading-tight sm:text-5xl">
          Your Study Abroad Journey, <span className="text-sun">Our Expertise</span>, Your Success Story
        </p>
      </section>
    </>
  );
}
