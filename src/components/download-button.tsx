import { cn } from "@/lib/cn";
import { download, fileName } from "@/lib/site";
import { DownloadIcon } from "./icons";

type DownloadButtonProps = {
  size?: "small" | "medium" | "large";
  /** "ink" on light surfaces, "paper" on the notch's black. */
  tone?: "ink" | "paper";
  children?: React.ReactNode;
  className?: string;
};

const sizes = {
  small: "h-9 px-4 text-sm",
  medium: "h-12 px-6 text-base",
  large: "h-14 px-7 text-[1.0625rem]",
};

const tones = {
  ink: "bg-ink text-paper hover:bg-[#2a2a30]",
  paper: "bg-paper text-ink hover:bg-[#e4e4ea]",
};

/** The one action the page exists for: a plain link to the installer. */
export function DownloadButton({
  size = "large",
  tone = "ink",
  children = "Download for Mac",
  className,
}: DownloadButtonProps) {
  return (
    <a
      href={download.href}
      download={fileName}
      className={cn("button", sizes[size], tones[tone], className)}
    >
      <DownloadIcon className={size === "small" ? "text-[1.05em]" : "text-[1.15em]"} />
      {children}
    </a>
  );
}
