import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import WeatherSource from "@/components/widgets/WeatherSource";
import { ZODIAC_SIGNS } from "@/lib/api/horoscope";
import { cyprusDay, formatCyprusDay, PHARMACY_REFRESH_SECONDS, PHARMACY_SOURCE_URL } from "@/lib/guncel";
import { Cloud, TrendingUp, Pill, Star, Droplets, Wind } from "lucide-react";
import { fetchExchangeBulletin } from "@/lib/api/exchange";
import { CURRENCY_FLAGS, EXCHANGE_SOURCE, EXCHANGE_SOURCE_URL, formatExchangeValidity } from "@/lib/exchange";
import { fetchWeather, KKTC_CITIES } from "@/lib/api/weather";
import { scrapePharmacies } from "@/lib/api/pharmacy";
import type { WeatherData } from "@/lib/api/weather";
import type { Pharmacy } from "@/lib/api/pharmacy";
import GuncelEczane from "./GuncelEczane";
import { serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Güncel | KKTC Hava Durumu, Döviz Kurları, Nöbetçi Eczane",
  description:
    "Kuzey Kıbrıs güncel bilgileri tek sayfada: KKTC hava durumu (Lefkoşa, Girne, Gazimağusa), döviz kurları, bugün nöbetçi eczaneler ve burç yorumları.",
  keywords: [
    "KKTC hava durumu", "Kuzey Kıbrıs hava durumu", "Lefkoşa hava durumu bugün",
    "Girne hava durumu", "Gazimağusa hava durumu", "KKTC döviz kurları",
    "Kuzey Kıbrıs döviz", "KKTC nöbetçi eczane", "bugün nöbetçi eczane Lefkoşa",
    "Kuzey Kıbrıs güncel", "KKTC günlük bilgiler",
  ],
  alternates: { canonical: "https://ugavole.com/guncel" },
  openGraph: {
    title: "Güncel | KKTC Hava Durumu, Döviz, Nöbetçi Eczane",
    description: "KKTC hava durumu, döviz kurları ve nöbetçi eczaneler tek sayfada.",
    url: "https://ugavole.com/guncel",
    siteName: "ugavole",
    locale: "tr_TR",
    type: "website",
  },
};

const WEATHER_EMOJI: Record<string, string> = {
  "01": "☀️", "02": "⛅", "03": "☁️", "04": "☁️",
  "09": "🌧️", "10": "🌦️", "11": "⛈️", "13": "❄️", "50": "🌫️",
};
function getEmoji(icon: string) { return WEATHER_EMOJI[icon.slice(0, 2)] ?? "🌤️"; }

// JSON-LD schema
function buildSchema(day: string) {
  const today = formatCyprusDay(day, { day: "numeric", month: "long", year: "numeric" });
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Bugün KKTC'de hava nasıl?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${today} için Lefkoşa, Girne, Gazimağusa, Güzelyurt ve İskele hava durumu tahminlerini ugavole Güncel sayfasında bulabilirsiniz.`,
        },
      },
      {
        "@type": "Question",
        "name": "Bugün KKTC'de nöbetçi eczaneler hangileri?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "KKTC'deki bugünkü nöbetçi eczanelerin listesi, adres ve telefon bilgileriyle ugavole Güncel sayfasında yer almaktadır. Lefkoşa, Girne, Gazimağusa ve diğer şehirlere göre filtreleyebilirsiniz.",
        },
      },
      {
        "@type": "Question",
        "name": "KKTC döviz kurları ne kadar?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Dolar, euro ve sterlinin Türk lirası karşısındaki resmî alış ve satış kurları, KKTC Merkez Bankası bülteninden alınır.",
        },
      },
    ],
  };
}

