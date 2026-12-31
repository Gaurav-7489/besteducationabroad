"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Open/close state for a card that opens into a centred panel. */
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
 * The expanded card: 70% of the screen wide (92% on phones), centred. The rest of
 * the screen darkens behind it and the card enters like the hero does. Closes on
 * X, Esc, or a tap/click on the dark area.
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

  // Entry matches the hero: a clip-path reveal that settles from a slight zoom.
  const reveal = {
    initial: { clipPath: "inset(8% 6% 8% 6% round 28px)", scale: 1.12, opacity: 0 },
    animate: { clipPath: "inset(0% 0% 0% 0% round 32px)", scale: 1, opacity: 1 },
    exit: { clipPath: "inset(8% 6% 8% 6% round 28px)", scale: 1.06, opacity: 0, transition: { duration: 0.45, ease } },
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* The screen darkens around the card. A tap on this backdrop closes it. */}
          <motion.div
            key="backdrop"
            aria-hidden
            data-lenis-prevent
            className="fixed inset-0 z-[79] bg-black/85"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          />
          <div key="stage" className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center">
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label={label}
              data-lenis-prevent
              {...reveal}
              transition={{ duration: 1.1, ease }}
              className="pointer-events-auto relative grid h-[84vh] w-[92vw] grid-rows-[38%_1fr] overflow-hidden rounded-[32px] bg-ink text-paper shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] md:w-[70vw] md:grid-cols-2 md:grid-rows-1"
            >
              <div className="relative overflow-hidden">{media}</div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.6, ease } }}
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
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
