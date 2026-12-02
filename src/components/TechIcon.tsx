import {
  siApacheairflow,
  siCelery,
  siDocker,
  siExpress,
  siFastapi,
  siGithubactions,
  siMercadopago,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPytest,
  siPython,
  siReact,
  siRedis,
  siScikitlearn,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

const ICONS = {
  airflow: siApacheairflow,
  celery: siCelery,
  docker: siDocker,
  express: siExpress,
  fastapi: siFastapi,
  actions: siGithubactions,
  mercadopago: siMercadopago,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  postgresql: siPostgresql,
  pytest: siPytest,
  python: siPython,
  react: siReact,
  redis: siRedis,
  sklearn: siScikitlearn,
  tailwind: siTailwindcss,
  typescript: siTypescript,
  vite: siVite,
  vitest: siVitest,
} satisfies Record<string, SimpleIcon>;

export type TechKey = keyof typeof ICONS;

/** Display names that read better than the icon set's titles. */
const NAMES: Partial<Record<TechKey, string>> = {
  actions: "GitHub Actions",
  sklearn: "scikit-learn",
  airflow: "Airflow",
  nextjs: "Next.js",
  nodejs: "Node.js",
  tailwind: "Tailwind",
};

export const techName = (key: TechKey) => NAMES[key] ?? ICONS[key].title;

/** Brand marks that are black or near-black are drawn light on the dark theme. */
function color(icon: SimpleIcon): string {
  const hex = icon.hex.toLowerCase();
  const n = parseInt(hex, 16);
  const luminance =
    0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return luminance < 60 ? "#eeeaf6" : `#${hex}`;
}

export function TechIcon({
  tech,
  size = 18,
}: {
  tech: TechKey;
  size?: number;
}) {
  const icon = ICONS[tech];
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color(icon)}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

export function TechChip({ tech }: { tech: TechKey }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-2.5 py-1 text-xs text-fg/90">
      <TechIcon tech={tech} size={14} />
      {techName(tech)}
    </span>
  );
}
