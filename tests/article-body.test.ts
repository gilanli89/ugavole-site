import test from "node:test";
import assert from "node:assert/strict";
import { LOCAL_ARTICLES } from "../src/lib/api/local-articles";
import { eligibleEditorialArticle } from "../src/lib/content/ad-eligibility";
import { archiveProblems } from "../scripts/archive-quality";

const guide = LOCAL_ARTICLES.find(eligibleEditorialArticle)!;
const credit = '<h2>Kaynaklar</h2><p><a href="' + guide.original_source_url + '">Kaynak</a></p>';

test("empty, source-only, self-repeating and hidden material cannot host an ad", () => {
  for (const html of [
    "<p>&nbsp;</p>", "<p>&#160;&#8203;</p>", "<h2>" + guide.title + "</h2>",
    "<p>" + guide.excerpt + "</p>", "<p>" + guide.excerpt.repeat(3) + "</p>",
    "<p hidden>" + guide.title.repeat(4) + "</p>",
    '<p><a href="https://example.org">' + guide.excerpt.repeat(4) + "</a></p>",
    "<blockquote><p>" + guide.excerpt.repeat(4) + "</p></blockquote>",
    credit + "<p>" + guide.excerpt.repeat(4) + "</p>",
  ]) {
    const article = { ...guide, content: html + credit };
    assert.equal(eligibleEditorialArticle(article), false);
    assert.match(archiveProblems([article]).join(), /yeterli metin yok/);
  }
});

test("the primary source must match a visible external HTTPS link", () => {
  for (const source of [undefined, "https://example.org/another", "https://ugavole.com", "http://example.org/"]) {
    const article = { ...guide, original_source_url: source };
    assert.equal(eligibleEditorialArticle(article), false);
    assert.match(archiveProblems([article]).join(), /birincil kaynak/);
  }
});

test("new titles, tags, small edits or more credits do not make another story", () => {
  const copy = { ...guide, title: "Farklı başlık", seo_title: "İkinci başlık", excerpt: "İkinci özet",
    source_url: "https://ugavole.com/haber/kopya" };
  for (const content of [
    guide.content, "<p>Tek küçük ek.</p>" + guide.content!.replaceAll("<p>", "<p class='intro'>") + credit,
  ]) {
    assert.match(archiveProblems([guide, { ...copy, content }]).join(), /metin benzerliği/);
  }
  const another = LOCAL_ARTICLES.find(article => article !== guide && article.original_source_url)!;
  assert.deepEqual(archiveProblems([guide, { ...another, content: another.content + credit }]), []);
});
