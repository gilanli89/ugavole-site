import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listPublishedArticles } from "@/lib/data/content";
import { EDITORIAL_CATEGORIES } from "@/lib/categories";
import { ARCHIVE_PAGE_SIZE, archivePath, categoryCount, searchArchive } from "@/lib/content/archive";
import { buildMetadata } from "@/lib/seo";
import ArchiveCard from "@/components/news/ArchiveCard";

type Props = { searchParams: Promise<{ q?: string | string[]; sayfa?: string | string[] }> };
async function options(params: Props["searchParams"]) {
  const { q, sayfa = "1" } = await params;
  if (Array.isArray(q) || typeof sayfa !== "string" || !/^[1-9]\d{0,3}$/.test(sayfa)) notFound();
  return { query: (q || "").trim().slice(0, 100), page: Number(sayfa) };
}

export async function generateMetadata({searchParams}: Props): Promise<Metadata> {
  const {query, page} = await options(searchParams);
  const metadata = buildMetadata({
    title: query ? "Arşivde ara" : `Kıbrıs haberleri ve yerel rehberler${page > 1 ? " · Sayfa " + page : ""}`,
    description: "Ugavole haber arşivinde şehir, etkinlik veya konu ara. Kıbrıs’tan haberleri, yemek kültürünü, gezi rotalarını ve yerel dosyaları yayın tarihleriyle incele.",
    path: query ? "/haberler" : archivePath(page),
  });
  return query ? {...metadata, robots: {index: false, follow: true}} : metadata;
}

export default async function HaberlerPage({searchParams}: Props) {
  const {query, page} = await options(searchParams);
  const articles = await listPublishedArticles();
  const counts = categoryCount(articles);
  const found = searchArchive(articles, query);
  const pages = Math.ceil(found.length / ARCHIVE_PAGE_SIZE);
  if (page > Math.max(pages, 1)) notFound();
  const results = found.slice((page-1)*ARCHIVE_PAGE_SIZE, page*ARCHIVE_PAGE_SIZE);
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-9 sm:px-6 sm:py-12">
      <h1 className="font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-6xl">Kıbrıs haberleri ve rehberleri</h1>
      <p className="mt-3 max-w-2xl leading-7 text-ugavole-body">
        Arşivdeki tarihler yazının yayımlandığı günü gösterir. Bir yere gitmeyi planlıyorsan{" "}
        <Link href="/etkinlikler" className="font-bold underline underline-offset-4">güncel etkinlik takvimine</Link> bak.
      </p>
      <form action="/haberler" role="search" className="my-6 flex max-w-xl gap-2">
        <input name="q" type="search" aria-label="Ugavole arşivinde ara" maxLength={100} defaultValue={query} key={query} placeholder="Örneğin Girne, hellim, KIBHAS" className="min-w-0 flex-1 rounded-xl border border-ugavole-border bg-ugavole-surface px-3 py-3 text-ugavole-text" />
        <button className="rounded-xl bg-ugavole-yellow px-5 font-bold text-black">Ara</button>
      </form>
      <nav className="flex flex-wrap gap-2" aria-label="Konular">
        {EDITORIAL_CATEGORIES.filter(c=>counts.has(c.slug)).map(c=>(
          <Link key={c.slug} prefetch={false} href={`/kategori/${c.slug}`} className="rounded-full border border-ugavole-border px-3 py-2 text-sm font-semibold text-ugavole-body hover:border-ugavole-yellow-dark">{c.label}</Link>
        ))}
      </nav>
      <div className="mb-6 mt-9 flex flex-wrap items-baseline justify-between gap-3 border-b border-ugavole-border pb-3">
        <p className="min-w-0 break-words text-lg font-bold text-ugavole-text">{query ? `“${query}” için ${found.length} sonuç` : page === 1 ? "Son yayınlar" : "Arşiv · " + page + ". sayfa"}</p>
        {query && <Link href="/haberler" className="text-sm font-semibold underline underline-offset-4">Tüm yazıları göster</Link>}
      </div>
      {results.length ? <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {results.map(article=><ArchiveCard article={article} key={article.slug} />)}
      </div> : <p>Bu aramayla eşleşen yazı bulamadık. Şehir adını tek başına yazmayı dene veya <Link className="underline" href="/sozluk">Kıbrıslıca Sözlük’te</Link> kelime ara.</p>}
      {pages > 1 && <nav aria-label="Arşiv sayfaları" className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-page)<=2).map(n=>(
          <Link key={n} prefetch={false} href={archivePath(n,query)} aria-label={`${n}. sayfa`} aria-current={n===page?"page":undefined} className="grid size-11 place-items-center rounded-full border border-ugavole-border font-bold hover:border-ugavole-yellow-dark aria-[current=page]:bg-ugavole-yellow aria-[current=page]:text-black">{n}</Link>
        ))}
      </nav>}
    </div>
  );
}
