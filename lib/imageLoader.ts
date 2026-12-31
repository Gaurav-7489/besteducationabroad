/** Photos in public/images also exist 480 and 900 pixels wide (scripts/images.mjs); the browser picks the one that fits. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return width < 1000 && src.startsWith("/images/") && src.endsWith(".webp") ? `/_img/${width}${src.slice("/images".length)}` : src;
}
