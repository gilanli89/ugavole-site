import { load } from "cheerio";
import type { Article } from "../api/news";
import { cleanLegacyHtmlContent } from "../content";
import type { ContentBlock } from "./ugc";

type Teaser = Pick<Article, "title" | "excerpt">;
const sources = /^(?:kaynak(?:lar|ça|larımız)?|referanslar)(?:\s|:|$)/iu;

export function normalizeCopy(value: string) {
  return value.normalize("NFC").toLocaleLowerCase("tr")
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

// The lead, credit lines, bare links and repeated paragraphs are not additional reporting.
function independentCopy(paragraphs: string[], teaser: Teaser) {
  const lead = normalizeCopy(teaser.excerpt);
  const title = normalizeCopy(teaser.title);
  const copy = new Set<string>();
  for (const text of paragraphs) {
    if (/^\s*(?:kaynak(?:lar|ça)?|fotoğraf|görsel|kapak|video)\s*[:–-]/iu.test(text)) continue;
    const line = normalizeCopy(text.replace(/(?:https?:\/\/|www\.)\S+/gi, ""));
    if (!line || line === title || line === lead || !/\p{L}/u.test(line)) continue;
    if (lead && !line.split(lead).join("").trim()) continue;
    if (/^(?:devamı gelecek|haber güncelleniyor|detaylar gelecek|içerik hazırlanıyor|yakında|lorem ipsum\b.*)$/.test(line)) continue;
    copy.add(line);
  }
  const body = [...copy].join(" ");
  return body === lead || body === title ? "" : body;
}

export function blockCopy(blocks: ContentBlock[], teaser: Teaser) {
  const paragraphs: string[] = [];
  for (const block of blocks) {
    if (block.type === "heading" && sources.test(block.text.trim())) break;
    if (block.type === "paragraph") paragraphs.push(block.text);
  }
  return independentCopy(paragraphs, teaser);
}

// Same minimum as reader submissions, applied after removing non-body material.
export function hasArticleCopy(body: string) {
  return body.length >= 80 && new Set(body.split(" ")).size >= 5;
}

function externalSource(raw: string | undefined) {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.username || url.password || /(^|\.)ugavole\.com\.?$/i.test(url.hostname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function inspectArticle(article: Article) {
  const $ = load(cleanLegacyHtmlContent(article.content ?? ""), {}, false);
  $("script, style, template, noscript, [hidden], [aria-hidden=true]").remove();
  const source = externalSource(article.original_source_url);
  const linkedSource = Boolean(source && $("a[href]").toArray().some(node =>
    $(node).text().trim() && externalSource($(node).attr("href")) === source
  ));
  $("blockquote, figure, figcaption, cite").remove();
  const paragraphs: string[] = [];
  for (const node of $("h2, h3, p, li").toArray()) {
    const el = $(node);
    if (el.is("h2, h3")) {
      if (sources.test(el.text().trim())) break;
      continue;
    }
    if (el.find("li, p").length) continue;
    // Retain meaningful inline link labels in prose but not link-only paragraphs.
    if (el.find("a").length && !normalizeCopy(el.clone().find("a").remove().end().text())) continue;
    paragraphs.push(el.text());
  }
  return { body: independentCopy(paragraphs, article), linkedSource };
}
