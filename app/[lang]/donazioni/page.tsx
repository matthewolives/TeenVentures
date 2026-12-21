import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

// Link per donare (conto / pagina di pagamento dell'associazione). Finché è vuoto,
// il bottone resta spento e sotto compare "Il link per le donazioni sarà attivo a breve".
const DONATION_URL = "";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).donations;
  return pageMetadata(lang, "/donazioni", { title: t.metaTitle, description: t.metaDescription });
}

function DonateButton({ label, soon }: { label: string; soon: string }) {
  const base = "inline-block border border-white px-8 py-4 text-lg transition-colors";
  if (DONATION_URL) {
    return (
      <a
        href={DONATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-white text-black hover:bg-transparent hover:text-white`}
      >
        {label} →
      </a>
    );
  }
  return (
    <div className="flex flex-col items-start gap-3">
      <span aria-disabled="true" className={`${base} bg-white text-black opacity-40 cursor-not-allowed select-none`}>
        {label} →
      </span>
      <p className="font-mono text-sm text-white/45">{soon}</p>
    </div>
  );
}

export default async function DonazioniPage({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).donations;

  return (
    <main className="flex-1 pt-16">
      {/* Header */}
      <section className="py-20 md:py-28 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <p className="font-mono text-xs tracking-widest text-white/50 uppercase mb-6">{t.eyebrow}</p>
          <h1 className="font-bryndan text-5xl md:text-6xl lg:text-7xl text-white leading-tight">{t.title}</h1>
          <p className="mt-8 font-mono text-xl md:text-2xl text-white/80 leading-relaxed">{t.subtitle}</p>
        </div>
      </section>

      <div className="section-divider" />

      {/* Perché */}
      <section className="py-16 md:py-24 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <div className="font-mono text-lg text-white/70 leading-relaxed space-y-6">
            {t.intro.map((p, i) => (
              <p key={i}>{rich(p)}</p>
            ))}
          </div>
          <div className="mt-12">
            <DonateButton label={t.donateButton} soon={t.donateSoon} />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Pacchetti */}
      <section className="py-16 md:py-24 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <h2 className="font-bryndan text-3xl md:text-5xl text-white leading-tight">{t.tiersTitle}</h2>
          <p className="mt-4 max-w-2xl font-mono text-base md:text-lg text-white/60 leading-relaxed">{t.tiersText}</p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.tiers.map((tier, i) => {
              const top = i === t.tiers.length - 1;
              return (
                <div
                  key={tier.amount}
                  className={`flex flex-col p-8 md:p-10 border ${top ? "border-white" : "border-white/25"}`}
                >
                  <p className="font-bryndan text-6xl md:text-7xl text-white leading-none">{tier.amount}</p>
                  <ul className="mt-8 list-none space-y-4 font-mono text-base md:text-lg text-white/75 leading-relaxed">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex gap-3">
                        <span className="text-white/40 shrink-0">—</span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQ */}
      <section className="py-16 md:py-24 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <h2 className="font-bryndan text-3xl md:text-5xl text-white leading-tight mb-10">{t.faqTitle}</h2>
          <div className="border-t border-white/20">
            {t.faq.map((item) => (
              <details key={item.q} className="group border-b border-white/20">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-mono text-lg md:text-xl text-white hover:opacity-70 transition-opacity [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl leading-none text-white/60 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-10 font-mono text-base md:text-lg text-white/65 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
