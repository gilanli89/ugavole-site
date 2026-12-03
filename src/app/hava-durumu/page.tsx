import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { Cloud } from "lucide-react";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import WeatherSource from "@/components/widgets/WeatherSource";
import { KKTC_CITIES } from "@/lib/api/weather";
import { fetchWeather } from "@/lib/api/weather";
import type { WeatherData } from "@/lib/api/weather";
import { CYPRUS_TIME_ZONE, cyprusDay, formatCyprusDay, WEATHER_REFRESH_SECONDS } from "@/lib/guncel";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kuzey Kıbrıs Hava Durumu | Bugün ve 5 Günlük Tahmin",
  description: "Lefkoşa, Girne, Gazimağusa, Güzelyurt ve İskele için Kuzey Kıbrıs hava durumu, sıcaklık, rüzgâr ve 5 günlük tahmin.",
  path: "/guncel/hava-durumu",
});

const localTime = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "medium", timeStyle: "short", timeZone: CYPRUS_TIME_ZONE,
});

const WEATHER_EMOJI: Record<string, string> = {
  "01": "☀️", "02": "⛅", "03": "☁️", "04": "☁️",
  "09": "🌧️", "10": "🌦️", "11": "⛈️", "13": "❄️", "50": "🌫️",
};

function getEmoji(icon: string) {
  return WEATHER_EMOJI[icon.slice(0, 2)] ?? "🌤️";
}

export default async function HavaDurumuPage() {
  await connection();
  const today = cyprusDay();
  const weatherResults = await Promise.allSettled(
    KKTC_CITIES.map((city) => fetchWeather(city.id))
  );

  const weathers: WeatherData[] = weatherResults
    .filter((r): r is PromiseFulfilledResult<WeatherData> => r.status === "fulfilled")
    .map((r) => r.value);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <RefreshGuncel seconds={WEATHER_REFRESH_SECONDS} day={today} />
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-sky-100 text-sky-700 rounded-xl flex items-center justify-center">
          <Cloud className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-ugavole-text">Kuzey Kıbrıs Hava Durumu</h1>
          <p className="text-sm text-ugavole-muted"><time dateTime={today}>{formatCyprusDay(today, { day: "numeric", month: "long", year: "numeric" })}</time> · Kıbrıs yerel saati · 5 günlük tahmin</p>
        </div>
      </div>

      {weathers.length < KKTC_CITIES.length && (
        <p role="status" className="mb-4 rounded-xl border border-ugavole-border p-4 text-sm text-ugavole-muted">
          {weathers.length === 0 ? "Güncel hava verisi şu anda doğrulanamadı." : `Güncel verisi doğrulanamayan bölgeler: ${KKTC_CITIES.filter((city) => !weathers.some((weather) => weather.city === city.name)).map((city) => city.name).join(", ")}.`}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {weathers.map((w) => (
          <div
            key={w.city}
            className="bg-gradient-to-br from-sky-500 to-blue-700 text-white rounded-2xl p-5 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg">{w.city}</h2>
              <span aria-hidden="true" className="text-4xl">{getEmoji(w.icon)}</span>
            </div>

            <div className="mb-4">
              <span className="text-5xl font-bold">{w.temp}°C</span>
              <p className="text-sm opacity-90 mt-1 capitalize">{w.description}</p>
              <p className="mt-1 text-xs opacity-90">
                {w.source === "met-no" ? "Model tahmini" : "Son gözlem"}: <time dateTime={w.valid_at}>{localTime.format(new Date(w.valid_at))}</time>
                {w.source === "met-no" && <><br />Model yayını: <time dateTime={w.fetched_at}>{localTime.format(new Date(w.fetched_at))}</time></>}
              </p>
              <div className="flex gap-4 mt-2 text-xs opacity-70">
                <span>💧 %{w.humidity}</span>
                <span>💨 {w.wind_speed} km/sa</span>
              </div>
            </div>

            {/* 5 günlük tahmin */}
            <div className="grid grid-cols-5 gap-1 border-t border-white/20 pt-3">
              {w.forecast.slice(0, 5).map((day) => (
                <div key={day.date} className="text-center">
                  <p className="text-xs opacity-70 truncate">
                    {day.date === today ? "Bugün" : formatCyprusDay(day.date, { weekday: "short" })}
                  </p>
                  <span className="sr-only">{day.description}</span><p aria-hidden="true" className="text-base my-0.5">{getEmoji(day.icon)}</p>
                  <p className="text-xs font-bold">{day.temp_max}°</p>
                  <p className="text-xs opacity-60">{day.temp_min}°</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <WeatherSource sources={weathers.map((weather) => weather.source)} />
      <section className="mt-6 space-y-2 text-sm text-ugavole-muted">
        <h2 className="font-bold text-ugavole-text">Hava tahminini nasıl okumalı?</h2>
        <p>Saatler Kıbrıs yerel saatine göre verilir. Model tahmini ölçüm değildir. Günlük sıcaklık aralığı modelin o güne ait saatlerinden özetlenir; günün ilk saatleri artık kaynakta yoksa yalnız kalan saatleri kapsar.</p>
        <p>Şiddetli yağış ve fırtına için <a className="font-semibold underline underline-offset-2" href="https://kktcmeteor.org/">KKTC Meteoroloji Dairesi’nin resmî uyarılarını</a> ve <a className="font-semibold underline underline-offset-2" href="https://mgm.gov.tr/tahmin/kibris.aspx">MGM Kıbrıs tahminini</a> kontrol edin.</p>
        <p><Link href="/guncel/eczaneler" className="font-semibold underline underline-offset-2">Nöbetçi eczaneler</Link> · <Link href="/guncel/doviz" className="font-semibold underline underline-offset-2">KKTC döviz kurları</Link></p>
      </section>
    </div>
  );
}
