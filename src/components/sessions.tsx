import { AlphaVideo } from "./alpha-video";

const points = [
  {
    title: "Followed live",
    text: "Each file read, command run and edit shows up in the notch as it happens.",
  },
  {
    title: "One click to take over",
    text: "Continue Here moves a working session into the notch, ready for your next message.",
  },
  {
    title: "One history",
    text: "What you send from the notch joins the session’s own history, so the app it started in keeps the whole story.",
  },
];

/** Sessions started in other apps, picked up in the notch. */
export function Sessions() {
  return (
    <section
      aria-labelledby="sessions-title"
      data-nav="features"
      className="shell pt-24 sm:pt-32 lg:pt-40"
    >
      <div className="grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="sessions-title" className="type-headline">
            Start anywhere. Continue here.
          </h2>
          <p className="type-lead mt-5 max-w-[32rem] text-ink-2">
            Started a session in your terminal, in VS Code or in the agent’s own app? Perch
            already sees it.
          </p>
          <ul className="mt-9 max-w-[32rem]">
            {points.map((point) => (
              <li key={point.title} className="border-t border-line py-4 last:pb-0">
                <h3 className="type-body font-semibold">{point.title}</h3>
                <p className="type-body mt-1 text-ink-2">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate aspect-[16/11] overflow-hidden rounded-card max-sm:aspect-[5/4]">
          <img
            src="/media/sky-1440.webp"
            alt=""
            width={1440}
            height={810}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-x-0 top-0 -z-10 h-[135%] w-full select-none object-cover object-top"
          />
          <AlphaVideo
            src="/media/sessions.mp4"
            poster="/media/sessions.webp"
            width={672}
            height={312}
            label="A session started in VS Code, open in the notch. Its steps arrive one by one, two files are edited, and the message box reads: Message this VS Code session."
            className="mx-auto w-[min(42rem,100%-1.5rem)]"
          />
        </div>
      </div>
    </section>
  );
}
