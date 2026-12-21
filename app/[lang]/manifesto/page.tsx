import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).manifesto;
  return pageMetadata(lang, "/manifesto", { title: t.eyebrow, description: t.metaDescription });
}

export default async function ManifestoPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).manifesto;

  return (
    <main className="flex-1 pt-16">
      <section className="py-12 md:py-16 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <p className="font-mono text-xs tracking-widest text-white/50 uppercase mb-6">{t.eyebrow}</p>
          <h1 className="font-bryndan text-4xl md:text-5xl text-white leading-tight mb-8">{t.title}</h1>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-12 md:py-16 flex justify-center px-6">
        <div className="font-mono text-lg text-white/70 leading-relaxed space-y-6 max-w-3xl w-full">
          {t.paragraphs.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </div>
      </section>
    </main>
  );
}
