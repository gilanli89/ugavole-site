import assert from "node:assert/strict";
import test from "node:test";
import { sozlukData, type SozlukEntry } from "../src/lib/sozluk-data";
import { buildWordRound, recallSlugs } from "../src/lib/sozluk-quiz";
import { mergeSozlukEntries, sozlukEntrySlug } from "../src/lib/sozluk-search";

test("recall rounds use up to three distinct published words from the supplied list", () => {
  const community: SozlukEntry = { ...sozlukData[0], id: "community-1", kibrisca: "Deneme sözcüğü" };
  const entries = mergeSozlukEntries(sozlukData, [community]);
  const slugs = recallSlugs(["missing,deneme-sozcugu,hellim", "hellim,safk,babutsa"]);
  const questions = buildWordRound(entries, slugs);
  assert.deepEqual(questions.map((q) => q.slug).sort(), ["deneme-sozcugu", "hellim", "safk"]);
  assert.deepEqual(buildWordRound(entries, ["missing"]), []);
  assert.equal(buildWordRound(entries, ["hellim"]).length, 1);
});

test("each bundled word gets four distinct options and exactly one correct answer", () => {
  const entries = mergeSozlukEntries(sozlukData, []);
  for (const word of entries) {
    const [q] = buildWordRound(entries, [sozlukEntrySlug(word)]);
    assert.equal(q.definition, word.anlam);
    assert.equal(new Set(q.options).size, 4);
    assert.equal(q.options.filter((answer) => answer === q.definition).length, 1);
  }
  const questions = buildWordRound(entries);
  assert.equal(new Set(questions.map((q) => q.slug)).size, 15);
});

test("distractors exclude aliases and overlapping definitions even across categories", () => {
  const word: SozlukEntry = { ...sozlukData[0], kibrisca: "Basadembo", aliases: ["Pasedembo"], anlam: "Kabak çekirdeği", kategori: "yemek" };
  const alternatives: SozlukEntry[] = [
    { ...word, kibrisca: "Trabez", aliases: [], anlam: "Yemek masası", kategori: "günlük" },
    { ...word, kibrisca: "Şafk", aliases: [], anlam: "Işık, aydınlık", kategori: "günlük" },
    { ...word, kibrisca: "Penna", aliases: [], anlam: "Kalem", kategori: "alet" },
  ];
  const entries: SozlukEntry[] = [
    word,
    { ...word, kibrisca: "Pasedembo", aliases: [], anlam: "Çerez", kategori: "kültür" },
    { ...word, kibrisca: "Çekirdek", aliases: [], anlam: "Tuzlu kabak çekirdeği", kategori: "günlük" },
    ...alternatives,
  ];
  const [q] = buildWordRound(entries, ["basadembo"]);
  assert.deepEqual(new Set(q.options), new Set([word.anlam, ...alternatives.map((e) => e.anlam)]));
});
