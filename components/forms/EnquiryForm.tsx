"use client";

import { AnimatePresence, motion } from "motion/react";
import { Loader2, Plus, Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { bea, MESSAGE_LIMIT, PRIVACY_NOTE } from "@/lib/smartconnect/config";
import { clearDraft, saveDraft, sourceName } from "@/lib/smartconnect/context";
import { forms, kindChoices, type FieldDef } from "@/lib/smartconnect/forms";
import { submitEnquiry, type Sent } from "@/lib/smartconnect/submit";
import { localZone, parseDay } from "@/lib/smartconnect/time";
import type { EnquiryKind, FieldName, FormErrors, FormValues } from "@/lib/smartconnect/types";
import { isoDate, validate } from "@/lib/smartconnect/validation";
import { play } from "@/lib/sound";
import { Button } from "../ui/Button";
import { choicesFor } from "./choices";
import EnquirySent from "./EnquirySent";
import { Input, Textarea } from "./Field";
import FieldPicker from "./FieldPicker";

const ease = [0.16, 1, 0.3, 1] as const;
const kinds = kindChoices.map((k) => ({ value: k.kind, label: k.label, hint: k.hint }));

export type Phase = "form" | "sending" | "sent";

/**
 * The enquiry form used across the site. One press of Submit Enquiry draws the
 * card and has the server send it to BEA; the visitor does nothing else.
 */
export default function EnquiryForm({
  kind: startKind = "student",
  initial,
  switchable = true,
  only,
  source = "enquiry form",
  onChange,
  onPhase,
}: {
  kind?: EnquiryKind;
  initial?: FormValues;
  /** Show the "How can we help?" picker. */
  switchable?: boolean;
  /** Short version with just these fields. The kind's required fields must be among them. */
  only?: FieldName[];
  source?: string;
  onChange?: (kind: EnquiryKind, values: FormValues) => void;
  /** Lets a popup around the form stay open while sending and drop its heading afterwards. */
  onPhase?: (phase: Phase) => void;
}) {
  const [kind, setKind] = useState(startKind);
  const [values, setValues] = useState<FormValues>(initial ?? {});
  const [errors, setErrors] = useState<FormErrors>({});
  const [checked, setChecked] = useState(false);
  const [phase, setPhaseState] = useState<Phase>("form");
  const [sent, setSent] = useState<Sent>();
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const problem = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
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
    if (forms[kind].some((f) => f.name === "timezone")) setValues((v) => (v.timezone === undefined ? { ...v, timezone: localZone() } : v));
  }, [kind]);

  // Take the visitor to the first problem.
  useEffect(() => {
    if (Object.values(errors).some(Boolean)) form.current?.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid]")?.focus();
    // Only after a submit, not while errors are being cleared by typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);
  useEffect(() => {
    if (failed) problem.current?.focus();
  }, [failed]);

  const setPhase = (p: Phase) => {
    setPhaseState(p);
    onPhase?.(p);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return;
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    const result = validate(kind, values);
    setErrors(result.errors ?? {});
    setChecked((c) => !c);
    setFailed(false);
    if (result.errors) return play("error");
    busy.current = true;
    setPhase("sending");
    try {
      setSent(await submitEnquiry(kind, values, sourceName(pathname, source), website));
      clearDraft();
      play("select");
      setPhase("sent");
    } catch {
      play("error");
      setPhase("form");
      setFailed(true);
    } finally {
      busy.current = false;
    }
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

  const again = () => {
    setValues({ timezone: values.timezone });
    setSent(undefined);
    setMore(false);
    setPhase("form");
  };

  if (phase === "sent" && sent) return <EnquirySent sent={sent} onAgain={again} />;
  const sending = phase === "sending";

  return (
    <form ref={form} onSubmit={submit} noValidate aria-busy={sending}>
      <fieldset disabled={sending} className="grid min-w-0 grid-cols-1 gap-3 transition-opacity duration-300 disabled:opacity-70 sm:grid-cols-2">
        {/* Left empty by people; bots that fill every field give themselves away. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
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
          <p className="min-w-44 max-w-xs flex-1 text-xs text-muted">{PRIVACY_NOTE}</p>
          <Button
            type="submit"
            variant="dark"
            size="lg"
            disabled={sending}
            icon={sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
          >
            <span key={phase}>{sending ? "Submitting your enquiry..." : "Submit Enquiry"}</span>
          </Button>
          <span role="status" className="sr-only">
            {sending ? "Submitting your enquiry..." : ""}
          </span>
        </div>
        {failed && !sending && (
          <div ref={problem} tabIndex={-1} role="alert" className="rounded-2xl border border-[#c2410c]/40 bg-white p-4 text-[15px] outline-none sm:col-span-2">
            <p className="font-bold">We couldn&apos;t submit your enquiry right now.</p>
            <p className="mt-1">
              Please try again. Your details are still here. You can also call{" "}
              <a href={bea.phoneHref} className="whitespace-nowrap underline underline-offset-4">
                {bea.phoneDisplay}
              </a>
              .
            </p>
          </div>
        )}
      </fieldset>
    </form>
  );
}
