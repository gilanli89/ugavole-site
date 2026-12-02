import AdBanner from "@/components/AdBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kıbrıslıca kelime testi",
  description: "Kıbrıs Türkçesini ne kadar biliyorsun? 15 soruluk kelime testini çöz veya sözlükte keşfettiğin kelimelerle kısa bir hatırlama turu oyna.",
  path: "/quiz/kibrislica",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AdBanner placement="quiz" eligible className="mx-4 mt-40 sm:mx-auto sm:max-w-[34rem]" />
    </>
  );
}
