import type { Metadata } from "next";
import Link from "next/link";
import HomeHero from "@/components/home/HomeHero";
import PressMarquee from "@/components/home/PressMarquee";
import { getDictionary, localePath, pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/", { description: getDictionary(lang).site.description });
}

export default async function Home({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).home;
  const to = (href: string) => localePath(lang, href);

  return (
    <main className="flex-1 pt-16">
      <HomeHero title={t.title} />

      {/* Descrizione */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36 flex flex-col items-center text-center">
        <p className="font-bryndan text-2xl md:text-4xl lg:text-[2.6rem] text-white/80 max-w-4xl leading-snug">
          <span className="text-white">{t.descriptionBrand}</span> {t.description}
        </p>
        <Link
          href={to("/manifesto")}
          className="mt-12 inline-block bg-white text-black border border-white px-7 py-3 text-base md:text-lg hover:bg-transparent hover:text-white transition-colors"
        >
          {t.manifestoCta}
        </Link>
      </section>

      <div className="section-divider" />

      {/* Programmi */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <h2 className="font-mono text-xs tracking-widest text-white/50 uppercase mb-10">{t.programsLabel}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card Programma */}
          <div className="border border-white/30 p-8 flex flex-col gap-6 hover:border-white/60 transition-colors">
            <span className="font-mono text-xs text-white/40 tracking-widest">01</span>
            <div>
              <h3 className="font-bryndan text-4xl text-white mb-3">{t.programTitle}</h3>
              <p className="font-mono text-sm text-white/70 leading-relaxed">{t.programText}</p>
            </div>
            <Link
              href={to("/competizione/vol1")}
              className="font-mono text-sm text-white/60 hover:text-white transition-colors mt-auto"
            >
              → Vol.1
            </Link>
          </div>

          {/* Card After Hours */}
          <div className="border border-white/30 p-8 flex flex-col gap-6 hover:border-white/60 transition-colors">
            <span className="font-mono text-xs text-white/40 tracking-widest">02</span>
            <div>
              <h3 className="font-pacifico text-4xl font-normal text-white mb-3">After Hours</h3>
              <p className="font-mono text-sm text-white/70 leading-relaxed">{t.afterHoursText}</p>
            </div>
            <Link
              href={to("/after-hours")}
              className="font-mono text-sm text-white/60 hover:text-white transition-colors mt-auto"
            >
              {t.discover}
            </Link>
          </div>
        </div>
      </section>
      <div className="section-divider" />

      {/* Loghi stampa */}
      <section className="py-16 md:py-20">
        <p className="font-mono text-xs tracking-widest text-white/40 uppercase text-center mb-10">{t.pressLabel}</p>
        <PressMarquee />
      </section>
    </main>
  );
}
