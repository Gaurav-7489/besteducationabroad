"use client";

import type Lenis from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Keeps scroll position sane across route changes:
 *  - new page: start at the top (or at #hash if the link had one)
 *  - back / forward: return to where you were on that page
 */
function RouteScroll() {
  const lenis = useLenis();
  const pathname = usePathname();
  const positions = useRef<Record<string, number>>({});
  const fromHistory = useRef(false);
  const current = useRef(pathname);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Remember the latest position of the page we're on.
  useEffect(() => {
    if (!lenis) return;
    const save = () => {
      // While a page is closing the browser may nudge the scroll: that is not where the visitor was.
      if (location.pathname === current.current) positions.current[current.current] = lenis.scroll;
    };
    lenis.on("scroll", save);
    return () => lenis.off("scroll", save);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    current.current = pathname;
    lenis.start(); // a popup left open on the previous page must never keep the new page locked
    if (fromHistory.current) {
      fromHistory.current = false;
      const y = positions.current[pathname] ?? 0;
      // The restored page may still be growing (images, lazy sections), so keep
      // re-applying the saved position until it sticks or ~2s have passed.
      let raf = 0;
      const start = performance.now();
      const restore = () => {
        lenis.resize();
        lenis.scrollTo(y, { immediate: true, force: true });
        if (Math.abs(lenis.scroll - y) > 2 && performance.now() - start < 2000) raf = requestAnimationFrame(restore);
      };
      restore(); // at once, so the page change already shows the right place
      return () => cancelAnimationFrame(raf);
    }
    lenis.scrollTo(0, { immediate: true, force: true });
    const hash = window.location.hash;
    if (!hash) return;
    const t = setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) lenis.scrollTo(el, { offset: -GAP, duration: 1.2, force: true, onComplete: settle });
    }, 350);
    return () => clearTimeout(t);
  }, [pathname, lenis]);

  return null;
}

const GAP = 96; // room for the header above whatever we jump to

/** The page can move while we glide to a #section, so check on arrival and finish the last stretch if needed. */
const settle = (lenis: Lenis) => {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const off = el ? el.getBoundingClientRect().top - GAP : 0;
  if (Math.abs(off) > 3) lenis.scrollTo(window.scrollY + off, { duration: 0.5 });
};

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.12, wheelMultiplier: 1, anchors: { offset: -GAP, onComplete: settle }, allowNestedScroll: true }}>
      <RouteScroll />
      {children}
    </ReactLenis>
  );
}
