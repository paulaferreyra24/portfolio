import type { CSSProperties } from "react";
import { projects } from "@/content/projects";
import { copy } from "@/content/site";
import type { Locale } from "@/i18n";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { TechIcon, techColor, techName, type TechKey } from "./TechIcon";
import { WordReveal } from "./WordReveal";

/** Projects on this site that use a technology, so each tool points to where it was used. */
function usedIn(tech: TechKey) {
  return projects.filter((p) => p.stack.includes(tech));
}

/** "Pulso · Trama" for two projects, "CheatSheet +4" for more, so the line never overflows. */
function usage(tech: TechKey, lang: Locale) {
  const list = usedIn(tech);
  if (!list.length) return copy.stack.notInProjects[lang];
  if (list.length <= 2) return list.map((p) => p.name).join(" · ");
  return `${list[0].name} +${list.length - 1}`;
}

/** The stack with real technology logos, each tied to the projects that use it. */
export function Stats({ lang }: { lang: Locale }) {
  const s = copy.stack;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
          {s.title[lang]}
        </p>
        <h2 className="mt-3 text-4xl font-semibold text-balance md:text-6xl">
          <WordReveal text={s.heading[lang]} muted={s.headingMuted[lang]} />
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {s.groups.map((g, gi) => (
          <SpotlightCard key={g.name.es} className="p-5" delay={gi * 0.06}>
            <div className="flex items-baseline justify-between border-b border-line pb-3">
              <p className="font-display text-lg font-semibold">
                {g.name[lang]}
              </p>
              <p className="font-mono text-xs text-muted">
                {String(gi + 1).padStart(2, "0")}
              </p>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-1">
              {g.items.map((t) => {
                const tech = t as TechKey;
                const names = usedIn(tech)
                  .map((p) => p.name)
                  .join(", ");
                return (
                  <li
                    key={t}
                    className="group/row flex items-center gap-3"
                    style={{ "--c": techColor(tech) } as CSSProperties}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--c)_28%,transparent)] bg-[color-mix(in_srgb,var(--c)_10%,transparent)] transition duration-300 group-hover/row:scale-105 group-hover/row:bg-[color-mix(in_srgb,var(--c)_22%,transparent)] group-hover/row:shadow-[0_0_24px_-4px_var(--c)]">
                      <TechIcon tech={tech} size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">
                        {techName(tech)}
                      </span>
                      <span
                        className="block truncate font-mono text-[11px] text-muted"
                        title={names || undefined}
                      >
                        {usage(tech, lang)}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
