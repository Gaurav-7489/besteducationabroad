"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Building2, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow, SplitHeading } from "../ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imgR = useTransform(scrollYProgress, [0, 1], [3, -4]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative -mt-[76px] overflow-hidden pb-28 pt-36 md:pt-40">
      {/* soft background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 size-[640px] rounded-full bg-sun/35 blur-[120px]" />
        <div className="absolute -left-40 top-1/2 size-[420px] rounded-full bg-leaf/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(13_13_15/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(13_13_15/0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <Eyebrow>Finland–India Market Development & Student Recruitment</Eyebrow>
          </motion.div>
          <SplitHeading
            as="h1"
            delay={0.1}
            text="We help universities build their presence, partnerships and student pipeline in India."
            highlight={["presence", "partnerships", "pipeline"]}
            className="mt-6 text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.4rem]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-7 max-w-xl space-y-3 text-[17px] leading-relaxed text-muted"
          >
            <p>
              Best Education Abroad (BEA) works with universities and higher education institutions to develop the Indian market through local representation, institutional partnerships, student recruitment, digital marketing, events and market intelligence.
            </p>
            <p>For students, BEA provides transparent, personalised guidance for choosing programmes, preparing applications and planning their international education journey.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.75 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href="/go-global" size="lg" icon={<Building2 className="size-4" />}>
              For Universities: Build your India market
            </Button>
            <Button href="/for-students" variant="outline" size="lg" icon={<GraduationCap className="size-4" />}>
              For Students: Plan your education
            </Button>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-5 text-sm text-muted">
            Finland · Europe · USA · Japan · Canada · Ireland
          </motion.p>
        </motion.div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, rotate: 3, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.2 }}
            style={{ y: imgY, rotate: imgR }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative mx-auto aspect-[2/3] w-full max-w-[300px] overflow-hidden rounded-[28px] sm:max-w-[400px] shadow-[0_40px_80px_-30px_rgba(13,13,15,0.45)] ring-1 ring-black/5"
          >
            <Image src="/images/finland-engineering-poster.webp" alt="Don't just study engineering — build your future in Finland. Bachelor's & Master's, multiple engineering fields." fill priority sizes="(min-width:1024px) 400px, 90vw" className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 1 }}
            className="absolute -left-2 bottom-16 rounded-2xl bg-ink px-5 py-4 text-paper shadow-xl sm:left-0"
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">We are the</p>
            <p className="font-display text-lg font-semibold">University Partner</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 1.2 }}
            className="absolute -right-1 top-10 flex size-24 items-center justify-center rounded-full bg-sun text-center font-display text-xs font-semibold uppercase leading-tight tracking-wide text-ink shadow-lg sm:right-2"
          >
            <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 18, ease: "linear" }} className="absolute inset-0">
              <svg viewBox="0 0 100 100" className="size-full">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-ink text-[10px] tracking-[0.2em]">
                  <textPath href="#circ">FREE PROFILE ASSESSMENT ·</textPath>
                </text>
              </svg>
            </motion.span>
            🇫🇮
          </motion.div>
        </div>
      </div>
    </section>
  );
}
