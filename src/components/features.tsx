import { cn } from "@/lib/cn";
import { downloadFacts } from "@/lib/download-facts";
import { AlphaVideo } from "./alpha-video";
import { Shortcut } from "./keys";
import { VoiceKeys } from "./voice-keys";

// Each card is a small desktop: a wallpaper colour with the real notch, or the real
// dock, recorded and hanging from its edge.

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <article className={cn("relative flex flex-col overflow-hidden rounded-card", className)}>
      {children}
    </article>
  );
}

export function Features() {
  const file = downloadFacts();
  const specs = [
    ["Made with", "Swift"],
    ...(file ? [["Download", file.size]] : []),
    ["CPU while agents work", "Almost none"],
    ["Dock icon", "None"],
  ];

  return (
    <section id="features" data-nav="features" className="shell pt-24 sm:pt-32 lg:pt-40">
      <div className="mx-auto max-w-[44rem] text-center">
        <h2 className="type-headline">Ask. Approve. Carry on.</h2>
        <p className="type-lead mt-5 text-ink-2">
          Everything an agent needs from you fits in the notch, so you never have to go and
          find its window. Every notch on this page is a recording of the app, running on
          sample projects.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-12 gap-4 sm:mt-16 sm:gap-5">
        <Card className="col-span-12 bg-linear-to-b from-peach to-peach-pale lg:col-span-8">
          <AlphaVideo
            src="/media/approval.mp4"
            poster="/media/approval.webp"
            width={672}
            height={344}
            label="Claude Code asks to run the test suite. The request appears in the notch with three buttons, Auto-approve, Deny and Allow. Allow is pressed and the command runs."
            className="mx-auto w-[min(42rem,100%-1.5rem)]"
          />
          <div className="mt-auto p-7 sm:p-9">
            <h3 className="type-title">It asks before it acts.</h3>
            <p className="type-body mt-3 max-w-[32rem] text-ink/70">
              When an agent wants to run a command or change a file, the request lands in
              the notch with what it wants to do and why. Allow it, deny it, or press{" "}
              <Shortcut keys={["command", "return"]} />. Leave it for five minutes and the
              answer is no.
            </p>
          </div>
        </Card>

        <Card className="col-span-12 bg-linear-to-b from-lilac to-lilac-pale md:col-span-6 md:row-span-2 lg:col-span-4">
          <div className="p-7 sm:p-9">
            <h3 className="type-title">Every session, in one place.</h3>
            <p className="type-body mt-3 text-ink/70">
              A dock on the left or right edge of your screen, whichever suits you, holds
              everything that isn’t the chat. What’s working comes first, then your chats by
              day. Each folder opens to its own, and search finds the rest.
            </p>
          </div>
          <div className="mt-auto max-md:h-[26rem] max-md:overflow-hidden md:pb-9">
            <AlphaVideo
              src="/media/dock.mp4"
              poster="/media/dock.webp"
              width={360}
              height={680}
              label="The side dock, open on the screen's right edge. A session working now is on top, with earlier chats under Today, Yesterday and Previous 7 days. Folders shows one folder open with its two chats, a search for “rate” finds two chats, and the dock folds back into its tab."
              className="ml-auto w-[min(22.5rem,100%-1.25rem)]"
            />
          </div>
        </Card>

        <Card className="col-span-12 bg-linear-to-b from-butter to-butter-pale p-7 sm:p-9 md:col-span-6 lg:col-span-4">
          <h3 className="type-title">Say it instead.</h3>
          <p className="type-body mt-3 text-ink/70">
            Press <Shortcut keys={["control", "option", "v"]} /> in any app and talk. Your
            words stream into the message, and it’s sent when you stop.
          </p>
          <div className="mt-auto pt-9">
            <VoiceKeys />
          </div>
        </Card>

        <Card className="col-span-12 bg-linear-to-b from-mint to-mint-pale md:col-span-6 lg:col-span-4">
          <AlphaVideo
            src="/media/attach.mp4"
            poster="/media/attach.webp"
            width={672}
            height={200}
            label="A picture is dropped on the notch. It opens, shows the picture inside the message box and confirms that app-icon-draft.png is attached."
            className="ml-5 w-[35rem] max-w-none"
          />
          <div className="mt-auto p-7 pt-9 sm:p-9">
            <h3 className="type-title">Drop it on the notch.</h3>
            <p className="type-body mt-3 text-ink/70">
              Drag a file or a screenshot towards the notch and it opens to catch it. Or
              paste one with <Shortcut keys={["command", "v"]} />.
            </p>
          </div>
        </Card>

        <Card className="isolate col-span-12 lg:min-h-[26rem]">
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
          {/* Life size at every width: the clip is empty at its sides, so a phone cuts nothing off. */}
          <AlphaVideo
            src="/media/skydive.mp4"
            poster="/media/skydive.webp"
            width={672}
            height={352}
            label="Claude’s pet hangs from a green and white parachute under the notch, with a tag that says Done in 2m 14s. It lands and goes. Then Codex’s pet jumps out of the notch and parachutes down with Done in 5m 12s."
            className="left-1/2 w-[42rem] shrink-0 -translate-x-1/2 lg:left-auto lg:-mr-2 lg:self-end lg:translate-x-0"
          />
          <div className="p-7 sm:p-9 lg:absolute lg:bottom-0 lg:left-0 lg:max-w-[30rem]">
            <h3 className="type-title">Good news comes by parachute.</h3>
            <p className="type-body mt-3 max-w-[32rem] text-ink/75">
              When an agent finishes something that took half a minute or more, its pet jumps
              out of the notch to tell you. Click it to open the chat, or let it leave by
              itself. During a call or a full-screen video, it stays in.
            </p>
          </div>
        </Card>

        <Card className="col-span-12 bg-linear-to-b from-sky to-sky-pale lg:col-span-5">
          <AlphaVideo
            src="/media/status.mp4"
            poster="/media/status.webp"
            width={432}
            height={40}
            label="The closed notch while an agent works. Beside the camera it says Thinking, then Running, then Done."
            className="mx-auto w-[min(27rem,100%-2rem)]"
          />
          <div className="mt-auto p-7 pt-14 sm:p-9 sm:pt-20">
            <h3 className="type-title">A glance is enough.</h3>
            <p className="type-body mt-3 text-ink/70">
              Closed, the notch still tells you where things stand, in one word beside the
              camera: Thinking, Running, Needs you, Done.
            </p>
          </div>
        </Card>

        <Card className="on-notch col-span-12 bg-notch p-7 text-on-notch sm:p-9 lg:col-span-7">
          <div className="grid flex-1 gap-x-10 gap-y-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <h3 className="type-title">Native, and light on your Mac.</h3>
              <p className="type-body mt-3 text-on-notch-2">
                Perch is a small Swift app. It stays out of the Dock and uses almost no CPU
                while your agents work.
              </p>
            </div>
            <dl className="type-small self-end tabular-nums">
              {specs.map(([term, value]) => (
                <div
                  key={term}
                  className="flex items-baseline justify-between gap-6 border-t border-on-notch/14 py-3 last:pb-0"
                >
                  <dt className="text-on-notch-2">{term}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Card>
      </div>
    </section>
  );
}
