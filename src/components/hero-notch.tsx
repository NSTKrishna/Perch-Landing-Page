"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useStackedVideo } from "./alpha-video";
import { useRecordingsPaused } from "./recordings";

// The page's own notch: a recording of Perch that hangs from the top of the viewport at
// the size it has on a MacBook. It runs once a moment after the page opens, and again
// whenever the pointer touches it. While the pointer rests on the open notch it stays
// open, and it retracts when the pointer leaves, as the app does. The page's pause
// switch (recordings.tsx) stops it where it is.

/** Full size of the picture in CSS pixels (the recording is twice that). */
const WIDTH = 672;
const HEIGHT = 256;

// Seconds into hero-notch.mp4. Keep in step with the hero entry in scripts/make-media.mjs.
/** The notch is drawn open from its first frames until here. */
const OPEN_UNTIL = 10.1;
/** The finished steps, just before the notch retracts: where a resting pointer holds it. */
const HOLD_FROM = 9.35;
const HOLD_TO = 9.95;

const FIRST_RUN_AFTER = 1100;
const RUN_AGAIN_AFTER = 10000;

/** Half-width and height of the closed notch's hover area, in full-size CSS pixels. */
const CLOSED_HALF_WIDTH = 215;
const CLOSED_HEIGHT = 46;

type Phase = "resting" | "running" | "holding" | "stopped";

