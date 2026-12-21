import { notFound } from "next/navigation";
import it from "./it";
import en from "./en";
import { isLocale, type Locale } from "./config";

export * from "./config";
export type { Dictionary } from "./it";

const DICTIONARIES = { it, en };

export function getDictionary(lang: Locale) {
  return DICTIONARIES[lang];
}

/** Legge la lingua dai parametri della pagina; lingua sconosciuta → 404. */
export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
