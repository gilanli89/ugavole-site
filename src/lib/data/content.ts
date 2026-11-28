import "server-only";

import { cache } from "react";
import type { Article } from "@/lib/api/news";
import { LOCAL_ARTICLES } from "@/lib/api/local-articles";
import { categorySlug } from "@/lib/content";
import type { ContentBlock } from "@/lib/content/ugc";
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

function isContentBlock(value: unknown): value is ContentBlock {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const block = value as Record<string, unknown>;
  if (typeof block.type !== "string") return false;
  if (block.type === "image") {
    if (
      typeof block.url !== "string" ||
      block.url.length > 2_048 ||
      typeof block.alt !== "string" ||
      block.alt.length > 500 ||
      (block.credit !== undefined && typeof block.credit !== "string")
    ) return false;
    try {
      return new URL(block.url).protocol === "https:";
    } catch {
      return false;
    }
  }
  if (typeof block.text !== "string") return false;
  if (block.type === "paragraph") return true;
  if (block.type === "heading") return block.level === 2 || block.level === 3;
  if (block.type === "quote") {
    return block.attribution === undefined || typeof block.attribution === "string";
  }
  return false;
}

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
    ad_eligible: row.ad_status === "eligible",
    social_ready: row.social_status === "ready",
    content_version: row.content_version,
  };
}

function localArticles(allowAds: boolean): Article[] {
  return LOCAL_ARTICLES.map((article) => ({
    ...article,
    slug: article.source_url.replace(/\/$/, "").split("/").pop(),
    // Only first-party bundled editorial is eligible by default.
    ad_eligible: allowAds && (article.ad_eligible ?? (
      !article.is_ugc &&
      article.source_name === "ugavole" &&
      article.source_url.startsWith("https://ugavole.com/haber/") &&
      Boolean(article.content?.trim() || article.content_blocks?.length)
    )),
    social_ready: false,
    content_version: 1,
  }));
}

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
  return (data as ContentRow[]).map(mapRow);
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

  const seen = new Set<string>();
  return [...remote, ...localArticles(allowLocalAds)]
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

const COMMON_ARTICLE_WORDS = new Set([
  "adada", "aralik", "bugun", "etkinlik", "etkinligi", "hafta", "haber", "haberleri",
  "icinde", "icin", "kadar", "kasim", "kibris", "kibrista", "kibrisin", "nasil",
  "program", "programi", "rehber", "rehberi", "saat", "saatler", "tarih", "tarihleri",
  "tarihi", "yeni",
]);

const ARTICLE_TOPICS = [
  /^(?:aile|cocuk|kukla|masal)/,
  /^(?:noel|christmas|yilbasi)/,
  /^(?:kahve|hellim|meze|kebap|gastronomi|lezzet|mutfak|yemek|corba|tatli|sofra)/,
  /^(?:kibrislica|kibrisca|sozluk|kelime|agzinda|turkcesi)/,
  /^(?:tiyatro|kukla|muzikal)/,
];

const CYPRUS_LOCATION = /(?:^|-)(?:kibris[a-z]*|kktc|lefkosa|girne|magusa|gazimagusa|limasol|larnaka|baf|iskele|guzelyurt|trodos)(?:-|$)/;

function articleKeywords(article: Article): Set<string> {
  return new Set(
    categorySlug(`${article.title} ${article.slug ?? ""}`)
      .split("-")
      .filter((word) => word.length >= 4 && /[a-z]/.test(word) && !COMMON_ARTICLE_WORDS.has(word))
  );
}

export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const articles = await listPublishedArticles();
  const keywords = articleKeywords(article);
  const terms = [...keywords];
  const topics = ARTICLE_TOPICS.filter((topic) => terms.some((word) => topic.test(word)));
  const local = CYPRUS_LOCATION.test(article.slug ?? categorySlug(article.title));
  const linkedSlugs = new Set(
    Array.from(
      (article.content ?? "").matchAll(/\bhref\s*=\s*["'](?:https?:\/\/(?:www\.)?ugavole\.com)?\/haber\/([a-z0-9-]+)(?=[\/?#"'\s])/gi),
      (match) => match[1]
    )
  );
  return articles
    .flatMap((candidate) => {
      if (!candidate.slug || !ARTICLE_SLUG.test(candidate.slug) || candidate.id === article.id || candidate.slug === article.slug) return [];

      const candidateKeywords = [...articleKeywords(candidate)];
      const shared = candidateKeywords.filter((word) => keywords.has(word)).length;
      const sharedTopics = topics.filter((topic) => candidateKeywords.some((word) => topic.test(word))).length;
      const sameCategory = candidate.category === article.category;
      const localContext = local && CYPRUS_LOCATION.test(candidate.slug);
      const score = sharedTopics * 8 + shared * 2 + (sameCategory ? 3 : 0) + (localContext ? 4 : 0);
      return [{ candidate, score, alreadyLinked: linkedSlugs.has(candidate.slug) }];
    })
    .sort((a, b) => Number(a.alreadyLinked) - Number(b.alreadyLinked) || b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
