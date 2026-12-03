import assert from "node:assert/strict";
import test from "node:test";
import { sozlukData, type SozlukEntry } from "../src/lib/sozluk-data";
import {
  compareSozlukEntries,
  matchesSozlukQuery,
  mergeSozlukEntries,
  normalizeSozlukText,
  normalizeSozlukQuery,
  rankSozlukEntry,
  sozlukEntrySlug,
  sozlukInitial,
} from "../src/lib/sozluk-search";

import { wordDetails, wordDetailSlugs } from "../src/lib/sozluk-detail";

const entry: SozlukEntry = {
  id: 1,
  kibrisca: "Babuç",
  aliases: ["Babiç"],
  anlam: "Pabuç, ayakkabı",
  cumle: "Babuçlarını kapının önüne bırak",
  kategori: "günlük",
  emoji: "👟",
  zorluk: "kolay",
};

test("dictionary normalization tolerates Turkish letters and missing accents", () => {
  assert.equal(normalizeSozlukText("KIBRISÇA ŞİVE"), "kibrisca sive");
  assert.equal(normalizeSozlukText("Kıbrısça şive"), "kibrisca sive");
});

test("dictionary search covers aliases, meanings, examples, and categories", () => {
  assert.equal(matchesSozlukQuery(entry, "babic"), true);
  assert.equal(matchesSozlukQuery(entry, "ayakkabi"), true);
  assert.equal(matchesSozlukQuery(entry, "kapinin onune"), true);
  assert.equal(matchesSozlukQuery(entry, "gunluk"), true);
  assert.equal(matchesSozlukQuery(entry, "bisiklet"), false);
});

test("dictionary uses Turkish initials and alphabetical order", () => {
  assert.equal(sozlukInitial({ kibrisca: "İskele" }), "İ");
  assert.equal(sozlukInitial({ kibrisca: "ışık" }), "I");

  const entries = [
    { ...entry, id: 2, kibrisca: "Şafk" },
    { ...entry, id: 3, kibrisca: "Seki" },
  ].sort(compareSozlukEntries);
  assert.deepEqual(entries.map((item) => item.kibrisca), ["Seki", "Şafk"]);
});

test("bundled entries win normalized-key conflicts", () => {
  const merged = mergeSozlukEntries(
    [entry],
    [{ ...entry, id: "community-1", kibrisca: "Babuc", source: "community" }]
  );
  assert.equal(merged.length, 1);
  assert.equal(merged[0].id, 1);
});

test("meaning-question searches match the actual headword without recording a spelling alias", () => {
  assert.equal(normalizeSozlukQuery("Guello ne demek?"), "guello");
  assert.equal(normalizeSozlukQuery("Bondoboksi ne anlama gelir?"), "bondoboksi");
  assert.equal(normalizeSozlukQuery("anlamı"), "anlami");
  assert.equal(matchesSozlukQuery(entry, "Babıç nedir?"), true);
  for (const slug of wordDetailSlugs) {
    const headword = sozlukData.find((word) => sozlukEntrySlug(word) === slug);
    assert(headword);
    assert.equal(headword.kibrisca, wordDetails[slug].name);
    assert.equal(matchesSozlukQuery(headword, `${headword.kibrisca} ne demek?`), true);
    assert.equal(rankSozlukEntry(headword, `${headword.kibrisca} ne demektir?`), 0);
    assert.equal(matchesSozlukQuery(headword, "quello ne demek?"), false);
    assert(headword.references?.some((reference) => new URL(reference.url).protocol === "https:"));
  }
});

test("newly sourced dictionary entries retain separate unique canonical anchors", () => {
  const keys = new Set(sozlukData.map(sozlukEntrySlug));
  const newTerms = ["anavador", "angoni", "avaraci", "cizi", "genabla", "iskalosa", "kocan", "monobadi", "talvar", "golan", "peki", "pekilemek", "luvana"];
  for (const term of newTerms) {
    assert(keys.has(term), term);
    assert.equal(sozlukData.filter((entry) => sozlukEntrySlug(entry) === term).length, 1);
  }
  const snail = sozlukData.find((word) => word.kibrisca === "Garavulli");
  assert(snail && matchesSozlukQuery(snail, "Garavolli ne demek?"));
  assert(!keys.has("garavolli"));
  const spice = sozlukData.find((word) => word.kibrisca === "Garacocco");
  assert(spice?.anlam.includes("çörek otu"));
});
