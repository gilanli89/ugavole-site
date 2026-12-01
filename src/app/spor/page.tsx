import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/news/ArticleCard";
import { fetchSyndicatedNews } from "@/lib/api/news";
import { listPublishedArticles } from "@/lib/data/content";
import { canonicalCategorySlug } from "@/lib/categories";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";
import { ArrowRight, Trophy, Newspaper } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Kıbrıs Spor Haberleri | Maç Sonuçları ve Fikstür",
  description:
    "Kuzey ve Güney Kıbrıs’tan spor haberleri, KTFF AKSA Süper Lig fikstürü, maç sonuçları ve adadaki Avrupa Ligi karşılaşmaları.",
  path: "/spor",
});

const breadcrumb = breadcrumbSchema([
  { name: "Ana Sayfa", url: "https://ugavole.com" },
  { name: "Spor", url: "https://ugavole.com/spor" },
]);

export default async function SporPage() {
  const editorial = (await listPublishedArticles())
    .filter((article) => canonicalCategorySlug(article.category) === "spor");
  const syndicated = editorial.length < 6
    ? (await fetchSyndicatedNews().catch(() => []))
        .filter((article) => canonicalCategorySlug(article.category) === "spor")
        .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
    : [];
  const sporHaberleri = [...editorial, ...syndicated].slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />

      <div className="mb-8">
        <h1 className="text-3xl font-black text-ugavole-text">Kıbrıs Spor Haberleri</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-ugavole-body">
          Kuzey ve Güney Kıbrıs’tan maç sonuçları ve spor haberleri. KTFF Süper Lig fikstürünü ve Kıbrıs takımlarının Avrupa maçlarını takip edin.
        </p>
      </div>

      {sporHaberleri.length > 0 && (
        <section className="mb-10" aria-labelledby="spor-haberleri">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-ugavole-yellow" />
              <h2 id="spor-haberleri" className="text-lg font-black uppercase tracking-wide text-ugavole-text">Spor Haberleri</h2>
            </div>
            <Link href="/kategori/spor" className="inline-flex items-center gap-1 text-sm font-bold text-ugavole-text hover:underline">
              Tüm Kıbrıs spor haberleri <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sporHaberleri.map((article) => <ArticleCard key={article.id} article={article} />)}
          </div>
        </section>
      )}

      {/* Canlı veri kaynağı doğrulanana kadar statik tablo gösterilmez. */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-5">
          <Trophy className="w-5 h-5 text-ugavole-yellow" />
          <h2 className="font-black text-ugavole-text text-lg uppercase tracking-wide">Puan Durumu ve Fikstür</h2>
        </div>

        <div className="bg-ugavole-surface border border-ugavole-border rounded-2xl p-6">
          <p className="font-black text-ugavole-text text-lg">KTFF Süper Lig</p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ugavole-body">
            Lig fikstürü, maç sonuçları ve güncel puan durumu Kıbrıs Türk Futbol Federasyonu’nun resmî sitesinde.
          </p>
          <a
            href="https://ktff.org/ligler/aksa-super-lig-163/fikstur"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-full bg-ugavole-yellow px-4 py-2 text-sm font-black text-black transition-transform hover:scale-[1.02]"
          >
            KTFF Süper Lig fikstürünü gör →
          </a>
        </div>
      </section>

    </div>
  );
}
