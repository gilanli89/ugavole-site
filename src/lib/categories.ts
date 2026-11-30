import { categorySlug } from "@/lib/content";

export const EDITORIAL_CATEGORIES = [
  { slug: "gundem", label: "Gündem" },
  { slug: "siyaset", label: "Siyaset" },
  { slug: "ekonomi", label: "Ekonomi" },
  { slug: "spor", label: "Spor" },
  { slug: "kultur", label: "Kültür" },
  { slug: "yasam", label: "Yaşam" },
  { slug: "gezi", label: "Gezi" },
  { slug: "yemek", label: "Yeme-İçme" },
  { slug: "eglence", label: "Eğlence" },
  { slug: "magazin", label: "Magazin" },
  { slug: "teknoloji", label: "Teknoloji" },
  { slug: "bilim-uzay", label: "Bilim & Uzay" },
  { slug: "saglik", label: "Sağlık" },
  { slug: "dunya", label: "Dünya" },
] as const;

export function canonicalCategorySlug(category: string): string {
  const slug = categorySlug(category);
  return slug === "yeme-icme" ? "yemek" : slug;
}

export function isGeneralCategory(slug: string): boolean {
  return slug === "genel" || slug === "diger";
}
