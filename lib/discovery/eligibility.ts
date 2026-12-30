import type { Profile } from "./profile";
import { programmeFee, windowState } from "./search";
import type { EntryRules, Institution, Programme, Source } from "./types";

/** met: matches the published rule. missing: the student hasn't told us or hasn't done it yet. concern: below the rule. review: a person has to look. */
export type CheckState = "met" | "missing" | "concern" | "review";
export type Check = { id: string; label: string; state: CheckState; reason: string; source?: Source };
export type Outcome = "meets" | "more-info" | "may-not" | "counsellor";
export type Result = { outcome: Outcome; title: string; summary: string; checks: Check[]; next: string[] };

const titles: Record<Outcome, string> = {
  meets: "Appears to meet published requirements",
  "more-info": "Additional information required",
  "may-not": "Some requirements may not be met",
  counsellor: "Manual counsellor review recommended",
};
const summaries: Record<Outcome, string> = {
  meets: "What you told us matches the entry rules this institution publishes. The institution makes the decision, and it can ask for more.",
  "more-info": "Nothing rules you out so far, but some answers or documents are still missing.",
  "may-not": "At least one answer is below a published rule. There may be another route or programme, so talk it through before you give up on it.",
  counsellor: "The published rules we hold can't answer this on their own. A BEA counsellor can check your documents against them.",
};

const rank = { class10: 0, "class12-now": 1, class12: 2, diploma: 2, "bachelor-now": 3, bachelor: 4, master: 5 } as const;

function educationCheck(p: Profile, needs: EntryRules["needs"], text: string, source?: Source): Check {
  const base = { id: "education", label: "Your education so far", source };
  if (!p.education) return { ...base, state: "missing", reason: `Tell us your education level. Needed: ${text}` };
  const have = rank[p.education];
  if (needs === "bachelor") {
    if (have >= 4) return { ...base, state: "met", reason: "You have finished a Bachelor's degree." };
    if (have === 3) return { ...base, state: "missing", reason: "You need your final Bachelor's certificate. Many institutions accept applications in the last year of study." };
    return { ...base, state: "concern", reason: "A Master's needs a finished Bachelor's degree first." };
  }
  if (needs === "diploma-or-degree") {
    if (p.education === "diploma" || have >= 4) return { ...base, state: "met", reason: "You hold a diploma or degree." };
    if (have === 3) return { ...base, state: "missing", reason: "You need your final certificate before you start." };
    return { ...base, state: "concern", reason: "This certificate comes after a college diploma or a degree." };
  }
  if (have >= 2) return p.education === "diploma" ? { ...base, state: "review", reason: "A diploma can count instead of Class 12, but the institution decides." } : { ...base, state: "met", reason: "You have finished Class 12 or gone further." };
  if (have === 1) return { ...base, state: "missing", reason: "You need your final Class 12 certificate before you start." };
  return { ...base, state: "concern", reason: "You need to finish Class 12 first." };
}

function marksCheck(p: Profile, rules: EntryRules): Check | undefined {
  const min = rules.minPercent;
  if (min === undefined) return undefined;
  const base = { id: "marks", label: "Your marks", source: rules.source };
  if (p.marks === undefined || !p.grading) return { ...base, state: "missing", reason: `Add your marks. The published minimum is ${min}%.` };
  if (p.grading !== "percent") return { ...base, state: "review", reason: `The minimum is given as ${min}%. Your grading system has to be converted by the institution.` };
  if (p.education && !["class12", "class12-now"].includes(p.education)) return { ...base, state: "review", reason: `The ${min}% minimum is for Class 12 marks. Check your Class 12 result.` };
  return p.marks >= min ? { ...base, state: "met", reason: `${p.marks}% is at or above the published ${min}%.` } : { ...base, state: "concern", reason: `${p.marks}% is below the published ${min}%.` };
}

