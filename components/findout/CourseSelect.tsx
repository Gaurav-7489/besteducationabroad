"use client";

import { Check, ChevronDown, Plus } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { searchProgrammes } from "@/lib/discovery/search";
import { toggleCourse, useDiscovery } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import { openEnquiry } from "@/lib/smartconnect/context";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";
import { CourseDetails } from "./CourseFinder";
import { levelShort } from "./format";

/** Course list on a university page: tick the ones you like, then ask about them. */
export default function CourseSelect({ slug, name }: { slug: string; name: string }) {
  const { courses } = useDiscovery();
  const [open, setOpen] = useState<string>();
  const list = searchProgrammes({ institution: slug });
  const picked = list.filter((c) => courses.includes(c.id)).map((c) => c.title);
  const ask = picked.length ? `I'm interested in ${name}.\nCourses: ${picked.join(", ")}` : `I'm interested in ${name}. Can you tell me about its courses?`;
  return (
    <>
      {list.length ? (
        <ul className="border-b border-line">
          {list.map((c) => {
            const on = courses.includes(c.id);
            const shown = open === c.id;
            return (
              <li key={c.id} className="border-t border-line">
                <div className="flex items-start gap-4 py-4">
                  <button type="button" aria-pressed={on} aria-label={`Select ${c.title}`} onClick={() => toggleCourse(c.id)} className={clsx("mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors", on ? "bg-sun" : "ring-2 ring-inset ring-ink/20 hover:ring-ink")}>
                    {on ? <Check className="size-5" /> : <Plus className="size-5" />}
                  </button>
                  <button type="button" aria-expanded={shown} onClick={() => { setOpen(shown ? undefined : c.id); if (!shown) track("Programme viewed", { programme: c.id }); }} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold leading-tight tracking-tight sm:text-xl">{c.title}</span>
                      <span className="mt-1 block text-[15px] text-muted">{[levelShort[c.level], c.years && `${c.years} ${c.years === 1 ? "year" : "years"}`, c.city].filter(Boolean).join(", ")}</span>
                      {c.status === "bea" && <span className="mt-1 block text-[13px] font-medium text-[#8a5a00]">Listed by BEA, exact title to be confirmed</span>}
                    </span>
                    <ChevronDown className={clsx("size-5 shrink-0 transition-transform", shown && "rotate-180")} />
                  </button>
                </div>
                {shown && <div className="sm:pl-[60px]"><CourseDetails p={c} /></div>}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="border-y border-line py-8 text-muted">We haven&apos;t confirmed the current course list. Ask BEA and we&apos;ll send you what is open.</p>
      )}
      <div className="mt-6 bg-ink p-6 text-paper sm:p-8">
        <p aria-live="polite" className="text-xl font-bold leading-snug tracking-tight">{picked.length ? `${picked.length} ${picked.length === 1 ? "course" : "courses"} selected` : "Select courses, or ask in general"}</p>
        {picked.length > 0 && <p className="mt-1.5 text-paper/75">{picked.join(", ")}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="sun" href={whatsappUrl(`Hello BEA, ${ask}`)} icon={<WhatsappIcon className="size-4" />}>Ask on WhatsApp</Button>
          <Button variant="outline-light" onClick={() => { track("Counselling requested", { university: slug }); openEnquiry({ kind: "university", values: { university: name, message: picked.length ? `Courses: ${picked.join(", ")}` : undefined } }); }}>Contact BEA</Button>
        </div>
      </div>
    </>
  );
}
