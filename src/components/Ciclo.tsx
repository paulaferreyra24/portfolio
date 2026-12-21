"use client";

import { useSafeReducedMotion } from "@/lib/motion";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { copy } from "@/content/site";
import { WordReveal } from "./WordReveal";
import type { Locale } from "@/i18n";

/** The six stages of building a system; the line fills as you scroll. */
export function Ciclo({ lang }: { lang: Locale }) {
  const a = copy.approach;
  const reduce = useSafeReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="enfoque" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
              {a.eyebrow[lang]}
            </p>
            <h2 className="mt-3 text-4xl font-semibold text-balance md:text-6xl">
              <WordReveal text={a.title[lang]} muted={a.titleMuted[lang]} />
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted">
              {a.intro[lang]}
            </p>
          </div>
        </div>

        <ol ref={list} className="relative space-y-4 lg:col-span-3">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[15px] w-px bg-line"
          />
          <motion.span
            aria-hidden
            className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-gradient-to-b from-accent to-highlight"
            style={{ scaleY: reduce ? 1 : progress }}
          />
          {a.steps.map((s, i) => (
            <motion.li
              key={s.phase.es}
              initial={reduce ? false : { opacity: 0.35 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "0px 0px -45% 0px" }}
              transition={{ duration: 0.4 }}
              className="relative pl-12"
            >
              <span className="absolute top-5 left-0 flex size-[31px] items-center justify-center rounded-full border border-accent/60 bg-accent-dim font-mono text-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="rounded-xl border border-line bg-panel p-5 transition-colors hover:border-accent/50">
                <h3 className="text-lg font-semibold">{s.phase[lang]}</h3>
                <p className="mt-1 text-sm text-pretty text-muted">
                  {s.what[lang]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.artifacts.map((art) => (
                    <span
                      key={art.es}
                      className="rounded-md bg-accent-dim px-2 py-0.5 font-mono text-[11px] text-[#c4b5fd]"
                    >
                      {art[lang]}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
