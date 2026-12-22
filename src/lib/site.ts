// Everything about Perch that the page states as fact lives here, so a new release is
// one edit: change `version` and `href`, and drop the new DMG in public/downloads.

export const site = {
  name: "Perch",
  tagline: "Your notch has been waiting.",
  description:
    "Perch puts Claude Code and Codex in your MacBook's notch. Chat, call, approve what they do and follow every session on your Mac, without leaving the app you're in.",
  repo: "https://github.com/NSTKrishna/perch.",
  issues: "https://github.com/NSTKrishna/perch./issues",
  license: "https://github.com/NSTKrishna/perch./blob/main/LICENSE",
} as const;

export const download = {
  version: "0.2.0",
  /**
   * A path under public/ (the size and checksum are then read from the file at build
   * time), or a full URL once the DMG lives somewhere else, such as a GitHub release.
   */
  href: "/downloads/Perch-0.2.0.dmg",
  /** Used only when `href` is a full URL, where the file cannot be read at build time. */
  remote: { bytes: 0, sha256: "" },
  minimumSystem: "macOS 26",
  architecture: "Apple silicon",
  /** Where the app ends up, for the first-launch command. */
  installedPath: "/Applications/Perch.app",
} as const;

export const fileName = download.href.split("/").pop() ?? "Perch.dmg";

/** Installs from Terminal. A file fetched by curl is not held back by macOS on first launch. */
export const installCommand =
  "curl -fsSL https://raw.githubusercontent.com/NSTKrishna/perch./main/scripts/install.sh | sh";

export const quarantineCommand = `xattr -dr com.apple.quarantine ${download.installedPath}`;
