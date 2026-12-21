import { copy } from "@/content/site";
import type { Locale } from "@/i18n";
import { Reveal } from "./Reveal";
import { WordReveal } from "./WordReveal";

export function Journey({ lang }: { lang: Locale }) {
  const j = copy.journey;
  return (
    <section
      id="trayectoria"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20"
    >
      <Reveal>
        <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
          {j.eyebrow[lang]}
        </p>
        <h2 className="mt-3 text-4xl font-semibold md:text-6xl">
          <WordReveal text={j.title[lang]} />
        </h2>
      </Reveal>
      <ol className="relative mt-10 border-l border-line pl-8">
        {j.items.map((item, i) => {
          const when =
            typeof item.when === "string" ? item.when : item.when[lang];
          const last = i === j.items.length - 1;
          return (
            <li key={i} className="relative pb-8 last:pb-0">
              <span
                className={`absolute top-1.5 -left-[37px] size-3 rounded-full border-2 ${last ? "border-highlight bg-highlight" : "border-accent bg-bg"}`}
              />
              <Reveal delay={Math.min(i * 0.05, 0.3)}>
                <p
                  className={`font-mono text-xs ${last ? "text-highlight" : "text-accent"}`}
                >
                  {when}
                </p>
                <p className="mt-1 max-w-2xl text-pretty">{item.what[lang]}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
