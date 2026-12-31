#!/usr/bin/env node
// Rebuilds public/media from the Perch app repository's launch-film assets.
//
//   node scripts/make-media.mjs            every asset
//   node scripts/make-media.mjs hero dock  only the named ones
//
// Needs ffmpeg (libvpx-vp9 decoder, libx264) and cwebp on the PATH, and the app
// repository next to this one (or PERCH_APP=/path/to/NOTCHY).
//
// The app recordings are VP9 WebM with an alpha channel. Safari and Chrome disagree on
// which alpha video they can play, so each clip is written as one ordinary H.264 file
// with two halves stacked: the matte on top, the colour (already multiplied by the
// matte, over black) underneath. `src/components/alpha-video.tsx` puts the halves back
// together in a small WebGL shader. Half heights are multiples of 16 so the seam sits
// on a macroblock edge and the halves cannot bleed into each other.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = path.resolve(process.env.PERCH_APP ?? path.join(root, "..", "NOTCHY"));
const film = path.join(app, "videos", "perch-launch");
const rec = path.join(film, "assets", "recordings");
// The calls were recorded for a later film.
const callRec = path.join(app, "videos", "perch-calls", "assets", "recordings");
const out = path.join(root, "public", "media");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "perch-media-"));

const FPS = 60;
const f = (seconds) => Math.round(seconds * FPS);

function ffmpeg(args) {
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], {
    stdio: ["ignore", "inherit", "inherit"],
  });
}

/** Where a recording is: the ones named call-* have a folder of their own. */
function recording(name) {
  return path.join(name.startsWith("call-") ? callRec : rec, `${name}.webm`);
}

const TAGS = [
  "-color_range", "tv",
  "-colorspace", "bt709",
  "-color_primaries", "bt709",
  "-color_trc", "bt709",
];

/**
 * One piece of a recording, cropped and written as a lossless stacked (matte over
 * colour) intermediate. Times are seconds in the source; `to` is exclusive.
 */
function segment(id, crop, part) {
  const [w, h, x, y] = crop;
  const file = path.join(tmp, `${id}.mkv`);
  const from = f(part.from ?? 0);
  const to = f(part.to);
  let frames = to - from;
  const tail = [];
  if (part.reverse) tail.push("reverse");
  if (part.holdStart) {
    tail.push(`tpad=start_mode=clone:start_duration=${part.holdStart}`);
    frames += f(part.holdStart);
  }
  if (part.holdEnd) {
    tail.push(`tpad=stop_mode=clone:stop_duration=${part.holdEnd}`);
    frames += f(part.holdEnd);
  }
  const graph = [
    `[0:v]fps=${FPS},trim=start_frame=${from}:end_frame=${to},setpts=PTS-STARTPTS,` +
      `crop=${w}:${h}:${x}:${y},format=yuva420p,split[c][a]`,
    `[a]alphaextract,scale=in_range=full:out_range=limited,format=yuv420p[m]`,
    `color=black:s=${w}x${h}:r=${FPS},format=yuv420p[bg]`,
    `[bg][c]overlay=format=yuv420:shortest=1[p]`,
    `[m][p]vstack=inputs=2${tail.length ? "," + tail.join(",") : ""}[v]`,
  ].join(";");
  ffmpeg([
    "-c:v", "libvpx-vp9", "-i", recording(part.src),
    "-filter_complex", graph, "-map", "[v]",
    "-c:v", "libx264", "-qp", "0", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
    ...TAGS, file,
  ]);
  return { file, duration: frames / FPS, fade: part.fade ?? 0 };
}

