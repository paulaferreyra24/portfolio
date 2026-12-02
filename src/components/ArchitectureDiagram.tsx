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
          {i > 0 && !compact && (
            <span
              aria-hidden
              className="self-center text-lg text-muted md:rotate-0"
            >
              <span className="hidden md:inline">→</span>
              <span className="md:hidden">↓</span>
            </span>
          )}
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
