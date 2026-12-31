"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Extras, each in its own file and fetched only once the page itself is finished.
const JourneyPopup = dynamic(() => import("./JourneyPopup"), { ssr: false });
const SoundEffects = dynamic(() => import("./SoundEffects"), { ssr: false });
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });
const Assistant = dynamic(() => import("./Assistant"), { ssr: false });

export default function LazyWidgets() {
  // 0: nothing, 1: small extras, 2: the chat bubble, always last
  const [stage, setStage] = useState(0);
  const [mouse, setMouse] = useState(false);

  useEffect(() => {
    let timer = 0;
    let idle = 0;
    const quiet = (delay: number, then: () => void) => {
      timer = window.setTimeout(() => {
        if (window.requestIdleCallback) idle = window.requestIdleCallback(then, { timeout: 3000 });
        else then();
      }, delay);
    };
    const start = () => {
      setMouse(window.matchMedia("(pointer: fine)").matches);
      quiet(document.documentElement.dataset.intro === "done" ? 300 : 2300, () => {
        setStage(1);
        quiet(1500, () => setStage(2));
      });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
      window.cancelIdleCallback?.(idle);
    };
  }, []);

  return (
    <>
      {stage > 0 && <JourneyPopup />}
      {stage > 0 && <SoundEffects />}
      {stage > 0 && mouse && <Cursor />}
      {stage > 1 && <Assistant />}
    </>
  );
}
