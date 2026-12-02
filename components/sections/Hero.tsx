"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Building2, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow, SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";
import RouteCard from "../RouteCard";

const countries = ["Finland", "Europe", "USA", "Japan", "Canada", "Ireland"];
const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const posterY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const backY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={ref} className="relative -mt-[76px] overflow-hidden pb-24 pt-32 md:pt-40">
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <Eyebrow>Finland–India Market Development & Student Recruitment</Eyebrow>
          </motion.div>
          <SplitHeading
            as="h1"
            delay={0.1}
            text="We help universities build their presence, partnerships and student pipeline in India."
            className="mt-6 text-[2.5rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.3rem]"
          />
          <motion.svg
            viewBox="0 0 300 20"
            className="-mt-1 ml-1 h-4 w-48 text-sun sm:w-72"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ opacity: 1 }}
            aria-hidden
          >
            <motion.path
              d="M2 14 C 60 2, 120 2, 160 10 S 260 18, 298 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.9, ease: "easeInOut" }}
            />
          </motion.svg>

          <div className="mt-7 grid max-w-2xl gap-5 text-[17px] leading-relaxed text-muted sm:grid-cols-2">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.55 }}>
              Best Education Abroad (BEA) works with universities and higher education institutions to develop the Indian market through local representation, institutional partnerships, student recruitment, digital marketing, events and market intelligence.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.65 }}
              className="border-l-2 border-sun pl-5 sm:mt-10"
            >
              For students, BEA provides transparent, personalised guidance for choosing programmes, preparing applications and planning their international education journey.
            </motion.p>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.75 }} className="mt-9 flex flex-wrap gap-3">
            <Button href="/go-global" size="lg" icon={<Building2 className="size-4" />}>
              For Universities: Build your India market
            </Button>
            <Button href="/for-students" variant="sun" size="lg" icon={<GraduationCap className="size-4" />}>
              For Students: Plan your education
            </Button>
          </motion.div>

          <motion.ul initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.06, delayChildren: 0.9 } } }} className="mt-8 flex flex-wrap gap-2">
            {countries.map((c, i) => (
              <motion.li
                key={c}
                variants={{ h: { opacity: 0, y: 10, scale: 0.9 }, s: { opacity: 1, y: 0, scale: 1 } }}
                whileHover={{ y: -3, rotate: i % 2 ? 2 : -2 }}
                className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-sm ring-1 ring-line"
              >
                <Flag country={c} round size={22} />
                {c}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Collage */}
        <div className="relative mx-auto h-[520px] w-full max-w-[460px] sm:h-[600px] lg:col-span-5 lg:max-w-none">
          <motion.div
            style={{ scale: archScale }}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-x-4 bottom-6 top-10 rounded-t-full bg-sun sm:inset-x-8"
            aria-hidden
          />
          <motion.div
            style={{ y: backY }}
            initial={{ opacity: 0, rotate: 0, x: 30 }}
            animate={{ opacity: 1, rotate: 7, x: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.3 }}
            className="absolute right-0 top-0 aspect-[4/5] w-[44%] overflow-hidden rounded-[22px] border-4 border-paper shadow-xl"
          >
            <Image src="/images/students-group.webp" alt="Students studying together" fill sizes="220px" className="object-cover" />
          </motion.div>
          <motion.div
            style={{ y: posterY }}
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ duration: 1.2, ease, delay: 0.15 }}
            className="absolute left-1/2 top-12 aspect-[2/3] w-[62%] -translate-x-1/2 overflow-hidden rounded-[26px] border-4 border-paper shadow-[0_40px_80px_-30px_rgba(59,36,22,0.55)]"
          >
            <Image src="/images/finland-engineering-poster.webp" alt="Don't just study engineering. Build your future in Finland." fill priority sizes="(min-width:1024px) 300px, 60vw" className="object-cover" />
          </motion.div>
          <motion.div
            style={{ y: frontY }}
            initial={{ opacity: 0, rotate: 0, x: -30 }}
            animate={{ opacity: 1, rotate: -9, x: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.45 }}
            className="absolute bottom-24 left-0 aspect-square w-[34%] overflow-hidden rounded-[20px] border-4 border-paper shadow-xl"
          >
            <Image src="/images/counselling.webp" alt="A counselling session" fill sizes="160px" className="object-cover" />
          </motion.div>

          {/* stamp with BEA's own tagline */}
          <motion.div
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: -12 }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 1.1 }}
            className="absolute left-2 top-4 flex size-28 flex-col items-center justify-center rounded-full border-2 border-dashed border-ink bg-paper text-center font-display text-[11px] font-bold uppercase leading-tight tracking-wider text-ink shadow-lg"
          >
            Study
            <span className="text-sun-deep">Plan</span>
            Grow
            <span className="text-sun-deep">Go Global</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 1 }}
            className="absolute right-0 top-[46%] rotate-3 rounded-2xl bg-ink px-5 py-3.5 text-paper shadow-xl"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-paper/60">We are the</p>
            <p className="font-display text-base font-semibold">University Partner</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 18, delay: 1.3 }}
            className="absolute -bottom-2 right-0 sm:right-4"
          >
            <div className="animate-float">
              <RouteCard />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
