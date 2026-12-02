import assert from "node:assert/strict";
import { test } from "node:test";
import type { Article } from "../src/lib/api/news";
import { LOCAL_ARTICLES } from "../src/lib/api/local-articles";
import { linkedArticleSlugs, selectRelatedArticles } from "../src/lib/content/related";

function article(slug: string, title: string, overrides: Partial<Article> = {}): Article {
  return {
    id: slug,
    slug,
    title,
    excerpt: title,
    source_url: `https://ugavole.com/haber/${slug}`,
    source_name: "ugavole",
    category: "Kültür",
    published_at: "2026-03-26T14:00:00Z",
    is_ugc: false,
    ...overrides,
  };
}

const coffee = article("kibris-kahvesi", "Kıbrıs Kahvesi: Bir Fincanın İçinde Saklı Kültür");
const breakfast = article("kibris-kahvaltisi", "Kıbrıs Kahvaltısı: Sofrada Ne Var?", { category: "Yemek" });
const meze = article("kibris-mezesi", "Kıbrıs Mezesi Nasıl Yenir?", { category: "Yemek" });

test("same-site article links are recognized without mistaking foreign, malformed or non-anchor URLs", () => {
  assert.deepEqual([...linkedArticleSlugs(`
    <a class='x' HREF='/haber/kibris-kahvaltisi?ref=2#sofra'>one</a>
    <a href="https://www.ugavole.com/haber/hellim-rehberi/">two</a>
    <a href=/haber/molohiya>three</a>
    <a data-href="/haber/not-a-link">bad</a>
    <a href="https://outside.test/haber/fake">bad</a>
    <a href="https://ugavole.com@outside.test/haber/fake">bad</a>
    <a href="/haber/path/%2e%2e/fake!">bad</a>
    <a href="/haber/foo/bar">bad</a>
    <a href="javascript:alert(1)">bad</a>`)], ["kibris-kahvaltisi", "hellim-rehberi", "molohiya"]);
});

test("theme comes before chronology and broad category, and evergreen is not padded with stale events", () => {
  const newest = article("lefkosa-kahve-festivali-2026", "Lefkoşa Kahve Festivali 2026", {
    content: `<a href="/haber/${coffee.slug}">kahve rehberi</a>`, published_at: "2026-12-01T10:00:00Z",
  });
  const filler = article("kibris-turkuleri", "Kıbrıs Türküleri", { published_at: "2026-11-30T10:00:00Z" });
  const picks = selectRelatedArticles(coffee, [filler, newest, meze, breakfast]);
  assert.deepEqual(picks.map(({ article, match }) => [article.slug, match]), [[breakfast.slug, "topic"], [meze.slug, "topic"]]);
});

test("editorial back-links lead, while body-link repetition, current and invalid candidates are excluded", () => {
  const source = { ...coffee, content: `<p><a href='/haber/${breakfast.slug}'>Kahvaltı</a></p>` };
  const cafe = article("lefkosa-arasta-gezi", "Lefkoşa Arasta’yı keşfet", {
    category: "Gezi",
    content: `<p>Geziye çıkmadan önce <a href="https://ugavole.com/haber/${coffee.slug}">kahveyi keşfet</a>.</p>`,
  });
  const picked = selectRelatedArticles(source, [breakfast, source, meze, cafe,
    article("../outside", "Kıbrıs Kahvesi Alternatifi"), article("kibris-kahvesi-ayni", "Kıbrıs Kahvesi: Bir Fincanın İçinde Saklı Kültür"),
    { ...meze, slug: "duplicate-id", title: "Aynı Haber Başka Adla" }, article("duplicate-title", meze.title, { category: meze.category, published_at: "2026-03-01T10:00:00Z" })]);
  assert.deepEqual(picked.map((p) => p.article.slug), [cafe.slug, meze.slug]);
});

test("category fallback is explicit, limited, and never crosses to generic recent news", () => {
  const source = article("guzelyurt-sanat", "Güzelyurt Sanat Atölyesi");
  const x = article("kitap-okuma", "Haftalık Kitap Okuma", { published_at: "2026-09-10T09:00:00Z" });
  const y = article("heykel-sergisi", "Bir Heykel Sergisi", { published_at: "2026-10-10T09:00:00Z" });
  const z = article("muzeler-koleksiyonu", "Müzeler Koleksiyonu");
  const currentNews = article("petrol-fiyatlari", "Petrol Fiyatları", { category: "Ekonomi", published_at: "2026-12-01T10:00:00Z" });
  assert.deepEqual(selectRelatedArticles(source, [currentNews, x, y, z]).map(({ article, match }) => [article.slug, match]), [[y.slug, "category"], [x.slug, "category"]]);
  assert.deepEqual(selectRelatedArticles(source, [currentNews]), []);
});

test("real Kıbrıs Kahvesi catalogue starts with a breakfast guide and leaves future inline links out", () => {
  const all = LOCAL_ARTICLES.map((entry) => ({ ...entry, slug: entry.slug ?? entry.source_url.split("/").at(-1) }));
  const liveCoffee = all.find((entry) => entry.slug === "kibris-kahvesi-kulturu");
  assert.ok(liveCoffee);
  const expanded = { ...liveCoffee, content: `${liveCoffee.content}<a href="/haber/hellim-rehberi">Hellim</a><a href="/haber/kibrista-pazar-alisverisinin-yazilmamis-kurallari">Pazar</a>` };
  const picks = selectRelatedArticles(expanded, all);
  assert.equal(picks[0]?.article.slug, "kibris-kahvaltisi-sofrasinda-ne-var");
  assert.ok(picks.length >= 2);
  assert.ok(picks.every(({ article, match }) => article.category === "Yemek" && match === "topic" && article.slug !== "hellim-rehberi"));
});