export function HeroNotch() {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useRecordingsPaused();
  const drawn = useStackedVideo(videoRef, canvasRef);

  const [phase, setPhase] = useState<Phase>("resting");
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);

  // What the event handlers need to know without waiting for a render.
  const live = useRef({
    phase: "resting" as Phase,
    hovering: false,
    holding: false,
    inView: true,
    resumeInView: false,
    open: false,
    paused: false,
    timer: 0,
    watch: 0,
  });

  const enter = useCallback((next: Phase) => {
    live.current.phase = next;
    setPhase(next);
  }, []);

  const run = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    window.clearTimeout(live.current.timer);
    if (video.ended || video.currentTime > video.duration - 0.05) video.currentTime = 0;
    // If the browser refuses (low power mode), the notch just stays at rest.
    video.play().catch(() => {});
  }, []);

  /** Runs the recording after `delay`, unless something has changed by then. */
  const runLater = useCallback(
    (delay: number) => {
      const state = live.current;
      window.clearTimeout(state.timer);
      state.timer = window.setTimeout(() => {
        if (state.phase === "resting" && state.inView && !state.paused && !document.hidden) run();
      }, delay);
    },
    [run],
  );

  // The recording's own events decide the phase.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const state = live.current;

    const watch = () => {
      const time = video.currentTime;
      if (state.hovering && !video.paused && time >= HOLD_FROM && time <= HOLD_TO) {
        state.holding = true;
        video.pause();
        return;
      }
      const isOpen = time > 0.03 && time < OPEN_UNTIL;
      if (isOpen !== state.open) {
        state.open = isOpen;
        setOpen(isOpen);
      }
      state.watch = requestAnimationFrame(watch);
    };

    const onPlay = () => {
      state.holding = false;
      setStarted(true);
      enter("running");
      cancelAnimationFrame(state.watch);
      state.watch = requestAnimationFrame(watch);
    };
    const onPause = () => {
      cancelAnimationFrame(state.watch);
      if (video.ended) return;
      if (state.holding) enter("holding");
      else if (state.resumeInView) enter("resting");
      else enter("stopped");
    };
    const onEnded = () => {
      cancelAnimationFrame(state.watch);
      // The last frame and the first are the same bare notch, so this cannot be seen.
      video.currentTime = 0;
      state.open = false;
      setOpen(false);
      enter("resting");
      runLater(RUN_AGAIN_AFTER);
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
      cancelAnimationFrame(state.watch);
      window.clearTimeout(state.timer);
    };
  }, [enter, runLater]);

  // First run: a beat after the first frame is on screen.
  useEffect(() => {
    if (drawn) runLater(FIRST_RUN_AFTER);
  }, [drawn, runLater]);

  // The pause switch. Pausing stops the recording where it is and keeps it from starting
  // by itself; playing carries on from there.
  useEffect(() => {
    const video = videoRef.current;
    const state = live.current;
    if (state.paused === paused) return;
    state.paused = paused;
    if (!video) return;
    if (paused) {
      window.clearTimeout(state.timer);
      const midway = state.holding || state.resumeInView;
      state.holding = false;
      state.resumeInView = false;
      if (!video.paused) video.pause();
      else if (midway) enter("stopped");
    } else if (state.phase === "stopped") {
      if (state.inView) {
        run();
      } else {
        state.resumeInView = true;
        enter("resting");
      }
    } else if (state.phase === "resting" && state.inView && video.readyState >= 2) {
      run();
    }
  }, [paused, enter, run]);

  // The pointer.
  useEffect(() => {
    const state = live.current;

    const release = () => {
      state.hovering = false;
      if (state.holding) {
        state.holding = false;
        videoRef.current?.play().catch(() => {});
      }
    };

    const onMove = (event: PointerEvent) => {
      const box = boxRef.current;
      const video = videoRef.current;
      if (!box || !video || event.pointerType === "touch") return;
      const rect = box.getBoundingClientRect();
      if (rect.bottom <= 0) {
        if (state.hovering) release();
        return;
      }
      const scale = rect.width / WIDTH;
      const isOpen = video.currentTime > 0.03 && video.currentTime < OPEN_UNTIL;
      const halfWidth = (isOpen ? WIDTH / 2 : CLOSED_HALF_WIDTH) * scale;
      const height = (isOpen ? HEIGHT : CLOSED_HEIGHT) * scale;
      const inside =
        Math.abs(event.clientX - (rect.left + rect.width / 2)) <= halfWidth &&
        event.clientY >= rect.top &&
        event.clientY <= rect.top + height;
      if (inside === state.hovering) return;
      if (inside) {
        state.hovering = true;
        if (state.phase === "resting" && !state.paused) run();
      } else {
        release();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, [run]);

  // Stop when the hero is scrolled away; carry on when it comes back.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const state = live.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        state.inView = entry.isIntersecting;
        if (!video) return;
        if (!entry.isIntersecting) {
          window.clearTimeout(state.timer);
          if (!video.paused) {
            state.resumeInView = true;
            video.pause();
          }
        } else if (state.resumeInView) {
          state.resumeInView = false;
          video.play().catch(() => {});
        } else if (state.phase === "resting" && video.readyState >= 2) {
          runLater(FIRST_RUN_AFTER);
        }
      },
      { threshold: 0 },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [runLater]);

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label="A recording of Perch. The notch opens into a chat, a request is typed and sent, the agent's steps appear one by one, the notch closes while it works, and then it shows Done."
      data-started={started}
      className={cn(
        "hero-notch absolute left-1/2 top-0 z-30 w-(--notch-width) -translate-x-1/2",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    >
      <div className="hero-notch-live absolute inset-0">
        <img
          src="/media/hero-notch.webp"
          alt=""
          width={WIDTH}
          height={HEIGHT}
          fetchPriority="high"
          draggable={false}
          className={cn("absolute inset-0 size-full select-none", drawn && "invisible")}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn("absolute inset-0 size-full", !drawn && "invisible")}
        />
      </div>
      <img
        src="/media/hero-notch-open.webp"
        alt=""
        width={WIDTH}
        height={HEIGHT}
        loading="lazy"
        draggable={false}
        className="hero-notch-still absolute inset-0 size-full select-none"
      />
      <video
        ref={videoRef}
        src="/media/hero-notch.mp4"
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 size-px opacity-0"
      />

      {/* A touch on the closed notch starts it, as a pointer does. */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (live.current.phase === "resting" && !live.current.paused) run();
        }}
        className="pointer-events-auto absolute left-1/2 top-0 h-[18%] w-[58%] -translate-x-1/2"
      />

      <p
        aria-hidden="true"
        className={cn(
          "absolute left-1/2 top-[17%] -translate-x-1/2 whitespace-nowrap text-[0.8125rem] font-medium tracking-[-0.01em] text-ink/60 transition-opacity duration-700 max-sm:top-[24%]",
          phase === "resting" && started && !paused ? "opacity-100 delay-500" : "opacity-0",
        )}
      >
        <span className="hidden [@media(hover:hover)]:inline">Hover the notch</span>
        <span className="[@media(hover:hover)]:hidden">Tap the notch</span>
      </p>
    </div>
  );
}
