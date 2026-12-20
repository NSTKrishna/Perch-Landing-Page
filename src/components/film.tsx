"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { PlayIcon } from "./icons";
import { PLAY_FILM } from "./watch-film-link";

/** The card clips anything outside it, so the focus ring is drawn just inside instead. */
const insetRing = "focus-visible:outline-offset-[-6px] focus-visible:outline-on-notch";

/**
 * The launch film. Nothing is fetched until someone presses play; after that it is the
 * browser's own player, with its controls and captions.
 */
export function Film() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    // If the browser will not start it here, its own play control still will.
    video.play().catch(() => {});
  }, []);

  // The play button has gone, so the keyboard moves into the player that replaced it.
  useEffect(() => {
    if (started) videoRef.current?.focus({ preventScroll: true });
  }, [started]);

  useEffect(() => {
    window.addEventListener(PLAY_FILM, start);
    return () => window.removeEventListener(PLAY_FILM, start);
  }, [start]);

  return (
    <>
    <div className="relative overflow-hidden rounded-card bg-notch">
      <video
        ref={videoRef}
        poster="/media/film-poster.webp"
        preload="none"
        playsInline
        controls={started}
        aria-label="The Perch launch film"
        className={cn("block aspect-video w-full rounded-card", insetRing)}
      >
        <source src="/media/film.mp4" type="video/mp4" />
        <track kind="captions" src="/media/film.en.vtt" srcLang="en" label="English" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          className={cn(
            "on-notch group absolute inset-0 flex items-end justify-center rounded-card pb-[6.5%] max-sm:justify-end max-sm:p-3",
            insetRing,
          )}
        >
          <span className="button h-12 gap-3 bg-paper pl-2 pr-5 max-sm:w-12 max-sm:gap-0 max-sm:px-0 text-[0.9375rem] text-ink transition-transform duration-500 ease-out-expo group-hover:scale-[1.04] sm:h-14 sm:pr-6 sm:text-[1.0625rem]">
            <span className="grid size-8 place-items-center rounded-full bg-ink text-[0.75rem] text-paper sm:size-10 sm:text-[0.875rem]">
              <PlayIcon className="translate-x-px" />
            </span>
            <span className="max-sm:sr-only">Play the film</span>
            <span className="font-normal text-ink-2 max-sm:sr-only">1 min, with sound</span>
          </span>
        </button>
      )}
    </div>
    {/* On a phone the play button has no room for words, so they sit under the card. */}
    <p className="type-small mt-3 text-center text-ink-2 sm:hidden">1 min, with sound</p>
    </>
  );
}
