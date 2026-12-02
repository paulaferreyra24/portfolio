import { perfil } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-10 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-8 md:p-14">
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
          <div className="relative">
            <p className="font-mono text-xs tracking-wider text-accent uppercase">Contacto</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              ¿Buscan a alguien que entienda el sistema completo?
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              Estoy buscando mi primer puesto como desarrolladora. Escribime y lo charlamos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <a
                href={`mailto:${perfil.email}`}
                className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg transition hover:brightness-110"
              >
                {perfil.email}
              </a>
              <a href={perfil.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-5 py-2.5 transition hover:border-muted">
                LinkedIn
              </a>
              <a href={perfil.github} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-5 py-2.5 transition hover:border-muted">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </Reveal>
      <p className="mt-10 text-center font-mono text-xs text-muted">
        Hecho con Next.js, Tailwind y Motion · {perfil.ubicacion}
      </p>
    </section>
  );
}