/** Joins segments in order; `fade` on a part crossfades into it from the one before. */
function clip(name, crop, parts, { crf = 20 } = {}) {
  const segs = parts.map((part, i) => segment(`${name}-${i}`, crop, part));
  const inputs = segs.flatMap((s) => ["-i", s.file]);
  const graph = segs.map((_, i) => `[${i}:v]fps=${FPS},settb=AVTB[v${i}]`);
  let current = "v0";
  let length = segs[0].duration;
  for (let i = 1; i < segs.length; i++) {
    const s = segs[i];
    const next = `j${i}`;
    if (s.fade > 0) {
      const offset = (length - s.fade).toFixed(4);
      graph.push(
        `[${current}][v${i}]xfade=transition=fade:duration=${s.fade}:offset=${offset},settb=AVTB[${next}]`,
      );
      length += s.duration - s.fade;
    } else {
      graph.push(`[${current}][v${i}]concat=n=2:v=1:a=0,fps=${FPS},settb=AVTB[${next}]`);
      length += s.duration;
    }
    current = next;
  }
  const file = path.join(out, `${name}.mp4`);
  ffmpeg([
    ...inputs,
    "-filter_complex", graph.join(";"), "-map", `[${current}]`,
    "-c:v", "libx264", "-preset", "veryslow", "-crf", String(crf), "-tune", "animation",
    "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", String(FPS), "-g", String(FPS * 2),
    ...TAGS, "-movflags", "+faststart", "-an", file,
  ]);
  const kb = Math.round(fs.statSync(file).size / 1024);
  console.log(`${name}.mp4  ${crop[0]}x${crop[1] * 2}  ${length.toFixed(2)} s  ${kb} KB`);
}

/** One frame of a recording as a WebP that keeps its transparency. */
function still(name, crop, src, at) {
  const [w, h, x, y] = crop;
  const png = path.join(tmp, `${name}.png`);
  const n = f(at);
  ffmpeg([
    "-c:v", "libvpx-vp9", "-i", recording(src),
    "-vf",
    `fps=${FPS},trim=start_frame=${n}:end_frame=${n + 1},crop=${w}:${h}:${x}:${y},` +
      `scale=in_color_matrix=bt709:in_range=limited,format=rgba`,
    "-frames:v", "1", png,
  ]);
  const file = path.join(out, `${name}.webp`);
  execFileSync("cwebp", ["-quiet", "-q", "90", "-alpha_q", "100", "-m", "6", png, "-o", file]);
  console.log(`${name}.webp  ${Math.round(fs.statSync(file).size / 1024)} KB`);
}

// Crops are [width, height, x, y] in recording pixels (the recordings are @2x).
// Notch recordings are 1536 wide; the open notch spans 114..1421, so 1344 from x=96
// keeps it centred. Dock recordings are 792 x 1440 with the dock on the right edge.
// The skydive was recorded at that width already.
const NOTCH = (height, x = 96) => [1344, height, x, 0];
const STATUS = [864, 80, 336, 0];
const DOCK = [720, 1360, 72, 40];

