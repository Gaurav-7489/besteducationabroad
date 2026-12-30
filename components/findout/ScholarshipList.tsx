"use client";

import { findInstitution } from "@/lib/discovery/data/institutions";
import { levelOptions } from "@/lib/discovery/profile";
import { searchScholarships } from "@/lib/discovery/search";
import type { Level } from "@/lib/discovery/types";
import { destinations } from "@/lib/site";
import FieldPicker from "../forms/FieldPicker";
import Flag from "../Flag";
import { Button } from "../ui/Button";
import Chips from "./Chips";
import Counsel from "./Counsel";
import { levelShort } from "./format";
import { destinationPicks } from "./ProfileForm";
import SourceNote from "./SourceNote";
import { useUrlFilters } from "./useUrlFilters";
import Link from "next/link";

const keys = ["destination", "level", "institution"] as const;

export default function ScholarshipList() {
  const { filters: f, set, clear } = useUrlFilters(keys, (p) => ({ destination: p.destination, level: p.level }));
  const list = searchScholarships({ destination: f.destination, level: f.level as Level }, f.institution);
  const filtered = !!(f.destination || f.level || f.institution);
  return (
    <div className="container-x pb-28 pt-10">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
        <FieldPicker className="w-full sm:w-72" label="Destination" searchable options={destinationPicks} value={f.destination ?? ""} onChange={(destination) => set({ destination })} />
        <Chips label="Degree" hideLabel options={levelOptions.slice(0, 2).map((o) => ({ value: o.value, label: o.short! }))} value={f.level as Level} onChange={(level) => set({ level })} />
        {f.institution && <p className="min-h-11 content-center text-[15px]">Only {findInstitution(f.institution)?.name ?? f.institution}</p>}
        {filtered && <button type="button" onClick={clear} className="min-h-11 text-sm font-medium underline underline-offset-4">Show all</button>}
      </div>
      <p role="status" className="mt-8 font-medium">{list.length} {list.length === 1 ? "scholarship or discount" : "scholarships and discounts"}</p>

      <ul className="mt-3 border-b border-line">
        {list.map((s) => {
          const country = destinations.find((d) => d.slug === s.destination)!.country;
          return (
            <li key={s.id} className="grid grid-cols-1 gap-x-10 gap-y-5 border-t border-line py-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-2xl font-bold leading-[1.1] tracking-tight sm:text-3xl">{s.amount}</p>
                <h2 className="mt-3 text-lg font-medium leading-snug tracking-normal">{s.name}</h2>
                <p className="mt-1.5 flex items-center gap-2 text-[15px] text-muted"><Flag country={country} round size={20} /> {s.institutions[0] ? <Link href={`/universities/${s.institutions[0]}`} data-label={s.by} className="underline decoration-ink/25 underline-offset-4">{s.by}</Link> : s.by}</p>
              </div>
              <dl className="grid grid-cols-1 content-start gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-5">
                <div className="sm:col-span-2"><dt className="text-sm text-muted">Who can get it</dt><dd className="mt-0.5 leading-snug">{s.eligibility}</dd></div>
                <div><dt className="text-sm text-muted">Programmes</dt><dd className="mt-0.5">{s.levels.map((l) => levelShort[l]).join(" and ")}</dd></div>
                <div><dt className="text-sm text-muted">Deadline</dt><dd className="mt-0.5">{s.deadline}</dd></div>
                <SourceNote source={s.source} className="sm:col-span-2" />
              </dl>
              <div className="lg:col-span-2 lg:justify-self-end">
                {s.saving && <Button variant="outline" href={`/find-out/budget?scholarship=${s.id}`}>Add to budget</Button>}
              </div>
            </li>
          );
        })}
      </ul>
      {list.length === 0 && (
        <div className="border-b border-line py-12">
          <h2 className="text-3xl font-bold">Nothing confirmed here yet</h2>
          <p className="mt-3 max-w-md text-muted">We only list scholarships we could trace to an official page. A counsellor may know about others.</p>
        </div>
      )}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 bg-paper-2 p-6 sm:p-8">
        <p className="max-w-md text-xl font-bold leading-snug tracking-tight">Want to know which ones you could apply for?</p>
        <Counsel label="Ask about scholarships" topic="Scholarships and funding" ask="which scholarships could I apply for?" />
      </div>
    </div>
  );
}
