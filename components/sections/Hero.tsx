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
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative -mt-[76px] overflow-hidden pb-28 pt-36 md:pt-40">
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <Eyebrow>Finland–India Market Development & Student Recruitment</Eyebrow>
          </motion.div>
          <SplitHeading
            as="h1"
            delay={0.1}
            text="We help universities build their presence, partnerships and student pipeline in India."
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
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.2 }}
            style={{ y: imgY }}
            className="relative mx-auto aspect-[2/3] w-full max-w-[300px] overflow-hidden rounded-[28px] sm:max-w-[400px] shadow-[0_40px_80px_-30px_rgba(13,13,15,0.45)] ring-1 ring-black/5"
          >
            <Image src="/images/finland-engineering-poster.webp" alt="Don't just study engineering. Build your future in Finland. Bachelor's & Master's, multiple engineering fields." fill priority sizes="(min-width:1024px) 400px, 90vw" className="object-cover" />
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
        </div>
      </div>
    </section>
  );
}
