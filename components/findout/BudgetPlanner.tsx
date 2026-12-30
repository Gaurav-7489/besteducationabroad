"use client";

import { ArrowRight, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { calculate, emptyBudget, type Budget } from "@/lib/discovery/budget";
import { findGuide } from "@/lib/discovery/data/guides";
import { findInstitution, institutions } from "@/lib/discovery/data/institutions";
import { findProgramme, programmesOf } from "@/lib/discovery/data/programmes";
import { scholarships } from "@/lib/discovery/data/scholarships";
import { feeText, money, toEur } from "@/lib/discovery/rates";
import { programmeFee } from "@/lib/discovery/search";
import { addScenario, MAX_SCENARIOS, removeScenario, setBudget, useDiscovery, useReady } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import type { Fee, Institution } from "@/lib/discovery/types";
import FieldPicker from "../forms/FieldPicker";
import Flag from "../Flag";
import { Button } from "../ui/Button";
import Chips from "./Chips";
import Counsel from "./Counsel";
import { day, levelShort } from "./format";
import NumberField from "./NumberField";
import SourceNote from "./SourceNote";
import { useRates } from "./useRates";

const own = institutions.filter((i) => i.fees.length);

export default function BudgetPlanner() {
  const ready = useReady();
  const { budget, scenarios, profile } = useDiscovery();
  /** The one published fee for the student's level, Bachelor's until they choose. Several course-specific fees are left for them to pick. */
  const usualFee = (i: Institution) => {
    const fees = i.fees.length === 1 ? i.fees : i.fees.filter((f) => f.level === (profile.level ?? "bachelor"));
    return fees.length === 1 ? fees[0] : undefined;
  };
  const rates = useRates();
  const b = budget ?? emptyBudget;
  const [slug, setSlug] = useState("");
  const [grant, setGrant] = useState("");
  const [ownRate, setOwnRate] = useState<number>();
  const [note, setNote] = useState("");
  const [wanted, setWanted] = useState("");
  const tracked = useRef(false);
  const uni = findInstitution(slug);
  const guide = uni && findGuide(uni.destination);

  const set = (patch: Partial<Budget>) => {
    setBudget({ ...b, ...patch });
    if (!tracked.current) track("Budget calculated");
    tracked.current = true;
  };
  const applyFee = (f: Fee) => {
    const eur = toEur(f.amount, f.currency, rates);
    setNote(eur === undefined ? `${feeText(f)} can't be converted without today's rate. Enter it in euros yourself.` : f.max ? `Using the lower end of ${feeText(f)}.` : "");
    if (eur !== undefined) set({ tuition: Math.round(eur) });
  };
  const pick = (s: string) => {
    setSlug(s);
    setNote("");
    setGrant("");
    const i = findInstitution(s);
    const living = i && findGuide(i.destination)?.living;
    const eur = living && toEur(living.monthly, living.currency, rates);
    const patch: Partial<Budget> = { tuition: undefined, scholarship: undefined, published: eur ? Math.round(eur) : undefined, mode: eur ? "published" : "own" };
    const usual = i && usualFee(i);
    const t = usual && toEur(usual.amount, usual.currency, rates);
    if (t) patch.tuition = Math.round(t);
    set(patch);
  };

  // Links from a course or scholarship arrive with the choice already made. Wait for the rate, since the fee may need converting.
  useEffect(() => {
    if (!ready || rates === undefined || wanted) return;
    const q = new URLSearchParams(window.location.search);
    const p = findProgramme(q.get("programme") ?? "");
    const s = scholarships.find((x) => x.id === q.get("scholarship"));
    const i = findInstitution(p?.institution ?? q.get("university") ?? s?.institutions[0] ?? "");
    setWanted("done");
    if (!i) return;
    setSlug(i.slug);
    const fee = p ? programmeFee(p) : usualFee(i);
    const tuition = fee && toEur(fee.amount, fee.currency, rates);
    const living = findGuide(i.destination)?.living;
    const month = living && toEur(living.monthly, living.currency, rates);
    const patch: Partial<Budget> = { tuition: tuition && Math.round(tuition), published: month && Math.round(month), mode: month ? "published" : "own", scholarship: undefined };
    if (p?.years) patch.years = p.years;
    if (s?.saving) {
      setGrant(s.id);
      Object.assign(patch, { scholarship: s.saving.percent ?? s.saving.amount, scholarshipKind: s.saving.percent ? "percent" : "amount", scholarshipWhen: s.saving.when });
    }
    setBudget({ ...b, ...patch });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, rates]);

  const t = useMemo(() => calculate(b), [b]);
  const inr = rates?.perEur.INR ?? ownRate;
  const rupees = (eur: number) => (inr ? money(eur * inr, "INR") : undefined);
  const grants = scholarships.filter((s) => s.saving && s.institutions.includes(slug));
  const biggest = Math.max(...t.lines.map((l) => l.first), 1);
  const nothing = t.total === 0 && t.saved === 0;

  if (!ready) return <div aria-busy className="container-x min-h-[60vh] pb-28 pt-12"><p className="text-muted">Loading your budget</p></div>;

  const Pair = ({ eur, className }: { eur: number; className?: string }) => (
    <span className={className}><span className="block tabular-nums">{money(eur)}</span>{rupees(eur) && <span className="block text-[0.5em] font-medium leading-snug tracking-normal opacity-70 tabular-nums">{rupees(eur)}</span>}</span>
  );

  return (
    <div className="container-x pb-28 pt-10">
      <div className="grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="min-w-0 space-y-10 lg:col-span-7">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Tuition</h2>
            <FieldPicker label="Fill in from a university (optional)" searchable options={own.map((i) => ({ value: i.slug, label: i.name, hint: i.country, visual: <Flag country={i.country} round size={24} /> }))} value={slug} onChange={pick} />
            {uni && uni.fees.length > 0 && (
              <div className="space-y-2 bg-paper-2 p-4">
                <p className="text-sm font-medium">Published by the university</p>
                {uni.fees.map((f) => (
                  <div key={`${f.level}${f.label}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <span className="min-w-0 text-[15px]">{f.label ?? levelShort[f.level]}: <strong className="tabular-nums">{feeText(f)}</strong> a year<SourceNote source={f.source} /></span>
                    <button type="button" onClick={() => applyFee(f)} className="min-h-11 text-sm font-medium underline underline-offset-4">Use this</button>
                  </div>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <NumberField label="Tuition a year" prefix="€" value={b.tuition} onChange={(tuition) => set({ tuition })} hint={note} />
              <NumberField label="Length in years" value={b.years} min={0.5} max={6} onChange={(years) => years && set({ years })} hint="Use 3.5 for three and a half years." />
            </div>
          </section>

          <section className="space-y-5 border-t border-line pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">Living costs a month</h2>
              <Chips label="How to count living costs" hideLabel clearable={false} options={[{ value: "published", label: "Published figure" }, { value: "own", label: "My own figures" }]} value={b.mode} onChange={(mode) => mode && set({ mode })} />
            </div>
            {b.mode === "published" ? (
              guide?.living ? (
                <div className="bg-paper-2 p-4">
                  <p className="text-3xl font-bold tabular-nums">{b.published === undefined ? "Can't convert today" : money(b.published)}</p>
                  <p className="mt-2 text-[15px] leading-relaxed">{guide.living.text}</p>
                  <SourceNote source={guide.living.source} className="mt-1.5" />
                </div>
              ) : b.published !== undefined && !uni ? (
                <p className="bg-paper-2 p-4">Using {money(b.published)} a month, saved from your last visit.</p>
              ) : (
                <p className="bg-paper-2 p-4">{uni ? `We have no confirmed figure for ${uni.country}. Choose "My own figures" and add yours.` : "Choose a university above to use the figure published for its country, or add your own."}</p>
              )
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumberField label="Accommodation" prefix="€" value={b.housing} onChange={(housing) => set({ housing })} />
                <NumberField label="Food" prefix="€" value={b.food} onChange={(food) => set({ food })} />
                <NumberField label="Local transport" prefix="€" value={b.transport} onChange={(transport) => set({ transport })} />
                <NumberField label="Personal expenses" prefix="€" value={b.personal} onChange={(personal) => set({ personal })} />
              </div>
            )}
            <NumberField className="sm:w-1/2 sm:pr-2" label="Months abroad each year" value={b.months} min={1} max={12} onChange={(months) => months && set({ months: Math.round(months) })} />
          </section>

          <section className="space-y-5 border-t border-line pt-8">
            <h2 className="text-2xl font-bold">Other costs</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <NumberField label="Insurance a year" prefix="€" value={b.insurance} onChange={(insurance) => set({ insurance })} />
              <NumberField label="Flights and travel a year" prefix="€" value={b.travel} onChange={(travel) => set({ travel })} />
              <NumberField label="Application and visa, once" prefix="€" value={b.application} onChange={(application) => set({ application })} hint={uni?.country === "Finland" ? "Finland's application fee is €100." : undefined} />
            </div>
          </section>

          <section className="space-y-5 border-t border-line pt-8">
            <h2 className="text-2xl font-bold">Scholarship, if you get one</h2>
            {grants.length > 0 && (
              <Chips label="Offered here" options={grants.map((s) => ({ value: s.id, label: `${s.name}: ${s.amount}` }))} value={grant} onChange={(id) => {
                setGrant(id ?? "");
                const s = grants.find((x) => x.id === id)?.saving;
                set(s ? { scholarship: s.percent ?? s.amount, scholarshipKind: s.percent ? "percent" : "amount", scholarshipWhen: s.when } : { scholarship: undefined });
              }} />
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <NumberField label={b.scholarshipKind === "percent" ? "Percent off tuition" : "Amount off tuition a year"} prefix={b.scholarshipKind === "percent" ? undefined : "€"} max={b.scholarshipKind === "percent" ? 100 : 1e7} value={b.scholarship} onChange={(scholarship) => set({ scholarship })} />
              <FieldPicker className="sm:mt-7" label="Applies to" options={[{ value: "every", label: "Every year" }, { value: "first", label: "First year only" }, { value: "first-two", label: "First two years" }, { value: "later", label: "From the second year" }]} value={b.scholarshipWhen} onChange={(v) => set({ scholarshipWhen: v as Budget["scholarshipWhen"] })} />
            </div>
            <Chips label="Counted as" clearable={false} options={[{ value: "percent", label: "Percent" }, { value: "amount", label: "Euro amount" }]} value={b.scholarshipKind} onChange={(k) => k && set({ scholarshipKind: k, scholarship: undefined })} />
            <p className="text-sm text-muted">Plan without a scholarship first. None is certain until you have it in writing.</p>
          </section>
        </div>

        <div className="lg:col-span-5">
          <section aria-label="Your estimate" className="bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-base font-medium tracking-normal text-paper/70">First year</h2>
            <p aria-live="polite" className="mt-2 text-5xl font-bold leading-none tracking-tight text-sun"><Pair eur={t.firstYear} /></p>
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
              {([["Living a month", t.monthlyLiving], ["Each later year", b.years > 1 ? t.recurring : undefined], [`All ${b.years} ${b.years === 1 ? "year" : "years"}`, t.total]] as const).map(([k, v]) => (
                <div key={k} className="min-w-0"><dt className="text-[13px] leading-tight text-paper/70">{k}</dt><dd className="mt-1.5 break-words text-lg font-bold sm:text-xl">{v === undefined ? "None" : <Pair eur={v} className="[&>span+span]:text-[13px]" />}</dd></div>
              ))}
            </dl>

            <h3 className="mt-7 text-sm font-medium tracking-normal text-paper/70">Where the first year goes</h3>
            <ul className="mt-3 space-y-3">
              {t.lines.map((l) => (
                <li key={l.key}>
                  <div className="flex justify-between gap-4 text-[15px]"><span>{l.label}</span><span className="tabular-nums">{l.missing ? <span className="text-paper/60">Not added</span> : money(l.first)}</span></div>
                  <div aria-hidden className="mt-1.5 h-1.5 bg-white/10"><div className="h-full origin-left bg-paper transition-transform duration-500 ease-out-expo" style={{ transform: `scaleX(${l.first / biggest})` }} /></div>
                </li>
              ))}
              {t.saved > 0 && <li className="flex justify-between gap-4 border-t border-white/15 pt-3 text-[15px] text-sun"><span>Scholarship, whole degree</span><span className="tabular-nums">−{money(t.saved)}</span></li>}
            </ul>

            {t.missing.length > 0 && !nothing && <p className="mt-5 text-[15px] leading-snug text-sun">Not in this total: {t.missing.join(", ").toLowerCase()}.</p>}

            <div className="mt-6 border-t border-white/15 pt-4 text-[13px] leading-snug text-paper/70">
              {rates ? <>€1 = ₹{rates.perEur.INR!.toFixed(2)}. {rates.source}, {day(rates.date)}. Your bank&apos;s rate will differ.</>
                : rates === undefined ? "Getting today's exchange rate"
                : <div className="text-ink [&_label]:text-paper"><NumberField label="Rupees for one euro" prefix="₹" value={ownRate} min={1} max={1000} onChange={setOwnRate} /><p className="mt-2 text-paper/70">{ownRate ? "Using the rate you entered." : "Today's published rate isn't available. Add one to see rupees."}</p></div>}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="sun" disabled={nothing || scenarios.length >= MAX_SCENARIOS} icon={<ArrowRight className="size-4" />} onClick={() => addScenario(uni ? uni.name : `Plan ${scenarios.length + 1}`, b)}>Save to compare</Button>
              <Counsel label="Review my education budget" variant="outline-light" topic="Scholarships and funding" ask="please review my education budget." lines={[...(uni ? [`University: ${uni.name}`] : []), `First year: ${money(t.firstYear)}`, `Whole degree (${b.years} years): ${money(t.total)}`, ...(t.missing.length ? [`Not added yet: ${t.missing.join(", ")}`] : [])]} />
            </div>
            <button type="button" onClick={() => { setBudget(emptyBudget); setSlug(""); setGrant(""); setNote(""); }} className="mt-4 min-h-11 text-sm font-medium underline underline-offset-4">Start again</button>
          </section>
        </div>
      </div>

      {scenarios.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-bold">Your saved plans</h2>
          <div className="-mx-5 mt-6 overflow-x-auto px-5" tabIndex={0} role="region" aria-label="Saved plans">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead><tr className="align-bottom"><th className="py-3 pr-4 text-sm font-medium text-muted">Cost</th>{scenarios.map((s, i) => (
                <th key={i} scope="col" className="py-3 pr-4 text-lg font-bold">{s.name}<button type="button" aria-label={`Delete plan ${s.name}`} onClick={() => removeScenario(i)} className="ml-1 inline-flex size-11 items-center justify-center rounded-full align-middle hover:bg-paper-2"><Trash2 className="size-4" /></button></th>
              ))}</tr></thead>
              <tbody>
                {([["Living a month", "monthlyLiving"], ["First year", "firstYear"], ["Each later year", "recurring"], ["Whole degree", "total"], ["Scholarship", "saved"]] as const).map(([label, k]) => (
                  <tr key={k} className="border-t border-line"><th scope="row" className="py-3.5 pr-4 text-[15px] font-medium text-muted">{label}</th>{scenarios.map((s, i) => <td key={i} className="py-3.5 pr-4 font-semibold tabular-nums">{money(calculate(s.budget)[k])}</td>)}</tr>
                ))}
                <tr className="border-t border-line"><th scope="row" className="py-3.5 pr-4 text-[15px] font-medium text-muted">Length</th>{scenarios.map((s, i) => <td key={i} className="py-3.5 pr-4">{s.budget.years} years</td>)}</tr>
                <tr className="border-t border-line align-top"><th scope="row" className="py-3.5 pr-4 text-[15px] font-medium text-muted">Not added</th>{scenarios.map((s, i) => <td key={i} className="py-3.5 pr-4 text-sm text-muted">{calculate(s.budget).missing.join(", ") || "Nothing"}</td>)}</tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
