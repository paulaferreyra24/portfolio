import Link from "next/link";
import { copy, profile } from "@/content/site";
import type { Locale } from "@/i18n";
import { SystemsField } from "./SystemsField";

export function Hero({ lang }: { lang: Locale }) {
  const h = copy.hero;
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <SystemsField hint={h.hint[lang]} />
      {/* Keeps the text readable over the system: a veil on phones, a fade from the left on wide screens. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-bg/60 md:bg-transparent md:bg-gradient-to-r md:from-bg md:via-bg/75 md:to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent"
      />
      <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
            {h.role[lang]} · {profile.location[lang]}
          </p>
          <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-highlight/30 bg-highlight-dim/60 px-3 py-1 text-xs text-highlight">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-highlight opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-highlight" />
            </span>
            {h.badge[lang]}
          </div>
          <h1 className="mt-6 text-5xl leading-[1.02] font-semibold text-balance md:text-7xl">
            {h.hello[lang]}
            <span className="block">
              <span className="text-gradient">{h.lineA[lang]}</span>{" "}
              <span className="text-muted">{h.lineB[lang]}</span>{" "}
              <span className="text-fg">{h.lineC[lang]}</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted">
            {h.summary[lang]}
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-sm">
            <Link
              href="#proyectos"
              className="rounded-lg bg-highlight px-5 py-2.5 font-medium text-bg transition hover:brightness-110"
            >
              {h.ctaProjects[lang]}
            </Link>
            {profile.cv ? (
              // A plain link: the CV is a file, not a page, so it must not be prefetched as a route.
              <a
                href={profile.cv[lang]}
                target="_blank"
                rel="noopener"
                className="rounded-lg border border-line bg-bg/60 px-5 py-2.5 backdrop-blur transition hover:border-accent"
              >
                {h.ctaCv[lang]}
              </a>
            ) : (
              <span className="rounded-lg border border-dashed border-line px-5 py-2.5 text-muted">
                {h.cvSoon[lang]}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
