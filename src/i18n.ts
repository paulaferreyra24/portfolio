export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** A piece of text in every language of the site. */
export type T = Record<Locale, string>;

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

export const tr = (text: T, lang: Locale): string => text[lang];

/** Same path in the other language: /es/proyectos/pulso → /en/proyectos/pulso. */
export function switchLocalePath(path: string, to: Locale): string {
  const parts = path.split("/");
  if (parts[1] && isLocale(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}
