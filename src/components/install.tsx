import { downloadFacts } from "@/lib/download-facts";
import { download, fileName, installCommand, quarantineCommand, site } from "@/lib/site";
import { CopyButton } from "./copy-button";
import { DownloadButton } from "./download-button";

const needs = [
  `${download.minimumSystem} or later`,
  `A Mac with ${download.architecture}`,
  "Claude Code or Codex, installed and signed in",
];

/** From the download to the first hover, including the one awkward step. */
export function Install() {
  const file = downloadFacts();
  const checkCommand = `shasum -a 256 ~/Downloads/${fileName}`;

  return (
    <section id="install" data-nav="install" className="shell pt-4 sm:pt-10">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="type-headline">Up and running in four steps.</h2>
          <p className="type-lead mt-5 max-w-[30rem] text-ink-2">
            Perch {download.version} is an early beta. It’s free, and it isn’t notarised by
            Apple yet, which adds one step the first time you open it.
          </p>
          <DownloadButton className="mt-8" />
          <h3 className="type-small mt-10 font-semibold">You’ll need</h3>
          <ul className="type-small mt-2 text-ink-2">
            {needs.map((need) => (
              <li key={need} className="border-t border-line py-2.5 first:border-t-0">
                {need}
              </li>
            ))}
          </ul>
        </div>

        <ol role="list">
          <Step number={1} title="Download the disk image">
            <p>
              <span className="path text-ink">{fileName}</span>
              {file && <>, {file.size}</>}. Your browser saves it to Downloads.
            </p>
            {file && (
              <details className="unfold group mt-3">
                <summary className="type-small -my-1.5 inline-flex cursor-pointer rounded-sm py-1.5 font-medium text-ink">
                  <span className="link">Check the file first</span>
                </summary>
                <div className="pt-4">
                  <p className="type-small">Its SHA-256 should read:</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <code className="path type-small min-w-0 text-ink">{file.sha256}</code>
                    <CopyButton
                      text={file.sha256}
                      what="the checksum"
                      className="bg-mist text-ink hover:bg-line"
                    />
                  </div>
                  <p className="type-small mt-4">Compare it with what Terminal says:</p>
                  <Command text={checkCommand} what="the checksum command" />
                </div>
              </details>
            )}
          </Step>

          <Step number={2} title="Drag Perch to Applications">
            <p>
              Open the disk image and drag Perch onto the Applications folder beside it. Then
              eject the image.
            </p>
          </Step>

          <Step number={3} title="Meet the bouncer">
            <p>
              The first time you open Perch, macOS steps in front of the door and announces
              that it can’t check Perch for malicious software. Very dramatic. The real story
              is duller: Apple charges $99 a year for the stamp that keeps that message away,
              and Perch is made by a student who spent it on being a student.
            </p>
            <p className="mt-4">
              So you get a handshake instead of a stamp.{" "}
              <a className="link text-ink" href={site.repo}>
                Every line of Perch is public
              </a>
              , it makes no network requests, and it never asks for Accessibility permission.
              Nothing to hide, and nowhere to send it anyway.
            </p>
            <p className="mt-4">
              To get past the bouncer, open System Settings, go to Privacy &amp; Security,
              scroll down to Security and choose Open Anyway. It asks once, then never brings
              it up again. Like a good friend.
            </p>
            <p className="mt-6">
              Rather skip the bouncer altogether? Install from Terminal and macOS never asks:
            </p>
            <Command text={installCommand} what="the install command" />
            <p className="mt-6">Already dragged it in? This clears the flag:</p>
            <Command text={quarantineCommand} what="the command" />
          </Step>

          <Step number={4} title="Hover the notch">
            <p>
              Perch has no Dock icon and no window. Rest the pointer on the notch and it
              opens on the agent you’re using. Settings, and Quit, are under the small notch
              icon in the menu bar.
            </p>
          </Step>
        </ol>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0 sm:gap-x-6">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-full bg-ink text-[0.9375rem] font-semibold tabular-nums text-paper"
      >
        {number}
      </span>
      <div>
        <h3 className="type-title pt-0.5">{title}</h3>
        <div className="type-body mt-2.5 max-w-[36rem] text-ink-2">{children}</div>
      </div>
    </li>
  );
}

/** A line for Terminal, on the notch's black, with a button that copies it. */
function Command({ text, what }: { text: string; what: string }) {
  return (
    <div className="on-notch mt-3 flex items-center gap-3 rounded-[1.25rem] bg-notch py-2 pl-5 pr-2">
      <code className="min-w-0 flex-1 py-1 font-mono text-[0.8125rem] leading-[1.6] text-on-notch [overflow-wrap:anywhere]">
        {text}
      </code>
      <CopyButton
        text={text}
        what={what}
        className="bg-on-notch/14 text-on-notch hover:bg-on-notch/24"
      />
    </div>
  );
}
