import { download, site } from "@/lib/site";
import { PlusIcon } from "./icons";

const questions: Array<{ question: string; answer: React.ReactNode }> = [
  {
    question: "Is Perch free?",
    answer: (
      <>
        Yes. Perch is free and open source under the MIT licence. You bring your own Claude
        Code or Codex, on whatever plan you already have.
      </>
    ),
  },
  {
    question: "Which agents does it work with?",
    answer: (
      <>
        You can chat with Claude Code and Codex today, through their own command-line
        tools. Perch also notices eleven other agents when they’re installed, Gemini CLI,
        Cursor and Aider among them, but it can’t chat with those yet.
      </>
    ),
  },
  {
    question: "How does a call work?",
    answer: (
      <>
        Press the phone button in the notch and talk. When you stop, your words are sent.
        Your agent speaks up while it works, reads its questions aloud, and you answer out
        loud. You start the call and end it; Perch never rings you. Everything said is also
        there on screen, as an ordinary chat.
      </>
    ),
  },
  {
    question: "Whose voice is it?",
    answer: (
      <>
        The best one macOS has installed for your language, so nothing you hear is made in
        the cloud. For a more natural voice, run{" "}
        <code className="path">scripts/get-voice.sh</code> from the source: it downloads
        one that then runs on your Mac.
      </>
    ),
  },
  {
    question: "Do I need an API key or an account?",
    answer: (
      <>
        Neither. Perch has no account and takes no keys. It runs the agents’ own tools, and
        each one uses the sign-in it already has on your Mac.
      </>
    ),
  },
  {
    question: "Does my code go through Perch’s servers?",
    answer: (
      <>
        There aren’t any. Perch makes no network requests. Claude Code and Codex talk to
        their own services exactly as they do in a terminal, and Perch reads the session
        logs they keep on your Mac.
      </>
    ),
  },
  {
    question: "Why does macOS warn me the first time I open it?",
    answer: (
      <>
        Perch is an early beta and isn’t notarised by Apple yet, so macOS can’t vouch for
        it and stops the first launch. Choosing Open Anyway in System Settings, under
        Privacy &amp; Security, clears it for good. The{" "}
        <a href={site.repo} className="link text-ink">
          source is public
        </a>
        , and the{" "}
        <a href="#install" className="link text-ink">
          install steps
        </a>{" "}
        give the file’s SHA-256 if you’d like to check it.
      </>
    ),
  },
  {
    question: "My Mac doesn’t have a notch. Will it work?",
    answer: (
      <>
        Yes. On a Mac without a notch, or with the lid closed, Perch draws its own at the
        top centre of the main display.
      </>
    ),
  },
  {
    question: "Does it run on Intel Macs, or older versions of macOS?",
    answer: (
      <>
        Not this build. Perch {download.version} needs {download.minimumSystem} or later and
        a Mac with {download.architecture}.
      </>
    ),
  },
  {
    question: "Will it ever approve something by itself?",
    answer: (
      <>
        Only if you ask it to. Auto-approve is off by default, and it covers the sessions
        you start from the notch. Either way the agents keep their own limits: Claude Code
        its permission mode and deny rules, Codex its sandbox. Perch never widens them.
      </>
    ),
  },
  {
    question: "Can I keep the pet from jumping out?",
    answer: (
      <>
        Yes. Turn off Skydive in the settings, under More. If your Mac is set to reduce
        motion, the pet doesn’t jump: it fades in under the notch, and fades out again.
      </>
    ),
  },
  {
    question: "Where are the settings, and how do I quit?",
    answer: (
      <>
        Click the small notch icon in the menu bar, or the gear in the side dock. The panel
        that opens holds the few settings there are, and Quit.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section id="faq" data-nav="faq" className="shell pt-24 sm:pt-32 lg:pt-40">
      <h2 className="type-headline text-center">Fair questions.</h2>
      <div className="mx-auto mt-10 max-w-[46rem] sm:mt-14">
        {questions.map((item) => (
          <details key={item.question} name="faq" className="unfold group border-t border-line last:border-b">
            <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-lg py-5">
              <h3 className="type-lead font-semibold tracking-[-0.02em]">{item.question}</h3>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-[1.125rem] transition-[rotate,background-color] duration-500 ease-out-expo group-open:rotate-45 group-hover:bg-line">
                <PlusIcon />
              </span>
            </summary>
            <p className="type-body max-w-[38rem] pb-7 pr-6 text-ink-2">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
