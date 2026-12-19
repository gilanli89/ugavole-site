import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kıbrıslıca kelime testi",
  description: "Kıbrıs Türkçesini ne kadar biliyorsun? 15 soruluk kelime testini çöz veya sözlükte keşfettiğin kelimelerle kısa bir hatırlama turu oyna.",
  path: "/quiz/kibrislica",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
