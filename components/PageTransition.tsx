"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";

const ease = [0.76, 0, 0.24, 1] as const;

function labelFor(path: string) {
  if (path.startsWith("/blogs/")) return "Reading";
  return nav.find((n) => n.href === path)?.label ?? "Loading";
}

/**
 * Branded route change: a navy panel wipes up with the logo and the destination
 * name, the next page loads underneath, then the panel wipes away.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [cover, setCover] = useState<string | null>(null);
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page (incl. #anchors)
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      pending.current = url.pathname + url.search + url.hash;
      setCover(labelFor(url.pathname));
      setTimeout(() => pending.current && router.push(pending.current), 650);
      setTimeout(() => setCover(null), 2500); // safety net
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    const t = setTimeout(() => setCover(null), 250);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {cover && (
        <motion.div
          key="cover"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-paper"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease }}
        >
          <motion.span
            initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative block size-20 overflow-hidden rounded-full ring-4 ring-sun/40"
          >
            <Image src="/images/logo-sm.png" alt="" fill unoptimized priority className="object-cover" />
          </motion.span>
          <div className="mt-6 overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="font-display text-4xl font-semibold text-sun sm:text-6xl"
            >
              {cover}
            </motion.p>
          </div>
          <motion.span
            className="absolute bottom-0 left-0 h-1 bg-sun"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
