"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { Check, Copy, Mail, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { bea, MESSAGE_LIMIT } from "@/lib/smartconnect/config";
import { saveDraft } from "@/lib/smartconnect/context";
import { forms, kindChoices, type FieldDef } from "@/lib/smartconnect/forms";
import { enquiryGmailUrl, enquiryMailto, enquiryText, enquiryWhatsappUrl } from "@/lib/smartconnect/message";
import { localZone, parseDay } from "@/lib/smartconnect/time";
import type { Enquiry, EnquiryKind, FieldName, FormErrors, FormValues } from "@/lib/smartconnect/types";
import { isoDate, validate } from "@/lib/smartconnect/validation";
import { play } from "@/lib/sound";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";
import { choicesFor } from "./choices";
import { Input, Textarea } from "./Field";
import FieldPicker from "./FieldPicker";

const ease = [0.16, 1, 0.3, 1] as const;
const linkCls = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline underline-offset-4";
const kinds = kindChoices.map((k) => ({ value: k.kind, label: k.label, hint: k.hint }));

/**
 * The enquiry form used across the site. It opens WhatsApp or email with the
 * details written out for BEA; the visitor presses Send there.
 */
export default function EnquiryForm({
  kind: startKind = "student",
  initial,
  switchable = true,
  only,
  onChange,
}: {
  kind?: EnquiryKind;
  initial?: FormValues;
  /** Show the "How can we help?" picker. */
  switchable?: boolean;
  /** Short version with just these fields. The kind's required fields must be among them. */
  only?: FieldName[];
  onChange?: (kind: EnquiryKind, values: FormValues) => void;
}) {
  const [kind, setKind] = useState(startKind);
  const [values, setValues] = useState<FormValues>(initial ?? {});
  const [errors, setErrors] = useState<FormErrors>({});
  const [checked, setChecked] = useState(false);
  const [opened, setOpened] = useState<{ by: "whatsapp" | "email"; enquiry: Enquiry }>();
  const [copied, setCopied] = useState(false);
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
    setOpened(undefined);
  };
  const set = (name: FieldName, value: string | string[]) => {
    update({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  // The visitor's clock and time zone are only known in the browser.
  useEffect(() => {
    setToday(isoDate(new Date()));
    if (forms[kind].some((f) => f.name === "timezone")) setValues((v) => (v.timezone === undefined ? { ...v, timezone: localZone() } : v));
  }, [kind]);

  // Take the visitor to the first problem.
  useEffect(() => {
    if (Object.values(errors).some(Boolean)) form.current?.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid]")?.focus();
    // Only after a submit, not while errors are being cleared by typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  const send = (by: "whatsapp" | "email") => {
    const { enquiry, errors: found } = validate(kind, values);
    setErrors(found ?? {});
    setChecked((c) => !c);
    if (!enquiry) return play("error");
    play("select");
    setCopied(false);
    setOpened({ by, enquiry });
    // Straight from the tap, so browsers don't treat it as an unwanted popup.
    if (by === "whatsapp") window.open(enquiryWhatsappUrl(enquiry), "_blank", "noopener,noreferrer");
    else window.location.href = enquiryMailto(enquiry);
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
    if (f.type === "choice" || f.type === "time" || f.type === "zone")
      return (
        <FieldPicker
          key={f.name}
          label={f.label}
          options={choicesFor(f, text, values.date ? parseDay(values.date) : new Date())}
          value={text}
          onChange={(v) => set(f.name, v)}
          required={f.required}
          error={error}
          placeholder={f.placeholder}
          className={className}
          searchable={f.name === "programme" || f.name === "university" || f.type === "zone"}
          columns={f.type === "time" ? 4 : f.name === "country" ? 2 : 1}
          startAt={f.type === "time" ? "09:00" : undefined}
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
    <form
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
      noValidate
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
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
            setOpened(undefined);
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
      <div className="flex flex-wrap gap-3 pt-2 sm:col-span-2">
        <Button type="submit" variant="dark" size="lg" mobileFull className="max-sm:w-full" icon={<WhatsappIcon className="size-4" />}>
          Send on WhatsApp
        </Button>
        <Button onClick={() => send("email")} variant="outline" size="lg" mobileFull className="max-sm:w-full" icon={<Mail className="size-4" />}>
          Send by email
        </Button>
      </div>
      <div role="status" className="sm:col-span-2">
        {opened && (
          <div className="rounded-2xl border border-line bg-white p-4 text-[15px]">
            <p className="font-bold">{opened.by === "whatsapp" ? "Press Send in WhatsApp to finish." : "Press Send in your email to finish."}</p>
            <p className="mt-1 text-sm text-muted">
              Didn&apos;t open? {opened.by === "email" && <>Write to {bea.email} or use one of these.</>}
            </p>
            <div className="flex flex-wrap gap-x-5">
              <a href={opened.by === "whatsapp" ? enquiryWhatsappUrl(opened.enquiry) : enquiryGmailUrl(opened.enquiry)} target="_blank" rel="noreferrer" className={linkCls}>
                {opened.by === "whatsapp" ? "Open WhatsApp" : "Open in Gmail"}
              </a>
              <button type="button" onClick={() => void navigator.clipboard.writeText(enquiryText(opened.enquiry)).then(() => setCopied(true), () => {})} className={linkCls}>
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                <span key={String(copied)}>{copied ? "Copied" : "Copy details"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
