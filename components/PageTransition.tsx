"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { play } from "@/lib/sound";
import { findOut, forUniversities, nav } from "@/lib/nav";

/** The menu pages: opening one also plays a soft sound. */
const menu = [...nav, findOut, forUniversities].map((n) => n.href);

const CAP_MS = 1200; // give up waiting for a slow page rather than hold the screen still
const PHOTO = "page-photo";

const name = (el: HTMLElement | null | undefined, value: string) => {
  if (el) el.style.viewTransitionName = value;
};

/**
 * One soft change for every way of moving between pages: links, the search box,
 * and the browser's back and forward buttons. The old page stays on screen until
 * the new one is ready, then the new one fades in over it, so there is never an
 * empty screen in between. If the link has a photo marked `data-photo` and the
 * new page has a `data-photo-main`, the photo itself travels to its new place.
 *
 * Drawn by the browser (View Transitions; styles in globals.css). Browsers
 * without it, and visitors who prefer less motion, get the plain page change.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);
  const shownPath = useRef(pathname);

  useEffect(() => {
    const can = () => !!document.startViewTransition && !arrived.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const change = (go: () => void, photo?: HTMLElement | null) => {
      const root = document.documentElement;
      name(photo, PHOTO);
      root.dataset.morph = "";
      let next: HTMLElement | null = null;
      const view = document.startViewTransition(async () => {
        const ok = await new Promise<boolean>((done) => {
          arrived.current = () => done(true);
          setTimeout(() => done(false), CAP_MS);
          go();
        });
        name(photo, "");
        if (!ok) return view.skipTransition();
        if (!photo) return;
        next = document.querySelector<HTMLElement>("main [data-photo-main]");
        // The picture from the link is already loaded, so the new page shows it until the larger one arrives.
        const small = photo.querySelector("img")?.currentSrc;
        if (next && small) next.style.background = `center / cover url("${small}")`;
        name(next, PHOTO);
      });
      view.ready.catch(() => {});
      view.updateCallbackDone.catch(() => {});
      view.finished.catch(() => {}).finally(() => {
        name(next, "");
        delete root.dataset.morph;
        arrived.current = null;
      });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || !a.href) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (!can()) return; // the link works as usual
      e.preventDefault();
      if (menu.includes(url.pathname)) play("whoosh");
      change(() => router.push(url.pathname + url.search + url.hash, { scroll: false }), a.querySelector<HTMLElement>("[data-photo]"));
    };

    // Search boxes that open another page (next/form)
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (e.defaultPrevented || form.method !== "get" || !form.getAttribute("action")) return;
      const url = new URL(form.action, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || !can()) return;
      e.preventDefault();
      new FormData(form, e.submitter).forEach((v, k) => typeof v === "string" && url.searchParams.append(k, v));
      change(() => router.push(url.pathname + url.search, { scroll: false }));
    };

    // Back and forward: hold the event until the browser has a picture of the old
    // page, then pass it on to the router. Swipe-back has its own animation already.
    let replay = false;
    const onPop = (e: PopStateEvent) => {
      if (replay) return;
      if (location.pathname === shownPath.current || e.hasUAVisualTransition || !can()) return;
      e.stopImmediatePropagation();
      change(() => {
        replay = true;
        window.dispatchEvent(new PopStateEvent("popstate", { state: e.state }));
        replay = false;
      });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    window.addEventListener("popstate", onPop, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("popstate", onPop, true);
    };
  }, [router]);

  useEffect(() => {
    shownPath.current = pathname;
    // The new page is in place. A task later its scroll position is set too, and the browser can take its picture.
    if (arrived.current) setTimeout(arrived.current, 0);
  }, [pathname]);

  return null;
}
