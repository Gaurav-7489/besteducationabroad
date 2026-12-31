"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { play } from "@/lib/sound";
import { findOut, forUniversities, nav } from "@/lib/nav";

const COVER_MS = 340; // time until the screen is fully covered (fast, but eased)
const sweep = [0.65, 0, 0.35, 1] as const;
const MIN_SHOW_MS = 750; // keep the label on screen long enough to read

/** The menu pages. Only these get the full-screen change. */
const menu = [...nav, findOut, forUniversities];

const MORPH_CAP_MS = 700; // give up waiting for a slow page rather than hold the screen still
const PHOTO = "page-photo";

const name = (el: HTMLElement | null | undefined, value: string) => {
  if (el) el.style.viewTransitionName = value;
};

/**
 * Two kinds of page change:
 *  - menu pages: colour sweeps down from the top to cover the page, the page is
 *    swapped underneath, then the colour travels on and uncovers the new one.
 *  - every other page: the old page sinks back and the new one rises over it.
 *    If the link has a photo marked `data-photo` and the new page has one too,
 *    the photo itself travels to its new place. Drawn by the browser (View
 *    Transitions), so it stays smooth; browsers without it get a plain fade.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [cover, setCover] = useState<{ id: number; title: string } | null>(null);
  const pending = useRef<{ id: number; href: string } | null>(null);
  const startedAt = useRef(0);
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || !a.href) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (pending.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const href = url.pathname + url.search + url.hash;
      const item = menu.find((n) => n.href === url.pathname);

      if (!item) {
        if (!document.startViewTransition || arrived.current) return; // the link works as usual
        e.preventDefault();
        const root = document.documentElement;
        const photo = a.querySelector<HTMLElement>("[data-photo]");
        name(photo, PHOTO);
        root.dataset.morph = "";
        let next: HTMLElement | null = null;
        const change = document.startViewTransition(async () => {
          const ok = await new Promise<boolean>((done) => {
            arrived.current = () => done(true);
            setTimeout(() => done(false), MORPH_CAP_MS);
            router.push(href, { scroll: false });
          });
          name(photo, "");
          if (!ok) return change.skipTransition();
          next = document.querySelector<HTMLElement>("main [data-photo-main]");
          // The picture from the link is already loaded, so the new page shows it until the larger one arrives.
          const small = photo?.querySelector("img")?.currentSrc;
          if (next && small) next.style.background = `center / cover url("${small}")`;
          name(next, PHOTO);
        });
        change.ready.catch(() => {});
        change.updateCallbackDone.catch(() => {});
        change.finished.catch(() => {}).finally(() => {
          name(next, "");
          delete root.dataset.morph;
          arrived.current = null;
        });
        return;
      }

      e.preventDefault();
      const id = Date.now();
      pending.current = { id, href };
      startedAt.current = performance.now();
      setCover({ id, title: item.label });
      play("whoosh");
      setTimeout(() => pending.current?.id === id && router.push(pending.current.href, { scroll: false }), COVER_MS);
      // Never leave the screen covered if navigation stalls.
      setTimeout(() => {
        if (pending.current?.id === id) pending.current = null;
        setCover((c) => (c?.id === id ? null : c));
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    // The new page is in place. A task later its scroll position is set too, and the browser can take its picture.
    if (arrived.current) setTimeout(arrived.current, 0);
    if (!pending.current) return;
    const { id } = pending.current;
    pending.current = null;
    const wait = Math.max(40, MIN_SHOW_MS - (performance.now() - startedAt.current));
    const t = setTimeout(() => setCover((c) => (c?.id === id ? null : c)), wait);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {cover && (
        <motion.div key={cover.id} role="status" aria-live="polite" className="pointer-events-auto fixed inset-0 z-[100]" exit={{ opacity: 1, transition: { duration: 0.5 } }}>
          {/* leading colour */}
          {/* Solid panels wipe with scaleY (GPU-composited) rather than clip-path, which repaints the full screen every frame. */}
          <motion.div
            className="absolute inset-0 bg-sun will-change-transform"
            initial={{ scaleY: 0, originY: 0 }}
            animate={{ scaleY: 1, originY: 0, transition: { duration: 0.3, ease: sweep } }}
            exit={{ scaleY: 0, originY: 1, transition: { scaleY: { duration: 0.4, ease: sweep, delay: 0.05 }, originY: { duration: 0 } } }}
          />
          {/* the "hand": follows the colour down, then leads the reveal */}
          <motion.div
            className="absolute inset-0 bg-ink will-change-transform"
            initial={{ scaleY: 0, originY: 0 }}
            animate={{ scaleY: 1, originY: 0, transition: { duration: 0.3, ease: sweep, delay: 0.04 } }}
            exit={{ scaleY: 0, originY: 1, transition: { scaleY: { duration: 0.4, ease: sweep }, originY: { duration: 0 } } }}
          />
          {/* what is loading: swept in and out by the same wipe */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.3, ease: sweep, delay: 0.04 } }}
            exit={{ clipPath: "inset(100% 0 0 0)", transition: { duration: 0.4, ease: sweep } }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.18, duration: 0.3 } }}
              className="text-xs font-medium uppercase tracking-[0.2em] text-white/55"
            >
              Loading
            </motion.span>
            <span className="mt-3 overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%", transition: { delay: 0.2, duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                className="block max-w-4xl font-display text-4xl font-bold leading-tight text-sun sm:text-6xl"
              >
                {cover.title}
              </motion.span>
            </span>
            <span className="mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-white/15">
              <motion.span
                className="block h-full origin-left bg-sun"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1, transition: { duration: MIN_SHOW_MS / 1000, ease: "easeInOut" } }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