export default async function GuncelPage() {
  await connection();
  const day = cyprusDay();
  const today = formatCyprusDay(day, {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  // Paralel fetch
  const [weatherResults, exchange, pharmacies] = await Promise.all([
    Promise.allSettled(KKTC_CITIES.map((c) => fetchWeather(c.id))),
    fetchExchangeBulletin().catch(() => null),
    scrapePharmacies(day).catch((): Pharmacy[] => []),
  ]);

  const weathers: WeatherData[] = weatherResults
    .filter((r): r is PromiseFulfilledResult<WeatherData> => r.status === "fulfilled")
    .map((r) => r.value);

  const rates = exchange?.pairs ?? [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-16">
      <RefreshGuncel seconds={PHARMACY_REFRESH_SECONDS} day={day} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildSchema(day)) }} />

      {/* Başlık */}
      <div className="mb-6">
        <h1 className="text-3xl font-black text-ugavole-text">Güncel</h1>
        <p className="text-ugavole-muted mt-1 text-sm">{today} — Kuzey Kıbrıs güncel bilgileri</p>
      </div>

      {/* Sticky section nav */}
      <nav className="sticky top-14 z-40 bg-ugavole-bg/90 backdrop-blur border-b border-ugavole-border -mx-4 px-4 mb-8">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide py-2.5">
          {[
            { href: "#hava",     icon: Cloud,      label: "Hava Durumu"  },
            { href: "#doviz",    icon: TrendingUp,  label: "Döviz"        },
            { href: "#eczaneler",icon: Pill,        label: "Eczaneler"    },
            { href: "#burclar",  icon: Star,        label: "Burçlar"      },
          ].map(({ href, icon: Icon, label }) => (
            <a key={href} href={href}
              className="flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold text-ugavole-muted hover:text-ugavole-text hover:bg-ugavole-surface transition-all border border-ugavole-border">
              <Icon className="w-4 h-4" />
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* ───── HAVA DURUMU ───── */}
      <section id="hava" className="mb-14 scroll-mt-28">
        <div className="flex items-center gap-2 mb-5">
          <Cloud className="w-5 h-5 text-sky-500" />
          <h2 className="text-xl font-black text-ugavole-text">Hava Durumu</h2>
          <span className="text-xs text-ugavole-muted ml-1">5 günlük tahmin — Kuzey Kıbrıs</span>
        </div>

        {weathers.length === 0 ? (
          <div className="bg-ugavole-surface border border-ugavole-border rounded-2xl p-8 text-center text-ugavole-muted text-sm">
            Hava durumu bilgisi şu an alınamıyor.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {weathers.map((w) => (
              <div key={w.city}
                className="bg-gradient-to-br from-sky-500 to-blue-700 text-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-black text-base">{w.city}</h3>
                  <span className="text-3xl">{getEmoji(w.icon)}</span>
                </div>
                <div className="mb-3">
                  <span className="text-4xl font-black">{w.temp}°</span>
                  <p className="text-xs opacity-80 mt-0.5 capitalize">{w.description}</p>
                  <div className="flex gap-3 mt-1.5 text-xs opacity-70">
                    <span className="flex items-center gap-1"><Droplets className="w-3 h-3" />{w.humidity}%</span>
                    <span className="flex items-center gap-1"><Wind className="w-3 h-3" />{w.wind_speed} km/sa</span>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-0.5 border-t border-white/20 pt-2.5">
                  {w.forecast.slice(0, 5).map((forecast) => (
                    <div key={forecast.date} className="text-center">
                      <p className="text-xs opacity-60">{forecast.date === day ? "Bug." : forecast.date.slice(5).replace("-", "/")}</p>
                      <p className="text-base my-0.5">{getEmoji(forecast.icon)}</p>
                      <p className="text-xs font-bold">{forecast.temp_max}°</p>
                      <p className="text-xs opacity-50">{forecast.temp_min}°</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        <WeatherSource sources={weathers.map((weather) => weather.source)} />
      </section>

      {/* ───── DÖVİZ ───── */}
      <section id="doviz" className="mb-14 scroll-mt-28">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <h2 className="text-xl font-black text-ugavole-text">Döviz Kurları</h2>
          </div>
          {exchange && (
            <span className="text-xs text-ugavole-muted bg-ugavole-surface border border-ugavole-border px-3 py-1 rounded-full">
              {formatExchangeValidity(exchange)}
            </span>
          )}
        </div>

        {rates.length === 0 ? (
          <div className="bg-ugavole-surface border border-ugavole-border rounded-2xl p-8 text-center text-ugavole-muted text-sm">
            Döviz bilgisi şu an alınamıyor.
          </div>
        ) : (
          <>
            {/* Mobile: kartlar */}
            <div className="grid grid-cols-2 sm:hidden gap-3">
              {rates.map((pair) => (
                <div key={pair.code} className="bg-ugavole-surface border border-ugavole-border rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{CURRENCY_FLAGS[pair.code] ?? "💱"}</span>
                    <div>
                      <p className="font-black text-ugavole-text text-sm">{pair.unit > 1 ? `${pair.unit} ` : ""}{pair.code}</p>
                      <p className="text-xs text-ugavole-muted leading-tight">{pair.name}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs">
                    <div>
                      <p className="text-ugavole-muted">Alış</p>
                      <p className="font-bold text-ugavole-text">{pair.buy.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-ugavole-muted">Satış</p>
                      <p className="font-black text-ugavole-text">{pair.sell.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet+: tablo */}
            <div className="hidden sm:block bg-ugavole-surface border border-ugavole-border rounded-2xl overflow-hidden">
              <div className="grid grid-cols-4 px-5 py-3 bg-ugavole-surface-2 border-b border-ugavole-border text-xs font-bold text-ugavole-muted uppercase tracking-wide">
                <div className="col-span-2">Para Birimi</div>
                <div className="text-right">Alış (₺)</div>
                <div className="text-right">Satış (₺)</div>
              </div>
              <div className="divide-y divide-ugavole-border">
                {rates.map((pair) => (
                  <div key={pair.code} className="grid grid-cols-4 px-5 py-3.5 items-center hover:bg-ugavole-surface-2 transition-colors">
                    <div className="col-span-2 flex items-center gap-3">
                      <span className="text-2xl">{CURRENCY_FLAGS[pair.code] ?? "💱"}</span>
                      <div>
                        <p className="font-black text-ugavole-text">{pair.unit > 1 ? `${pair.unit} ` : ""}{pair.code}</p>
                        <p className="text-xs text-ugavole-muted">{pair.name}</p>
                      </div>
                    </div>
                    <div className="text-right font-semibold text-ugavole-muted">{pair.buy.toFixed(4)}</div>
                    <div className="text-right font-black text-ugavole-text">{pair.sell.toFixed(4)}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ugavole-muted">
          <a href={EXCHANGE_SOURCE_URL} className="underline underline-offset-2">{EXCHANGE_SOURCE}</a>
          <Link href="/guncel/doviz" className="font-semibold underline underline-offset-2">KKTC döviz kurları ve bülten tarihleri</Link>
        </p>
      </section>

      {/* ───── ECZANELER ───── */}
      <section id="eczaneler" className="mb-14 scroll-mt-28">
        <div className="flex items-center gap-2 mb-2">
          <Pill className="w-5 h-5 text-green-500" />
          <h2 className="text-xl font-black text-ugavole-text">Nöbetçi Eczaneler</h2>
        </div>
        <p className="text-sm text-ugavole-muted mb-5">
          <strong>Bugün {today}</strong> için KKTC nöbetçi eczaneler — Lefkoşa, Girne, Gazimağusa ve tüm şehirler
        </p>

        {pharmacies.length === 0 ? (
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 text-sm text-amber-800 dark:text-amber-400">
            Bugünün nöbet listesi şu an alınamıyor.
          </div>
        ) : (
          <GuncelEczane pharmacies={pharmacies} />
        )}
        <p className="text-xs text-ugavole-muted mt-3">
          Kaynak: <a href={PHARMACY_SOURCE_URL} className="underline underline-offset-2">Kıbrıs Türk Eczacılar Birliği</a>. Gitmeden önce eczaneyi arayarak nöbet saatini teyit edin.
        </p>
      </section>

      {/* ───── BURÇLAR ───── */}
      <section id="burclar" className="scroll-mt-28">
        <div className="flex items-center gap-2 mb-5">
          <Star className="w-5 h-5 text-purple-500" />
          <h2 className="text-xl font-black text-ugavole-text">Burçlar</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {ZODIAC_SIGNS.map((sign) => (
            <Link key={sign.id} href={`/guncel/burclar#${sign.id}`}
              className="rounded-xl border border-ugavole-border bg-ugavole-surface p-3 text-center transition-colors hover:border-ugavole-yellow">
              <div aria-hidden="true" className="mb-1.5 text-3xl">{sign.emoji}</div>
              <p className="text-xs font-black text-ugavole-text">{sign.name}</p>
              <p className="mt-0.5 text-xs leading-tight text-ugavole-muted">{sign.dates}</p>
            </Link>
          ))}
        </div>
        <Link href="/guncel/burclar" className="mt-4 inline-block text-sm font-bold text-ugavole-text underline underline-offset-4">Günlük burç yorumlarını oku</Link>
      </section>
    </div>
  );
}
