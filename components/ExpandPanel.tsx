"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useScrollLock } from "@/lib/scrollLock";
import { useDialog } from "./ui/useDialog";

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
  useScrollLock(open);
  useDialog(panel, open, onClose);

  if (!open) return null;
  return createPortal(
    <div className="fade-in fixed inset-0 z-[80] flex items-center justify-center">
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-black/85" />
      <div
              ref={panel}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={label}
              className="sheet-in relative outline-none grid h-[84vh] w-[92vw] grid-rows-[38%_1fr] overflow-hidden rounded-[32px] bg-ink text-paper shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] md:w-[70vw] md:grid-cols-2 md:grid-rows-1"
            >
              <div className="relative overflow-hidden">{media}</div>
              <div className="flex flex-col justify-between gap-6 overflow-y-auto p-7 sm:p-12"
              >
                {children}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-ink transition hover:rotate-90"
              >
                <X className="size-5" />
              </button>
      </div>
    </div>,
    document.body,
  );
}
