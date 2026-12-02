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
    hasDefinedTerm: entries.map((entry) => ({
      "@type": "DefinedTerm",
      "@id": `https://ugavole.com/sozluk#kelime-${sozlukEntrySlug(entry)}`,
      name: entry.kibrisca,
      description: entry.anlam,
      ...(entry.aliases?.length ? { alternateName: entry.aliases } : {}),
      inDefinedTermSet: { "@id": "https://ugavole.com/sozluk#sozluk" },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <SozlukExplorer entries={entries}><SozlukReadingGuide /></SozlukExplorer>
    </>
  );
}
