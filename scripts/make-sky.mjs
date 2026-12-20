#!/usr/bin/env node
// Paints the sky behind the hero and the closing panel: public/media/sky.webp.
//
//   node scripts/make-sky.mjs            2880 x 1620, plus a 1440 copy
//   node scripts/make-sky.mjs --draft    720 x 405 PNG to look at while tuning
//
// No photograph and no image model: the picture is computed here. A blue gradient,
// then clouds from warped gradient noise, lit from the upper left, thinning toward the
// top (where the notch hangs) and washing out to white at the bottom (where the page
// begins). Everything is seeded, so the same script always gives the same sky.
// Needs cwebp on the PATH.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "media");
const draft = process.argv.includes("--draft");
const W = draft ? 720 : 2880;
const H = draft ? 405 : 1620;

// ---- noise -----------------------------------------------------------------

const GRADS = 256;
const gx = new Float64Array(GRADS);
const gy = new Float64Array(GRADS);
for (let i = 0; i < GRADS; i++) {
  const a = (i / GRADS) * Math.PI * 2;
  gx[i] = Math.cos(a);
  gy[i] = Math.sin(a);
}

function hash(ix, iy) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) & (GRADS - 1);
}

function noise(x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = hash(x0, y0);
  const b = hash(x0 + 1, y0);
  const c = hash(x0, y0 + 1);
  const d = hash(x0 + 1, y0 + 1);
  const na = gx[a] * fx + gy[a] * fy;
  const nb = gx[b] * (fx - 1) + gy[b] * fy;
  const nc = gx[c] * fx + gy[c] * (fy - 1);
  const nd = gx[d] * (fx - 1) + gy[d] * (fy - 1);
  const top = na + (nb - na) * u;
  const bottom = nc + (nd - nc) * u;
  return (top + (bottom - top) * v) * 1.41;
}

function fbm(x, y, octaves) {
  let amplitude = 0.5;
  let sum = 0;
  let total = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amplitude * noise(x, y);
    total += amplitude;
    amplitude *= 0.5;
    // Rotate a little each octave so the grid never lines up with itself.
    const nx = x * 1.616 - y * 1.176;
    y = x * 1.176 + y * 1.616;
    x = nx;
  }
  return sum / total;
}

// Cellular noise: 1 at a cell's feature point, falling to 0 between points. Summed over
// a few sizes it gives the rounded, heaped look of cumulus that smooth noise cannot.
function cells(x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  let nearest = 9;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const cx = x0 + dx;
      const cy = y0 + dy;
      const h = hash(cx, cy);
      const k = hash(cx + 57, cy - 113);
      const px = cx + 0.5 + (h / GRADS - 0.5) * 0.9 - x;
      const py = cy + 0.5 + (k / GRADS - 0.5) * 0.9 - y;
      const d = px * px + py * py;
      if (d < nearest) nearest = d;
    }
  }
  return 1 - Math.min(1, Math.sqrt(nearest));
}

function heaps(x, y) {
  return 0.57 * cells(x, y) + 0.29 * cells(x * 2.07 + 3.1, y * 2.07 + 1.7) + 0.14 * cells(x * 4.3 + 7.9, y * 4.3 + 5.3);
}

// ---- picture ---------------------------------------------------------------

