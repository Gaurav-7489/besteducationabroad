"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Scrolling is the browser's own. This only decides where a page starts:
 *  - new page: at the top (or at #hash if the link had one)
 *  - back / forward: where you were on that page
 * It also gives [data-reveal] elements a small upward settle as they come on screen.
 * They are never hidden while they wait, so a fast scroll can't catch an empty page.
 */
export default function RouteScroll() {
  const pathname = usePathname();
  const positions = useRef<Record<string, number>>({});
  const fromHistory = useRef(false);
  const current = useRef(pathname);

  useEffect(() => {
    history.scrollRestoration = "manual";
    const onPop = () => {
      fromHistory.current = true;
    };
    const save = () => {
      positions.current[current.current] = window.scrollY;
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", save);
    };
  }, []);

  useEffect(() => {
    current.current = pathname;
    // Braces matter: newer browsers return a promise from scrollTo, which must not become the effect's return value.
    const go = (top: number) => {
      window.scrollTo({ top, behavior: "instant" });
    };
    if (fromHistory.current) {
      fromHistory.current = false;
      const y = positions.current[pathname] ?? 0;
      // The restored page may still be growing, so keep going back to the saved place until it sticks or ~2s have passed.
      let raf = 0;
      const start = performance.now();
      const restore = () => {
        go(y);
        if (Math.abs(window.scrollY - y) > 2 && performance.now() - start < 2000) raf = requestAnimationFrame(restore);
      };
      restore();
      return () => cancelAnimationFrame(raf);
    }
    const hash = decodeURIComponent(location.hash.slice(1));
    const el = hash ? document.getElementById(hash) : null;
    if (el) el.scrollIntoView({ behavior: "instant" });
    else go(0);
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        // Only what is just arriving at the bottom edge moves; anything already in view stays put.
        if (e.boundingClientRect.top > innerHeight * 0.75) e.target.classList.add("reveal-in");
      }
    });
    document.querySelectorAll("main [data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
