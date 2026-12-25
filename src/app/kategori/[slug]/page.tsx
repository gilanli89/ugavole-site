import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { listPublishedArticles } from "@/lib/data/content";
import { canonicalCategorySlug, EDITORIAL_CATEGORIES, isGeneralCategory } from "@/lib/categories";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";
import { validateEventCalendar } from "@/lib/events/calendar";
import { weekendMusic } from "@/lib/events/weekend-music";
import { formatCyprusDay } from "@/lib/guncel";
import calendar from "@/lib/events/events.json";
import ArchiveCard from "@/components/news/ArchiveCard";

type Props = { params: Promise<{ slug: string }> };

const MAGAZINE_HEADING = "Kıbrıs Magazin Haberleri";
const MAGAZINE_DESCRIPTION = "Kıbrıs’ta sahneye çıkan sanatçılardan yeni konser duyurularına, adanın magazin gündemini ve bilet bilgilerini takip edin.";
const HEALTH_DESCRIPTION = "Kuzey Kıbrıs’ta bölgenize göre nöbetçi eczaneyi bulun, adres ve telefonla çağrı saatlerini kontrol edin. Yerel sağlık duyurularını okuyun.";

const getCategory = cache(async (requestedSlug: string) => {
  const slug = canonicalCategorySlug(requestedSlug);
  if (isGeneralCategory(slug)) permanentRedirect("/haberler");

  const articles = await listPublishedArticles();
  const published = articles.filter((article) => canonicalCategorySlug(article.category) === slug);
  const name = EDITORIAL_CATEGORIES.find((category) => category.slug === slug)?.label ?? published[0]?.category;
  if (!name) notFound();
  if (requestedSlug !== slug) permanentRedirect(`/kategori/${slug}`);

  return { slug, name, published };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, name, published } = await getCategory((await params).slug);
  const metadata = buildMetadata({
    title: slug === "magazin" ? `${MAGAZINE_HEADING} ve Konser Gündemi` : `${name} Haberleri`,
    description: slug === "magazin"
      ? MAGAZINE_DESCRIPTION
      : slug === "saglik" ? HEALTH_DESCRIPTION
      : `Ugavole’de ${name.toLocaleLowerCase("tr-TR")} haberlerini ve ilgili dosyaları keşfedin.`,
    path: `/kategori/${slug}`,
  });
  return published.length ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

async function WeekendProgram() {
  await connection();
  const picks = weekendMusic(validateEventCalendar(calendar));
  if (!picks.length) return null;
  return (
    <section className="mt-6" aria-labelledby="hafta-sonu-muzik">
      <h2 id="hafta-sonu-muzik" className="font-editorial text-2xl font-bold">Hafta sonu müzik programı</h2>
      <p className="mt-1 text-sm text-ugavole-muted">Saatler Kıbrıs yerel saatiyle. Program ve bilet bilgileri için etkinliği seç.</p>
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
        {picks.map((event) => (
          <li key={event.id} className="border-t border-ugavole-border py-3">
            <time dateTime={`${event.startsOn}T${event.startsAt}`} className="text-sm font-bold text-ugavole-body">
              {formatCyprusDay(event.startsOn, { day: "numeric", month: "long", weekday: "long" })} · {event.startsAt}
            </time>
            <Link href={`/etkinlikler#${event.id}`} className="mt-1 block font-bold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-4 hover:decoration-2">
              {event.title}
            </Link>
            <p className="mt-1 text-sm text-ugavole-body">{event.venue} · {event.location}</p>
            {event.scheduleNote && <p className="mt-1 text-sm text-ugavole-muted">{event.scheduleNote}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function KategoriPage({ params }: Props) {
  const { slug, name, published } = await getCategory((await params).slug);
  const articles = published;
  const heading = slug === "magazin" ? MAGAZINE_HEADING : `${name} Haberleri`;

  const schema = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: heading, url: `https://ugavole.com/kategori/${slug}` },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-ugavole-text">{heading}</h1>
        {slug === "magazin" ? (
          <p className="mt-2 max-w-2xl leading-relaxed text-ugavole-body">{MAGAZINE_DESCRIPTION}</p>
        ) : (
          <p className="text-ugavole-muted mt-1">Ugavole arşivinde {articles.length} yazı</p>
        )}
        {slug === "saglik" && (
          <section className="mt-4 max-w-2xl space-y-2 leading-7" aria-labelledby="eczane-bul">
            <h2 id="eczane-bul" className="font-editorial text-2xl font-bold">Bu akşam hangi eczane nöbetçi?</h2>
            <p>
              <Link className="font-bold underline underline-offset-4" href="/guncel/eczaneler">Kuzey Kıbrıs nöbetçi eczane listesinde</Link>{" "}
              bulunduğun bölgeyi seç. Eczanenin adresini ve nöbetin bitiş saatini kontrol et.
              “Telefonla çağrı” saatinde gideceksen karttaki numaraya dokunup önce eczaneyi ara.
            </p>
            <p>Gece yarısını geçtiysen açık bıraktığın listeyi yenile. Başlıktaki tarihin Kıbrıs’ta yeni güne ait olduğundan emin ol.</p>
          </section>
        )}
        {slug === "spor" && <Link className="mt-3 inline-block font-bold underline underline-offset-4" href="/spor">Lig puan durumu, fikstür ve sonuçlar</Link>}
        {slug === "ekonomi" && <Link className="mt-3 inline-block font-bold underline underline-offset-4" href="/guncel/doviz">KKTC Merkez Bankası döviz kurları ve geçerlilik tarihleri</Link>}
        {slug === "gezi" && <Link className="mt-3 inline-block font-bold underline underline-offset-4" href="/harita">Şehre göre rota ve etkinlik seç</Link>}
        {slug === "magazin" && <WeekendProgram />}
        {(["kultur", "yasam", "magazin"] as const).some((category) => category === slug) && (
          <Link href="/etkinlikler" className="mt-2 inline-block text-sm font-bold text-ugavole-text underline underline-offset-4">
            Kıbrıs etkinlik takvimi: bu hafta sonu ve yaklaşanlar
          </Link>
        )}
      </div>

      <nav aria-label="Haber kategorileri" className="mb-8 flex flex-wrap gap-2">
        {EDITORIAL_CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            href={`/kategori/${category.slug}`}
            aria-current={category.slug === slug ? "page" : undefined}
            className="rounded-full border border-ugavole-border px-3 py-1.5 text-xs font-bold text-ugavole-body hover:border-ugavole-yellow aria-[current=page]:border-ugavole-yellow aria-[current=page]:bg-ugavole-yellow aria-[current=page]:text-black"
          >
            {category.label}
          </Link>
        ))}
      </nav>

      {articles.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p>Bu kategoride henüz haber yok.</p>
          <Link href="/haberler" className="mt-3 inline-block text-sm font-bold text-ugavole-text underline underline-offset-4">Son haberlere dön</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article) => (
            <ArchiveCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
