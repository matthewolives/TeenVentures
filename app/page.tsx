import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import PressMarquee from "@/components/home/PressMarquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <HomeHero />

        {/* Descrizione */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-36 flex flex-col items-center text-center">
          <p className="font-bryndan text-2xl md:text-4xl lg:text-[2.6rem] text-white/80 max-w-4xl leading-snug">
            <span className="text-white">TeenVentures</span>{" "}è il programma per gli under 20 più
            talentuosi ed affamati d&apos;Italia, il cui potenziale è ancora inespresso.
          </p>
          <Link
            href="/manifesto"
            className="mt-12 inline-block bg-white text-black border border-white px-7 py-3 text-base md:text-lg hover:bg-transparent hover:text-white transition-colors"
          >
            Leggi il nostro manifesto
          </Link>
        </section>

        <div className="section-divider" />

        {/* Programmi */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <h2 className="font-mono text-xs tracking-widest text-white/50 uppercase mb-10">
            I nostri programmi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card Programma */}
            <div className="border border-white/30 p-8 flex flex-col gap-6 hover:border-white/60 transition-colors">
              <span className="font-mono text-xs text-white/40 tracking-widest">01</span>
              <div>
                <h3 className="font-bryndan text-4xl text-white mb-3">Programma</h3>
                <p className="font-mono text-sm text-white/70 leading-relaxed">
                  La gara per giovani imprenditori italiani. Mentor, workshop ed evento finale.
                </p>
              </div>
              <Link
                href="/competizione/vol1"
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
                <p className="font-mono text-sm text-white/70 leading-relaxed">
                  Webinar serali su imprenditoria e startup, aperti a tutti.
                </p>
              </div>
              <Link
                href="/after-hours"
                className="font-mono text-sm text-white/60 hover:text-white transition-colors mt-auto"
              >
                → Scopri
              </Link>
            </div>
          </div>
        </section>
        <div className="section-divider" />

        {/* Loghi stampa */}
        <section className="py-16 md:py-20">
          <p className="font-mono text-xs tracking-widest text-white/40 uppercase text-center mb-10">
            Come apparso su
          </p>
          <PressMarquee />
        </section>
      </main>
      <Footer />
    </>
  );
}
