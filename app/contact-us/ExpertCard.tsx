"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { contact } from "@/lib/site";
import { WhatsappIcon } from "@/components/icons";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Expert card. Hover (or tap) and the card itself expands into a panel that
 * covers 70% of the screen width, anchored to the side of the screen the card
 * is on. No blur, no full-screen overlay. Moving the pointer off the panel,
 * pressing Esc, clicking outside or the close button shrinks it back.
 */
export default function ExpertCard({ name, role, photo, initials }: { name: string; role: string; photo?: string; initials: string }) {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("left");
  const card = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const lenis = useLenis();
  const id = `expert-${initials}-${name.length}`;

  const expand = () => {
    const r = card.current?.getBoundingClientRect();
    if (r) setSide(r.left + r.width / 2 < window.innerWidth / 2 ? "left" : "right");
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, lenis]);

  useEffect(() => () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  }, []);

  const Photo = ({ big }: { big?: boolean }) =>
    photo ? (
      <Image src={photo} alt={name} fill sizes={big ? "40vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover" />
    ) : (
      <span className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-ink/20">{initials}</span>
    );

  return (
    <li className="overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
      <div
        ref={card}
        className="relative aspect-[6/5] cursor-pointer"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          window.clearTimeout(openTimer.current);
          openTimer.current = window.setTimeout(expand, 220); // short pause so passing over doesn't trigger it
        }}
        onPointerLeave={() => window.clearTimeout(openTimer.current)}
        onClick={expand}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={`More about ${name}`}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), expand())}
      >
        {!open && (
          <motion.div layoutId={id} className="absolute inset-0 overflow-hidden bg-paper-2" transition={{ duration: 0.6, ease }}>
            <Photo />
          </motion.div>
        )}
      </div>
      <div className="p-5">
        <p className="text-lg font-bold">{name}</p>
        <p className="text-sm text-muted">{role}</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            layoutId={id}
            role="dialog"
            aria-label={name}
            transition={{ duration: 0.6, ease }}
            onPointerEnter={() => window.clearTimeout(closeTimer.current)}
            onPointerLeave={(e) => {
              if (e.pointerType !== "mouse") return;
              closeTimer.current = window.setTimeout(() => setOpen(false), 180);
            }}
            className="fixed top-[8vh] z-[80] grid h-[84vh] w-[92vw] overflow-hidden rounded-[32px] bg-ink text-paper shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] md:w-[70vw] md:grid-cols-2"
            style={side === "left" ? { left: "2vw" } : { right: "2vw" }}
          >
            <div className="relative min-h-[40vh] bg-paper-2">
              <Photo big />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.5, ease } }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              className="flex flex-col justify-between gap-8 p-8 sm:p-12"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Our expert</p>
                <h3 className="mt-4 text-4xl font-bold leading-[0.98] sm:text-6xl">{name}</h3>
                <p className="mt-4 text-xl text-paper/75">{role}</p>
                <p className="mt-8 max-w-md text-paper/60">
                  Part of the Best Education Abroad team, a diverse group of professionals delivering global expertise, local insights and proven results.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact-us#enquire" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-full bg-sun px-5 py-3 text-sm font-bold text-ink">
                  Book a consultation <ArrowUpRight className="size-4" />
                </Link>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white">
                  <WhatsappIcon className="size-4" /> WhatsApp
                </a>
              </div>
            </motion.div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-ink transition hover:rotate-90"
            >
              <X className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
