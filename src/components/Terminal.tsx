"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const noop = () => () => {};
import { useReducedMotion } from "motion/react";
import type { Locale } from "@/i18n";

const LINES: Record<Locale, { cmd: string; out: string }[]> = {
  es: [
    { cmd: "whoami", out: "paula ferreyra · ingeniería en sistemas" },
    {
      cmd: "cat enfoque.txt",
      out: "requerimientos → modelo → arquitectura → código → pruebas",
    },
    {
      cmd: "git log --oneline -1",
      out: "fix(app): start uptime at the first check",
    },
    { cmd: "status", out: "disponible para mi primer puesto ✓" },
  ],
  en: [
    { cmd: "whoami", out: "paula ferreyra · systems engineering" },
    {
      cmd: "cat approach.txt",
      out: "requirements → model → architecture → code → tests",
    },
    {
      cmd: "git log --oneline -1",
      out: "fix(app): start uptime at the first check",
    },
    { cmd: "status", out: "open to my first developer role ✓" },
  ],
};

export function Terminal({ lang }: { lang: Locale }) {
  const LINEAS = LINES[lang];
  const prefersReduced = useReducedMotion();
  // The server cannot know the user's motion preference: render the animated start on both
  // sides, and only then honour "reduce motion" (avoids a hydration mismatch).
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const reduce = hydrated && prefersReduced;
  const [lineaAnimada, setLinea] = useState(0);
  const [chars, setChars] = useState(0);
  const linea = reduce ? LINEAS.length : lineaAnimada;

  useEffect(() => {
    if (reduce || linea >= LINEAS.length) return;
    const total = LINEAS[linea].cmd.length;
    const t =
      chars < total
        ? setTimeout(() => setChars((c) => c + 1), 55 + Math.random() * 60)
        : setTimeout(() => {
            setLinea((l) => l + 1);
            setChars(0);
          }, 450);
    return () => clearTimeout(t);
  }, [linea, chars, reduce, LINEAS]);

  return (
    <div className="rounded-xl border border-line bg-panel/80 font-mono text-[13px] shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-muted">~/paula</span>
      </div>
      <div className="min-h-[196px] space-y-2 p-4 leading-relaxed">
        {LINEAS.slice(0, Math.min(linea + 1, LINEAS.length)).map((l, i) => {
          const escribiendo = i === linea;
          return (
            <div key={l.cmd}>
              <div>
                <span className="text-coral">❯</span>{" "}
                {escribiendo ? l.cmd.slice(0, chars) : l.cmd}
                {escribiendo && (
                  <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-fg" />
                )}
              </div>
              {!escribiendo && <div className="text-muted">{l.out}</div>}
            </div>
          );
        })}
        {linea >= LINEAS.length && (
          <div>
            <span className="text-coral">❯</span>{" "}
            <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-fg" />
          </div>
        )}
      </div>
    </div>
  );
}
