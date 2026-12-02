"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted, looping video band. It only loads when it scrolls near the screen,
 * shows its poster until then, and stays on the poster for visitors who ask
 * for reduced motion.
 */
export default function VideoBand({
  src,
  poster,
  label,
  className = "",
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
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
    <div className={`container-x ${className}`}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-[32px] bg-ink ring-1 ring-line sm:aspect-[21/9]">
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
