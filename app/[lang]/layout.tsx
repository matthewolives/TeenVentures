import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LOCALES, SITE_URL, getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";

// Genera in anticipo le pagine per ogni lingua; qualsiasi altra lingua nell'URL dà 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await resolveLang(params);
  const base = pageMetadata(lang, "/", { description: getDictionary(lang).site.description });
  return {
    ...base,
    title: { default: "TeenVentures", template: "%s | TeenVentures" },
    metadataBase: new URL(SITE_URL),
    openGraph: { ...base.openGraph, siteName: "TeenVentures", type: "website" },
    verification: {
      google: ["dnFuwtUeduveaIqnLcM-XlHPzb-nrD8ka3Y5N5TMlII", "4McGqqjveDOekyZ_JVDM2iNTWEgiE7U9Oq3p_Lo2NaA"],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return (
    <html lang={lang} className="h-full">
      <body className="min-h-full flex flex-col">
        <Navbar lang={lang} t={t.nav} />
        {children}
        <Footer lang={lang} rights={t.footer.rights} />
      </body>
    </html>
  );
}
