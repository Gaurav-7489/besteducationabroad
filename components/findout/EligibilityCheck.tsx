"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, CircleHelp, MessageCircle, TriangleAlert } from "lucide-react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { findInstitution, institutions } from "@/lib/discovery/data/institutions";
import { findProgramme, programmesOf } from "@/lib/discovery/data/programmes";
import { checkEligibility, type CheckState } from "@/lib/discovery/eligibility";
import { educationOptions, englishOptions, gradingOptions, levelOptions, maxMarks, subjectOptions } from "@/lib/discovery/profile";
import { markChecked, setProfile, toggleShortlist, useDiscovery, useReady } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import type { Level } from "@/lib/discovery/types";
import FieldPicker from "../forms/FieldPicker";
import Flag from "../Flag";
import { Button } from "../ui/Button";
import Chips from "./Chips";
import Counsel from "./Counsel";
import NumberField from "./NumberField";
import SourceNote from "./SourceNote";

const states: Record<CheckState, { Icon: typeof Check; text: string; tone: string }> = {
  met: { Icon: Check, text: "Matches", tone: "bg-leaf text-ink" },
  missing: { Icon: CircleHelp, text: "Still needed", tone: "bg-sun text-ink" },
  concern: { Icon: TriangleAlert, text: "Below the rule", tone: "bg-[#c2410c] text-white" },
  review: { Icon: MessageCircle, text: "Ask a counsellor", tone: "bg-ink text-paper" },
};
const steps = ["university", "level", "education", "subject", "marks", "english"] as const;
type Step = (typeof steps)[number];
const own = institutions.filter((i) => i.relation !== "general");

