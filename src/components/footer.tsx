import { download, site } from "@/lib/site";
import { ArrowUpRightIcon } from "./icons";
import { Wordmark } from "./wordmark";

const onPage = [
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#install", label: "Install" },
  { href: "#faq", label: "FAQ" },
];

const elsewhere = [
  { href: site.repo, label: "Source on GitHub" },
  { href: site.issues, label: "Report a problem" },
  { href: site.license, label: "MIT licence" },
];

const link = "inline-flex items-center gap-1 rounded-sm py-1.5 text-on-notch-2 transition-colors duration-150 hover:text-on-notch";

/** The foot of the page: the notch's shape the other way up, rising from the bottom edge. */
export function Footer() {
  return (
    <footer className="shell mt-24 sm:mt-32">
      <div className="notch-rise on-notch px-7 pb-8 pt-12 [--notch-ear:0.875rem] [--notch-radius:2.25rem] sm:px-12 sm:pt-16 sm:[--notch-ear:1.25rem] sm:[--notch-radius:2.75rem] lg:px-16">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div>
            <Wordmark className="text-on-notch" />
            <p className="type-small mt-3 max-w-[19rem] text-on-notch-2">{site.tagline}</p>
          </div>
          <div className="type-small flex gap-x-14 sm:gap-x-20">
            <nav aria-label="On this page">
              <ul>
                {onPage.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={link}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Elsewhere">
              <ul>
                {elsewhere.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={link}>
                      {item.label}
                      <ArrowUpRightIcon className="text-[0.95em] opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="type-small mt-12 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-on-notch/14 pt-6 text-on-notch-2 sm:mt-16">
          <p>
            Perch {download.version}. Free and open source under the MIT licence.
          </p>
          <p className="max-w-[34rem]">
            An independent project, not affiliated with Anthropic or OpenAI. Claude Code and
            Codex are trademarks of their owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
