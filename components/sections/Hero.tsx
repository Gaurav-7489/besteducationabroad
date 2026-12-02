"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Building2, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";
import { SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";

const countries = ["Finland", "Europe", "USA", "Japan", "Canada", "Ireland"];
const ease = [0.16, 1, 0.3, 1] as const;

/** Full-bleed hero: the photo covers the whole viewport, header included. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative -mt-[76px] h-[100svh] min-h-[620px] overflow-hidden bg-ink text-white md:-mt-[116px]">
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <Image src="/images/finland-campus.webp" alt="University campus in Finland" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/5" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />

      <motion.div style={{ y: contentY, opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-14 sm:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="text-xs font-medium uppercase tracking-[0.16em] text-white/75"
        >
          Finland–India Market Development & Student Recruitment
        </motion.p>
        <SplitHeading
          as="h1"
          delay={0.25}
          text="We help universities build their presence, partnerships and student pipeline in India."
          className="mt-4 max-w-4xl text-[2.3rem] font-semibold leading-[1.03] sm:text-6xl lg:text-7xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          For students, BEA provides transparent, personalised guidance for choosing programmes, preparing applications and planning their international education journey.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.85 }} className="mt-8 flex flex-wrap gap-3">
          <Button href="/go-global" variant="sun" size="lg" icon={<Building2 className="size-4" />}>
            For Universities
          </Button>
          <Button href="/for-students" variant="outline-light" size="lg" icon={<GraduationCap className="size-4" />}>
            For Students
          </Button>
        </motion.div>
        <motion.ul
          initial="h"
          animate="s"
          variants={{ s: { transition: { staggerChildren: 0.05, delayChildren: 1 } } }}
          className="mt-8 flex flex-wrap gap-2"
          aria-label="Destinations"
        >
          {countries.map((c) => (
            <motion.li key={c} variants={{ h: { opacity: 0, y: 8 }, s: { opacity: 1, y: 0 } }}>
              <a
                href={`/destination#${c === "Europe" || c === "USA" ? "europe-usa" : c.toLowerCase()}`}
                data-country={c}
                className="inline-flex items-center gap-2 rounded-full bg-white/12 py-1 pl-1 pr-3 text-sm text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/25"
              >
                <Flag country={c} round size={22} />
                {c}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
