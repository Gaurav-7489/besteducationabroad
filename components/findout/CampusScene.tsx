"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

const CampusCanvas = dynamic(() => import("./CampusCanvas"), { ssr: false });

/** Label positions for the still picture, in percent. The live scene moves them itself. Phones have room for three. */
const tags = [
  { spot: "universities", href: "/find-out/universities", label: "Universities", phone: true, x: 52, y: 17 },
  { spot: "courses", href: "/find-out/courses", label: "Courses", phone: true, x: 63, y: 45 },
  { spot: "budget", href: "/find-out/budget", label: "Budget", x: 31, y: 29 },
  { spot: "scholarships", href: "/find-out/scholarships", label: "Scholarships", x: 42, y: 52 },
  { spot: "destinations", href: "/find-out/destinations", label: "Destinations", phone: true, x: 23, y: 49 },
];

/** Still picture first; the live campus replaces it once the page has settled, where the device can handle it. */
export default function CampusScene({ className }: { className?: string }) {
  const [go, setGo] = useState(false);
  const [live, setLive] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData || (nav.deviceMemory ?? 8) < 2) return;
    const start = () => setGo(true);
    // Wait until the text is up and the browser is idle, so the scene never delays the page.
    const later = () => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 900));
    if (document.readyState === "complete") later();
    else {
      window.addEventListener("load", later, { once: true });
      return () => window.removeEventListener("load", later);
    }
  }, []);
  return (
    <div ref={box} className={clsx("relative max-sm:mt-5", className)}>
      <Image src="/images/find-out-campus.webp" alt="A small Nordic campus on a lake island: red main building with a clock tower, glass library, student homes and pine trees" fill priority sizes="(width < 1024px) 100vw, 60vw" className={clsx("object-cover transition-opacity sm:object-contain duration-500", live && "opacity-0")} />
      {go && <CampusCanvas labels={box} onReady={() => setLive(true)} />}
      {tags.map((t) => (
        <Link
          key={t.spot}
          href={t.href}
          data-spot={t.spot}
          data-label={t.label}
          style={{ left: `${t.x}%`, top: `${t.y}%`, transform: "translate(-50%, -100%)" }}
          className={clsx("group absolute z-10 flex-col items-center", t.phone ? "flex" : "hidden sm:flex")}
        >
          <span className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full bg-white px-3.5 text-sm font-semibold shadow-[0_6px_18px_-8px_rgba(13,13,15,0.45)] transition-colors group-hover:bg-sun">
            {t.label} <ArrowUpRight className="hidden size-3.5 sm:block" />
          </span>
          <span aria-hidden className="h-4 w-0.5 bg-ink/50 sm:h-6" />
        </Link>
      ))}
    </div>
  );
}
