import { formatEventDates, getCalendarDay, getCurrentEvents, type CalendarEvent } from "@/lib/events/calendar";

const weatherArchive = new Map([
  ["kktc-hava-durumu-14-aralik-2026", "2026-12-14"],
  ["karpaz-kuvvetli-yagis-13-aralik-2026", "2026-12-13"],
  ["3-aralik-2026-kktc-hava-durumu", "2026-12-03"],
  ["girne-saganak-yagis-yol-uyarisi-2-aralik-2026", "2026-12-02"],
]);

// The calendar can list just one date in a longer programme.
// Never infer an end date from the publication date or the title.
const programmeEnds = new Map([
  ["muze-gazhane-sesli-karsilasmalar-atolyesi-22-eylul-2026", "2026-09-22"],
  ["lefkosada-european-researchers-night-2026-bilim-rotasi", "2026-09-25"],
  ["dusler-zamani-japonya-sergisi-27-eylul-2026", "2026-09-27"],
  ["lefkosa-jungle-book-aile-konseri", "2026-11-07"],
  ["john-cleese-lefkosa-gosteri-bulusma", "2026-11-14"],
  ["girne-turk-yildizlari-15-kasim-2026", "2026-11-15"],
  ["lefkosa-boyz-stuff-show-2026", "2026-11-15"],
  ["selanik-film-festivali-kibris-2026", "2026-11-15"],
  ["girne-siirden-tuvale-sergisi", "2026-11-16"],
  ["girne-besder-koro-gunleri-2026", "2026-11-16"],
  ["ask-icinde-mahpushane-dayanisma-gecesi", "2026-11-18"],
  ["maria-papageorgiou-rialto-konseri", "2026-11-20"],
  ["lefkosa-saray-sanat-turu", "2026-11-21"],
  ["limasol-kitap-fuari-thuram-erikson", "2026-11-22"],
  ["limasol-pretty-things-seramik-sergisi", "2026-11-22"],
  ["lefkosa-engelsiz-sanat-gecesi-2026", "2026-11-26"],
  ["kktc-cso-11-yil-konseri-lefkosa-2026", "2026-11-27"],
  ["lefkosa-kuss-quartet-konseri-2026", "2026-11-27"],
  ["the-cut-of-her-jib-kibris-turnesi", "2026-11-28"],
  ["boeing-boeing-yeni-erenkoy", "2026-11-28"],
  ["limasol-isik-ve-golge-masal-festivali-2026", "2026-11-29"],
  ["lefkede-fikret-demirag-siir-festivali-2026", "2026-11-29"],
  ["limasol-flash-festival-2026", "2026-11-29"],
  ["lefkosa-heritage-reimagined-ortak-miras-sergisi-2026", "2026-11-30"],
  ["lefkosa-androulidakis-gitar-resitali", "2026-12-06"],
  ["lefkosa-harmonia-cypria-yeni-yil-konseri-2026", "2026-12-25"],
  ["fikri-karayel-girne-rocks-lyra-19-aralik-2026", "2026-12-26"],
  ["lefkosa-iplik-pazari-yeni-yil-2026", "2026-12-27"],
  ["lefkosa-belediye-tiyatrosu-aralik-2026", "2027-01-25"],
]);

// An opening date or a first class cannot establish when the whole series ends.
const openingOnly = new Set([
  "lefkosa-crossover-ogrenci-sanat-fuari",
  "girne-cocuk-sanat-atolyeleri-2026",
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
  if (openingOnly.has(slug)) return null;
  const last = linked.map(event => event.endsOn ?? event.startsOn).sort().at(-1);
  const announced = programmeEnds.get(slug);
  const end = announced && (!last || announced > last) ? announced : last;
  if (!end || end >= day) return null;
  return {
    note: last === end
      ? `Arşiv · Bu yazıyla bağlantılı son takvim kaydı ${formatEventDates(last)} tarihli.`
      : `Arşiv · Program için duyurulan son gün ${formatEventDates(end)}.`,
    href: "/etkinlikler", label: "Yaklaşan etkinliklere bak",
  };
}

export function calendarLinks(html: string, events: CalendarEvent[], day = getCalendarDay()) {
  if (!html.includes("/etkinlikler#")) return html;
  const past = new Set(events.filter(event => (event.endsOn ?? event.startsOn) < day).map(event => event.id));
  return html.replace(/href="\/etkinlikler#([a-z0-9-]+)"/g, (match, id) =>
    past.has(id) ? 'href="/etkinlikler"' : match);
}
