import { formatEventDates, getCalendarDay, getCurrentEvents, type CalendarEvent } from "@/lib/events/calendar";

const weatherArchive = new Map([
  ["kktc-hava-durumu-14-aralik-2026", "2026-12-14"],
  ["karpaz-kuvvetli-yagis-13-aralik-2026", "2026-12-13"],
  ["3-aralik-2026-kktc-hava-durumu", "2026-12-03"],
  ["girne-saganak-yagis-yol-uyarisi-2-aralik-2026", "2026-12-02"],
]);

export function scheduleNotice(slug: string, events: CalendarEvent[], day = getCalendarDay()) {
  const weather = weatherArchive.get(slug);
  if (weather && weather < day) {
    return {
      note: `Arşiv · Bu haber ${formatEventDates(weather)} tarihindeki hava koşullarıyla ilgili.`,
      href: "/guncel/hava-durumu", label: "Şehrinin güncel tahminine bak",
    };
  }
  // A tasting in the calendar may cite a permanent food guide.
  if (slug === "hellim-rehberi") return null;
  const linked = events.filter(event => event.articleSlug === slug);
  const [current] = getCurrentEvents(linked, day);
  if (current) return {
    note: `${formatEventDates(current.startsOn, current.endsOn)} · ${current.venue}`,
    href: `/etkinlikler#${current.id}`, label: "Takvimde saat ve mekân ayrıntıları",
  };
  const last = linked.map(event => event.endsOn ?? event.startsOn).sort().at(-1);
  if (!last) return null;
  return {
    note: `Arşiv · Bu yazıyla bağlantılı son takvim kaydı ${formatEventDates(last)} tarihli.`,
    href: "/etkinlikler", label: "Yaklaşan etkinliklere bak",
  };
}

export function calendarLinks(html: string, events: CalendarEvent[], day = getCalendarDay()) {
  if (!html.includes("/etkinlikler#")) return html;
  const past = new Set(events.filter(event => (event.endsOn ?? event.startsOn) < day).map(event => event.id));
  return html.replace(/href="\/etkinlikler#([a-z0-9-]+)"/g, (match, id) =>
    past.has(id) ? 'href="/etkinlikler"' : match);
}
