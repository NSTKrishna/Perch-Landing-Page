#!/usr/bin/env node
// Draws the picture shown when the site's link is shared: src/app/opengraph-image.jpg
// and twitter-image.jpg, each with its alt text beside it.
//
//   npm run build && node scripts/make-og.mjs
//
// Needs Google Chrome (or CHROME=/path/to/chrome) and ffmpeg. Run the build first: the
// headline is set in the page's own font, which the build fetches into .next. Chrome is
// started without a window.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chrome =
  process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const HEADLINE = "Your notch has been waiting.";
const LINE = "Claude Code and Codex in your MacBook’s notch.";
const ALT =
  "Perch: a blue sky with a MacBook notch open at the top, showing a chat with a coding agent. Below it, the words “Your notch has been waiting.”";

const uri = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const media = (name) => uri(path.join(root, "public", "media", name), "image/webp");

/** Whether a CSS unicode-range (U+41, U+100-2BA, U+??) includes a character. */
function covers(range, code) {
  return range.split(",").some((part) => {
    const found = part.trim().match(/^U\+([0-9A-F?]+)(?:-([0-9A-F]+))?$/i);
    if (!found) return false;
    const from = parseInt(found[1].replace(/\?/g, "0"), 16);
    const to = parseInt(found[2] ?? found[1].replace(/\?/g, "F"), 16);
    return code >= from && code <= to;
  });
}

/** The Latin cut of Inter, from the stylesheet the build wrote. */
function inter() {
  const chunks = path.join(root, ".next", "static", "chunks");
  if (!fs.existsSync(chunks)) throw new Error("Run `npm run build` first.");
  for (const name of fs.readdirSync(chunks).filter((file) => file.endsWith(".css"))) {
    const css = fs.readFileSync(path.join(chunks, name), "utf8");
    for (const face of css.match(/@font-face\s*\{[^}]*\}/g) ?? []) {
      if (!/font-family:\s*["']?Inter["']?\s*[;}]/.test(face)) continue;
      const range = face.match(/unicode-range:\s*([^;}]+)/)?.[1];
      if (range && !covers(range, "A".codePointAt(0))) continue;
      const url = face.match(/url\(["']?([^"')]+\.woff2)/)?.[1];
      if (url) return path.resolve(chunks, url);
    }
  }
  throw new Error("Could not find Inter in the build output.");
}

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: Inter;
    font-weight: 100 900;
    src: url(${uri(inter(), "font/woff2")}) format("woff2");
  }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    background: #a0ccfc url(${media("sky.webp")}) top center / 100% auto no-repeat;
    color: #0a0a0a;
    font-family: Inter, sans-serif;
    font-optical-sizing: auto;
    -webkit-font-smoothing: antialiased;
    text-align: center;
  }
  .notch { position: absolute; top: 0; left: 50%; width: 672px; margin-left: -336px; }
  h1 {
    position: absolute; top: 268px; left: 0; right: 0;
    font-size: 78px; font-weight: 600; line-height: 1; letter-spacing: -0.04em;
  }
  p {
    position: absolute; top: 366px; left: 0; right: 0;
    font-size: 29px; line-height: 1.3; letter-spacing: -0.015em; color: rgb(10 10 10 / 0.74);
  }
  .mark {
    position: absolute; bottom: 52px; left: 0; right: 0;
    display: flex; align-items: center; justify-content: center; gap: 16px;
    font-size: 40px; font-weight: 600; line-height: 1; letter-spacing: -0.04em;
  }
  .mark img { width: 62px; height: 62px; }
</style>
<img class="notch" src="${media("hero-notch-open.webp")}" alt="">
<h1>${HEADLINE}</h1>
<p>${LINE}</p>
<div class="mark"><img src="${media("app-icon.webp")}" alt="">perch.</div>
`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "perch-og-"));
const page = path.join(tmp, "og.html");
const shot = path.join(tmp, "og.png");
fs.writeFileSync(page, html);

execFileSync(
  chrome,
  [
    "--headless=new",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=4000",
    `--user-data-dir=${path.join(tmp, "profile")}`,
    `--screenshot=${shot}`,
    pathToFileURL(page).href,
  ],
  { stdio: ["ignore", "ignore", "ignore"] },
);

const out = path.join(root, "src", "app");
for (const name of ["opengraph-image", "twitter-image"]) {
  execFileSync("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", shot,
    "-vf", "crop=1200:630:0:0",
    "-q:v", "2",
    "-update", "1",
    path.join(out, `${name}.jpg`),
  ]);
  // No newline at the end: the whole file becomes the alt text.
  fs.writeFileSync(path.join(out, `${name}.alt.txt`), ALT);
  const kb = Math.round(fs.statSync(path.join(out, `${name}.jpg`)).size / 1000);
  console.log(`${name}.jpg  1200x630  ${kb} KB`);
}

fs.rmSync(tmp, { recursive: true, force: true });
