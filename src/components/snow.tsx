"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useRecordingsPaused } from "./recordings";

// Snow over the hero's sky. The page opens on a flurry; once that has fallen, a light
// snow carries on. It is drawn behind the notch and the words, obeys the page's pause
// switch, and with reduced motion it hangs still in the air.

/** One flake for this many square pixels of sky, and the most there may be. */
const AREA_PER_FLAKE = 15000;
const MOST = 90;
/** Flakes that fall once as the page opens, for each one that stays. */
const FLURRY = 1.6;
/** How many of them are six-armed crystals; the rest are soft dots, further away. */
const CRYSTALS = 0.42;

type Flake = {
  x: number;
  y: number;
  /** 0 far away, 1 close: size, speed and strength all follow from it. */
  depth: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  angle: number;
  spin: number;
  /** Which crystal, or -1 for a dot. */
  shape: number;
  /** Falls once and is gone. */
  once: boolean;
};

/** The branches on one arm: how far along it they sit, and how long they are. */
const SHAPES: Array<Array<[number, number]>> = [
  [
    [0.42, 0.26],
    [0.68, 0.2],
  ],
  [[0.56, 0.36]],
  [
    [0.3, 0.16],
    [0.52, 0.28],
    [0.76, 0.15],
  ],
];

/** One crystal as a path of radius 1. */
function crystal(branches: Array<[number, number]>) {
  const path = new Path2D();
  for (let arm = 0; arm < 6; arm++) {
    const along = (arm * Math.PI) / 3;
    path.moveTo(0, 0);
    path.lineTo(Math.cos(along), Math.sin(along));
    for (const [at, length] of branches) {
      for (const side of [-1, 1]) {
        const out = along + (side * Math.PI) / 3;
        const x = Math.cos(along) * at;
        const y = Math.sin(along) * at;
        path.moveTo(x, y);
        path.lineTo(x + Math.cos(out) * length, y + Math.sin(out) * length);
      }
    }
  }
  return path;
}

function makeFlake(width: number, height: number, once: boolean): Flake {
  const isCrystal = Math.random() < CRYSTALS;
  const depth = isCrystal ? 0.35 + Math.random() * 0.65 : Math.random() * 0.6;
  return {
    x: Math.random() * width,
    // The flurry starts above the page as well as on it, so it takes a while to pass.
    y: once ? height * (Math.random() * 1.6 - 1) : Math.random() * height,
    depth,
    size: isCrystal ? 5 + depth * 9 : 1.2 + depth * 3,
    speed: (18 + depth * 44) * (once ? 1.9 : 1),
    drift: 8 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.7,
    shape: isCrystal ? Math.floor(Math.random() * SHAPES.length) : -1,
    once,
  };
}

export function Snow({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useRecordingsPaused();
  /** The snow in the air. It outlives a pause, which only stops the clock. */
  const flakes = useRef<Flake[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const crystals = SHAPES.map(crystal);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.lineCap = "round";
      for (const flake of flakes.current) {
        const x = flake.x + Math.sin(flake.phase) * flake.drift;
        context.globalAlpha = 0.45 + flake.depth * 0.5;
        if (flake.shape < 0) {
          context.fillStyle = "#fff";
          context.beginPath();
          context.arc(x, flake.y, flake.size, 0, Math.PI * 2);
          context.fill();
        } else {
          context.save();
          context.translate(x, flake.y);
          context.rotate(flake.angle);
          context.scale(flake.size, flake.size);
          context.strokeStyle = "#fff";
          context.lineWidth = (0.9 + flake.depth * 0.6) / flake.size;
          context.stroke(crystals[flake.shape]);
          context.restore();
        }
      }
    };

    const step = (now: number) => {
      // A tab that was in the background comes back where it left off.
      const passed = Math.min((now - last) / 1000, 0.05);
      last = now;
      flakes.current = flakes.current.filter((flake) => {
        flake.y += flake.speed * passed;
        flake.phase += passed * (0.5 + flake.depth * 0.4);
        flake.angle += flake.spin * passed;
        if (flake.y < height + flake.size) return true;
        if (flake.once) return false;
        flake.y = -flake.size;
        flake.x = Math.random() * width;
        return true;
      });
      draw();
      frame = requestAnimationFrame(step);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (paused || !onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const fit = () => {
      const before = width;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const count = Math.min(MOST, Math.round((width * height) / AREA_PER_FLAKE));
      if (flakes.current.length === 0) {
        flakes.current = Array.from({ length: count }, () => makeFlake(width, height, false));
        if (!paused) {
          for (let i = 0; i < count * FLURRY; i++) {
            flakes.current.push(makeFlake(width, height, true));
          }
        }
      } else if (before > 0 && before !== width) {
        // The window changed: spread what is there over the new width.
        for (const flake of flakes.current) flake.x *= width / before;
      }
      draw();
    };

    const size = new ResizeObserver(fit);
    const view = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    size.observe(canvas);
    view.observe(canvas);
    fit();
    update();

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none size-full", className)}
    />
  );
}
