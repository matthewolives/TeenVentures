import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";
import { LUMA_EMBED_URL, getCalendarStatus } from "@/lib/luma";

// Ricontrolla il calendario Luma ogni 30 minuti (deve restare uguale a LUMA_REVALIDATE in lib/luma.ts).
export const revalidate = 1800;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).afterHours;
  return pageMetadata(lang, "/after-hours", { title: t.metaTitle, description: t.metaDescription });
}

export default async function AfterHoursPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).afterHours;
  const status = await getCalendarStatus();

  return (
    <main className="flex-1 pt-16">
      {/* Header */}
      <section className="py-20 md:py-28 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <h1 className="font-bryndan text-5xl md:text-6xl lg:text-7xl text-white leading-tight">
            After Hours{" "}
            <span className="block mt-2 font-mono text-base md:text-lg text-white/50">{t.by}</span>
          </h1>
          <div className="mt-10 font-mono text-lg md:text-xl text-white/70 leading-relaxed space-y-6">
            {t.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-white" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Calendario, oppure "torneranno presto" se non ci sono eventi in programma */}
      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
        {status === "empty" ? (
          <div className="border border-white/20 px-6 py-20 md:py-28 text-center">
            <h2 className="font-bryndan text-3xl md:text-5xl text-white leading-tight">{t.comingSoonTitle}</h2>
            <p className="mt-6 mx-auto max-w-xl font-mono text-base md:text-lg text-white/55 leading-relaxed">
              {t.comingSoonText}
            </p>
          </div>
        ) : (
          <>
            <h2 className="font-bryndan text-3xl md:text-5xl text-white leading-tight mb-10">{t.calendarTitle}</h2>
            <iframe
              src={LUMA_EMBED_URL}
              title={t.calendarTitle}
              width="100%"
              height="600"
              className="block w-full border border-white/20 bg-black"
              allowFullScreen
            />
          </>
        )}
      </section>

      <div className="section-divider" />

      {/* WhatsApp */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
        <h2 className="font-bryndan text-3xl md:text-4xl text-white mb-4">{t.whatsappTitle}</h2>
        <p className="mx-auto mb-10 max-w-xl font-mono text-base text-white/60 leading-relaxed">{t.whatsappText}</p>
        <a
          href="https://chat.whatsapp.com/Io3E85jCHee4vIMJICLuei?mode=gi_t"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black border border-white px-7 py-3 text-base md:text-lg hover:bg-transparent hover:text-white transition-colors"
        >
          {t.whatsappButton}
        </a>
      </section>
    </main>
  );
}
