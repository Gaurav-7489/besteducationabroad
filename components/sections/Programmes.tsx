"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { programmes } from "@/lib/site";
import { openEnquiry } from "@/lib/smartconnect/context";
import { useScrollLock } from "@/lib/scrollLock";
import { Button } from "../ui/Button";
import { useDialog } from "../ui/useDialog";
import { Reveal, SplitHeading } from "../ui/Reveal";

type Programme = (typeof programmes)[number];

// Bento: a big feature tile, mixed sizes, and a wide banner to finish.
const bento = [
  "sm:col-span-2 sm:row-span-2 lg:col-span-3 lg:row-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-4",
  "sm:col-span-2 lg:col-span-6",
];

function ProgrammeDialog({ p, onClose }: { p: Programme; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useScrollLock(true);
  useDialog(panel, true, onClose);
  return createPortal(
    <div className="fade-in fixed inset-0 z-50 flex items-center justify-center p-3">
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-ink/70" />
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal aria-labelledby="programme-title" className="sheet-in relative grid max-h-[90dvh] w-full max-w-4xl overflow-auto overscroll-contain rounded-[32px] bg-paper outline-none md:grid-cols-2">
        <div className="relative min-h-56 md:min-h-full">
          <Image src={p.image} alt="" fill sizes="450px" className="object-cover" />
        </div>
        <div className="p-7 sm:p-10">
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-paper/90 transition hover:rotate-90">
            <X className="size-5" />
          </button>
          <h3 id="programme-title" className="font-display text-3xl font-bold leading-tight">{p.title}</h3>
          <ul className="mt-6 space-y-2.5">
            {p.items.map((it) => (
              <li key={it} className="flex gap-3 border-b border-line pb-2.5 text-[15px]">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sun-deep" />
                {it}
              </li>
            ))}
          </ul>
          {p.note && <p className="mt-5 text-sm text-muted">{p.note}</p>}
          <div className="mt-8">
            <Button
              onClick={() => {
                onClose();
                openEnquiry({ kind: "assessment", values: { programme: p.title } });
              }}
            >
              Check my eligibility
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function Programmes() {
  const [active, setActive] = useState<Programme | null>(null);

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
            <Reveal key={prog.title} className={bento[i]}>
              <button type="button" onClick={() => setActive(prog)} className="group relative block h-full w-full overflow-hidden rounded-[28px] bg-ink text-left">
                <Image src={prog.image} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6 text-paper">
                  <span className={`mt-1 block font-display font-bold leading-tight tracking-tight ${i === 0 ? "text-3xl sm:text-5xl" : "text-2xl"}`}>{prog.title}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sun">
                    Read more <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {active && <ProgrammeDialog p={active} onClose={() => setActive(null)} />}
    </section>
  );
}
