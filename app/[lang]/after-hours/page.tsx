import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).afterHours;
  return pageMetadata(lang, "/after-hours", { title: t.metaTitle, description: t.metaDescription });
}

export default async function AfterHoursPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).afterHours;

  return (
    <main className="after-hours-page font-bryndan flex-1 bg-white pt-16 text-black">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <h1 className="mx-auto w-[90%] text-[2.058rem] leading-[1.2] text-black md:text-[2.618rem] lg:text-[3.33rem]">
          <span className="font-pacifico font-normal">After Hours</span>{" "}
          <span className="font-teenventures text-base md:text-[1.272rem] lg:text-[1.618rem]">{t.by}</span>
        </h1>
        <div className="mx-auto mt-6 w-[90%] space-y-4 text-base leading-[1.618] text-black/60 md:text-[1.272rem]">
          <p>
            <span className="font-pacifico">After Hours</span> {t.intro[0]}
          </p>
          <p>{t.intro[1]}</p>
        </div>
      </section>

      <div className="section-divider" />

      {/* Luma calendar embed */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <h2 className="mx-auto mb-10 w-[90%] text-[2.058rem] leading-[1.2] text-black md:text-[2.618rem]">
          {t.calendarTitle} <span className="font-pacifico">After Hours</span>
        </h2>
        <div className="w-full overflow-hidden rounded-sm">
          <iframe
            src="https://luma.com/embed/calendar/cal-9Cf7KMxCZQzNAHk/events"
            width="100%"
            height="600"
            frameBorder="0"
            style={{ border: "1px solid #bfcbda88", borderRadius: "4px" }}
            allowFullScreen
            aria-hidden={false}
            tabIndex={0}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* WhatsApp section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="text-center">
          <p className="mb-6 text-[1.272rem] leading-[1.2] text-black md:text-[1.618rem]">
            {t.whatsappTitle}
          </p>
          <p className="mx-auto mb-8 max-w-xl text-base leading-[1.618] text-black/60">{t.whatsappText}</p>
          <a
            href="https://chat.whatsapp.com/Io3E85jCHee4vIMJICLuei?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-black bg-black px-6 py-3 text-base text-white transition-colors hover:bg-transparent hover:text-black"
          >
            {t.whatsappButton}
          </a>
        </div>
      </section>
    </main>
  );
}
