import { flagCode } from "@/components/Flag";

// Round flags already in public/flags/round, used for an institution's own country.
const ROUND =
  "af al am az ba bd bf bg bi bj bn bo br bt bw by ca cd cf ci cn cw cz de dk ee er es et fi fj fm fo fr gb ge gh gl gn gr gt gu hk hr ht hu id ie il im in iq ir is it jm jp ke kg kh kr kz la lk ls lt lu lv ma mg mh mk ml mm mn mt mu mv mw mx my ng nl no np nz pe pf pg ph pk pl pt py ro rs ru rw sa sc se si sk sl sn so ss sz th tj tl tm to tr tw ua ug us uz va vn ws za zm zw";

function roundFlag(country: string): string | undefined {
  const wanted = country.trim().toLowerCase();
  const alias = ({ uk: "gb", england: "gb", "great britain": "gb", usa: "us", "united states of america": "us" } as Record<string, string>)[wanted];
  try {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    const code = alias ?? ROUND.split(" ").find((c) => names.of(c.toUpperCase())?.toLowerCase() === wanted);
    return code && `/flags/round/${code}.svg`;
  } catch {
    return undefined;
  }
}

/** Local flag for a study destination ("Finland") or, as a round badge, for any country name. */
export function flagSrc(country: string, round = false): string | undefined {
  if (round) return roundFlag(country);
  const code = flagCode[country === "Europe (other)" ? "Europe" : country];
  return code && `/flags/${code}.svg`;
}

async function svgSource(src: string) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`${src}: ${res.status}`);
  // Firefox can't draw an SVG on a canvas unless the file states its own size.
  const svg = (await res.text()).replace(/<svg([^>]*?)viewBox="0 0 (\d+) (\d+)"/, '<svg$1width="$2" height="$3" viewBox="0 0 $2 $3"');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Loads an image from this site. Returns null when it can't, so a missing logo never blocks a card. */
export async function loadImage(src: string | undefined): Promise<HTMLImageElement | null> {
  if (!src) return null;
  try {
    const img = new Image();
    img.src = src.endsWith(".svg") ? await svgSource(src) : src;
    await img.decode();
    return img;
  } catch {
    return null;
  }
}

let extended: FontFace | undefined;

/**
 * The site's Inter covers Western European letters. Names such as "Łukasz" or
 * "Şebnem" need the extended file; any other script uses the device's own font.
 */
export async function loadFonts(text: string): Promise<string> {
  const site = getComputedStyle(document.documentElement).getPropertyValue("--font-inter").split(",")[0]?.trim() || "Inter";
  if (!extended) {
    extended = new FontFace("BEA Inter Extended", `url(${new URL("../../../node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2", import.meta.url).href})`, {
      weight: "100 900",
      unicodeRange: "U+0100-02AF, U+1E00-1EFF, U+20A0-20CF",
    });
    document.fonts.add(extended);
  }
  const stack = `${site}, "BEA Inter Extended", system-ui, sans-serif`;
  // Settled, not all: if a font can't load the card still renders in the fallback.
  await Promise.allSettled([400, 500, 600, 700].map((w) => document.fonts.load(`${w} 40px ${stack}`, `Best Education ${text}`)));
  return stack;
}
