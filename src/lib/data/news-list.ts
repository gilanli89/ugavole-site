import "server-only";

import type { Article } from "@/lib/api/news";
import { canonicalCategorySlug } from "@/lib/categories";
import { listPublishedArticles } from "@/lib/data/content";

export const NEWS_PAGE_SIZE = 20;

export async function listEditorialNewsPage(category = "tumu", page = 1) {
  const articles = (await listPublishedArticles()).filter(
    (article) => article.source_name === "ugavole" &&
      (category === "tumu" || canonicalCategorySlug(article.category) === category),
  );
  return {
    articles: articles.slice((page - 1) * NEWS_PAGE_SIZE, page * NEWS_PAGE_SIZE)
      .map((article): Article => ({
        id: article.id,
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        cover_image: article.cover_image,
        cover_alt: article.cover_alt,
        source_url: article.source_url,
        source_name: article.source_name,
        category: article.category,
        published_at: article.published_at,
        is_ugc: article.is_ugc,
      })),
    total: articles.length,
    page,
    perPage: NEWS_PAGE_SIZE,
  };
}
