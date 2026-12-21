// Calendario Luma degli After Hours.
// La pagina mostra il calendario embeddato; se non ci sono eventi futuri mostra invece "Gli After Hours torneranno presto".

const CALENDAR_ID = "cal-9Cf7KMxCZQzNAHk";

/** Calendario embeddato, in tema scuro per stare sul nero del sito. */
export const LUMA_EMBED_URL = `https://luma.com/embed/calendar/${CALENDAR_ID}/events?lt=dark`;

/** Ogni quanto (secondi) il sito ricontrolla se ci sono eventi in calendario. */
export const LUMA_REVALIDATE = 1800;

/**
 * "upcoming": ci sono eventi futuri → mostra il calendario
 * "empty":    nessun evento futuro → mostra il messaggio "torneranno presto"
 * "unknown":  Luma non ha risposto → mostra il calendario (meglio che dire per errore che non ci sono eventi)
 */
export type CalendarStatus = "upcoming" | "empty" | "unknown";

type Entry = { event?: { start_at?: string; end_at?: string } };

// Endpoint pubblico usato dal calendario di Luma (nessuna chiave API). Non è la loro API ufficiale:
// qualunque errore o risposta inattesa vale "unknown".
export async function getCalendarStatus(): Promise<CalendarStatus> {
  try {
    const url = new URL("https://api.lu.ma/calendar/get-items");
    url.search = new URLSearchParams({
      calendar_api_id: CALENDAR_ID,
      period: "future",
      pagination_limit: "20",
    }).toString();
    const response = await fetch(url, {
      next: { revalidate: LUMA_REVALIDATE },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return "unknown";
    const data: { entries?: Entry[] } = await response.json();
    if (!Array.isArray(data.entries)) return "unknown";
    const now = Date.now();
    const upcoming = data.entries.some(({ event }) => {
      const end = Date.parse(event?.end_at ?? event?.start_at ?? "");
      return Number.isFinite(end) && end > now;
    });
    return upcoming ? "upcoming" : "empty";
  } catch {
    return "unknown";
  }
}
