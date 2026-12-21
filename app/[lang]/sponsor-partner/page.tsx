import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, localePath, pageMetadata, resolveLang } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).sponsor;
  return pageMetadata(lang, "/sponsor-partner", { title: t.metaTitle, description: t.metaDescription });
}

export default async function SponsorPartnerPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).sponsor;

  return (
    <main className="flex-1 pt-16">
      {/* Header */}
      <section className="py-20 md:py-28 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <p className="font-mono text-xs tracking-widest text-white/50 uppercase mb-6">{t.eyebrow}</p>
          <h1 className="font-bryndan text-4xl md:text-5xl text-white leading-tight">{t.title}</h1>
        </div>
      </section>

      <div className="section-divider" />

      {/* Albert School */}
      <section className="py-16 md:py-24 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sponsors/albert-school.png" alt="Albert School" className="h-14 object-contain mb-10" />
          <div className="font-mono text-lg text-white/70 leading-relaxed space-y-6">
            {t.albert.map((p, i) => (
              <p key={i}>{rich(p)}</p>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-24 md:py-32 flex flex-col items-center text-center px-6">
        <h2 className="font-bryndan text-4xl md:text-5xl text-white max-w-2xl leading-tight mb-10">{t.ctaTitle}</h2>
        <Link
          href={localePath(lang, "/contatti")}
          className="inline-block bg-white text-black border border-white px-8 py-4 text-lg hover:bg-transparent hover:text-white transition-colors"
        >
          {t.ctaButton}
        </Link>
      </section>
    </main>
  );
}
