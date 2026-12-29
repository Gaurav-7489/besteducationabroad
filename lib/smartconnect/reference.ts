// No 0/O, 1/I/L: these get read out over the phone.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const TOKEN = new RegExp(`^[${ALPHABET}]{6}$`);

/** Random part of a reference. Made on the device; it is a label for the conversation, not a registration number. */
export function createToken(length = 6) {
  const limit = 256 - (256 % ALPHABET.length); // reject the tail so every letter is equally likely
  let out = "";
  while (out.length < length) for (const b of crypto.getRandomValues(new Uint8Array(length * 2))) if (b < limit && out.length < length) out += ALPHABET[b % ALPHABET.length];
  return out;
}
