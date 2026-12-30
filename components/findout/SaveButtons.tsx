"use client";

import { Check, Heart, Scale } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { MAX_COMPARE, toggleCompare, toggleShortlist, useDiscovery } from "@/lib/discovery/store";

const base = "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors";

/** Shortlist and compare, used wherever a university appears. */
export default function SaveButtons({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { shortlist, compare } = useDiscovery();
  const [full, setFull] = useState(false);
  const saved = shortlist.includes(slug);
  const comparing = compare.includes(slug);
  return (
    <div className={clsx("flex flex-wrap items-center gap-2", className)}>
      <button type="button" aria-pressed={saved} aria-label={`Shortlist ${name}`} onClick={() => toggleShortlist(slug)} className={clsx(base, saved ? "bg-sun ring-sun" : "bg-white ring-ink/15 hover:ring-ink/50")}>
        <Heart className={clsx("size-4", saved && "fill-current")} /> {saved ? "Saved" : "Shortlist"}
      </button>
      <button
        type="button"
        aria-pressed={comparing}
        aria-label={`Compare ${name}`}
        onClick={() => {
          setFull(!toggleCompare(slug));
        }}
        className={clsx(base, comparing ? "bg-ink text-paper ring-ink" : "bg-white ring-ink/15 hover:ring-ink/50")}
      >
        {comparing ? <Check className="size-4" /> : <Scale className="size-4" />} {comparing ? "Comparing" : "Compare"}
      </button>
      {full && !comparing && <span role="status" className="text-sm font-medium text-[#c2410c]">You can compare {MAX_COMPARE}. Remove one first.</span>}
    </div>
  );
}
