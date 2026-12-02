import type { SozlukEntry } from "@/lib/sozluk-data";
import { normalizeSozlukText, sozlukEntrySlug } from "@/lib/sozluk-search";

export type WordQuestion = {
  slug: string;
  word: string;
  definition: string;
  example: string;
  options: string[];
};

export function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function recallSlugs(raw: string | string[] | undefined): string[] {
  const values = Array.isArray(raw) ? raw : [raw ?? ""];
  return [...new Set(values.flatMap((value) => value.split(",")).map((s) => s.trim()).filter(Boolean))];
}

// Some dictionary entries are spelling variants of one another. Related names
// and overlapping definitions must not appear as competing answers.
function answerTerms(entry: SozlukEntry): string[] {
  return [entry.kibrisca, ...(entry.aliases ?? []), entry.anlam]
    .flatMap((text) => normalizeSozlukText(text).split(" "))
    .filter((term) => term.length > 1);
}

export function buildWordRound(entries: SozlukEntry[], slugs?: string[]): WordQuestion[] {
  const bySlug = new Map(entries.map((entry) => [sozlukEntrySlug(entry), entry]));
  const words = slugs === undefined
    ? shuffled(entries).slice(0, 15)
    : shuffled([...new Set(slugs)].flatMap((slug) => bySlug.get(slug) ?? []).slice(0, 3));

  return words.map((word) => {
    const used = new Set(answerTerms(word));
    const options = [word.anlam];
    // Other subject areas provide clearly distinct choices even when two
    // local names for the same object have different dictionary definitions.
    for (const candidate of shuffled(entries)) {
      if (candidate.kategori === word.kategori) continue;
      const terms = answerTerms(candidate);
      if (terms.some((term) => used.has(term))) continue;
      options.push(candidate.anlam);
      for (const term of terms) used.add(term);
      if (options.length === 4) break;
    }
    return {
      slug: sozlukEntrySlug(word),
      word: word.kibrisca,
      definition: word.anlam,
      example: word.cumle,
      options: shuffled(options),
    };
  });
}
