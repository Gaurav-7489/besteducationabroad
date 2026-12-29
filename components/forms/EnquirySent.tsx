"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Sent } from "@/lib/smartconnect/submit";

const link = "inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline";

/** Shown only after the server has confirmed that BEA's email or WhatsApp provider accepted the enquiry. */
export default function EnquirySent({ sent, onAgain }: { sent: Sent; onAgain: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);
  useEffect(() => {
    const u = URL.createObjectURL(sent.card);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [sent.card]);

  return (
    <motion.div ref={box} tabIndex={-1} role="status" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="scroll-my-32 outline-none">
      <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-full bg-sun text-ink">
        <Check className="size-6" />
      </span>
      <h3 className="mt-5 text-2xl font-bold sm:text-3xl">Thank you!</h3>
      <p className="mt-3">Your enquiry has been submitted.</p>
      <p className="mt-1 text-muted">Our team will contact you shortly.</p>
      <p className="mt-5">
        Reference:{" "}
        <span translate="no" className="notranslate font-bold">
          {sent.reference}
        </span>
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6">
        <a href={url} download={sent.card.name} className={link}>
          Save a copy
        </a>
        <button type="button" onClick={onAgain} className={link}>
          Send another enquiry
        </button>
      </div>
    </motion.div>
  );
}
