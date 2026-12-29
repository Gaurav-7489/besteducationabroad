"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { MESSAGE_LIMIT } from "@/lib/smartconnect/config";
import { localTimezone, openEnquiry, saveDraft } from "@/lib/smartconnect/context";
import { forms, kindChoices, type FieldDef } from "@/lib/smartconnect/forms";
import type { EnquiryKind, FieldName, FormErrors, FormValues } from "@/lib/smartconnect/types";
import { isoDate, validate } from "@/lib/smartconnect/validation";
import { play } from "@/lib/sound";
import { Button } from "../ui/Button";
import { choicesFor } from "./choices";
import { Input, Textarea } from "./Field";
import FieldPicker from "./FieldPicker";

const ease = [0.16, 1, 0.3, 1] as const;
const kinds = kindChoices.map((k) => ({ value: k.kind, label: k.label, hint: k.hint }));

/**
 * The enquiry form used across the site. It checks the details and hands them
 * to the SmartConnect review, where the visitor sends the enquiry themselves.
 * Nothing leaves the page from here.
 */
export default function EnquiryForm({
  kind: startKind = "student",
  initial,
  switchable = true,
  only,
  source = "enquiry form",
  cta = "Review enquiry",
  onChange,
  onValid,
}: {
  kind?: EnquiryKind;
  initial?: FormValues;
  /** Show the "How can we help?" picker. */
  switchable?: boolean;
  /** Short version with just these fields. The kind's required fields must be among them. */
  only?: FieldName[];
  source?: string;
  cta?: string;
  onChange?: (kind: EnquiryKind, values: FormValues) => void;
  /** Takes over from opening the review, for forms that already live in the sheet or a popup. */
  onValid?: (kind: EnquiryKind, values: FormValues) => void;
}) {
  const [kind, setKind] = useState(startKind);
  const [values, setValues] = useState<FormValues>(initial ?? {});
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState<string>();
  const form = useRef<HTMLFormElement>(null);

  const fields = forms[kind].filter((f) => !only || only.includes(f.name));
  const main = fields.filter((f) => !f.extra);
  const extra = fields.filter((f) => f.extra);
  const [more, setMore] = useState(() => extra.some((f) => values[f.name]?.length));

  const update = (next: FormValues) => {
    setValues(next);
    saveDraft(kind, next);
    onChange?.(kind, next);
  };
  const set = (name: FieldName, value: string | string[]) => {
    update({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  // The visitor's clock and time zone are only known in the browser.
  useEffect(() => {
    setToday(isoDate(new Date()));
    if (forms[kind].some((f) => f.name === "timezone")) setValues((v) => (v.timezone === undefined ? { ...v, timezone: localTimezone() } : v));
  }, [kind]);

  // Take the visitor to the first problem.
  useEffect(() => {
    if (Object.values(errors).some(Boolean)) form.current?.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid]")?.focus();
    // Only after a submit, not while errors are being cleared by typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sent]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validate(kind, values);
    setErrors(result.errors ?? {});
    setSent((s) => !s);
    if (result.errors) return play("error");
    if (onValid) onValid(kind, values);
    else openEnquiry({ kind, values, source, step: "review", inline: true });
  };

  const render = (f: FieldDef) => {
    const className = f.wide || (only && f.type === "choice") ? "sm:col-span-2" : undefined;
    const error = errors[f.name];
    const value = values[f.name];
    const text = typeof value === "string" ? value : "";

    if (f.type === "chips") {
      const list = Array.isArray(value) ? value : [];
      // A service picked elsewhere on the site stays visible even if it isn't a standard option.
      const options = [...new Set([...(f.options ?? []), ...list])];
      return (
        <fieldset key={f.name} className={className}>
          <legend className="mb-2.5 px-1 text-[15px] text-muted">{f.label}</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((o) => (
              <label
                key={o}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-line transition-colors hover:bg-paper-2 has-checked:bg-sun has-checked:ring-sun has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
              >
                <input type="checkbox" className="sr-only" checked={list.includes(o)} onChange={(e) => set(f.name, e.target.checked ? [...list, o] : list.filter((x) => x !== o))} />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    if (f.type === "choice")
      return (
        <FieldPicker
          key={f.name}
          label={f.label}
          options={choicesFor(f.name, f.options)}
          value={text}
          onChange={(v) => set(f.name, v)}
          required={f.required}
          error={error}
          placeholder={f.placeholder}
          className={className}
          searchable={f.name === "programme" || f.name === "university"}
          columns={f.name === "country" ? 2 : 1}
        />
      );
    const common = { label: f.label, name: f.name, required: f.required, value: text, error, className, autoComplete: f.autoComplete ?? "off" };
    if (f.type === "textarea")
      return (
        <Textarea
          key={f.name}
          {...common}
          maxLength={MESSAGE_LIMIT}
          hint={text.length > MESSAGE_LIMIT * 0.8 ? `${MESSAGE_LIMIT - text.length} characters left` : f.hint}
          onChange={(e) => set(f.name, e.target.value)}
        />
      );
    return <Input key={f.name} {...common} type={f.type} hint={f.hint} maxLength={f.maxLength} min={f.type === "date" ? today : undefined} onChange={(e) => set(f.name, e.target.value)} />;
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {switchable && !only && (
        <FieldPicker
          label="How can we help?"
          options={kinds}
          value={kind}
          onChange={(v) => {
            const next = v as EnquiryKind;
            setKind(next);
            setErrors({});
            saveDraft(next, values);
            onChange?.(next, values);
          }}
          className="sm:col-span-2"
        />
      )}
      {main.map(render)}
      {extra.length > 0 && (
        <div className="sm:col-span-2">
          <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-medium underline-offset-4 hover:underline">
            <Plus className={clsx("size-4 transition-transform duration-300", more && "rotate-45")} />
            {more ? "Hide extra details" : "Add more detail (optional)"}
          </button>
          <AnimatePresence initial={false}>
            {more && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="-mx-1.5 overflow-hidden">
                <div className="grid grid-cols-1 gap-3 px-1.5 pb-1.5 pt-2 sm:grid-cols-2">{extra.map(render)}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:col-span-2">
        <p className="max-w-xs text-xs text-muted">Next you&apos;ll see your enquiry card and choose how to send it to BEA.</p>
        <Button type="submit" variant="dark" size="lg" icon={<Send className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}>
          {cta}
        </Button>
      </div>
    </form>
  );
}
