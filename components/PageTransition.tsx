"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { play } from "@/lib/sound";

const COVER_MS = 340; // time until the screen is fully covered (fast, but eased)
const sweep = [0.65, 0, 0.35, 1] as const;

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
      play("whoosh");
      setTimeout(() => pending.current?.id === id && router.push(pending.current.href, { scroll: false }), COVER_MS);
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
    const t = setTimeout(() => setCover((c) => (c === id ? null : c)), 40);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {cover !== null && (
        <motion.div key={cover} aria-hidden className="pointer-events-auto fixed inset-0 z-[100]" exit={{ opacity: 1, transition: { duration: 0.5 } }}>
          {/* leading colour */}
          <motion.div
            className="absolute inset-0 bg-sun"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.3, ease: sweep } }}
            exit={{ clipPath: "inset(100% 0 0 0)", transition: { duration: 0.4, ease: sweep, delay: 0.05 } }}
          />
          {/* the "hand": follows the colour down, then leads the reveal */}
          <motion.div
            className="absolute inset-0 bg-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.3, ease: sweep, delay: 0.04 } }}
            exit={{ clipPath: "inset(100% 0 0 0)", transition: { duration: 0.4, ease: sweep } }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
