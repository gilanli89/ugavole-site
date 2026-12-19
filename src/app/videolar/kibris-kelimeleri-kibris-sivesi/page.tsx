import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";
import { cornerstoneThumbnailUrl, cornerstoneVideo, cornerstoneVideoSchema, cornerstoneVideoUrl } from "@/lib/ugavole-videos";

const { title, description, path, thumbnail, duration, embedUrl, originalUrl, originalTitle, uploadDate } = cornerstoneVideo;
const baseMetadata = buildMetadata({ title, description, path, ogImage: thumbnail });

export const metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [{ url: cornerstoneThumbnailUrl, width: cornerstoneVideo.thumbnailWidth, height: cornerstoneVideo.thumbnailHeight, alt: title }],
  },
};

const resources = [
  { href: "/sozluk", label: "Kıbrıslıca Sözlük", detail: "Kıbrıs kelimelerinin anlamlarını, deyimleri ve örnek cümleleri keşfet." },
  { href: "/haber/kibris-agzinda-gunluk-hayati-kurtaran-15-ifade", label: "Gündelik Kıbrıs ifadeleri", detail: "Selamlaşırken ve sohbet ederken duyabileceğin 15 ifadeye göz at." },
  { href: "/quiz/kibrislica", label: "Kıbrıslıca kelime oyunu", detail: "Kelimelerin anlamını tahmin et ve kendini dene." },
];

export default function CyprusWordsWatchPage() {
  const schemas = [cornerstoneVideoSchema(), breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Videolar", url: "https://ugavole.com/videolar" },
    { name: title, url: cornerstoneVideoUrl },
  ])];

  return (
    <article className="mx-auto max-w-[960px] px-4 pb-16 pt-5 sm:px-7 sm:pt-8">
      {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />)}
      <Link href="/videolar" className="mb-3 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-ugavole-body underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
        <ArrowLeft aria-hidden="true" className="size-4" /> Videolar
      </Link>
      <h1 className="mb-4 font-editorial text-[clamp(2rem,5vw,3.7rem)] font-bold leading-[1.06] tracking-tight text-ugavole-text">{title}</h1>
      <div className="aspect-video min-h-[200px] w-full overflow-hidden rounded-xl bg-black sm:rounded-2xl">
        <iframe
          src={embedUrl}
          title={`${title} – YouTube oynatıcısı`}
          width="1280"
          height="720"
          loading="lazy"
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="block h-full w-full border-0"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 border-b border-ugavole-border pb-3 pt-2 text-sm text-ugavole-muted">
        <p>{duration} · <time dateTime={uploadDate}>18 Ağustos 2019</time> · uGavole</p>
        <a href={originalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-ugavole-text underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
          YouTube’da izle <ExternalLink aria-hidden="true" className="size-4" />
        </a>
        <p className="basis-full text-xs leading-5">Oynatıcı YouTube tarafından sağlanır. <a href="https://policies.google.com/privacy?hl=tr" className="underline underline-offset-2">Gizlilik bilgileri</a></p>
      </div>
      <section aria-labelledby="video-overview" className="mt-7 max-w-3xl">
        <h2 id="video-overview" className="font-editorial text-2xl font-bold text-ugavole-text">Video hakkında</h2>
        <p className="mt-2 leading-7 text-ugavole-body">Ugavole’nin “{originalTitle}” videosu, kanalın açıklamasında Heceleme Part 1 olarak da geçiyor. Hoşuna giden bir ifade duyarsan sözlükte anlamını ve örnek cümlesini bulabilirsin.</p>
      </section>
      <section aria-labelledby="word-exercise" className="mt-7 max-w-3xl text-ugavole-body">
        <h2 className="font-editorial text-2xl font-bold text-ugavole-text" id="word-exercise">Dinledikten sonra üç kelimeyi dene</h2>
        <p className="my-3 leading-7">Sözlükten seçtiğimiz bu alıştırmada boşluklara gusbo, bullim ve pirilli geliyor. Cümleye hangi kelimenin uyduğunu tahmin et, sonra cevabı aç.</p>
        {[
          ["Bilyelerimi aldım, avluda … oynayalım.", "Pirilli", "Hem miskete hem de onunla oynanan oyuna denir.", "pirilli"],
          ["… bir kahve de sana yapayım mı?", "Bullim", "Başta birine sesleniyorsun. Burada anlamı “canım”.", "bullim"],
          ["Toprağı önce … ile gevşet, sonra kürekle al.", "Gusbo", "Sert zemini kırmak için kullanılan kazma. Guspo diye de duyabilirsin.", "gusbo"],
        ].map(([sentence,word,detail,slug]) => (
          <details className="border-t border-ugavole-border py-3" key={slug}>
            <summary className="cursor-pointer font-semibold">{sentence}</summary>
            <p className="mt-2 leading-7"><Link href={`/sozluk#kelime-${slug}`} className="font-bold underline underline-offset-4">{word}</Link> · {detail}</p>
          </details>
        ))}
        <Link href="/quiz/kibrislica?kelimeler=pirilli,bullim,gusbo" className="mt-3 inline-block font-bold underline underline-offset-4">Bu üç kelimeyi oyunda hatırla</Link>
      </section>
      <section aria-labelledby="video-more" className="mt-7 rounded-2xl border border-ugavole-border bg-ugavole-surface p-4 sm:p-6">
        <h2 id="video-more" className="flex items-center gap-2 font-editorial text-2xl font-bold text-ugavole-text"><BookOpen aria-hidden="true" className="size-5 shrink-0 text-ugavole-yellow-dark" /> Kıbrıs Türkçesini keşfet</h2>
        <ul className="mt-2 divide-y divide-ugavole-border">
          {resources.map(({ href, label, detail }) => (
            <li key={href}><Link href={href} prefetch={false} className="group flex min-h-14 items-center justify-between gap-3 rounded-sm py-3 text-ugavole-text focus-visible:outline-2 focus-visible:outline-offset-2">
              <span><span className="block font-bold underline-offset-4 group-hover:underline">{label}</span><span className="mt-1 block text-sm leading-5 text-ugavole-muted">{detail}</span></span><ArrowRight className="size-5 shrink-0 text-ugavole-yellow-dark" aria-hidden="true" />
            </Link></li>
          ))}
        </ul>
      </section>
    </article>
  );
}
