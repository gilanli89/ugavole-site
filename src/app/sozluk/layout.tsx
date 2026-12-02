import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kıbrıslıca Sözlük – Kıbrıs Türkçesi Kelimeleri ve Anlamları",
  description: "Kıbrıs Türkçesinde duyduğun kelimeleri anlamları ve örnek cümleleriyle bul. Alfabetik sözlüğü gez, üç rastgele kelime öğren ve kısa quizde kendini sına.",
  path: "/sozluk",
});

export default function SozlukLayout({ children }: { children: React.ReactNode }) {
  return children;
}
