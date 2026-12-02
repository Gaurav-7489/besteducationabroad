"use client";

import { useEffect } from "react";
import { play } from "@/lib/sound";

/** Site-wide click + hover tones for anything interactive. */
export default function SoundEffects() {
  useEffect(() => {
    const interactive = "a, button, [role='option'], summary, label:has(input)";
    const down = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest(interactive);
      if (el && !el.closest("[data-sound='off']")) play("click");
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement).closest("a, button");
      const from = (e.relatedTarget as HTMLElement | null)?.closest?.("a, button");
      if (el && el !== from && !el.closest("[data-sound='off']")) play("hover");
    };
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("pointerover", over, true);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("pointerover", over, true);
    };
  }, []);
  return null;
}
