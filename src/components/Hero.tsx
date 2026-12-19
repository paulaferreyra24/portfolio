import Link from "next/link";
import { copy, profile } from "@/content/site";
import type { Locale } from "@/i18n";
import { SpotlightCard } from "./SpotlightCard";
import { Terminal } from "./Terminal";

export function Hero({ lang }: { lang: Locale }) {
  const h = copy.hero;
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        aria-hidden
        className="glow pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-5 pt-28 pb-12 md:grid-cols-6">
        <SpotlightCard className="p-7 md:col-span-4 md:p-9">
          <div className="flex h-full flex-col justify-between gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-highlight/30 bg-highlight-dim/60 px-3 py-1 text-xs text-highlight">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-highlight opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-highlight" />
              </span>
              {h.badge[lang]}
            </div>
            <div>
              <h1 className="text-4xl font-semibold text-balance md:text-6xl">
                {h.hello[lang]}
                <span className="block">
                  <span className="text-gradient">{h.lineA[lang]}</span>{" "}
                  <span className="text-muted">{h.lineB[lang]}</span>{" "}
                  <span className="text-fg">{h.lineC[lang]}</span>
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-muted">
                {h.summary[lang]}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="#proyectos"
                className="rounded-lg bg-highlight px-4 py-2 font-medium text-bg transition hover:brightness-110"
              >
                {h.ctaProjects[lang]}
              </Link>
              {profile.cv ? (
                <Link
                  href={profile.cv[lang]}
                  target="_blank"
                  className="rounded-lg border border-line px-4 py-2 transition hover:border-accent"
                >
                  {h.ctaCv[lang]}
                </Link>
              ) : (
                <span className="rounded-lg border border-dashed border-line px-4 py-2 text-muted">
                  {h.cvSoon[lang]}
                </span>
              )}
            </div>
          </div>
        </SpotlightCard>
        <SpotlightCard className="p-3 md:col-span-2" delay={0.1}>
          <Terminal lang={lang} />
          <p className="px-2 pt-4 pb-2 text-sm text-muted">
            {h.role[lang]} · {profile.location[lang]}
          </p>
        </SpotlightCard>
      </div>
    </section>
  );
}
