"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Building2, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow, SplitHeading } from "../ui/Reveal";
import Flag from "../Flag";

const countries = ["Finland", "Europe", "USA", "Japan", "Canada", "Ireland"];
const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      className="relative -mt-[76px] flex min-h-[100svh] flex-col md:min-h-[calc(100svh-40px)]"
    >
      <div className="container-x grid flex-1 gap-8 pb-6 pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-8">
        <motion.div style={{ y: textY }} className="flex flex-col justify-center lg:col-span-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <Eyebrow>Finland–India Market Development & Student Recruitment</Eyebrow>
          </motion.div>
          <SplitHeading
            as="h1"
            delay={0.1}
            text="We help universities build their presence, partnerships and student pipeline in India."
            className="mt-5 text-[2.4rem] font-semibold leading-[1.03] sm:text-6xl lg:text-[3.4rem] xl:text-[3.9rem]"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted"
          >
            Local representation, institutional partnerships, student recruitment, digital marketing, events and market intelligence for universities. Transparent, personalised guidance for students.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.7 }} className="mt-8 flex flex-wrap gap-3">
            <Button href="/go-global" size="lg" icon={<Building2 className="size-4" />}>
              For Universities
            </Button>
            <Button href="/for-students" variant="outline" size="lg" icon={<GraduationCap className="size-4" />}>
              For Students
            </Button>
          </motion.div>
          <motion.ul
            initial="h"
            animate="s"
            variants={{ s: { transition: { staggerChildren: 0.05, delayChildren: 0.9 } } }}
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Destinations"
          >
            {countries.map((c) => (
              <motion.li
                key={c}
                variants={{ h: { opacity: 0, y: 8 }, s: { opacity: 1, y: 0 } }}
                className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-sm ring-1 ring-line"
              >
                <Flag country={c} round size={22} />
                {c}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ clipPath: "inset(12% 0% 0% 0% round 32px)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.15 }}
          className="relative min-h-[42svh] overflow-hidden rounded-[32px] bg-ink lg:col-span-6 lg:min-h-0"
        >
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image src="/images/finland-campus.webp" alt="University campus in Finland" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 pt-20 text-paper">
            <p className="flex items-center gap-2 text-sm">
              <Flag country="Finland" round size={20} /> Study in Finland: Bachelor&apos;s, Master&apos;s and diplomas
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
