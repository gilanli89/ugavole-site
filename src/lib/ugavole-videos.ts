export const ugavoleVideoChannelUrl = "https://www.youtube.com/@uGavoleKbrs";

export const videoRankingDate = "2026-12-02";

export type UgavoleVideo = {
  videoId: string;
  title: string;
  views: number;
  thumbnail: string;
  duration: string;
};

// View counts from the 30 videos in the channel's public uploads playlist
// (including Shorts) on videoRankingDate. Each selected video allows embedding.
// https://www.youtube.com/playlist?list=UUq1SQbWSSIoIOyHRGlRDm4g
export const ugavoleVideos: readonly UgavoleVideo[] = [
  {
    videoId: "CQQqPg3xSmo",
    title: "Kıbrıs Şivesi nasıl konuşulur. En sevdiğin kelime hangisi?",
    views: 609124,
    thumbnail: "/videos/CQQqPg3xSmo.webp",
    duration: "3:25",
  },
  {
    videoId: "PSinC8ZKKoc",
    title: "Kıbrıs Türkçesi Part 2 - Kıbrıs şivesiyle isimler",
    views: 190905,
    thumbnail: "/videos/PSinC8ZKKoc.webp",
    duration: "2:40",
  },
  {
    videoId: "14oaGPuvBMA",
    title: "Orjinal Kadro ile Heceleme Part 5",
    views: 27085,
    thumbnail: "/videos/14oaGPuvBMA.webp",
    duration: "2:29",
  },
  {
    videoId: "vOTgBhii5wI",
    title: "Kıbrıs Gurbet şivesiyle freestyle rap.",
    views: 19519,
    thumbnail: "/videos/vOTgBhii5wI.webp",
    duration: "1:28",
  },
  {
    videoId: "VhC6t2-eXeA",
    title: "15 Kasım F16",
    views: 19149,
    thumbnail: "/videos/VhC6t2-eXeA.webp",
    duration: "0:08",
  },
  {
    videoId: "ss1BqEL6Hpc",
    title: "Kıbrıs Şivesi Nasıl Konuşulur Part 4",
    views: 18813,
    thumbnail: "/videos/ss1BqEL6Hpc.webp",
    duration: "2:02",
  },
];

// Verified against public YouTube watch metadata and oEmbed on 2026-12-03.
// Original public upload by uGavole; playable in an embedded player.
const cornerstoneVideoId = "CQQqPg3xSmo";

export const cornerstoneVideo = {
  videoId: cornerstoneVideoId,
  path: "/videolar/kibris-kelimeleri-kibris-sivesi",
  title: "Kıbrıs kelimeleri ve Kıbrıs şivesi: Dinleyerek öğren",
  description: "Kıbrıs Türkçesi nasıl konuşulur? Ugavole’nin özgün videosunda Kıbrıs şivesini dinle, kelime ve deyimlerin anlamlarına Kıbrıslıca Sözlük’ten bak.",
  originalTitle: "Kıbrıs Şivesi nasıl konuşulur. En sevdiğin kelime hangisi?",
  thumbnail: `/videos/${cornerstoneVideoId}.webp`,
  thumbnailWidth: 1280,
  thumbnailHeight: 720,
  uploadDate: "2019-08-18T03:57:03-07:00",
  duration: "3:25",
  durationSeconds: 205,
  durationIso: "PT3M25S",
  embedUrl: `https://www.youtube-nocookie.com/embed/${cornerstoneVideoId}?playsinline=1`,
  originalUrl: `https://www.youtube.com/watch?v=${cornerstoneVideoId}`,
} as const;

export function ugavoleVideoPath(videoId: string): string {
  return videoId === cornerstoneVideo.videoId ? cornerstoneVideo.path : `/videolar#video-${videoId}`;
}

export const cornerstoneVideoUrl = `https://ugavole.com${cornerstoneVideo.path}`;
export const cornerstoneThumbnailUrl = `https://ugavole.com${cornerstoneVideo.thumbnail}`;

export function cornerstoneVideoSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${cornerstoneVideoUrl}#video`,
    name: cornerstoneVideo.title,
    description: cornerstoneVideo.description,
    url: cornerstoneVideoUrl,
    thumbnailUrl: [cornerstoneThumbnailUrl],
    uploadDate: cornerstoneVideo.uploadDate,
    duration: cornerstoneVideo.durationIso,
    embedUrl: cornerstoneVideo.embedUrl,
    inLanguage: "tr",
    publisher: { "@type": "Organization", name: "ugavole", url: "https://ugavole.com", sameAs: ugavoleVideoChannelUrl },
    mainEntityOfPage: { "@type": "WebPage", "@id": cornerstoneVideoUrl },
  };
}

export function cornerstoneVideoSitemapEntry() {
  return {
    url: cornerstoneVideoUrl,
    videos: [{
      title: cornerstoneVideo.title,
      description: cornerstoneVideo.description,
      thumbnail_loc: cornerstoneThumbnailUrl,
      player_loc: cornerstoneVideo.embedUrl,
      publication_date: cornerstoneVideo.uploadDate,
      duration: cornerstoneVideo.durationSeconds,
    }],
  };
}
