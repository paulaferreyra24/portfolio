import { proyectos, type Proyecto } from "@/lib/data";
import { MiniFlow } from "./MiniFlow";
import { PaymentFlow } from "./PaymentFlow";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
          {s}
        </span>
      ))}
    </div>
  );
}

function Links({ p }: { p: Proyecto }) {
  if (!p.links.length) return null;
  return (
    <div className="flex gap-4 text-sm">
      {p.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-accent hover:underline">
          {l.label} ↗
        </a>
      ))}
    </div>
  );
}

export function Projects() {
  const [destacado, ...resto] = proyectos;

  return (
    <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <Reveal>
        <p className="font-mono text-xs tracking-wider text-accent uppercase">Proyectos</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          No solo qué hice: <span className="text-muted">cómo funciona.</span>
        </h2>
      </Reveal>

      <SpotlightCard className="mt-10 p-6 md:p-8">
        <div className="grid gap-8 xl:grid-cols-5">
          <div className="space-y-5 xl:col-span-2">
            <div>
              <p className="text-xs text-muted">{destacado.rol}</p>
              <h3 className="mt-1 text-2xl font-semibold">{destacado.nombre}</h3>
              <p className="mt-1 text-muted">{destacado.bajada}</p>
            </div>
            <p className="text-sm text-pretty">{destacado.problema}</p>
            <ul className="space-y-2.5 text-sm">
              {destacado.hice.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="text-pretty">{h}</span>
                </li>
              ))}
            </ul>
            <Chips items={destacado.stack} />
            <Links p={destacado} />
          </div>
          <div className="xl:col-span-3">
            <PaymentFlow />
          </div>
        </div>
      </SpotlightCard>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {resto.map((p, i) => (
          <SpotlightCard key={p.id} className="p-6" delay={i * 0.1}>
            <div className="flex h-full flex-col gap-4">
              <div>
                <p className="text-xs text-muted">{p.rol}</p>
                <h3 className="mt-1 text-xl font-semibold">{p.nombre}</h3>
                <p className="mt-1 text-sm text-muted">{p.bajada}</p>
              </div>
              <MiniFlow nodos={p.flujo} />
              <p className="text-sm text-pretty">{p.problema}</p>
              <ul className="space-y-1.5 text-sm text-muted">
                {p.hice.map((h) => (
                  <li key={h}>— {h}</li>
                ))}
              </ul>
              <div className="mt-auto space-y-4">
                <Chips items={p.stack} />
                <Links p={p} />
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
