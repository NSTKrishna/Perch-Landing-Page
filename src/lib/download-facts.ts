import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { download } from "./site";

export type DownloadFacts = {
  /** "2.6 MB", the way Finder would put it. */
  size: string;
  sha256: string;
};

function megabytes(bytes: number) {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

let cached: DownloadFacts | null | undefined;

/**
 * Size and SHA-256 of the installer the page links to. Read from the file itself during
 * the build, so the numbers on the page can never drift from the download. Returns null
 * when there is nothing to read, and the page then leaves those lines out.
 */
export function downloadFacts(): DownloadFacts | null {
  if (cached !== undefined) return cached;
  if (!download.href.startsWith("/")) {
    const { bytes, sha256 } = download.remote;
    cached = bytes > 0 && sha256 ? { size: megabytes(bytes), sha256 } : null;
    return cached;
  }
  try {
    const file = fs.readFileSync(path.join(process.cwd(), "public", download.href));
    cached = {
      size: megabytes(file.byteLength),
      sha256: createHash("sha256").update(file).digest("hex"),
    };
  } catch {
    cached = null;
  }
  return cached;
}
