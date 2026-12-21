// Calendario Luma degli After Hours.
// La pagina mostra il calendario embeddato; se non ci sono eventi futuri mostra invece "Gli After Hours torneranno presto".

const CALENDAR_ID = "cal-9Cf7KMxCZQzNAHk";

/** Calendario embeddato, in tema scuro per stare sul nero del sito. */
export const LUMA_EMBED_URL = `https://luma.com/embed/calendar/${CALENDAR_ID}/events?lt=dark`;

/** Feed calendario pubblico di Luma (lo stesso che si usa per iscriversi da Google Calendar). */
const LUMA_ICS_URL = `https://api2.luma.com/ics/get?entity=calendar&id=${CALENDAR_ID}`;

/** Ogni quanto (secondi) il sito ricontrolla se ci sono eventi in calendario. */
export const LUMA_REVALIDATE = 1800;

/**
 * "upcoming": ci sono eventi futuri o in corso → mostra il calendario
 * "empty":    nessun evento futuro → mostra il messaggio "torneranno presto"
 * "unknown":  Luma non ha risposto → mostra il calendario (meglio che dire per errore che non ci sono eventi)
 */
export type CalendarStatus = "upcoming" | "empty" | "unknown";

/** Converte una data iCalendar (20261126T183000Z oppure 20261126) in millisecondi. */
function parseIcsDate(value: string): number {
  const m = value.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2}))?/);
  if (!m) return NaN;
  const [, y, mo, d, h = "23", mi = "59", s = "59"] = m;
  return Date.UTC(+y, +mo - 1, +d, +h, +mi, +s);
}

/** Fine di ogni evento del feed (o inizio, se manca la fine). */
export function eventEnds(ics: string): number[] {
  return ics
    .split("BEGIN:VEVENT")
    .slice(1)
    .map((block) => {
      const end = block.match(/^DTEND[^:\n]*:(\S+)/m) ?? block.match(/^DTSTART[^:\n]*:(\S+)/m);
      return end ? parseIcsDate(end[1]) : NaN;
    })
    .filter(Number.isFinite);
}

export async function getCalendarStatus(): Promise<CalendarStatus> {
  try {
    const response = await fetch(LUMA_ICS_URL, {
      next: { revalidate: LUMA_REVALIDATE },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return "unknown";
    const ics = await response.text();
    if (!ics.startsWith("BEGIN:VCALENDAR")) return "unknown";
    const now = Date.now();
    return eventEnds(ics).some((end) => end > now) ? "upcoming" : "empty";
  } catch {
    return "unknown";
  }
}
