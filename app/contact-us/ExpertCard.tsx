"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

type Corner = { x: "l" | "r"; y: "t" | "b" };

/**
 * Expert card. On hover a dark panel covering 70% of the photo slides in from
 * the corner the pointer entered through, and slides back out the same way.
 */
export default function ExpertCard({ name, role, photo, initials }: { name: string; role: string; photo?: string; initials: string }) {
  const [corner, setCorner] = useState<Corner>({ x: "l", y: "t" });
  const [open, setOpen] = useState(false);

  const onEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setCorner({
      x: e.clientX < r.left + r.width / 2 ? "l" : "r",
      y: e.clientY < r.top + r.height / 2 ? "t" : "b",
    });
    setOpen(true);
  };

  // Hidden position: fully off the photo, past the corner it came from.
  const hidden = { x: corner.x === "l" ? "-100%" : "100%", y: corner.y === "t" ? "-100%" : "100%" };

  return (
    <li className="overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
      <div data-expert-photo className="relative aspect-[6/5] overflow-hidden bg-paper-2" onPointerEnter={onEnter} onPointerLeave={() => setOpen(false)}>
        {photo ? (
          <Image src={photo} alt={name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-ink/20">{initials}</span>
        )}

        <motion.div
          data-expert-panel
          aria-hidden={!open}
          className="absolute flex flex-col justify-between bg-ink p-5 text-paper"
          style={{
            width: "70%",
            height: "70%",
            left: corner.x === "l" ? 0 : "auto",
            right: corner.x === "r" ? 0 : "auto",
            top: corner.y === "t" ? 0 : "auto",
            bottom: corner.y === "b" ? 0 : "auto",
          }}
          initial={false}
          animate={open ? { x: "0%", y: "0%" } : hidden}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sun">Our expert</p>
            <p className="mt-2 text-2xl font-bold leading-tight">{name}</p>
            <p className="mt-2 text-sm text-paper/75">{role}</p>
          </div>
          <Link href="/contact-us" tabIndex={open ? 0 : -1} className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-sun px-4 py-2 text-[13px] font-bold text-ink">
            Book with {name.split(" ")[0]} <ArrowUpRight className="size-4" />
          </Link>
        </motion.div>
      </div>
      <div className="p-5">
        <p className="text-lg font-bold">{name}</p>
        <p className="text-sm text-muted">{role}</p>
      </div>
    </li>
  );
}
