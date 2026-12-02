export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://njfurnitures.vercel.app"
).replace(/\/+$/, "");

export const SHOWROOM_ADDRESS =
  "Shop No. 01, Opp. Vispute College, Podi, Sector 16, New Panvel East, Panvel, Navi Mumbai, Maharashtra 410206";

export const SHOWROOM_LANDMARK =
  "Opposite Vispute College, Podi, Sector 16, New Panvel East";

export const SHOWROOM_MAPS_LINK = "https://share.google/s0xYDDqzEMBgNDJ8G";

export const SHOWROOM_EMBED_URL =
  "https://maps.google.com/maps?q=Shop%20No%2001%20Opp%20Vispute%20College%20Sector%2016%20New%20Panvel%20East%20Maharashtra%20410206&t=&z=16&ie=UTF8&iwloc=&output=embed";

// XOR-encoded character codes decoded only client-side on interactive click
// so phone digits never appear in static HTML, JSON-LD, or plain JS string literals.
const PHONE_BYTES = [112, 98, 106, 123, 98, 99, 105, 106, 104, 111, 111, 107, 104, 105];
const XOR_MASK = 91;

export function decodeInteractivePhone(): string {
  if (typeof window === "undefined") return "";
  return PHONE_BYTES.map((b) => String.fromCharCode(b ^ XOR_MASK)).join("");
}
