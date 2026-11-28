import AdBanner from "@/components/AdBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hangi Şehirlisin?",
  description: "10 soruluk Kıbrıs şehir testi. Lefkoşa mı, Girne mi, Mağusa mı?",
  path: "/quiz/sehir",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AdBanner placement="quiz" eligible className="mx-4 mt-40 sm:mx-auto sm:max-w-[34rem]" />
    </>
  );
}
