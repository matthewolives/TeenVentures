// Lingue del sito. L'italiano resta agli URL di sempre (/manifesto), l'inglese sta sotto /en (/en/manifesto).
// Il "trucco" che fa funzionare gli URL italiani senza prefisso è in proxy.ts.

import type { Metadata } from "next";

export const LOCALES = ["it", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "it";

export const SITE_URL = "https://www.teenventures.it";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Percorso di una pagina nella lingua data: localePath("en", "/manifesto") → "/en/manifesto". */
export function localePath(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Toglie il prefisso di lingua da un percorso: "/en/manifesto" → "/manifesto". */
export function stripLocale(pathname: string): string {
  for (const lang of LOCALES) {
    if (pathname === `/${lang}`) return "/";
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1);
  }
  return pathname;
}

/** Metadati di una pagina con URL canonico e link alla versione nell'altra lingua (per Google). */
export function pageMetadata(
  lang: Locale,
  path: string,
  meta: { title?: string; description: string }
): Metadata {
  return {
    ...(meta.title ? { title: meta.title } : {}),
    description: meta.description,
    alternates: {
      canonical: `${SITE_URL}${localePath(lang, path)}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${localePath(l, path)}`])),
    },
    openGraph: { locale: lang === "it" ? "it_IT" : "en_US" },
  };
}
