import Link from "next/link";
import { copy, profile } from "@/content/site";
import type { Locale } from "@/i18n";

export function Footer({ lang }: { lang: Locale }) {
  const links = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "GitHub", href: profile.github },
    ...(profile.linkedin
      ? [{ label: "LinkedIn", href: profile.linkedin }]
      : []),
    ...(profile.portfolioRepo
      ? [{ label: copy.footer.source[lang], href: profile.portfolioRepo }]
      : []),
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold">
            Paula Ferreyra<span className="text-highlight">.</span>
          </p>
          <p className="mt-1 text-muted">
            {profile.location[lang]} · {copy.footer.made[lang]}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                className="transition hover:text-highlight"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
