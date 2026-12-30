"use client";

import { Check, Printer } from "lucide-react";
import clsx from "clsx";
import { useEffect } from "react";
import { calculate } from "@/lib/discovery/budget";
import { findInstitution } from "@/lib/discovery/data/institutions";
import { profileSummary } from "@/lib/discovery/profile";
import { money } from "@/lib/discovery/rates";
import { roadmap } from "@/lib/discovery/roadmap";
import { windowState } from "@/lib/discovery/search";
import { toggleStage, useDiscovery, useReady } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import { Button } from "../ui/Button";
import Counsel, { shortlistLines } from "./Counsel";
import { windowText } from "./format";
import { openPanel } from "./panels";

const stateText = { completed: "Done", recommended: "Do this next", upcoming: "Later" };

export default function Roadmap() {
  const ready = useReady();
  const s = useDiscovery();
  useEffect(() => track("Roadmap generated"), []);
  if (!ready) return <div aria-busy className="container-x min-h-[60vh] pb-28 pt-12"><p className="text-muted">Loading your roadmap</p></div>;
  const list = roadmap(s);
  const done = list.filter((x) => x.state === "completed").length;
  const summary = profileSummary(s.profile);
  const unis = s.shortlist.map((x) => findInstitution(x)!);
  const dates = unis.flatMap((u) => u.windows.filter((w) => windowState(w) !== "closed").map((w) => ({ u, w }))).sort((a, b) => a.w.to.localeCompare(b.w.to));
  const total = s.budget?.tuition !== undefined ? calculate(s.budget) : undefined;

  return (
    <div className="container-x grid grid-cols-1 gap-x-16 gap-y-12 pb-28 pt-10 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <p className="text-6xl font-bold leading-none tracking-tight tabular-nums">{done}<span className="text-ink/35"> of {list.length}</span></p>
          <p className="mt-2 text-muted">steps done</p>
          <dl className="mt-8 space-y-5 border-t border-line pt-6">
            <div><dt className="text-sm text-muted">My preferences</dt><dd className="mt-0.5">{summary.length ? summary.join(", ") : "Not set yet"} <button type="button" data-noprint onClick={() => openPanel({ open: "preferences" })} className="ml-1 min-h-11 font-medium underline underline-offset-4">{summary.length ? "Edit" : "Set"}</button></dd></div>
            <div><dt className="text-sm text-muted">Shortlist</dt><dd className="mt-0.5">{unis.length ? unis.map((u) => u.name).join(", ") : "No universities yet"}</dd></div>
            {total && <div><dt className="text-sm text-muted">First-year estimate</dt><dd className="mt-0.5 font-semibold tabular-nums">{money(total.firstYear)}</dd></div>}
            {dates.length > 0 && <div><dt className="text-sm text-muted">Dates for my shortlist</dt>{dates.map(({ u, w }) => <dd key={u.slug + w.name} className="mt-1.5 leading-snug">{u.name}: {windowText(w)}</dd>)}</div>}
          </dl>
          <div data-noprint className="mt-8 flex flex-wrap gap-3">
            <Button variant="outline" icon={<Printer className="size-4" />} onClick={() => window.print()}>Print or save as PDF</Button>
          </div>
        </div>
      </aside>

      <ol className="lg:col-span-8">
        {list.map((x, n) => (
          <li key={x.id} className={clsx("relative grid break-inside-avoid grid-cols-[44px_1fr] gap-x-5 pb-10", n < list.length - 1 && "before:absolute before:bottom-0 before:left-[21px] before:top-11 before:w-0.5", x.state === "completed" ? "before:bg-ink" : "before:bg-ink/15")}>
            <button
              type="button"
              aria-pressed={x.state === "completed"}
              aria-label={`${x.title}: ${x.state === "completed" ? "done" : "mark as done"}`}
              onClick={() => toggleStage(x.id)}
              className={clsx("relative inline-flex size-11 items-center justify-center rounded-full text-base font-bold tabular-nums transition-colors", x.state === "completed" ? "bg-ink text-paper" : x.state === "recommended" ? "bg-sun text-ink" : "bg-paper text-muted ring-2 ring-inset ring-ink/20 hover:ring-ink")}
            >
              {x.state === "completed" ? <Check className="size-5" /> : n + 1}
            </button>
            <div className={clsx("min-w-0 pt-1.5", x.state === "recommended" && "bg-white p-5 ring-1 ring-line sm:p-7")}>
              <p className={clsx("text-sm font-medium", x.state === "recommended" ? "text-[#8a5a00]" : "text-muted")}>{stateText[x.state]}</p>
              <h2 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{x.title}</h2>
              <p className="mt-2 text-muted">{x.text}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">{x.todo.map((t) => <li key={t}>{t}</li>)}</ul>
              <div data-noprint className="mt-4">
                {x.href ? <Button variant={x.state === "recommended" ? "dark" : "outline"} href={x.href}>{x.action!}</Button>
                  : x.id === "documents" ? <Counsel label="Help me prepare my application" variant="outline" topic="Admissions and applications" ask="please help me prepare my application documents." lines={shortlistLines(s)} />
                  : <Counsel label="Send my plan to BEA" variant="sun" topic="University and programme selection" ask="here is my study plan. Can we go through it?" lines={[...shortlistLines(s), `Steps done: ${done} of ${list.length}`, ...(total ? [`First-year estimate: ${money(total.firstYear)}`] : [])]} />}
              </div>
            </div>
          </li>
        ))}
        <li data-noprint className="text-sm text-muted">Steps you finish in the tools are ticked for you. Tap a number to tick a step yourself.</li>
      </ol>
    </div>
  );
}
