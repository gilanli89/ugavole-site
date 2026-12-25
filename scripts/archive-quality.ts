import type { Article } from "../src/lib/api/news";
import { hasArticleCopy, inspectArticle, normalizeCopy } from "../src/lib/content/article-body";

// Original humour, not a report of an outside source. Keep exceptions explicit.
const originalColumns = new Set(["ada-zamanina-alistiginizi-gosteren-11-isaret"]);

export function archiveProblems(articles: Article[]) {
  const problems: string[] = [];
  const seen = new Map<string, string>();
  const phrases = new Map<string, number[]>();
  const sizes: number[] = [];

  for (const [index, article] of articles.entries()) {
    const slug = article.source_url.match(/^https:\/\/ugavole\.com\/haber\/([a-z0-9]+(?:-[a-z0-9]+)*)$/)?.[1];
    if (!slug) {
      problems.push("Geçersiz makale adresi " + article.source_url);
      continue;
    }
    const { body, linkedSource } = inspectArticle(article);
    if (!linkedSource && (article.original_source_url || !originalColumns.has(slug))) {
      problems.push(slug + " — görünür HTTPS bağlantısı birincil kaynakla eşleşmiyor.");
    }
    for (const [field, copy] of [
      ["Adres", slug], ["Başlık", normalizeCopy(article.title)],
      ["SEO başlığı", normalizeCopy(article.seo_title || article.title)],
      ["Özet", normalizeCopy(article.excerpt)],
    ]) {
      const key = field + ":" + copy;
      if (!copy) problems.push(slug + " — " + field + " eksik.");
      if (seen.has(key)) problems.push(slug + " — " + field + " tekrarı " + seen.get(key));
      seen.set(key, slug);
    }
    if (!hasArticleCopy(body)) {
      problems.push(slug + " — başlık, özet, alıntı ve kaynaklar dışında yeterli metin yok.");
      continue;
    }

    // A different headline or a new sources section must not disguise a reprint.
    // Compare sets of five consecutive words, not isolated quotes or common terms.
    const words = body.split(" ");
    const unique = new Set<string>();
    for (let i = 0; i + 5 <= words.length; i++) unique.add(words.slice(i, i + 5).join(" "));
    sizes[index] = unique.size;
    const overlaps = new Map<number, number>();
    for (const phrase of unique) {
      const matches = phrases.get(phrase) ?? [];
      for (const other of matches) overlaps.set(other, (overlaps.get(other) ?? 0) + 1);
      matches.push(index);
      phrases.set(phrase, matches);
    }
    for (const [other, shared] of overlaps) {
      const similarity = shared / (unique.size + sizes[other] - shared);
      if (similarity >= 0.9) {
        problems.push(slug + " — metin benzerliği %" + Math.round(similarity * 100) + " · " + articles[other].source_url);
      }
    }
  }
  return problems;
}
