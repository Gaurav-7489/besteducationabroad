"use client";

import Image from "next/image";
import { useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Award, BookOpen, Bot, Briefcase, Cog, Cpu, HardHat, HeartPulse, Leaf, Palette, Pencil, Plane, Zap, type LucideIcon } from "lucide-react";
import { contact, destinations } from "@/lib/site";
import { countryColour, type Spotlight, type SpotlightIcon } from "@/lib/spotlight/content";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { EnquiryButton } from "../smartconnect/EnquiryButton";
import Flag, { flagCode } from "../Flag";
import { WhatsappIcon } from "../icons";

const icons: Record<SpotlightIcon, LucideIcon> = {
  cog: Cog, cpu: Cpu, bot: Bot, zap: Zap, leaf: Leaf, hardhat: HardHat,
  briefcase: Briefcase, heart: HeartPulse, plane: Plane, palette: Palette, book: BookOpen, award: Award,
};

const SpotlightEditor = dynamic(() => import("../spotlight/SpotlightEditor"), { ssr: false });

/** The weekly featured country: a sheet in the country's colour that slides up over the hero. BEA edits it with the pencil. */
export default function SpotlightPanel({ content }: { content: Spotlight }) {
  const [live, setLive] = useState(content);
  const [editing, setEditing] = useState(false);
  const { country, label, title, highlight, intro, fields, keyword, poster, posterAlt, background } = live;
  const place = destinations.find((d) => d.country === country);
  const colour = countryColour[country] ?? countryColour.Finland;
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
      className="relative z-10 overflow-hidden rounded-t-[40px] text-white shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.45)]"
      style={{ backgroundColor: colour }}
      aria-labelledby="spotlight-title"
    >
      {/* Behind the text: a photo if BEA chose one, otherwise the country's flag, very faint */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {background ? (
          <>
            <Image src={background} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${colour} 20%, ${colour}d9 55%, ${colour}99)` }} />
          </>
        ) : country === "Finland" ? (
          <div className="absolute inset-0 opacity-[0.07]">
            <div className="absolute inset-y-0 left-[30%] w-[12%] bg-white" />
            <div className="absolute inset-x-0 top-[40%] h-[18%] bg-white" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/flags/${flagCode[country]}.svg`} alt="" className="size-full object-cover opacity-[0.13] mix-blend-luminosity" />
        )}
      </div>

      <button
        type="button"
        onClick={() => setEditing(true)}
        aria-label="Edit this panel (BEA staff)"
        title="Edit this panel (BEA staff)"
        className="absolute right-5 top-5 z-20 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white/70 ring-1 ring-white/20 transition hover:bg-white hover:text-ink sm:right-8 sm:top-8"
      >
        <Pencil className="size-4" />
      </button>
      {editing && <SpotlightEditor current={live} onClose={() => setEditing(false)} onSaved={setLive} />}

      <div className="container-x relative grid min-h-[100svh] items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ x: textX, opacity: textOpacity }} className="will-change-transform lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-xs font-medium uppercase tracking-[0.16em] ring-1 ring-white/20">
            <Flag country={country} round size={22} />
            {label || `Study in ${country}`}
          </span>
          <h2 id="spotlight-title" className="mt-6 text-4xl font-bold leading-[1.04] sm:text-6xl">
            {title}
            {highlight && <span className="mt-2 block text-sun">{highlight}</span>}
          </h2>
          {intro && <p className="mt-5 text-lg text-white/75">{intro}</p>}

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {fields.map(({ icon, label }, i) => {
              const Icon = icons[icon];
              return (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.06 * i, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-3 rounded-2xl bg-white/[0.08] p-3 ring-1 ring-white/15"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white" style={{ color: colour }}>
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-medium leading-snug">{label}</span>
              </motion.li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl(keyword)}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#25D366] pl-2 pr-6 font-medium text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.7)] transition hover:-translate-y-0.5"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-white text-[#25D366]">
                <WhatsappIcon className="size-5" />
              </span>
              DM &ldquo;{keyword}&rdquo; on WhatsApp
            </a>
            <EnquiryButton enquiry={{ kind: "assessment", values: { country } }} variant="sun" size="lg">
              Free profile assessment
            </EnquiryButton>
          </div>
        </motion.div>

        <div className="relative flex justify-center lg:col-span-5">
          <motion.div
            style={{ y: posterY, rotate: posterRotate, scale: posterScale }}
            className="relative aspect-[2/3] w-full max-w-[380px] overflow-hidden will-change-transform rounded-[28px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] ring-4 ring-white/90"
          >
            {poster ? (
              <Image src={poster} alt={posterAlt || `${title} ${highlight}`} fill sizes="380px" className="object-cover" />
            ) : (
              <>
                {place && <Image src={place.image} alt="" fill sizes="380px" className="object-cover" />}
                <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 25%, ${colour} 78%)` }} />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <Flag country={country} size={36} />
                  <p className="mt-4 text-3xl font-bold leading-[1.05]">{country}</p>
                  <p className="mt-3 text-sm text-white/80">Best Education Abroad · {contact.phoneDisplay}</p>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
