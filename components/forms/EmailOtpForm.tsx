"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { requestOtp, verifyOtpAndSubmit } from "@/lib/forms";
import Burst from "../Burst";

/** Compact email + OTP capture, used in the footer and the welcome popup. */
export default function EmailOtpForm({ source, dark }: { source: string; dark?: boolean }) {
  const [step, setStep] = useState<"email" | "otp" | "done">("email");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    if (step === "email") {
      const v = String(fd.get("email"));
      setEmail(v);
      await requestOtp(v);
      setStep("otp");
    } else {
      await verifyOtpAndSubmit({ email, otp: String(fd.get("otp")), source });
      setStep("done");
    }
    setBusy(false);
  };

  if (step === "done")
    return (
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={clsx("flex items-center gap-2 text-sm", dark ? "text-paper" : "text-ink")}>
        <span className="relative inline-flex">
          <Burst count={14} />
          <Check className="size-4 text-leaf" />
        </span>
        Subscribed. We&apos;ll be in touch.
      </motion.p>
    );

  return (
    <form onSubmit={submit} className="w-full">
      <div
        className={clsx(
          "group flex h-14 items-center rounded-full p-1.5 pl-5 ring-1 transition-all duration-300 focus-within:ring-2",
          dark ? "bg-white/5 ring-white/15 focus-within:ring-sun" : "bg-white ring-line focus-within:ring-ink",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.input
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            name={step}
            type={step === "email" ? "email" : "text"}
            inputMode={step === "otp" ? "numeric" : undefined}
            required
            placeholder={step === "email" ? "Enter your email" : "Enter OTP"}
            aria-label={step === "email" ? "Email" : "One-time code"}
            className={clsx("min-w-0 flex-1 bg-transparent text-[15px] outline-none", dark ? "text-paper placeholder:text-white/40" : "placeholder:text-muted")}
          />
        </AnimatePresence>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          type="submit"
          aria-label="Submit"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-ink"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
        </motion.button>
      </div>
      {step === "otp" && (
        <p className={clsx("mt-2 pl-5 text-xs", dark ? "text-white/50" : "text-muted")}>
          Code sent to {email}.{" "}
          <button type="button" onClick={() => setStep("email")} className="underline underline-offset-2">
            Change
          </button>
        </p>
      )}
    </form>
  );
}
