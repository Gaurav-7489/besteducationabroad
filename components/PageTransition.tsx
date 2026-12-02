"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { countryFromSlug, countryThemes } from "@/lib/countries";
import { flagCode } from "./Flag";
import { play } from "@/lib/sound";

const COVER_MS = 650; // time until the glass fully covers the screen
const sweep = [0.65, 0, 0.35, 1] as const;

type Cover = { id: number; country: string | null };

/** Which country (if any) a link leads to: data-country, or a destination #anchor. */
function countryOf(a: HTMLAnchorElement, url: URL) {
  return a.dataset.country ?? (url.pathname === "/destination" ? countryFromSlug(url.hash.slice(1)) : null);
}

/**
 * Liquid-glass route change. A sheet of glass with a drop-shaped edge slides
 * down, refracting the page through an SVG displacement filter (real
 * refraction in Chromium, frosted glass elsewhere) with ambient light on its
 * leading edge. The page swaps underneath, then the glass keeps falling and
 * the new page appears behind it. Heading to a country? Its flag sits under
 * the glass and the glass takes the flag's colour.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [cover, setCover] = useState<Cover | null>(null);
  const [refract, setRefract] = useState(false);
  const pending = useRef<{ id: number; href: string } | null>(null);
  const turb = useRef<SVGFETurbulenceElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);

  // Real refraction needs SVG filters in backdrop-filter (Chromium only).
  useEffect(() => {
    setRefract(typeof window !== "undefined" && "chrome" in window && !/Firefox/.test(navigator.userAgent));
  }, []);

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
      setCover({ id, country: countryOf(a, url) });
      play("whoosh");
      setTimeout(() => pending.current?.id === id && router.push(pending.current.href, { scroll: false }), COVER_MS);
      setTimeout(() => {
        if (pending.current?.id === id) pending.current = null;
        setCover((c) => (c?.id === id ? null : c));
      }, 4500);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    const { id } = pending.current;
    pending.current = null;
    const t = setTimeout(() => setCover((c) => (c?.id === id ? null : c)), 180);
    return () => clearTimeout(t);
  }, [pathname]);

  // Animate the liquid: the turbulence drifts and the distortion swells mid-transition.
  useEffect(() => {
    if (!cover || !refract) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      turb.current?.setAttribute("baseFrequency", `${0.006 + Math.sin(t * 2.2) * 0.002} ${0.012 + Math.cos(t * 1.7) * 0.003}`);
      const swell = Math.sin(Math.min(1, t / 1.6) * Math.PI); // 0 → 1 → 0
      disp.current?.setAttribute("scale", String(30 + swell * 90));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cover, refract]);

  const theme = cover?.country ? countryThemes[cover.country] : null;
  const tint = theme ? `${theme.primary}59` : "rgba(247,245,239,0.42)";
  const glassFilter = refract ? "url(#bea-liquid) blur(6px) saturate(1.7) brightness(1.04)" : "blur(28px) saturate(1.6)";

  return (
    <>
      <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
        <filter id="bea-liquid" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="soft" scale="40" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <AnimatePresence>
        {cover && (
          <motion.div key={cover.id} aria-hidden className="fixed inset-0 z-[100]" exit={{ opacity: 1, transition: { duration: 1 } }}>
            {/* country flag + colour wash, refracted by the glass above it */}
            {cover.country && flagCode[cover.country] && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: theme ? `radial-gradient(circle at 50% 50%, ${theme.soft}, transparent 70%)` : undefined }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.4, delay: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.25 } }}
              >
                <motion.img
                  src={`/flags/${flagCode[cover.country]}.svg`}
                  alt=""
                  className="w-[min(56vw,420px)] rounded-2xl shadow-2xl"
                  initial={{ scale: 0.6, y: -40 }}
                  animate={{ scale: 1, y: 0, transition: { type: "spring", stiffness: 140, damping: 16, delay: 0.25 } }}
                  exit={{ scale: 1.15, y: 60, transition: { duration: 0.6, ease: sweep } }}
                />
              </motion.div>
            )}

            {/* the glass sheet */}
            <motion.div
              className="absolute inset-x-0 top-[-35vh] h-[135vh] overflow-hidden"
              style={{
                borderBottomLeftRadius: "50% 14vh",
                borderBottomRightRadius: "50% 14vh",
                background: tint,
                backdropFilter: glassFilter,
                ...(refract ? {} : { WebkitBackdropFilter: glassFilter }),
                boxShadow: "inset 0 -2px 0 rgba(255,255,255,0.65), inset 0 -40px 60px -30px rgba(255,255,255,0.45), 0 30px 80px -20px rgba(0,0,0,0.25)",
              }}
              initial={{ y: "-100%" }}
              animate={{ y: "0%", transition: { duration: COVER_MS / 1000, ease: sweep } }}
              exit={{ y: "100%", transition: { duration: 0.85, ease: sweep } }}
            >
              {/* ambient light riding the leading edge */}
              <div
                className="absolute inset-x-0 bottom-0 h-[38vh] mix-blend-screen"
                style={{
                  background: `radial-gradient(60% 70% at 50% 100%, ${theme ? theme.secondary : "#f2cf5b"}aa, transparent 70%), radial-gradient(40% 50% at 20% 100%, rgba(255,255,255,0.7), transparent 70%), radial-gradient(40% 50% at 80% 100%, rgba(255,255,255,0.55), transparent 70%)`,
                }}
              />
              {/* specular streak */}
              <div className="absolute inset-y-0 left-[12%] w-[18%] -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
