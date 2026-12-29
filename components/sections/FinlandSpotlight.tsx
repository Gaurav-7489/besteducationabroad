"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Bot, Cog, Cpu, HardHat, Leaf, Zap } from "lucide-react";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { EnquiryButton } from "../smartconnect/EnquiryButton";
import Flag from "../Flag";
import { WhatsappIcon } from "../icons";

// From the BEA "Build your future in Finland" poster.
const fields = [
  { Icon: Cog, label: "Mechanical Engineering" },
  { Icon: Cpu, label: "Software, AI & Data" },
  { Icon: Bot, label: "Automation & Robotics" },
  { Icon: Zap, label: "Electrical & Electronics" },
  { Icon: Leaf, label: "Sustainable & Environmental" },
  { Icon: HardHat, label: "Civil Engineering" },
];

const dmFinland = whatsappUrl("FINLAND");

/** Finland engineering spotlight: a Finnish-blue sheet that slides up over the hero. */
export default function FinlandSpotlight() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const posterY = useTransform(scrollYProgress, [0, 1], [220, 0]);
  const posterRotate = useTransform(scrollYProgress, [0, 1], [16, -3]);
  const posterScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const textX = useTransform(scrollYProgress, [0.2, 1], [-60, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.25, 0.8], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative z-10 overflow-hidden rounded-t-[40px] bg-[#003580] text-white shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.45)]"
      aria-labelledby="finland-spotlight"
    >
      {/* Finnish cross, faint, behind everything */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute inset-y-0 left-[30%] w-[12%] bg-white" />
        <div className="absolute inset-x-0 top-[40%] h-[18%] bg-white" />
      </div>

      <div className="container-x relative grid min-h-[100svh] items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ x: textX, opacity: textOpacity }} className="will-change-transform lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-xs font-medium uppercase tracking-[0.16em] ring-1 ring-white/20">
            <Flag country="Finland" round size={22} />
            Featured · Study in Finland
          </span>
          <h2 id="finland-spotlight" className="mt-6 text-4xl font-bold leading-[1.04] sm:text-6xl">
            Don&apos;t just study engineering.
            <span className="mt-2 block text-sun">Build your future in Finland.</span>
          </h2>
          <p className="mt-5 text-lg text-white/75">Bachelor&apos;s & Master&apos;s · Multiple engineering fields</p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {fields.map(({ Icon, label }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.06 * i, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-3 rounded-2xl bg-white/[0.08] p-3 ring-1 ring-white/15"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#003580]">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-medium leading-snug">{label}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={dmFinland}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#25D366] pl-2 pr-6 font-medium text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.7)] transition hover:-translate-y-0.5"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-white text-[#25D366]">
                <WhatsappIcon className="size-5" />
              </span>
              DM &ldquo;FINLAND&rdquo; on WhatsApp
            </a>
            <EnquiryButton enquiry={{ kind: "assessment", values: { country: "Finland", programme: "Engineering" }, source: "Finland engineering" }} variant="sun" size="lg">
              Free profile assessment
            </EnquiryButton>
          </div>
        </motion.div>

        <div className="relative flex justify-center lg:col-span-5">
          <motion.div
            style={{ y: posterY, rotate: posterRotate, scale: posterScale }}
            className="relative aspect-[2/3] w-full max-w-[380px] overflow-hidden will-change-transform rounded-[28px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] ring-4 ring-white/90"
          >
            <Image
              src="/images/finland-engineering-poster.webp"
              alt="Don't just study engineering. Build your future in Finland. Bachelor's & Master's, multiple engineering fields. DM FINLAND for a free profile assessment."
              fill
              sizes="380px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
