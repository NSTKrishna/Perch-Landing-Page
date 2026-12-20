"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CheckIcon, CopyIcon } from "./icons";

type CopyButtonProps = {
  /** The text that goes to the clipboard. */
  text: string;
  /** What is being copied, for the button's name: "the command", "the checksum". */
  what: string;
  className?: string;
};

type State = "idle" | "copied" | "failed";

/** Copies a line of text and says so. */
export function CopyButton({ text, what, className }: CopyButtonProps) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    window.clearTimeout(timer.current);
    let next: State = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // No clipboard here (an address without https, or permission refused).
      next = "failed";
    }
    setState(next);
    timer.current = window.setTimeout(() => setState("idle"), next === "failed" ? 5000 : 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium transition-colors duration-150",
          className,
        )}
      >
        <span className="text-[1.15em]">{state === "copied" ? <CheckIcon /> : <CopyIcon />}</span>
        {state === "copied" ? "Copied" : state === "failed" ? "Select it instead" : "Copy"}
        <span className="sr-only"> {what}</span>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" && `Copied ${what}.`}
        {state === "failed" && `Could not copy ${what}. Select the text and copy it by hand.`}
      </span>
    </>
  );
}
