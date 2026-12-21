import type { Metadata } from "next";
import { getDictionary, pageMetadata, resolveLang } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).vol1;
  return pageMetadata(lang, "/competizione/vol1", { title: t.metaTitle, description: t.metaDescription });
}

const MENTORS = [
  { name: "Giacomo Gallazzi", company: "Finanz" },
  { name: "Gabriele Concli", company: "Monarch" },
  { name: "Lorenzo Milano", company: "Pillar" },
  { name: "Samuel Mouhadab", company: "JetHR" },
  { name: "Alessandro Lombardo", company: "Augment.org" },
  { name: "Matteo Melina", company: "Cibus" },
  { name: "Irene Mingozzi", company: "Italian Founders Fund" },
  { name: "Cesca Centini", company: "The Modern Renaissance" },
];

const GALLERY = Array.from({ length: 9 }, (_, i) => `/gallery/foto${i + 1}.jpg`);

export default async function Vol1Page({ params }: Props) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang).vol1;

  return (
    <main className="flex-1 pt-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <p className="font-mono text-xs tracking-widest text-white/50 uppercase mb-6">{t.eyebrow}</p>
        <h1 className="font-bryndan text-4xl md:text-5xl lg:text-6xl text-white leading-tight">{t.title}</h1>
      </section>

      <div className="section-divider" />

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {t.stats.map((s, i) => (
            <div key={i} className="border-r border-white/20 last:border-r-0 px-5 py-7 first:pl-0">
              <p className="font-bryndan text-2xl md:text-3xl text-white whitespace-nowrap">{s.value}</p>
              <p className="font-mono text-xs text-white/50 mt-2 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Video recap */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="relative w-full aspect-video">
          <iframe
            src="https://www.youtube.com/embed/9kac3UhK0hA"
            title={t.videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* Descrizione */}
      <section className="py-16 md:py-24 flex justify-center px-6">
        <div className="font-mono text-lg text-white/80 max-w-3xl leading-relaxed space-y-6">
          {t.story.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Vincitori */}
      <section className="py-16 md:py-24 flex justify-center px-6">
        <div className="max-w-3xl w-full">
          <p className="font-mono text-base uppercase tracking-widest mb-6">
            🏆 <span className="text-white">{t.winnersLabel}</span>
          </p>
          <h2 className="font-bryndan text-4xl text-white mb-2">Restry</h2>
          <p className="font-mono text-lg text-white/50 mb-6">
            Flavio Bernoni · Giuseppe Di Sorbo · Francesco Di Stefano
          </p>
          <p className="font-mono text-lg text-white/80 leading-relaxed">{t.winnerText}</p>
        </div>
      </section>

      <div className="section-divider" />

      {/* Mentor */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <h2 className="font-mono text-xs tracking-widest text-white/50 uppercase mb-10">{t.mentorsLabel}</h2>
        <div>
          {MENTORS.map((mentor, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-6 border-b border-white/15 first:border-t"
            >
              <span className="font-bryndan text-2xl md:text-3xl text-white">{mentor.name}</span>
              <span className="font-mono text-sm text-white/50">{mentor.company}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Gallery */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <h2 className="font-mono text-xs tracking-widest text-white/50 uppercase mb-10">{t.galleryLabel}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {GALLERY.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt={`${t.photoAlt} ${i + 1}`} className="w-full aspect-[4/3] object-cover" />
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Sponsor */}
      <section className="py-16 md:py-24 flex flex-col items-center gap-8">
        <p className="font-mono text-xs tracking-widest text-white/50 uppercase">{t.sponsoredBy}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sponsors/vento.png" alt="Vento" className="h-12 object-contain" />
      </section>
    </main>
  );
}
