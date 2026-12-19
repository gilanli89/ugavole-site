import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { HOROSCOPE_REFRESH_SECONDS } from "@/lib/guncel";
import { getHoroscopeEdition, horoscopeDate } from "@/lib/horoscopes";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";

const canonicalPath = "/guncel/burclar";

export const metadata: Metadata = buildMetadata({
  title: "Günlük Burç Yorumları | 12 Burç ve Günün Takvimi",
  description:
    "Burcunu seç, günlük yorumunu oku ve önceki yorumla karşılaştır. Kıbrıs saatine göre hazırlanan günün gökyüzü takvimini ve kaynaklarını incele.",
  path: canonicalPath,
});

function Sources({ sources }: { sources: { url: string; name: string }[] }) {
  return sources.map((source, index) => (
    <span key={source.url}>
      {index > 0 && " · "}
      <a className="font-semibold underline underline-offset-4" href={source.url}>{source.name}</a>
    </span>
  ));
}

export default async function BurclarPage() {
  await connection();
  const { today, signs, daily, previous } = await getHoroscopeEdition();
  const isPartner = daily?.author === "Sigastra";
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
    ...(daily && {
      dateModified: daily.date,
      citation: [...daily.sources, ...(previous?.sources ?? [])].map(({ url }) => url),
    }),
  }];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <RefreshGuncel seconds={HOROSCOPE_REFRESH_SECONDS} day={today} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />

      <header className="relative rounded-3xl border border-ugavole-border bg-ugavole-surface px-5 py-7 sm:px-8 sm:py-9">
        <Link href="/guncel" className="text-sm font-semibold text-ugavole-muted underline-offset-4 hover:underline">
          Güncel
        </Link>
        <h1 className="mt-2 max-w-3xl font-editorial text-3xl font-bold leading-tight text-ugavole-text sm:text-5xl">
          Günlük Burç Yorumları
        </h1>
        {daily?.date !== today && (
          <p className="mt-3 text-sm font-semibold text-ugavole-text">
            {horoscopeDate(today)} için günlük yorumlar henüz yayımlanmadı.
            {daily && " Aşağıda son yayımlanan yorumları okuyabilirsin."}
          </p>
        )}
        {daily && (
          <>
            <p className="mt-4 text-sm font-bold text-ugavole-text">
              <time dateTime={daily.date}>{horoscopeDate(daily.date)}</time>
              {!isPartner && ` · ${daily.author}`}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ugavole-body">{daily.overview}</p>
            <p className="mt-3 text-sm leading-6 text-ugavole-muted">
              {!isPartner && "Kaynaklar · "}<Sources sources={daily.sources} />
            </p>
          </>
        )}
        <p className="mt-3 text-sm text-ugavole-muted">
          Tarihler Kıbrıs saatine göredir. Burç yorumları eğlence amaçlıdır.
        </p>
      </header>

      <nav id="burc-sec" aria-label="Burcunu seç" className="my-6 grid scroll-mt-24 grid-cols-2 gap-2 min-[380px]:grid-cols-3 sm:grid-cols-6">
        {signs.map((sign) => (
          <a
            key={sign.id}
            href={`#${sign.id}`}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-ugavole-border bg-ugavole-surface px-3 py-2 text-sm font-bold text-ugavole-text hover:border-ugavole-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
          >
            <span aria-hidden="true" className="text-lg leading-none">{sign.emoji}</span>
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
                {sign.emoji}
              </span>
              <div>
                <h2 id={`${sign.id}-heading`} className="text-lg font-black text-ugavole-text">{sign.name} burcu</h2>
                <p className="text-xs text-ugavole-muted">{sign.dates}</p>
              </div>
            </div>
            {daily && (
              <section aria-label="Günlük yorum" data-period={daily.date}>
                <h3 className="mb-1.5 text-sm font-bold text-ugavole-text">
                  <time dateTime={daily.date}>{horoscopeDate(daily.date)}</time>
                </h3>
                <p className="text-base leading-7 text-ugavole-body">{daily.readings[sign.id]}</p>
              </section>
            )}
            {previous && (
              <details className="mt-4 border-t border-ugavole-border" data-period={previous.date}>
                <summary className="min-h-11 cursor-pointer pt-3 text-sm font-bold leading-6 text-ugavole-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
                  Önceki yorum · <time className="font-normal text-ugavole-muted" dateTime={previous.date}>{horoscopeDate(previous.date)}</time>
                </summary>
                <p className="mt-1 text-base leading-7 text-ugavole-body">{previous.readings[sign.id]}</p>
                <a href="#onceki-takvim" className="mt-2 inline-block text-sm font-semibold text-ugavole-muted underline underline-offset-4">O günün takvimi ve kaynakları</a>
              </details>
            )}
          </article>
        ))}
      </div>

      {previous && (
        <section id="onceki-takvim" className="mt-6 scroll-mt-24 rounded-2xl border border-ugavole-border bg-ugavole-surface p-5 sm:p-6">
          <h2 className="text-lg font-black text-ugavole-text">
            Önceki yorumlar · <time dateTime={previous.date}>{horoscopeDate(previous.date)}</time>
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-ugavole-body">{previous.overview}</p>
          <p className="mt-3 text-sm leading-6 text-ugavole-muted">
            Ugavole Editörleri · Kaynaklar · <Sources sources={previous.sources} />
          </p>
        </section>
      )}

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ugavole-border pt-4 text-sm text-ugavole-muted">
        <a href="#burc-sec" className="font-bold underline underline-offset-4">Burç listesine dön</a>
        <Link href="/guncel" className="font-bold underline underline-offset-4">Güncel bilgilere dön</Link>
      </footer>
    </div>
  );
}
