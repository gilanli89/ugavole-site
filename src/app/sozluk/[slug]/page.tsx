import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";
import { sozlukData } from "@/lib/sozluk-data";
import { isWordDetailSlug, wordDetails, wordDetailSlugs } from "@/lib/sozluk-detail";
import { sozlukEntrySlug } from "@/lib/sozluk-search";

const base = "https://ugavole.com";
const link = "font-bold underline decoration-ugavole-yellow decoration-2 underline-offset-4 hover:decoration-current";
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return wordDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!isWordDetailSlug(slug)) notFound();
  const detail = wordDetails[slug];
  return buildMetadata({
    title: `${detail.name} ne demek? Kıbrıs Türkçesi`,
    description: detail.description,
    path: `/sozluk/${slug}`,
  });
}

export default async function WordPage({ params }: Props) {
  const { slug } = await params;
  if (!isWordDetailSlug(slug)) notFound();
  const detail = wordDetails[slug];
  const entry = sozlukData.find((item) => sozlukEntrySlug(item) === slug);
  if (!entry) notFound();
  const url = `${base}/sozluk/${slug}`;
  const comparisonSlug = sozlukEntrySlug({ kibrisca: detail.compare });
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      "@id": `${base}/sozluk#kelime-${slug}`,
      name: entry.kibrisca,
      description: detail.intro,
      url,
      inDefinedTermSet: { "@id": `${base}/sozluk#sozluk` },
    },
    breadcrumbSchema([
      { name: "Ana Sayfa", url: base },
      { name: "Kıbrıslıca Sözlük", url: `${base}/sozluk` },
      { name: detail.name, url },
    ]),
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {schema.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(item) }} />
      ))}
      <Link href="/sozluk" className="mb-5 inline-flex min-h-10 items-center gap-2 font-bold text-ugavole-body hover:underline">
        <ArrowLeft aria-hidden="true" size={17} /> Kıbrıslıca Sözlük
      </Link>
      <article className="rounded-3xl border border-ugavole-border bg-ugavole-surface px-5 py-7 text-ugavole-body sm:p-9">
        <p className="mb-3 inline-flex rounded-full bg-ugavole-yellow/20 px-3 py-1 text-xs font-extrabold text-ugavole-text">Kıbrıs Türkçesi · Argo</p>
        <h1 className="mb-5 font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">{detail.name} ne demek?</h1>
        <div className="editorial-prose">
          <p>{detail.intro}</p>
          <h2>{detail.usageHeading}</h2>
          <p>{detail.note}</p>
          <h2>{detail.contrastHeading}</h2>
          <p>
            <Link href={`/sozluk#kelime-${comparisonSlug}`}>{detail.compare}</Link>{" "}
            {detail.contrast}
          </p>
          <h2>Kelime nerede kayda geçmiş?</h2>
          <p>{detail.record}</p>
          <ul>
            {entry.references?.map((source) => (
              <li key={source.url}><a href={source.url}>{source.label}</a></li>
            ))}
          </ul>
        </div>
        <nav aria-label="Sözlükte başka kelimeler" className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-ugavole-border pt-5">
          <Link href={`/sozluk#kelime-${slug}`} className={link}>Sözlükte bu maddeyi göster</Link>
          <Link href={`/sozluk/${detail.related}`} className={link}>{wordDetails[detail.related].name} ne demek?</Link>
          <Link href={`/quiz/kibrislica?kelimeler=${slug},${comparisonSlug},${detail.related}`} prefetch={false} className={link}>Üç kelimeyle kendini sına</Link>
          <Link href="/sozluk#kelime-oner" className={link}>Eksik kelime öner</Link>
        </nav>
      </article>
    </div>
  );
}
