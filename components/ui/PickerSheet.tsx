"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { Check, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import clsx from "clsx";
import { play } from "@/lib/sound";
import { useDialog } from "./useDialog";

export type PickerOption = { value: string; label: string; hint?: string; visual?: React.ReactNode; keywords?: string };

/**
 * Popup chooser: centred dialog on desktop, bottom sheet on phones.
 * Optional search, keyboard friendly, clear selected state (yellow + dark text).
 */
export default function PickerSheet({
  open,
  onClose,
  title,
  options,
  value,
  onSelect,
  searchable,
  searchPlaceholder = "Search",
  columns = 1,
  startAt,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  options: PickerOption[];
  value?: string;
  onSelect: (v: string) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  /** 4 is a compact grid for short values such as times. */
  columns?: 1 | 2 | 4;
  /** Option to scroll to when nothing is chosen yet. */
  startAt?: string;
}) {
  const [q, setQ] = useState("");
  const [mounted, setMounted] = useState(false);
  const lenis = useLenis();
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    play("pop");
    // Opened from inside another popup, the page is already locked and must stay so.
    const locked = lenis?.isStopped;
    lenis?.stop();
    setQ("");
    const start = value || startAt;
    const item = start && list.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(start)}"]`);
    if (item && list.current) list.current.scrollTop = item.offsetTop - list.current.offsetTop - (columns === 4 ? 56 : 8); // room for the pinned first option
    const t = setTimeout(() => input.current?.focus(), 250);
    return () => {
      clearTimeout(t);
      if (!locked) lenis?.start();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = () => {
    play("close");
    onClose();
  };
  useDialog(dialog, open, close);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return options;
    return options.filter((o) => `${o.label} ${o.hint ?? ""} ${o.keywords ?? ""} ${o.value}`.toLowerCase().includes(s));
  }, [q, options]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.button type="button" tabIndex={-1} aria-label="Close" onClick={close} className="absolute inset-0 bg-ink/55" />
          <motion.div
            ref={dialog}
            tabIndex={-1}
            role="dialog"
            aria-modal
            aria-label={title}
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl outline-none sm:max-w-lg sm:rounded-[28px]"
          >
            <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-ink/15 sm:hidden" />
            <div className="flex items-center justify-between px-5 pb-3 pt-4">
              <h2 className="text-xl font-bold">{title}</h2>
              <button type="button" onClick={close} aria-label="Close" className="inline-flex size-10 items-center justify-center rounded-full transition hover:rotate-90 hover:bg-ink/5">
                <X className="size-5" />
              </button>
            </div>
            {searchable && (
              <label className="mx-5 mb-3 flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-ink">
                <Search className="size-4 text-muted" />
                <input ref={input} maxLength={60} value={q} onChange={(e) => setQ(e.target.value)} placeholder={searchPlaceholder} className="w-full bg-transparent text-[15px] outline-none" />
                {q && (
                  <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-muted hover:text-ink">
                    <X className="size-4" />
                  </button>
                )}
              </label>
            )}
            <ul ref={list} role="listbox" aria-label={title} data-lenis-prevent className={clsx("grid min-h-0 flex-1 gap-1.5 overflow-y-auto overscroll-contain px-3 pb-5", columns === 2 && "sm:grid-cols-2", columns === 4 && "grid-cols-4")}>
              {filtered.map((o) => {
                const active = o.value === value;
                return (
                  <li key={o.value} className={columns === 4 && o.label.length > 5 ? "sticky top-0 z-10 col-span-4 bg-paper" : undefined}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      data-value={o.value}
                      onClick={() => {
                        play("select");
                        onSelect(o.value);
                        onClose();
                      }}
                      className={clsx(
                        "flex w-full items-center rounded-2xl transition-colors",
                        columns === 4 ? "min-h-11 justify-center px-1 tabular-nums" : "gap-3 px-3 py-2.5 text-left",
                        active ? "bg-sun text-ink" : "text-ink hover:bg-ink/5",
                      )}
                    >
                      {o.visual}
                      <span className={clsx("min-w-0", columns !== 4 && "flex-1")}>
                        <span className="block truncate text-[15px] font-medium">{o.label}</span>
                        {o.hint && <span className={clsx("block truncate text-xs", active ? "text-ink/70" : "text-muted")}>{o.hint}</span>}
                      </span>
                      {active && columns !== 4 && <Check className="size-4 shrink-0" />}
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{q}”.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
