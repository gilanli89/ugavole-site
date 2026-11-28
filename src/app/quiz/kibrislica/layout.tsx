import AdBanner from "@/components/AdBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kıbrıslıca Quiz: Ne Kadar Kıbrıslısın? | ugavole",
  description: "15 soruluk Kıbrıslıca kelime testiyle Kıbrıs Türkçesi bilginizi ölçün. Şive, deyim ve gündelik ifadeleri ne kadar biliyorsunuz?",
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
