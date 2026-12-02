"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

function RouteReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  useEffect(() => {
    if (!lenis) return;
    lenis.scrollTo(0, { immediate: true });
    // Arriving with a #hash (e.g. /destination#finland): scroll to that section once it has rendered.
    const hash = window.location.hash;
    if (!hash) return;
    const t = setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) lenis.scrollTo(el, { offset: -96, duration: 1.2 });
    }, 350);
    return () => clearTimeout(t);
  }, [pathname, lenis]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -96 }, allowNestedScroll: true }}>
      <RouteReset />
      {children}
    </ReactLenis>
  );
}
