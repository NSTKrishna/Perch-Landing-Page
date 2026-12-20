import { DownloadButton } from "./download-button";
import { Facts } from "./facts";

/** The last panel: the sky again, and the notch saying it has finished. */
export function Closing() {
  return (
    <section
      aria-labelledby="closing-title"
      data-nav=""
      className="shell pt-24 sm:pt-32 lg:pt-40"
    >
      <div className="relative isolate overflow-hidden rounded-panel px-5 pb-14 text-center sm:pb-20">
        <img
          src="/media/sky.webp"
          srcSet="/media/sky-1440.webp 1440w, /media/sky.webp 2880w"
          sizes="(min-width: 77rem) 72rem, 100vw"
          alt=""
          width={2880}
          height={1620}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-x-0 top-0 -z-10 h-[135%] w-full select-none object-cover object-top"
        />
        <img
          src="/media/done.webp"
          alt="The closed notch, showing a tick and the word Done."
          width={432}
          height={40}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="mx-auto w-[min(27rem,100%-1.5rem)] select-none"
        />
        <img
          src="/media/app-icon.webp"
          alt=""
          width={76}
          height={76}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="mx-auto mt-12 size-[4.75rem] select-none sm:mt-16"
        />
        <h2
          id="closing-title"
          className="mt-5 text-[clamp(1.5rem,calc((100vw-5.5rem)/9.4),5rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
        >
          <span className="block whitespace-nowrap">Your AI agents.</span>
          <span className="block whitespace-nowrap">Always within reach.</span>
        </h2>
        <div className="mt-8 flex justify-center sm:mt-10">
          <DownloadButton />
        </div>
        <Facts className="mt-5 text-ink/70" />
      </div>
    </section>
  );
}
