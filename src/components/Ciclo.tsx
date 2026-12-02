"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { ciclo } from "@/lib/data";

export function Ciclo() {
  const reduce = useReducedMotion();
  const lista = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: lista, offset: ["start 75%", "end 55%"] });
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="enfoque" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs tracking-wider text-accent uppercase">Enfoque</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              Ingeniería, <span className="text-muted">no solo código.</span>
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted">
              Programar es una de seis etapas. En el proyecto final de la carrera trabajé en todas: desde
              entender el negocio hasta dejar el sistema listo para que lo use alguien que no lo construyó.
            </p>
          </div>
        </div>

        <ol ref={lista} className="relative space-y-4 lg:col-span-3">
          <span aria-hidden className="absolute top-2 bottom-2 left-[15px] w-px bg-line" />
          <motion.span
            aria-hidden
            className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-accent"
            style={{ scaleY: reduce ? 1 : progreso }}
          />
          {ciclo.map((c, i) => (
            <motion.li
              key={c.fase}
              initial={reduce ? false : { opacity: 0.35 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "0px 0px -45% 0px" }}
              transition={{ duration: 0.4 }}
              className="relative pl-12"
            >
              <motion.span
                className="absolute top-5 left-0 flex size-[31px] items-center justify-center rounded-full border font-mono text-xs"
                initial={reduce ? false : { borderColor: "#2e2347", color: "#9d94b3", backgroundColor: "#100a1c" }}
                whileInView={{ borderColor: "#a78bfa", color: "#eeeaf6", backgroundColor: "#2a1a4d" }}
                viewport={{ margin: "0px 0px -45% 0px" }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <div className="rounded-xl border border-line bg-panel p-5 transition-colors hover:border-[#43356a]">
                <h3 className="text-lg font-semibold">{c.fase}</h3>
                <p className="mt-1 text-sm text-pretty text-muted">{c.que}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.artefactos.map((a) => (
                    <span key={a} className="rounded-md bg-accent-dim px-2 py-0.5 font-mono text-[11px] text-[#c4b5fd]">
                      {a}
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
