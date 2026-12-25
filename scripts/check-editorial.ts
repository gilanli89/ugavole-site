import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { load } from "cheerio";
import sharp from "sharp";
import { archiveProblems } from "./archive-quality";
import { LOCAL_ARTICLES } from "../src/lib/api/local-articles";
import { cleanLegacyHtmlContent } from "../src/lib/content";

const SITE = "https://ugavole.com";
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COVER = /^\/editorial\/[\w-]+\/[a-z0-9][a-z0-9-]*\.webp$/;
const PUBLISHED_AT = /T\d{2}:\d{2}(?::\d{2})?(?:\.\d{3})?(?:Z|[+-]\d{2}:\d{2})$/;
const words = new Intl.Segmenter("tr", { granularity: "word" });
const articlePaths = new Set(LOCAL_ARTICLES.map((article) => new URL(article.source_url).pathname));

function secureLink(value: string | undefined, base?: string): URL | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value, base);
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

function isSiteLink(url: URL) {
  return url.origin === SITE || url.origin === "https://www.ugavole.com";
}

function isRelatedPage(url: URL, currentPath: string) {
  const path = url.pathname.replace(/\/$/, "");
  if (!isSiteLink(url) || !path || path === currentPath) return false;
  if (articlePaths.has(path)) return true;
  return /^\/[a-z0-9/-]+$/.test(path) && existsSync(resolve("src/app", `.${path}/page.tsx`));
}

function normalizeText(value: string) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr");
}

async function checkArticle(slug: string) {
  const path = `/haber/${slug}`;
  const articles = LOCAL_ARTICLES.filter((article) => article.source_url === `${SITE}${path}`);
  if (!SLUG.test(slug) || articles.length !== 1) {
    console.error(`${slug} için tek bir geçerli makale kaydı bekleniyor.`);
    return false;
  }

  const [article] = articles;
  const problems: string[] = [];
  const seoTitle = article.seo_title || article.title;
  if (!article.title.trim() || !seoTitle.trim() || !article.excerpt.trim() || !article.category.trim()) {
    problems.push("Başlık, SEO başlığı, meta açıklaması ve kategori gerekli.");
  }
  if (LOCAL_ARTICLES.some((other) => other !== article && (
    normalizeText(other.seo_title || other.title) === normalizeText(seoTitle) ||
    normalizeText(other.excerpt) === normalizeText(article.excerpt)
  ))) {
    problems.push("SEO başlığı ve meta açıklaması bu makaleye özgü olmalı.");
  }
  if (!PUBLISHED_AT.test(article.published_at) || Number.isNaN(Date.parse(article.published_at))) {
    problems.push("Yayın tarihine geçerli bir saat dilimi ekle.");
  }

  const $ = load(cleanLegacyHtmlContent(article.content ?? ""), {}, false);
  if ($("h1").length > 0) problems.push("Makale gövdesindeki ana başlığı kaldır ve ara başlıkları H2 ile başlat.");

  const links = $("a[href]").filter((_, anchor) => $(anchor).text().trim().length > 0);
  const primarySource = secureLink(article.original_source_url);
  if (!primarySource || isSiteLink(primarySource) || !links.toArray().some((anchor) => (
    secureLink($(anchor).attr("href"))?.href === primarySource.href
  ))) {
    problems.push("Birincil kaynağın HTTPS bağlantısı hem makale kaydında hem görünür metinde olmalı.");
  }

  const sourcesHeading = $("h2").filter((_, heading) => /^kaynak(?:lar\b|ça\b|$)/i.test($(heading).text().trim())).first();
  sourcesHeading.nextAll().remove();
  sourcesHeading.remove();
  if (!$("h2").length) problems.push("Makale metnine bir H2 ara başlık ekle.");

  const related = $("a[href]").toArray().some((anchor) => {
    const url = secureLink($(anchor).attr("href"), `${SITE}${path}`);
    return url && $(anchor).text().trim() && isRelatedPage(url, path);
  });
  if (!related) problems.push("Metne Ugavole’da ilgili bir makale veya araca giden açıklayıcı bağlantı ekle.");

  const body = $("p, li").filter((_, element) => !$(element).find("p, li").length)
    .map((_, element) => $(element).text()).get().join(" ").trim();
  const wordCount = [...words.segment(body)].filter((word) => word.isWordLike).length;
  if (!wordCount) problems.push("Makale gövdesi boş.");

  if (!article.cover_alt?.trim()) problems.push("Kapak görselini açıklayan alt metin ekle.");
  const coverPath = article.cover_image ?? "";
  if (!COVER.test(coverPath)) {
    problems.push("Kapağı public/editorial altında yerel WebP olarak kaydet.");
  } else {
    if (LOCAL_ARTICLES.some((other) => other !== article && other.cover_image === coverPath)) {
      problems.push("Bu kapak dosyası başka bir makalede kullanılıyor.");
    }
    try {
      const { format, width, height } = await sharp(resolve("public", `.${coverPath}`)).metadata();
      if (format !== "webp" || !width || !height || width < 1200 || Math.abs(width * 9 - height * 16) > 16) {
        problems.push("Kapak WebP biçiminde, 16:9 oranında ve en az 1200 piksel genişliğinde olmalı.");
      }
    } catch {
      problems.push("Kapak dosyası bulunamadı veya okunamadı.");
    }
  }

  console.log(`${slug} · ${wordCount} kelime · ${problems.length ? "düzeltme gerekli" : "teknik kontroller geçti"}`);
  if (wordCount > 0 && (wordCount < 450 || wordCount > 650)) {
    console.warn("  Editoryal hedef 450–650 kelime. Uzunluğu konunun ihtiyacına göre gözden geçir.");
  }
  for (const problem of problems) console.error(`  ${problem}`);
  return problems.length === 0;
}

async function main() {
  const slugs = [...new Set(process.argv.slice(2))];
  const problems = archiveProblems(LOCAL_ARTICLES);
  if (problems.length) {
    for (const problem of problems) console.error(problem);
    process.exitCode = 1;
    return;
  }
  console.log(LOCAL_ARTICLES.length + " yazıda metin, kaynak ve tekrar kontrolleri geçti.");
  if (slugs.length === 1 && slugs[0] === "--archive") return;
  if (!slugs.length) {
    console.error("npm run editorial:check -- <slug> [<slug> ...]");
    process.exitCode = 2;
    return;
  }

  for (const slug of slugs) {
    if (!(await checkArticle(slug))) process.exitCode = 1;
  }
}

void main();
