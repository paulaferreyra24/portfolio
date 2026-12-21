import Link from "next/link";
import { copy, profile } from "@/content/site";
import type { Locale } from "@/i18n";
import { Reveal } from "./Reveal";
import { WordReveal } from "./WordReveal";

export function Contact({ lang }: { lang: Locale }) {
  const c = copy.contact;
  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-10 pb-24"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-8 md:p-14">
          <div
            aria-hidden
            className="glow pointer-events-none absolute inset-0"
          />
          <div className="relative">
            <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
              {c.eyebrow[lang]}
            </p>
            <h2 className="mt-3 max-w-3xl text-4xl font-semibold text-balance md:text-6xl">
              <WordReveal text={c.title[lang]} />
            </h2>
            <p className="mt-4 max-w-xl text-muted">{c.body[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <Link
                href={`mailto:${profile.email}`}
                className="rounded-lg bg-highlight px-5 py-2.5 font-medium text-bg transition hover:brightness-110"
              >
                {profile.email}
              </Link>
              {profile.linkedin && (
                <Link
                  href={profile.linkedin}
                  target="_blank"
                  className="rounded-lg border border-line px-5 py-2.5 transition hover:border-accent"
                >
                  LinkedIn
                </Link>
              )}
              <Link
                href={profile.github}
                target="_blank"
                className="rounded-lg border border-line px-5 py-2.5 transition hover:border-accent"
              >
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
