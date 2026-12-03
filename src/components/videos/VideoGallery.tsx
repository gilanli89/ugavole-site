"use client";

import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import type { ugavoleVideos } from "@/lib/ugavole-videos";

type Video = (typeof ugavoleVideos)[number];

const viewCount = new Intl.NumberFormat("tr-TR");

function VideoPlayer({ video, active, onPlay }: {
  video: Video;
  active: boolean;
  onPlay: () => void;
}) {
  const titleId = `baslik-${video.videoId}`;
  return (
    <article
      id={`video-${video.videoId}`}
      aria-labelledby={titleId}
      className="flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-ugavole-border bg-ugavole-surface text-ugavole-text"
    >
      <div className="relative aspect-video min-h-[200px] w-full overflow-hidden bg-black">
        {active ? (
          <iframe
            title={`${video.title} – YouTube oynatıcısı`}
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&playsinline=1&hl=tr`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            ref={(frame) => { frame?.focus({ preventScroll: true }); }}
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`${video.title} videosunu oynat`}
            aria-describedby="video-oynatici-bilgisi"
            className="group absolute inset-0 grid cursor-pointer place-items-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-ugavole-yellow"
          >
            <Image
              src={video.thumbnail}
              alt=""
              fill
              sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/5" aria-hidden="true" />
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-ugavole-yellow text-black shadow-lg group-hover:bg-[#ffda51] group-focus-visible:ring-4 group-focus-visible:ring-white">
              <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
            </span>
            <span className="absolute right-3 bottom-3 rounded bg-black/85 px-1.5 py-0.5 text-sm font-bold text-white tabular-nums">{video.duration}</span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 id={titleId} className="break-words font-editorial text-2xl font-bold leading-[1.13] tracking-tight">{video.title}</h3>
        <p className="mt-2 text-sm tabular-nums text-ugavole-body">{viewCount.format(video.views)} izlenme</p>
        <div className="mt-auto pt-3">
          <a
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${video.title} videosunu YouTube’da izle`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded text-sm font-bold underline decoration-current/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            YouTube’da izle <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function VideoGallery({ videos }: { videos: readonly Video[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  if (!videos.length) return null;

  return (
    <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <VideoPlayer key={video.videoId} video={video} active={activeId === video.videoId} onPlay={() => setActiveId(video.videoId)} />
      ))}
    </div>
  );
}
