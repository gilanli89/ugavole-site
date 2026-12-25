import "server-only";

import { eligibleEditorialArticle, eligibleDatabaseArticle } from "@/lib/content/ad-eligibility";
import { blockCopy, hasArticleCopy } from "@/lib/content/article-body";
import { cache } from "react";
import type { Article } from "@/lib/api/news";
import { LOCAL_ARTICLES } from "@/lib/api/local-articles";
import { selectRelatedArticles } from "@/lib/content/related";
import { isContentBlock } from "@/lib/content/ugc";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

type ContentRow = {
  id: string;
  slug: string;
  type: string;
  title: string;
  excerpt: string;
  body: { version?: number; blocks?: unknown[] } | null;
  cover_image_url: string | null;
  category: string;
  source_url: string | null;
  author_name: string;
  origin: "editorial" | "ugc" | "syndicated";
  ad_status: "off" | "eligible" | "restricted";
  social_status: "off" | "ready" | "paused";
  content_version: number;
  published_at: string;
};

function mapRow(row: ContentRow): Article {
  const blocks = Array.isArray(row.body?.blocks)
    ? row.body.blocks.filter(isContentBlock)
    : [];

  return {
    id: row.id,
    slug: row.slug,
    content_type: row.type,
    title: row.title,
    excerpt: row.excerpt,
    content_blocks: blocks,
    cover_image: (() => {
      if (!row.cover_image_url) return undefined;
      try {
        const url = new URL(row.cover_image_url);
        return url.protocol === "https:" ? url.toString() : undefined;
      } catch {
        return undefined;
      }
    })(),
    source_url: `https://ugavole.com/haber/${row.slug}`,
    original_source_url: row.source_url ?? undefined,
    source_name: "ugavole",
    category: row.category,
    published_at: row.published_at,
    is_ugc: row.origin === "ugc",
    author: row.author_name,
    ad_eligible: eligibleDatabaseArticle(row.origin, row.ad_status, blocks, row),
    social_ready: row.social_status === "ready",
    content_version: row.content_version,
  };
}

// Bundled content is immutable until the next deployment. Parse reviewed HTML once.
const bundledArticles = LOCAL_ARTICLES.map((article) => ({
  ...article,
  slug: article.source_url.replace(/\/$/, "").split("/").pop(),
  ad_eligible: eligibleEditorialArticle(article),
  social_ready: false,
  content_version: 1,
}));

async function fetchRows(limit = 500): Promise<Article[]> {
  if (!hasSupabaseConfig()) return [];

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("published_content")
    .select(
      "id, slug, type, title, excerpt, body, cover_image_url, category, source_url, author_name, origin, ad_status, social_status, content_version, published_at"
    )
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error("Published content could not be loaded");
  return (data as ContentRow[])
    .filter(row => row.origin === "editorial" || row.origin === "ugc")
    .map(mapRow);
}

export const listPublishedArticles = cache(async (): Promise<Article[]> => {
  let remote: Article[] = [];
  let allowLocalAds = true;

  try {
    remote = await fetchRows();
  } catch {
    // Bundled editorial articles keep the public site useful during DB maintenance.
    // A database eligibility decision may be temporarily unavailable.
    allowLocalAds = false;
  }

  // A broken remote import must not replace a complete local article with just a lead.
  // Never re-enable ads on the fallback when a remote decision exists.
  const overrides = new Set(remote.map(article => article.slug));
  const local = bundledArticles.map(article =>
    !allowLocalAds || overrides.has(article.slug) ? { ...article, ad_eligible: false } : article);
  const complete = remote.filter(article =>
    hasArticleCopy(blockCopy(article.content_blocks ?? [], article)));
  const seen = new Set<string>();
  return [...complete, ...local]
    .filter((article) => {
      const slug = article.slug ?? article.source_url;
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    })
    .sort(
      (a, b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );
});

const ARTICLE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function getPublishedArticle(slug: string): Promise<Article | undefined> {
  if (!ARTICLE_SLUG.test(slug)) return undefined;
  const articles = await listPublishedArticles();
  return articles.find((article) => article.slug === slug);
}

export async function getRelatedArticles(article: Article, limit = 3) {
  return selectRelatedArticles(article, await listPublishedArticles(), limit);
}