export default function EligibilityCheck() {
  const ready = useReady();
  const calm = useReducedMotion();
  const { profile: p, shortlist } = useDiscovery();
  const [slug, setSlug] = useState("");
  const [course, setCourse] = useState("");
  const [at, setAt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const uni = findInstitution(slug);
  const programme = findProgramme(course);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pr = findProgramme(q.get("programme") ?? "");
    const u = findInstitution(pr?.institution ?? q.get("university") ?? "");
    if (!u) return;
    setSlug(u.slug);
    if (pr) {
      setCourse(pr.id);
      setProfile({ level: pr.level });
    }
    setAt(pr ? 2 : 1);
  }, []);

  const go = (n: number) => {
    setAt(n);
    if (n === steps.length) {
      markChecked();
      track("Eligibility completed", slug ? { university: slug } : undefined);
    }
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };
  const answered: Record<Step, boolean> = { university: !!uni, level: !!p.level, education: !!p.education, subject: !!p.subject, marks: p.marks !== undefined, english: !!p.english };
  const step = steps[at];
  const title: Record<Step, string> = {
    university: "Which university are you thinking about?", level: "What do you want to study for?", education: "Where are you in your education?", subject: "What did you study?", marks: "What were your marks?", english: "Where are you with English?",
  };

  if (!ready) return <div aria-busy className="container-x min-h-[60vh] pb-28 pt-12"><p className="text-muted">Loading your answers</p></div>;

  if (at === steps.length && uni) {
    const r = checkEligibility(p, uni, programme);
    const lines = [`University: ${uni.name}`, ...(programme ? [`Course: ${programme.title}`] : []), `Result: ${r.title}`, ...r.checks.filter((c) => c.state !== "met").map((c) => `${c.label}: ${states[c.state].text}`)];
    return (
      <div className="container-x pb-28 pt-10">
        <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="flex items-center gap-2.5 text-[15px] font-medium"><Flag country={uni.country} round size={24} /> {uni.name}{programme && `, ${programme.title}`}</p>
              <h2 ref={heading} tabIndex={-1} className="mt-4 text-4xl font-bold leading-[1.02] !outline-none sm:text-5xl">{r.title}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{r.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Counsel label="Discuss my eligibility" topic="Admissions and applications" ask="I'd like to discuss my eligibility." lines={lines} variant="sun" />
                <Button variant="outline" icon={false} onClick={() => go(0)}>Check another</Button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h3 className="sr-only">Why</h3>
            <ul className="border-b border-line">
              {r.checks.map((c) => {
                const s = states[c.state];
                return (
                  <li key={c.id} className="flex gap-4 border-t border-line py-5">
                    <span className={clsx("mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full", s.tone)}><s.Icon className="size-[18px]" /></span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-3 text-lg font-bold tracking-tight">{c.label} <span className="text-sm font-medium tracking-normal text-muted">{s.text}</span></p>
                      <p className="mt-1 leading-relaxed">{c.reason}</p>
                      {c.source && <SourceNote source={c.source} className="mt-1.5" />}
                    </div>
                  </li>
                );
              })}
            </ul>
            {r.next.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-bold">Also expect</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">{r.next.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {!shortlist.includes(uni.slug) && <Button variant="outline" icon={false} onClick={() => toggleShortlist(uni.slug)}>Add to my shortlist</Button>}
              <Button variant="outline" href={`/find-out/budget?university=${uni.slug}${programme ? `&programme=${programme.id}` : ""}`}>Work out the cost</Button>
            </div>
            <p className="mt-8 text-sm text-muted">This compares your answers with published rules we hold. It isn&apos;t an admission decision, and rules can change.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x flex min-h-[62vh] flex-col pb-28 pt-10">
      <div className="flex items-center gap-4">
        <div role="progressbar" aria-label="Question" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={at + 1} aria-valuetext={`Question ${at + 1} of ${steps.length}`} className="flex flex-1 gap-1.5">
          {steps.map((s, i) => <span key={s} className={clsx("h-1.5 flex-1 rounded-full transition-colors duration-500", i <= at ? "bg-ink" : "bg-ink/12")} />)}
        </div>
        <span className="text-sm font-medium tabular-nums text-muted">{at + 1} of {steps.length}</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={calm ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={calm ? undefined : { opacity: 0, x: -24 }} transition={{ duration: 0.22 }} className="flex-1 py-12">
          <h2 ref={heading} tabIndex={-1} className="max-w-3xl text-4xl font-bold leading-[1.02] !outline-none sm:text-6xl">{title[step]}</h2>
          <div className="mt-9 max-w-3xl">
            {step === "university" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FieldPicker label="University" searchable options={own.map((i) => ({ value: i.slug, label: i.name, hint: i.country, visual: <Flag country={i.country} round size={24} /> }))} value={slug} onChange={(v) => { setSlug(v); setCourse(""); }} />
                {uni && programmesOf(slug).length > 0 && (
                  <FieldPicker label="Course (optional)" options={[{ value: "", label: "Not sure yet" }, ...programmesOf(slug).map((c) => ({ value: c.id, label: c.title }))]} value={course} onChange={(v) => { setCourse(v); const l = findProgramme(v)?.level; if (l) setProfile({ level: l }); }} />
                )}
                {shortlist.length > 0 && !uni && (
                  <div className="sm:col-span-2"><Chips label="From your shortlist" options={shortlist.map((s) => findInstitution(s)!).filter((i) => i.relation !== "general").map((i) => ({ value: i.slug, label: i.name }))} value={slug} onChange={(v) => setSlug(v ?? "")} /></div>
                )}
              </div>
            )}
            {step === "level" && <Chips size="lg" label={title.level} hideLabel options={levelOptions.filter((o) => !uni || uni.levels.includes(o.value as Level))} value={p.level} onChange={(level) => { setProfile({ level }); if (programme && level !== programme.level) setCourse(""); }} />}
            {step === "education" && <Chips size="lg" label={title.education} hideLabel options={educationOptions} value={p.education} onChange={(education) => setProfile({ education })} />}
            {step === "subject" && <Chips size="lg" label={title.subject} hideLabel options={subjectOptions} value={p.subject} onChange={(subject) => setProfile({ subject })} />}
            {step === "marks" && (
              <div className="space-y-6">
                <Chips size="lg" label="Grading system" hideLabel options={gradingOptions} value={p.grading} onChange={(grading) => setProfile({ grading, marks: undefined })} />
                {p.grading && <NumberField className="max-w-xs" label={`Your overall result, out of ${maxMarks[p.grading]}`} value={p.marks} max={maxMarks[p.grading]} onChange={(marks) => setProfile({ marks })} />}
                <NumberField className="max-w-xs" label="Year you finished or will finish" value={p.year} min={1980} max={2040} plain onChange={(year) => setProfile({ year })} />
              </div>
            )}
            {step === "english" && (
              <div className="space-y-6">
                <Chips size="lg" label={title.english} hideLabel options={englishOptions} value={p.english} onChange={(english) => setProfile({ english })} />
                {p.english === "passed" && <NumberField className="max-w-xs" label="Overall IELTS score, if you took IELTS" value={p.ielts} max={9} onChange={(ielts) => setProfile({ ielts })} />}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
        {at > 0 ? <button type="button" onClick={() => go(at - 1)} className="inline-flex min-h-12 items-center gap-2 font-medium"><ArrowLeft className="size-4" /> Back</button> : <span />}
        <div className="flex items-center gap-4">
          {step === "university" && !uni && <span className="hidden text-sm text-muted sm:inline">Choose a university to go on</span>}
          <Button size="lg" disabled={step === "university" && !uni} onClick={() => go(at + 1)}>{at === steps.length - 1 ? "See my result" : answered[step] ? "Continue" : "Skip"}</Button>
        </div>
      </div>
    </div>
  );
}
