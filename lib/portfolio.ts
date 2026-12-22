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

// Ordine = ordine in pagina.
export const TALENTS: Talent[] = [
  {
    name: "Anthony Marchi",
    linkedin: "https://www.linkedin.com/in/anthony-marchi-thowny/",
    photo: "/portfolio/talenti/anthony-marchi.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2009, da Bergamo. Ha creato The Walz, un incubatore per under 19 da tutta Europa: il primo batch l'ha organizzato a casa sua, ad Albino, il secondo a Barcellona con il supporto di Pack.",
      en: "Born in 2009, from Bergamo. He created The Walz, an incubator for under-19s from all over Europe: he ran the first batch at his own home in Albino and the second in Barcelona, sponsored by Pack.",
    },
  },
  {
    name: "Giulia Xia",
    linkedin: "https://www.linkedin.com/in/giulia-jiale-xia/",
    photo: "/portfolio/talenti/giulia-xia.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2007, torinese, oggi a Milano: si occupa di Content & Marketing in Cato, una delle startup che crescono di più in Italia. Canta, fa la food blogger e ha un talento naturale per i contenuti. Terza classificata a TeenVentures Vol.1 con TableMatch.",
      en: "Born in 2007, from Turin, now in Milan, where she works in Content & Marketing at Cato, one of Italy's fastest-growing startups. She sings, runs a food blog and has a natural talent for content. Third place at TeenVentures Vol.1 with TableMatch.",
    },
  },
  {
    name: "Elisabetta Chiadò",
    linkedin: "https://www.linkedin.com/in/elisabetta-chiad%C3%B2-a17393359/",
    photo: "/portfolio/talenti/elisabetta-chiado.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2007, torinese, oggi vive a Parigi, dove studia e coltiva la sua passione per la moda e per il marketing. Terza classificata a TeenVentures Vol.1 con TableMatch.",
      en: "Born in 2007, from Turin, she now lives in Paris, where she studies and pursues her passion for fashion and marketing. Third place at TeenVentures Vol.1 with TableMatch.",
    },
  },
  {
    name: "Francesco Di Stefano",
    linkedin: "https://www.linkedin.com/in/francesco-di-stefano-/",
    photo: "/portfolio/talenti/francesco-di-stefano.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2006, da Caserta. Studia alla Federico II di Napoli ed è nella Junior Enterprise dell'ateneo. Founder's Associate in Mangofit e Finanz. Ha vinto TeenVentures Vol.1 con Restry e oggi è co-founder di Zero House, la prima media house 100% Gen Z.",
      en: "Born in 2006, from Caserta. He studies at the University of Naples Federico II and is part of its Junior Enterprise. Founder's Associate at Mangofit and Finanz. He won TeenVentures Vol.1 with Restry and is now co-founder of Zero House, the first 100% Gen Z media house.",
    },
  },
  {
    name: "Giuseppe Di Sorbo",
    linkedin: "https://www.linkedin.com/in/giuseppe-di-sorbo-0b4a29275/",
    photo: "/portfolio/talenti/giuseppe-di-sorbo.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2006, da Caserta. Studia alla Federico II di Napoli ed è nella Junior Enterprise dell'ateneo. Social media manager per Linton Johnson e Pepe in Grani, inviato a eventi in tutta Italia, Festival di Sanremo compreso. Ha vinto TeenVentures Vol.1 con Restry e oggi è co-founder di Zero House.",
      en: "Born in 2006, from Caserta. He studies at the University of Naples Federico II and is part of its Junior Enterprise. Social media manager for Linton Johnson and Pepe in Grani, and a correspondent at events across Italy, Sanremo Festival included. He won TeenVentures Vol.1 with Restry and is now co-founder of Zero House.",
    },
  },
  {
    name: "Flavio Bernoni",
    linkedin: "https://www.linkedin.com/in/flavio-bernoni/",
    photo: "/portfolio/talenti/flavio-bernoni.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2006, romano. Studia Finanza in Bocconi. Internship in Moonstone Capital e Bloomberg, Founder's Associate in Ratel. Ha vinto TeenVentures Vol.1 con Restry e oggi è founder di HeyHandy, UGC & marketing per i brand.",
      en: "Born in 2006, from Rome. He studies Finance at Bocconi. Internships at Moonstone Capital and Bloomberg, Founder's Associate at Ratel. He won TeenVentures Vol.1 with Restry and is now founder of HeyHandy, UGC & marketing for brands.",
    },
  },
  {
    name: "Damiano Dalla Costa",
    linkedin: "https://www.linkedin.com/in/damiano-dalla-costa/",
    photo: "/portfolio/talenti/damiano-dalla-costa.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2007, da Marano Vicentino. Dopo TeenVentures Vol.1 è entrato nel team sales di Compri, una delle startup che crescono di più in Italia, e si è trasferito a Milano per lavorare mentre finisce le superiori.",
      en: "Born in 2007, from Marano Vicentino. After TeenVentures Vol.1 he joined the sales team at Compri, one of Italy's fastest-growing startups, and moved to Milan to work while finishing high school.",
    },
  },
  {
    name: "Filippo Labate",
    linkedin: "https://www.linkedin.com/in/filippolabate/",
    photo: "/portfolio/talenti/filippo-labate.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2009, romano. Studia alla LUISS e collabora come editor con il magazine Europa 2028. Terzo classificato a TeenVentures Vol.1 con Netify, il progetto che porta avanti ancora oggi.",
      en: "Born in 2009, from Rome. He studies at LUISS and works as an editor for the magazine Europa 2028. Third place at TeenVentures Vol.1 with Netify, the project he is still building today.",
    },
  },
  {
    name: "Leonardo Wong",
    linkedin: "https://www.linkedin.com/in/wongchinghoi/",
    photo: "/portfolio/talenti/leonardo-wong.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2008, romano. Studia in Bocconi e lavora come Founder's Associate in Pinnacle HQ, una startup fondata da ragazzi italiani con base negli Stati Uniti. Terzo classificato a TeenVentures Vol.1 con Netify.",
      en: "Born in 2008, from Rome. He studies at Bocconi and works as Founder's Associate at Pinnacle HQ, a US-based startup founded by young Italians. Third place at TeenVentures Vol.1 with Netify.",
    },
  },
  {
    name: "Noah Sala",
    linkedin: "https://www.linkedin.com/in/noahsala-orienta/",
    photo: "/portfolio/talenti/noah-sala.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2008, bolognese, studia all'Università di Bologna. È co-founder di Orienta, la piattaforma di orientamento per gli studenti delle superiori che ha già stretto collaborazioni con Lamborghini e Ducati.",
      en: "Born in 2008, from Bologna, he studies at the University of Bologna. He is co-founder of Orienta, the guidance platform for high school students that has already partnered with Lamborghini and Ducati.",
    },
  },
  {
    name: "Riccardo Sarti",
    linkedin: "https://www.linkedin.com/in/riccardo-sarti-96a6003bb/",
    photo: "/portfolio/talenti/riccardo-sarti.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2008, bolognese, studia all'Università di Bologna. Insieme a Noah Sala ha fondato Orienta, la piattaforma di orientamento per gli studenti delle superiori, con collaborazioni già avviate con Lamborghini e Ducati.",
      en: "Born in 2008, from Bologna, he studies at the University of Bologna. Together with Noah Sala he co-founded Orienta, the guidance platform for high school students, already partnering with Lamborghini and Ducati.",
    },
  },
  {
    name: "Riccardo Cesarotti",
    linkedin: "https://www.linkedin.com/in/riccardo-cesarotti-4930b52b6/",
    photo: "/portfolio/talenti/riccardo-cesarotti.jpg",
    edition: "vol1",
    description: {
      it: "Classe 2010, romano. Ha fondato Future Talents, un progetto che forma gli studenti delle superiori su ciò che conta per il loro futuro e che la scuola spesso ignora, come l'educazione finanziaria e digitale. Secondo classificato a TeenVentures Vol.1.",
      en: "Born in 2010, from Rome. He founded Future Talents, a project that teaches high school students what matters for their future and school often ignores, such as financial and digital literacy. Second place at TeenVentures Vol.1.",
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
