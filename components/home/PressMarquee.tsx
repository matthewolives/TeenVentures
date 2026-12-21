// Loghi della stampa in bianco che scorrono in orizzontale; si illuminano al passaggio del cursore.
// Per aggiungere una testata: logo bianco su sfondo trasparente in public/stampa/ e una riga qui sotto.
// "height" bilancia le dimensioni a vista (i loghi hanno proporzioni molto diverse).

const LOGOS = [
  { name: "Forbes", src: "/stampa/forbes.png", height: "h-8 md:h-10" },
  { name: "Il Sole 24 Ore", src: "/stampa/sole24ore.png", height: "h-8 md:h-10" },
  { name: "StartupItalia", src: "/stampa/startupitalia.png", height: "h-6 md:h-8" },
  { name: "Radio 24", src: "/stampa/radio24.png", height: "h-6 md:h-8" },
];

// Il gruppo è ripetuto in modo da coprire anche gli schermi più larghi senza buchi.
const GROUP = [...LOGOS, ...LOGOS];

export default function PressMarquee() {
  return (
    <div className="press-marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="press-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center list-none" aria-hidden={copy === 1}>
            {GROUP.map((logo, i) => (
              <li key={i} className="px-8 md:px-14">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={copy === 0 && i < LOGOS.length ? logo.name : ""}
                  className={`press-logo w-auto max-w-none object-contain ${logo.height}`}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
