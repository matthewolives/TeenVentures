# website — CLAUDE.md

Sito pubblico di TeenVentures. Contesto generale: @../CLAUDE.md. PRD: @../prd.md.

## Stack

Next.js 16 (App Router, React 19, Turbopack) + TypeScript + Tailwind CSS v4 (`@import "tailwindcss"` e `@utility` in `app/globals.css`)

Le cartelle `app/`, `components/`, `lib/` e `public/` sono nella root di `website/` (non c'è `src/`).

## Design system

- Sfondo: `#000000` | Testo: `#FFFFFF`
- Font titoli: **Bryndan Write** — file `public/fonts/BryndanWriteBook-nGPM.ttf`, caricato con `@font-face` in `app/globals.css`; classe `font-bryndan`
- Font corpo: classe `font-mono`, ma in `app/globals.css` è ridefinita e usa anch'essa Bryndan Write (fallback `Segoe Script`, cursive)
- Altri font: `font-teenventures` (alias di Bryndan Write), `font-poppins`
- Bottoni: `border border-white bg-transparent text-white hover:bg-white hover:text-black`
- Separatori: classe `section-divider` (definita in `app/globals.css`)

## Lingue (IT / EN)

- Italiano agli URL di sempre (`/manifesto`), inglese sotto `/en` (`/en/manifesto`). Selettore IT / EN nella Navbar
- Tutte le pagine stanno in `app/[lang]/`; `proxy.ts` riscrive gli URL senza prefisso su `/it/...` (e `/it/...` reindirizza alla versione senza prefisso)
- **Tutti i testi** stanno in `lib/i18n/it.ts` e `lib/i18n/en.ts` (stessa struttura: TypeScript segnala chiavi mancanti). Per cambiare un testo si modifica lì, in entrambe le lingue
- Nei testi lunghi: `**grassetto**`, `==bianco pieno==`, `[link](https://...)`, `\n` per andare a capo (renderizzati da `lib/i18n/rich.tsx`)
- Link interni: sempre con `localePath(lang, "/percorso")`; metadati pagina con `pageMetadata(...)` (canonical + hreflang)
- Restano solo in italiano: titoli degli articoli in Media (sono articoli italiani), nomi propri

## Struttura pagine

| Route (IT) | File |
|---|---|
| `/` | `app/[lang]/page.tsx` |
| `/competizione/vol1` | `app/[lang]/competizione/vol1/page.tsx` |
| `/after-hours` | `app/[lang]/after-hours/page.tsx` |
| `/manifesto` | `app/[lang]/manifesto/page.tsx` |
| `/portfolio` | `app/[lang]/portfolio/page.tsx` |
| `/sponsor-partner` | `app/[lang]/sponsor-partner/page.tsx` |
| `/media` | `app/[lang]/media/page.tsx` |
| `/donazioni` | `app/[lang]/donazioni/page.tsx` |
| `/contatti` | `app/[lang]/contatti/page.tsx` |

`app/[lang]/layout.tsx` è il layout principale (contiene Navbar e Footer). In `app/`: `globals.css`, `robots.ts`, `sitemap.ts` (entrambe le lingue), `icon.png`.

## Componenti condivisi

- `components/Navbar.tsx` — sticky top, logo a sinistra, menu + dropdown Builders Program + selettore lingua a destra
- `components/Footer.tsx` — logo small a sinistra, copyright a destra

## Note

- After Hours: stesso stile scuro e stesso font del resto del sito (niente più Pacifico). Calendario Luma embeddato in tema scuro (`LUMA_EMBED_URL` in `lib/luma.ts`). Ogni 30 minuti il sito legge il feed calendario pubblico di Luma (`api2.luma.com/ics/get`; l'API `calendar/get-items` risponde 429) per sapere se ci sono eventi futuri: se non ce ne sono mostra "Gli After Hours torneranno presto" al posto del calendario; se Luma non risponde mostra comunque il calendario
- Portfolio: talenti e progetti stanno in `lib/portfolio.ts` (con descrizioni IT/EN direttamente lì, eccezione alla regola dei dizionari); foto in `public/portfolio/talenti/` (quadrate) e `public/portfolio/progetti/` (circa 1200×630). Edizioni del filtro nell'array `EDITIONS`. Vista in `components/portfolio/PortfolioView.tsx`
- Donazioni: il link per donare va in `DONATION_URL` in `app/[lang]/donazioni/page.tsx`; finché è vuoto il bottone resta spento con "sarà attivo a breve". Ordine menu in `NAV_LINKS` (Navbar)
- Media: array `ARTICLES` in `app/[lang]/media/page.tsx`; ordine voluto: Forbes primo, StartupItalia secondo
- Homepage, bacheca nella prima schermata (`components/home/`): gli originali stanno in `public/Bacheca/` (esclusa da git, file troppo pesanti). Per aggiungere materiale: metti il file lì e lancia `node scripts/prepara-bacheca.mjs` (serve ffmpeg), che genera `public/board/` e `lib/bacheca.json`; poi committa quei due
- Homepage: sezione "Come apparso su" = nastro di loghi bianchi (`components/home/PressMarquee.tsx`, loghi bianchi su trasparente in `public/stampa/`)
- Nel sito la parola "Competizione" è stata sostituita da "Builders Program" come nome in Navbar e Home, in entrambe le lingue (gli URL restano `/competizione/...`; nelle frasi "programma" resta nome comune). Navbar dropdown Builders Program è espandibile: aggiungere voci in `NAV_EDITIONS` array in `Navbar.tsx`
- Logo: `public/Logo.png` (copiato da root del repo)
- Deploy: push su `main` → Vercel (piano Hobby) tramite `.github/workflows/deploy.yml` che chiama il Deploy Hook (secret `VERCEL_DEPLOY_HOOK`). Non modificare quel workflow
- Il sito è in italiano (lingua principale) e in inglese: vedi sezione Lingue
- Dev server: se una modifica a `app/globals.css` non si vede, è la cache di Turbopack: ferma il server, cancella `.next` e riavvia
