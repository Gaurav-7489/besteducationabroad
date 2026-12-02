"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { isMuted, onMuteChange, play, setMuted } from "@/lib/sound";

export default function SoundToggle({ light }: { light?: boolean }) {
  const [muted, setM] = useState(false);
  useEffect(() => {
    setM(isMuted());
    const off = onMuteChange(setM);
    return () => {
      off();
    };
  }, []);
  return (
    <button
      data-sound="off"
      onClick={() => {
        setMuted(!muted);
        if (muted) setTimeout(() => play("select"), 10);
      }}
      aria-label={muted ? "Turn sounds on" : "Turn sounds off"}
      aria-pressed={!muted}
      className={clsx("inline-flex size-10 items-center justify-center rounded-full transition-colors", light ? "text-white hover:bg-white/15" : "text-ink/80 hover:bg-ink/5")}
    >
      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
    </button>
  );
}
