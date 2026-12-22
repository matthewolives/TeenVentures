// Portfolio: talenti e progetti usciti da TeenVentures.
// Per aggiungere qualcuno: metti la foto in public/portfolio/talenti/ (quadrata) o public/portfolio/progetti/
// (orizzontale, circa 1200×630) e aggiungi una voce qui sotto, con la descrizione in italiano e in inglese.

import type { Locale } from "@/lib/i18n/config";

type Text = Record<Locale, string>;

// Edizioni nel menu del Portfolio. Per aggiungerne una, aggiungi una riga qui (e usa lo stesso id nei talenti).
export const EDITIONS = [{ id: "vol1", label: "Vol.1" }] as const;
export type EditionId = (typeof EDITIONS)[number]["id"];

export type Talent = {
  name: string;
  linkedin: string;
  photo: string;
  edition: EditionId;
  description: Text;
};

export type Project = {
  name: string;
  url: string;
  image: string;
  founders: Text;
  description: Text;
};

export const TALENTS: Talent[] = [
  {
    name: "Francesco Di Stefano",
    linkedin: "https://www.linkedin.com/in/francesco-di-stefano-/",
    photo: "/portfolio/talenti/francesco-di-stefano.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2006, da Caserta. Studia alla Federico II di Napoli, dove fa parte della Junior Enterprise. Founder's Associate in Mangofit e Finanz. Ha vinto TeenVentures Vol.1 con Restry e oggi è co-founder di Zero House, la prima media house 100% Gen Z.",
      en: "Born in 2006, from Caserta. He studies at the University of Naples Federico II, where he's part of the Junior Enterprise. Founder's Associate at Mangofit and Finanz. He won TeenVentures Vol.1 with Restry and is now co-founder of Zero House, the first 100% Gen Z media house.",
    },
  },
  {
    name: "Giuseppe Di Sorbo",
    linkedin: "https://www.linkedin.com/in/giuseppe-di-sorbo-0b4a29275/",
    photo: "/portfolio/talenti/giuseppe-di-sorbo.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2006, da Caserta. Studia alla Federico II di Napoli, dove fa parte della Junior Enterprise. Social media manager per Linton Johnson e Pepe in Grani, inviato per diverse testate a eventi in tutta Italia, Festival di Sanremo compreso. Ha vinto TeenVentures Vol.1 con Restry e oggi è co-founder di Zero House.",
      en: "Born in 2006, from Caserta. He studies at the University of Naples Federico II, where he's part of the Junior Enterprise. Social media manager for Linton Johnson and Pepe in Grani, and a correspondent for several outlets at events across Italy, including the Sanremo Festival. He won TeenVentures Vol.1 with Restry and is now co-founder of Zero House.",
    },
  },
  {
    name: "Flavio Bernoni",
    linkedin: "https://www.linkedin.com/in/flavio-bernoni/",
    photo: "/portfolio/talenti/flavio-bernoni.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2005, romano. Studia Finanza in Bocconi. Internship in Moonstone Capital e Bloomberg, Founder's Associate in Ratel. Ha vinto TeenVentures Vol.1 con Restry e oggi è founder di HeyHandy, UGC & marketing per i brand.",
      en: "Born in 2005, from Rome. He studies Finance at Bocconi. Internships at Moonstone Capital and Bloomberg, Founder's Associate at Ratel. He won TeenVentures Vol.1 with Restry and is now founder of HeyHandy, UGC & marketing for brands.",
    },
  },
];

export const PROJECTS: Project[] = [
  {
    name: "HeyHandy",
    url: "https://www.heyhandy.it/",
    image: "/portfolio/progetti/heyhandy.jpg",
    founders: {
      it: "Fondato da Flavio Bernoni (TVol.1)",
      en: "Founded by Flavio Bernoni (TVol.1)",
    },
    description: {
      it: "UGC & marketing per startup tech. Trova i creator che parlano già la lingua del tuo pubblico, trasforma il prodotto in contenuti che la gente guarda davvero e spinge quelli che funzionano.",
      en: "UGC & marketing for tech startups. It finds creators who already speak your audience's language, turns the product into content people actually watch and scales what works.",
    },
  },
  {
    name: "ZeroHouse",
    url: "https://zerohousehq.it/",
    image: "/portfolio/progetti/zerohouse.jpg",
    founders: {
      it: "Fondato da Giuseppe Di Sorbo (TVol.1) e Francesco Di Stefano (TVol.1)",
      en: "Founded by Giuseppe Di Sorbo (TVol.1) and Francesco Di Stefano (TVol.1)",
    },
    description: {
      it: "Non un'agenzia: la prima media house 100% Gen Z. Racconta cultura, digitale e marketing sui suoi canali, cura la comunicazione di brand e creator e riunisce i migliori comunicatori under 25.",
      en: "Not an agency: the first 100% Gen Z media house. It covers culture, digital and marketing on its own channels, runs communication for brands and creators, and brings together the best communicators under 25.",
    },
  },
];
