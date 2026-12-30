"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { programmesOf } from "@/lib/discovery/data/programmes";
import { destinationOptions, fieldOptions, levelOptions } from "@/lib/discovery/profile";
import { feeText, money, toEur, type Rates } from "@/lib/discovery/rates";
import { scholarshipsOf, searchInstitutions, windowState } from "@/lib/discovery/search";
import type { FieldKey, Institution, Kind, Level } from "@/lib/discovery/types";
import FieldPicker from "../forms/FieldPicker";
import Flag from "../Flag";
import { Button } from "../ui/Button";
import Chips from "./Chips";
import Counsel from "./Counsel";
import { levelShort, relationText, windowText } from "./format";
import { destinationPicks } from "./ProfileForm";
import SaveButtons from "./SaveButtons";
import Sheet from "./Sheet";
import { useRates } from "./useRates";
import { useUrlFilters } from "./useUrlFilters";

const keys = ["q", "destination", "level", "field", "fee", "kind", "scholarship", "open", "list"] as const;
type Key = (typeof keys)[number];
type Values = Partial<Record<Key, string>>;
const kinds: Kind[] = ["University", "University of applied sciences", "College", "Professional institute"];
const fees = [10000, 13000, 18000];

function Filters({ f, set }: { f: Values; set: (p: Values) => void }) {
  return (
    <div className="space-y-6">
      <FieldPicker label="Destination" options={destinationPicks} searchable value={f.destination ?? ""} onChange={(destination) => set({ destination })} />
      <Chips label="Degree" options={levelOptions.map((o) => ({ value: o.value, label: o.short! }))} value={f.level as Level} onChange={(level) => set({ level: level ?? "" })} />
      <FieldPicker label="Field" options={[{ value: "", label: "Any field" }, ...fieldOptions]} value={f.field ?? ""} onChange={(field) => set({ field })} />
      <Chips label="Published tuition a year" options={fees.map((n) => ({ value: String(n), label: `Up to ${money(n)}` }))} value={f.fee} onChange={(fee) => set({ fee: fee ?? "" })} />
      <FieldPicker label="Type" options={[{ value: "", label: "Any type" }, ...kinds.map((k) => ({ value: k, label: k }))]} value={f.kind ?? ""} onChange={(kind) => set({ kind })} />
      <fieldset className="space-y-1">
        <legend className="mb-1 font-medium">Show only</legend>
        {([["scholarship", "Has a scholarship listed"], ["open", "Applications open or opening"]] as const).map(([k, label]) => (
          <label key={k} className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
            <input type="checkbox" checked={f[k] === "1"} onChange={(e) => set({ [k]: e.target.checked ? "1" : "" })} className="size-5 accent-ink" />
            {label}
          </label>
        ))}
      </fieldset>
    </div>
  );
}

const chipText = (k: Key, v: string): string =>
  k === "destination" ? destinationOptions.find((d) => d.value === v)?.label ?? v : k === "level" ? levelShort[v as Level] ?? v : k === "field" ? fieldOptions.find((o) => o.value === v)?.label ?? v
    : k === "fee" ? `Up to ${money(Number(v))}` : k === "scholarship" ? "Scholarship" : k === "open" ? "Applications open or opening" : k === "list" ? (v === "general" ? "General listings" : "BEA's list") : v;

/** What we can say about the fee, or that we can't. */
export function FeeLine({ i, level, rates }: { i: Institution; level?: Level; rates?: Rates | null }) {
  const f = i.fees.find((x) => !level || x.level === level);
  if (!f) return <span className="text-muted">Fee not confirmed</span>;
  const eur = f.currency !== "EUR" && toEur(f.amount, f.currency, rates);
  return (
    <span>
      <span className="font-semibold tabular-nums">{i.fees.filter((x) => x.level === f.level).length > 1 && !f.max ? "From " : ""}{feeText(f)}</span>
      <span className="text-muted"> a year, {levelShort[f.level]}{eur ? ` (about ${money(eur)})` : ""}</span>
    </span>
  );
}

