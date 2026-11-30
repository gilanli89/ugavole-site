import type { Metadata } from "next";
import { connection } from "next/server";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { fetchDailyHoroscopes, ZODIAC_SIGNS } from "@/lib/api/horoscope";
import { cyprusDay, formatCyprusDay, HOROSCOPE_REFRESH_SECONDS, HOROSCOPE_SOURCE_URL } from "@/lib/guncel";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Günlük Burç Yorumları",
  description: "Bugünün Türkçe burç yorumlarını okuyun. On iki burç için her gün güncellenen eğlence amaçlı astroloji özetleri.",
  path: "/guncel/burclar",
});

export default async function BurclarPage() {
  await connection();
  const day = cyprusDay();
  const readings = await fetchDailyHoroscopes(day).catch(() => null);
  const schema = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Güncel", url: "https://ugavole.com/guncel" },
    { name: "Burçlar", url: "https://ugavole.com/guncel/burclar" },
  ]);

  const bugun = formatCyprusDay(day, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <RefreshGuncel seconds={HOROSCOPE_REFRESH_SECONDS} day={day} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />

      <div className="mb-8">
        <h1 className="text-3xl font-black text-ugavole-text">Günlük Burç Yorumları</h1>
        <p className="text-ugavole-muted mt-1">{bugun}</p>
      </div>

      {readings ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ZODIAC_SIGNS.map((sign) => (
            <article
              key={sign.id}
              id={sign.id}
              className="scroll-mt-24 rounded-2xl border border-ugavole-border bg-ugavole-surface p-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span aria-hidden="true" className="text-3xl text-ugavole-yellow-dark">{sign.emoji}</span>
                <div>
                  <h2 className="font-black text-ugavole-text">{sign.name}</h2>
                  <p className="text-xs text-ugavole-muted">{sign.dates}</p>
                </div>
              </div>
              <p className="text-sm leading-6 text-ugavole-body">{readings[sign.id].text}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-ugavole-border bg-ugavole-surface p-5 text-sm text-ugavole-muted">
          Bugünün burç yorumları henüz alınamadı.
        </p>
      )}

      <p className="mt-6 flex flex-wrap justify-between gap-2 text-xs text-ugavole-muted">
        <span>Burç yorumları eğlence amaçlıdır.</span>
        <a href={HOROSCOPE_SOURCE_URL} className="underline underline-offset-2">Powered by Sigastra</a>
      </p>
    </div>
  );
}
