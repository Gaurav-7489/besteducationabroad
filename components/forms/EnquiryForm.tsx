"use client";

import { AnimatePresence, motion } from "motion/react";
import { Loader2, Send } from "lucide-react";
import Burst from "../Burst";
import CountryPicker from "./CountryPicker";
import { useRef, useState } from "react";
import { programmes } from "@/lib/site";
import { requestOtp, verifyOtpAndSubmit } from "@/lib/forms";
import { Button } from "../ui/Button";
import { Input, Select, Textarea } from "./Field";

type Step = "details" | "otp" | "done";

const ease = [0.16, 1, 0.3, 1] as const;

export default function EnquiryForm({ source = "enquiry", cta = "Get free counselling" }: { source?: string; cta?: string }) {
  const [step, setStep] = useState<Step>("details");
  const [busy, setBusy] = useState(false);
  const [phone, setPhone] = useState("");
  const data = useRef<Record<string, string>>({});

  const onDetails = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    data.current = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setPhone(data.current.phone);
    setBusy(true);
    await requestOtp(data.current.phone);
    setBusy(false);
    setStep("otp");
  };

  const onOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const otp = String(new FormData(e.currentTarget).get("otp") ?? "");
    setBusy(true);
    await verifyOtpAndSubmit({ ...data.current, otp, source });
    setBusy(false);
    setStep("done");
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {step === "details" && (
          <motion.form
            key="details"
            onSubmit={onDetails}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease }}
            className="grid gap-3 sm:grid-cols-2"
          >
            <Input label="Full name" name="name" required autoComplete="name" className="sm:col-span-2" />
            <Input label="Email" name="email" type="email" required autoComplete="email" />
            <Input label="Mobile number" name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\-\s]{7,}" />
            <CountryPicker />
            <Select label="Degree programme" name="programme" options={[...programmes.map((p) => p.title), "Other / not sure"]} className="sm:col-span-2" />
            <Textarea label="Your message" name="message" className="sm:col-span-2" />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:col-span-2">
              <p className="max-w-xs text-xs text-muted">We verify your number with a one-time code.</p>
              <Button
                type="submit"
                variant="dark"
                size="lg"
                disabled={busy}
                icon={
                  <motion.span
                    animate={busy ? { x: [0, 4, 60], y: [0, -2, -40], rotate: [0, -10, -25], opacity: [1, 1, 0] } : { x: 0, y: 0, opacity: 1 }}
                    transition={busy ? { duration: 0.9, times: [0, 0.3, 1], ease: "easeIn" } : { duration: 0 }}
                    className="inline-flex"
                  >
                    <Send className="size-4" />
                  </motion.span>
                }
              >
                {busy ? "Sending code" : cta}
              </Button>
            </div>
          </motion.form>
        )}

        {step === "otp" && (
          <motion.form
            key="otp"
            onSubmit={onOtp}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease }}
            className="flex flex-col gap-4"
          >
            <p className="text-sm text-muted">
              Enter the code sent to <span className="font-medium text-ink">{phone}</span>{" "}
              <button type="button" onClick={() => setStep("details")} className="underline underline-offset-4 hover:text-ink">
                Change
              </button>
            </p>
            <Input label="Enter OTP" name="otp" inputMode="numeric" autoComplete="one-time-code" required autoFocus />
            <Button type="submit" variant="dark" size="lg" disabled={busy} icon={busy ? <Loader2 className="size-4 animate-spin" /> : undefined}>
              {busy ? "Verifying" : "Verify & submit"}
            </Button>
          </motion.form>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease }}
            className="relative flex flex-col items-center gap-4 overflow-visible rounded-3xl bg-leaf/10 p-10 text-center"
          >
            <span className="relative inline-flex size-20 items-center justify-center rounded-full bg-leaf text-white shadow-[0_12px_30px_-10px_var(--color-leaf)]">
              <Burst />
              <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} />
              </svg>
            </span>
            <h3 className="text-2xl font-semibold">Thank you. We&apos;ve received your enquiry.</h3>
            <p className="text-muted">A BEA counsellor will contact you.</p>
            <button onClick={() => setStep("details")} className="text-sm underline underline-offset-4">
              Send another enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
