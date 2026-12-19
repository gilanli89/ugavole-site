import { formatDate } from "@/lib/utils";
import { ArrowRight, BookOpen } from "lucide-react";
import ArticleContinuationLink from "@/components/news/ArticleContinuationLink";
import type { ArticleRecommendation } from "@/lib/content/related";

type Props = {
  recommendations: ArticleRecommendation[];
  dialect: boolean;
};

export default function RelatedReading({ recommendations, dialect }: Props) {
  if (!recommendations.length && !dialect) return null;
  const hasTopic = recommendations.some((item) => item.match === "topic");
  const heading = hasTopic
    ? "Bu konudan devam et"
    : recommendations.length ? "Bu kategoriden diğer yazılar" : "Kıbrıslıcanı sına";
  return (
    <section aria-labelledby="related-reading" className="mt-9 rounded-2xl border border-ugavole-border bg-ugavole-bg p-4 sm:p-6">
      <div className="mb-3 flex items-center gap-2.5">
        <BookOpen aria-hidden="true" className="h-5 w-5 shrink-0 text-ugavole-yellow-dark" />
        <h2 id="related-reading" className="font-editorial text-[1.65rem] font-bold leading-tight tracking-tight text-ugavole-text">{heading}</h2>
      </div>
      {recommendations.length > 0 && (
        <ul className="divide-y divide-ugavole-border">
          {recommendations.map(({ article, match }) => (
            <li key={article.slug}>
              <ArticleContinuationLink
                href={`/haber/${article.slug}`}
                className="group flex min-h-14 items-center justify-between gap-3 rounded-sm py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
              >
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.07em] text-ugavole-muted">
                    {match === "category" && hasTopic ? `Aynı kategoriden · ${article.category}` : article.category} · <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
                  </span>
                  <span className="mt-1 block font-editorial text-lg font-bold leading-snug text-ugavole-text decoration-ugavole-yellow-dark underline-offset-4 group-hover:underline sm:text-xl">
                    {article.title}
                  </span>
                </span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-ugavole-yellow-dark" />
              </ArticleContinuationLink>
            </li>
          ))}
        </ul>
      )}
      {dialect && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-t border-ugavole-border pt-3 text-sm font-bold text-ugavole-text">
          <ArticleContinuationLink href="/quiz/kibrislica" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">Kıbrıslıca kelime oyununu oyna</ArticleContinuationLink>
          <ArticleContinuationLink href="/sozluk" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">Kıbrıslıca sözlüğü keşfet</ArticleContinuationLink>
        </div>
      )}
    </section>
  );
}
