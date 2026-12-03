import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kıbrıslıca Sözlük – Kıbrıs Türkçesi Kelimeleri ve Anlamları",
  description: "Kıbrıs Türkçesi kelimelerini ve Kıbrıs ağzındaki deyimleri örneklerle keşfet. Bondoboksi ve Guello gibi sözcüklerin anlamını alfabetik sözlükte bul.",
  path: "/sozluk",
});

export default function SozlukLayout({ children }: { children: React.ReactNode }) {
  return children;
}
