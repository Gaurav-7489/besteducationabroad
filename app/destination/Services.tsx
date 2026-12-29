"use client";

import { motion } from "motion/react";
import { BadgeCheck, Compass, FileCheck2, FileText, Globe2, House, Landmark, Languages, Luggage, Mic, PlaneLanding, School } from "lucide-react";
import { destinationServices } from "@/lib/site";
import { EnquiryButton, EnquiryOverlay } from "@/components/smartconnect/EnquiryButton";
import type { EnquiryRequest } from "@/lib/smartconnect/types";
import { SplitHeading } from "@/components/ui/Reveal";

const icons = [Languages, Compass, Globe2, School, FileText, Landmark, FileCheck2, BadgeCheck, Luggage, PlaneLanding, House, Mic];

// Photos from the live site (public/images/services). null = image unavailable on the live site, use the icon.
const photos: (string | null)[] = [
  "finnish-online-training",
  null, // study-option-support: broken on the live site
  "destination-country-support",
  "university-options-support",
  "university-application-processing",
  "fee-payments-banking",
  "visa-application-processing",
  "visa-approval",
  "pre-travel-support",
  "post-landing-support",
  "accommodation-assistance",
  null, // english-ielts-online: broken on the live site
].map((n) => (n ? `/images/services/${n}.webp` : null));

/** Visa steps open the visa enquiry; everything else is a general enquiry with that service selected. */
const requestFor = (service: string): EnquiryRequest =>
  service.startsWith("Visa")
    ? { kind: "visa", values: { visaNeeds: ["Visa application processing"] }, source: "services" }
    : { kind: "student", values: { assistance: [service] }, source: "services" };

export default function Services() {
  return (
    <>
      <section className="container-x py-16 md:py-24">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SplitHeading text="For Profile Assessment & Guidance" className="max-w-2xl text-4xl font-bold sm:text-5xl" />
          <EnquiryButton enquiry={{ kind: "consultation", source: "services" }} size="lg" className="lg:shrink-0 lg:whitespace-nowrap">Book a Consultation for complete guidance</EnquiryButton>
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
                className="group relative flex flex-col gap-6 rounded-[28px] bg-white p-6 ring-1 ring-line transition-colors hover:bg-sun"
              >
                <div className="flex items-center justify-between">
                  {photos[i] ? (
                    <span className="relative inline-flex size-20 items-center justify-center overflow-hidden rounded-full bg-paper-2 ring-4 ring-paper transition-transform duration-500 group-hover:scale-105">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photos[i] as string} alt="" className="size-full object-cover" loading="lazy" />
                    </span>
                  ) : (
                    <span className="inline-flex size-20 items-center justify-center rounded-full bg-paper-2 transition-colors group-hover:bg-white">
                      <Icon className="size-8" />
                    </span>
                  )}
                  <span className="whitespace-nowrap text-xs font-bold text-muted group-hover:text-ink/60">Step {String(i + 1).padStart(2, "0")}</span>
                </div>
                <span className="text-lg font-bold leading-snug [overflow-wrap:anywhere] hyphens-auto">{s}</span>
                <EnquiryOverlay enquiry={requestFor(s)} label={`Ask about ${s}`} />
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
