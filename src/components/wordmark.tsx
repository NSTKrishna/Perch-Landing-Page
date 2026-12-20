import { cn } from "@/lib/cn";

/** The lowercase lockup the launch film ends on. */
export function Wordmark({ small, className }: { small?: boolean; className?: string }) {
  return (
    <a
      href="#top"
      aria-label="Perch, back to the top"
      className={cn(
        "-my-2 inline-block rounded-md py-2 font-semibold leading-none tracking-[-0.04em]",
        small ? "text-[1.1875rem]" : "text-[1.4375rem]",
        className,
      )}
    >
      perch.
    </a>
  );
}
