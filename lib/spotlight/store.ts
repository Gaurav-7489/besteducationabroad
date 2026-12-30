import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { list, put } from "@vercel/blob";
import { defaultSpotlight, isUpload, parseSpotlight, type Spotlight } from "./content";

/**
 * Where the panel's content lives.
 * - On Vercel: Blob storage. Every save is a new file and the newest one wins, so
 *   the CDN never serves an old copy and earlier weeks stay recoverable.
 * - On your own machine: a file in BEA_DATA_DIR.
 */
const PREFIX = "spotlight/content-";
const token = () => process.env.BLOB_READ_WRITE_TOKEN;
const dir = () => process.env.BEA_DATA_DIR;
export const canStore = () => Boolean(token() || dir());

export async function readSpotlight(): Promise<Spotlight> {
  try {
    let raw: unknown;
    if (token()) {
      const files: { pathname: string; url: string }[] = [];
      let cursor: string | undefined;
      do {
        const page = await list({ prefix: PREFIX, cursor });
        files.push(...page.blobs);
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      // Names carry a fixed-width timestamp, so they sort by age.
      const newest = files.sort((a, b) => (a.pathname < b.pathname ? 1 : -1))[0];
      if (!newest) return defaultSpotlight;
      const res = await fetch(newest.url, { cache: "force-cache" }); // a file never changes once written
      if (!res.ok) return defaultSpotlight;
      raw = await res.json();
    } else if (dir()) {
      raw = JSON.parse(await readFile(join(dir()!, "spotlight.json"), "utf8"));
    }
    return raw ? (parseSpotlight(raw).content ?? defaultSpotlight) : defaultSpotlight;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") console.error("Spotlight: using the default content.", e);
    return defaultSpotlight;
  }
}

async function storeImage(image: string) {
  if (!isUpload(image) || !token()) return image;
  const [, ext, data] = image.match(/^data:image\/(\w+);base64,(.+)$/)!;
  const { url } = await put(`spotlight/images/${randomUUID()}.${ext}`, Buffer.from(data, "base64"), { access: "public", contentType: `image/${ext}` });
  return url;
}

export async function saveSpotlight(content: Spotlight): Promise<Spotlight> {
  const [poster, background] = await Promise.all([storeImage(content.poster), storeImage(content.background)]);
  const saved = { ...content, poster, background };
  const json = JSON.stringify(saved);
  if (token()) await put(`${PREFIX}${String(Date.now()).padStart(15, "0")}.json`, json, { access: "public", contentType: "application/json" });
  else {
    await mkdir(dir()!, { recursive: true });
    await writeFile(join(dir()!, "spotlight.json"), json);
  }
  return saved;
}
