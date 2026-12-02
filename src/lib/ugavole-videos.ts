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
