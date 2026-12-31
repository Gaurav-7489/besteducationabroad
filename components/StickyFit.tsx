"use client";

import { useEffect, useRef } from "react";

/**
 * position: sticky that also works when the content is taller than the screen:
 * it sticks once its bottom edge reaches the bottom of the screen (top = screen
 * height − own height, never more than 0), so nothing inside is ever hidden
 * under the section that slides over it.
 */
export default function StickyFit({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div ref={ref} className={`sticky top-0 ${className}`}>
      {children}
    </div>
  );
}
