"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import ShareButtons from "@/components/ShareButtons";
import { cities, islandDay, islandTime, longDate, nextDay, solarTimes } from "./solar";

type Photo = {
  id: string;
  konum: string | null;
  yukleyen_ad: string | null;
  aciklama: string | null;
};

function ApprovedPhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return;
    const controller = new AbortController();
    void createClient().from("gunbatimi_fotolar")
      .select("id, konum, yukleyen_ad, aciklama")
      .eq("aktif", true).order("olusturulma", { ascending: false }).limit(20)
      .abortSignal(controller.signal)
      .then(({ data }) => {
        if (!controller.signal.aborted && data?.length) setPhotos(data as Photo[]);
      });
    return () => controller.abort();
  }, []);
  if (!photos.length) return null;
  return (
    <section className="mt-9">
      <h2 className="mb-4 font-editorial text-3xl font-bold text-ugavole-text">Okurların gözünden gün batımı</h2>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {photos.map((photo) => (
          <figure key={photo.id}>
            <Image
              src={`/api/media/sunset/${photo.id}`}
              alt={photo.aciklama || photo.konum || "Gün batımı"}
              width={400} height={300} sizes="(max-width: 640px) 100vw, 320px"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-2 break-words text-sm">
              {[photo.konum, photo.aciklama, photo.yukleyen_ad].filter(Boolean).join(" · ")}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function LocalTime({ iso }: { iso: string }) {
  return <time dateTime={iso}>{islandTime(iso)}</time>;
}

export default function GunBatimiClient({ initialNow }: { initialNow: number }) {
  const [now, setNow] = useState(initialNow);
  const [city, setCity] = useState<(typeof cities)[number]>(cities[0]);

  useEffect(() => {
    const update = () => setNow(Date.now());
    const refresh = window.setInterval(update, 10_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(refresh);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const today = islandDay(now);
  const tomorrow = nextDay(today);
  const times = solarTimes(city, today);
  const tomorrowTimes = solarTimes(city, tomorrow);
  const remaining = Math.ceil((Date.parse(times.sunsetISO) - now) / 60_000);
  const hours = Math.floor(remaining / 60);
  const minutes = remaining % 60;
  const countdown = [hours > 0 && hours + " saat", minutes > 0 && minutes + " dakika"].filter(Boolean).join(" ");
  const bearing = times.sunsetBearing;

  return (
    <>
      <p className="mb-5 font-semibold text-ugavole-body">
        <time dateTime={today}>{longDate(today)}</time> · Kıbrıs yerel saati
      </p>
      <section aria-label="Şehre göre güneş saatleri" className="rounded-3xl border border-ugavole-border bg-ugavole-surface p-4 sm:p-7">
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Şehir seç">
          {cities.map((item) => (
            <button
              type="button" key={item.id}
              aria-pressed={item.id === city.id}
              onClick={() => setCity(item)}
              className="min-h-11 rounded-full bg-ugavole-bg px-4 py-2 text-sm font-bold text-ugavole-text hover:ring-1 hover:ring-ugavole-yellow-dark focus-visible:outline-offset-4 aria-pressed:bg-ugavole-yellow aria-pressed:text-black"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="rounded-2xl bg-[#201d19] px-5 py-5 text-white sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div>
            <h2 className="text-sm font-bold">{city.label} · Bugünkü gün batımı</h2>
            <p className="mt-1 text-5xl font-black tabular-nums text-ugavole-yellow sm:text-6xl">
              <LocalTime iso={times.sunsetISO} />
            </p>
          </div>
          <div className="mt-4 leading-7 sm:mt-0 sm:text-right">
            <p className="font-bold">
              {remaining > 0
                ? `Batışa yaklaşık ${countdown} var`
                : "Bugünkü batış saati geçti"}
            </p>
            <p>Yarın gün batımı <LocalTime iso={tomorrowTimes.sunsetISO} /></p>
            <p>Bugün batış yönü {bearing}° · {bearing === 270 ? "Batı" : bearing < 270 ? "Batının güneyi" : "Batının kuzeyi"}</p>
          </div>
        </div>

        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
          {[
            ["Güneşin doğuşu", times.sunriseISO],
            ["Altın saat başlangıcı", times.goldenHourISO],
            ["Alacakaranlık sonu", times.duskISO],
          ].map(([label, iso]) => (
            <div className="flex items-baseline justify-between gap-2 sm:block" key={label}>
              <dt>{label}</dt>
              <dd className="text-lg font-bold tabular-nums text-ugavole-text"><LocalTime iso={iso} /></dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm leading-6">
          Hesap noktası {city.lat}° K, {city.lng}° D. Yön, gerçek kuzeyden saat yönünde ölçülür.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-ugavole-border pt-4">
          <span className="text-sm font-semibold">Şehrin saatini paylaş</span>
          <ShareButtons
            compact
            text={`${city.label} · ${longDate(today)} · Gün batımı ${islandTime(times.sunsetISO)} (Kıbrıs saati)`}
            url="https://ugavole.com/gun-batimi"
          />
        </div>
      </section>

      <table className="mt-9 w-full text-left text-sm tabular-nums sm:text-base">
        <caption className="pb-3 text-left font-editorial text-3xl font-bold text-ugavole-text">
          Beş şehirde gün batımı
        </caption>
        <thead>
          <tr className="border-b-2 border-ugavole-border">
            <th scope="col" className="py-3">Şehir</th>
            <th scope="col" className="text-right">Bugün</th>
            <th scope="col" className="text-right">Yarın</th>
          </tr>
        </thead>
        <tbody>
          {cities.map((item) => (
            <tr key={item.id} className="border-b border-ugavole-border">
              <th scope="row" className="py-3">{item.label}</th>
              <td className="text-right"><LocalTime iso={solarTimes(item, today).sunsetISO} /></td>
              <td className="text-right"><LocalTime iso={solarTimes(item, tomorrow).sunsetISO} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <ApprovedPhotos />
    </>
  );
}
