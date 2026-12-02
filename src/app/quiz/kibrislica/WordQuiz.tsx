"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";
import { trackEngagement } from "@/lib/analytics/client";
import { shuffled, type WordQuestion } from "@/lib/sozluk-quiz";

const ACTION = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ugavole-yellow px-5 py-2.5 font-bold text-black hover:brightness-95";
const LINK = "font-bold text-ugavole-text underline decoration-ugavole-yellow decoration-2 underline-offset-4";

export default function WordQuiz({ initialQuestions, recall }: { initialQuestions: WordQuestion[]; recall: boolean }) {
  const [questions, setQuestions] = useState(initialQuestions);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const played = useRef(false);

  const total = questions.length;
  const question = questions[current];
  const selected = answers[current];
  const score = answers.filter((answer, i) => answer === questions[i].definition).length;
  const placement = recall ? "dictionary" : "word_game";
  const title = recall ? "Keşfettiğin kelimeler" : "Ne kadar Kıbrıslıca biliyorsun?";

  useEffect(() => {
    if (played.current) heading.current?.focus();
  }, [current]);

  function pick(answer: string) {
    if (selected !== undefined) return;
    if (current === 0) trackEngagement("word_game_start", { placement });
    if (current + 1 === total) trackEngagement("word_game_complete", { placement });
    played.current = true;
    setAnswers([...answers, answer]);
  }

  function restart() {
    setQuestions(shuffled(questions).map((q) => ({ ...q, options: shuffled(q.options) })));
    setAnswers([]);
    setCurrent(0);
  }

  if (!question) {
    const shareUrl = new URL("/quiz/kibrislica", "https://ugavole.com");
    if (recall) shareUrl.searchParams.set("kelimeler", questions.map((q) => q.slug).join(","));
    const review = (
      <ul className="divide-y divide-ugavole-border">
        {questions.map((q, idx) => {
          const correct = answers[idx] === q.definition;
          return (
            <li key={q.slug} className="flex items-start gap-3 py-3">
              {correct ? <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" /> : <X aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-red-700 dark:text-red-300" />}
              <div>
                <span className="sr-only">{correct ? "Doğru bildin. " : "Yanlış cevap verdin. "}</span>
                <Link href={`/sozluk#kelime-${q.slug}`} className={LINK} onClick={() => trackEngagement("related_content_click", { placement: "quiz_result", destination: "/sozluk" })}>{q.word}</Link>
                <p className="mt-0.5 text-ugavole-body">{q.definition}</p>
              </div>
            </li>
          );
        })}
      </ul>
    );
    return (
      <section className="mx-auto max-w-xl px-4 py-8 sm:py-12">
        <h1 ref={heading} tabIndex={-1} className="font-editorial text-4xl font-bold text-ugavole-text">Tur tamamlandı</h1>
        <p className="mt-3 text-lg text-ugavole-body"><strong className="text-ugavole-text">{total} soruda {score} doğru.</strong> {score === total ? "Hepsini bildin!" : "Tekrar bakmak istediğin kelimeyi sözlükte açabilirsin."}</p>
        <div className="my-6 flex flex-wrap items-center gap-3">
          <Link className={ACTION} href="/sozluk#kesfet" onClick={() => trackEngagement("related_content_click", { placement: "quiz_result", destination: "/sozluk" })}>Yeni kelimeler keşfet</Link>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ugavole-border px-4 py-2.5 font-bold text-ugavole-text hover:bg-ugavole-surface" onClick={restart}><RotateCcw className="h-4 w-4" />Aynı turu tekrarla</button>
        </div>
        <div className="rounded-2xl border border-ugavole-border bg-ugavole-surface px-5 py-4">
          {recall ? <><h2 className="font-editorial text-2xl font-bold text-ugavole-text">Turun kelimeleri</h2>{review}</> : <details><summary className="cursor-pointer font-bold text-ugavole-text">Cevaplarını incele</summary>{review}</details>}
        </div>
        <div className="mt-6">
          <h2 className="mb-3 text-sm font-bold text-ugavole-body">Sonucunu paylaş</h2>
          <ShareButtons text={`Kıbrıslıca kelime testinde ${total} soruda ${score} doğru yaptım!`} url={shareUrl.href} />
        </div>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {recall && <Link className={LINK} href="/quiz/kibrislica">15 soruluk testi çöz</Link>}
          <Link className={LINK} href="/haberler" onClick={() => trackEngagement("related_content_click", { placement: "quiz_result", destination: "/haberler" })}>Son yazıları keşfet</Link>
        </div>
      </section>
    );
  }

  const answered = selected !== undefined;
  const correct = selected === question.definition;
  return (
    <section className="mx-auto max-w-xl px-4 py-8 sm:py-12">
      <h1 className="font-editorial text-3xl font-bold tracking-tight text-ugavole-text">{title}</h1>
      <div className="mb-2 mt-5 flex items-center justify-between text-sm font-bold text-ugavole-body">
        <span>Soru {current + 1} / {total}</span><span>{score} doğru</span>
      </div>
      <div aria-hidden="true" className="mb-5 h-1.5 overflow-hidden rounded-full bg-ugavole-surface-2">
        <div className="h-full bg-ugavole-yellow" style={{ width: `${100 * answers.length / total}%` }} />
      </div>
      <div className="rounded-3xl border border-ugavole-border bg-ugavole-surface p-5 sm:p-7">
        <p className="mb-2 text-sm font-bold text-ugavole-muted">Bu kelime ne anlama gelir?</p>
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 break-words font-editorial text-4xl font-bold leading-tight text-ugavole-text">{question.word}</h2>
        <div className="mt-5 grid gap-2.5" role="group" aria-label="Cevap seçenekleri">
          {question.options.map((option, idx) => {
            const right = answered && option === question.definition;
            const wrong = answered && option === selected && !correct;
            const color = right ? "border-emerald-600 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
              : wrong ? "border-red-600 bg-red-500/10 text-red-800 dark:text-red-200"
              : "border-ugavole-border text-ugavole-body enabled:hover:border-ugavole-yellow";
            return (
              <button key={option} type="button" disabled={answered} onClick={() => pick(option)}
                className={`flex min-h-12 items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-semibold ${color}`}>
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-sm">{right ? <Check className="h-4 w-4" /> : wrong ? <X className="h-4 w-4" /> : "ABCD"[idx]}</span>
                {option}
              </button>
            );
          })}
        </div>
        <div role="status" aria-live="polite">
          {answered && <div className="mt-5 border-t border-ugavole-border pt-4">
            <p className="font-bold text-ugavole-text">{correct ? "Doğru bildin!" : `Sözlükteki karşılığı “${question.definition}”.`}</p>
            {question.example && <p className="mt-1 leading-relaxed text-ugavole-body">“{question.example}”</p>}
          </div>}
        </div>
        {answered && <button type="button" className={`${ACTION} mt-4`} onClick={() => setCurrent(current + 1)}>{current + 1 === total ? "Sonucumu gör" : "Sonraki kelime"}</button>}
      </div>
    </section>
  );
}