const assets = {
  // Hover, ask, watch it work, look away, done. Starts and ends on the bare notch.
  hero() {
    const crop = NOTCH(512);
    clip("hero-notch", crop, [
      { src: "notch-chat-type", from: 0, to: 4.9 },
      { src: "notch-chat-steps", from: 0, to: 2.2, fade: 0.1 },
      // The same take a few seconds on, once the test run has been allowed.
      { src: "notch-approval", from: 4.75, to: 7.05, fade: 0.15 },
      // A later moment of the same run; played forward, back and forward again so the
      // three steps can be read before the pointer "leaves" and the notch retracts.
      { src: "notch-done", from: 0, to: 0.33, fade: 0.18 },
      { src: "notch-done", from: 0, to: 0.33, reverse: true },
      { src: "notch-done", from: 0, to: 0.8 },
      { src: "notch-chat-retract", from: 0.25, to: 2.4, fade: 0.15 },
      { src: "notch-done", from: 0.8, to: 3.6, fade: 0.15 },
      { src: "notch-chat-type", from: 0, to: 1 / FPS, holdEnd: 0.6, fade: 0.5 },
    ]);
    still("hero-notch", crop, "notch-chat-type", 0);
    still("hero-notch-open", crop, "notch-chat-steps", 2.1);
  },

  // Starts on the approval card so the first frame says what the clip is about.
  approval() {
    const crop = NOTCH(688);
    clip("approval", crop, [
      { src: "notch-approval", from: 2.0, to: 4.3 },
      { src: "notch-approval", from: 2.0, to: 4.3, reverse: true },
      { src: "notch-approval", from: 2.0, to: 6.6 },
      { src: "notch-approval", from: 1.0, to: 2.0, fade: 0.25 },
    ]);
    still("approval", crop, "notch-approval", 2.0);
  },

  // A session started in VS Code, followed from the notch.
  sessions() {
    const crop = NOTCH(624);
    clip("sessions", crop, [
      { src: "notch-continue", from: 0.6, to: 3.6 },
      { src: "notch-continue", from: 0.6, to: 3.6, reverse: true },
      { src: "notch-continue", from: 0.6, to: 3.6 },
      { src: "notch-continue", from: 0, to: 0.6, holdStart: 0.7, fade: 0.4 },
    ]);
    still("sessions", crop, "notch-continue", 0.6);
  },

  attach() {
    const crop = NOTCH(400);
    clip("attach", crop, [
      { src: "notch-attach", from: 0.9, to: 1.85 },
      { src: "notch-attach", from: 0.9, to: 1.85, reverse: true },
      { src: "notch-attach", from: 0.9, to: 1.85 },
      { src: "notch-attach", from: 0, to: 0.9, holdStart: 0.5, fade: 0.35 },
    ]);
    still("attach", crop, "notch-attach", 0.9);
  },

  // A call, from the question on: asked aloud, answered, done; then how it began.
  call() {
    const crop = NOTCH(1120);
    clip("call", crop, [
      { src: "call-question", from: 4.6, to: 7.0 },
      { src: "call-answer", from: 0.3, to: 4.7, fade: 0.15 },
      { src: "call-reply", from: 0.2, to: 3.5, holdEnd: 0.8, fade: 0.25 },
      { src: "call-start", from: 0.7, to: 7.0, fade: 0.4 },
      { src: "call-question", from: 2.8, to: 4.6, fade: 0.2 },
    ]);
    still("call", crop, "call-question", 4.6);
  },

  // The closed notch: a session starts elsewhere, works, finishes.
  status() {
    clip("status", STATUS, [
      { src: "notch-outside", from: 1.0, to: 6.2 },
      { src: "notch-done", from: 0.8, to: 3.8, fade: 0.15 },
      { src: "notch-outside", from: 0, to: 1.0, holdStart: 0.6, fade: 0.5 },
    ]);
    still("status", STATUS, "notch-outside", 1.0);
    // The same notch once the work is finished, for the page's closing panel.
    still("done", STATUS, "notch-done", 2.0);
  },

  // Two pets, one after the other. Starts with the first in the air, and the news on its tag.
  skydive() {
    const crop = NOTCH(704, 0);
    clip("skydive", crop, [
      { src: "skydive", from: 3.0, to: 16.7 },
      { src: "skydive", from: 0, to: 3.0, fade: 0.3 },
    ]);
    still("skydive", crop, "skydive", 3.0);
  },

  // The side dock: chats by day, a folder's own chats, a search; then away and out again.
  dock() {
    clip("dock", DOCK, [
      { src: "dock-lists", from: 2.0, to: 14.4 },
      { src: "dock-lists", from: 0.3, to: 2.0, fade: 0.4 },
    ]);
    still("dock", DOCK, "dock-lists", 2.0);
  },

  // The launch film, re-encoded for the web. It only loads when someone presses play.
  film() {
    const file = path.join(out, "film.mp4");
    ffmpeg([
      "-i", path.join(film, "renders", "perch-launch-60s.mp4"),
      "-vf", "fps=30",
      "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-profile:v", "high",
      "-pix_fmt", "yuv420p", ...TAGS,
      "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", file,
    ]);
    console.log(`film.mp4  ${(fs.statSync(file).size / 1048576).toFixed(1)} MB`);
    const poster = path.join(out, "film-poster.webp");
    execFileSync("cwebp", [
      "-quiet", "-q", "84", "-m", "6",
      path.join(film, "renders", "perch-thumbnail.png"), "-o", poster,
    ]);
    console.log(`film-poster.webp  ${Math.round(fs.statSync(poster).size / 1024)} KB`);
  },
};

const wanted = process.argv.slice(2);
const unknown = wanted.filter((name) => !(name in assets));
if (unknown.length) {
  console.error(`Unknown asset: ${unknown.join(", ")}. Choose from: ${Object.keys(assets).join(", ")}`);
  process.exit(1);
}
if (!fs.existsSync(rec)) {
  console.error(`No recordings at ${rec}. Set PERCH_APP to the Perch app repository.`);
  process.exit(1);
}
fs.mkdirSync(out, { recursive: true });
try {
  for (const name of wanted.length ? wanted : Object.keys(assets)) assets[name]();
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
