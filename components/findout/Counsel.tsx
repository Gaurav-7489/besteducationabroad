"use client";

import { ArrowRight } from "lucide-react";
import { findInstitution } from "@/lib/discovery/data/institutions";
import { findProgramme } from "@/lib/discovery/data/programmes";
import { educationOptions, englishOptions, fieldOptions, intakeLabel, labelOf, levelOptions, destinationOptions, type Profile } from "@/lib/discovery/profile";
import { useDiscovery, type State } from "@/lib/discovery/store";
import { track } from "@/lib/discovery/track";
import { Button } from "../ui/Button";
import { openPanel, type Counsel as Request } from "./panels";

/** The student's own answers as message lines. Marks and scores are left out unless a tool adds them. */
export function profileLines(p: Profile): string[] {
  return [
    ["Level", labelOf(levelOptions, p.level)], ["Field", labelOf(fieldOptions, p.field)], ["Destination", destinationOptions.find((d) => d.value === p.destination)?.label],
    ["Education", labelOf(educationOptions, p.education)], ["Intake", p.intake && intakeLabel(p.intake)], ["English", labelOf(englishOptions, p.english)],
    ["Budget", p.budgetInr && `₹${p.budgetInr.toLocaleString("en-IN")} a year`],
  ].flatMap(([k, v]) => (v ? [`${k}: ${v}`] : []));
}

export function shortlistLines(s: Pick<State, "shortlist" | "courses">): string[] {
  const unis = s.shortlist.map((x) => findInstitution(x)!.name);
  const courses = s.courses.map((c) => findProgramme(c)!).map((c) => `${c.title} (${findInstitution(c.institution)!.name})`);
  return [...(unis.length ? [`Shortlist: ${unis.join(", ")}`] : []), ...(courses.length ? [`Courses: ${courses.join("; ")}`] : [])];
}

/** Counselling button. The student sees and can change the message before anything leaves the page. */
export default function Counsel({ label, ask, lines, topic, about, variant = "dark", className, mobileFull }: { label: string; ask: string; lines?: string[]; topic: Request["topic"]; about?: Request["values"]; variant?: "dark" | "sun" | "outline" | "light" | "outline-light"; className?: string; mobileFull?: boolean }) {
  const state = useDiscovery();
  return (
    <Button
      variant={variant}
      className={className}
      mobileFull={mobileFull}
      icon={<ArrowRight className="size-4" />}
      onClick={() => {
        const all = [...(lines ?? []), ...profileLines(state.profile)];
        openPanel({ open: "counsel", title: label, topic, values: about, message: [`Hello BEA, ${ask}`, ...(all.length ? ["", ...all] : [])].join("\n") });
        track("Counselling requested", { from: label });
      }}
    >
      {label}
    </Button>
  );
}
