import { destinations } from "../site";

/** Everything BEA can change in the weekly featured-country panel. */
export type Spotlight = {
  country: string;
  label: string;
  title: string;
  highlight: string;
  intro: string;
  fields: { icon: SpotlightIcon; label: string }[];
  /** The word students send on WhatsApp. */
  keyword: string;
  /** Poster image. Empty: a card is composed from the country's photo and the headline. */
  poster: string;
  posterAlt: string;
  /** Optional photo behind the panel. Empty: the country's colour and flag. */
  background: string;
};

export const spotlightIcons = ["cog", "cpu", "bot", "zap", "leaf", "hardhat", "briefcase", "heart", "plane", "palette", "book", "award"] as const;
export type SpotlightIcon = (typeof spotlightIcons)[number];

/** Panel colour per country, taken from its flag and dark enough for white text. */
export const countryColour: Record<string, string> = {
  Italy: "#00592c",
  Japan: "#8f0021",
  Finland: "#003580",
  Germany: "#1c1c1c",
  Netherlands: "#1b3a75",
  UK: "#012169",
  USA: "#2a2a58",
  Canada: "#9c1414",
  "South Korea": "#0d3a73",
  Malta: "#8e0b1f",
  Latvia: "#7a1f2b",
  Cyprus: "#7d4300",
  Georgia: "#a30f14",
  Ireland: "#0b5c38",
  Mauritius: "#1a206d",
  Serbia: "#0c4076",
  UAE: "#00562b",
  Singapore: "#a8172a",
  Malaysia: "#010066",
  Kazakhstan: "#00616e",
  Russia: "#1d3d8f",
};
export const spotlightCountries = destinations.map((d) => d.country);

export const defaultSpotlight: Spotlight = {
  country: "Finland",
  label: "Featured · Study in Finland",
  title: "Don't just study engineering.",
  highlight: "Build your future in Finland.",
  intro: "Bachelor's & Master's · Multiple engineering fields",
  fields: [
    { icon: "cog", label: "Mechanical Engineering" },
    { icon: "cpu", label: "Software, AI & Data" },
    { icon: "bot", label: "Automation & Robotics" },
    { icon: "zap", label: "Electrical & Electronics" },
    { icon: "leaf", label: "Sustainable & Environmental" },
    { icon: "hardhat", label: "Civil Engineering" },
  ],
  keyword: "FINLAND",
  poster: "/images/finland-engineering-poster.webp",
  posterAlt: "Don't just study engineering. Build your future in Finland. Bachelor's & Master's, multiple engineering fields. DM FINLAND for a free profile assessment.",
  background: "",
};

export const limits = { label: 60, title: 80, highlight: 80, intro: 140, field: 40, fields: 6, keyword: 24, posterAlt: 240 } as const;

const IMAGE_PATH = /^\/images\/[\w./-]+\.(webp|png|jpe?g|svg)$/;
const BLOB_URL = /^https:\/\/[\w-]+\.public\.blob\.vercel-storage\.com\/[\w./%-]+$/;
const DATA_URL = /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/;
/** Images may only come from this site, from BEA's own image storage, or be a fresh upload. */
export const isImage = (s: string) => s === "" || (!s.includes("..") && IMAGE_PATH.test(s)) || BLOB_URL.test(s) || DATA_URL.test(s);
export const isUpload = (s: string) => DATA_URL.test(s);

/** Checks and tidies content from the editor or from storage. Returns a message when something is wrong. */
export function parseSpotlight(input: unknown): { content: Spotlight; error?: undefined } | { error: string; content?: undefined } {
  if (!input || typeof input !== "object") return { error: "Nothing to save." };
  const o = input as Record<string, unknown>;
  const text = (k: string) => (typeof o[k] === "string" ? (o[k] as string).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim() : "");
  const country = text("country");
  if (!spotlightCountries.includes(country)) return { error: "Choose a country from the list." };
  const c = { country, label: text("label"), title: text("title"), highlight: text("highlight"), intro: text("intro"), keyword: text("keyword"), posterAlt: text("posterAlt") };
  if (!c.title) return { error: "The headline can't be empty." };
  if (!c.keyword) return { error: "Add the word students should send on WhatsApp." };
  for (const k of ["label", "title", "highlight", "intro", "keyword", "posterAlt"] as const) if (c[k].length > limits[k]) return { error: `Shorten the ${k === "posterAlt" ? "poster description" : k} to ${limits[k]} characters.` };
  const fields = (Array.isArray(o.fields) ? o.fields : [])
    .slice(0, limits.fields)
    .map((f: { icon?: unknown; label?: unknown }) => ({
      icon: spotlightIcons.includes(f?.icon as SpotlightIcon) ? (f.icon as SpotlightIcon) : "book",
      label: typeof f?.label === "string" ? f.label.replace(/\s+/g, " ").trim().slice(0, limits.field) : "",
    }))
    .filter((f) => f.label);
  const poster = typeof o.poster === "string" ? o.poster : "";
  const background = typeof o.background === "string" ? o.background : "";
  if (!isImage(poster) || !isImage(background)) return { error: "That image can't be used. Upload a JPG, PNG or WebP file." };
  return { content: { ...c, fields, poster, background } };
}
