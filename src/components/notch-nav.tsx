"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { DownloadButton } from "./download-button";
import { CloseIcon, GitHubIcon, MenuIcon } from "./icons";
import { RecordingsToggle } from "./recordings";
import { Wordmark } from "./wordmark";

// Once the hero and its notch have scrolled away, a notch of the page's own drops from
// the top edge and carries the way around: sections, the pause switch for the
// recordings, the source, the download.

const LINKS = [
  { id: "calls", label: "Calls" },
  { id: "features", label: "Features" },
  { id: "privacy", label: "Privacy" },
  { id: "install", label: "Install" },
  { id: "faq", label: "FAQ" },
];

/** The browser's own bar: the sky over the hero, paper below it. */
const SKY = "#3e8bf0";
const PAPER = "#ffffff";

function pastHero() {
  return window.scrollY > Math.min(window.innerHeight * 0.5, 420);
}

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  window.addEventListener("resize", notify);
  return () => {
    window.removeEventListener("scroll", notify);
    window.removeEventListener("resize", notify);
  };
}

export function NotchNav() {
  const shown = useSyncExternalStore(subscribeToScroll, pastHero, () => false);
  const [current, setCurrent] = useState("");
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const menuOpen = menu && shown;

  // Which section is under the middle of the window.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent((entry.target as HTMLElement).dataset.nav ?? "");
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", shown ? PAPER : SKY);
  }, [shown]);

  // The small-screen menu closes on Escape, and when the bar itself goes away.
  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(false);
      menuButton.current?.focus();
    };
    const onScroll = () => {
      if (!pastHero()) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menu]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <nav
        aria-label="Sections"
        inert={!shown}
        className={cn(
          "notch on-notch pointer-events-auto w-[min(100vw-1.75rem,25rem)] transition-transform duration-500 ease-out-expo md:w-auto",
          shown ? "translate-y-0" : "-translate-y-[calc(100%+0.25rem)]",
        )}
      >
        <div className="flex h-13 items-center pl-5 pr-2">
          <Wordmark small className="mr-auto text-on-notch md:mr-4" />

          <ul className="hidden items-center md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={current === link.id ? "location" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-full px-3 text-sm font-medium transition-colors duration-150 hover:text-on-notch",
                    current === link.id ? "text-on-notch" : "text-on-notch-2",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <RecordingsToggle className="size-9 text-on-notch-2 hover:bg-on-notch/12 hover:text-on-notch max-md:mr-1.5 md:ml-1" />

          <a
            href={site.repo}
            aria-label="Perch on GitHub"
            className="mr-2 hidden size-9 place-items-center rounded-full text-[1.0625rem] text-on-notch-2 transition-colors duration-150 hover:bg-on-notch/12 hover:text-on-notch md:grid"
          >
            <GitHubIcon />
          </a>

          <DownloadButton size="small" tone="paper">
            Download
          </DownloadButton>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenu((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close the menu" : "Open the menu"}
            className="ml-1 grid size-9 place-items-center rounded-full text-[1.25rem] text-on-notch transition-colors duration-150 hover:bg-on-notch/12 md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <div
          id={menuId}
          inert={!menuOpen}
          className={cn(
            "grid transition-[grid-template-rows] duration-500 ease-out-expo md:hidden",
            menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <ul className="px-2 pb-3">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMenu(false)}
                    aria-current={current === link.id ? "location" : undefined}
                    className={cn(
                      "flex h-12 items-center rounded-2xl px-3 text-[1.0625rem] font-medium focus-visible:outline-offset-[-2px]",
                      current === link.id ? "text-on-notch" : "text-on-notch-2",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.repo}
                  onClick={() => setMenu(false)}
                  className="flex h-12 items-center gap-2.5 rounded-2xl px-3 text-[1.0625rem] font-medium text-on-notch-2 focus-visible:outline-offset-[-2px]"
                >
                  <GitHubIcon />
                  Source on GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
