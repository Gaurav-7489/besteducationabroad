"use client";

import { useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { useEffect, useRef, useState } from "react";

/**
 * Muted, looping video band. It only loads when it scrolls near the screen,
 * shows its poster until then, and stays on the poster for visitors who ask
 * for reduced motion. As it scrolls into view it grows to full size (transform
 * only, so it stays smooth on phones). On phones it runs almost edge to edge;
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
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [-30, 0]); // video drifts inside the frame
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
      <motion.div
        ref={frame}
        style={{ scale }}
        className={`relative overflow-hidden rounded-[24px] bg-ink ring-1 ring-line sm:aspect-[21/9] sm:rounded-[32px] ${tall ? "aspect-[4/3]" : "aspect-[16/9]"}`}
      >
        <motion.video
          style={{ y, scale: 1.08 }}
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
      </motion.div>
    </div>
  );
}
