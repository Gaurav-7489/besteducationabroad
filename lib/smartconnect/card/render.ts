import { bea } from "../config";
import { formatCreated } from "../message";
import type { EnquiryDocument, Look } from "../templates";
import { flagSrc, loadFonts, loadImage } from "./assets";
import { fields, label, monogram, section, type Images } from "./blocks";
import { color, INNER, MARGIN, Painter, WIDTH } from "./painter";

type Theme = {
  bg: string;
  text: string;
  soft: string;
  strip: { bg: string; text: string };
  art: "waves" | "flag" | "none";
  /** Ticket edge: side notches and a dashed tear line under the header. */
  tear?: boolean;
  title: number;
};

const onDark = { text: color.paper, soft: "#c9d3c9" };
const sunStrip = { bg: color.sun, text: color.ink };

const themes: Record<Look, Theme> = {
  profile: { bg: color.forest, ...onDark, strip: sunStrip, art: "waves", title: 98 },
  destination: { bg: color.forest, ...onDark, strip: sunStrip, art: "flag", tear: true, title: 92 },
  institution: { bg: color.white, text: color.ink, soft: color.muted, strip: { bg: color.forest, text: color.paper }, art: "none", title: 94 },
  ticket: { bg: color.sun, text: color.ink, soft: "#4a3f16", strip: { bg: color.ink, text: color.paper }, art: "waves", tear: true, title: 92 },
  report: { bg: color.ink, text: color.paper, soft: "#c4c1b8", strip: sunStrip, art: "waves", title: 98 },
  compact: { bg: color.forest, ...onDark, strip: sunStrip, art: "none", title: 82 },
};

/** The rippled disc from the BEA logo, bleeding off the header's right edge. */
function waves(c: CanvasRenderingContext2D, height: number, dark: boolean) {
  const r = 200;
  const cx = WIDTH - 60;
  const cy = height - 105;
  c.save();
  c.beginPath();
  c.rect(0, 0, WIDTH, height);
  c.clip();
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.clip();
  c.strokeStyle = dark ? "rgba(255,255,255,0.11)" : "rgba(13,13,15,0.09)";
  c.lineWidth = 11;
  for (let y = cy - r; y <= cy + r; y += 27) {
    c.beginPath();
    for (let x = cx - r; x <= WIDTH; x += 6) c.lineTo(x, y + Math.sin(((x - cx) / 125) * Math.PI) * 10);
    c.stroke();
  }
  c.restore();
}

function header(p: Painter, doc: EnquiryDocument, images: Images, t: Theme) {
  const back = p.behind();
  const decorate = p.behind();
  const flagImage = t.art === "flag" && doc.country ? images.flags.get(doc.country) : null;
  const top = 56;

  // Brand
  if (images.logo) p.image(images.logo, MARGIN, top, 108, 108, { radius: 54 });
  p.text("Best Education\nAbroad", MARGIN + 130, top + 14, 400, { size: 35, weight: 700, color: t.text, lineHeight: 40 });
  // Reference, top right, where a counsellor looks first
  label(p, "Reference", MARGIN, top + 14, INNER, t.soft, "right");
  p.text(doc.reference, MARGIN, top + 50, INNER, { size: 35, weight: 700, color: t.text, lineHeight: 42 }, "right");

  // Title
  let y = top + 108 + 78;
  const max = flagImage ? 570 : INNER - (t.art === "waves" ? 230 : 0);
  const titleTop = y;
  y += p.text(doc.title, MARGIN, y, max, { size: t.title, weight: 700, color: t.text, lineHeight: t.title * 1.04 });
  y += 16 + p.text(doc.subtitle, MARGIN, y + 16, max, { size: 38, weight: 500, color: t.soft, lineHeight: 50 });
  if (flagImage) {
    const h = 246;
    const fy = titleTop + Math.max(0, (y - titleTop - h) / 2);
    p.rect(WIDTH - MARGIN - 338, fy - 5, 338, h + 10, color.white, 24);
    p.image(flagImage, WIDTH - MARGIN - 333, fy, 328, h, { radius: 20 });
    y = Math.max(y, fy + h);
  }
  y += 56;

  const height = y;
  back((c) => {
    c.fillStyle = t.bg;
    c.fillRect(0, 0, WIDTH, height);
  });
  if (t.art === "waves" || (t.art === "flag" && !flagImage)) decorate((c) => waves(c, height, t.text === color.paper));

  // Strip: what this is, and for when
  p.rect(0, y, WIDTH, 76, t.strip.bg);
  p.text(doc.strap, MARGIN, y, INNER, { size: 32, weight: 700, color: t.strip.text, lineHeight: 76 });
  y += 76;

  if (t.tear) {
    const at = y + 34;
    p.line(44, at, WIDTH - 44, "#bdb7a6", 4, [4, 14]);
    p.draw((c) => {
      c.fillStyle = "#d9d4c5";
      for (const x of [0, WIDTH]) {
        c.beginPath();
        c.arc(x, at, 24, 0, Math.PI * 2);
        c.fill();
      }
    });
    y += 34;
  }
  p.y = y;
}

