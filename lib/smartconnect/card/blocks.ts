import { programmes } from "../../site";
import { formatDay, weekday } from "../time";
import { isUndecided, type Block, type Field, type Section } from "../templates";
import type { IconName } from "./icons";
import { color, INNER, MARGIN, panel, type Painter } from "./painter";

/** Images a card needs, loaded before layout starts. Keys are the country or logo name. */
export type Images = { logo: HTMLImageElement | null; flags: Map<string, HTMLImageElement | null>; unis: Map<string, HTMLImageElement | null> };

const PAD = 34;
const GAP = 20;
const LABEL = { size: 25, weight: 600, color: color.muted, tracking: 1.5, lineHeight: 34 } as const;

const programmeIcons: IconName[] = ["business", "engineering", "health", "technology", "humanities", "diploma"];
const programmeIcon = (title?: string): IconName => programmeIcons[programmes.findIndex((p) => p.title === title)] ?? "degree";

/** First and last name for people, first two words for institutions. */
export const initials = (name: string, institution = false) => {
  const words = name.split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w));
  const first = (w?: string) => (w ? ([...w].find((c) => /[\p{L}\p{N}]/u.test(c)) ?? "") : "");
  return (first(words[0]) + (words.length > 1 ? first(words[institution ? 1 : words.length - 1]) : "")).toUpperCase();
};

export function label(p: Painter, text: string, x: number, y: number, max: number, tint: string = LABEL.color, align?: "right") {
  return p.text(text.toUpperCase(), x, y, max, { ...LABEL, color: tint }, align);
}

/** Label over value. Returns the height used. */
function field(p: Painter, f: Field, x: number, y: number, w: number, size = 38) {
  const h = label(p, f.label, x, y, w) + 4;
  const s = p.fit(f.value, w, { size, weight: 600, lineHeight: size * 1.28 }, size - 8);
  return h + p.text(f.value, x, y + h, w, s);
}

/** Side by side when both values fit at a readable size, otherwise stacked, so long emails are never squeezed. */
export function fields(p: Painter, items: Field[], x: number, y: number, w: number) {
  const gap = 48;
  if (items.length === 2) {
    const [a, b] = items.map((f) => p.width(f.value, { size: 36, weight: 600 }) + 2);
    if (a + gap + b <= w) {
      const first = Math.min(Math.max(a, (w - gap) / 2), w - gap - b);
      return Math.max(field(p, items[0], x, y, first, 36), field(p, items[1], x + first + gap, y, w - gap - first, 36));
    }
  }
  let h = 0;
  items.forEach((f, i) => {
    if (i) h += 26;
    h += field(p, f, x, y + h, w);
  });
  return h;
}

export function monogram(p: Painter, name: string, x: number, y: number, size: number, radius: number, institution?: boolean) {
  const text = initials(name, institution);
  if (!text) {
    p.rect(x, y, size, size, color.forest, radius);
    p.icon("degree", x + size * 0.26, y + size * 0.26, size * 0.48, color.sun);
    return;
  }
  p.rect(x, y, size, size, color.forest, radius);
  p.text(text, x, y, size, { size: size * 0.4, weight: 700, color: color.sun, lineHeight: size }, "center");
}

function flag(p: Painter, images: Images, country: string, x: number, y: number, w: number, h: number) {
  const img = images.flags.get(country);
  if (img) p.image(img, x, y, w, h, { radius: 12, stroke: color.line });
  else {
    p.rect(x, y, w, h, color.paper2, 12);
    p.icon("plane", x + w / 2 - 26, y + h / 2 - 26, 52, color.forest);
  }
}

type Tile = Extract<Block, { type: "place" | "programme" }>;

