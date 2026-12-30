"use client";

import Link from "next/link";
import { ArrowRight, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { findInstitution } from "@/lib/discovery/data/institutions";
import { findProgramme } from "@/lib/discovery/data/programmes";
import { profileSummary } from "@/lib/discovery/profile";
import { resetAll, resetProfile, toggleCompare, toggleCourse, toggleShortlist, useDiscovery } from "@/lib/discovery/store";
import { openEnquiry } from "@/lib/smartconnect/context";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";
import Counsel, { shortlistLines } from "./Counsel";
import { openPanel, type Panel } from "./panels";
import ProfileForm from "./ProfileForm";
import Sheet from "./Sheet";

const textButton = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

function Preferences({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <button type="button" onClick={resetProfile} className={textButton}>Reset</button>
      <Button onClick={onClose} icon={false}>Done</Button>
    </div>
  );
}

function Plan({ onClose }: { onClose: () => void }) {
  const { shortlist, courses, compare, profile } = useDiscovery();
  const [sure, setSure] = useState(false);
  const summary = profileSummary(profile);
  const empty = !shortlist.length && !courses.length;
  return (
    <div className="space-y-8 pt-3">
      <section className="flex items-center justify-between gap-4 border-b border-line pb-5">
        <div className="min-w-0">
          <h3 className="font-bold tracking-normal">My preferences</h3>
          <p className="mt-1 text-[15px] text-muted">{summary.length ? summary.join(", ") : "Nothing set yet. They fill in every tool for you."}</p>
        </div>
        <button type="button" onClick={() => openPanel({ open: "preferences" })} className={textButton}>{summary.length ? "Edit" : "Set"}</button>
      </section>

      <section>
        <h3 className="font-bold tracking-normal">Universities</h3>
        {shortlist.length === 0 ? (
          <p className="mt-2 text-[15px] text-muted">Tap Shortlist on any university to keep it here.</p>
        ) : (
          <ul className="mt-1 divide-y divide-line">
            {shortlist.map((s) => {
              const i = findInstitution(s)!;
              return (
                <li key={s} className="flex items-center gap-2 py-2.5">
                  <Link href={i.relation === "general" ? `/find-out/universities?q=${encodeURIComponent(i.name)}` : `/universities/${s}`} data-label={i.name} onClick={onClose} className="min-w-0 flex-1 py-1">
                    <span className="block font-medium leading-snug">{i.name}</span>
                    <span className="block text-sm text-muted">{i.country}</span>
                  </Link>
                  <button type="button" aria-pressed={compare.includes(s)} disabled={!compare.includes(s) && compare.length >= 3} onClick={() => toggleCompare(s)} className={`${textButton} disabled:opacity-40`}>{compare.includes(s) ? "Comparing" : "Compare"}</button>
                  <button type="button" aria-label={`Remove ${i.name}`} onClick={() => toggleShortlist(s)} className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-2"><X className="size-4" /></button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {courses.length > 0 && (
        <section>
          <h3 className="font-bold tracking-normal">Courses</h3>
          <ul className="mt-1 divide-y divide-line">
            {courses.map((id) => {
              const c = findProgramme(id)!;
              return (
                <li key={id} className="flex items-center gap-2 py-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium leading-snug">{c.title}</span>
                    <span className="block text-sm text-muted">{findInstitution(c.institution)!.name}</span>
                  </span>
                  <button type="button" aria-label={`Remove ${c.title}`} onClick={() => toggleCourse(id)} className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-2"><X className="size-4" /></button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <nav aria-label="Continue" className="divide-y divide-line border-y border-line">
        {[
          empty ? ["/find-out/universities", "Find universities"] : ["/find-out/compare", `Compare universities${compare.length ? ` (${compare.length})` : ""}`],
          ["/find-out/budget", "My budget"],
          ["/find-out/roadmap", "My roadmap"],
        ].map(([href, label]) => (
          <Link key={href} href={href} data-label={label} onClick={onClose} className="flex min-h-14 items-center justify-between font-medium">
            {label} <ArrowRight className="size-4" />
          </Link>
        ))}
      </nav>

      {!empty && <Counsel label="Review my university shortlist" topic="University and programme selection" ask="please review my university shortlist." lines={shortlistLines({ shortlist, courses })} variant="sun" />}

      <div>
        {sure ? (
          <p className="flex flex-wrap items-center gap-x-4 text-[15px]">
            Delete everything saved on this device?
            <button type="button" className={`${textButton} text-[#c2410c]`} onClick={() => { resetAll(); setSure(false); }}>Delete</button>
            <button type="button" className={textButton} onClick={() => setSure(false)}>Keep</button>
          </p>
        ) : (
          <button type="button" onClick={() => setSure(true)} className={textButton}><Trash2 className="size-4" /> Clear my plan</button>
        )}
      </div>
    </div>
  );
}

export default function Panels({ panel, onClose }: { panel?: Panel; onClose: () => void }) {
  const counsel = panel?.open === "counsel" ? panel : undefined;
  const [text, setText] = useState("");
  useEffect(() => {
    if (counsel) setText(counsel.message);
  }, [counsel]);
  return (
    <>
      <Sheet open={panel?.open === "preferences"} onClose={onClose} title="My preferences" footer={<Preferences onClose={onClose} />}><ProfileForm /></Sheet>
      <Sheet open={panel?.open === "plan"} onClose={onClose} title="My plan"><Plan onClose={onClose} /></Sheet>
      <Sheet
        open={!!counsel}
        onClose={onClose}
        title={counsel?.title ?? "Talk to BEA"}
        footer={
          <div className="flex flex-wrap gap-3">
            <Button variant="sun" href={whatsappUrl(text)} icon={<WhatsappIcon className="size-4" />}>Open in WhatsApp</Button>
            <Button
              variant="outline"
              icon={false}
              onClick={() => {
                const c = counsel!;
                onClose();
                openEnquiry({ kind: "consultation", values: { topic: c.topic, message: text, ...c.values } });
              }}
            >
              Use the form
            </Button>
          </div>
        }
      >
        <p className="text-[15px] text-muted">Here is your message. Change anything you like: nothing is sent until you send it yourself.</p>
        <textarea aria-label="Message to BEA" value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} rows={12} className="mt-4 w-full resize-none rounded-2xl border border-ink/20 bg-white p-4 text-base leading-relaxed" />
      </Sheet>
    </>
  );
}
