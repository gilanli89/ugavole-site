import type { Article } from "@/lib/api/news";
import { categorySlug } from "@/lib/content";

const ARTICLE_PATH = /^\/haber\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/;
const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SITE_HOSTS = new Set(["ugavole.com", "www.ugavole.com"]);
const GENERIC = /^(?:adada|adanin|aralik|bugun|dunya|etkinlik[a-z]*|gercek|gundem|haber[a-z]*|hafta[a-z]*|icinde|icin|kadar|kasim|kibris[a-z]*|kktc|kultur[a-z]*|nasil|neden|nedir|onemli|ortak|program[a-z]*|rehber[a-z]*|saat[a-z]*|tarih[a-z]*|yeni|yasam)$/;
const LOCATION = /^(?:lefkosa[a-z]*|girne[a-z]*|magusa[a-z]*|gazimagusa[a-z]*|limasol[a-z]*|larnaka[a-z]*|baf[a-z]*|iskele[a-z]*|guzelyurt[a-z]*|trodos[a-z]*)$/;
const CYPRUS_CONTEXT = /(?:^|-)(?:kibris[a-z]*|kktc|lefkosa[a-z]*|girne[a-z]*|magusa[a-z]*|limasol[a-z]*|larnaka[a-z]*|guzelyurt[a-z]*|trodos[a-z]*)(?:-|$)/;
const TIME_SENSITIVE = /(?:^|-)(?:20\d\d|fest|festival[a-z]*|konser[a-z]*|etkinlik[a-z]*|mac(?:i|lar|lari|ta|tan)?|noel|christmas|yilbasi)(?:-|$)/;

// Specific themes carry more signal than broad editorial categories. A title can
// belong to both a narrow topic (coffee/breakfast) and its broader food cluster.
const TOPICS = [
  { weight: 20, term: /^(?:kahve(?!rengi)|kahvalti|fincan|cezve)/ },
  { weight: 10, term: /^(?:kahve(?!rengi)|kahvalti|hellim|halloumi|meze|kebap|gastronomi|lezzet|mutfak|yemek|corba|tatli|sofra|molohiya)/ },
  { weight: 18, term: /^(?:kibrislica|kibrisca|sozluk|sive|kelime|agzinda|turkcesi)/ },
  { weight: 17, term: /^(?:demiryol|lokomotif|tren|istasyon)/ },
  { weight: 17, term: /^(?:noel|christmas|yilbasi|bozmas)/ },
  { weight: 12, term: /^(?:tiyatro|kukla|muzikal|masal)/ },
  { weight: 12, term: /^(?:plaj|koylar|sahil|kaplumbaga|dalis)/ },
  { weight: 13, term: /^(?:astronomi|galaksi|yildiz|gezegen|uydu|teleskop|yorge)/ },
  { weight: 13, term: /^(?:futbol|omonia|pafos|besiktas|kupa|derbi)/ },
];

export type ArticleRecommendation = { article: Article & { slug: string }; match: "topic" | "category" };

function sameSiteArticleSlug(href: string): string | undefined {
  try {
    if (!href.startsWith("/") && !/^https?:\/\//i.test(href)) return undefined;
    const url = new URL(href, "https://ugavole.com");
    if (!SITE_HOSTS.has(url.hostname) || url.username || url.password || url.port) return undefined;
    return url.pathname.match(ARTICLE_PATH)?.[1];
  } catch {
    return undefined;
  }
}

export function linkedArticleSlugs(html: string): Set<string> {
  const slugs = new Set<string>();
  for (const match of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`]+))/gi)) {
    const slug = sameSiteArticleSlug(match[1] ?? match[2] ?? match[3]);
    if (slug) slugs.add(slug);
  }
  return slugs;
}

function features(article: Article) {
  const title = categorySlug(article.title);
  const terms = new Set(`${title}-${article.slug ?? ""}`.split("-").filter(Boolean));
  const meaningful = [...terms].filter((word) => word.length >= 4 && /[a-z]/.test(word) && !GENERIC.test(word));
  return {
    title,
    keywords: new Set(meaningful.filter((word) => !LOCATION.test(word))),
    places: new Set(meaningful.filter((word) => LOCATION.test(word))),
    topics: TOPICS.map(({ term }) => [...terms].some((word) => term.test(word))),
    category: categorySlug(article.category),
    local: article.region === "kuzey" || article.region === "guney" || CYPRUS_CONTEXT.test(`${title}-${article.slug ?? ""}-${categorySlug(article.excerpt)}`),
    timely: TIME_SENSITIVE.test(`${title}-${article.slug ?? ""}`),
    date: Date.parse(article.published_at) || 0,
  };
}

function sharedCount(a: Set<string>, b: Set<string>) {
  let count = 0;
  for (const value of a) if (b.has(value)) count++;
  return count;
}

export function selectRelatedArticles(post: Article, articles: readonly Article[], limit = 3): ArticleRecommendation[] {
  if (limit < 1) return [];
  const source = features(post);
  const alreadyLinked = linkedArticleSlugs(post.content ?? "");
  const currentSlug = post.slug;
  const currentPath = currentSlug ? `/haber/${currentSlug}` : null;

  const ranked = articles.flatMap((article) => {
    const slug = article.slug;
    if (!slug || !SAFE_SLUG.test(slug) || sameSiteArticleSlug(article.source_url) !== slug || !article.title.trim() || article.id === post.id || slug === post.slug || alreadyLinked.has(slug)) return [];
    if (post.lang && article.lang && article.lang !== post.lang) return [];

    const candidate = features(article);
    // Temporary event/date coverage is not a satisfying next read for an evergreen guide.
    if (candidate.title === source.title || (candidate.timely && !source.timely)) return [];
    const shared = sharedCount(source.keywords, candidate.keywords);
    const topic = TOPICS.reduce((sum, { weight }, i) => sum + (source.topics[i] && candidate.topics[i] ? weight : 0), 0);
    const sameCategory = Boolean(source.category) && candidate.category === source.category;
    // A single contextual link is strong evidence. A roundup linking to several
    // unrelated guides should not displace a direct subject match.
    const destinations = currentPath && article.content?.includes(currentPath)
      ? linkedArticleSlugs(article.content) : undefined;
    const backlinks = Boolean(currentSlug && destinations?.has(currentSlug));
    const focused = destinations?.size === 1 || topic > 0 || shared > 0;
    const matching = backlinks || topic > 0 || (shared > 0 && sameCategory) || shared > 1;
    if (!matching && !sameCategory) return [];

    const sharedContext = topic > 0 && source.local && candidate.local;
    const score = (backlinks ? (focused ? 100 : 5) : 0) + topic + Math.min(shared, 4) * 7 +
      (sameCategory ? 3 : 0) + (sharedContext ? 7 : 0) + (matching ? Math.min(sharedCount(source.places, candidate.places), 1) : 0);
    return [{ article: { ...article, slug }, match: matching ? "topic" as const : "category" as const, score: matching ? score : 0, date: candidate.date, title: candidate.title }];
  }).sort((a, b) => b.score - a.score || b.date - a.date || a.article.slug.localeCompare(b.article.slug));

  const seen = new Set<string>();
  const picked: ArticleRecommendation[] = [];
  for (const { article, match, title } of ranked) {
    if (picked.length >= limit || (match === "category" && picked.length >= 2)) break;
    const keys = [`id:${article.id}`, `slug:${article.slug}`, `title:${title}`];
    if (keys.some((key) => seen.has(key))) continue;
    keys.forEach((key) => seen.add(key));
    picked.push({ article, match });
  }
  return picked;
}
