"use client";

import { useEffect, useId, useState } from "react";
import clsx from "clsx";

/** Number box that keeps what is being typed ("7.", "") and only reports valid values. Empty means "not given", never zero. */
export default function NumberField({ label, value, onChange, min = 0, max = 1e7, hint, plain, prefix, className }: { label: string; value?: number; onChange: (v?: number) => void; min?: number; max?: number; hint?: React.ReactNode; plain?: boolean; prefix?: string; className?: string }) {
  const id = useId();
  const show = (v?: number) => (v === undefined ? "" : plain ? String(v) : v.toLocaleString("en-IN", { maximumFractionDigits: 2 }));
  const [text, setText] = useState(show(value));
  const [focus, setFocus] = useState(false);
  const parsed = text.trim() === "" ? undefined : Number(text.replace(/,/g, ""));
  const bad = parsed !== undefined && !(parsed >= min && parsed <= max);
  useEffect(() => {
    if (!focus && !bad) setText(show(value));
    // Follow changes made elsewhere (reset, "use this figure"), but never fight the person typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, focus]);
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-medium">{label}</label>
      <div className={clsx("flex h-12 items-center rounded-xl bg-white ring-1 ring-inset transition focus-within:ring-2", bad ? "ring-[#c2410c]" : "ring-ink/20 focus-within:ring-ink")}>
        {prefix && <span aria-hidden className="pl-4 text-muted">{prefix}</span>}
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={text}
          aria-invalid={bad}
          aria-describedby={bad || hint ? `${id}-n` : undefined}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => {
            const t = e.target.value.replace(/[^\d.,]/g, "");
            setText(t);
            const n = t.trim() === "" ? undefined : Number(t.replace(/,/g, ""));
            if (n === undefined || (n >= min && n <= max)) onChange(n);
          }}
          className="h-full w-full rounded-xl bg-transparent px-4 text-base tabular-nums !outline-none"
        />
      </div>
      {(bad || hint) && (
        <span id={`${id}-n`} role={bad ? "alert" : undefined} className={clsx("mt-1.5 block text-[13px] leading-snug", bad ? "font-medium text-[#c2410c]" : "text-muted")}>
          {bad ? `Enter a number from ${min.toLocaleString("en-IN")} to ${max.toLocaleString("en-IN")}.` : hint}
        </span>
      )}
    </div>
  );
}
