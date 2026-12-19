import { NextRequest, NextResponse } from "next/server";
import { fetchAllNews, NEWS_SOURCES } from "@/lib/api/news";
import { canonicalCategorySlug, EDITORIAL_CATEGORIES } from "@/lib/categories";
import { listEditorialNewsPage, NEWS_PAGE_SIZE } from "@/lib/data/news-list";
import { listPublishedArticles } from "@/lib/data/content";

const ALLOWED_CATEGORIES = new Set(["tumu", ...EDITORIAL_CATEGORIES.map((category) => category.slug), "yeme-icme", "genel"]);

export async function GET(request: NextRequest) {
  const filter = (request.nextUrl.searchParams.get("kategori") ?? "tumu")
    .trim()
    .toLocaleLowerCase("tr-TR");
  const rawPage = request.nextUrl.searchParams.get("sayfa") ?? "1";
  if (!ALLOWED_CATEGORIES.has(filter) || !/^\d{1,2}$/.test(rawPage)) {
    return NextResponse.json(
      { error: "Geçersiz filtre" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
  const page = Number(rawPage);
  if (page < 1 || page > 50) {
    return NextResponse.json(
      { error: "Geçersiz sayfa" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
  const perPage = NEWS_PAGE_SIZE;
  const category = canonicalCategorySlug(filter);

  try {
    if (request.nextUrl.searchParams.get("kaynak") === "ugavole") {
      return NextResponse.json(await listEditorialNewsPage(category, page), {
        headers: { "Cache-Control": "s-maxage=120, stale-while-revalidate=300" },
      });
    }

    const withSyndication = category === "tumu" || NEWS_SOURCES.some(
      (source) => canonicalCategorySlug(source.category) === category
    );
    let articles = await (withSyndication ? fetchAllNews() : listPublishedArticles());

    if (category !== "tumu") {
      articles = articles.filter(
        (article) => canonicalCategorySlug(article.category) === category
      );
    }

    const total = articles.length;
    const paginated = articles.slice((page - 1) * perPage, page * perPage);

    return NextResponse.json(
      { articles: paginated, total, page, perPage },
      { headers: { "Cache-Control": "s-maxage=900, stale-while-revalidate=1800" } }
    );
  } catch {
    return NextResponse.json({ error: "Haberler alınamadı" }, { status: 500 });
  }
}
