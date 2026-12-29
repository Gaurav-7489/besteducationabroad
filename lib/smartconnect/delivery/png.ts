const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const WIDTH = 1080;

/**
 * Whether these bytes are one complete PNG shaped like an enquiry card: right
 * size and colour format, with nothing hidden after the image.
 */
export function isCard(bytes: Uint8Array) {
  if (bytes.length < 57 || SIGNATURE.some((b, i) => bytes[i] !== b)) return false;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const type = (at: number) => String.fromCharCode(...bytes.subarray(at + 4, at + 8));
  if (type(8) !== "IHDR" || view.getUint32(8) !== 13) return false;
  const height = view.getUint32(20);
  if (view.getUint32(16) !== WIDTH || height < 400 || height > 12_000) return false;
  // WhatsApp only takes 8-bit RGB or RGBA.
  if (bytes[24] !== 8 || (bytes[25] !== 2 && bytes[25] !== 6)) return false;
  let hasData = false;
  for (let at = 8; at + 12 <= bytes.length; at += 12 + view.getUint32(at)) {
    const name = type(at);
    if (name === "IDAT") hasData = true;
    if (name === "IEND") return hasData && at + 12 === bytes.length;
  }
  return false;
}
