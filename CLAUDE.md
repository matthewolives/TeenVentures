# website — CLAUDE.md

Sito pubblico di TeenVentures. Contesto generale: @../CLAUDE.md. PRD: @../prd.md.

## Stack

Next.js 14 (App Router) + TypeScript + Tailwind CSS v4 (`@import "tailwindcss"` e `@utility` in `app/globals.css`)

Le cartelle `app/`, `components/`, `lib/` e `public/` sono nella root di `website/` (non c'è `src/`).

## Design system

- Sfondo: `#000000` | Testo: `#FFFFFF`
- Font titoli: **Bryndan Write** — file `public/fonts/BryndanWriteBook-nGPM.ttf`, caricato con `@font-face` in `app/globals.css`; classe `font-bryndan`
- Font corpo: classe `font-mono`, ma in `app/globals.css` è ridefinita e usa anch'essa Bryndan Write (fallback `Segoe Script`, cursive)
- Altri font: `font-pacifico` (Google Fonts, titoli After Hours), `font-teenventures` (alias di Bryndan Write), `font-poppins`
- Bottoni: `border border-white bg-transparent text-white hover:bg-white hover:text-black`
- Separatori: classe `section-divider` (definita in `app/globals.css`)

## Struttura pagine

| Route | File |
|---|---|
| `/` | `app/page.tsx` |
| `/competizione/vol1` | `app/competizione/vol1/page.tsx` |
| `/after-hours` | `app/after-hours/page.tsx` |
| `/manifesto` | `app/manifesto/page.tsx` |
| `/sponsor-partner` | `app/sponsor-partner/page.tsx` |
| `/media` | `app/media/page.tsx` |
| `/contatti` | `app/contatti/page.tsx` |

Altri file in `app/`: `layout.tsx`, `globals.css`, `robots.ts`, `sitemap.ts`.

## Componenti condivisi

- `components/Navbar.tsx` — sticky top, logo a sinistra, menu + dropdown Competizione a destra
- `components/Footer.tsx` — logo small a sinistra, copyright a destra

## Note

- After Hours: sfondo bianco (design diverso dal resto del sito), calendario Luma embeddato via iframe (`https://luma.com/embed/calendar/cal-9Cf7KMxCZQzNAHk/events`); gli eventi si aggiornano da soli dal calendario Luma
- `components/AfterHoursScroller.tsx` e `lib/luma.ts` non sono più usati (sostituiti dall'embed Luma)
- Media: array `ARTICLES` in `app/media/page.tsx`; ordine voluto: Forbes primo, StartupItalia secondo
- Homepage, bacheca nella prima schermata (`components/home/`): gli originali stanno in `public/Bacheca/` (esclusa da git, file troppo pesanti). Per aggiungere materiale: metti il file lì e lancia `node scripts/prepara-bacheca.mjs` (serve ffmpeg), che genera `public/board/` e `lib/bacheca.json`; poi committa quei due
- Homepage: sezione "Come apparso su" = nastro di loghi bianchi (`components/home/PressMarquee.tsx`, loghi bianchi su trasparente in `public/stampa/`)
- Nel sito la parola "Competizione" è stata sostituita da "Programma" (gli URL restano `/competizione/...`). Navbar dropdown Programma è espandibile: aggiungere voci in `NAV_EDITIONS` array in `Navbar.tsx`
- Logo: `public/Logo.png` (copiato da root del repo)
- Deploy: push su `main` → Vercel (piano Hobby) tramite `.github/workflows/deploy.yml` che chiama il Deploy Hook (secret `VERCEL_DEPLOY_HOOK`). Non modificare quel workflow
- Tutto il sito è in italiano
