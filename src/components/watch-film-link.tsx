"use client";

import { cn } from "@/lib/cn";
import { PlayIcon } from "./icons";

/** Asks the film further down the page to start. Sent from inside the click, so it may play with sound. */
export const PLAY_FILM = "perch:play-film";

/**
 * A link to the film. Without JavaScript it scrolls there; with it, the film also starts.
 */
export function WatchFilmLink({ className }: { className?: string }) {
  return (
    <a
      href="#film"
      onClick={() => window.dispatchEvent(new Event(PLAY_FILM))}
      className={cn("button", className)}
    >
      <span className="grid size-6 place-items-center rounded-full bg-ink text-[0.625rem] text-paper">
        <PlayIcon className="translate-x-px" />
      </span>
      Watch the film
    </a>
  );
}
