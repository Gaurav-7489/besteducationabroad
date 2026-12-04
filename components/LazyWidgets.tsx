"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Split into their own chunks and mounted only once the page is idle, so they
// never compete with the intro or the hero animation on slower phones.
const Assistant = dynamic(() => import("./Assistant"), { ssr: false });
const JourneyPopup = dynamic(() => import("./JourneyPopup"), { ssr: false });
const SoundEffects = dynamic(() => import("./SoundEffects"), { ssr: false });
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

export default function LazyWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idle = 0;
    // Wait for the intro to finish (if it is playing), then for a quiet moment.
    const intro = document.documentElement.dataset.intro === "done" ? 300 : 2600;
    const t = window.setTimeout(() => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(() => setReady(true), { timeout: 2000 }) as number;
    }, intro);
    return () => {
      clearTimeout(t);
      window.cancelIdleCallback?.(idle);
    };
  }, []);

  if (!ready) return null;
  return (
    <>
      <JourneyPopup />
      <SoundEffects />
      <Cursor />
      <Assistant />
    </>
  );
}
