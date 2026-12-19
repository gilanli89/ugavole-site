import type { Article } from "@/lib/api/news";
import { categorySlug } from "@/lib/content";
import { canonicalCategorySlug } from "@/lib/categories";

export const ARCHIVE_PAGE_SIZE = 18;

// Turkish and ASCII spelling should find the same stories, including Mağusa/Gazimağusa.
export function searchArchive(articles: readonly Article[], query: string) {
  const words = categorySlug(query).split("-").filter(Boolean);
  if (!words.length) return query ? [] : [...articles];
  return articles.flatMap((article) => {
    const title = categorySlug(article.title);
    const summary = categorySlug([article.seo_title, article.excerpt, article.category, article.slug].join(" "));
    const body = categorySlug(article.content?.replace(/<h2[^>]*>Kaynak[\s\S]*$/i, "").replace(/<[^>]*>/g, " ")
      ?? article.content_blocks?.map((block) => block.type === "image" ? "" : block.text).join(" ") ?? "");
    let score = 0;
    for (const term of words) {
      if (title.includes(term)) score += 4;
      else if (summary.includes(term)) score += 2;
      else if (body.includes(term)) score += 1;
      else return [];
    }
    return [{ article, score }];
  }).sort((a,b) => b.score - a.score).map(({article}) => article);
}

export function archivePath(page: number, query = "") {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("sayfa", String(page));
  return params.size ? "/haberler?" + params : "/haberler";
}

export function categoryCount(articles: readonly Article[]) {
  const counts = new Map<string, number>();
  for (const article of articles) {
    const slug = canonicalCategorySlug(article.category);
    counts.set(slug, 1 + (counts.get(slug) ?? 0));
  }
  return counts;
}

export const FEATURED_GUIDES = [
  { slug: "kibris-demiryolu-duraklari-haritasi", label: "Eski tren hattında on durak", detail: "Mağusa’dan Evrihu’ya, istasyonların eski adlarını haritada izle." },
  { slug: "ercan-havalimani-otobus-saatleri-kibhas", label: "Ercan’dan hangi otobüse binilir?", detail: "İskele ve Güzelyurt için bilet ekranında hangi hattı seçmen gerektiğini bul." },
  { slug: "kibris-agzinda-gunluk-hayati-kurtaran-15-ifade", label: "Bulli ile bullim arasındaki fark", detail: "Sofrada ve sokakta duyulan 15 sözü örnek cümlelerden ayırt et." },
  { slug: "girne-sakli-koyleri", label: "Girne’den doğuya mı, batıya mı?", detail: "Beş köyün eski adlarını ve aynı güne sığabilecek durakları karşılaştır." },
  { slug: "kibris-kahvesi-kulturu", label: "Kahveyi nasıl söylersin?", detail: "Menüdeki sketo, metrio ve glyki sözcüklerini fincan gelmeden çöz." },
] as const;
