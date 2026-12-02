"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2 } from "lucide-react";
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
            <Select label="Country" name="country" options={["Finland", "Ireland", "Canada", "Japan", "Europe (other)", "USA", "Not sure yet"]} required />
            <Select label="Degree programme" name="programme" options={[...programmes.map((p) => p.title), "Other / not sure"]} />
            <Textarea label="Your message" name="message" className="sm:col-span-2" />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:col-span-2">
              <p className="max-w-xs text-xs text-muted">We verify your number with a one-time code. No spam — ever.</p>
              <Button type="submit" variant="dark" size="lg" disabled={busy} icon={busy ? <Loader2 className="size-4 animate-spin" /> : undefined}>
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
            className="flex flex-col items-start gap-4 rounded-3xl bg-leaf/10 p-8"
          >
            <motion.span initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}>
              <CheckCircle2 className="size-10 text-leaf" />
            </motion.span>
            <h3 className="text-2xl font-semibold">Thank you — we&apos;ve got it.</h3>
            <p className="text-muted">A BEA counsellor will reach out shortly. Prefer to talk now? Message us on WhatsApp.</p>
            <button onClick={() => setStep("details")} className="text-sm underline underline-offset-4">
              Send another enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
