import type { Article } from "@/lib/api/news";

// Independent of homepage promotion. New posts need an explicit suitability decision.
const reviewedGuides = new Set([
  "kibris-demiryolu-duraklari-haritasi",
  "ercan-havalimani-otobus-saatleri-kibhas",
  "kibris-agzinda-gunluk-hayati-kurtaran-15-ifade",
  "girne-sakli-koyleri",
  "kibris-kahvesi-kulturu",
]);

export function eligibleEditorialArticle(article: Article) {
  const slug = article.source_url.match(/^https:\/\/ugavole\.com\/haber\/([a-z0-9-]+)\/?$/)?.[1];
  if (!slug || article.is_ugc || article.source_name !== "ugavole") return false;
  if (!(article.ad_eligible ?? reviewedGuides.has(slug))) return false;
  const body = article.content ?? "";
  const bodyText = body.split(/<h2[^>]*>Kaynak/i)[0].replace(/<[^>]+>/g, " ").trim();
  return Boolean(bodyText) && /<p\b/i.test(body) && /<a\b[^>]*href=["']https:\/\/(?!(?:www\.)?ugavole\.com\/)/i.test(body);
}

export function eligibleDatabaseArticle(
  origin: string, status: string, blocks: NonNullable<Article["content_blocks"]>
) {
  return (origin === "editorial" || origin === "ugc") && status === "eligible" &&
    blocks.some(block => block.type === "paragraph" && block.text.trim().length > 0);
}
