"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import clsx from "clsx";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { useDialog } from "../ui/useDialog";

/** Bottom sheet on phones, panel at the right edge on larger screens. */
export default function Sheet({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; footer?: React.ReactNode; wide?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const lenis = useLenis();
  const calm = useReducedMotion();
  useEffect(() => setMounted(true), []);
  useDialog(panel, open, onClose);
  useEffect(() => {
    if (!open) return;
    const locked = lenis?.isStopped;
    lenis?.stop();
    return () => {
      if (!locked) lenis?.start();
    };
  }, [open, lenis]);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[84] flex items-end justify-end text-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div aria-hidden onClick={onClose} className="absolute inset-0 bg-ink/55" />
          <motion.div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal
            aria-labelledby={id}
            initial={calm ? false : { y: 48 }}
            animate={{ y: 0 }}
            exit={calm ? undefined : { y: 48 }}
            transition={{ type: "spring", stiffness: 340, damping: 36 }}
            className={clsx("relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl outline-none md:m-3 md:h-[calc(100dvh-1.5rem)] md:max-h-none md:rounded-[28px]", wide ? "md:w-[560px]" : "md:w-[440px]")}
          >
            <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-5 md:px-7 md:pt-6">
              <h2 id={id} className="text-2xl font-bold">{title}</h2>
              <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-2">
                <X className="size-5" />
              </button>
            </div>
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 md:px-7">{children}</div>
            {footer && <div className="border-t border-line px-5 py-4 md:px-7">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
