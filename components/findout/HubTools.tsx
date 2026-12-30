"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { findGuide } from "@/lib/discovery/data/guides";
import { findInstitution } from "@/lib/discovery/data/institutions";
import { scholarships } from "@/lib/discovery/data/scholarships";
import { educationOptions, fieldOptions } from "@/lib/discovery/profile";
import { feeText, money } from "@/lib/discovery/rates";
import { roadmap } from "@/lib/discovery/roadmap";
import { searchProgrammes } from "@/lib/discovery/search";
import { setProfile, useDiscovery } from "@/lib/discovery/store";
import { destinations } from "@/lib/site";
import Flag from "../Flag";
import Chips from "./Chips";

const title = "text-3xl font-bold leading-[1.02] sm:text-4xl";
const count = (n: number) => `${n} ${n === 1 ? "course" : "courses"} listed`;
const go = "inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-2 underline-offset-[6px]";

/** The eight tools. Each one shows a working piece of itself, so none of them needs explaining. */
export default function HubTools() {
  const router = useRouter();
  const state = useDiscovery();
  const [q, setQ] = useState("");
  const [tuition, setTuition] = useState(9500);
  const living = findGuide("finland")!.living!;
  const stages = roadmap(state);
  const next = stages.find((s) => s.state === "recommended");
  const pair = (state.compare.length > 1 ? state.compare.slice(0, 2) : ["seamk", "humak"]).map((s) => findInstitution(s)!);
  const others = destinations.filter((d) => d.slug !== "finland");

  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-16 md:grid-cols-12 md:gap-y-5">
      {/* 1. Universities: search straight away */}
      <section className="flex flex-col justify-between gap-10 bg-ink p-6 text-paper sm:p-10 md:col-span-7 md:min-h-[400px]">
        <div>
          <h3 className={title}>Find My University</h3>
          <p className="mt-3 max-w-md text-paper/75">Search by name, city or subject, then keep the ones you like.</p>
        </div>
        <form role="search" onSubmit={(e) => { e.preventDefault(); router.push(`/find-out/universities${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); }} className="flex h-16 items-center bg-paper pl-5 pr-2 text-ink focus-within:outline-3 focus-within:outline-sun">
          <Search className="size-5 shrink-0 text-muted" />
          <label htmlFor="hub-q" className="sr-only">Search universities</label>
          <input id="hub-q" type="search" value={q} maxLength={80} onChange={(e) => setQ(e.target.value)} placeholder="Try nursing or Helsinki" className="h-full min-w-0 flex-1 bg-transparent px-3 text-lg !outline-none" />
          <button type="submit" className="h-12 bg-sun px-5 font-semibold transition-colors hover:bg-sun-deep">Search</button>
        </form>
      </section>

      {/* 2. Destinations: one photo, all the flags */}
      <section className="flex flex-col md:col-span-5">
        <Link href="/find-out/destinations/finland" data-label="Finland" className="group relative block min-h-60 flex-1 overflow-hidden">
          <Image src="/images/destinations/finland.webp" alt="" fill sizes="(width < 768px) 100vw, 500px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <span className="absolute inset-x-6 bottom-5 text-paper"><span className="block text-3xl font-bold tracking-tight">Finland</span><span className="block text-paper/85">Read the country guide</span></span>
        </Link>
        <div className="pt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <h3 className="text-2xl font-bold">Find My Destination</h3>
            <Link href="/find-out/destinations" data-label="Destinations" className={clsx(go, "decoration-sun-deep")}>All {destinations.length}</Link>
          </div>
          <ul className="mt-2 flex flex-wrap gap-1">
            {others.map((d) => <li key={d.slug}><Link href={`/find-out/destinations/${d.slug}`} data-label={d.country} aria-label={d.country} title={d.country} className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-2"><Flag country={d.country} round size={28} /></Link></li>)}
          </ul>
        </div>
      </section>

      {/* 3. Courses: subjects as large words */}
      <section className="border-t-2 border-ink pt-6 md:col-span-12 md:mt-10">
        <h3 className="text-xl font-bold">Find My Course</h3>
        <ul className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-1 sm:gap-x-9">
          {fieldOptions.map((f) => (
            <li key={f.value}>
              <Link href={`/find-out/courses?field=${f.value}`} data-label="Courses" className="group inline-flex min-h-11 items-start gap-1.5 text-2xl font-bold tracking-tight sm:text-4xl">
                <span className="bg-[linear-gradient(var(--color-sun),var(--color-sun))] bg-[length:0%_0.35em] bg-[position:0_88%] bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_0.35em]">{f.label}</span>
                <span className="mt-1 text-sm font-medium tabular-nums tracking-normal text-muted">{searchProgrammes({ field: f.value }).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Eligibility: the first question */}
      <section className="bg-sun p-6 sm:p-10 md:col-span-6 md:mt-10">
        <h3 className={title}>Check My Eligibility</h3>
        <div className="mt-6"><Chips label="Where are you in your education?" options={educationOptions} value={state.profile.education} onChange={(education) => { setProfile({ education }); if (education) router.push("/find-out/eligibility"); }} /></div>
        <p className="mt-6 text-[15px]">Six short questions, then a clear answer with the reason for each point.</p>
      </section>

      {/* 5. Budget: one slider, one real sum */}
      <section className="flex flex-col justify-between gap-8 ring-1 ring-inset ring-ink/15 p-6 sm:p-10 md:col-span-6 md:mt-10">
        <h3 className={title}>Calculate My Budget</h3>
        <div>
          <label htmlFor="hub-tuition" className="flex justify-between gap-4 text-[15px]"><span>Tuition a year</span><strong className="tabular-nums">{money(tuition)}</strong></label>
          <input id="hub-tuition" type="range" min={0} max={25000} step={500} value={tuition} onChange={(e) => setTuition(Number(e.target.value))} className="mt-3 h-11 w-full accent-ink" />
          <p className="mt-3 text-4xl font-bold leading-none tracking-tight tabular-nums sm:text-5xl">{money(tuition + living.monthly * 12)}</p>
          <p className="mt-2 text-sm leading-snug text-muted">First year with the {money(living.monthly)} a month Finland asks student permit applicants to show. Flights, insurance and fees come on top.</p>
        </div>
        <Link href="/find-out/budget" data-label="Budget" className={clsx(go, "self-start decoration-sun-deep")}>Build my full budget <ArrowUpRight className="size-4" /></Link>
      </section>

      {/* 6. Scholarships: a ledger */}
      <section className="md:col-span-5 md:mt-10 md:pr-8">
        <h3 className={title}>Find Scholarships</h3>
        <ul className="mt-5 border-b border-line">
          {["tiu-reduction", "abo-early", "humak-progress"].map((id) => scholarships.find((s) => s.id === id)!).map((s) => (
            <li key={s.id} className="border-t border-line py-3.5"><strong className="block leading-snug tracking-tight">{s.amount}</strong><span className="text-sm text-muted">{s.by}</span></li>
          ))}
        </ul>
        <Link href="/find-out/scholarships" data-label="Scholarships" className={clsx(go, "mt-4 decoration-sun-deep")}>See all {scholarships.length} <ArrowUpRight className="size-4" /></Link>
      </section>

      {/* 7. Compare: two real columns */}
      <section className="bg-paper-2 p-6 sm:p-10 md:col-span-7 md:mt-10">
        <h3 className={title}>Compare Universities</h3>
        <table className="mt-6 w-full table-fixed border-collapse text-left text-[15px]">
          <thead><tr className="align-bottom">{pair.map((i) => <th key={i.slug} scope="col" className="pb-3 pr-4 text-lg font-bold leading-tight tracking-tight">{i.name}</th>)}</tr></thead>
          <tbody>
            {[(i: (typeof pair)[number]) => i.city ?? i.country, (i: (typeof pair)[number]) => (i.fees[0] ? `${feeText(i.fees[0])} a year` : "Fee not confirmed"), (i: (typeof pair)[number]) => count(searchProgrammes({ institution: i.slug }).length)].map((cell, n) => (
              <tr key={n} className="border-t border-ink/15">{pair.map((i) => <td key={i.slug} className="py-3 pr-4 leading-snug">{cell(i)}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <Link href="/find-out/compare" data-label="Compare" className={clsx(go, "mt-5 decoration-sun-deep")}>Compare up to three <ArrowUpRight className="size-4" /></Link>
      </section>

      {/* 8. Roadmap: the student's own line */}
      <section className="border-t-2 border-ink pt-6 md:col-span-12 md:mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h3 className={title}>Build My Study Roadmap</h3>
          <Link href="/find-out/roadmap" data-label="Roadmap" className={clsx(go, "decoration-sun-deep")}>Open my roadmap <ArrowUpRight className="size-4" /></Link>
        </div>
        <ol aria-label="Roadmap stages" className="mt-8 grid grid-cols-4 gap-y-6 md:grid-cols-8">
          {stages.map((s, n) => (
            <li key={s.id} className="relative pr-3">
              <span aria-hidden className={clsx("absolute left-0 right-0 top-[17px] h-0.5", s.state === "completed" ? "bg-ink" : "bg-ink/15")} />
              <span className={clsx("relative inline-flex size-9 items-center justify-center rounded-full text-sm font-bold tabular-nums", s.state === "completed" ? "bg-ink text-paper" : s.state === "recommended" ? "bg-sun" : "bg-paper ring-2 ring-inset ring-ink/20")}>{n + 1}</span>
              <span className="mt-2.5 block text-[13px] leading-snug max-md:sr-only">{s.title}</span>
            </li>
          ))}
        </ol>
        {next && <p className="mt-5 text-lg md:hidden">Next: <strong>{next.title}</strong></p>}
      </section>
    </div>
  );
}
