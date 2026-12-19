import assert from "node:assert/strict";
import test from "node:test";
import { sozlukData } from "../src/lib/sozluk-data";
import { wordDetails, wordDetailSlugs } from "../src/lib/sozluk-detail";
import { buildWordRound } from "../src/lib/sozluk-quiz";
import { matchesSozlukQuery, sozlukEntrySlug } from "../src/lib/sozluk-search";

const entries = new Map(sozlukData.map((entry) => [sozlukEntrySlug(entry), entry]));

test("editorial definitions keep stable distinct anchors and attributable examples", () => {
  assert.equal(entries.size, sozlukData.length);
  assert.equal(new Set(sozlukData.map((entry) => entry.cumle)).size, sozlukData.length);
  for (const [slug, entry] of entries) {
    assert(entry.anlam.trim() && entry.cumle.trim(), slug);
    for (const { label, url } of entry.references ?? []) {
      assert(label.trim(), slug);
      assert.equal(new URL(url).protocol, "https:", slug);
    }
  }
  for (const slug of ["dari", "gindirik", "girmizilik", "harnip", "kakdirmak", "pesgir", "yusufcuk"]) {
    assert(entries.has(slug), slug);
  }
});

test("guspo, gusbo and kazma lead to the sourced tool entry", () => {
  const entry = entries.get("gusbo");
  assert(entry);
  for (const query of ["Guspo ne demek?", "gusbo", "kazma"]) {
    assert(matchesSozlukQuery(entry, query), query);
  }
  assert(!entry.anlam.includes("kürek"));
  assert(entry.references?.some(({ url }) => url.includes("i-rep.emu.edu.tr")));
});

test("detail contrasts link to published words and valid three-word rounds", () => {
  for (const slug of wordDetailSlugs) {
    const detail = wordDetails[slug];
    const comparison = sozlukEntrySlug({ kibrisca: detail.compare });
    const slugs = [slug, comparison, detail.related];
    for (const key of slugs) assert(entries.get(key)?.references?.length, key);
    const questions = buildWordRound(sozlukData, slugs);
    assert.equal(questions.length, 3);
    assert.deepEqual(new Set(questions.map((item) => item.slug)), new Set(slugs));
  }
});
