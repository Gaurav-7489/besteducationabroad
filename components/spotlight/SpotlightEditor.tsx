"use client";

import Image from "next/image";
import * as motion from "motion/react-m";
import { ImagePlus, Lock, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { countryColour, defaultSpotlight, limits, spotlightCountries, spotlightIcons, type Spotlight, type SpotlightIcon } from "@/lib/spotlight/content";
import FieldPicker from "../forms/FieldPicker";
import { Input } from "../forms/Field";
import Flag from "../Flag";
import { Button } from "../ui/Button";
import { useDialog } from "../ui/useDialog";

const iconNames: Record<SpotlightIcon, string> = {
  cog: "Gear", cpu: "Computer chip", bot: "Robot", zap: "Electricity", leaf: "Leaf", hardhat: "Construction",
  briefcase: "Business", heart: "Healthcare", plane: "Travel", palette: "Arts", book: "Study", award: "Award",
};
const FILE_LIMIT = 20 * 1024 * 1024;

/** Shrinks a photo in the browser so a phone picture uploads fast and the page stays light. */
async function shrink(file: File, maxSide: number): Promise<string> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Choose a JPG, PNG or WebP image.");
  if (file.size > FILE_LIMIT) throw new Error("That image is over 20 MB. Choose a smaller one.");
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("That image couldn't be opened. Try another file.");
  });
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const webp = canvas.toDataURL("image/webp", 0.82);
  // Older Safari can't write WebP and silently returns PNG, which would be far larger.
  return webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", 0.85);
}

function ImageField({ label, hint, value, onChange, maxSide }: { label: string; hint: string; value: string; onChange: (v: string) => void; maxSide: number }) {
  const file = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-line">
      <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-xl bg-paper-2">
        {value ? <Image src={value} alt="" fill sizes="80px" className="object-cover" /> : <ImagePlus className="absolute inset-0 m-auto size-6 text-muted" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{label}</p>
        <p className="text-sm text-muted">{hint}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" onClick={() => file.current?.click()} className="min-h-11 rounded-full bg-ink px-4 text-sm font-medium text-paper">
            {value ? "Replace image" : "Upload image"}
          </button>
          {value && (
            <button type="button" onClick={() => onChange("")} className="min-h-11 rounded-full px-3 text-sm font-medium underline underline-offset-4">
              Remove
            </button>
          )}
        </div>
        {error && <p role="alert" className="mt-1 text-sm font-medium text-[#c2410c]">{error}</p>}
        <input
          ref={file}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          tabIndex={-1}
          aria-label={label}
          className="sr-only"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            try {
              onChange(await shrink(f, maxSide));
              setError("");
            } catch (err) {
              setError((err as Error).message);
            }
          }}
        />
      </div>
    </div>
  );
}

