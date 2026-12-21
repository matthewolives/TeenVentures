import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).contacts;
  return pageMetadata(lang, "/contatti", { title: t.metaTitle, description: t.metaDescription });
}

export default async function ContattiPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).contacts;

  return (
    <main className="flex-1 pt-16">
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <h1 className="font-bryndan text-4xl md:text-5xl text-white leading-tight mb-16">{t.title}</h1>
        <p className="font-mono text-xs tracking-widest text-white/50 uppercase mb-6">{t.socialLabel}</p>
        <div className="flex flex-col gap-4">
          <a
            href="https://www.linkedin.com/company/teenventures/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bryndan text-3xl md:text-4xl text-white hover:text-white/60 transition-colors w-fit"
          >
            LinkedIn →
          </a>
          <a
            href="https://www.instagram.com/teenventures_/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bryndan text-3xl md:text-4xl text-white hover:text-white/60 transition-colors w-fit"
          >
            Instagram →
          </a>
          <a
            href="https://www.tiktok.com/@teenventures_"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bryndan text-3xl md:text-4xl text-white hover:text-white/60 transition-colors w-fit"
          >
            TikTok →
          </a>
        </div>
      </section>
    </main>
  );
}
