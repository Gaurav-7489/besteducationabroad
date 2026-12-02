"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { play } from "@/lib/sound";
import PickerSheet, { type PickerOption } from "../ui/PickerSheet";

/**
 * Form field that opens a popup chooser. Keeps a real (visually hidden)
 * input so native form validation and FormData still work.
 */
export default function FieldPicker({
  label,
  name,
  options,
  required,
  placeholder = "Choose",
  className,
  searchable,
  columns,
}: {
  label: string;
  name: string;
  options: PickerOption[];
  required?: boolean;
  placeholder?: string;
  className?: string;
  searchable?: boolean;
  columns?: 1 | 2;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [missing, setMissing] = useState(false);
  const chosen = options.find((o) => o.value === value);

  return (
    <div className={clsx("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={clsx(
          "flex w-full items-center gap-3 rounded-2xl border bg-white/70 px-4 py-2.5 text-left transition-all duration-300 hover:border-ink/25 focus-visible:border-ink focus-visible:shadow-[0_0_0_4px_rgba(242,207,91,0.35)]",
          missing ? "border-[#c2410c]" : "border-line",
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
      <input
        tabIndex={-1}
        aria-hidden
        name={name}
        value={value}
        required={required}
        onChange={() => {}}
        onInvalid={() => {
          setMissing(true);
          play("error");
        }}
        className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
      />
      {missing && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] }} className="mt-1.5 text-sm font-medium text-[#c2410c]" role="alert">
          Please choose {label.toLowerCase()}.
        </motion.p>
      )}
      <PickerSheet
        open={open}
        onClose={() => setOpen(false)}
        title={label}
        options={options}
        value={value}
        searchable={searchable}
        columns={columns}
        onSelect={(v) => {
          setValue(v);
          setMissing(false);
        }}
      />
    </div>
  );
}
