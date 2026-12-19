import type { Article } from "@/lib/api/news";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function ArchiveCard({article}: {article: Article}) {
  return (
    <article className="min-w-0">
      <Link href={`/haber/${article.slug}`} prefetch={false} className="group block">
        {article.cover_image && (
          <div className="relative mb-3 aspect-video overflow-hidden rounded-2xl bg-ugavole-surface-2">
            <Image src={article.cover_image} alt={article.cover_alt || ""} fill sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,390px" className="object-cover motion-safe:transition-transform group-hover:scale-105" />
          </div>
        )}
        <p className="text-xs font-bold text-ugavole-muted">{article.category} · <time dateTime={article.published_at}>{formatDate(article.published_at)}</time></p>
        <h2 className="mt-2 font-editorial text-2xl font-bold leading-tight text-ugavole-text decoration-ugavole-yellow-dark underline-offset-4 group-hover:underline">{article.title}</h2>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ugavole-body">{article.excerpt}</p>
      </Link>
    </article>
  );
}