const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
const smooth = (a, b, t) => {
  const k = clamp01((t - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const mix = (a, b, t) => a + (b - a) * t;

// Sky colours from the top of the picture to the bottom, as [stop, r, g, b].
const SKY = [
  [0.0, 62, 139, 240],
  [0.28, 104, 170, 247],
  [0.58, 160, 204, 252],
  [0.82, 212, 232, 255],
  [1.0, 255, 255, 255],
];

function sky(y) {
  for (let i = 1; i < SKY.length; i++) {
    if (y <= SKY[i][0]) {
      const [y0, r0, g0, b0] = SKY[i - 1];
      const [y1, r1, g1, b1] = SKY[i];
      const t = smooth(0, 1, (y - y0) / (y1 - y0)) * 0.6 + ((y - y0) / (y1 - y0)) * 0.4;
      return [mix(r0, r1, t), mix(g0, g1, t), mix(b0, b1, t)];
    }
  }
  return [255, 255, 255];
}

const aspect = W / H;
const LIGHT = [-0.55, -0.84]; // toward the light, in picture space
const pixels = Buffer.alloc(W * H * 3);

for (let j = 0; j < H; j++) {
  const y = (j + 0.5) / H;
  const [sr, sg, sb] = sky(y);
  // The cloud deck recedes toward the bottom of the picture: far clouds are smaller.
  const depth = 1 / (1.42 - y);
  // How much cloud this row may hold: none behind the notch, most low down.
  const band = smooth(0.1, 0.62, y) * (1 - 0.35 * smooth(0.86, 1.0, y));
  for (let i = 0; i < W; i++) {
    const x = (i + 0.5) / W;
    const px = (x - 0.5) * aspect * depth * 1.25 + 11.3;
    const py = depth * 1.9 + 4.7;

    // A soft wobble so the heaps do not sit on a grid.
    const wx = px + 0.22 * fbm(px * 1.3 + 1.7, py * 1.3 + 9.2, 3);
    const wy = py + 0.22 * fbm(px * 1.3 + 8.3, py * 1.3 + 2.8, 3);

    // Keep the middle of the picture, where the headline sits, a little clearer.
    const centre = 1 - 0.3 * Math.exp(-(((x - 0.5) / 0.22) ** 2)) * (1 - smooth(0.62, 0.92, y));
    const cover = band * centre;

    const field = (ax, ay) => {
      const broad = fbm(ax * 0.55, ay * 0.55, 4) * 0.5 + 0.5;
      const heap = heaps(ax * 1.15, ay * 1.15);
      return broad * 0.6 + heap * 0.58 + fbm(ax * 5.2, ay * 5.2, 5) * 0.12;
    };
    const n = field(wx, wy);
    const threshold = mix(1.02, 0.585, cover);
    const density = smooth(threshold, threshold + 0.1, n);

    let r = sr;
    let g = sg;
    let b = sb;
    if (density > 0.001) {
      const e = 0.07;
      const lit = field(wx + LIGHT[0] * e, wy + LIGHT[1] * e);
      // Bright where the heap faces the light, a cool shade on the side turned away.
      const shade = clamp01(0.72 + (n - lit) * 3.0 - smooth(0, 0.45, n - threshold) * 0.14);
      const cr = mix(178, 255, shade);
      const cg = mix(203, 255, shade);
      const cb = mix(240, 255, shade);
      const alpha = density * 0.96;
      r = mix(r, cr, alpha);
      g = mix(g, cg, alpha);
      b = mix(b, cb, alpha);
    }

    // Wash out to the page's white at the very bottom.
    const fade = smooth(0.8, 1.0, y);
    r = mix(r, 255, fade);
    g = mix(g, 255, fade);
    b = mix(b, 255, fade);

    // One level of ordered noise so the gradient never bands.
    const dither = (hash(i * 7 + 3, j * 13 + 5) / (GRADS - 1) - 0.5) * 1.2;
    const o = (j * W + i) * 3;
    pixels[o] = Math.max(0, Math.min(255, Math.round(r + dither)));
    pixels[o + 1] = Math.max(0, Math.min(255, Math.round(g + dither)));
    pixels[o + 2] = Math.max(0, Math.min(255, Math.round(b + dither)));
  }
}

// ---- files -----------------------------------------------------------------

function crc32(buffer) {
  let c = ~0;
  for (let i = 0; i < buffer.length; i++) {
    c ^= buffer[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, "latin1");
  const tail = Buffer.alloc(4);
  tail.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, tail]);
}

function png(width, height, rgb) {
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let row = 0; row < height; row++) {
    rgb.copy(raw, row * (width * 3 + 1) + 1, row * width * 3, (row + 1) * width * 3);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.writeUInt8(8, 8);
  header.writeUInt8(2, 9);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", zlib.deflateSync(raw, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

if (draft) {
  const file = path.join(os.tmpdir(), "perch-sky-draft.png");
  fs.writeFileSync(file, png(W, H, pixels));
  console.log(file);
} else {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "perch-sky-"));
  const source = path.join(tmp, "sky.png");
  fs.writeFileSync(source, png(W, H, pixels));
  fs.mkdirSync(out, { recursive: true });
  const encode = (name, extra) => {
    const file = path.join(out, name);
    execFileSync("cwebp", ["-quiet", "-q", "86", "-m", "6", "-sharp_yuv", ...extra, source, "-o", file]);
    console.log(`${name}  ${Math.round(fs.statSync(file).size / 1024)} KB`);
  };
  encode("sky.webp", []);
  encode("sky-1440.webp", ["-resize", "1440", "810"]);
  fs.rmSync(tmp, { recursive: true, force: true });
}
