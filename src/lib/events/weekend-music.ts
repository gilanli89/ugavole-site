import { getCalendarDay, getCalendarWeekend, getWeekendEvents, type CalendarEvent } from "./calendar";

const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Famagusta", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
const music = /^(konser|koro konseri|aile konseri|canlı müzik|elektronik müzik|müzik|müzik ve dans|müzik festivali|dj performansı|caz|opera)$/;

export function weekendMusic(events: CalendarEvent[], now = new Date()) {
  const today = getCalendarDay(now);
  const clock = localTime.format(now);
  // Advance the calendar date, not the local clock, across changes to daylight saving.
  const next = new Date(getCalendarWeekend(today).startsOn + "T00:00:00Z");
  next.setUTCDate(next.getUTCDate() + 7);

  for (const day of [today, next.toISOString().slice(0, 10)]) {
    const saturday = getCalendarWeekend(day).startsOn;
    const shown = new Set<string>();
    const picks = getWeekendEvents(events, day).filter((event) => {
      if (!event.startsAt || event.startsOn < saturday || event.startsOn < today) return false;
      if (event.startsOn === today && event.startsAt <= clock) return false;
      if (!music.test(event.category.toLocaleLowerCase("tr-TR"))) return false;
      // Show one upcoming performance per day and region, in timetable order.
      const key = event.startsOn + event.region;
      if (shown.has(key)) return false;
      shown.add(key);
      return true;
    });
    if (picks.length) return picks;
  }
  return [];
}
