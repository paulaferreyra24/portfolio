import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { BrowserFrame } from "@/components/BrowserFrame";
import { CountUp } from "@/components/CountUp";
import { WordReveal } from "@/components/WordReveal";
import { PaymentFlow } from "@/components/PaymentFlow";
import { ProjectLinks } from "@/components/ProjectsSection";
import { Reveal } from "@/components/Reveal";
import { TechChip } from "@/components/TechIcon";
import { projectBySlug, projects } from "@/content/projects";
import { copy } from "@/content/site";
import { isLocale, LOCALES } from "@/i18n";

// Every valid page is prerendered from generateStaticParams, so reading params up front costs
// nothing; it lets notFound() answer a real 404 before streaming starts.
export const instant = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    projects.map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/proyectos/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = projectBySlug(slug);
  if (!project || !isLocale(lang)) return {};
  return { title: project.name, description: project.tagline[lang] };
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="border-t border-line py-10">
        <h2 className="font-mono text-xs tracking-wider text-highlight uppercase">
          {title}
        </h2>
        <div className="mt-5">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function CaseStudy({
  params,
}: PageProps<"/[lang]/proyectos/[slug]">) {
  const { lang, slug } = await params;
  const project = projectBySlug(slug);
  if (!project || !isLocale(lang)) notFound();
  const c = copy.caseStudy;
  const shots = project.shots.filter((s) =>
    existsSync(join(process.cwd(), "public", s.src)),
  );
  const [cover, ...gallery] = shots;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length]!; // safe: modulo of a non-empty list
  // When there is no flow or screenshot, the cover already is the architecture diagram.
  const coverShowsSomethingElse = Boolean(project.coverIsFlow || cover);

  return (
    <main className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
        style={{
          background: `radial-gradient(40rem 22rem at 20% 0%, ${project.color}26, transparent 70%)`,
        }}
      />
      <article className="mx-auto max-w-4xl px-5 pt-28 pb-16">
        <Link
          href={`/${lang}#proyectos`}
          className="text-sm text-muted transition hover:text-fg"
        >
          ← {c.back[lang]}
        </Link>

        <header className="mt-6 space-y-4">
          <p className="flex items-center gap-2 text-sm text-muted">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: project.color }}
            />
            {project.role[lang]} · {project.year}
          </p>
          <h1 className="text-4xl font-semibold md:text-5xl">
            <WordReveal text={project.name} />
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted">
            {project.tagline[lang]}
          </p>
          <ProjectLinks project={project} lang={lang} showCaseStudy={false} />
          {project.privateRepo && (
            <p className="text-xs text-muted">
              {copy.projects.privateRepo[lang]}
            </p>
          )}
        </header>

        <div className="mt-10">
          {project.coverIsFlow ? (
            <PaymentFlow lang={lang} />
          ) : cover ? (
            <BrowserFrame
              src={cover.src}
              alt={cover.alt[lang]}
              url={cover.url}
              priority
            />
          ) : (
            <ArchitectureDiagram project={project} lang={lang} />
          )}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {project.results.map((r) => (
            <div
              key={r.value + r.label.es}
              className="rounded-xl border border-line bg-panel p-5"
            >
              <p
                className="font-display text-3xl font-semibold"
                style={{ color: project.color }}
              >
                <CountUp value={r.value} />
              </p>
              <p className="mt-1 text-sm text-pretty text-muted">
                {r.label[lang]}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Section title={c.problem[lang]}>
            <p className="max-w-2xl text-lg text-pretty">
              {project.problem[lang]}
            </p>
          </Section>

          <Section title={c.built[lang]}>
            <ul className="space-y-3">
              {project.built.map((b) => (
                <li key={b.es} className="flex gap-3">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <span className="text-pretty">{b[lang]}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title={c.decisions[lang]}>
            <div className="grid gap-4 md:grid-cols-3">
              {project.decisions.map((d) => (
                <div
                  key={d.title.es}
                  className="rounded-xl border border-line bg-panel p-5"
                >
                  <h3 className="font-semibold">{d.title[lang]}</h3>
                  <p className="mt-2 text-sm text-pretty text-muted">
                    {d.body[lang]}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {coverShowsSomethingElse && (
            <Section title={c.architecture[lang]}>
              <ArchitectureDiagram project={project} lang={lang} />
            </Section>
          )}

          {gallery.length > 0 && (
            <Section title={c.gallery[lang]}>
              <div className="grid gap-4 md:grid-cols-2">
                {gallery.map((s) => (
                  <BrowserFrame
                    key={s.src}
                    src={s.src}
                    alt={s.alt[lang]}
                    url={s.url}
                  />
                ))}
              </div>
            </Section>
          )}

          <Section title={c.stack[lang]}>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <TechChip key={t} tech={t} />
              ))}
            </div>
          </Section>

          <Section title={c.learned[lang]}>
            <blockquote
              className="border-l-2 pl-5 text-lg text-pretty italic"
              style={{ borderColor: project.color }}
            >
              {project.learned[lang]}
            </blockquote>
          </Section>
        </div>

        <Link
          href={`/${lang}/proyectos/${next.slug}`}
          className="group mt-6 flex items-center justify-between rounded-2xl border border-line bg-panel p-6 transition hover:border-accent"
        >
          <span>
            <span className="block text-xs text-muted">{c.next[lang]}</span>
            <span className="mt-1 block text-xl font-semibold">
              {next.name}
            </span>
          </span>
          <span
            className="text-2xl transition group-hover:translate-x-1"
            style={{ color: next.color }}
          >
            →
          </span>
        </Link>
      </article>
    </main>
  );
}
