import { site } from "@/lib/site";

/**
 * What Perch reads, and what it never does. The panel is the notch at the scale of a
 * section: it hangs from the band's top edge.
 */
export function Privacy() {
  return (
    <section
      id="privacy"
      data-nav="privacy"
      className="mt-24 bg-linear-to-b from-sky-pale to-paper sm:mt-32 lg:mt-40"
    >
      <div className="shell">
        <div className="notch on-notch px-7 pb-10 pt-14 [--notch-ear:0.875rem] [--notch-radius:2.25rem] sm:px-12 sm:pb-14 sm:pt-20 sm:[--notch-ear:1.5rem] sm:[--notch-radius:3.25rem] lg:px-20 lg:pb-20 lg:pt-24">
          <div className="mx-auto max-w-[45rem] text-center">
            <h2 className="type-headline">Perch makes no network requests.</h2>
            <p className="type-lead mx-auto mt-5 max-w-[40rem] text-on-notch-2">
              Your agents talk to their own services exactly as they did before. Perch sits
              beside them on your Mac and puts nothing in between.
            </p>
          </div>

          <ul className="mt-12 grid gap-x-14 sm:mt-16 md:grid-cols-2">
            <Point title="No account, no API keys">
              Perch drives the Claude Code and Codex command-line tools you already have,
              with the sign-in they already use.
            </Point>
            <Point title="It only reads what the agents write">
              Sessions from other apps are followed through the logs the agents keep in{" "}
              <code className="path">~/.claude/projects</code> and{" "}
              <code className="path">~/.codex/sessions</code>. Perch reads them and changes
              nothing.
            </Point>
            <Point title="No Accessibility permission">
              It follows your pointer without asking to control your Mac. The microphone is
              asked for only if you use voice or start a call, and macOS does the recognising, on the Mac
              itself wherever it supports your language.
            </Point>
            <Point title="The agents’ rules stay theirs">
              Claude Code keeps its permission mode and deny rules, Codex keeps its sandbox.
              Perch never widens them.
            </Point>
            <Point title="Approving by itself is opt-in">
              Auto-approve is off until you turn it on, and it covers only the sessions you
              start from the notch.
            </Point>
            <Point title="Open source">
              MIT licensed, every line of it.{" "}
              <a href={site.repo} className="link text-on-notch">
                Read the code on GitHub
              </a>
              .
            </Point>
          </ul>
        </div>
      </div>
      <div aria-hidden="true" className="h-20 sm:h-28" />
    </section>
  );
}

function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="border-t border-on-notch/14 py-6">
      <h3 className="type-body font-semibold">{title}</h3>
      <p className="type-small mt-1.5 max-w-[30rem] text-on-notch-2">{children}</p>
    </li>
  );
}
