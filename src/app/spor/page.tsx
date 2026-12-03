import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/news/ArticleCard";
import { fetchSyndicatedNews } from "@/lib/api/news";
import { listPublishedArticles } from "@/lib/data/content";
import { canonicalCategorySlug } from "@/lib/categories";
import { getCalendarDay } from "@/lib/events/calendar";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";
import { CYPRIOT_PRESS_BRIEFS, WORLD_SPORTS_BRIEFS, filterSportsBriefs, type SportsBrief } from "@/lib/sports/briefs";
import { KTFF_ORIGIN } from "@/lib/sports/standings";
import { getKtffFixtures } from "@/lib/sports/fixtures.server";
import { FIXTURE_SNAPSHOT_CHECKED_AT } from "@/lib/sports/fixtures-snapshot";
import type { MatchGroup } from "@/lib/sports/fixtures";
import { getKtffTables } from "@/lib/sports/standings.server";
import { ArrowRight, CalendarDays, ExternalLink, Globe2, Newspaper, Trophy } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Kıbrıs Spor Haberleri ve Puan Durumu | AKSA Ligleri",
  description:
    "Kıbrıs spor haberleri, KTFF AKSA Süper Lig ve 1. Lig puan durumu, fikstür ve sonuçlar. Kıbrıs spor basınından ve dünya sporundan gelişmeler.",
  path: "/spor",
});
export const revalidate = 900;

const breadcrumb = breadcrumbSchema([
  { name: "Ana Sayfa", url: "https://ugavole.com" },
  { name: "Spor", url: "https://ugavole.com/spor" },
]);

const formatDay = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "Asia/Famagusta" });
const formatCheck = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Famagusta" });

type LeagueTable = Awaited<ReturnType<typeof getKtffTables>>[number];

