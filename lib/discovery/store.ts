"use client";

import { useSyncExternalStore } from "react";
import { cleanBudget, type Budget } from "./budget";
import { findInstitution } from "./data/institutions";
import { findProgramme } from "./data/programmes";
import { cleanProfile, type Profile } from "./profile";
import { stages, type StageId } from "./roadmap";
import { track } from "./track";

export type Scenario = { name: string; budget: Budget };
export type State = { profile: Profile; shortlist: string[]; courses: string[]; compare: string[]; budget?: Budget; scenarios: Scenario[]; checked: boolean; done: StageId[] };

export const MAX_COMPARE = 3;
export const MAX_SCENARIOS = 3;
const KEY = "bea-find-out";
/** Marks and test scores last only until the tab is closed. */
const KEY_SESSION = "bea-find-out-marks";
const empty: State = { profile: {}, shortlist: [], courses: [], compare: [], scenarios: [], checked: false, done: [] };

const list = (v: unknown, ok: (s: string) => unknown, max = 50) => (Array.isArray(v) ? [...new Set(v.filter((s): s is string => typeof s === "string" && !!ok(s)))].slice(0, max) : []);

export function cleanState(raw: unknown): State {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    profile: cleanProfile(r.profile), shortlist: list(r.shortlist, findInstitution), courses: list(r.courses, findProgramme), compare: list(r.compare, findInstitution, MAX_COMPARE),
    budget: r.budget ? cleanBudget(r.budget) : undefined,
    scenarios: (Array.isArray(r.scenarios) ? r.scenarios : []).slice(0, MAX_SCENARIOS).map((s) => ({ name: String(s?.name ?? "Plan").slice(0, 40), budget: cleanBudget(s?.budget) })),
    checked: r.checked === true, done: list(r.done, (s) => stages.some((x) => x.id === s)) as StageId[],
  };
}

const read = (s: Storage | undefined, key: string): Record<string, unknown> => {
  try {
    return JSON.parse(s?.getItem(key) ?? "{}") ?? {};
  } catch {
    return {}; // blocked storage or a damaged value: start fresh
  }
};

let state: State | undefined;
const listeners = new Set<() => void>();

function load(): State {
  const saved = read(globalThis.localStorage, KEY);
  const marks = read(globalThis.sessionStorage, KEY_SESSION);
  return cleanState({ ...saved, profile: { ...(saved.profile as object), ...marks } });
}

const current = () => (state ??= load());

function save(next: State) {
  state = next;
  const { marks, ielts, grading, ...rest } = next.profile;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...next, profile: rest }));
    sessionStorage.setItem(KEY_SESSION, JSON.stringify({ marks, ielts, grading }));
  } catch {
    // Private mode or full storage: everything still works until the page is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const other = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    state = undefined; // changed in another tab
    l();
  };
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", other);
  };
}

/** Everything the Find Out tools share. The server and first paint always see the empty state. */
export const useDiscovery = () => useSyncExternalStore(subscribe, current, () => empty);

const noop = () => () => {};
/** False until the browser has taken over, so saved choices never cause a hydration mismatch. */
export const useReady = () => useSyncExternalStore(noop, () => true, () => false);

export const setProfile = (patch: Partial<Profile>) => save({ ...current(), profile: cleanProfile({ ...current().profile, ...patch }) });
export const resetProfile = () => save({ ...current(), profile: {}, checked: false });
export const resetAll = () => save(empty);

export function toggleShortlist(slug: string) {
  const s = current();
  const on = !s.shortlist.includes(slug);
  save({ ...s, shortlist: on ? [...s.shortlist, slug] : s.shortlist.filter((x) => x !== slug) });
  if (on) track("University shortlisted", { university: slug });
}
export function toggleCourse(id: string) {
  const s = current();
  save({ ...s, courses: s.courses.includes(id) ? s.courses.filter((x) => x !== id) : [...s.courses, id] });
}
/** Returns false when three are already chosen. */
export function toggleCompare(slug: string): boolean {
  const s = current();
  const on = s.compare.includes(slug);
  if (!on && s.compare.length >= MAX_COMPARE) return false;
  save({ ...s, compare: on ? s.compare.filter((x) => x !== slug) : [...s.compare, slug] });
  return true;
}
export function replaceCompare(from: string | undefined, to: string) {
  const s = current();
  if (s.compare.includes(to)) return;
  save({ ...s, compare: from ? s.compare.map((x) => (x === from ? to : x)) : [...s.compare, to].slice(0, MAX_COMPARE) });
}
export const setBudget = (budget: Budget) => save({ ...current(), budget: cleanBudget(budget) });
export function addScenario(name: string, budget: Budget) {
  const s = current();
  save({ ...s, scenarios: [...s.scenarios, { name, budget }].slice(-MAX_SCENARIOS) });
}
export const removeScenario = (i: number) => save({ ...current(), scenarios: current().scenarios.filter((_, k) => k !== i) });
export const markChecked = () => save({ ...current(), checked: true });
export function toggleStage(id: StageId) {
  const s = current();
  save({ ...s, done: s.done.includes(id) ? s.done.filter((x) => x !== id) : [...s.done, id] });
}
