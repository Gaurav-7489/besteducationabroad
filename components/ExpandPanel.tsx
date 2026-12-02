"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Open/close state for a card that expands into a side panel. */
export function useExpand() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const expand = useCallback(() => {
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  // Props for the tappable card element.
  const trigger = {
    onClick: expand,
    role: "button" as const,
    tabIndex: 0,
    "aria-expanded": open,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        expand();
      }
    },
  };
  return { open, ref, expand, close, trigger };
}

/**
 * The expanded card: 70% of the screen wide (92% on phones). It slides in from
 * the left edge of the screen. No blur, no full-screen overlay. Closes on X,
 * Esc or a tap/click outside it.
 */
export function ExpandPanel({
  open,
  onClose,
  label,
  media,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  media: React.ReactNode;
  children: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node)) onClose();
    };
    window.addEventListener("keydown", onKey);
    // wait a tick so the tap that opened the panel doesn't close it
    const t = window.setTimeout(() => document.addEventListener("pointerdown", onDown), 0);
    return () => {
      lenis?.start();
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, lenis, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-label={label}
          initial={{ x: "-110%" }}
          animate={{ x: 0 }}
          exit={{ x: "-110%" }}
          transition={{ duration: 0.55, ease }}
          data-lenis-prevent
          className="fixed left-[4vw] top-[8vh] z-[80] grid h-[84vh] w-[92vw] grid-rows-[38%_1fr] overflow-hidden rounded-[32px] bg-ink text-paper shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] md:w-[70vw] md:grid-cols-2 md:grid-rows-1"
        >
          <div className="relative overflow-hidden">{media}</div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.5, ease } }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="flex flex-col justify-between gap-6 overflow-y-auto p-7 sm:p-12"
          >
            {children}
          </motion.div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-ink transition hover:rotate-90"
          >
            <X className="size-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