function StandingsTable({ table }: { table: LeagueTable }) {
  const { league, rows, checkedAt, isSnapshot } = table;
  const source = `${KTFF_ORIGIN}${league.path}`;
  const date = new Date(checkedAt);
  return (
    <section id={league.id} aria-labelledby={`${league.id}-baslik`} className="min-w-0 scroll-mt-24 rounded-2xl border border-ugavole-border bg-ugavole-surface">
      <header className="px-4 pb-3 pt-4 sm:px-5">
        <h3 id={`${league.id}-baslik`} className="font-editorial text-2xl font-bold text-ugavole-text">{league.name}</h3>
        <p className="mt-1 text-xs leading-5 text-ugavole-muted">
          {isSnapshot ? "KTFF · Son doğrulanmış tablo (2026–27): " : "KTFF kaynağı kontrolü: "}
          <time dateTime={checkedAt}>{isSnapshot ? formatDay.format(date) : formatCheck.format(date)}</time>
          {!isSnapshot && " (Kıbrıs saati)"}
        </p>
      </header>
      <table className="w-full table-fixed border-collapse text-left text-xs tabular-nums sm:text-sm">
        <caption className="sr-only">{league.name} genel puan durumu</caption>
        <thead className="border-y border-ugavole-border bg-ugavole-bg text-ugavole-muted">
          <tr>
            <th scope="col" className="w-8 py-2 pl-3">#</th>
            <th scope="col" className="px-1.5 py-2">Takım</th>
            <th scope="col" className="w-7 py-2 text-center"><abbr title="Oynanan maç" className="no-underline">O</abbr></th>
            <th scope="col" className="hidden w-7 py-2 text-center sm:table-cell"><abbr title="Galibiyet" className="no-underline">G</abbr></th>
            <th scope="col" className="hidden w-7 py-2 text-center sm:table-cell"><abbr title="Beraberlik" className="no-underline">B</abbr></th>
            <th scope="col" className="hidden w-7 py-2 text-center sm:table-cell"><abbr title="Mağlubiyet" className="no-underline">M</abbr></th>
            <th scope="col" className="w-9 py-2 text-center"><abbr title="Averaj" className="no-underline">AV</abbr></th>
            <th scope="col" className="w-12 py-2 pr-3 text-right">Puan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ugavole-border text-ugavole-body">
          {rows.map((row) => (
            <tr key={row.team} className={row.rank === 1 ? "bg-ugavole-yellow/15" : undefined}>
              <td className="py-2 pl-3">{row.rank}</td>
              <th scope="row" className="break-words px-1.5 py-2 font-semibold leading-4 text-ugavole-text">{row.team}</th>
              <td className="text-center">{row.played}</td>
              <td className="hidden text-center sm:table-cell">{row.won}</td>
              <td className="hidden text-center sm:table-cell">{row.drawn}</td>
              <td className="hidden text-center sm:table-cell">{row.lost}</td>
              <td className="text-center">{row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}</td>
              <td className="pr-3 text-right font-black text-ugavole-text">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer className="flex flex-wrap gap-x-4 gap-y-2 border-t border-ugavole-border px-4 py-3 text-xs font-bold text-ugavole-text sm:px-5">
        <a href={`${source}/puan-durumu`} className="inline-flex items-center gap-1 underline decoration-ugavole-yellow-dark underline-offset-4" aria-label={`${league.name}: KTFF resmî puan durumu`}>
          Resmî puan durumu <ExternalLink size={12} aria-hidden="true" />
        </a>
        <a href="#fikstur" className="inline-flex items-center gap-1 underline decoration-ugavole-yellow-dark underline-offset-4">
          Maç programı ve sonuçlar
        </a>
      </footer>
    </section>
  );
}

type LeagueFixtures = Awaited<ReturnType<typeof getKtffFixtures>>[number];

function FixtureRows({ group }: { group: MatchGroup }) {
  return (
    <ul className="divide-y divide-ugavole-border border-y border-ugavole-border">
      {group.matches.map((match) => {
        const matchDate = match.day ? formatDay.format(new Date(`${match.day}T12:00:00Z`)) : null;
        const description = match.status === "postponed" ? "Ertelendi"
          : match.status === "date-pending" ? "Tarih açıklanmadı"
          : matchDate && match.time ? `${matchDate} · ${match.time}`
            : matchDate ? `${matchDate} · Saat açıklanmadı` : null;
        return (
          <li key={match.id} className="px-4 py-2.5 sm:px-5">
            {description && <p className="mb-1 text-center text-xs font-semibold text-ugavole-muted">{description}</p>}
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-sm leading-snug text-ugavole-text sm:gap-3">
              <span className="break-words text-right font-semibold">{match.home}</span>
              <span className="min-w-8 whitespace-nowrap rounded-md bg-ugavole-bg px-1.5 py-1 text-center text-xs font-bold tabular-nums" aria-label={match.score ? `Skor: ${match.score[0]}-${match.score[1]}` : "karşılaşması"}>
                {match.score ? `${match.score[0]}–${match.score[1]}` : "–"}
              </span>
              <span className="break-words font-semibold">{match.away}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function FixturePanel({ fixture }: { fixture: LeagueFixtures }) {
  const { league, upcoming, results, fixtureUrl, season } = fixture;
  const cards = [
    { id: "program", title: "Maç Programı", group: upcoming, source: fixture.upcomingSource, snapshot: fixture.upcomingIsSnapshot },
    { id: "sonuclar", title: "Son Maç Sonuçları", group: results, source: fixture.resultsSource, snapshot: fixture.resultsIsSnapshot },
  ];
  return (
    <section aria-labelledby={`${league.id}-fikstur-baslik`} className="min-w-0 rounded-2xl border border-ugavole-border bg-ugavole-surface">
      <header className="px-4 pb-4 pt-4 sm:px-5">
        <h3 id={`${league.id}-fikstur-baslik`} className="font-editorial text-2xl font-bold text-ugavole-text">{league.name}</h3>
        <p className="mt-1 text-xs leading-5 text-ugavole-muted">{season.replace("-", "–")} sezonu · Kıbrıs saati</p>
      </header>
      {cards.map(({ id, title, group, source, snapshot }) => (
        <section key={id} aria-labelledby={`${league.id}-${id}`} className="pb-3">
          <h4 id={`${league.id}-${id}`} className="px-4 pb-2 text-sm font-bold text-ugavole-text sm:px-5">
            {title}{group && <span className="ml-2 font-normal text-ugavole-muted">{group.week}. hafta</span>}
          </h4>
          {group ? (
            <>
              <FixtureRows group={group} />
              <p className="px-4 pt-2 text-xs leading-5 text-ugavole-muted sm:px-5">
                {snapshot ? (
                  <>Son kayıt: <time dateTime={FIXTURE_SNAPSHOT_CHECKED_AT}>{formatDay.format(new Date(FIXTURE_SNAPSHOT_CHECKED_AT))}</time>. <a href={source} className="font-bold underline underline-offset-2">Veri kaynağı</a></>
                ) : (
                  <><a href={source} className="font-bold underline underline-offset-2">KTFF kaynağı</a> · <time dateTime={fixture.checkedAt}>{formatCheck.format(new Date(fixture.checkedAt))}</time></>
                )}
              </p>
            </>
          ) : (
            <p className="px-4 text-sm text-ugavole-muted sm:px-5">Şu anda doğrulanmış {id === "program" ? "maç programı" : "sonuç"} görünmüyor.</p>
          )}
        </section>
      ))}
      <footer className="border-t border-ugavole-border px-4 py-3 sm:px-5">
        <a href={fixtureUrl} className="inline-flex items-center gap-1 text-xs font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-4" aria-label={`${league.name}: KTFF tam fikstürü`}>
          KTFF’de tüm haftalar <ExternalLink size={12} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}

function BriefSection({ id, title, description, briefs, international = false }: { id: string; title: string; description: string; briefs: SportsBrief[]; international?: boolean }) {
  if (!briefs.length) return null;
  const Icon = international ? Globe2 : Newspaper;
  return (
    <section id={id} className="mb-10 scroll-mt-24" aria-labelledby={`${id}-baslik`}>
      <div className="flex items-center gap-2">
        <Icon className="size-5 text-ugavole-yellow-dark dark:text-ugavole-yellow" aria-hidden="true" />
        <h2 id={`${id}-baslik`} className="font-editorial text-2xl font-bold text-ugavole-text">{title}</h2>
      </div>
      <p className="mt-2 text-sm text-ugavole-body">{description}</p>
      <ul className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {briefs.map((brief) => (
          <li key={brief.sourceUrl} className="flex min-w-0 flex-col rounded-2xl border border-ugavole-border bg-ugavole-surface p-4">
            <time dateTime={brief.verifiedOn} className="mb-1 text-xs text-ugavole-muted">{formatDay.format(new Date(brief.verifiedOn))}</time>
            <h3 className="font-editorial text-lg font-bold leading-tight text-ugavole-text">{brief.title}</h3>
            <p className="mt-2 grow text-sm leading-6 text-ugavole-body">{brief.summary}</p>
            <a href={brief.sourceUrl} className="mt-3 inline-flex w-fit items-center gap-1 text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-4" aria-label={`${brief.title}: ${brief.sourceName} kaynağını aç`}>
              Kaynak: {brief.sourceName} <ExternalLink size={12} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function SporPage() {
  const day = getCalendarDay();
  const [articles, tables, fixtures] = await Promise.all([listPublishedArticles(), getKtffTables(), getKtffFixtures(day)]);
  const editorial = articles.filter((article) => canonicalCategorySlug(article.category) === "spor");
  const syndicated = editorial.length < 6
    ? (await fetchSyndicatedNews().catch(() => []))
        .filter((article) => canonicalCategorySlug(article.category) === "spor")
        .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
    : [];
  const sporHaberleri = [...editorial, ...syndicated].slice(0, 6);
  const world = filterSportsBriefs(WORLD_SPORTS_BRIEFS, day);
  const press = filterSportsBriefs(CYPRIOT_PRESS_BRIEFS, day);
  const nav = [
    ...(sporHaberleri.length ? [{ id: "spor-haberleri", label: "Kıbrıs spor haberleri" }] : []),
    { id: "puan-durumu", label: "Puan durumu" },
    { id: "fikstur", label: "Fikstür ve sonuçlar" },
    ...(press.length ? [{ id: "kibris-spor-basini", label: "Kıbrıs spor basını" }] : []),
    ...(world.length ? [{ id: "dunya-sporu", label: "Dünya sporu" }] : []),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />

      <div className="mb-8">
        <h1 className="font-editorial text-4xl font-black tracking-tight text-ugavole-text sm:text-5xl">Kıbrıs Spor Haberleri</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-ugavole-body">
          Kuzey ve Güney Kıbrıs’tan spor haberleri, AKSA Süper Lig ve 1. Lig puan durumu, fikstürü ve sonuçları. Adadaki maçlardan Avrupa kupalarına ve dünya sporuna uzanan bir seçki.
        </p>
        <nav className="mt-4 flex flex-wrap gap-2" aria-label="Spor sayfası bölümleri">
          {nav.map(({ id, label }) => <a key={id} href={`#${id}`} className="rounded-full border border-ugavole-border bg-ugavole-surface px-3 py-1.5 text-xs font-bold text-ugavole-text hover:border-ugavole-yellow-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">{label}</a>)}
        </nav>
      </div>

      {sporHaberleri.length > 0 && (
        <section className="mb-10" aria-labelledby="spor-haberleri">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Newspaper className="size-5 text-ugavole-yellow-dark dark:text-ugavole-yellow" aria-hidden="true" />
              <h2 id="spor-haberleri" className="scroll-mt-24 font-editorial text-2xl font-bold text-ugavole-text">Spor Haberleri</h2>
            </div>
            <Link href="/kategori/spor" className="inline-flex items-center gap-1 text-sm font-bold text-ugavole-text hover:underline">
              Tüm Kıbrıs spor haberleri <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sporHaberleri.map((article) => <ArticleCard key={article.id} article={article} />)}
          </div>
        </section>
      )}

      <section id="puan-durumu" className="mb-10 scroll-mt-24" aria-labelledby="puan-durumu-baslik">
        <div className="flex items-center gap-2">
          <Trophy className="size-5 text-ugavole-yellow-dark dark:text-ugavole-yellow" aria-hidden="true" />
          <h2 id="puan-durumu-baslik" className="font-editorial text-2xl font-bold text-ugavole-text">Puan Durumu</h2>
        </div>
        <p className="mt-2 mb-4 text-sm leading-6 text-ugavole-body">Kıbrıs Türk Futbol Federasyonu’nun genel sıralaması. Tabloda oynanan maç sayısı, averaj ve puan yer alır.</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {tables.map((table) => <StandingsTable key={table.league.id} table={table} />)}
        </div>
        <a href="https://www.cfa.com.cy/En/competitions/68124755" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-4">
          Cyprus League puan durumu (KOP/CFA) <ExternalLink size={12} aria-hidden="true" />
        </a>
      </section>

      <section id="fikstur" className="mb-10 scroll-mt-24" aria-labelledby="fikstur-baslik">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-5 text-ugavole-yellow-dark dark:text-ugavole-yellow" aria-hidden="true" />
          <h2 id="fikstur-baslik" className="font-editorial text-2xl font-bold text-ugavole-text">Fikstür ve Maç Sonuçları</h2>
        </div>
        <p className="mt-2 mb-4 text-sm leading-6 text-ugavole-body">AKSA Süper Lig ve 1. Lig’de sıradaki maçlar ve son açıklanan skorlar. Program değişiklikleri için KTFF bağlantısına bak.</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {fixtures.map((fixture) => <FixturePanel key={fixture.league.id} fixture={fixture} />)}
        </div>
      </section>

      <BriefSection id="kibris-spor-basini" title="Kıbrıs spor basınından" description="Adanın iki yakasındaki spor basınından tarihli, kaynaklı notlar." briefs={press} />
      <BriefSection id="dunya-sporu" title="Dünya sporundan" description="Avrupa kupaları ve uluslararası spordan tarihli bir seçki." briefs={world} international />
    </div>
  );
}
