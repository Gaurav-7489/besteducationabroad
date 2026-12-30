"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Heart, Map, Scale, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { useDiscovery } from "@/lib/discovery/store";
import { onOpenPanel, openPanel, type Panel } from "./panels";

const Panels = dynamic(() => import("./Panels"), { ssr: false });
const Count = ({ n }: { n: number }) => (n ? <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1.5 text-xs font-bold tabular-nums text-ink">{n}</span> : null);
const item = "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:bg-white/15";

/** Always-at-hand access to what the student has saved. One button on phones, four on larger screens. */
export default function FindOutKit() {
  const { shortlist, compare } = useDiscovery();
  const [panel, setPanel] = useState<Panel>();
  const [used, setUsed] = useState(false);
  useEffect(() => onOpenPanel((p) => {
    setUsed(true);
    setPanel(p);
  }), []);
  return (
    <>
      <nav aria-label="My plan" data-floating data-noprint className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink p-1 text-paper shadow-[0_14px_34px_-12px_rgba(13,13,15,0.6)] md:bottom-5 md:p-1.5">
        <button type="button" onClick={() => openPanel({ open: "plan" })} className={`${item} md:hidden`}>
          <Heart className="size-4" /> My plan <Count n={shortlist.length} />
        </button>
        <div className="hidden items-center md:flex">
          <button type="button" onClick={() => openPanel({ open: "preferences" })} className={item}><SlidersHorizontal className="size-4" /> My preferences</button>
          <button type="button" onClick={() => openPanel({ open: "plan" })} className={item}><Heart className="size-4" /> My shortlist <Count n={shortlist.length} /></button>
          <Link href="/find-out/compare" data-label="Compare universities" className={item}><Scale className="size-4" /> Compare <Count n={compare.length} /></Link>
          <Link href="/find-out/roadmap" data-label="My roadmap" className={item}><Map className="size-4" /> My roadmap</Link>
        </div>
      </nav>
      {used && <Panels panel={panel} onClose={() => setPanel(undefined)} />}
    </>
  );
}
