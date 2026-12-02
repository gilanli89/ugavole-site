import { ExternalLink } from "lucide-react";
import VideoGallery from "@/components/videos/VideoGallery";
import { buildMetadata, serializeJsonLd } from "@/lib/seo";
import { ugavoleVideoChannelUrl, ugavoleVideos, videoRankingDate } from "@/lib/ugavole-videos";

const path = "/videolar";
const title = "Ugavole Videoları";
const description = "Ugavole’nin YouTube kanalında en çok izlenen videoları keşfet ve siteden ayrılmadan izle.";
const pageUrl = `https://ugavole.com${path}`;
const rankingDate = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" })
  .format(new Date(`${videoRankingDate}T12:00:00Z`));

export const metadata = buildMetadata({ title, description, path, ogImage: ugavoleVideos[0]?.thumbnail });

export default function VideosPage() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: pageUrl,
    inLanguage: "tr",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ugavoleVideos.map((video, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: video.title,
        url: `${pageUrl}#video-${video.videoId}`,
      })),
    },
  };
  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-7 pb-16 sm:px-7 sm:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collection) }} />
      <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="max-w-3xl">
          <h1 className="font-editorial text-[clamp(2.8rem,6vw,4.7rem)] leading-none font-bold tracking-[-0.045em] text-ugavole-text">{title}</h1>
          <p className="mt-3 leading-7 text-ugavole-body">
            YouTube kanalımızın en çok izlenen videoları. İzlenme sayıları <time dateTime={videoRankingDate}>{rankingDate}</time> tarihine aittir.
          </p>
        </div>
        <a
          href={ugavoleVideoChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ugavole-border bg-ugavole-surface px-4 py-2 text-sm font-bold text-ugavole-text hover:border-ugavole-text focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          YouTube kanalımız <ExternalLink size={16} aria-hidden="true" />
        </a>
      </header>
      <VideoGallery videos={ugavoleVideos} />
      <p id="video-oynatici-bilgisi" className="mt-5 text-sm text-ugavole-body">Bir videoyu oynattığında YouTube oynatıcısı yüklenir.</p>
    </div>
  );
}
