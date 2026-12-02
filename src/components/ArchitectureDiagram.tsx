import { Fragment } from "react";
import type { Project } from "@/content/projects";
import type { Locale, T } from "@/i18n";

/** Product names stay as they are; descriptive words are translated. */
const label = (item: string | T, lang: Locale) =>
  typeof item === "string" ? item : item[lang];

/**
 * A project's architecture as columns of components, left to right, joined by arrows.
 * Plain HTML so it reflows on phones (columns stack vertically) and stays accessible.
 */
export function ArchitectureDiagram({
  project,
  lang,
  compact = false,
}: {
  project: Project;
  lang: Locale;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? // Narrow cards: a wrapping grid, read left to right, top to bottom.
            "grid grid-cols-2 gap-2 rounded-xl border border-line bg-bg/50 p-3 sm:grid-cols-3"
          : "flex flex-col items-stretch gap-2 rounded-xl border border-line bg-bg/50 p-4 md:flex-row md:items-center md:p-6"
      }
      role="img"
      aria-label={project.architecture
        .map(
          (c) =>
            `${c.label[lang]}: ${c.items.map((i) => label(i, lang)).join(", ")}`,
        )
        .join(" → ")}
    >
      {project.architecture.map((col, i) => (
        <Fragment key={col.label.es}>
          {i > 0 && !compact && <FlowArrow color={project.color} index={i} />}
          <div className="flex-1 rounded-lg border border-line bg-panel p-3">
            <p
              className="font-mono text-[10px] tracking-wider uppercase"
              style={{ color: project.color }}
            >
              {col.label[lang]}
            </p>
            <ul className="mt-2 space-y-1.5">
              {col.items.map((item) => (
                <li
                  key={label(item, "es")}
                  className="rounded-md bg-raised px-2 py-1 text-xs"
                >
                  {label(item, lang)}
                </li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** An arrow with a packet travelling along it: across on wide screens, down on phones. */
function FlowArrow({ color, index }: { color: string; index: number }) {
  const delay = { animationDelay: `${index * 0.35}s` };
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center self-center"
    >
      <span className="relative hidden h-px w-8 bg-line md:block">
        <span
          className="absolute top-1/2 left-0 size-1.5 rounded-full opacity-0 motion-safe:animate-[flow-x_1.6s_ease-in-out_infinite]"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}`,
            ...delay,
          }}
        />
      </span>
      <span className="relative block h-6 w-px bg-line md:hidden">
        <span
          className="absolute top-0 left-1/2 size-1.5 rounded-full opacity-0 motion-safe:animate-[flow-y_1.6s_ease-in-out_infinite]"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}`,
            ...delay,
          }}
        />
      </span>
      <span className="ml-0.5 hidden text-xs text-muted md:inline">›</span>
    </span>
  );
}
