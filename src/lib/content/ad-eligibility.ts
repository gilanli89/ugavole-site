import type { Article } from "@/lib/api/news";
import { blockCopy, hasArticleCopy, inspectArticle } from "./article-body";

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
  const { body, linkedSource } = inspectArticle(article);
  return linkedSource && hasArticleCopy(body);
}

export function eligibleDatabaseArticle(
  origin: string, status: string, blocks: NonNullable<Article["content_blocks"]>,
  teaser: Pick<Article, "title" | "excerpt">,
) {
  return (origin === "editorial" || origin === "ugc") && status === "eligible" &&
    hasArticleCopy(blockCopy(blocks, teaser));
}
