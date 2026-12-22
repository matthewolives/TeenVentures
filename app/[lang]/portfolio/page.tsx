import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";
import PortfolioView from "@/components/portfolio/PortfolioView";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).portfolio;
  return pageMetadata(lang, "/portfolio", { title: t.metaTitle, description: t.metaDescription });
}

export default async function PortfolioPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).portfolio;

  return (
    <main className="flex-1 pt-16">
      <section className="max-w-7xl mx-auto px-6 pt-20 md:pt-28 pb-24 md:pb-32">
        <h1 className="sr-only">{t.title}</h1>
        <PortfolioView lang={lang} t={t} />
      </section>
    </main>
  );
}