/** Destination and programme tiles. Alone they run the full width; together they sit side by side at equal height. */
function tiles(p: Painter, images: Images, items: Tile[], y: number) {
  const w = (INNER - GAP * (items.length - 1)) / items.length;
  const back = p.behind();
  const heights = items.map((b, i) => {
    const x = MARGIN + i * (w + GAP) + PAD;
    const full = items.length === 1;
    const art = 99;
    const artW = b.type === "place" ? 132 : art;
    if (b.type === "place") flag(p, images, b.country, x, y + PAD, artW, art);
    else {
      p.rect(x, y + PAD, art, art, color.forest, 22);
      p.icon(programmeIcon(b.programme), x + 24, y + PAD + 24, 51, color.sun);
    }
    const tx = full ? x + artW + 30 : x;
    const tw = MARGIN + i * (w + GAP) + w - PAD - tx;
    let ty = full ? y + PAD : y + PAD + art + 26;
    ty += label(p, b.label, tx, ty, tw) + 4;
    const value = b.type === "place" ? b.country : (b.programme ?? b.details[0].value);
    ty += p.text(value, tx, ty, tw, { size: 42, weight: 700, lineHeight: 50 });
    if (b.type === "programme") {
      const details = b.programme ? b.details : b.details.slice(1);
      for (const d of details) {
        ty += 6;
        ty += p.text(isUndecided(d.value) ? `${d.label}: ${d.value.toLowerCase()}` : d.value, tx, ty, tw, { size: 33, weight: 500, color: color.muted, lineHeight: 42 });
      }
    }
    return Math.max(ty, y + PAD + art) + PAD - y;
  });
  const h = Math.max(...heights);
  back((c) => items.forEach((_, i) => panel(c, MARGIN + i * (w + GAP), y, w, h, color.white, 26, color.line)));
  return h;
}

