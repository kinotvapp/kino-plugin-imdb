// Generates icon.png (256x256): dark bg, rounded yellow badge, black bitmap "KIMDb". No deps (zlib only).
import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const N = 256, R = 24, CELL = 7;
const G = {
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  b: ["10000", "10000", "11110", "10001", "10001", "10001", "11110"],
};
const text = "KIMDb";
const tw = (text.length * 5 + (text.length - 1)) * CELL, th = 7 * CELL;
const tx = (N - tw) >> 1, ty = (N - th) >> 1;
const bx0 = 10, bx1 = N - 10, by0 = 70, by1 = N - 70;

const inBadge = (x, y) => {
  if (x < bx0 || x >= bx1 || y < by0 || y >= by1) return false;
  const cx = Math.min(Math.max(x, bx0 + R), bx1 - R - 1), cy = Math.min(Math.max(y, by0 + R), by1 - R - 1);
  return (x - cx) ** 2 + (y - cy) ** 2 <= R * R;
};
const inText = (x, y) => {
  const px = x - tx, py = y - ty;
  if (px < 0 || py < 0 || px >= tw || py >= th) return false;
  const col = Math.floor(px / CELL), row = Math.floor(py / CELL);
  const li = Math.floor(col / 6), lc = col % 6;
  return lc < 5 && G[text[li]][row][lc] === "1";
};

const raw = Buffer.alloc((N * 3 + 1) * N);
for (let y = 0; y < N; y++) {
  raw[y * (N * 3 + 1)] = 0;
  for (let x = 0; x < N; x++) {
    const c = inText(x, y) ? [0, 0, 0] : inBadge(x, y) ? [0xf5, 0xc5, 0x18] : [0x0f, 0x0f, 0x0f];
    raw.set(c, y * (N * 3 + 1) + 1 + x * 3);
  }
}
const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = ~0; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; };
const chunk = (t, d) => {
  const tb = Buffer.from(t), len = Buffer.alloc(4), cr = Buffer.alloc(4);
  len.writeUInt32BE(d.length); cr.writeUInt32BE(crc(Buffer.concat([tb, d])));
  return Buffer.concat([len, tb, d, cr]);
};
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(N, 0); ihdr.writeUInt32BE(N, 4); ihdr[8] = 8; ihdr[9] = 2;
writeFileSync(new URL("../icon.png", import.meta.url), Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0)),
]));
