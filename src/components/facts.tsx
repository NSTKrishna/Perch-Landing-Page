import { cn } from "@/lib/cn";
import { download } from "@/lib/site";

/** The three things to know before pressing Download. */
export function Facts({ className }: { className?: string }) {
  const facts = ["Free and open source", `${download.minimumSystem} or later`, download.architecture];
  return (
    <ul
      className={cn("type-small flex flex-wrap items-center justify-center gap-x-3 gap-y-1", className)}
    >
      {facts.map((fact, index) => (
        <li
          key={fact}
          className={cn(
            "flex items-center gap-3",
            index === 0 && "max-sm:basis-full max-sm:justify-center",
          )}
        >
          {index > 0 && (
            <span
              aria-hidden="true"
              className={cn(
                "size-[3px] rounded-full bg-current opacity-50",
                index === 1 && "max-sm:hidden",
              )}
            />
          )}
          {fact}
        </li>
      ))}
    </ul>
  );
}
