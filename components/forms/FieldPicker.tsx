"use client";

import * as motion from "motion/react-m";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import clsx from "clsx";
import PickerSheet, { type PickerOption } from "../ui/PickerSheet";
import { FieldNote } from "./Field";

/** Form field that opens a popup chooser. */
export default function FieldPicker({
  label,
  options,
  value,
  onChange,
  required,
  error,
  placeholder = "Choose",
  className,
  searchable,
  columns,
  startAt,
}: {
  label: string;
  options: PickerOption[];
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  error?: string;
  placeholder?: string;
  className?: string;
  searchable?: boolean;
  columns?: 1 | 2 | 4;
  /** Option to scroll to when nothing is chosen yet. */
  startAt?: string;
}) {
  const [open, setOpen] = useState(false);
  const note = useId();
  const chosen = options.find((o) => o.value === value);

  return (
    <div className={clsx("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-describedby={error ? note : undefined}
        data-invalid={error ? true : undefined}
        className={clsx(
          "flex w-full items-center gap-3 rounded-2xl border bg-white/70 px-4 py-2.5 text-left transition-all duration-300 hover:border-ink/25 focus-visible:border-ink focus-visible:shadow-[0_0_0_4px_rgba(242,207,91,0.35)]",
          error ? "border-[#c2410c]" : "border-line",
        )}
      >
        {chosen?.visual}
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] text-muted">
            {label}
            {required && " *"}
          </span>
          <span className={clsx("block truncate text-[15px]", chosen ? "text-ink" : "text-muted/70")}>{chosen?.label ?? placeholder}</span>
        </span>
        <ChevronDown className="size-4 text-muted" />
      </button>
      {error && (
        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] }}>
          <FieldNote id={note} error={error} />
        </motion.div>
      )}
      <PickerSheet open={open} onClose={() => setOpen(false)} title={label} options={options} value={value} searchable={searchable} columns={columns} startAt={startAt} onSelect={onChange} />
    </div>
  );
}
