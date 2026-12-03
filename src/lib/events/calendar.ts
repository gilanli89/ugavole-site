export type EventRegion = "north" | "south";

export type CalendarEvent = {
  id: string;
  region: EventRegion;
  title: string;
  category: string;
  location: string;
  venue: string;
  startsOn: string;
  endsOn?: string;
  startsAt?: string;
  endsAt?: string;
  scheduleNote?: string;
  description: string;
  articleSlug?: string;
  dictionaryGuide?: true;
  source: { name: string; url: string };
  verifiedOn: string;
};

const LOCAL_DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Famagusta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const TURKISH_DAY = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "UTC",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const EVENT_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const LOCAL_TIME = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isCalendarDay(value: unknown): value is string {
  if (typeof value !== "string" || !ISO_DAY.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

function isLocalTime(value: unknown): value is string {
  return typeof value === "string" && LOCAL_TIME.test(value);
}

function isEventSource(value: unknown): value is CalendarEvent["source"] {
  if (!isRecord(value) || !isText(value.name) || !isText(value.url)) return false;
  try {
    const url = new URL(value.url);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

function isCalendarEvent(value: unknown): value is CalendarEvent {
  if (!isRecord(value)) return false;
  const { id, region, title, category, location, venue, startsOn, endsOn,
    startsAt, endsAt, scheduleNote, description, articleSlug, dictionaryGuide, source, verifiedOn } = value;

  if (
    typeof id !== "string" || !EVENT_ID.test(id) ||
    (region !== "north" && region !== "south") ||
    ![title, category, location, venue, description].every(isText) ||
    !isCalendarDay(startsOn) || !isCalendarDay(verifiedOn) || !isEventSource(source)
  ) return false;

  if (endsOn !== undefined && (!isCalendarDay(endsOn) || endsOn < startsOn)) return false;
  if (startsAt !== undefined && !isLocalTime(startsAt)) return false;
  if (articleSlug !== undefined && (typeof articleSlug !== "string" || !EVENT_ID.test(articleSlug))) return false;
  if (endsAt !== undefined && (!isLocalTime(endsAt) || !isLocalTime(startsAt) || (
    (endsOn === undefined || endsOn === startsOn) && endsAt < startsAt
  ))) return false;
  if (dictionaryGuide !== undefined && dictionaryGuide !== true) return false;
  return scheduleNote === undefined || isText(scheduleNote);
}

export function validateEventCalendar(value: unknown): CalendarEvent[] {
  if (!isRecord(value) || !Array.isArray(value.events)) {
    throw new Error("The event calendar must contain an events array.");
  }

  const ids = new Set<string>();
  return value.events.map((event, index) => {
    if (!isCalendarEvent(event)) throw new Error(`Invalid calendar entry at events[${index}].`);
    if (ids.has(event.id)) throw new Error(`Duplicate calendar entry: ${event.id}.`);
    ids.add(event.id);
    return event;
  });
}

export function getCalendarDay(now = new Date()): string {
  return LOCAL_DAY.format(now);
}

export function getCurrentEvents(events: CalendarEvent[], day = getCalendarDay()): CalendarEvent[] {
  return events
    .filter((event) => (event.endsOn ?? event.startsOn) >= day)
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn) ||
      (a.startsAt ?? "99:99").localeCompare(b.startsAt ?? "99:99") ||
      a.title.localeCompare(b.title, "tr"));
}

// Use the local calendar day as a date label; UTC arithmetic keeps DST out of date offsets.
export function getCalendarWeekend(day = getCalendarDay()): { startsOn: string; endsOn: string } {
  const saturday = new Date(`${day}T00:00:00Z`);
  const weekday = saturday.getUTCDay();
  saturday.setUTCDate(saturday.getUTCDate() + (weekday === 0 ? -1 : 6 - weekday));
  const sunday = new Date(saturday);
  sunday.setUTCDate(sunday.getUTCDate() + 1);
  return { startsOn: saturday.toISOString().slice(0, 10), endsOn: sunday.toISOString().slice(0, 10) };
}

export function getWeekendEvents(events: CalendarEvent[], day = getCalendarDay()): CalendarEvent[] {
  const weekend = getCalendarWeekend(day);
  return getCurrentEvents(events, day).filter((event) =>
    event.startsOn <= weekend.endsOn && (event.endsOn ?? event.startsOn) >= weekend.startsOn
  );
}

export function formatEventDates(startsOn: string, endsOn?: string): string {
  const start = new Date(`${startsOn}T00:00:00Z`);
  return endsOn && endsOn !== startsOn
    ? TURKISH_DAY.formatRange(start, new Date(`${endsOn}T00:00:00Z`))
    : TURKISH_DAY.format(start);
}
