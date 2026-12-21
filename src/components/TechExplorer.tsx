"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useSafeReducedMotion } from "@/lib/motion";
import { TechIcon, techColor, techName, type TechKey } from "./TechIcon";

export type ExplorerProject = {
  slug: string;
  name: string;
  color: string;
  stack: TechKey[];
};

type Labels = {
  all: string;
  technologies: string;
  hint: string;
  notInProjects: string;
};

const TOUR_MS = 2600;

/**
 * Projects on one side, technologies on the other. Picking a project lights up what it is
 * built with; hovering a technology lights up the projects that use it. Until the visitor
 * touches it, it walks through the projects on its own so the section is never static.
 */
export function TechExplorer({
  groups,
  projects,
  labels,
}: {
  groups: { name: string; items: TechKey[] }[];
  projects: ExplorerProject[];
  labels: Labels;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useSafeReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const [hoverTech, setHoverTech] = useState<TechKey | null>(null);
  const [touched, setTouched] = useState(false);
  const [step, setStep] = useState(0);
  const touring = inView && !touched && !reduce;

  // The tour: one project after another while the section is on screen and untouched.
  useEffect(() => {
    if (!touring) return;
    const id = setInterval(() => setStep((s) => s + 1), TOUR_MS);
    return () => clearInterval(id);
  }, [touring]);
  const shown = touring ? projects[step % projects.length].slug : active;

  const project = projects.find((p) => p.slug === shown) ?? null;
  const usedBy = hoverTech
    ? projects.filter((p) => p.stack.includes(hoverTech))
    : null;

  function pick(slug: string | null) {
    setTouched(true);
    setActive(slug);
  }

  const caption = hoverTech
    ? usedBy!.length
      ? `${techName(hoverTech)} → ${usedBy!.map((p) => p.name).join(" · ")}`
      : `${techName(hoverTech)} → ${labels.notInProjects}`
    : project
      ? `${project.name} · ${project.stack.length} ${labels.technologies}`
      : labels.hint;

  let index = 0; // running position of a technology, for the cascade when a project lights up

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-3xl border border-line bg-panel/70 p-5 md:p-8"
      style={{ "--p": project?.color ?? "#a78bfa" } as CSSProperties}
    >
      {/* A wash of the selected project's colour behind everything. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: "var(--p)" }}
      />

      <div className="relative">
        <div
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          role="group"
        >
          <Chip
            label={labels.all}
            color="#9d97b3"
            selected={!shown}
            faded={Boolean(usedBy)}
            onPick={() => pick(null)}
          />
          {projects.map((p) => (
            <Chip
              key={p.slug}
              label={p.name}
              color={p.color}
              selected={shown === p.slug}
              faded={Boolean(usedBy) && !usedBy!.includes(p)}
              glowing={Boolean(usedBy?.includes(p))}
              progress={touring && shown === p.slug ? step : undefined}
              onPick={() => pick(p.slug)}
            />
          ))}
        </div>

        <p
          className="mt-4 flex min-h-5 items-center gap-2 font-mono text-xs text-muted"
          aria-live="polite"
        >
          <span
            className="size-2 shrink-0 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: hoverTech
                ? techColor(hoverTech)
                : project
                  ? project.color
                  : "var(--color-line)",
            }}
          />
          {caption}
        </p>

        <div className="mt-6 space-y-5">
          {groups.map((g) => (
            <div
              key={g.name}
              className="grid gap-3 md:grid-cols-[9rem_1fr] md:items-start"
            >
              <p className="pt-2.5 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                {g.name}
              </p>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => {
                  const lit = project ? project.stack.includes(t) : true;
                  const order = lit && project ? index++ : 0;
                  return (
                    <li key={t}>
                      <button
                        type="button"
                        onMouseEnter={() => {
                          setTouched(true);
                          setHoverTech(t);
                        }}
                        onMouseLeave={() => setHoverTech(null)}
                        onFocus={() => setHoverTech(t)}
                        onBlur={() => setHoverTech(null)}
                        onClick={() => {
                          setTouched(true);
                          setHoverTech((h) => (h === t ? null : t));
                        }}
                        style={
                          {
                            "--c": techColor(t),
                            transitionDelay: `${order * 35}ms`,
                          } as CSSProperties
                        }
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[13px] transition-all duration-300 md:gap-2.5 md:px-3.5 md:py-2.5 md:text-sm ${
                          project && lit
                            ? "-translate-y-0.5 border-[color-mix(in_srgb,var(--p)_60%,transparent)] bg-[color-mix(in_srgb,var(--p)_12%,var(--color-panel))] shadow-[0_8px_30px_-12px_var(--p)]"
                            : "border-line bg-bg/50 hover:border-[color-mix(in_srgb,var(--c)_50%,transparent)] hover:bg-[color-mix(in_srgb,var(--c)_10%,transparent)]"
                        } ${lit ? "opacity-100" : "opacity-25 grayscale"} ${
                          hoverTech === t ? "scale-105" : ""
                        }`}
                      >
                        <TechIcon tech={t} size={18} />
                        <span className="font-medium">{techName(t)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Chip({
  label,
  color,
  selected,
  faded,
  glowing,
  progress,
  onPick,
}: {
  label: string;
  color: string;
  selected: boolean;
  faded: boolean;
  glowing?: boolean;
  /** While the tour runs, the active chip fills up until it moves on. */
  progress?: number;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onPick}
      onClick={onPick}
      aria-pressed={selected}
      style={{ "--k": color } as CSSProperties}
      className={`relative shrink-0 overflow-hidden rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-all duration-300 ${
        selected
          ? "border-[var(--k)] bg-[color-mix(in_srgb,var(--k)_18%,transparent)] text-fg"
          : glowing
            ? "border-[color-mix(in_srgb,var(--k)_70%,transparent)] text-fg shadow-[0_0_20px_-6px_var(--k)]"
            : "border-line text-muted hover:text-fg"
      } ${faded ? "opacity-35" : ""}`}
    >
      <span className="relative flex items-center gap-2">
        <span
          className="size-2 rounded-full"
          style={{ backgroundColor: "var(--k)" }}
        />
        {label}
      </span>
      {progress !== undefined && (
        <span
          key={progress}
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--k)]"
          style={{ animation: `chip-fill ${TOUR_MS}ms linear forwards` }}
        />
      )}
    </button>
  );
}
