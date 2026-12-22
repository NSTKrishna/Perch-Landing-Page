"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { PauseIcon, PlayIcon } from "./icons";

// Everything on the page that moves by itself, the recordings, the snow and the running
// lines of a call, answers to one switch, so a visitor who wants the page to
// hold still only has to say so once. Until they do, the switch follows the system's
// reduced-motion setting.

const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(notify: () => void) {
  const media = window.matchMedia(REDUCE);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}

let choice: "play" | "pause" | null = null;
const listeners = new Set<() => void>();

function subscribeToChoice(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function setRecordingsPaused(paused: boolean) {
  choice = paused ? "pause" : "play";
  for (const notify of listeners) notify();
}

/** True while the page should hold still. */
export function useRecordingsPaused() {
  const reduced = useReducedMotion();
  const chosen = useSyncExternalStore(
    subscribeToChoice,
    () => choice,
    () => null,
  );
  return chosen === null ? reduced : chosen === "pause";
}

/** The switch itself. It appears in the hero's corner and again in the notch-shaped bar. */
export function RecordingsToggle({ className }: { className?: string }) {
  const paused = useRecordingsPaused();
  const label = paused ? "Play the motion" : "Pause the motion";
  return (
    <button
      type="button"
      onClick={() => setRecordingsPaused(!paused)}
      aria-label={label}
      title={label}
      className={cn(
        "grid place-items-center rounded-full text-[0.8125rem] transition-colors duration-150",
        className,
      )}
    >
      {paused ? <PlayIcon /> : <PauseIcon />}
    </button>
  );
}
