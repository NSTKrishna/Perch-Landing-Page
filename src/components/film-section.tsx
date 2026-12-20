import { Film } from "./film";

/** The launch film, under the line it turns on. */
export function FilmSection() {
  return (
    <section id="film" data-nav="" className="shell pt-6 sm:pt-10">
      <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
        <h2 className="type-headline">Stay in your flow.</h2>
        <p className="type-lead text-ink-2 lg:pb-1.5">
          More agents, more windows, more things pulling you out of your work. Perch keeps
          all of them one hover away.
        </p>
      </div>
      <div className="mt-9 sm:mt-12">
        <Film />
      </div>
    </section>
  );
}
