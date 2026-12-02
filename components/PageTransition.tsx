"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const COVER_MS = 560; // time until the screen is fully covered
const sweep = [0.76, 0, 0.24, 1] as const;

/**
 * "Magician's hand" route change: colour sweeps down from the top to cover the
 * page, the page is swapped underneath, then the colour keeps travelling down
 * and the new page appears in its wake, top to bottom. No text, no logo.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [cover, setCover] = useState<number | null>(null);
  const pending = useRef<{ id: number; href: string } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || !a.href) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (pending.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();

      const id = Date.now();
      pending.current = { id, href: url.pathname + url.search + url.hash };
      setCover(id);
      setTimeout(() => pending.current?.id === id && router.push(pending.current.href), COVER_MS);
      // Never leave the screen covered if navigation stalls.
      setTimeout(() => {
        if (pending.current?.id === id) pending.current = null;
        setCover((c) => (c === id ? null : c));
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    const { id } = pending.current;
    pending.current = null;
    const t = setTimeout(() => setCover((c) => (c === id ? null : c)), 120);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {cover !== null && (
        <motion.div key={cover} aria-hidden className="pointer-events-auto fixed inset-0 z-[100]" exit={{ opacity: 1, transition: { duration: 0.8 } }}>
          {/* leading colour */}
          <motion.div
            className="absolute inset-0 bg-sun"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.5, ease: sweep } }}
            exit={{ clipPath: "inset(100% 0 0 0)", transition: { duration: 0.6, ease: sweep, delay: 0.1 } }}
          />
          {/* the "hand": follows the colour down, then leads the reveal */}
          <motion.div
            className="absolute inset-0 bg-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.5, ease: sweep, delay: 0.06 } }}
            exit={{ clipPath: "inset(100% 0 0 0)", transition: { duration: 0.6, ease: sweep } }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
