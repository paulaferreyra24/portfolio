import { projects } from "@/content/projects";
import { copy } from "@/content/site";
import type { Locale } from "@/i18n";
import { Reveal } from "./Reveal";
import { TechExplorer } from "./TechExplorer";

/** The stack, explored through the projects: only the fields the explorer needs reach the client. */
export function Stats({ lang }: { lang: Locale }) {
  const s = copy.stack;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
          {s.title[lang]}
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-balance md:text-3xl">
          {s.heading[lang]}
        </h2>
      </Reveal>
      <Reveal>
        <div className="mt-8">
          <TechExplorer
            groups={s.groups.map((g) => ({
              name: g.name[lang],
              items: [...g.items],
            }))}
            projects={projects.map((p) => ({
              slug: p.slug,
              name: p.name,
              color: p.color,
              stack: p.stack,
            }))}
            labels={{
              all: s.all[lang],
              technologies: s.technologies[lang],
              hint: s.hint[lang],
              notInProjects: s.notInProjects[lang],
            }}
          />
        </div>
      </Reveal>
    </section>
  );
}
