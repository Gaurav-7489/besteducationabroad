"use client";

import type { Window } from "@/lib/discovery/types";
import { useReady } from "@/lib/discovery/store";
import { day, windowText } from "./format";

/** "Open until…" depends on today, so it is worked out in the visitor's browser and not when the page was built. */
export default function WindowLine({ w }: { w: Window }) {
  const ready = useReady();
  return (
    <p>
      <span className="font-semibold">{w.name}</span>
      <span className="block">{day(w.from)} to {day(w.to)}{ready && ` (${windowText(w).replace(/^\w/, (c) => c.toLowerCase())})`}</span>
    </p>
  );
}
