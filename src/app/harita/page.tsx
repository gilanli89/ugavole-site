import Link from "next/link";
import { KKTC_CITIES } from "@/lib/api/weather";
import { cityGuides, nearbySchedule } from "@/lib/content/city-guides";
import { formatEventDates, getCurrentEvents, validateEventCalendar } from "@/lib/events/calendar";
import calendar from "@/lib/events/events.json";
import CityMap from "./CityMap";

export const revalidate = 300;
const link = "font-bold underline decoration-ugavole-yellow-dark underline-offset-4";
const points = KKTC_CITIES.filter(city=>Object.hasOwn(cityGuides, city.id));

export default function HaritaPage() {
  const events = getCurrentEvents(validateEventCalendar(calendar));
  return (
    <div className="mx-auto max-w-5xl px-4 py-9 sm:px-6">
      <h1 className="font-editorial text-4xl font-bold tracking-tight sm:text-5xl">Kıbrıs rehber haritası</h1>
      <p className="my-4 max-w-2xl leading-7 text-ugavole-body">
        Girne’den köylere mi, Mağusa’da surlara mı? Bir şehir seç, gezi notlarına ve o bölgenin programına geç.
        İşaretler yaklaşık şehir merkezlerini gösteriyor. Etkinliğin açık adresi ve kaynak bağlantısı takvimde.
      </p>
      <nav aria-label="Şehir rehberleri" className="flex flex-wrap gap-2">
        {points.map(city=><a key={city.id} href={`#${city.id}`} className="rounded-full border border-ugavole-border bg-ugavole-surface px-4 py-2.5 text-sm font-bold hover:border-ugavole-yellow-dark">{city.name}</a>)}
      </nav>
      <CityMap cities={points} />
      <div className="grid gap-5 md:grid-cols-2">
        {points.map(city=>{
          const guide = cityGuides[city.id as keyof typeof cityGuides];
          const program = nearbySchedule(events, city.name);
          return (
            <section key={city.id} id={city.id} className="scroll-mt-24 rounded-2xl border border-ugavole-border bg-ugavole-surface p-5 target:ring-2 target:ring-ugavole-yellow-dark">
              <h2 className="font-editorial text-3xl font-bold">{city.name}</h2>
              <p className="my-3 leading-7 text-ugavole-body">{guide.tip}</p>
              <Link className={link} href={`/haber/${guide.slug}`}>{guide.title}</Link>
              {program.length>0 && <>
                <h3 className="mb-2 mt-5 text-sm font-bold">Şehir ve çevresinde takvimden seçtiklerimiz</h3>
                <ul className="divide-y divide-ugavole-border">
                  {program.map(event=><li key={event.id} className="py-2 text-sm leading-6">
                    <Link href={`/etkinlikler#${event.id}`} className={link}>{event.title}</Link>
                    <span className="block text-ugavole-body">{event.venue} · {formatEventDates(event.startsOn,event.endsOn)}</span>
                  </li>)}
                </ul>
              </>}
            </section>
          );
        })}
        <section className="rounded-2xl bg-ugavole-surface-2 p-5">
          <h2 className="font-editorial text-3xl font-bold">Yola çıkmadan</h2>
          <ul className="mt-3 space-y-3 text-ugavole-body">
            <li><Link href="/haber/ercan-havalimani-otobus-saatleri-kibhas" className={link}>Ercan servisinin durak ve saatleri</Link></li>
            <li><Link href="/haber/kibris-demiryolu-duraklari-haritasi" className={link}>Kıbrıs Demiryolu’nun on durağı</Link></li>
            <li><Link href="/guncel/hava-durumu" className={link}>Beş şehrin hava tahmini</Link></li>
            <li><Link href="/gun-batimi" className={link}>Gün batımı saati</Link></li>
            <li><Link href="/etkinlikler" className={link}>Adanın tüm etkinlik takvimi</Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
