"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { findGuide } from "@/lib/discovery/data/guides";
import { findInstitution, institutions } from "@/lib/discovery/data/institutions";
import { programmesOf } from "@/lib/discovery/data/programmes";
import { feeText, money } from "@/lib/discovery/rates";
import { scholarshipsOf } from "@/lib/discovery/search";
import { MAX_COMPARE, replaceCompare, toggleCompare, useDiscovery, useReady } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import type { Institution } from "@/lib/discovery/types";
import Flag from "../Flag";
import PickerSheet from "../ui/PickerSheet";
import Counsel from "./Counsel";
import { levelShort, relationText, windowText } from "./format";

const none = <span className="text-muted">Not confirmed</span>;
const rows: { label: string; cell: (i: Institution) => React.ReactNode }[] = [
  { label: "Where", cell: (i) => [i.city, i.country].filter(Boolean).join(", ") },
  { label: "Type", cell: (i) => i.kind },
  { label: "Listing", cell: (i) => relationText[i.relation] },
  { label: "Degrees", cell: (i) => (i.relation === "general" ? none : i.levels.map((l) => levelShort[l]).join(", ")) },
  { label: "Tuition a year", cell: (i) => (i.fees.length ? i.fees.map((f) => <span key={`${f.level}${f.label}`} className="mb-2 block last:mb-0"><strong className="tabular-nums">{feeText(f)}</strong><span className="block text-sm text-muted">{f.label ?? levelShort[f.level]}</span></span>) : none) },
  { label: "Living a month", cell: (i) => { const l = findGuide(i.destination)?.living; return l ? <><strong className="tabular-nums">{money(l.monthly, l.currency)}</strong><span className="block text-sm text-muted">Official figure for {i.country}</span></> : none; } },
  { label: "Entry", cell: (i) => (i.rules.length ? i.rules.map((r) => <span key={r.level} className="block">{r.text}</span>) : none) },
  { label: "English", cell: (i) => (i.rules.some((r) => r.englishText) ? i.rules.map((r) => <span key={r.level} className="block">{r.englishText}</span>) : none) },
  { label: "Applications", cell: (i) => (i.windows.length ? i.windows.map((w) => <span key={w.name} className="mb-2 block last:mb-0">{windowText(w)}<span className="block text-sm text-muted">{w.name}</span></span>) : none) },
  { label: "Scholarships", cell: (i) => { const s = scholarshipsOf(i); return s.length ? s.map((x) => <span key={x.id} className="mb-2 block last:mb-0">{x.name}<span className="block text-sm text-muted">{x.amount}</span></span>) : none; } },
  { label: "Courses", cell: (i) => { const c = programmesOf(i.slug); return c.length ? c.map((p) => <span key={p.id} className="block">{p.title}</span>) : none; } },
];

export default function CompareTable() {
  const ready = useReady();
  const { compare } = useDiscovery();
  const [picking, setPicking] = useState<{ replace?: string }>();
  const last = useRef<string | undefined>(undefined);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("university");
    if (q && findInstitution(q)) replaceCompare(undefined, q);
    track("Comparison opened");
  }, []);
  if (!ready) return <div aria-busy className="container-x min-h-[60vh] pb-28 pt-12"><p className="text-muted">Loading your comparison</p></div>;
  const list = compare.map((s) => findInstitution(s)!);
  if (picking) last.current = picking.replace;

  return (
    <div className="container-x pb-28 pt-10">
      {list.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <button key={n} type="button" onClick={() => setPicking({})} className={`flex min-h-40 flex-col items-start justify-between border-2 border-dashed border-ink/20 p-6 text-left transition-colors hover:border-ink sm:min-h-80 ${n ? "max-sm:hidden" : ""}`}>
              <Plus className="size-7" /> <span className="text-xl font-bold tracking-tight">{["Add a university", "Add another", "And one more"][n]}</span>
            </button>
          ))}
        </div>
      ) : (
        <div tabIndex={0} role="region" aria-label="Comparison table" className="-mx-5 snap-x snap-proximity scroll-pl-[104px] overflow-x-auto md:mx-0 md:scroll-pl-[160px]">
          <table className="border-collapse text-left">
            <thead>
              <tr className="align-bottom">
                <th className="sticky left-0 z-10 w-[104px] min-w-[104px] bg-paper md:w-[160px] md:min-w-[160px]"><span className="sr-only">Detail</span></th>
                {list.map((i) => (
                  <th key={i.slug} scope="col" className="w-[46vw] min-w-[46vw] snap-start bg-paper px-4 pb-5 align-bottom sm:w-[260px] sm:min-w-[260px]">
                    <span className="flex h-14 items-center">{i.logo ? <Image src={`/images/unis/${i.logo}.webp`} alt="" width={100} height={56} className="max-h-14 w-auto object-contain mix-blend-multiply" /> : <Flag country={i.country} size={30} />}</span>
                    <span className="mt-3 block text-xl font-bold leading-tight tracking-tight">{i.relation === "general" ? i.name : <Link href={`/universities/${i.slug}`} data-label={i.name} className="underline decoration-ink/20 underline-offset-4 hover:decoration-ink">{i.name}</Link>}</span>
                    <span className="mt-2 flex gap-4 text-sm font-medium">
                      <button type="button" onClick={() => setPicking({ replace: i.slug })} aria-label={`Replace ${i.name}`} className="min-h-11 underline underline-offset-4">Replace</button>
                      <button type="button" onClick={() => toggleCompare(i.slug)} aria-label={`Remove ${i.name}`} className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4">Remove <X className="size-3.5" /></button>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-line align-top">
                  <th scope="row" className="sticky left-0 z-10 bg-paper py-4 pl-5 pr-2 text-sm font-medium text-muted md:pl-0 md:text-[15px]">{r.label}</th>
                  {list.map((i) => <td key={i.slug} className="px-4 py-4 text-[15px] leading-snug">{r.cell(i)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {list.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {list.length < MAX_COMPARE && <button type="button" onClick={() => setPicking({})} className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-medium ring-1 ring-inset ring-ink/25 hover:ring-ink"><Plus className="size-4" /> Add a university</button>}
          <Counsel label="Help me choose between these" variant="sun" topic="University and programme selection" ask="can you help me choose between these universities?" lines={[`Comparing: ${list.map((i) => i.name).join(", ")}`]} />
        </div>
      )}
      <p className="mt-8 max-w-2xl text-sm text-muted">The order is yours: this isn&apos;t a ranking. Sources for each figure are on the university&apos;s page. &ldquo;Not confirmed&rdquo; means we couldn&apos;t trace it to an official page.</p>
      <PickerSheet
        open={!!picking}
        onClose={() => setPicking(undefined)}
        title={last.current ? "Replace with" : "Add a university"}
        searchable
        options={institutions.filter((i) => !compare.includes(i.slug)).map((i) => ({ value: i.slug, label: i.name, hint: `${i.country}, ${relationText[i.relation].toLowerCase()}`, visual: <Flag country={i.country} round size={26} /> }))}
        onSelect={(v) => replaceCompare(last.current, v)}
      />
    </div>
  );
}
