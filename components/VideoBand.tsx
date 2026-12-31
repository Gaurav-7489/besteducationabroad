"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted, looping video band. It only loads when it scrolls near the screen,
 * shows its poster until then, and stays on the poster for visitors who ask
 * for reduced motion. On phones it runs almost edge to edge;
 * `tall` gives it a 4:3 frame there instead of a thin 16:9 strip.
 */
export default function VideoBand({
  src,
  poster,
  label,
  className = "",
  tall,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  tall?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Runs after the source is attached, so play() always has a source to use.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (near && !still) void el.play().catch(() => {});
    else el.pause();
  }, [near, still]);

  return (
    <div className={`mx-auto w-full max-w-[1240px] px-2 sm:px-5 md:px-8 ${className}`}>
      <div
        className={`relative overflow-hidden rounded-[24px] bg-ink ring-1 ring-line sm:aspect-[21/9] sm:rounded-[32px] ${tall ? "aspect-[4/3]" : "aspect-[16/9]"}`}
      >
        <video
          ref={ref}
          aria-label={label}
          src={near && !still ? src : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </div>
  );
}
