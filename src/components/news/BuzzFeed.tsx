"use client";

import { Fragment, useEffect, useRef, useState, useCallback } from "react";
import BuzzCard from "./BuzzCard";
import AdBanner from "@/components/AdBanner";
import type { Article } from "@/lib/api/news";
import { EDITORIAL_CATEGORIES } from "@/lib/categories";
import { Loader2, TrendingUp, Sparkles, RefreshCw } from "lucide-react";

const TABS = [
  { label: "Tümü", slug: "tumu" },
  ...EDITORIAL_CATEGORIES,
];

type FeedPage = { articles: Article[]; total: number; page: number; perPage: number };

export default function BuzzFeed({ initialPage }: { initialPage: FeedPage }) {
  const [articles, setArticles] = useState(initialPage.articles);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("tumu");
  const [page, setPage] = useState(initialPage.page);
  const [total, setTotal] = useState(initialPage.total);
  const [failed, setFailed] = useState(false);
  const pending = useRef<AbortController | null>(null);

  const load = useCallback(async (cat: string, pg: number, reset = false) => {
    pending.current?.abort();
    const { signal } = pending.current = new AbortController();
    if (reset) setArticles([]);
    setFailed(false);
    setLoading(true);
    try {
      const res = await fetch(`/api/haberler?kaynak=ugavole&kategori=${cat}&sayfa=${pg}`, { signal });
      if (!res.ok) throw new Error("Haberler alınamadı");
      const data: FeedPage = await res.json();
      if (signal.aborted) return;
      setArticles((prev) => {
        if (reset) return data.articles;
        const seen = new Set(prev.map((article) => article.id));
        return [...prev, ...data.articles.filter((article) => !seen.has(article.id))];
      });
      setPage(pg);
      setTotal(data.total);
    } catch {
      if (!signal.aborted) setFailed(true);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => () => pending.current?.abort(), []);

  const selectTab = (next: string) => {
    if (next === tab) return;
    setTab(next);
    if (next !== "tumu") {
      void load(next, 1, true);
      return;
    }
    pending.current?.abort();
    setArticles(initialPage.articles);
    setPage(initialPage.page);
    setTotal(initialPage.total);
    setFailed(false);
    setLoading(false);
  };

  const hasMore = page < 50 && page * initialPage.perPage < total;

  const loadMore = () => {
    void load(tab, page + 1);
  };

  const [hero, ...rest] = articles;
  const trending = rest.slice(0, 4);
  const grid = rest.slice(4);

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 overflow-x-auto pb-1 mb-6 scrollbar-hide">
        {TABS.map((t) => (
          <button
            key={t.slug}
            onClick={() => selectTab(t.slug)}
            aria-pressed={tab === t.slug}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] transition-all ${
              tab === t.slug
                ? "bg-ugavole-yellow text-black shadow-sm"
                : "bg-ugavole-surface text-ugavole-body hover:bg-ugavole-surface-2 border border-ugavole-border"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading && articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-400">
          <Loader2 className="w-8 h-8 animate-spin mb-3 text-ugavole-yellow" />
          <span className="text-sm font-medium">Haberler yükleniyor...</span>
        </div>
      ) : failed && articles.length === 0 ? (
        <div className="py-16 text-center text-sm text-ugavole-muted">
          <p>Haberler yüklenemedi.</p>
          <button type="button" className="mt-2 font-bold underline" onClick={() => void load(tab, 1, true)}>
            Tekrar dene
          </button>
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-20 text-gray-400">Haber bulunamadı.</div>
      ) : (
        <>
          {hero && (
            <div className="mb-6">
              <BuzzCard article={hero} variant="hero" />
            </div>
          )}

          {trending.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-ugavole-yellow-dark" />
                <h2 className="font-editorial text-2xl font-bold text-ugavole-text">Öne çıkanlar</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {trending.map((a, i) => (
                  <BuzzCard key={`trend-${a.id}-${i}`} article={a} variant="card" />
                ))}
              </div>
            </div>
          )}

          {/* UGC bandı */}
          <div className="my-7 flex items-center justify-between gap-4 rounded-[22px] bg-ugavole-text p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-ugavole-yellow" />
                <span className="font-editorial text-xl font-bold text-ugavole-bg">Hikâyeni sen anlat</span>
              </div>
              <p className="text-gray-400 text-sm">
                Kıbrıs&apos;ta gördüğünü editörlerle paylaş, sesini duyur.
              </p>
            </div>
            <a
              href="/haber-yukle"
              className="flex-shrink-0 whitespace-nowrap rounded-xl bg-ugavole-yellow px-5 py-2.5 text-xs font-extrabold text-black transition-colors hover:bg-ugavole-yellow-dark"
            >
              Yazını gönder
            </a>
          </div>

          {/* Reklam — UGC bandı altı */}
          <AdBanner className="mb-6 rounded-xl" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {grid.map((a, i) => {
              const showAd = i > 0 && i % 6 === 0;
              return (
                <Fragment key={`grid-wrap-${a.id}-${i}`}>
                  {showAd && (
                    <div key={`ad-${i}`} className="sm:col-span-2 lg:col-span-3">
                      <AdBanner className="rounded-xl" />
                    </div>
                  )}
                  <BuzzCard article={a} variant="card" />
                </Fragment>
              );
            })}
          </div>

          {failed && <p role="status" className="mb-3 text-center text-sm text-ugavole-muted">Sonraki haberler yüklenemedi. Tekrar deneyebilirsin.</p>}

          {hasMore && (
            <div className="text-center">
              <button
                onClick={loadMore}
                disabled={loading}
                className="px-8 py-3.5 bg-ugavole-text text-ugavole-bg rounded-full text-sm font-black hover:bg-ugavole-yellow hover:text-black transition-all disabled:opacity-50 flex items-center gap-2 mx-auto"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Yükleniyor...</>
                ) : (
                  <><RefreshCw className="w-4 h-4" /> Daha fazla ({Math.max(0, total - articles.length)})</>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
