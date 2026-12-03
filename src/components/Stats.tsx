import { copy } from "@/content/site";
import type { Locale } from "@/i18n";
import { Reveal } from "./Reveal";
import { TechIcon, techName } from "./TechIcon";

/** The stack with real technology logos. */
export function Stats({ lang }: { lang: Locale }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8">
      <Reveal>
        <div className="rounded-2xl border border-line bg-panel p-6">
          <p className="font-mono text-xs tracking-wider text-accent uppercase">
            {copy.stack.title[lang]}
          </p>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.stack.groups.map((g) => (
              <div key={g.name.es}>
                <p className="text-xs text-muted">{g.name[lang]}</p>
                <ul className="mt-3 space-y-2.5">
                  {g.items.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm">
                      <TechIcon tech={t} />
                      {techName(t)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
