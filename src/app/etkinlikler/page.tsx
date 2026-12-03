import { CalendarDays, Clock, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";
import {
  formatEventDates,
  getCalendarDay,
  getCalendarWeekend,
  getCurrentEvents,
  getWeekendEvents,
  validateEventCalendar,
  type CalendarEvent,
  type EventRegion,
} from "@/lib/events/calendar";
import calendar from "@/lib/events/events.json";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";

const path = "/etkinlikler";
const calendarUrl = `https://ugavole.com${path}`;
const title = "Kıbrıs Etkinlik Takvimi";
const description = "Bu hafta sonu Kıbrıs’ta ne var? Kuzey ve Güney Kıbrıs’ta konser, festival, tiyatro ve çocuk etkinliklerini tarih, saat, mekân ve kaynaklarıyla keşfet.";

export const metadata = buildMetadata({ title: `${title} | Bu Hafta Sonu ve Yaklaşanlar`, description, path });
export const revalidate = 300;

const calendarEvents = validateEventCalendar(calendar);

const regions = [
  { key: "north", id: "kuzey-kibris", label: "Kuzey Kıbrıs", cities: "Lefkoşa, Girne, Gazimağusa, İskele, Güzelyurt ve çevresi" },
  { key: "south", id: "guney-kibris", label: "Güney Kıbrıs", cities: "Lefkoşa, Limasol, Larnaka, Baf ve çevresi" },
] satisfies { key: EventRegion; id: string; label: string; cities: string }[];

function EventCard({ event, today }: { event: CalendarEvent; today: string }) {
  const status = event.startsOn < today ? "Sürüyor" : event.startsOn === today ? "Bugün" : null;
  const showsRange = event.endsOn && event.endsOn !== event.startsOn;
  const dates = formatEventDates(event.startsOn, event.endsOn);
  const hours = event.endsAt ? `${event.startsAt}–${event.endsAt}` : event.startsAt;

  return (
    <article id={event.id} className="scroll-mt-24 rounded-[20px] border border-ugavole-border bg-ugavole-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-ugavole-text">
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="h-4 w-4 shrink-0 text-ugavole-yellow-dark dark:text-ugavole-yellow" aria-hidden="true" />
          {showsRange ? <span>{dates}</span> : <time dateTime={event.startsOn}>{dates}</time>}
        </span>
        {status && (
          <span className="rounded-full bg-ugavole-yellow/20 px-2.5 py-0.5 text-xs font-bold text-ugavole-text">
            {status}
          </span>
        )}
      </div>

      <p className="mt-4 text-xs font-bold text-ugavole-muted">{event.category}</p>
      <h3 className="mt-1 font-editorial text-2xl font-bold leading-tight tracking-tight text-ugavole-text sm:text-[1.7rem]">
        {event.title}
      </h3>
      <p className="mt-3 flex items-start gap-2 text-sm leading-5 text-ugavole-body">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ugavole-muted" aria-hidden="true" />
        <span>{event.venue} <span className="text-ugavole-muted">· {event.location}</span></span>
      </p>
      {(hours || event.scheduleNote) && (
        <p className="mt-2 flex items-start gap-2 text-sm leading-5 text-ugavole-body">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ugavole-muted" aria-hidden="true" />
          <span>
            {hours && <strong className="font-semibold text-ugavole-text">{hours}</strong>}
            {hours && event.scheduleNote && " · "}
            {event.scheduleNote}
          </span>
        </p>
      )}
      <p className="mt-4 text-sm leading-6 text-ugavole-body">{event.description}</p>
      {event.dictionaryGuide && (
        <Link href="/sozluk" className="mt-3 inline-flex rounded text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-[3px] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
          Kıbrıslıca Sözlüğü’ne göz at
        </Link>
      )}
      {event.articleSlug && (
        <Link
          href={`/haber/${event.articleSlug}`}
          className="mt-3 inline-flex rounded text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-[3px] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
        >
          Ugavole rehberini oku
        </Link>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-ugavole-border pt-2">
        <a
          href={event.source.url}
          aria-label={`${event.title} için ${event.source.name} duyurusu`}
          className="inline-flex items-center gap-1.5 rounded py-2 text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-[3px] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
        >
          {event.source.name}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <span className="text-xs text-ugavole-muted">
          Son kontrol <time dateTime={event.verifiedOn}>{formatEventDates(event.verifiedOn)}</time>
        </span>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const today = getCalendarDay();
  const events = getCurrentEvents(calendarEvents, today);
  const byRegion = regions.map((region) => ({
    ...region,
    events: events.filter((event) => event.region === region.key),
  }));
  const weekend = getCalendarWeekend(today);
  const weekendEvents = getWeekendEvents(calendarEvents, today);
  const weekendGuide = weekendEvents.find(({ articleSlug }) =>
    articleSlug?.startsWith("kibris-hafta-sonu-etkinlikleri-")
  )?.articleSlug;
  const lastVerifiedOn = events.reduce<string | null>((latest, event) =>
    latest === null || event.verifiedOn > latest ? event.verifiedOn : latest, null);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: calendarUrl,
    inLanguage: "tr",
  };
  const breadcrumbs = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Etkinlikler", url: calendarUrl },
  ]);

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-6 pt-8 sm:px-6 sm:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />

      <header className="rounded-[28px] border border-ugavole-border border-t-[3px] border-t-ugavole-yellow bg-ugavole-surface px-5 py-7 sm:px-10 sm:py-10">
        <h1 className="font-editorial text-[2.65rem] font-bold leading-[0.98] tracking-[-0.035em] text-ugavole-text sm:text-[4.25rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ugavole-body">
          Bu hafta sonu Kıbrıs’ta ne var? Adanın kuzeyinde ve güneyinde konserleri, festivalleri, tiyatro gösterilerini ve çocuk etkinliklerini burada bul. Tarih, mekân ve organizatör bağlantısı her etkinliğin kartında. Saatler Kıbrıs yerel saatiyle.
        </p>
        {lastVerifiedOn && (
          <p className="mt-3 text-sm text-ugavole-muted">
            En son kaynak kontrolü: <time dateTime={lastVerifiedOn}>{formatEventDates(lastVerifiedOn)}</time>
          </p>
        )}
        <nav aria-label="Takvim bölümleri" className="mt-5 flex flex-wrap gap-2">
          <a href="#hafta-sonu" className="rounded-full border border-ugavole-yellow-dark bg-ugavole-yellow/20 px-4 py-2.5 text-sm font-bold text-ugavole-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
            Bu hafta sonu
          </a>
          {regions.map((region) => (
            <a
              key={region.id}
              href={`#${region.id}`}
              className="rounded-full border border-ugavole-border bg-ugavole-bg px-4 py-2.5 text-sm font-bold text-ugavole-text transition-colors hover:border-ugavole-yellow-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
            >
              {region.label}
            </a>
          ))}
        </nav>
        <p className="mt-5 text-sm leading-6 text-ugavole-body">
          Gideceğin mekânı henüz seçmediysen{" "}
          <Link href="/haber/kuzey-kibris-gece-hayati" className="rounded font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
            Kuzey Kıbrıs gece hayatı rehberine
          </Link>{" "}
          bak: şehir şehir canlı müzik, barlar ve gece ulaşımı.
        </p>
      </header>

      <section id="hafta-sonu" aria-labelledby="hafta-sonu-baslik" className="mt-8 scroll-mt-24 rounded-[20px] border border-ugavole-border bg-ugavole-surface p-5 sm:p-6">
        <h2 id="hafta-sonu-baslik" className="font-editorial text-3xl font-bold tracking-tight text-ugavole-text">Bu hafta sonu Kıbrıs’ta ne var?</h2>
        <p className="mt-2 text-sm leading-6 text-ugavole-muted">{formatEventDates(weekend.startsOn, weekend.endsOn)} · Cumartesi ve pazar programından bir seçki</p>
        {weekendEvents.length ? (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {regions.flatMap((region) => weekendEvents.filter((event) => event.region === region.key).slice(0, 3)).map((event) => (
              <li key={event.id} className="rounded-xl bg-ugavole-bg px-3 py-2.5">
                <a href={`#${event.id}`} className="rounded text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
                  {event.title}
                </a>
                <p className="mt-1 text-xs leading-5 text-ugavole-muted">{event.location} · {formatEventDates(event.startsOn, event.endsOn)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-ugavole-body">Bu hafta sonu için henüz doğrulanmış kayıt yok. Diğer tarihler için aşağıdaki bölge listelerine bakabilirsin.</p>
        )}
        {weekendGuide && (
          <Link href={`/haber/${weekendGuide}`} className="mt-4 inline-block rounded text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
            Hafta sonu etkinlik rehberini oku
          </Link>
        )}
      </section>

      <div className="mt-9 grid items-start gap-x-8 gap-y-10 md:grid-cols-2">
        {byRegion.map((region) => (
          <section key={region.id} id={region.id} aria-labelledby={`${region.id}-baslik`} className="min-w-0 scroll-mt-24">
            <h2 id={`${region.id}-baslik`} className="mb-4 border-b border-ugavole-border pb-3 font-editorial text-3xl font-bold tracking-tight text-ugavole-text sm:text-4xl">
              {region.label} etkinlikleri
            </h2>
            <p className="-mt-1 mb-4 text-sm leading-6 text-ugavole-muted">{region.cities}</p>
            {region.events.length ? (
              <ul className="space-y-3">
                {region.events.map((event) => (
                  <li key={event.id}><EventCard event={event} today={today} /></li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl border border-ugavole-border bg-ugavole-surface p-5 text-sm leading-6 text-ugavole-body">
                Bu bölge için doğrulanmış yaklaşan etkinlik bulunmuyor.
              </p>
            )}
          </section>
        ))}
      </div>

      <section aria-labelledby="takvim-notlari" className="mt-9 rounded-[20px] border border-ugavole-border bg-ugavole-surface p-5 sm:p-6">
        <h2 id="takvim-notlari" className="font-editorial text-2xl font-bold tracking-tight text-ugavole-text">Gitmeden önce neyi kontrol etmeli?</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-ugavole-body">
          Kapı açılışıyla sahne saati farklı olabilir. Bilet, rezervasyon, yaş sınırı veya erişim bilgisi için karttaki organizatör duyurusuna bak. Program değişebilir; karttaki son kontrol tarihi, kaynağa ne zaman baktığımızı gösterir.
        </p>
        <p className="mt-3 text-sm leading-6 text-ugavole-body">
          Etkinliklerin arka planı için <Link href="/kategori/kultur" className="font-bold text-ugavole-text underline underline-offset-4">Kıbrıs kültür ve sanat haberlerine</Link>, şehirde başka ne yapabileceğin için <Link href="/kategori/yasam" className="font-bold text-ugavole-text underline underline-offset-4">Kıbrıs yaşam rehberlerine</Link> göz at.
        </p>
      </section>
    </div>
  );
}
