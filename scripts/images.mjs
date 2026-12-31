// Makes the smaller copies of every photo that phones and cards download (see lib/imageLoader.ts).
// Runs by itself before `npm run dev` and `npm run build`; new photos only need to be dropped in public/images.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const from = "public/images";
const to = "public/_img";
const widths = [480, 900]; // keep in step with next.config.ts

let made = 0;
for (const file of fs.readdirSync(from, { recursive: true })) {
  if (!file.endsWith(".webp")) continue;
  const source = path.join(from, file);
  for (const width of widths) {
    const target = path.join(to, String(width), file);
    if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(source).mtimeMs) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const small = await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toBuffer();
    // Never serve a "small" copy that came out bigger than the original.
    if (small.length < fs.statSync(source).size) fs.writeFileSync(target, small);
    else fs.copyFileSync(source, target);
    made++;
  }
}
if (made) console.log(`images: ${made} smaller copies written to ${to}`);
