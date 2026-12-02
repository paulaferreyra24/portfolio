import { perfil, stack } from "@/lib/data";
import { SpotlightCard } from "./SpotlightCard";
import { Terminal } from "./Terminal";

export function Bento() {
  return (
    <section id="inicio" className="relative mx-auto max-w-6xl px-5 pt-28 pb-16">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" />

      <div className="grid auto-rows-[minmax(140px,auto)] grid-cols-1 gap-4 md:grid-cols-6">
        <SpotlightCard className="p-7 md:col-span-4 md:row-span-2">
          <div className="flex h-full flex-col justify-between gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Disponible para trabajar
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
                Hola, soy Paula.
                <span className="block text-muted">
                  Diseño sistemas y los <span className="text-fg">construyo</span> de punta a punta.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-muted">{perfil.resumen}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <a
                href="#proyectos"
                className="rounded-lg bg-fg px-4 py-2 font-medium text-bg transition hover:bg-white"
              >
                Ver proyectos
              </a>
              <a
                href={perfil.cv}
                className="rounded-lg border border-line px-4 py-2 transition hover:border-muted"
              >
                Descargar CV
              </a>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-3 md:col-span-2 md:row-span-2" delay={0.1}>
          <Terminal />
          <p className="px-2 pt-4 pb-2 text-sm text-muted">
            {perfil.rol} · {perfil.ubicacion}
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6 md:col-span-3" delay={0.15}>
          <p className="font-mono text-xs tracking-wider text-accent uppercase">Herramientas</p>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
            {stack.map((g) => (
              <div key={g.grupo}>
                <p className="text-xs text-muted">{g.grupo}</p>
                <p className="mt-1 text-sm">{g.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-6 md:col-span-3" delay={0.2}>
          <p className="font-mono text-xs tracking-wider text-accent uppercase">Cómo trabajo</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <span className="text-muted">01 ·</span> Primero el problema y los requerimientos, después el código.
            </li>
            <li>
              <span className="text-muted">02 ·</span> Cada decisión de diseño con su porqué documentado.
            </li>
            <li>
              <span className="text-muted">03 ·</span> Cada requerimiento trazado hasta una prueba que lo verifica.
            </li>
          </ul>
        </SpotlightCard>

        <SpotlightCard className="p-6 md:col-span-2" delay={0.25}>
          <p className="font-mono text-xs tracking-wider text-accent uppercase">Formación</p>
          <p className="mt-4 text-sm">{perfil.estudios}</p>
        </SpotlightCard>

        <SpotlightCard className="p-6 md:col-span-2" delay={0.3}>
          <p className="font-mono text-xs tracking-wider text-accent uppercase">Idiomas</p>
          <p className="mt-4 text-sm">Español nativo · Inglés B2</p>
        </SpotlightCard>

        <SpotlightCard className="md:col-span-2" delay={0.35}>
          <a
            href={perfil.github}
            target="_blank"
            rel="noreferrer"
            className="flex h-full flex-col justify-between p-6"
          >
            <p className="font-mono text-xs tracking-wider text-accent uppercase">GitHub</p>
            <p className="mt-4 flex items-center justify-between text-sm">
              github.com/P4ul4f
              <span className="transition group-hover:translate-x-1">→</span>
            </p>
          </a>
        </SpotlightCard>
      </div>
    </section>
  );
}
