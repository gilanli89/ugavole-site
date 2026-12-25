import { notFound, permanentRedirect } from "next/navigation";
import { LOCAL_ARTICLES } from "@/lib/api/local-articles";

// Match old root-level links only when we have a published replacement.
// Static files and specific App Router pages take precedence over this route.
const slugs = new Set(LOCAL_ARTICLES.map(article => article.source_url.split("/").pop()));

export default async function LegacyArticle({ params, searchParams }: {
  params: Promise<{ legacySlug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { legacySlug } = await params;
  if (!slugs.has(legacySlug)) notFound();
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") query.set(key, value);
    else value?.forEach(item => query.append(key, item));
  }
  permanentRedirect("/haber/" + legacySlug + (query.size ? "?" + query : ""));
}
