"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useLenis } from "lenis/react";
import { startingValues } from "@/lib/smartconnect/context";
import { kindChoices, kindTitles } from "@/lib/smartconnect/forms";
import type { EnquiryRequest } from "@/lib/smartconnect/types";
import { play } from "@/lib/sound";
import EnquiryForm, { type Phase } from "../forms/EnquiryForm";
import { useDialog } from "../ui/useDialog";

const ease = [0.16, 1, 0.3, 1] as const;

/** The popup with the enquiry form, opened from buttons and cards. Bottom sheet on phones, centred dialog above that. */
export default function EnquirySheet({ request, onClosed }: { request: EnquiryRequest; onClosed: () => void }) {
  const [open, setOpen] = useState(true);
  const [kind, setKind] = useState(request.kind);
  const [initial] = useState(() => startingValues(request));
  const [phase, setPhase] = useState<Phase>("form");
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Stays open until the enquiry has an answer, so a failure is never missed.
  const close = () => {
    if (phase === "sending") return;
    play("close");
    setOpen(false);
  };
  useDialog(panel, open, close);

  useEffect(() => {
    if (!open) return;
    play("pop");
    // Next frame, after any popup that handed over to us has released its own scroll lock.
    const raf = requestAnimationFrame(() => lenis?.stop());
    return () => {
      cancelAnimationFrame(raf);
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={onClosed}>
        {open && (
          <motion.div className="fixed inset-0 z-[86] flex items-end justify-center sm:items-center sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <div aria-hidden onClick={close} className="absolute inset-0 bg-ink/65" />
            <motion.div
              ref={panel}
              tabIndex={-1}
              role="dialog"
              aria-modal
              aria-labelledby="smartconnect-title"
              data-lenis-prevent
              initial={{ y: 70, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl outline-none sm:max-w-2xl sm:rounded-[32px]"
            >
              <div aria-hidden className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden" />
              <button type="button" onClick={close} disabled={phase === "sending"} aria-label="Close" className="absolute right-3 top-3 z-20 inline-flex size-11 items-center justify-center rounded-full bg-paper transition hover:rotate-90 hover:bg-paper-2 sm:right-4 sm:top-4">
                <X className="size-5" />
              </button>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease, delay: 0.05 }} className="overflow-y-auto overscroll-contain px-5 pb-6 pt-4 sm:px-9 sm:pb-9 sm:pt-8" data-lenis-prevent>
                <h2 id="smartconnect-title" className={clsx("mb-6 pr-12 text-2xl font-bold leading-tight sm:text-3xl", phase === "sent" && "sr-only")}>
                  {kindTitles[kind]}
                </h2>
                <EnquiryForm
                  kind={request.kind}
                  initial={initial}
                  source={request.source}
                  switchable={request.kind !== "partnership" && kindChoices.some((k) => k.kind === request.kind)}
                  onChange={setKind}
                  onPhase={setPhase}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
