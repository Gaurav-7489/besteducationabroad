import type { Source } from "../types";

/** Day BEA last checked the published figures below. Change it only after checking them again. */
export const CHECKED = "2026-12-30";
export const src = (label: string, url: string): Source => ({ label, url, checked: CHECKED });

export const studyInFinlandApply = src("Study in Finland: joint application", "https://www.studyinfinland.fi/news-events/January-2027-joint-application");
export const migri = src("Finnish Immigration Service: income requirement", "https://migri.fi/en/income-requirement-for-students");
export const applicationFee = src("Studyinfo: application fee", "https://opintopolku.fi/konfo/en/sivu/application-fee");
