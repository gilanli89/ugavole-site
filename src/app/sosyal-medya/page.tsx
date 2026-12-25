import Link from "next/link";
import type { Metadata } from "next";
import FollowUgavoleIcon from "@/components/layout/FollowUgavoleIcon";
import { socialProfiles } from "@/lib/social-profiles";
import { buildMetadata, breadcrumbSchema, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sosyal Medya",
  description: "Ugavole'nin doğrulanmış sosyal medya hesapları ve yayın kanalları.",
  path: "/sosyal-medya",
});

const HESAPLAR = [
  {
    id: "instagram",
    aciklama: "Kıbrıs'tan fotoğraflar, reels ve günlük içerikler",
    renk: "#E1306C",
    bg: "bg-[#E1306C]/10 hover:bg-[#E1306C]/20 dark:bg-[#E1306C]/10 dark:hover:bg-[#E1306C]/20",
    border: "border-[#E1306C]/30 hover:border-[#E1306C]",
  },
  {
    id: "youtube",
    aciklama: "Kıbrıs’tan skeçler, sokak röportajları ve videolar",
    renk: "#FF0000",
    bg: "bg-[#FF0000]/10 hover:bg-[#FF0000]/20 dark:bg-[#FF0000]/10 dark:hover:bg-[#FF0000]/20",
    border: "border-[#FF0000]/30 hover:border-[#FF0000]",
  },
  {
    id: "facebook",
    aciklama: "Haberler, etkinlikler ve Kıbrıs topluluğu",
    renk: "#1877F2",
    bg: "bg-[#1877F2]/10 hover:bg-[#1877F2]/20 dark:bg-[#1877F2]/10 dark:hover:bg-[#1877F2]/20",
    border: "border-[#1877F2]/30 hover:border-[#1877F2]",
  },
  {
    id: "x",
    aciklama: "Anlık haberler, tartışmalar ve Kıbrıs gündemi",
    renk: "#000000",
    bg: "bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10",
    border: "border-black/20 hover:border-black dark:border-white/20 dark:hover:border-white",
  },
  {
    id: "tiktok",
    aciklama: "Ugavole’nin kısa videoları için resmî TikTok hesabı",
    renk: "#078477",
    bg: "bg-[#25F4EE]/10 hover:bg-[#25F4EE]/20",
    border: "border-[#078477]/35 hover:border-[#078477]",
  },
] as const;

export default function SosyalMedyaPage() {
  const schema = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Sosyal Medya", url: "https://ugavole.com/sosyal-medya" },
  ]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />

      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-ugavole-text mb-2">Bizi Takip Et</h1>
        <p className="text-ugavole-muted">
          Ugavole’nin resmi hesaplarından adadan haberleri ve yeni videoları takip edebilirsin.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {HESAPLAR.map((h) => {
          const profile = socialProfiles[h.id];
          if (!profile.url) return null;
          return (
            <a
              key={h.id}
              href={profile.url}
              target="_blank"
              rel="me noopener noreferrer"
              className={`group flex items-center gap-5 rounded-2xl border p-6 transition-all ${h.bg} ${h.border}`}
              style={{ color: h.renk }}
            >
              <div className="flex-shrink-0"><FollowUgavoleIcon platform={h.id} className="size-8" /></div>
              <div className="min-w-0">
                <p className="font-black text-ugavole-text text-base group-hover:underline">{profile.label}</p>
                <p className="text-sm font-bold text-ugavole-body">{profile.handle}</p>
                <p className="text-ugavole-muted text-xs mt-1 leading-snug">{h.aciklama}</p>
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-12 bg-ugavole-surface border border-ugavole-border rounded-2xl p-6 text-center">
        <p className="font-black text-ugavole-text text-lg mb-2">Haber Paylaş</p>
        <p className="text-ugavole-muted text-sm mb-4">
          Kıbrıs&apos;tan önemli bir gelişme mi var? Editör incelemesine ilet; doğrulanan içerikler Ugavole&apos;de yayımlansın.
        </p>
        <Link
          href="/haber-yukle"
          className="inline-flex items-center gap-2 bg-[#F5C518] hover:bg-[#D4A017] text-black px-6 py-2.5 rounded-full text-sm font-black transition-colors"
        >
          Haber Gönder
        </Link>
      </div>
    </div>
  );
}
