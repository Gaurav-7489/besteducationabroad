"use client";

import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { fieldOptions, levelOptions } from "@/lib/discovery/profile";
import { feeText } from "@/lib/discovery/rates";
import { programmeFee, searchProgrammes, windowState } from "@/lib/discovery/search";
import { toggleCourse, useDiscovery } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import type { FieldKey, Level } from "@/lib/discovery/types";
import FieldPicker from "../forms/FieldPicker";
import { Button } from "../ui/Button";
import Chips from "./Chips";
import Counsel from "./Counsel";
import { levelShort, windowText } from "./format";
import { destinationPicks } from "./ProfileForm";
import SourceNote from "./SourceNote";
import { useUrlFilters } from "./useUrlFilters";

const keys = ["field", "level", "destination", "institution", "q"] as const;
const Unknown = () => <span className="text-muted">Not confirmed, ask BEA</span>;

export function CourseDetails({ p }: { p: ReturnType<typeof searchProgrammes>[number] }) {
  const { courses } = useDiscovery();
  const fee = programmeFee(p);
  const rules = p.at.rules.find((r) => r.level === p.level);
  const live = p.at.windows.filter((w) => windowState(w) !== "closed");
  const picked = courses.includes(p.id);
  return (
    <div className="pb-7">
      {p.note && <p className="max-w-2xl">{p.note}</p>}
      <dl className="mt-5 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
        {[
          ["Qualification", levelOptions.find((o) => o.value === p.level)!.label],
          ["Length", p.years || p.credits ? [p.years && `${p.years} ${p.years === 1 ? "year" : "years"}`, p.credits && `${p.credits} ECTS credits`].filter(Boolean).join(", ") : <Unknown key="l" />],
          ["Campus", p.city ?? p.at.city ?? <Unknown key="c" />],
          ["Applications", live.length ? live.map((w) => <span key={w.name} className="block">{w.name}: {windowText(w)}<SourceNote source={w.source} /></span>) : <Unknown key="a" />],
          ["Tuition", fee ? <span key="f">{feeText(fee)} a year{fee.note && <span className="block text-sm text-muted">{fee.note}</span>}<SourceNote source={fee.source} /></span> : p.at.fees.some((x) => x.level === p.level) ? <span key="f" className="text-muted">Depends on the course. See the university&apos;s page.</span> : <Unknown key="f" />],
          ["Entry", rules ? <span key="e">{rules.text} {rules.englishText}<SourceNote source={rules.source} /></span> : <Unknown key="e" />],
        ].map(([k, v]) => (
          <div key={k as string}>
            <dt className="text-sm text-muted">{k}</dt>
            <dd className="mt-0.5 leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
      {p.source && <SourceNote source={p.source} className="mt-5" />}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button href={`/find-out/eligibility?university=${p.institution}&programme=${p.id}`}>Check my eligibility</Button>
        <Button href={`/find-out/budget?university=${p.institution}&programme=${p.id}`} variant="outline">Work out the cost</Button>
        <button type="button" aria-pressed={picked} onClick={() => toggleCourse(p.id)} className={clsx("min-h-12 rounded-full px-5 text-[15px] font-medium ring-1 ring-inset", picked ? "bg-sun ring-sun" : "ring-ink/20 hover:ring-ink")}>{picked ? "In my plan" : "Add to my plan"}</button>
      </div>
    </div>
  );
}

export default function CourseFinder() {
  const { filters: f, set, clear } = useUrlFilters(keys, (p) => ({ field: p.field, level: p.level, destination: p.destination }));
  const [open, setOpen] = useState<string>();
  const list = searchProgrammes({ ...f, field: f.field as FieldKey, level: f.level as Level });
  const count = (field?: FieldKey) => searchProgrammes({ ...f, level: f.level as Level, field }).length;

  return (
    <div className="container-x grid grid-cols-1 gap-x-14 gap-y-8 pb-28 pt-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <fieldset className="min-w-0 lg:sticky lg:top-28">
          <legend className="sr-only">Field of study</legend>
          {/* Phones: one swipeable line. Larger screens: a big index of subjects. */}
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:px-0">
            {[{ value: "", label: "All fields" }, ...fieldOptions].map((o) => {
              const on = (f.field ?? "") === o.value;
              return (
                <button key={o.value} type="button" aria-pressed={on} onClick={() => set({ field: o.value })}
                  className={clsx("flex shrink-0 items-baseline gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-left text-[15px] font-medium transition-colors lg:w-full lg:justify-between lg:rounded-none lg:border-t lg:border-line lg:px-0 lg:py-3 lg:text-[1.65rem] lg:font-bold lg:tracking-tight",
                    on ? "bg-ink text-paper lg:bg-transparent lg:text-ink" : "bg-white ring-1 ring-ink/15 lg:bg-transparent lg:text-ink/45 lg:ring-0 lg:hover:text-ink")}>
                  <span className={clsx(on && "lg:bg-[linear-gradient(var(--color-sun),var(--color-sun))] lg:bg-[length:100%_0.35em] lg:bg-[position:0_90%] lg:bg-no-repeat")}>{o.label}</span>
                  <span className="text-sm font-medium tabular-nums opacity-70">{count((o.value || undefined) as FieldKey)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="min-w-0 lg:col-span-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex h-14 items-center gap-3 rounded-2xl bg-white px-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-ink">
            <Search className="size-5 text-muted" />
            <span className="sr-only">Search courses</span>
            <input type="search" value={f.q ?? ""} maxLength={80} onChange={(e) => set({ q: e.target.value })} placeholder="Course or university" className="w-full min-w-0 bg-transparent text-base !outline-none" />
          </label>
          <FieldPicker label="Destination" options={destinationPicks} searchable value={f.destination ?? ""} onChange={(destination) => set({ destination })} />
        </div>
        <div className="mt-4"><Chips label="Degree" hideLabel options={levelOptions.map((o) => ({ value: o.value, label: o.short! }))} value={f.level as Level} onChange={(level) => set({ level })} /></div>

        <p role="status" className="mt-6 font-medium tabular-nums">{list.length} {list.length === 1 ? "course" : "courses"}</p>
        <ul className="mt-3 border-b border-line">
          {list.map((p) => {
            const on = open === p.id;
            return (
              <li key={p.id} className="border-t border-line">
                <h2 className="tracking-normal">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => {
                      setOpen(on ? undefined : p.id);
                      if (!on) track("Programme viewed", { programme: p.id });
                    }}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-xl font-bold leading-tight tracking-tight">{p.title}</span>
                      <span className="mt-1.5 block text-[15px] font-normal leading-snug text-muted">{levelShort[p.level]} at {p.at.name}, {p.at.country}</span>
                      {p.status === "bea" && <span className="mt-1.5 block text-[13px] font-medium leading-snug text-[#8a5a00]">Listed by BEA, exact title to be confirmed</span>}
                    </span>
                    <ChevronDown className={clsx("size-5 shrink-0 transition-transform duration-300", on && "rotate-180")} />
                  </button>
                </h2>
                {on && <CourseDetails p={p} />}
              </li>
            );
          })}
        </ul>
        {list.length === 0 && (
          <div className="border-b border-line py-10">
            <p className="text-2xl font-bold tracking-tight">No course listed for this yet</p>
            <p className="mt-2 text-muted">BEA may know one. Clear the filters, or ask.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={clear} icon={false}>Clear filters</Button>
              <Counsel label="Ask about a course" variant="outline" topic="University and programme selection" ask="I'm looking for a course that isn't listed on your site." lines={f.q ? [`Course: ${f.q}`] : []} />
            </div>
          </div>
        )}
        <p className="mt-8 text-[15px] text-muted">Looking for a university instead? <Link href="/find-out/universities" className="font-medium text-ink underline underline-offset-4">Open the university finder</Link></p>
      </div>
    </div>
  );
}