function Row({ i, level, rates }: { i: Institution; level?: Level; rates?: Rates | null }) {
  const own = i.relation !== "general";
  const live = i.windows.find((w) => windowState(w) !== "closed");
  const courses = programmesOf(i.slug).length;
  const grants = scholarshipsOf(i).length;
  return (
    <li className="group grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line py-6 sm:grid-cols-[88px_1fr] xl:grid-cols-[88px_1fr_auto]">
      <div className="flex h-14 w-[88px] items-center">
        {i.logo ? <Image src={`/images/unis/${i.logo}.webp`} alt="" width={88} height={56} className="max-h-14 w-auto object-contain mix-blend-multiply" /> : <Flag country={i.country} size={30} />}
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-tight sm:text-2xl">
          {own ? <Link href={`/universities/${i.slug}`} data-label={i.name} className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-sun-deep">{i.name}</Link> : i.name}
        </h3>
        <p className="mt-1.5 text-[15px] text-muted">
          {[i.city, i.country].filter(Boolean).join(", ")}
          {" · "}
          <span className={i.relation === "recommended" ? "rounded bg-sun/60 px-1.5 py-0.5 font-medium text-ink" : ""}>{relationText[i.relation]}</span>
        </p>
        <p className="mt-3 text-[15px]"><FeeLine i={i} level={level} rates={rates} /></p>
        <p className="mt-1 text-[15px] text-muted">
          {[courses && `${courses} ${courses === 1 ? "course" : "courses"} listed`, grants && `${grants} ${grants === 1 ? "scholarship" : "scholarships"}`, live && windowText(live)].filter(Boolean).join(" · ") || (own ? "Ask BEA for courses and dates" : "Courses and dates are on its own site")}
        </p>
      </div>
      <div className="flex flex-wrap items-start gap-2 sm:col-start-2 xl:col-start-3 xl:w-[250px] xl:flex-col xl:items-end">
        <SaveButtons slug={i.slug} name={i.name} className="xl:justify-end" />
        {own ? (
          <Link href={`/universities/${i.slug}`} data-label={i.name} aria-label={`${i.name}: details and courses`} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-sun-deep decoration-2 underline-offset-4">Details and courses <ArrowUpRight className="size-4" /></Link>
        ) : (
          <a href={i.website} target="_blank" rel="noreferrer" aria-label={`${i.name}: official site`} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-ink/30 underline-offset-4">Official site <ArrowUpRight className="size-4" /></a>
        )}
      </div>
    </li>
  );
}

export default function UniversityFinder() {
  const { filters: f, set, clear } = useUrlFilters(keys, (p) => ({ destination: p.destination, level: p.level, field: p.field }));
  const [sheet, setSheet] = useState(false);
  const rates = useRates();
  const level = levelOptions.some((o) => o.value === f.level) ? (f.level as Level) : undefined;
  const found = useMemo(
    () => searchInstitutions({ q: f.q, destination: f.destination, level, field: f.field as FieldKey, kind: f.kind as Kind, maxFee: f.fee ? Number(f.fee) : undefined, scholarship: f.scholarship === "1", open: f.open === "1", list: f.list as "bea" | "general" }, rates),
    [f, level, rates],
  );
  const own = found.filter((i) => i.relation !== "general");
  const general = found.filter((i) => i.relation === "general");
  const active = keys.filter((k) => k !== "q" && f[k]);

  return (
    <div className="container-x grid grid-cols-1 gap-x-12 pb-28 pt-8 lg:grid-cols-[280px_1fr]">
      <aside aria-label="Filters" className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pb-6 pr-1" data-lenis-prevent><Filters f={f} set={set} /></div>
      </aside>

      <div className="min-w-0">
        <div className="flex gap-2">
          <label className="flex h-14 min-w-0 flex-1 items-center gap-3 rounded-full bg-white px-5 ring-1 ring-ink/20 focus-within:ring-2 focus-within:ring-ink">
            <Search className="size-5 shrink-0 text-muted" />
            <span className="sr-only">Search universities</span>
            <input type="search" value={f.q ?? ""} maxLength={80} onChange={(e) => set({ q: e.target.value })} placeholder="University, city or subject" className="h-full w-full min-w-0 bg-transparent text-base !outline-none [&::-webkit-search-cancel-button]:hidden" />
            {f.q && <button type="button" aria-label="Clear search" onClick={() => set({ q: "" })} className="-mr-2 inline-flex size-9 items-center justify-center rounded-full hover:bg-paper-2"><X className="size-4" /></button>}
          </label>
          <button type="button" onClick={() => setSheet(true)} aria-haspopup="dialog" className="inline-flex h-14 items-center gap-2 rounded-full bg-ink px-5 font-medium text-paper lg:hidden">
            <SlidersHorizontal className="size-4" /> Filter{active.length > 0 && <span className="tabular-nums text-sun">{active.length}</span>}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p role="status" className="mr-2 font-medium tabular-nums">{found.length} {found.length === 1 ? "university" : "universities"}</p>
          {active.map((k) => (
            <button key={k} type="button" onClick={() => set({ [k]: "" })} aria-label={`Remove filter: ${chipText(k, f[k]!)}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-sun/50 px-3 text-sm font-medium hover:bg-sun">
              {chipText(k, f[k]!)} <X className="size-3.5" />
            </button>
          ))}
          {(active.length > 1 || (active.length > 0 && f.q)) && <button type="button" onClick={clear} className="min-h-9 px-2 text-sm font-medium underline underline-offset-4">Clear all</button>}
        </div>
        {f.fee && <p className="mt-3 text-sm text-muted">Universities without a confirmed fee are hidden while you filter by tuition.{rates === null && " So are fees in other currencies, because today's exchange rate isn't available."}</p>}

        {own.length > 0 && <ul className="mt-6 border-b border-line">{own.map((i) => <Row key={i.slug} i={i} level={level} rates={rates} />)}</ul>}

        {general.length > 0 && (
          <section className="mt-14">
            <h2 className="text-3xl font-bold">General listings</h2>
            <p className="mt-3 max-w-xl text-muted">Well-known universities to help you look further. BEA hasn&apos;t confirmed their fees, courses or entry rules, and a listing here doesn&apos;t mean BEA works with them.</p>
            <ul className="mt-6 border-b border-line">{general.map((i) => <Row key={i.slug} i={i} level={level} rates={rates} />)}</ul>
          </section>
        )}

        {found.length === 0 && (
          <div className="mt-8 border-y border-line py-12">
            <h2 className="text-3xl font-bold">No match yet</h2>
            <p className="mt-3 max-w-md text-muted">Try fewer filters, or tell BEA what you are looking for. Counsellors know options that aren&apos;t listed here.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={clear} icon={false}>Clear filters</Button>
              <Counsel label="Ask a counsellor" variant="outline" topic="University and programme selection" ask="I couldn't find a matching university on your site. Can you suggest some?" lines={[f.q && `Searched for: ${f.q}`, ...active.map((k) => chipText(k, f[k]!))].filter((x): x is string => !!x)} />
            </div>
          </div>
        )}

        {found.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 bg-paper-2 p-6 sm:p-8">
            <p className="max-w-md text-xl font-bold leading-snug tracking-tight">Not sure which of these fit your marks?</p>
            <Button href="/find-out/eligibility">Check my eligibility</Button>
          </div>
        )}
      </div>

      <Sheet open={sheet} onClose={() => setSheet(false)} title="Filter" footer={<div className="flex items-center justify-between"><button type="button" onClick={clear} className="min-h-11 text-sm font-medium underline underline-offset-4">Clear all</button><Button onClick={() => setSheet(false)} icon={false}>{`Show ${found.length}`}</Button></div>}>
        <div className="pt-3"><Filters f={f} set={set} /></div>
      </Sheet>
    </div>
  );
}
