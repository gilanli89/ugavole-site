import AdBanner from "@/components/AdBanner";
import CukurRallisi from "@/components/games/cukur-rallisi/CukurRallisi";
import { buildMetadata } from "@/lib/seo";
import "@fontsource/barlow-condensed/latin-900-italic.css";
import "@fontsource/barlow-condensed/latin-ext-900-italic.css";

export const metadata = buildMetadata({
  title: "Çukur Rallisi 3D | Girne’den Lefkoşa’ya yarış",
  description:
    "Girne’den Lefkoşa’ya 30 km. Çukurları atlat, gizli radarlara yakalanmadan süre yap. Telefonda veya bilgisayarda tek başına oyna ya da arkadaşınla canlı yarış.",
  path: "/oyunlar",
  ogImage: "/oyunlar/cukur-rallisi/ralli-5.jpg",
});

export default function GamesPage() {
  return (
    <>
      <CukurRallisi />
      {/* A slot loaded in landscape may retain its original width. Keep
          that width local to the slot when a phone rotates back. */}
      <AdBanner
        placement="game"
        eligible
        className="mx-auto mt-40 max-w-3xl overflow-x-auto"
      />
    </>
  );
}