function englishCheck(p: Profile, rules?: EntryRules): Check {
  const base = { id: "english", label: "English", source: rules?.source };
  const rule = rules?.englishText ? ` Published rule: ${rules.englishText}` : "";
  switch (p.english) {
    case undefined: return { ...base, state: "missing", reason: `Tell us about your English test.${rule}` };
    case "none": return { ...base, state: "missing", reason: `You will most likely need a test result.${rule}` };
    case "booked": return { ...base, state: "missing", reason: `Your result is still to come.${rule}` };
    case "medium": return { ...base, state: "review", reason: `Studying in English is accepted by some institutions only.${rule}` };
  }
  if (!rules?.ielts) return { ...base, state: rules ? "review" : "review", reason: `Compare your result with the institution's own list of accepted tests.${rule}` };
  if (p.ielts === undefined) return { ...base, state: "missing", reason: `Add your overall IELTS score to compare it with ${rules.ielts.toFixed(1)}, or ask us about another test.` };
  return p.ielts >= rules.ielts ? { ...base, state: "met", reason: `IELTS ${p.ielts.toFixed(1)} is at or above ${rules.ielts.toFixed(1)}. Section scores can matter too.` } : { ...base, state: "concern", reason: `IELTS ${p.ielts.toFixed(1)} is below the published ${rules.ielts.toFixed(1)}.` };
}

const related: Partial<Record<Programme["field"], Profile["subject"][]>> = {
  computing: ["pcm", "it", "engineering"], engineering: ["pcm", "engineering", "it"], automation: ["pcm", "engineering", "it"], health: ["pcb", "health"], environment: ["pcm", "pcb", "engineering"],
};

/** Rules only. Compares answers with what the institution publishes; never a score, a chance or a promise. */
export function checkEligibility(p: Profile, at: Institution, programme?: Programme, now = new Date()): Result {
  const level = programme?.level ?? p.level;
  const rules = level && at.rules.find((r) => r.level === level);
  const checks: Check[] = [];

  if (!level) checks.push({ id: "level", label: "Degree level", state: "missing", reason: "Choose the degree level you want." });
  else if (!at.levels.includes(level)) checks.push({ id: "level", label: "Degree level", state: "concern", reason: `We don't have this level listed at ${at.name}.` });

  if (level) {
    const fallback = level === "master" ? "bachelor" : "class12";
    checks.push(rules ? educationCheck(p, rules.needs, rules.text, rules.source) : educationCheck(p, fallback, level === "master" ? "a finished Bachelor's degree." : "finished Class 12."));
  }
  if (rules) {
    const marks = marksCheck(p, rules);
    if (marks) checks.push(marks);
  }
  checks.push(englishCheck(p, rules || undefined));

  const wants = programme && related[programme.field];
  if (wants) {
    if (!p.subject) checks.push({ id: "subject", label: "Your subjects", state: "missing", reason: "Tell us what you studied." });
    else if (!wants.includes(p.subject)) checks.push({ id: "subject", label: "Your subjects", state: "review", reason: "This field often builds on different school subjects. Ask whether yours are accepted." });
  }
  if (p.year && p.year < now.getFullYear() - 5) checks.push({ id: "gap", label: "Time since you studied", state: "review", reason: "Be ready to explain what you have done since. Institutions and visa officers may ask." });

  const live = at.windows.filter((w) => windowState(w, now) !== "closed");
  if (at.windows.length && !live.length) checks.push({ id: "window", label: "Application dates", state: "concern", reason: "The application dates we hold have passed. Ask about the next round.", source: at.windows[0].source });

  if (!rules) checks.push({ id: "rules", label: "Published entry rules", state: "review", reason: `We haven't confirmed ${at.name}'s entry rules${level ? " for this level" : ""}, so a counsellor should check them.` });

  const has = (s: CheckState) => checks.some((c) => c.state === s);
  const outcome: Outcome = has("concern") ? "may-not" : has("missing") ? "more-info" : has("review") ? "counsellor" : "meets";
  return { outcome, title: titles[outcome], summary: summaries[outcome], checks, next: [...(rules?.alsoAsked ?? []), ...((programme ? programmeFee(programme) : at.fees.length) ? [] : ["Confirm the current tuition fee"])] };
}
