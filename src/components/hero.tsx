import { site } from "@/lib/site";
import { DownloadButton } from "./download-button";
import { Facts } from "./facts";
import { HeroNotch } from "./hero-notch";
import { GitHubIcon } from "./icons";
import { RecordingsToggle } from "./recordings";
import { Snow } from "./snow";
import { WatchFilmLink } from "./watch-film-link";
import { Wordmark } from "./wordmark";

/**
 * The first screen: a Mac desktop seen from the notch down. The sky is the wallpaper,
 * snowing; the row at the top is the menu bar, and the notch between its two ends is the real
 * thing, recorded.
 */
export function Hero() {
  return (
    <section id="top" className="hero relative isolate flex flex-col overflow-clip">
      <img
        src="/media/sky.webp"
        srcSet="/media/sky-1440.webp 1440w, /media/sky.webp 2880w"
        sizes="100vw"
        alt=""
        width={2880}
        height={1620}
        fetchPriority="high"
        draggable={false}
        className="absolute inset-0 -z-10 size-full select-none object-cover object-[50%_0%]"
      />
      {/* Thinner behind the words, so they stay easy to read. */}
      <Snow className="absolute inset-0 -z-10 mask-[radial-gradient(ellipse_27rem_13rem_at_50%_58%,rgb(0_0_0/0.3)_65%,#000)]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-b from-paper/0 to-paper"
      />

      <header className="absolute inset-x-0 top-0 z-20 max-md:hidden">
        <div className="mx-auto flex h-16 max-w-[92rem] items-center justify-between px-5 sm:px-8">
          <Wordmark className="text-ink" />
          <div className="flex items-center gap-1">
            <a
              href={site.repo}
              className="button hidden h-9 px-3.5 text-sm text-ink hover:bg-ink/8 xl:inline-flex"
            >
              <GitHubIcon className="text-[1.1em]" />
              GitHub
            </a>
            <DownloadButton size="small">Download</DownloadButton>
          </div>
        </div>
      </header>

      <HeroNotch />
      <RecordingsToggle className="absolute bottom-5 right-5 z-20 size-10 bg-ink/6 text-ink/70 hover:bg-ink/12 hover:text-ink sm:bottom-7 sm:right-8" />

      <div className="shell flex flex-1 flex-col items-center pb-24 pt-[calc(var(--notch-open)+2.5rem)] text-center sm:pb-28">
        <img
          src="/media/app-icon.webp"
          alt=""
          width={76}
          height={76}
          draggable={false}
          className="hero-icon size-[4.75rem] select-none"
        />
        <h1 className="type-display mt-4 max-w-[20ch]">{site.tagline}</h1>
        <p className="type-lead mt-5 max-w-[39rem] text-ink/75">
          Perch puts Claude Code and Codex in your MacBook&rsquo;s notch. Chat, call, approve
          what they do and follow every session, without leaving the app you&rsquo;re in.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <DownloadButton />
          <WatchFilmLink className="h-14 bg-paper/65 px-6 text-[1.0625rem] text-ink hover:bg-paper" />
        </div>
        <Facts className="mt-5 text-ink/70" />
      </div>
    </section>
  );
}
