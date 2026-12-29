/** Dates and times as people read them: 24-hour clock, "29 Dec 2026", "India (IST)". */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const formatDay = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
/** Noon keeps a yyyy-mm-dd date on the same day in every time zone. */
export const parseDay = (iso: string) => new Date(`${iso}T12:00:00`);
export const weekday = (d: Date) => WEEKDAYS[d.getDay()];

export const ANY_TIME = "Any time / not sure";
export const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
/** Every quarter of an hour, 00:00 to 23:45. */
export const quarterHours = Array.from({ length: 96 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`);

type Zone = { id: string; place: string; abbr: string; /** Summer abbreviation, where clocks change. */ summer?: string };
const z = (id: string, place: string, abbr: string, summer?: string): Zone => ({ id, place, abbr, summer });

/** Zones offered in the forms. Countries with several zones name a city. */
export const zones: Zone[] = [
  z("Asia/Kolkata", "India", "IST"),
  z("Europe/Helsinki", "Finland", "EET", "EEST"),
  z("Europe/London", "United Kingdom", "GMT", "BST"),
  z("Europe/Dublin", "Ireland", "GMT", "IST"),
  z("Europe/Berlin", "Germany", "CET", "CEST"),
  z("Asia/Dubai", "UAE", "GST"),
  z("Asia/Tokyo", "Japan", "JST"),
  z("America/Toronto", "Canada, Toronto", "EST", "EDT"),
  z("America/Vancouver", "Canada, Vancouver", "Pacific Time"), // No clock changes in British Columbia since 2026.
  z("America/New_York", "USA, New York", "EST", "EDT"),
  z("America/Chicago", "USA, Chicago", "CST", "CDT"),
  z("America/Denver", "USA, Denver", "MST", "MDT"),
  z("America/Los_Angeles", "USA, Los Angeles", "PST", "PDT"),
  z("Australia/Perth", "Australia, Perth", "AWST"),
  z("Australia/Sydney", "Australia, Sydney", "AEST", "AEDT"),
  z("Europe/Vienna", "Austria", "CET", "CEST"),
  z("Asia/Dhaka", "Bangladesh", "BST"),
  z("Europe/Brussels", "Belgium", "CET", "CEST"),
  z("Asia/Shanghai", "China", "CST"),
  z("Europe/Copenhagen", "Denmark", "CET", "CEST"),
  z("Europe/Tallinn", "Estonia", "EET", "EEST"),
  z("Europe/Paris", "France", "CET", "CEST"),
  z("Africa/Accra", "Ghana", "GMT"),
  z("Asia/Hong_Kong", "Hong Kong", "HKT"),
  z("Europe/Rome", "Italy", "CET", "CEST"),
  z("Africa/Nairobi", "Kenya", "EAT"),
  z("Asia/Kuala_Lumpur", "Malaysia", "MYT"),
  z("Asia/Kathmandu", "Nepal", "NPT"),
  z("Europe/Amsterdam", "Netherlands", "CET", "CEST"),
  z("Pacific/Auckland", "New Zealand", "NZST", "NZDT"),
  z("Africa/Lagos", "Nigeria", "WAT"),
  z("Europe/Oslo", "Norway", "CET", "CEST"),
  z("Asia/Karachi", "Pakistan", "PKT"),
  z("Asia/Manila", "Philippines", "PHT"),
  z("Europe/Warsaw", "Poland", "CET", "CEST"),
  z("Asia/Qatar", "Qatar", "AST"),
  z("Asia/Riyadh", "Saudi Arabia", "AST"),
  z("Asia/Singapore", "Singapore", "SGT"),
  z("Africa/Johannesburg", "South Africa", "SAST"),
  z("Asia/Seoul", "South Korea", "KST"),
  z("Europe/Madrid", "Spain", "CET", "CEST"),
  z("Asia/Colombo", "Sri Lanka", "SLST"),
  z("Europe/Stockholm", "Sweden", "CET", "CEST"),
  z("Europe/Zurich", "Switzerland", "CET", "CEST"),
];

// Browsers still report some zones under their old names.
const OLD: Record<string, string> = { "Asia/Calcutta": "Asia/Kolkata", "Asia/Katmandu": "Asia/Kathmandu" };

/** Minutes ahead of UTC on that day. Throws for an unknown zone. */
function offset(id: string, day: Date) {
  const at = (timeZone: string) => Date.parse(day.toLocaleString("en-US", { timeZone, hour12: false, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).replace(/\b24:/, "0:"));
  return (at(id) - at("UTC")) / 60_000;
}

export function isZone(id: string) {
  try {
    offset(id, new Date());
    return true;
  } catch {
    return false;
  }
}

/** "Germany (CET)", or "Germany (CEST)" when the chosen day is in summer time. */
export function zoneLabel(id: string, day: Date) {
  const zone = zones.find((x) => x.id === id);
  const now = offset(id, day);
  if (!zone) {
    const h = Math.abs(now) / 60;
    const clock = `${Math.floor(h)}${h % 1 ? `:${String((h % 1) * 60).padStart(2, "0")}` : ""}`;
    return `${id.split("/").pop()!.replace(/_/g, " ")} (${now ? `GMT${now > 0 ? "+" : "-"}${clock}` : "GMT"})`;
  }
  if (!zone.summer) return `${zone.place} (${zone.abbr})`;
  // Clocks go forward in summer, so the smaller offset of the year is standard time in both hemispheres.
  const y = day.getFullYear();
  const standard = Math.min(offset(id, new Date(y, 0, 15, 12)), offset(id, new Date(y, 6, 15, 12)));
  return `${zone.place} (${now > standard ? zone.summer : zone.abbr})`;
}

/** The visitor's own zone. */
export function localZone() {
  const id = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const zone = OLD[id] ?? id;
  return zone && zone !== "UTC" && isZone(zone) ? zone : "";
}
