import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { copy } from "@/content/site";
import { projects, type Project } from "@/content/projects";
import type { Locale } from "@/i18n";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { BrowserFrame } from "./BrowserFrame";
import { PaymentFlow } from "./PaymentFlow";
import { Reveal } from "./Reveal";
import { WordReveal } from "./WordReveal";
import { SpotlightCard } from "./SpotlightCard";
import { TechChip } from "./TechIcon";

/** Screenshots are optional: a project without one shows its architecture instead. */
const hasFile = (src: string) => existsSync(join(process.cwd(), "public", src));

export function ProjectLinks({
  project,
  lang,
  showCaseStudy = true,
}: {
  project: Project;
  lang: Locale;
  showCaseStudy?: boolean;
}) {
  const c = copy.projects;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      {showCaseStudy && (
        <Link
          href={`/${lang}/proyectos/${project.slug}`}
          className="rounded-lg px-3.5 py-1.5 font-medium text-bg transition hover:brightness-110"
          style={{ backgroundColor: project.color }}
        >
          {c.caseStudy[lang]} →
        </Link>
      )}
      {project.repo && (
        <Link
          href={project.repo}
          target="_blank"
          className="text-muted transition hover:text-fg"
        >
          {c.repo[lang]} ↗
        </Link>
      )}
      {project.live && (
        <Link
          href={project.live}
          target="_blank"
          title={project.live.includes(".onrender.com") ? c.liveWakes[lang] : undefined}
          className="text-muted transition hover:text-fg"
        >
          {c.live[lang]} ↗
        </Link>
      )}
    </div>
  );
}

function Header({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-xs text-muted">
        <span
          className="size-2 rounded-full"
          style={{ backgroundColor: project.color }}
        />
        {project.role[lang]}
      </p>
      <h3 className="mt-2 text-2xl font-semibold">{project.name}</h3>
      <p className="mt-1 text-pretty text-muted">{project.tagline[lang]}</p>
    </div>
  );
}

function Visual({ project, lang }: { project: Project; lang: Locale }) {
  if (project.coverIsFlow) return <PaymentFlow lang={lang} />;
  const shot = project.shots.find((s) => hasFile(s.src));
  if (shot)
    return <BrowserFrame src={shot.src} alt={shot.alt[lang]} url={shot.url} />;
  return <ArchitectureDiagram project={project} lang={lang} compact />;
}

export function ProjectsSection({ lang }: { lang: Locale }) {
  const c = copy.projects;
  const [featured, ...rest] = projects;
  const main = rest.slice(0, 4);
  const small = rest.slice(4);

  return (
    <section
      id="proyectos"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20"
    >
      <Reveal>
        <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
          {c.eyebrow[lang]}
        </p>
        <h2 className="mt-3 text-4xl font-semibold md:text-6xl">
          <WordReveal text={c.title[lang]} muted={c.titleMuted[lang]} />
        </h2>
      </Reveal>

      {featured && (
        <SpotlightCard className="mt-10 p-6 md:p-8">
          <div className="grid gap-8 xl:grid-cols-5">
            <div className="space-y-5 xl:col-span-2">
              <Header project={featured} lang={lang} />
              <p className="text-sm text-pretty">{featured.summary[lang]}</p>
              <div className="flex flex-wrap gap-1.5">
                {featured.stack.slice(0, 6).map((t) => (
                  <TechChip key={t} tech={t} />
                ))}
              </div>
              <ProjectLinks project={featured} lang={lang} />
            </div>
            <div className="xl:col-span-3">
              <Visual project={featured} lang={lang} />
            </div>
          </div>
        </SpotlightCard>
      )}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {main.map((p, i) => (
          <SpotlightCard key={p.slug} className="p-6" delay={i * 0.1} tilt>
            <div className="flex h-full flex-col gap-5">
              <Visual project={p} lang={lang} />
              <Header project={p} lang={lang} />
              <p className="text-sm text-pretty">{p.summary[lang]}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.slice(0, 5).map((t) => (
                  <TechChip key={t} tech={t} />
                ))}
              </div>
              <div className="mt-auto">
                <ProjectLinks project={p} lang={lang} />
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {small.map((p) => (
        <SpotlightCard key={p.slug} className="mt-4 p-6" tilt>
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div className="space-y-3">
              <Header project={p} lang={lang} />
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <TechChip key={t} tech={t} />
                ))}
              </div>
            </div>
            <ProjectLinks project={p} lang={lang} />
          </div>
        </SpotlightCard>
      ))}
    </section>
  );
}
