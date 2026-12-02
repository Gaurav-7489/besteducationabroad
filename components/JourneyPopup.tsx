"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import EmailOtpForm from "./forms/EmailOtpForm";

/** The current site's "Start your study abroad journey" popup, shown once per session after a delay. */
export default function JourneyPopup() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  useEffect(() => {
    if (sessionStorage.getItem("bea-popup")) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("bea-popup", "1");
    }, 14000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="popup-title"
            initial={{ y: 60, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-[28px] bg-paper shadow-2xl sm:grid-cols-2"
          >
            <div className="relative hidden min-h-80 sm:block">
              <Image src="/images/counselling.webp" alt="Student in a counselling session" fill sizes="400px" className="object-cover" />
            </div>
            <div className="p-8 sm:p-10">
              <button onClick={() => setOpen(false)} aria-label="Close popup" className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full transition hover:rotate-90 hover:bg-ink/5">
                <X className="size-5" />
              </button>
              <span className="text-xs uppercase tracking-[0.18em] text-muted">Free profile assessment</span>
              <h2 id="popup-title" className="mt-3 text-3xl font-semibold leading-tight">
                Start your study abroad journey
              </h2>
              <p className="mt-3 text-sm text-muted">Leave your email and a BEA counsellor will help you shortlist programmes that match your profile.</p>
              <div className="mt-6">
                <EmailOtpForm source="popup" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
