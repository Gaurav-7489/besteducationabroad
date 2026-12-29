import { icons, type IconName } from "./icons";

export const WIDTH = 1080;
export const MARGIN = 64;
export const INNER = WIDTH - MARGIN * 2;

/** Site palette (app/globals.css) plus a deep green taken from the leaf in the BEA logo. */
export const color = {
  ink: "#0d0d0f",
  paper: "#f7f5ef",
  paper2: "#efece3",
  white: "#ffffff",
  sun: "#f2cf5b",
  sunSoft: "#f8e9b4",
  forest: "#123d2e",
  leaf: "#2c7a45",
  muted: "#5d5b55",
  line: "#dcd8cc",
};

export type TextStyle = {
  size: number;
  weight?: 400 | 500 | 600 | 700;
  color?: string;
  lineHeight?: number;
  /** Letter spacing in px. Positive values are for our own short labels only. */
  tracking?: number;
};

const segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
const graphemes = (s: string) => (segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : [...s]);

/**
 * Lays the card out top to bottom, measuring as it goes and queueing the
 * drawing. The canvas is only created once the full height is known, so
 * content can never be clipped or overlap.
 */
export class Painter {
  y = 0;
  private queue: ((c: CanvasRenderingContext2D) => void)[] = [];
  private measure: CanvasRenderingContext2D;

  constructor(private family: string) {
    const c = document.createElement("canvas").getContext("2d");
    if (!c) throw new Error("Canvas is not available");
    this.measure = c;
  }

  draw(fn: (c: CanvasRenderingContext2D) => void) {
    this.queue.push(fn);
  }

  /** Reserve a slot in the drawing order, for backgrounds whose size is known only after their content. */
  behind() {
    const at = this.queue.length;
    this.queue.push(() => {});
    return (fn: (c: CanvasRenderingContext2D) => void) => {
      this.queue[at] = fn;
    };
  }

  private font(c: CanvasRenderingContext2D, s: TextStyle) {
    c.font = `${s.weight ?? 400} ${s.size}px ${this.family}`;
  }

  width(text: string, s: TextStyle) {
    this.font(this.measure, s);
    return this.measure.measureText(text).width + (s.tracking ? s.tracking * graphemes(text).length : 0);
  }

  /** Word wrap that also breaks words (long emails, scripts without spaces) wider than the line. */
  wrap(text: string, max: number, s: TextStyle): string[] {
    const out: string[] = [];
    for (const paragraph of text.split("\n")) {
      let line = "";
      for (const word of paragraph.split(" ")) {
        const next = line ? `${line} ${word}` : word;
        if (this.width(next, s) <= max) {
          line = next;
          continue;
        }
        if (line) out.push(line);
        line = "";
        for (const g of graphemes(word)) {
          if (line && this.width(line + g, s) > max) {
            out.push(line);
            line = "";
          }
          line += g;
        }
      }
      out.push(line);
    }
    return out;
  }

  /** Largest size between `s.size` and `min` at which the text fits on one line; `min` if none does. */
  fit(text: string, max: number, s: TextStyle, min: number): TextStyle {
    let size = s.size;
    while (size > min && this.width(text, { ...s, size }) > max) size -= 2;
    return { ...s, size, lineHeight: s.lineHeight && (s.lineHeight * size) / s.size };
  }

  /** Draws wrapped text with its box starting at (x, y). Returns the height used. */
  text(text: string, x: number, y: number, max: number, s: TextStyle, align: "left" | "center" | "right" = "left") {
    const lh = s.lineHeight ?? Math.round(s.size * 1.3);
    const lines = this.wrap(text, max, s);
    this.draw((c) => {
      this.font(c, s);
      c.fillStyle = s.color ?? color.ink;
      c.textBaseline = "alphabetic";
      lines.forEach((l, i) => {
        const baseline = y + i * lh + lh / 2 + s.size * 0.355;
        const w = this.width(l, s);
        let at = align === "left" ? x : align === "right" ? x + max - w : x + (max - w) / 2;
        if (!s.tracking) return c.fillText(l, at, baseline);
        for (const g of graphemes(l)) {
          c.fillText(g, at, baseline);
          at += c.measureText(g).width + s.tracking;
        }
      });
    });
    return lines.length * lh;
  }

  rect(x: number, y: number, w: number, h: number, fill: string, radius = 0, stroke?: string) {
    this.draw((c) => panel(c, x, y, w, h, fill, radius, stroke));
  }

  line(x1: number, y: number, x2: number, stroke = color.line, width = 2, dash?: number[]) {
    this.draw((c) => {
      c.save();
      c.strokeStyle = stroke;
      c.lineWidth = width;
      if (dash) c.setLineDash(dash);
      c.beginPath();
      c.moveTo(x1, y);
      c.lineTo(x2, y);
      c.stroke();
      c.restore();
    });
  }

  icon(name: IconName, x: number, y: number, size: number, stroke: string, weight = 1.75) {
    this.draw((c) => {
      c.save();
      c.translate(x, y);
      c.scale(size / 24, size / 24);
      c.strokeStyle = stroke;
      c.lineWidth = weight;
      c.lineCap = c.lineJoin = "round";
      for (const d of icons[name]) c.stroke(new Path2D(d));
      c.restore();
    });
  }

  /** `cover` crops to fill the box, `contain` shows the whole image centred in it. */
  image(img: HTMLImageElement, x: number, y: number, w: number, h: number, { radius = 0, fit = "cover", stroke }: { radius?: number; fit?: "cover" | "contain"; stroke?: string } = {}) {
    this.draw((c) => {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const k = (fit === "cover" ? Math.max : Math.min)(w / iw, h / ih);
      c.save();
      roundRect(c, x, y, w, h, radius);
      c.clip();
      c.imageSmoothingQuality = "high";
      c.drawImage(img, x + (w - iw * k) / 2, y + (h - ih * k) / 2, iw * k, ih * k);
      c.restore();
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = 2;
        roundRect(c, x, y, w, h, radius);
        c.stroke();
      }
    });
  }

  async toBlob(background: string): Promise<Blob> {
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = Math.ceil(this.y);
    const c = canvas.getContext("2d", { alpha: false });
    if (!c) throw new Error("Canvas is not available");
    c.fillStyle = background;
    c.fillRect(0, 0, canvas.width, canvas.height);
    for (const fn of this.queue) fn(c);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/png"));
    canvas.width = canvas.height = 0; // Safari holds canvas memory until it is resized
    if (!blob) throw new Error("The browser could not create the image");
    return blob;
  }
}

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const k = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + k, y);
  c.arcTo(x + w, y, x + w, y + h, k);
  c.arcTo(x + w, y + h, x, y + h, k);
  c.arcTo(x, y + h, x, y, k);
  c.arcTo(x, y, x + w, y, k);
  c.closePath();
}

export function panel(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, radius = 0, stroke?: string) {
  roundRect(c, x, y, w, h, radius);
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 2;
    c.stroke();
  }
}
