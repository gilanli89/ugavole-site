import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { formatCyprusDay, HOROSCOPE_REFRESH_SECONDS } from "@/lib/guncel";
import { getPublishedDailyHoroscope } from "@/lib/api/horoscope";
import { getHoroscopeEdition } from "@/lib/horoscopes";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";

const canonicalPath = "/guncel/burclar";

export const metadata: Metadata = buildMetadata({
  title: "Günlük Burç Yorumları | 12 Burç İçin Bugün, Bu Hafta ve Bu Ay",
  description:
    "12 burcun günlük Türkçe yorumu, günün astroloji takvimi ve yabancı kaynakları. Burcunu seçerek haftalık ve aylık yorumlarını da okuyabilirsin.",
  path: canonicalPath,
});

export default async function BurclarPage() {
  // Pick the active Cyprus edition per request, not at build time.
  await connection();
  const { periods, signs } = getHoroscopeEdition();
  const daily = await getPublishedDailyHoroscope(periods.daily.start);
  const editionLabel = daily && formatCyprusDay(daily.date, {
    day: "numeric", month: "long", year: "numeric", weekday: "long",
  });
  const breadcrumbs = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Güncel", url: "https://ugavole.com/guncel" },
    { name: "Burçlar", url: "https://ugavole.com/guncel/burclar" },
  ]);

  const schema = [breadcrumbs, {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `https://ugavole.com${canonicalPath}`,
    name: "Günlük Burç Yorumları",
    inLanguage: "tr",
    ...(daily && { dateModified: daily.date, citation: daily.sources.map(({ url }) => url) }),
  }];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <RefreshGuncel seconds={HOROSCOPE_REFRESH_SECONDS} day={periods.daily.start} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />

      <header className="relative rounded-3xl border border-ugavole-border bg-ugavole-surface px-5 py-7 sm:px-8 sm:py-9">
        <Link href="/guncel" className="text-sm font-semibold text-ugavole-muted underline-offset-4 hover:underline">
          Güncel
        </Link>
        <h1 className="mt-2 max-w-3xl font-editorial text-3xl font-bold leading-tight text-ugavole-text sm:text-5xl">
          Günlük Burç Yorumları
        </h1>
        {daily?.date !== periods.daily.start && (
          <p className="mt-3 text-sm font-semibold text-ugavole-text">
            {periods.daily.label} için günlük yorumlar henüz yayımlanmadı.
          </p>
        )}
        <p className="mt-3 max-w-2xl text-base leading-7 text-ugavole-body">
          {daily?.overview ?? "12 burcun bu haftaya ve aya ait yorumlarını aşağıda bulabilirsin."}
        </p>
        {daily && (
          <p className="mt-3 text-sm text-ugavole-muted">
            {daily.author === "Sigastra" ? "Kaynak" : `Günlük yorumlar · ${daily.author} · Kaynaklar`} ·{" "}
            {daily.sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 && " ve "}
                <a className="font-semibold underline underline-offset-4" href={source.url}>{source.name}</a>
              </span>
            ))}
          </p>
        )}
        <dl className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
          <div className="rounded-xl border border-ugavole-border px-3 py-2">
            <dt className="font-bold text-ugavole-text">Günlük yorum tarihi</dt>
            <dd className="text-ugavole-muted">{daily ? <time dateTime={daily.date}>{editionLabel}</time> : "Bekleniyor"}</dd>
          </div>
          <div className="rounded-xl border border-ugavole-border px-3 py-2">
            <dt className="font-bold text-ugavole-text">Bu hafta</dt>
            <dd className="text-ugavole-muted">{periods.weekly.label}</dd>
          </div>
          <div className="rounded-xl border border-ugavole-border px-3 py-2">
            <dt className="font-bold text-ugavole-text">Bu ay</dt>
            <dd className="text-ugavole-muted"><time dateTime={periods.monthly.start.slice(0, 7)}>{periods.monthly.label}</time></dd>
          </div>
        </dl>
      </header>

      <nav id="burc-sec" aria-label="Burcunu seç" className="my-6 grid scroll-mt-24 grid-cols-2 gap-2 min-[380px]:grid-cols-3 sm:grid-cols-6">
        {signs.map((sign) => (
          <a
            key={sign.id}
            href={`#${sign.id}`}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-ugavole-border bg-ugavole-surface px-3 py-2 text-sm font-bold text-ugavole-text hover:border-ugavole-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
          >
            <span aria-hidden="true" className="text-lg leading-none">{sign.symbol}</span>
            {sign.name}
          </a>
        ))}
      </nav>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {signs.map((sign) => (
          <article
            key={sign.id}
            id={sign.id}
            aria-labelledby={`${sign.id}-heading`}
            className="scroll-mt-24 rounded-2xl border border-ugavole-border bg-ugavole-surface p-5 target:border-ugavole-yellow-dark sm:p-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full border border-ugavole-border text-2xl text-ugavole-yellow-dark">
                {sign.symbol}
              </span>
              <div>
                <h2 id={`${sign.id}-heading`} className="text-lg font-black text-ugavole-text">{sign.name} burcu</h2>
                <p className="text-xs text-ugavole-muted">{sign.dates}</p>
              </div>
            </div>
            {daily && (
              <section className="mb-4" aria-label="Günlük yorum" data-period={daily.date}>
                <h3 className="mb-1.5 text-sm font-bold text-ugavole-text">
                  Günlük yorum <time className="ml-1 text-xs font-normal text-ugavole-muted" dateTime={daily.date}>{editionLabel}</time>
                </h3>
                <p className="text-sm leading-6 text-ugavole-body">{daily.readings[sign.id]}</p>
              </section>
            )}
            <details className="border-t border-ugavole-border" data-period={periods.weekly.start}>
              <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-ugavole-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
                Haftalık yorum <span className="ml-1 text-xs font-normal text-ugavole-muted">· {periods.weekly.label}</span>
              </summary>
              <p className="pb-3 text-sm leading-6 text-ugavole-body">{sign.weekly}</p>
            </details>
            <details className="border-t border-ugavole-border" data-period={periods.monthly.start}>
              <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-ugavole-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
                Aylık yorum <span className="ml-1 text-xs font-normal text-ugavole-muted">· {periods.monthly.label}</span>
              </summary>
              <p className="pb-3 text-sm leading-6 text-ugavole-body">{sign.monthly}</p>
            </details>
          </article>
        ))}
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ugavole-border pt-4 text-sm text-ugavole-muted">
        <p>Yorum tarihleri Kıbrıs saatine göredir. Burç yorumları eğlence amaçlıdır. Günün editör yorumları henüz hazır değilse kısa yorumları{" "}
          <a href="https://sigastra.com/daily-horoscope" className="font-semibold underline underline-offset-4">Sigastra</a> sağlar.
        </p>
        <a href="#burc-sec" className="font-bold underline underline-offset-4">Burç listesine dön</a>
      </footer>
    </div>
  );
}
