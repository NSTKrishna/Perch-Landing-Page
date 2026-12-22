import { AlphaVideo } from "./alpha-video";
import { PhoneIcon, VoiceIcon } from "./icons";
import { Marquee } from "./marquee";

// The two sides of a call. The second list is what the app really says (CallNarration in
// the app's source), and the question the recording above it asks.
const YOU_SAY = [
  "Fix the failing test",
  "Where are you at?",
  "Use the second one",
  "Now update the README",
  "Stop",
  "Run it again",
];

const PERCH_SAYS = [
  "On it.",
  "Running a command.",
  "Where should the notes be stored?",
  "Still working on it.",
  "Searching the code.",
  "Got it.",
];

const points = [
  {
    title: "It keeps you posted",
    text: "You hear what it’s doing while it works, so you’re never left guessing.",
  },
  {
    title: "Talk over it",
    text: "Start speaking and it stops to listen. Ask how it’s going, or tell it to stop.",
  },
  {
    title: "Approvals stay on screen",
    text: "It tells you when one is waiting, but you allow it by hand. A misheard word can’t run a command.",
  },
];

/** Calls: talking a task through out loud. The band is a wallpaper the notch hangs from. */
export function Calls() {
  return (
    <section
      id="calls"
      data-nav="calls"
      className="mt-24 overflow-clip bg-linear-to-b from-lilac to-lilac-pale sm:mt-32 lg:mt-40"
    >
      <div className="shell grid gap-x-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <AlphaVideo
          src="/media/call.mp4"
          poster="/media/call.webp"
          width={672}
          height={560}
          label="A call with Claude Code in the notch. It asks aloud where the notes should be stored and lists four options. The answer, a JSON file in the project, is spoken and sent. It finishes the work and reads out the result."
          className="mx-auto w-[min(42rem,100%)] lg:order-last"
        />
        <div className="max-lg:pt-12 lg:pt-28">
          <h2 className="type-headline">Call your agent.</h2>
          <p className="type-lead mt-5 max-w-[32rem] text-ink/75">
            Press the phone button in the notch and say what you need. Your agent gets to
            work, asks its questions out loud, and you answer the same way.
          </p>
          <ul className="mt-9 max-w-[32rem]">
            {points.map((point) => (
              <li key={point.title} className="border-t border-ink/12 py-4 last:pb-0">
                <h3 className="type-body font-semibold">{point.title}</h3>
                <p className="type-body mt-1 text-ink/70">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="marquee-type pb-16 pt-16 sm:pb-20 sm:pt-20">
        <Marquee
          label="Things you can say in a call"
          items={YOU_SAY}
          mark={<PhoneIcon />}
          seconds={70}
        />
        <Marquee
          label="Things Perch says back"
          items={PERCH_SAYS}
          mark={<VoiceIcon />}
          reverse
          seconds={84}
          className="mt-[0.16em] text-ink/55"
        />
      </div>
    </section>
  );
}
