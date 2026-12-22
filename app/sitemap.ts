import { MetadataRoute } from "next";
import { LOCALES, SITE_URL, localePath } from "@/lib/i18n/config";

const PAGES: { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/competizione/vol1", changeFrequency: "monthly", priority: 0.9 },
  { path: "/after-hours", changeFrequency: "weekly", priority: 0.8 },
  { path: "/manifesto", changeFrequency: "yearly", priority: 0.7 },
  { path: "/portfolio", changeFrequency: "monthly", priority: 0.7 },
  { path: "/media", changeFrequency: "monthly", priority: 0.6 },
  { path: "/donazioni", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contatti", changeFrequency: "yearly", priority: 0.5 },
];

// Ogni pagina compare in italiano e in inglese, con il collegamento tra le due versioni.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, changeFrequency, priority }) =>
    LOCALES.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${localePath(l, path)}`])),
      },
    }))
  );
}
