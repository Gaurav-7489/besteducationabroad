"use client";

import { motion } from "motion/react";
import { Check, HelpCircle } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import Flag from "../Flag";

const options = [
  { value: "Finland", flag: "Finland" },
  { value: "Ireland", flag: "Ireland" },
  { value: "Canada", flag: "Canada" },
  { value: "Japan", flag: "Japan" },
  { value: "Europe (other)", flag: "Europe" },
  { value: "USA", flag: "USA" },
  { value: "Not sure yet", flag: "" },
];

/** Visual country selector: real flags as tappable cards (a radio group under the hood). */
export default function CountryPicker({ name = "country" }: { name?: string }) {
  const [value, setValue] = useState("");
  const [missing, setMissing] = useState(false);
  return (
    <fieldset className="sm:col-span-2">
      <legend className="mb-2 text-sm text-muted">Where do you want to study? *</legend>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {options.map((o) => {
          const active = value === o.value;
          return (
            <label key={o.value} className="relative cursor-pointer">
              <input type="radio" name={name} value={o.value} required className="peer sr-only" onChange={() => { setValue(o.value); setMissing(false); }} onInvalid={() => setMissing(true)} />
              <motion.span
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.92 }}
                animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.35 }}
                className={clsx(
                  "flex h-full flex-col items-center gap-1.5 rounded-2xl border bg-white/70 px-1 py-3 text-center text-[11px] leading-tight transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-ink",
                  active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink/30",
                )}
              >
                {o.flag ? (
                  <Flag country={o.flag} round size={30} />
                ) : (
                  <span className="inline-flex size-[30px] items-center justify-center rounded-full bg-paper-2 text-muted">
                    <HelpCircle className="size-4" />
                  </span>
                )}
                {o.value.replace(" (other)", "")}
              </motion.span>
              {active && (
                <motion.span
                  layoutId={`${name}-tick`}
                  className="absolute -right-1 -top-1 inline-flex size-5 items-center justify-center rounded-full bg-sun text-ink"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <Check className="size-3" strokeWidth={3} />
                </motion.span>
              )}
            </label>
          );
        })}
      </div>
      {missing && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] }} className="mt-2 text-sm font-medium text-[#b4441f]" role="alert">
          Please choose where you&apos;d like to study.
        </motion.p>
      )}
    </fieldset>
  );
}
