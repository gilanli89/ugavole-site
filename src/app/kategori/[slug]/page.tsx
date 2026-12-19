import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { listPublishedArticles } from "@/lib/data/content";
import { canonicalCategorySlug, EDITORIAL_CATEGORIES, isGeneralCategory } from "@/lib/categories";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";
import { formatEventDates, getWeekendEvents, validateEventCalendar } from "@/lib/events/calendar";
import calendar from "@/lib/events/events.json";
import ArchiveCard from "@/components/news/ArchiveCard";

type Props = { params: Promise<{ slug: string }> };

const MAGAZINE_HEADING = "Kıbrıs Magazin Haberleri";
const MAGAZINE_DESCRIPTION = "Kıbrıs’ta sahneye çıkan sanatçılardan yeni konser duyurularına, adanın magazin gündemini ve bilet bilgilerini takip edin.";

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
      : `Ugavole’de ${name.toLocaleLowerCase("tr-TR")} haberlerini ve ilgili dosyaları keşfedin.`,
    path: `/kategori/${slug}`,
  });
  return published.length ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function KategoriPage({ params }: Props) {
  const { slug, name, published } = await getCategory((await params).slug);
  const articles = published;
  const heading = slug === "magazin" ? MAGAZINE_HEADING : `${name} Haberleri`;

  const market = slug === "magazin"
    ? getWeekendEvents(validateEventCalendar(calendar)).find((event) =>
        event.id === "lefkosagenclik-yeni-yil-pazari-19-20-aralik-2026"
      )
    : undefined;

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
          <p className="mt-3 max-w-2xl leading-7">Kuzey Kıbrıs’ta açık eczane arıyorsan <Link className="font-bold underline underline-offset-4" href="/guncel/eczaneler">bölgelere göre nöbetçi eczanelere</Link> bak. Tarihi ve nöbetin bitiş saatini kontrol et. Sağlık duyurularında hizmetin hangi bölgede verildiğine ve başvuru tarihine dikkat et.</p>
        )}
        {slug === "spor" && <Link className="mt-3 inline-block font-bold underline underline-offset-4" href="/spor">Lig puan durumu, fikstür ve sonuçlar</Link>}
        {slug === "ekonomi" && <Link className="mt-3 inline-block font-bold underline underline-offset-4" href="/guncel/doviz">KKTC Merkez Bankası döviz kurları ve geçerlilik tarihleri</Link>}
        {slug === "gezi" && <Link className="mt-3 inline-block font-bold underline underline-offset-4" href="/harita">Şehre göre rota ve etkinlik seç</Link>}
        {market && (
          <p className="mt-3">
            <Link href={`/etkinlikler#${market.id}`} className="font-bold text-ugavole-text underline underline-offset-4">
              {market.title} · {market.venue} · {formatEventDates(market.startsOn, market.endsOn)}
              {market.startsAt && ` · ${market.startsAt}`}
            </Link>
          </p>
        )}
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
