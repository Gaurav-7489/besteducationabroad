import type { Budget } from "./budget";
import type { Profile } from "./profile";

export type StageId = "opportunities" | "requirements" | "shortlist" | "budget" | "scholarships" | "documents" | "deadlines" | "counsellor";
export type Stage = { id: StageId; title: string; text: string; todo: string[]; href?: string; action?: string };

export const stages: Stage[] = [
  { id: "opportunities", title: "Understand available opportunities", text: "Get a feel for where you could study and which subjects fit you.", todo: ["Read two or three country guides", "Pick a field and a degree level"], href: "/find-out/destinations", action: "Explore destinations" },
  { id: "requirements", title: "Review academic requirements", text: "Compare your education and English with published entry rules.", todo: ["Run an eligibility check", "Book an English test if you need one"], href: "/find-out/eligibility", action: "Check eligibility" },
  { id: "shortlist", title: "Shortlist universities", text: "Keep three to six places you would really go to.", todo: ["Save universities to your shortlist", "Compare up to three side by side"], href: "/find-out/universities", action: "Find universities" },
  { id: "budget", title: "Estimate education expenses", text: "Work out the first year and the whole degree.", todo: ["Add tuition and living costs", "Share the result with your family"], href: "/find-out/budget", action: "Calculate budget" },
  { id: "scholarships", title: "Explore scholarships", text: "See what each institution offers and what it asks for.", todo: ["Read the conditions, not only the amount", "Note anything that needs an early payment"], href: "/find-out/scholarships", action: "Find scholarships" },
  { id: "documents", title: "Prepare required documents", text: "Most applications ask for the same core set.", todo: ["Passport", "School and degree certificates with mark sheets", "English test result", "Motivation letter and CV", "Proof of funds"] },
  { id: "deadlines", title: "Confirm application deadlines", text: "Dates change every year, so check them on the official page.", todo: ["Write down each closing date", "Plan to finish a week early"], href: "/find-out/universities?open=1", action: "See application dates" },
  { id: "counsellor", title: "Consult a BEA counsellor", text: "Go through your plan with someone who does this every day.", todo: ["Send your shortlist and questions", "Agree the next steps and dates"] },
];

export type Activity = { profile: Profile; shortlist: string[]; budget?: Budget; checked: boolean; done: StageId[] };

/** Stages the tools can see for themselves. The student can also tick any stage by hand. */
export function autoDone(a: Activity): StageId[] {
  const out: StageId[] = [];
  if (a.profile.destination && a.profile.field && a.profile.level) out.push("opportunities");
  if (a.checked) out.push("requirements");
  if (a.shortlist.length) out.push("shortlist");
  if (a.budget?.tuition !== undefined) out.push("budget");
  return out;
}

export function roadmap(a: Activity) {
  const done = new Set([...a.done, ...autoDone(a)]);
  const next = stages.find((s) => !done.has(s.id))?.id;
  return stages.map((s) => ({ ...s, state: done.has(s.id) ? ("completed" as const) : s.id === next ? ("recommended" as const) : ("upcoming" as const) }));
}
