import type { SVGProps } from "react";

// The legends on a Mac keyboard, drawn rather than typed: the symbol characters are
// missing from most web fonts and from some systems' fallbacks.

export type KeyName = "command" | "control" | "option" | "return" | "v";

const spoken: Record<KeyName, string> = {
  command: "Command",
  control: "Control",
  option: "Option",
  return: "Return",
  v: "V",
};

function Glyph({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function KeyGlyph({ name, ...props }: { name: KeyName } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case "command":
      return (
        <Glyph {...props}>
          <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </Glyph>
      );
    case "control":
      return (
        <Glyph {...props}>
          <path d="m5.5 13 6.5-6.5 6.5 6.5" />
        </Glyph>
      );
    case "option":
      return (
        <Glyph {...props}>
          <path d="M3.5 6.5h5.25l6.5 11h5.25" />
          <path d="M14.5 6.5h6" />
        </Glyph>
      );
    case "return":
      return (
        <Glyph {...props}>
          <path d="m9 10-5 5 5 5" />
          <path d="M20 4v7a4 4 0 0 1-4 4H4" />
        </Glyph>
      );
    case "v":
      return null;
  }
}

/** A shortcut inside a sentence, such as Command Return. */
export function Shortcut({ keys }: { keys: KeyName[] }) {
  return (
    <kbd className="kbd">
      <span className="sr-only">{keys.map((key) => spoken[key]).join(" ")}</span>
      <span aria-hidden="true" className="inline-flex items-center gap-[0.2em] align-[-0.1em]">
        {keys.map((key) =>
          key === "v" ? (
            <span key={key}>V</span>
          ) : (
            <KeyGlyph key={key} name={key} className="text-[0.95em]" />
          ),
        )}
      </span>
    </kbd>
  );
}

export { spoken as keyNames };