export default function SpotlightEditor({ current, onClose, onSaved }: { current: Spotlight; onClose: () => void; onSaved: (c: Spotlight) => void }) {
  const [password, setPassword] = useState("");
  const [draft, setDraft] = useState<Spotlight | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  useDialog(panel, true, onClose);
  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  const send = async (content?: Spotlight) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/spotlight", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password, content }) });
      const data = await res.json().catch(() => ({ error: "Something went wrong. Try again." }));
      if (!res.ok) throw new Error(data.error);
      return data.content as Spotlight;
    } catch (e) {
      setError(e instanceof TypeError ? "No connection. Check your internet and try again." : (e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const set = (patch: Partial<Spotlight>) => {
    setSaved(false);
    setDraft((d) => d && { ...d, ...patch });
  };
  const text = (k: "label" | "title" | "highlight" | "intro" | "keyword" | "posterAlt", label: string, hint?: string) =>
    draft && <Input name={k} label={label} hint={hint} value={draft[k]} maxLength={limits[k]} onChange={(e) => set({ [k]: k === "keyword" ? e.target.value.toUpperCase() : e.target.value })} />;

  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[84] flex items-end justify-center text-ink sm:items-center sm:p-5">
      <div aria-hidden onClick={draft ? undefined : onClose} className="absolute inset-0 bg-ink/65" />
      <motion.div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal
        aria-labelledby="spotlight-editor"
        data-lenis-prevent
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        className={`relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl outline-none sm:rounded-[32px] ${draft ? "sm:max-w-2xl" : "sm:max-w-md"}`}
      >
        <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5 sm:px-8 sm:pt-7">
          <h2 id="spotlight-editor" className="text-2xl font-bold">{draft ? "This week's country" : "Staff sign-in"}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-2">
            <X className="size-5" />
          </button>
        </div>

        {!draft ? (
          <form
            className="space-y-4 px-5 pb-7 sm:px-8 sm:pb-8"
            onSubmit={async (e) => {
              e.preventDefault();
              const live = await send();
              if (live) setDraft(live);
            }}
          >
            <p className="text-muted">Enter the BEA password to change the featured country.</p>
            <Input name="password" type="password" label="Password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} error={error} />
            <Button type="submit" icon={<Lock className="size-4" />} disabled={busy}>{busy ? "Checking" : "Continue"}</Button>
          </form>
        ) : (
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={async (e) => {
              e.preventDefault();
              const done = await send(draft);
              if (done) {
                setDraft(done);
                onSaved(done);
                setSaved(true);
              }
            }}
          >
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 pb-5 sm:px-8" data-lenis-prevent>
              <FieldPicker
                label="Country (sets the colour and flag)"
                searchable
                value={draft.country}
                options={spotlightCountries.map((c) => ({ value: c, label: c, visual: <Flag country={c} round size={24} /> }))}
                onChange={(country) => {
                  if (country === draft.country) return;
                  // Swap the old country's name in the texts and drop its pictures, so nothing from last week is left behind.
                  const swap = (s: string) => s.replaceAll(draft.country, country).replaceAll(draft.country.toUpperCase(), country.toUpperCase());
                  set({ country, label: swap(draft.label), title: swap(draft.title), highlight: swap(draft.highlight), intro: swap(draft.intro), keyword: country.toUpperCase(), poster: "", posterAlt: "", background: "" });
                }}
              />
              <div className="flex items-center gap-3 rounded-2xl p-4 text-sm text-white" style={{ background: countryColour[draft.country] }}>
                <Flag country={draft.country} round size={28} />
                <span className="min-w-0">
                  <span className="block font-bold">{draft.title || "Headline"}</span>
                  <span className="block text-sun">{draft.highlight}</span>
                </span>
              </div>
              {text("label", "Small label at the top")}
              {text("title", "Headline")}
              {text("highlight", "Headline, second part (yellow)")}
              {text("intro", "Line under the headline")}
              {text("keyword", "WhatsApp word", "Students send this word to BEA on WhatsApp.")}

              <fieldset className="space-y-2">
                <legend className="mb-2 font-medium">Subjects ({draft.fields.length} of {limits.fields})</legend>
                {draft.fields.map((f, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <label className="shrink-0">
                      <span className="sr-only">Icon for subject {i + 1}</span>
                      <select
                        value={f.icon}
                        onChange={(e) => set({ fields: draft.fields.map((x, k) => (k === i ? { ...x, icon: e.target.value as SpotlightIcon } : x)) })}
                        className="h-[58px] w-28 rounded-2xl border border-line bg-white/70 px-3 text-base sm:w-36 sm:text-[15px]"
                      >
                        {spotlightIcons.map((n) => <option key={n} value={n}>{iconNames[n]}</option>)}
                      </select>
                    </label>
                    <Input className="min-w-0 flex-1" name={`field-${i}`} label={`Subject ${i + 1}`} value={f.label} maxLength={limits.field} onChange={(e) => set({ fields: draft.fields.map((x, k) => (k === i ? { ...x, label: e.target.value } : x)) })} />
                    <button type="button" aria-label={`Remove subject ${i + 1}`} onClick={() => set({ fields: draft.fields.filter((_, k) => k !== i) })} className="mt-1.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-paper-2">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ))}
                {draft.fields.length < limits.fields && (
                  <button type="button" onClick={() => set({ fields: [...draft.fields, { icon: "book", label: "" }] })} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 ring-ink/20">
                    <Plus className="size-4" /> Add subject
                  </button>
                )}
              </fieldset>

              <ImageField label="Poster" hint="Tall image, 2:3 works best. Without one, a card is made from the country photo." value={draft.poster} onChange={(poster) => set({ poster })} maxSide={1400} />
              {draft.poster && text("posterAlt", "What the poster says (for screen readers)")}
              <ImageField label="Background photo (optional)" hint="Shown behind the text, tinted in the country colour." value={draft.background} onChange={(background) => set({ background })} maxSide={1800} />
              <button type="button" onClick={() => set(defaultSpotlight)} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">
                <RotateCcw className="size-4" /> Fill in the original Finland panel
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-5 py-4 sm:px-8">
              <Button type="submit" disabled={busy}>{busy ? "Saving" : "Save and publish"}</Button>
              <span role="status" className="text-sm font-medium text-[#2c7a39]">{saved && "Published. Visitors see it now."}</span>
              {error && <span role="alert" className="text-sm font-medium text-[#c2410c]">{error}</span>}
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>,
    document.body,
  );
}