function identity(p: Painter, doc: EnquiryDocument, images: Images) {
  p.y += 56;
  const size = 132;
  monogram(p, doc.identity.name, MARGIN, p.y, size, 34, doc.look === "institution");
  const x = MARGIN + size + 34;
  const w = INNER - size - 34;
  const s = p.fit(doc.identity.name, w, { size: 62, weight: 700, lineHeight: 70 }, 48);
  const nameLines = p.wrap(doc.identity.name, w, s).length;
  let y = p.y + (nameLines === 1 ? 8 : 0);
  y += p.text(doc.identity.name, x, y, w, s) + 2;
  const flag = doc.identity.country && images.flags.get(`round:${doc.identity.country}`);
  if (flag) p.image(flag, x, y + 3, 40, 40, { radius: 20, stroke: color.line });
  y += p.text(doc.identity.role, x + (flag ? 54 : 0), y, w - 54, { size: 35, weight: 500, color: color.muted, lineHeight: 46 });
  p.y = Math.max(p.y + size, y);
  if (doc.contacts.length) p.y += 36 + fields(p, doc.contacts, MARGIN, p.y + 36, INNER);
}

function footer(p: Painter, doc: EnquiryDocument, t: Theme) {
  const bg = t.bg === color.white || t.bg === color.sun ? color.ink : t.bg;
  p.y += 64;
  const y = p.y;
  p.rect(0, y, WIDTH, 176, bg);
  p.text("Direct website enquiry", MARGIN, y + 40, 520, { size: 32, weight: 700, color: color.paper, lineHeight: 44 });
  const from = p.fit(`From: ${doc.source}`, 520, { size: 29, color: "#c9cdc4", lineHeight: 42 }, 22);
  p.text(`From: ${doc.source}`, MARGIN, y + 90, 520, from);
  p.text(bea.website, MARGIN, y + 40, INNER, { size: 32, weight: 700, color: color.sun, lineHeight: 44 }, "right");
  p.text(formatCreated(doc.createdAt), MARGIN, y + 90, INNER, { size: 29, color: "#c9cdc4", lineHeight: 42 }, "right");
  p.y = y + 176;
}

async function loadImages(doc: EnquiryDocument): Promise<Images> {
  const countries = new Set<string>();
  const unis = new Set<string>();
  if (doc.country) countries.add(doc.country);
  for (const b of doc.sections.flatMap((s) => s.blocks)) {
    if ((b.type === "place" || b.type === "university") && b.country) countries.add(b.country);
    if (b.type === "university" && b.logo) unis.add(b.logo);
  }
  const home = doc.identity.country;
  const [logo, flags, uniLogos, homeFlag] = await Promise.all([
    loadImage("/images/logo.png"),
    Promise.all([...countries].map(async (c) => [c, await loadImage(flagSrc(c))] as const)),
    Promise.all([...unis].map(async (u) => [u, await loadImage(`/images/unis/${u}.webp`)] as const)),
    home ? loadImage(flagSrc(home, true)) : null,
  ]);
  const map = new Map<string, HTMLImageElement | null>(flags);
  if (home) map.set(`round:${home}`, homeFlag);
  return { logo, flags: map, unis: new Map(uniLogos) };
}

/** Draws the enquiry card as a 1080px wide PNG. Runs entirely in the browser. */
export async function renderCard(doc: EnquiryDocument): Promise<File> {
  const theme = themes[doc.look];
  const [family, images] = await Promise.all([loadFonts(JSON.stringify(doc)), loadImages(doc)]);
  const p = new Painter(family);
  header(p, doc, images, theme);
  identity(p, doc, images);
  doc.sections.forEach((s, i) => {
    p.y += 60;
    section(p, images, s, i);
  });
  footer(p, doc, theme);
  const blob = await p.toBlob(color.paper);
  return new File([blob], doc.fileName, { type: "image/png" });
}