function block(p: Painter, images: Images, b: Block, y: number): number {
  const x = MARGIN + PAD;
  const w = INNER - PAD * 2;
  switch (b.type) {
    case "place":
    case "programme":
      return tiles(p, images, [b], y);

    case "university": {
      const back = p.behind();
      const logo = b.logo ? images.unis.get(b.logo) : null;
      const lw = 250;
      if (logo) p.image(logo, x, y + PAD, lw, 170, { fit: "contain" });
      else p.icon("building", x + 65, y + PAD + 25, 120, color.forest);
      const tx = x + lw + 40;
      let ty = y + PAD + 4;
      ty += label(p, b.label, tx, ty, w - lw - 40) + 4;
      ty += p.text(b.name, tx, ty, w - lw - 40, { size: 44, weight: 700, lineHeight: 52 });
      if (b.country) {
        ty += 14;
        flag(p, images, b.country, tx, ty, 56, 42);
        p.text(b.country, tx + 72, ty, 400, { size: 34, weight: 500, color: color.muted, lineHeight: 42 });
        ty += 42;
      }
      const h = Math.max(ty - y, PAD + 170) + PAD;
      back((c) => panel(c, MARGIN, y, INNER, h, color.white, 26, color.line));
      return h;
    }

    case "person": {
      const back = p.behind();
      monogram(p, b.name, x, y + PAD, 116, 58);
      const tx = x + 116 + 30;
      const tw = w - 146;
      let ty = y + PAD;
      ty += label(p, b.label, tx, ty, tw) + 2;
      ty += p.text(b.name, tx, ty, tw, { size: 46, weight: 700, lineHeight: 54 });
      if (b.role) ty += p.text(b.role, tx, ty + 2, tw, { size: 33, weight: 500, color: color.muted, lineHeight: 42 }) + 2;
      const h = Math.max(ty - y, PAD + 116) + PAD;
      back((c) => panel(c, MARGIN, y, INNER, h, color.white, 26, color.line));
      return h;
    }

    case "schedule": {
      const back = p.behind();
      const clock = (tx: number, ty: number, tw: number) => {
        const h = p.text(b.time, tx, ty, tw, { size: 104, weight: 700, color: color.ink, lineHeight: 112 });
        return h + 6 + p.text(b.timezone, tx, ty + h + 6, tw, { size: 40, weight: 500, color: color.muted, lineHeight: 50 });
      };
      if (!b.date) {
        const h = PAD + clock(x, y + PAD, w) + PAD;
        back((c) => panel(c, MARGIN, y, INNER, h, color.white, 26, color.line));
        return h;
      }
      // Like a tear-off calendar page: weekday, day, month.
      const [day, month, year] = formatDay(b.date).split(" ");
      const cw = 330;
      const h = 300;
      back((c) => {
        panel(c, MARGIN, y, INNER, h, color.white, 26, color.line);
        panel(c, MARGIN, y, cw, h, color.forest, 26);
        c.fillRect(MARGIN + cw - 26, y, 26, h);
      });
      p.text(weekday(b.date), MARGIN, y + 28, cw, { size: 34, weight: 600, color: color.sun, lineHeight: 44 }, "center");
      p.text(day, MARGIN, y + 72, cw, { size: 132, weight: 700, color: color.white, lineHeight: 140 }, "center");
      p.text(`${month} ${year}`, MARGIN, y + 216, cw, { size: 34, weight: 600, color: color.white, lineHeight: 44 }, "center");
      clock(MARGIN + cw + 48, y + 64, INNER - cw - 48 - PAD);
      return h;
    }

    case "steps": {
      const n = b.steps.length;
      const col = INNER / n;
      const cy = y + 26;
      p.line(MARGIN + col / 2, cy, MARGIN + INNER - col / 2, color.line, 6);
      let h = 0;
      b.steps.forEach((s, i) => {
        const on = s === b.current;
        const cx = MARGIN + col * (i + 0.5);
        p.draw((c) => {
          c.beginPath();
          c.arc(cx, cy, on ? 24 : 12, 0, Math.PI * 2);
          c.fillStyle = on ? color.sun : color.line;
          c.fill();
          if (!on) return;
          c.lineWidth = 8;
          c.strokeStyle = color.forest;
          c.stroke();
        });
        h = Math.max(h, p.text(s, cx - col / 2 + 8, cy + 46, col - 16, { size: 31, weight: on ? 700 : 400, color: on ? color.ink : color.muted, lineHeight: 39 }, "center"));
      });
      return 72 + h;
    }

    case "highlight": {
      const back = p.behind();
      const s = p.fit(b.value, w, { size: 54, weight: 700, lineHeight: 64 }, 44);
      const h = PAD + label(p, b.label, x, y + PAD, w, "#5c4a10") + 6 + p.text(b.value, x, y + PAD + 40, w, s) + PAD;
      back((c) => panel(c, MARGIN, y, INNER, h, color.sunSoft, 26));
      return h;
    }

    case "rows": {
      const lw = 370;
      let ty = y;
      b.items.forEach((f, i) => {
        if (i) p.line(MARGIN, ty, MARGIN + INNER);
        ty += 22;
        const s = p.fit(f.value, INNER - lw, { size: 38, weight: 600, lineHeight: 48 }, 32);
        const left = p.text(f.label, MARGIN, ty, lw - 20, { size: 33, weight: 500, color: color.muted, lineHeight: 48 });
        ty += Math.max(left, p.text(f.value, MARGIN + lw, ty, INNER - lw, { ...s, lineHeight: 48 })) + 22;
      });
      return ty - y;
    }

    case "tags": {
      const s = { size: 33, weight: 600, lineHeight: 42 } as const;
      let tx = MARGIN;
      let ty = y;
      for (const t of b.items) {
        const tw = Math.min(p.width(t, s), INNER - 60) + 60;
        if (tx > MARGIN && tx + tw > MARGIN + INNER) {
          tx = MARGIN;
          ty += 74 + 14;
        }
        p.rect(tx, ty, tw, 74, color.sunSoft, 37);
        p.text(t, tx + 30, ty + 16, tw - 58, s);
        tx += tw + 14;
      }
      return ty + 74 - y;
    }

    case "text": {
      const back = p.behind();
      const h = PAD + p.text(b.text, x, y + PAD, w, { size: 38, lineHeight: 56 }) + PAD;
      back((c) => panel(c, MARGIN, y, INNER, h, color.white, 26, color.line));
      return h;
    }
  }
}

export function section(p: Painter, images: Images, s: Section, index: number) {
  const n = String(index + 1).padStart(2, "0");
  const style = { size: 27, weight: 700, tracking: 2, lineHeight: 36 } as const;
  const heading = s.heading.toUpperCase();
  p.text(n, MARGIN, p.y, 80, { ...style, color: color.leaf });
  p.text(heading, MARGIN + 58, p.y, INNER, style);
  p.line(MARGIN + 58 + p.width(heading, style) + 22, p.y + 18, MARGIN + INNER);
  p.y += 36 + 26;

  for (let i = 0; i < s.blocks.length; i++) {
    const b = s.blocks[i];
    const next = s.blocks[i + 1];
    if (i) p.y += b.type === "rows" && s.blocks[i - 1].type !== "steps" ? 8 : GAP;
    if (b.type === "place" && next?.type === "programme") {
      p.y += tiles(p, images, [b, next], p.y);
      i++;
    } else p.y += block(p, images, b, p.y);
  }
  if (s.note) p.y += 16 + p.text(s.note, MARGIN, p.y + 16, INNER, { size: 30, color: color.muted, lineHeight: 40 });
}
