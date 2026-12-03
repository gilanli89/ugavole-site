import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { cornerstoneVideo, ugavoleVideos } from "@/lib/ugavole-videos";

const original = ugavoleVideos.find(({ videoId }) => videoId === cornerstoneVideo.videoId);

export default function CornerstoneVideoCard() {
  return (
    <article id={`video-${cornerstoneVideo.videoId}`} aria-labelledby="cornerstone-video-title" className="scroll-mt-24 overflow-hidden rounded-[22px] border border-black/10 bg-[#1c211f] text-[#fcfaf4] lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <Link href={cornerstoneVideo.path} prefetch={false} aria-label={`${cornerstoneVideo.title} videosunu izle`} className="group relative block aspect-video overflow-hidden bg-black focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-ugavole-yellow">
        <Image src={cornerstoneVideo.thumbnail} alt="" fill preload sizes="(min-width: 1024px) 690px, 100vw" className="object-cover" />
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-linear-to-t from-black/55 to-transparent">
          <span className="grid size-14 place-items-center rounded-full bg-ugavole-yellow text-black shadow-lg group-hover:bg-[#ffda51] sm:size-16"><Play className="ml-1 size-7 fill-current" /></span>
        </span>
        <span className="absolute bottom-3 right-3 rounded bg-black/85 px-2 py-1 text-xs font-bold tabular-nums">{cornerstoneVideo.duration}</span>
      </Link>
      <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-9">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#ffdb55]">Öne çıkan video</p>
        <h2 id="cornerstone-video-title" className="font-editorial text-3xl font-bold leading-tight break-words sm:text-4xl">{cornerstoneVideo.title}</h2>
        <p className="mt-3 text-sm leading-6 text-[#e1e3d9]">Kıbrıs Türkçesini bu kısa videoda dinle; merak ettiğin kelimelerin anlamına sözlükten bak.</p>
        {original && <p className="mt-2 text-sm tabular-nums text-[#e1e3d9]">{new Intl.NumberFormat("tr-TR").format(original.views)} izlenme</p>}
        <Link href={cornerstoneVideo.path} prefetch={false} className="mt-4 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-ugavole-yellow px-4 text-sm font-extrabold text-black transition-colors hover:bg-[#ffda51] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Videoyu izle <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
