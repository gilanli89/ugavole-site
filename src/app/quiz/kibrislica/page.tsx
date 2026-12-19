import AdBanner from "@/components/AdBanner";
import Link from "next/link";
import { listPublishedDictionaryEntries } from "@/lib/data/dictionary";
import { sozlukData } from "@/lib/sozluk-data";
import { buildWordRound, recallSlugs } from "@/lib/sozluk-quiz";
import { mergeSozlukEntries } from "@/lib/sozluk-search";
import WordQuiz from "./WordQuiz";

export default async function KibrislicaQuizPage({
  searchParams,
}: {
  searchParams: Promise<{ kelimeler?: string | string[] }>;
}) {
  const { kelimeler } = await searchParams;
  const recall = kelimeler !== undefined;
  const entries = recall
    ? mergeSozlukEntries(sozlukData, await listPublishedDictionaryEntries())
    : mergeSozlukEntries(sozlukData, []);
  const questions = buildWordRound(entries, recall ? recallSlugs(kelimeler) : undefined);

  if (questions.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-12">
        <h1 className="font-editorial text-3xl font-bold text-ugavole-text">Yeni kelimelerle bir tur aç</h1>
        <p className="my-4 leading-7 text-ugavole-body">Bu turdaki kelimeleri sözlükte bulamadık. Yeni kelimeler keşfedebilir veya 15 soruluk testi çözebilirsin.</p>
        <div className="flex flex-wrap gap-3">
          <Link className="rounded-full bg-ugavole-yellow px-5 py-3 font-bold text-black" href="/sozluk#kesfet">Kelime keşfet</Link>
          <Link className="rounded-full border border-ugavole-border px-5 py-3 font-bold text-ugavole-text" href="/quiz/kibrislica">15 soruluk testi aç</Link>
        </div>
      </section>
    );
  }

  return <>
    <WordQuiz key={questions.map((q) => q.slug).join(",")} initialQuestions={questions} recall={recall} />
    {!recall && <AdBanner placement="quiz" eligible className="mx-4 mt-40 sm:mx-auto sm:max-w-[34rem]" />}
  </>;
}
