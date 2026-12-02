"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Check } from "lucide-react";
import clsx from "clsx";
import { studentServices, universityServices, videos } from "@/lib/site";
import { Button } from "../ui/Button";
import { Reveal, SplitHeading } from "../ui/Reveal";
import YouTube from "../YouTube";

function Spotlight({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const bg = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, ${dark ? "rgba(242,207,91,0.14)" : "rgba(95,180,106,0.16)"}, transparent 70%)`;
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        mx.set(-400);
        my.set(-400);
      }}
      className={clsx("group relative overflow-hidden rounded-[32px]", className)}
    >
      <motion.div aria-hidden style={{ background: bg }} className="pointer-events-none absolute inset-0 z-0" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default function AudienceSplit() {
  return (
    <section className="container-x py-24" id="services">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SplitHeading text="Two audiences. One trusted bridge between India and the world." className="max-w-2xl text-4xl font-semibold leading-[1.05] sm:text-5xl" highlight={["trusted"]} />
        <Reveal className="max-w-sm text-muted">Whether you are an institution entering India or a student planning to study abroad, BEA gives you a local team you can rely on.</Reveal>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Spotlight dark className="grain h-full bg-ink p-7 text-paper sm:p-10">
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
          </Spotlight>
        </Reveal>

        <Reveal delay={0.1}>
          <Spotlight className="h-full bg-paper-2 p-7 ring-1 ring-line sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-leaf">For students & parents</p>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Plan your Finland education</h3>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {studentServices.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                    <Check className="size-3.5" />
                  </span>
                  {s.title}
                </motion.li>
              ))}
            </ul>
            <div className="mt-9">
              <Button href="/contact-us">Get your eligibility assessment</Button>
            </div>
            <div className="mt-10">
              <YouTube id={videos.students} title="BEA for students" />
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
