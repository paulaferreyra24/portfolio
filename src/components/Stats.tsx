import { copy } from "@/content/site";
import type { Locale } from "@/i18n";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { TechIcon, techName } from "./TechIcon";

/** Hard numbers and the stack with real logos: evidence instead of adjectives. */
export function Stats({ lang }: { lang: Locale }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8">
      <Reveal>
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-panel md:grid-cols-4">
          {copy.stats.items.map((s, i) => (
            <div
              key={s.value + i}
              className={`p-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <p className="font-display text-4xl font-semibold text-highlight">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-pretty text-muted">
                {s.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-4 rounded-2xl border border-line bg-panel p-6">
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
