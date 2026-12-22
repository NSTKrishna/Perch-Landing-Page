"use client";

import { cn } from "@/lib/cn";
import { useRecordingsPaused, useReducedMotion } from "./recordings";

type MarqueeProps = {
  /** What the row says, for people who cannot see it move. */
  label: string;
  items: string[];
  /** Drawn before each item. */
  mark: React.ReactNode;
  /** Runs left to right instead of right to left. */
  reverse?: boolean;
  /** Seconds one full round takes. */
  seconds: number;
  className?: string;
};

/**
 * One row of large type that runs across the page and round again. The row is written
 * twice, end to end, and moves by exactly half its width, so the join cannot be seen. It
 * obeys the page's pause switch, and with reduced motion it stands still.
 */
export function Marquee({ label, items, mark, reverse, seconds, className }: MarqueeProps) {
  const paused = useRecordingsPaused();
  const reduced = useReducedMotion();

  return (
    <div className={cn("overflow-x-clip", className)}>
      <div
        // "asked": the system asks for less motion, and the visitor pressed play anyway.
        data-marquee={paused ? "paused" : reduced ? "asked" : "running"}
        className="marquee flex w-max"
        style={
          {
            "--marquee-time": `${seconds}s`,
            "--marquee-direction": reverse ? "reverse" : "normal",
          } as React.CSSProperties
        }
      >
        {[false, true].map((copy) => (
          <ul
            key={String(copy)}
            aria-label={copy ? undefined : label}
            aria-hidden={copy || undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap">
                <span aria-hidden="true" className="mx-[0.42em] text-[0.62em]">
                  {mark}
                </span>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
