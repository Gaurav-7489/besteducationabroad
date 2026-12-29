"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useLenis } from "lenis/react";
import { startingValues } from "@/lib/smartconnect/context";
import { kindChoices, kindTitles } from "@/lib/smartconnect/forms";
import { createToken } from "@/lib/smartconnect/reference";
import type { EnquiryMeta, EnquiryRequest } from "@/lib/smartconnect/types";
import { validate } from "@/lib/smartconnect/validation";
import { play } from "@/lib/sound";
import EnquiryForm from "../forms/EnquiryForm";
import { useDialog } from "../ui/useDialog";
import EnquiryReview from "./EnquiryReview";

const ease = [0.16, 1, 0.3, 1] as const;

/** The SmartConnect popup: the enquiry form (when opened from a button) and then the review. Bottom sheet on phones, centred dialog above that. */
export default function EnquirySheet({ request, onClosed }: { request: EnquiryRequest & { source: string }; onClosed: () => void }) {
  const [open, setOpen] = useState(true);
  const [entry, setEntry] = useState(() => ({ kind: request.kind, values: startingValues(request) }));
  const [step, setStep] = useState(request.step ?? "form");
  // One reference per enquiry: editing and regenerating keep it.
  const [meta] = useState<EnquiryMeta>(() => ({ token: createToken(), createdAt: new Date(), source: request.source }));
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const close = () => {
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

  // Moving between steps replaces the focused control, so keep focus in the dialog.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else panel.current?.focus({ preventScroll: true });
  }, [step]);

  const result = step === "review" ? validate(entry.kind, entry.values) : undefined;
  const review = result?.enquiry;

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
              className={clsx(
                "relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl outline-none sm:rounded-[32px]",
                review ? "sm:max-w-2xl lg:max-w-[1080px]" : "sm:max-w-2xl",
              )}
            >
              <div aria-hidden className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden" />
              <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-20 inline-flex size-11 items-center justify-center rounded-full bg-paper transition hover:rotate-90 hover:bg-paper-2 sm:right-4 sm:top-4">
                <X className="size-5" />
              </button>

              {review ? (
                <EnquiryReview
                  enquiry={review}
                  meta={meta}
                  onEdit={() => {
                    if (request.inline) close();
                    else setStep("form");
                  }}
                />
              ) : (
                <motion.div key="form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease, delay: 0.05 }} className="overflow-y-auto overscroll-contain px-5 pb-6 pt-4 sm:px-9 sm:pb-9 sm:pt-8" data-lenis-prevent>
                  <h2 id="smartconnect-title" className="mb-6 pr-12 text-2xl font-bold leading-tight sm:text-3xl">
                    {kindTitles[entry.kind]}
                  </h2>
                  <EnquiryForm
                    kind={entry.kind}
                    initial={entry.values}
                    switchable={request.kind !== "partnership" && kindChoices.some((k) => k.kind === request.kind)}
                    onChange={(kind, values) => setEntry({ kind, values })}
                    onValid={(kind, values) => {
                      setEntry({ kind, values });
                      setStep("review");
                    }}
                  />
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
