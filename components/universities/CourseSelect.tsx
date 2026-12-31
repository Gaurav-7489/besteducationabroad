"use client";

import { Check, Search } from "lucide-react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { filterCourses } from "@/lib/discovery/search";
import type { Course, Level } from "@/lib/discovery/types";
import { levelNames, levels } from "@/lib/discovery/universities";
import { openEnquiry } from "@/lib/smartconnect/context";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";

const SHOWN = 12;
const id = (c: Course) => `${c.level}|${c.title}|${c.detail ?? ""}`;

/** Tick courses, then ask BEA about them on WhatsApp or with the contact form. */
export default function CourseSelect({ name, courses }: { name: string; courses: Course[] }) {
  const [picked, setPicked] = useState<Course[]>([]);
  const [find, setFind] = useState("");
  const [level, setLevel] = useState<Level>();
  const [open, setOpen] = useState<Partial<Record<Level, number>>>({});
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("find");
    if (q) setFind(q.slice(0, 80));
  }, []);

  const has = levels.filter((l) => courses.some((c) => c.level === l));
  const list = useMemo(() => filterCourses(courses, find).filter((c) => !level || c.level === level), [courses, find, level]);
  const isPicked = (c: Course) => picked.some((p) => id(p) === id(c));
  const toggle = (c: Course) => setPicked((p) => (isPicked(c) ? p.filter((x) => id(x) !== id(c)) : [...p, c]));
  const chosen = picked.map((c) => `${c.title} (${c.detail && /^[A-Z]{1,2}[A-Za-z]{1,5}$/.test(c.detail) ? c.detail : levelNames[c.level].replace("Diplomas and certificates", "diploma or certificate")})`).join(", ");
  const ask = `Hello BEA, I'm interested in ${name}.${chosen ? `\nCourses: ${chosen}` : ""}`;

  return (
    <>
      {courses.length > 24 && (
        <label className="relative mt-5 block max-w-xl">
          <span className="sr-only">Find a course at {name}</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input type="search" value={find} onChange={(e) => setFind(e.target.value)} maxLength={80} autoComplete="off" placeholder="Find a course" className="h-12 w-full rounded-full bg-white pl-12 pr-4 text-base outline-none ring-1 ring-line placeholder:text-muted focus:ring-2 focus:ring-ink" />
        </label>
      )}
      {has.length > 1 && (
        <div role="group" aria-label="Level" className="mt-4 flex flex-wrap gap-2">
          {[undefined, ...has].map((l) => (
            <button key={l ?? "all"} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={clsx("h-11 rounded-full px-4 text-[15px] font-medium transition-colors", level === l ? "bg-ink text-paper" : "ring-1 ring-inset ring-ink/15 hover:bg-paper-2")}>
              {l ? levelNames[l] : "All"}
            </button>
          ))}
        </div>
      )}

      {has.map((l) => {
        const group = list.filter((c) => c.level === l);
        if (!group.length) return null;
        const count = open[l] ?? SHOWN;
        return (
          <section key={l} className="mt-8">
            <h3 className="text-lg font-bold">{levelNames[l]} <span className="font-medium text-muted">{group.length}</span></h3>
            <ul className="mt-2 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {group.slice(0, count).map((c) => {
                const on = isPicked(c);
                return (
                  <li key={id(c)} className="border-b border-line">
                    <button type="button" aria-pressed={on} onClick={() => toggle(c)} className="group flex min-h-14 w-full items-center gap-3 py-2.5 text-left">
                      <span aria-hidden className={clsx("inline-flex size-6 shrink-0 items-center justify-center rounded-md transition-colors", on ? "bg-sun" : "ring-1 ring-inset ring-ink/30 group-hover:ring-ink")}>{on && <Check className="size-4" />}</span>
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug">{c.title}</span>
                        {c.detail && <span className="block text-sm text-muted">{c.detail}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {group.length > count && <button type="button" onClick={() => setOpen((o) => ({ ...o, [l]: count + SHOWN }))} className="mt-3 min-h-11 font-medium underline decoration-sun-deep decoration-2 underline-offset-4">Show {Math.min(SHOWN, group.length - count)} more</button>}
          </section>
        );
      })}
      {courses.length > 0 && !list.length && <p className="mt-8 text-muted">No course matches &ldquo;{find}&rdquo; here. Ask BEA and we&apos;ll check for you.</p>}
      {!courses.length && <p className="mt-4 text-muted">The current course list comes from BEA directly.</p>}

      {/* Stays in reach while the list scrolls; the right margin on phones clears the floating buttons. */}
      <div className={clsx("mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[24px] bg-ink p-3 text-paper md:mx-auto md:p-4 md:w-fit md:max-w-2xl md:pl-6", picked.length > 0 && "sticky bottom-4 z-30 max-md:mr-18")}>
        <p aria-live="polite" className="font-bold max-md:pl-2 max-md:pt-1">{picked.length ? `${picked.length} ${picked.length === 1 ? "course" : "courses"} selected` : courses.length ? "Tick the courses you like, or just ask" : `Ask BEA about ${name}`}</p>
        <div className="flex flex-wrap gap-1.5">
          <Button variant="sun" href={whatsappUrl(ask)} icon={<WhatsappIcon className="size-4" />}>WhatsApp</Button>
          <Button variant="outline-light" icon={false} onClick={() => openEnquiry({ kind: "university", values: { university: name, message: chosen ? `Courses: ${chosen}` : undefined } })}>Contact</Button>
        </div>
      </div>
    </>
  );
}
