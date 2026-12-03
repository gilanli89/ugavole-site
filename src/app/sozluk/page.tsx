import Link from "next/link";
import { isWordDetailSlug, wordDetails, wordDetailSlugs } from "@/lib/sozluk-detail";
import SozlukReadingGuide from "@/components/sozluk/SozlukReadingGuide";
import { serializeJsonLd } from "@/lib/seo";
import SozlukExplorer from "@/components/sozluk/SozlukExplorer";
import { listPublishedDictionaryEntries } from "@/lib/data/dictionary";
import { sozlukData } from "@/lib/sozluk-data";
import { mergeSozlukEntries, sozlukEntrySlug } from "@/lib/sozluk-search";

export default async function SozlukPage() {
  const communityEntries = await listPublishedDictionaryEntries();
  const entries = mergeSozlukEntries(sozlukData, communityEntries);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": "https://ugavole.com/sozluk#sozluk",
    inLanguage: "tr",
    name: "Kıbrıslıca Sözlük",
    description: "Kıbrıs Türkçesi kelimeleri, deyimleri ve gündelik ifadeleri.",
    url: "https://ugavole.com/sozluk",
    hasDefinedTerm: entries.map((entry) => {
      const slug = sozlukEntrySlug(entry);
      return {
        "@type": "DefinedTerm",
        "@id": `https://ugavole.com/sozluk#kelime-${slug}`,
        ...(isWordDetailSlug(slug) ? { url: `https://ugavole.com/sozluk/${slug}` } : {}),
        name: entry.kibrisca,
        description: entry.anlam,
        ...(entry.aliases?.length ? { alternateName: entry.aliases } : {}),
        inDefinedTermSet: { "@id": "https://ugavole.com/sozluk#sozluk" },
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <SozlukExplorer entries={entries.map((entry) => ({ ...entry, references: undefined }))} featured={
        <nav aria-labelledby="sik-aranan-kelimeler" className="mb-5 rounded-xl border border-ugavole-border bg-ugavole-surface px-4 py-3 sm:px-5">
          <h2 id="sik-aranan-kelimeler" className="font-editorial text-xl font-bold text-ugavole-text">Sık aranan kelimeler</h2>
          <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            {wordDetailSlugs.map((slug) => (
              <Link key={slug} href={`/sozluk/${slug}`} className="inline-flex min-h-11 items-center font-bold text-ugavole-text underline decoration-ugavole-yellow decoration-2 underline-offset-4 hover:decoration-current">
                {wordDetails[slug].name} ne demek?
              </Link>
            ))}
          </div>
        </nav>
      }><SozlukReadingGuide /></SozlukExplorer>
    </>
  );
}
