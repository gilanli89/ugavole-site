import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { HOROSCOPE_REFRESH_SECONDS } from "@/lib/guncel";
import { getHoroscopeEdition } from "@/lib/horoscopes";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";

const canonicalPath = "/guncel/burclar";

export const metadata: Metadata = buildMetadata({
  title: "Günlük, Haftalık ve Aylık Burç Yorumları | 12 Burç",
  description:
    "Koç’tan Balık’a 12 burcun günlük, haftalık ve aylık Türkçe yorumları. Günlük yorum gece yarısı, haftalık yorum pazartesi, aylık yorum ayın ilk günü yenilenir.",
  path: canonicalPath,
});

export default async function BurclarPage() {
  // Pick the active Cyprus edition per request, not at build time.
  await connection();
  const { periods, signs } = getHoroscopeEdition();
  const schema = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Güncel", url: "https://ugavole.com/guncel" },
    { name: "Burçlar", url: "https://ugavole.com/guncel/burclar" },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <RefreshGuncel seconds={HOROSCOPE_REFRESH_SECONDS} day={periods.daily.start} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />

      <header className="relative rounded-3xl border border-ugavole-border bg-ugavole-surface px-5 py-7 sm:px-8 sm:py-9">
        <Link href="/guncel" className="text-sm font-semibold text-ugavole-muted underline-offset-4 hover:underline">
          Güncel
        </Link>
        <h1 className="mt-2 max-w-3xl font-editorial text-3xl font-bold leading-tight text-ugavole-text sm:text-5xl">
          Günlük, Haftalık ve Aylık Burç Yorumları
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ugavole-body">
          Bugün, bu hafta ve bu ay için burcunu seç. Bu kısa yorumlar eğlence ve kişisel düşünme amaçlıdır; gelecek tahmini değildir.
        </p>
        <dl className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
          <div className="rounded-xl border border-ugavole-border px-3 py-2">
            <dt className="font-bold text-ugavole-text">Bugün</dt>
            <dd className="text-ugavole-muted"><time dateTime={periods.daily.start}>{periods.daily.label}</time></dd>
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
            <section className="mb-4" aria-label="Günlük yorum" data-period={periods.daily.start}>
              <h3 className="mb-1.5 text-sm font-bold text-ugavole-text">Günlük yorum</h3>
              <p className="text-sm leading-6 text-ugavole-body">{sign.daily}</p>
            </section>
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
        <p>Kıbrıs yerel saatine göre günlük yorum gece yarısı, haftalık yorum pazartesi ve aylık yorum ayın ilk günü değişir.</p>
        <a href="#burc-sec" className="font-bold underline underline-offset-4">Burç listesine dön</a>
      </footer>
    </div>
  );
}
