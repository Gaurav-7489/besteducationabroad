"use client";

import clsx from "clsx";
import { useId } from "react";

/** One-tap choice. Real radio buttons, so arrow keys and screen readers work; tapping the chosen one again clears it. */
export default function Chips<T extends string>({ label, hideLabel, options, value, onChange, size = "md", clearable = true }: { label: string; hideLabel?: boolean; options: { value: T; label: string }[]; value?: T; onChange: (v?: T) => void; size?: "md" | "lg"; clearable?: boolean }) {
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className={clsx("mb-2.5 font-medium", hideLabel && "sr-only")}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.value === value;
          return (
            <label
              key={o.value}
              className={clsx(
                "inline-flex cursor-pointer select-none items-center rounded-full ring-1 ring-inset transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                size === "lg" ? "min-h-14 px-6 text-lg" : "min-h-11 px-4 text-[15px]",
                on ? "bg-ink text-paper ring-ink" : "bg-white ring-ink/15 hover:ring-ink/50",
              )}
            >
              <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} onClick={() => on && clearable && onChange(undefined)} className="sr-only" />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
