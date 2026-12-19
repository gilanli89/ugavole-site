"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookOpen, RotateCcw, Shuffle } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/client";
import type { SozlukEntry } from "@/lib/sozluk-data";
import { shuffled } from "@/lib/sozluk-quiz";
import { normalizeSozlukText, sozlukEntrySlug } from "@/lib/sozluk-search";
import styles from "./sozluk.module.css";

const ROUND_SIZE = 3;

function pickRound(entries: SozlukEntry[], previous: SozlukEntry[] = []) {
  const pool = shuffled(entries);
  const recent = new Set(previous.map((entry) => entry.id));
  const names = new Set<string>();
  const round: SozlukEntry[] = [];
  for (const entry of [...pool.filter((word) => !recent.has(word.id)), ...previous]) {
    const variants = [entry.kibrisca, ...(entry.aliases ?? [])].map(normalizeSozlukText);
    if (variants.some((name) => names.has(name))) continue;
    round.push(entry);
    variants.forEach((name) => names.add(name));
    if (round.length === ROUND_SIZE) break;
  }
  return round;
}

export default function WordDiscovery({ entries }: { entries: SozlukEntry[] }) {
  const [round, setRound] = useState<SozlukEntry[]>([]);
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setRound(pickRound(entries));
      setIndex(0);
    });
    return () => cancelAnimationFrame(frame);
  }, [entries]);

  useEffect(() => {
    if (interacted.current) heading.current?.focus({ preventScroll: true });
  }, [round, index]);

  if (!entries.length) return null;
  const entry = round[index];
  const last = index + 1 === round.length;
  const quizUrl = "/quiz/kibrislica?kelimeler=" + round.map(sozlukEntrySlug).join(",");

  return (
    <section id="kesfet" className={styles.discovery} aria-label="Rastgele kelime keşfi">
      <div className={styles.discoveryTop}>
        <span><Shuffle size={17} aria-hidden="true" /> Rastgele kelime</span>
        <span className={styles.progress} aria-label={`Kelime ${index + 1} / ${round.length || ROUND_SIZE}`}>
          {index + 1} / {round.length || ROUND_SIZE}
        </span>
      </div>
      {entry ? (
        <>
          <div className={styles.word} aria-live="polite" aria-atomic="true">
            <h2 tabIndex={-1} ref={heading}>{entry.kibrisca}</h2>
            {entry.source === "community" && <small>Topluluk katkısı</small>}
            <p>{entry.anlam}</p>
            {entry.cumle && <blockquote>“{entry.cumle}”</blockquote>}
          </div>
          <div className={styles.discoveryFoot}>
            {last ? (
              <>
                <Link
                  href={quizUrl}
                  prefetch={false}
                  className={styles.goldButton}
                  onClick={() => trackEngagement("related_content_click", { placement: "dictionary", destination: quizUrl })}
                >
                  Bu kelimelerle quize başla
                </Link>
                <button type="button" className={styles.again} onClick={() => {
                  interacted.current = true;
                  setRound(pickRound(entries, round));
                  setIndex(0);
                }}>
                  <RotateCcw size={15} aria-hidden="true" /> Yeni tur
                </button>
              </>
            ) : (
              <>
                <button type="button" className={styles.goldButton} onClick={() => {
                  interacted.current = true;
                  setIndex(index + 1);
                }}>
                  Sıradaki kelime
                </button>
                <span>Tur sonunda {round.length} soruluk quiz</span>
              </>
            )}
          </div>
        </>
      ) : (
        <div className={styles.word}>
          <BookOpen size={30} aria-hidden="true" />
          <p>Keşif kelimeleri hazırlanıyor…</p>
        </div>
      )}
    </section>
  );
}
