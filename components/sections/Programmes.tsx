"use client";

import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { programmes } from "@/lib/site";
import { openEnquiry } from "@/lib/smartconnect/context";
import { Button } from "../ui/Button";
import { Reveal, SplitHeading } from "../ui/Reveal";

// Bento: a big feature tile, mixed sizes, and a wide banner to finish.
const bento = [
  "sm:col-span-2 sm:row-span-2 lg:col-span-3 lg:row-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-4",
  "sm:col-span-2 lg:col-span-6",
];
const corners = Array(6).fill("rounded-[28px]");

export default function Programmes() {
  const [active, setActive] = useState<number | null>(null);
  const lenis = useLenis();
  const p = active !== null ? programmes[active] : null;

  useEffect(() => {
    if (active === null) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [active, lenis]);

  return (
    <section className="mx-3 rounded-[40px] bg-sun py-14 md:py-20 sm:py-24" id="programmes">
      <div className="container-x">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <Reveal className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">Finland & Europe</Reveal>
          <SplitHeading text="Degree programmes" className="mt-3 text-4xl font-bold min-[380px]:text-5xl sm:text-6xl lg:text-7xl" />
        </div>
        <Reveal className="text-lg text-ink/80 md:col-span-4 md:col-start-9">Choose the degree that suits your educational background and career goals.</Reveal>
      </div>

      <div className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-6">
        {programmes.map((prog, i) => (
          <Reveal key={prog.title} delay={(i % 3) * 0.08} className={bento[i]}>
            <motion.button
              layoutId={`prog-${i}`}
              onClick={() => setActive(i)}
              whileTap={{ scale: 0.98 }}
              className={`group relative block h-full w-full overflow-hidden bg-ink text-left ${corners[i]}`}
            >
              <motion.div layoutId={`prog-img-${i}`} className="absolute inset-0">
                {/* photo settles from a slight zoom as the card scrolls in */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.25 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                >
                <Image src={prog.image} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-110" />
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
                <motion.h3 layoutId={`prog-title-${i}`} className={`mt-1 font-display font-bold leading-tight ${i === 0 ? "text-3xl sm:text-5xl" : "text-2xl"}`}>
                  {prog.title}
                </motion.h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sun">
                  Read more <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>
      </div>

      <AnimatePresence>
        {p && active !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
            <motion.button
              aria-label="Close"
              onClick={() => setActive(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/70"
            />
            <motion.div
              layoutId={`prog-${active}`}
              role="dialog"
              aria-modal
              data-lenis-prevent
              className="relative z-10 grid max-h-[90dvh] w-full max-w-4xl overflow-auto rounded-[32px] bg-paper md:grid-cols-2"
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <motion.div layoutId={`prog-img-${active}`} className="relative min-h-56 md:min-h-full">
                <Image src={p.image} alt="" fill sizes="450px" className="object-cover" />
              </motion.div>
              <div className="p-7 sm:p-10">
                <button onClick={() => setActive(null)} aria-label="Close" className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-paper/90 transition hover:rotate-90">
                  <X className="size-5" />
                </button>
                <motion.h3 layoutId={`prog-title-${active}`} className="font-display text-3xl font-bold leading-tight">
                  {p.title}
                </motion.h3>
                <motion.ul initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }} className="mt-6 space-y-2.5">
                  {p.items.map((it) => (
                    <motion.li key={it} variants={{ h: { opacity: 0, x: -10 }, s: { opacity: 1, x: 0 } }} className="flex gap-3 border-b border-line pb-2.5 text-[15px]">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sun-deep" />
                      {it}
                    </motion.li>
                  ))}
                </motion.ul>
                {p.note && <p className="mt-5 text-sm text-muted">{p.note}</p>}
                <div className="mt-8">
                  <Button
                    onClick={() => {
                      setActive(null);
                      openEnquiry({ kind: "assessment", values: { programme: p.title } });
                    }}
                  >
                    Check my eligibility
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
