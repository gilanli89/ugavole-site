import { MetadataRoute } from "next";
import { fetchExchangeBulletin } from "@/lib/api/exchange";
import { getPharmacySnapshot } from "@/lib/api/pharmacy";
import { getPublishedDailyHoroscope } from "@/lib/api/horoscope";
import { cyprusDay } from "@/lib/guncel";
import { canonicalCategorySlug, isGeneralCategory } from "@/lib/categories";
import { listPublishedArticles } from "@/lib/data/content";
import { cornerstoneVideoSitemapEntry } from "@/lib/ugavole-videos";
import { wordDetailSlugs } from "@/lib/sozluk-detail";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const day = cyprusDay();
  const [published, exchange, pharmacies, horoscope] = await Promise.all([
    listPublishedArticles().catch(() => []),
    fetchExchangeBulletin(day).catch(() => null),
    getPharmacySnapshot(day).catch(() => null),
    getPublishedDailyHoroscope(day).catch(() => null),
  ]);
  const statik: MetadataRoute.Sitemap = [
    { url: "https://ugavole.com",                       priority: 1.0, changeFrequency: "daily"   },
    { url: "https://ugavole.com/haberler",              priority: 0.9, changeFrequency: "hourly"  },
    { url: "https://ugavole.com/etkinlikler",           priority: 0.8, changeFrequency: "daily"   },
    { url: "https://ugavole.com/spor",                  priority: 0.8, changeFrequency: "daily"   },
    { url: "https://ugavole.com/guncel",                priority: 0.9, changeFrequency: "hourly"  },
    { url: "https://ugavole.com/guncel/doviz",          lastModified: exchange?.valid_from, changeFrequency: "daily"  },
    { url: "https://ugavole.com/guncel/eczaneler",      lastModified: pharmacies?.date, changeFrequency: "daily"   },
    { url: "https://ugavole.com/guncel/hava-durumu",    priority: 0.8, changeFrequency: "hourly"  },
    { url: "https://ugavole.com/guncel/burclar",        lastModified: horoscope?.date, changeFrequency: "daily"   },
    { url: "https://ugavole.com/harita",                priority: 0.8, changeFrequency: "hourly"  },
    { url: "https://ugavole.com/oyunlar",               priority: 0.8, changeFrequency: "weekly"  },
    { url: "https://ugavole.com/quiz",                  priority: 0.8, changeFrequency: "weekly"  },
    { url: "https://ugavole.com/quiz/kibrislica",       priority: 0.7, changeFrequency: "weekly"  },
    { url: "https://ugavole.com/quiz/sehir",            priority: 0.7, changeFrequency: "weekly"  },
    { url: "https://ugavole.com/videolar",              priority: 0.8, changeFrequency: "weekly"  },
    { url: "https://ugavole.com/sozluk",                priority: 0.8, changeFrequency: "weekly"  },
    ...wordDetailSlugs.map((slug) => ({
      url: `https://ugavole.com/sozluk/${slug}`, priority: 0.6, changeFrequency: "monthly" as const,
    })),
    { url: "https://ugavole.com/gun-batimi",            priority: 0.8, changeFrequency: "daily"   },
    { url: "https://ugavole.com/sosyal-medya",          priority: 0.5, changeFrequency: "weekly"  },
    { url: "https://ugavole.com/yayin-ilkeleri",        priority: 0.4, changeFrequency: "monthly" },
    { url: "https://ugavole.com/cerez-politikasi",      priority: 0.3, changeFrequency: "monthly" },
    { url: "https://ugavole.com/hakkimizda",            priority: 0.4, changeFrequency: "monthly" },
    { url: "https://ugavole.com/iletisim",              priority: 0.4, changeFrequency: "monthly" },
    { url: "https://ugavole.com/gizlilik",              priority: 0.3, changeFrequency: "monthly" },
    { url: "https://ugavole.com/kullanim-kosullari",    priority: 0.3, changeFrequency: "monthly" },
  ];

  const categoryDates = new Map<string, number>();
  for (const article of published) {
    const slug = canonicalCategorySlug(article.category);
    const changed = Date.parse(article.updated_at ?? article.published_at);
    if (slug && !isGeneralCategory(slug) && Number.isFinite(changed)) {
      categoryDates.set(slug, Math.max(changed, categoryDates.get(slug) ?? -Infinity));
    }
  }
  const categoryUrls: MetadataRoute.Sitemap = Array.from(categoryDates, ([slug, changed]) => ({
    url: `https://ugavole.com/kategori/${slug}`,
    lastModified: new Date(changed),
    priority: 0.7,
    changeFrequency: "weekly",
  }));
  const contentUrls: MetadataRoute.Sitemap = published.flatMap((item) =>
    item.slug
      ? [{
          url: `https://ugavole.com/haber/${item.slug}`,
          lastModified: new Date(item.updated_at ?? item.published_at),
          priority: item.content_type === "list" ? 0.7 : 0.6,
          changeFrequency: "weekly" as const,
        }]
      : []
  );

  return [...statik, cornerstoneVideoSitemapEntry(), ...categoryUrls, ...contentUrls];
}
