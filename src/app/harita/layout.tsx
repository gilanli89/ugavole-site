import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kıbrıs rehber haritası | Beş şehirde rotalar ve etkinlikler",
  description: "Lefkoşa, Girne, Gazimağusa, Güzelyurt ve İskele için gezi notlarını, ulaşım seçeneklerini ve yaklaşan etkinlikleri haritadan seç.",
  path: "/harita",
});

export default function HaritaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
