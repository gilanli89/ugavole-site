import type { Metadata } from "next";
import BreakingTicker from "@/components/layout/BreakingTicker";
import BuzzFeed from "@/components/news/BuzzFeed";
import AdBanner from "@/components/AdBanner";
import WeatherWidget from "@/components/widgets/WeatherWidget";
import ExchangeWidget from "@/components/widgets/ExchangeWidget";
import PharmacyWidget from "@/components/widgets/PharmacyWidget";
import HeadlinesPanel from "@/components/news/HeadlinesPanel";
import { listEditorialNewsPage } from "@/lib/data/news-list";
import { Sparkles } from "lucide-react";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Haberler",
  description: "Kıbrıs gündemi ve Ugavole editörlerinin hazırladığı teknoloji, bilim, sağlık, spor, yemek ve magazin içerikleri.",
};

export default async function HaberlerPage() {
  const initialPage = await listEditorialNewsPage();

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-11">
      <BreakingTicker />

      <div className="mb-8 mt-7 max-w-3xl">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ugavole-yellow-dark"><Sparkles className="h-4 w-4" /> Ada gündemi</p>
        <h1 className="font-editorial text-5xl font-bold leading-none tracking-[-0.035em] text-ugavole-text sm:text-6xl">Son haberler</h1>
        <p className="mt-3 text-sm font-medium text-ugavole-muted sm:text-base">Kıbrıs&apos;tan gündem ve Ugavole editörlerinin hazırladığı teknoloji, bilim, sağlık, spor, yemek ve magazin içerikleri.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sol: Haber akışı */}
        <div className="lg:col-span-2">
          <BuzzFeed initialPage={initialPage} />
        </div>

        {/* Sağ: Sidebar */}
        <div className="space-y-5">
          <HeadlinesPanel />
          <AdBanner className="rounded-xl" />
          <WeatherWidget />
          <ExchangeWidget />
          <PharmacyWidget />
        </div>
      </div>
    </div>
  );
}
