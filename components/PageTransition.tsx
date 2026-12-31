"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { play } from "@/lib/sound";
import { findOut, forUniversities, nav } from "@/lib/nav";

const COVER_MS = 340; // time until the screen is fully covered (fast, but eased)
const UNCOVER_MS = 520;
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
  const [cover, setCover] = useState<{ id: number; title: string; leaving?: boolean } | null>(null);
  const pending = useRef<{ id: number; href: string } | null>(null);
  const startedAt = useRef(0);
  const arrived = useRef<(() => void) | null>(null);

  const uncover = useCallback((id: number) => {
    setCover((c) => (c?.id === id ? { ...c, leaving: true } : c));
    setTimeout(() => setCover((c) => (c?.id === id ? null : c)), UNCOVER_MS);
  }, []);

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
        if (pending.current?.id !== id) return;
        pending.current = null;
        uncover(id);
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, uncover]);

  useEffect(() => {
    // The new page is in place. A task later its scroll position is set too, and the browser can take its picture.
    if (arrived.current) setTimeout(arrived.current, 0);
    if (!pending.current) return;
    const { id } = pending.current;
    pending.current = null;
    const wait = Math.max(40, MIN_SHOW_MS - (performance.now() - startedAt.current));
    const t = setTimeout(() => uncover(id), wait);
    return () => clearTimeout(t);
  }, [pathname, uncover]);

  if (!cover) return null;
  return (
    <div key={cover.id} role="status" aria-live="polite" className={`page-cover ${cover.leaving ? "is-leaving" : ""}`}>
      <div className="page-cover__panel bg-sun" />
      <div className="page-cover__panel flex flex-col items-center justify-center bg-ink px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/55">Loading</span>
        <span className="mt-3 block max-w-4xl font-display text-4xl font-bold leading-tight text-sun sm:text-6xl">{cover.title}</span>
        <span className="mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-white/15">
          <span className="page-cover__bar block h-full origin-left bg-sun" />
        </span>
      </div>
    </div>
  );
}
