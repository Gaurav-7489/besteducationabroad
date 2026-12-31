"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";

const edge = "max(1.25rem, calc((100vw - 1240px) / 2 + 2rem))";

/** A row that scrolls sideways, edge to edge. `head` sits above it, beside the arrows (phones just swipe). */
export function Rail({ head, label, children }: { head: React.ReactNode; label: string; children: React.ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <>
      <div className="container-x mb-7 flex items-end justify-between gap-6 md:mb-9">
        <div className="min-w-0 flex-1">{head}</div>
        <div className="hidden shrink-0 gap-2 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => scroll(d)} aria-label={`${label}: ${d < 0 ? "previous" : "next"}`} className="inline-flex size-12 items-center justify-center rounded-full ring-1 ring-current/20 transition-colors hover:bg-sun hover:text-ink">
              {d < 0 ? <ArrowLeft className="size-5" /> : <ArrowRight className="size-5" />}
            </button>
          ))}
        </div>
      </div>
      <ul ref={rail} aria-label={label} style={{ paddingInline: edge, scrollPaddingInline: edge }} className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden">
        {children}
      </ul>
    </>
  );
}
