"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle, ChevronDown, LayoutGrid, Link2, List as ListIcon, Plus, RotateCcw, Search, X, XCircle } from "lucide-react";
import WordDiscovery from "@/components/sozluk/WordDiscovery";
import styles from "./sozluk.module.css";
import SozlukSubmissionForm from "@/components/sozluk/SozlukSubmissionForm";
import { trackEngagement } from "@/lib/analytics/client";
import { kategoriler, type SozlukEntry } from "@/lib/sozluk-data";
import { isWordDetailSlug } from "@/lib/sozluk-detail";
import {
  compareSozlukEntries,
  matchesSozlukQuery,
  rankSozlukEntry,
  sozlukEntrySlug,
  sozlukInitial,
  TURKISH_ALPHABET,
} from "@/lib/sozluk-search";

type ViewMode = "dictionary" | "cards";

const ZORLUK_COLORS = {
  kolay: "text-emerald-700 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/60",
  orta: "text-amber-800 bg-amber-100 dark:text-amber-300 dark:bg-amber-950/60",
  zor: "text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-950/60",
};

function WordSources({ entry }: { entry: SozlukEntry }) {
  if (entry.source === "community" || !entry.references?.length) return null;
  return (
    <details className="mt-2 text-sm text-ugavole-muted">
      <summary className="w-fit cursor-pointer font-semibold">
        Kaynaklar<span className="sr-only"> · {entry.kibrisca}</span>
      </summary>
      <ul className="mt-1 space-y-1">
        {entry.references.map((source) => (
          <li key={source.url}>
            <a className="inline-block py-1 leading-6 underline underline-offset-4 hover:text-ugavole-text" href={source.url}>
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function FlipCard({ entry }: { entry: SozlukEntry }) {
  const [flipped, setFlipped] = useState(false);
  const [quizState, setQuizState] = useState<"idle" | "known" | "unknown">("idle");
  const slug = sozlukEntrySlug(entry);

  return (
    <article id={`kelime-${slug}`} className="flex min-h-48 scroll-mt-24 flex-col rounded-2xl border border-ugavole-border bg-ugavole-surface p-5">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="capitalize text-ugavole-muted">{entry.kategori}{entry.source === "community" && " · Topluluk katkısı"}</span>
        <span className={`rounded-full px-2.5 py-1 font-bold ${ZORLUK_COLORS[entry.zorluk]}`}>{entry.zorluk}</span>
      </div>
      <button
        type="button" aria-expanded={flipped} aria-controls={`anlam-${slug}`}
        onClick={() => setFlipped(!flipped)}
        className="flex flex-1 flex-col items-start justify-center gap-1 py-3 text-left"
      >
        <span className="font-editorial text-3xl font-bold text-ugavole-text">{entry.kibrisca}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-ugavole-body"><RotateCcw size={14} />{flipped ? "Anlamı gizle" : "Anlamı göster"}</span>
      </button>
      <div id={`anlam-${slug}`} hidden={!flipped}>
        <p className="font-semibold text-ugavole-text">{entry.anlam}</p>
        {entry.cumle && <p className="mt-1 leading-6 text-ugavole-body">“{entry.cumle}”</p>}
        {entry.aliases?.length ? <p className="mt-2 text-sm text-ugavole-muted">Diğer yazılışlar: {entry.aliases.join(", ")}</p> : null}
        <WordSources entry={entry} />
        <div className="mt-3 flex flex-wrap gap-2">
          {([["known", "Biliyorum", CheckCircle], ["unknown", "Tekrar çalışacağım", XCircle]] as const).map(([state, label, Icon]) => (
            <button type="button" key={state} aria-pressed={quizState === state} onClick={() => setQuizState(state)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-ugavole-border px-2.5 text-sm font-bold aria-pressed:bg-ugavole-text aria-pressed:text-ugavole-bg">
              <Icon size={15} />{label}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

function DictionaryList({ entries, searching }: { entries: SozlukEntry[]; searching: boolean }) {
  const groups = useMemo(() => {
    if (searching) return [["", entries]] as [string, SozlukEntry[]][];
    const result = new Map<string, SozlukEntry[]>();
    for (const entry of entries) {
      const initial = sozlukInitial(entry);
      const group = result.get(initial);
      if (group) group.push(entry);
      else result.set(initial, [entry]);
    }
    return [...result.entries()];
  }, [entries, searching]);

  return (
    <div className="space-y-6">
      {groups.map(([initial, group]) => (
        <section key={initial} id={initial ? `harf-${initial.toLocaleLowerCase("tr-TR")}` : undefined} className="scroll-mt-28" aria-labelledby={initial ? `harf-baslik-${initial}` : "sozluk-sonuc"}>
          {initial && <div className="mb-2 flex items-center gap-3">
            <h2 id={`harf-baslik-${initial}`} className="flex h-11 w-11 items-center justify-center rounded-xl bg-ugavole-yellow text-xl font-black text-black">
              {initial}
            </h2>
            <span className="text-sm font-bold text-ugavole-muted">{group.length} madde</span>
            <span className="h-px flex-1 bg-ugavole-border" />
            <a href="#dizin" className="shrink-0 rounded px-2 py-2 text-sm font-bold text-ugavole-body hover:underline">Dizine dön</a>
          </div>}

          <div className="overflow-hidden rounded-2xl border border-ugavole-border bg-ugavole-surface">
            {group.map((entry) => {
              const slug = sozlukEntrySlug(entry);
              return (
                <article
                  key={String(entry.id)}
                  id={`kelime-${slug}`}
                  className="scroll-mt-28 break-words border-b target:bg-ugavole-yellow/10 border-ugavole-border p-4 last:border-b-0 sm:p-5"
                >
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] sm:gap-6">
                    <div>
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 text-2xl" aria-hidden="true">{entry.emoji}</span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-editorial text-xl font-bold text-ugavole-text sm:text-2xl">{entry.kibrisca}</h3>
                            <a
                              href={`#kelime-${slug}`}
                              aria-label={`${entry.kibrisca} maddesine bağlantı`}
                              className="rounded-md p-1 text-ugavole-muted transition-colors hover:bg-ugavole-surface-2 hover:text-ugavole-text"
                            >
                              <Link2 className="h-3.5 w-3.5" />
                            </a>
                          </div>
                          {(entry.aliases?.length ?? 0) > 0 && (
                            <p className="mt-1 text-xs text-ugavole-muted">Diğer yazılışlar: {entry.aliases?.join(", ")}</p>
                          )}
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-ugavole-yellow/15 px-2.5 py-1 text-xs font-bold capitalize text-[#795400] dark:text-ugavole-yellow">
                              {entry.kategori}
                            </span>
                            {entry.source === "community" && (
                              <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-black text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                                Topluluk katkısı
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold leading-6 text-ugavole-text">{entry.anlam}</p>
                      {isWordDetailSlug(slug) && (
                        <Link href={`/sozluk/${slug}`} className="mt-2 inline-block text-sm font-bold underline decoration-ugavole-yellow decoration-2 underline-offset-4">
                          {entry.kibrisca} ne demek?
                        </Link>
                      )}
                      {entry.cumle && (
                        <p className="mt-2 border-l-2 border-ugavole-yellow pl-3 text-sm italic leading-6 text-ugavole-muted">
                          “{entry.cumle}”
                        </p>
                      )}
                      <WordSources entry={entry} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function SozlukExplorer({ entries, featured, children }: { entries: SozlukEntry[]; featured?: ReactNode; children: ReactNode }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [letter, setLetter] = useState("");
  const [view, setView] = useState<ViewMode>("dictionary");
  const [showSubmission, setShowSubmission] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const guideRef = useRef<HTMLDetailsElement>(null);
  const resultsRef = useRef<HTMLHeadingElement>(null);

  const matches = useMemo(() => entries.filter((entry) =>
    (!category || entry.kategori === category) && matchesSozlukQuery(entry, search)
  ), [entries, category, search]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of matches) {
      const initial = sozlukInitial(entry);
      map.set(initial, (map.get(initial) ?? 0) + 1);
    }
    return map;
  }, [matches]);

  const searching = Boolean(search.trim());
  const filtered = useMemo(() => {
    const result = matches.filter((entry) => !letter || sozlukInitial(entry) === letter);
    return searching ? result.sort((a, b) =>
      rankSozlukEntry(a, search) - rankSozlukEntry(b, search) || compareSozlukEntries(a, b)
    ) : result;
  }, [matches, letter, search, searching]);
  const hasFilters = searching || Boolean(category || letter);

  function resetFilters() {
    setSearch("");
    setCategory("");
    setLetter("");
  }

  useEffect(() => {
    // A reload can restore the old filtered scroll position after the full list appears.
    let frame = 0;
    function revealFragment() {
      const id = window.location.hash.slice(1);
      if (id === "sozluk-rehberi" && guideRef.current) guideRef.current.open = true;
      if (id === "kelime-oner") {
        setShowSubmission(true);
        document.getElementById("oneri-basligi")?.focus();
        return;
      }
      if (id !== "kesfet" && !id.startsWith("kelime-")) return;
      if (id === "kesfet" || !document.getElementById(id)) resetFilters();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      });
    }
    window.addEventListener("hashchange", revealFragment);
    window.addEventListener("pageshow", revealFragment);
    revealFragment();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", revealFragment);
      window.removeEventListener("pageshow", revealFragment);
    };
  }, []);

  useEffect(() => {
    if (showSubmission) document.querySelector<HTMLElement>("#oneri-basligi")?.focus();
  }, [showSubmission]);

  function openGuide() {
    if (guideRef.current) guideRef.current.open = true;
  }

  return (
    <div id="sozluk" className={styles.page}>
      <div className={styles.hero}>
        <header className={styles.intro}>
          <div className={styles.meta}><BookOpen size={18} aria-hidden="true" /> Kıbrıs Türkçesi · {entries.length} madde</div>
          <h1 className={styles.title}>Kıbrıslıca Sözlük</h1>
          <p className={styles.introText}>
            Kıbrıs ağzında duyduğun kelimelerin anlamını ve örnek cümlelerini bul. İstersen Türkçe karşılığını yaz. “Kazma” diye aradığında gusboyu da bulursun.
          </p>
          <form role="search" aria-label="Kıbrıslıca sözlük" className={styles.search} onSubmit={(event) => {
            event.preventDefault();
            resultsRef.current?.focus();
          }}>
            <Search size={20} className={styles.searchIcon} aria-hidden="true" />
            <input ref={inputRef} type="search" value={search} aria-label="Sözlükte ara" aria-controls="sozluk-maddeleri"
              placeholder="Örnek: guello ne demek"
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && <button type="button" className={styles.clear} aria-label="Aramayı temizle" onClick={() => {
              setSearch("");
              inputRef.current?.focus();
            }}><X size={18} /></button>}
          </form>
          <div className={styles.introLinks}>
            <a href="#sozluk-rehberi" onClick={openGuide}><BookOpen size={15} aria-hidden="true" /> Kullanım rehberi</a>
            <button type="button" aria-expanded={showSubmission} aria-controls="kelime-oner" onClick={() => {
              setShowSubmission(true);
              if (showSubmission) document.getElementById("oneri-basligi")?.focus();
            }}><Plus size={16} aria-hidden="true" /> Eksik kelime öner</button>
          </div>
        </header>
        <div className={hasFilters ? styles.filteredDiscovery : undefined}>
          <WordDiscovery entries={entries} />
        </div>
      </div>

      {!hasFilters && featured}

      <section id="dizin" className={styles.directory} aria-labelledby="dizin-baslik">
        <div className={styles.directoryHead}>
          <h2 id="dizin-baslik">Alfabetik dizin</h2>
          <div className={styles.tools}>
            <label className={styles.category}>
              <span className="sr-only">Kategori</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">Tüm kategoriler</option>
                {kategoriler.map((name) => <option key={name} value={name}>{name === "mekan" ? "Mekân" : name[0].toLocaleUpperCase("tr-TR") + name.slice(1)}</option>)}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </label>
            <div className={styles.viewSwitch} role="group" aria-label="Sözlük görünümü">
              <button type="button" aria-pressed={view === "dictionary"} onClick={() => setView("dictionary")}><ListIcon size={16} /> Liste</button>
              <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}><LayoutGrid size={16} /> Kartlar</button>
            </div>
          </div>
        </div>
        <div className={styles.alphabet} role="group" aria-label="Baş harfine göre kelimeler">
          <button type="button" aria-label="Tüm harfler" aria-pressed={!letter} onClick={() => setLetter("")}>A–Z</button>
          {[...TURKISH_ALPHABET, ...(counts.has("#") ? ["#"] : [])].map((initial) => (
            <button key={initial} type="button" aria-label={`${initial} harfi, ${counts.get(initial) ?? 0} kelime`}
              aria-pressed={letter === initial} disabled={!counts.has(initial) && letter !== initial}
              onClick={() => setLetter(letter === initial ? "" : initial)}>{initial}</button>
          ))}
        </div>
      </section>

      <details id="sozluk-rehberi" ref={guideRef} className="mb-4 scroll-mt-24 rounded-xl border border-ugavole-border bg-ugavole-surface px-4 sm:px-5">
        <summary className="py-3 text-base font-bold text-ugavole-text">Kıbrıs Türkçesi kullanım rehberi</summary>
        {children}
      </details>

      {showSubmission && (
        <section id="kelime-oner" className="mb-6 scroll-mt-28 rounded-xl border border-ugavole-border bg-ugavole-surface p-5" aria-labelledby="oneri-basligi">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="oneri-basligi" tabIndex={-1} className="scroll-mt-24 font-editorial text-3xl text-ugavole-text">Sözlüğe kelime öner</h2>
            <button type="button" onClick={() => { setShowSubmission(false); inputRef.current?.focus(); }} className="p-2 text-sm font-bold">Kapat</button>
          </div>
          <p className="mb-4 text-sm leading-6 text-ugavole-body">
            Kıbrıs Türkçesinde duyduğun bir kelimeyi, anlamını ve varsa örnek cümleni ekle. İsim veya e-posta istemiyoruz.
          </p>
          <SozlukSubmissionForm />
        </section>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 ref={resultsRef} tabIndex={-1} id="sozluk-sonuc" aria-live="polite" aria-atomic="true"
          className="scroll-mt-24 text-base text-ugavole-body">
          <strong>{filtered.length} madde</strong>{letter ? ` · ${letter} harfi` : ""}{category ? ` · ${category}` : ""}
          {searching ? ` · “${search.trim()}” araması` : ""}
        </h2>
        {hasFilters && <button type="button" onClick={resetFilters} className="flex min-h-10 items-center gap-1.5 px-2 text-sm font-bold"><RotateCcw size={14} /> Filtreleri temizle</button>}
      </div>

      <div id="sozluk-maddeleri">
        {filtered.length > 0 ? (
          view === "dictionary" ? <DictionaryList entries={filtered} searching={searching} /> : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((entry) => <FlipCard key={entry.id} entry={entry} />)}
            </div>
          )
        ) : (
          <div className="rounded-2xl border border-dashed border-ugavole-border px-4 py-10 text-center">
            <h3 className="font-editorial text-2xl font-bold text-ugavole-text">Kelime bulunamadı</h3>
            <p className="mt-2 text-ugavole-body">Başka bir yazılış veya kelimenin Türkçe karşılığını deneyebilirsin.</p>
            <button type="button" onClick={() => setShowSubmission(true)} className="mt-3 rounded-lg bg-ugavole-yellow px-4 py-2.5 font-bold text-black">Eksik kelimeyi öner</button>
          </div>
        )}
      </div>
      <Link href="/quiz/kibrislica" onClick={() => trackEngagement("related_content_click", { placement: "dictionary", destination: "/quiz/kibrislica" })}
        className="mt-6 inline-block rounded-lg border border-ugavole-border bg-ugavole-surface px-4 py-3 font-bold text-ugavole-text">
        15 soruluk Kıbrıslıca quizini oyna
      </Link>
    </div>
  );
}
