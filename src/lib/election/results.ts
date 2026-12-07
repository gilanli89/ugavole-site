import { load } from "cheerio";
import { ELECTION_EMBARGO_END, ELECTION_DISTRICTS, electionIsPublic, type ContestId, type DistrictId } from "./december-2026";

export type SourceNotice = { title: string; sourceUrl: string; publishedAt: string; districts: DistrictId[] };
export type ResultReport = {
  contest: ContestId;
  district: DistrictId;
  area: string;
  status: "provisional" | "final";
  sourceUrl: string;
  publishedAt: string;
  countedAt?: string;
  counted?: { opened: number; total: number };
  rows: { label: string; votes?: number; percent?: number; seats?: number }[];
};

export function officialUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 1_000) return null;
  try {
    const url = new URL(value);
    if (url.origin !== "https://ysk.gov.ct.tr" || url.username || url.password) return null;
    // Require a dated December 2026 announcement or a PDF inside its official upload archive.
    if (!/^\/2026\/12\/\d{2}\/[a-z0-9-]+\/?$/i.test(url.pathname) &&
        !/^\/wp-content\/uploads\/2026\/12\/[^/]+\.pdf$/i.test(url.pathname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

// Individually reviewed, dated TAK dispatches carrying a direct YSK briefing.
const REVIEWED_YSK_BRIEFINGS = new Set([
  "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16031",
  "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16032",
  "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16034",
  "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16036",
  "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16039",
  "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16041",
]);

// These exact completed parliamentary dispatches include a reconciled seat count.
const REVIEWED_SEAT_DISPATCHES = new Map([
  ["https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16056", "national"],
  ["https://ahbapgazetesi.com/2026/12/hm-26846cc37b4c564528a3e802/", "district"],
]);

const REVIEWED_BRT_LOCAL_AREAS = new Map([
  ["https://brtk.net/page/7903/", new Set(["guzelyurt:Güzelyurt Belediyesi · başkanlık", "lefke:Lefke Belediyesi · başkanlık"])],
  ["https://brtk.net/page/9792/", new Set([
    "guzelyurt:Güzelyurt Belediyesi · başkanlık",
    "iskele:İskele Belediyesi · başkanlık",
    "iskele:Mehmetçik–Büyükkonuk Belediyesi · başkanlık",
  ])],
]);

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function publishedTimestamp(value: unknown, now: number): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(value)) return null;
  const ms = Date.parse(value);
  if (!Number.isFinite(ms) || ms < ELECTION_EMBARGO_END || ms > now) return null;
  return new Date(ms).toISOString();
}

function shortText(value: unknown, max: number): string | null {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= max ? value.trim() : null;
}

function inRange(value: unknown, max: number, integral = true): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= max && (!integral || Number.isInteger(value));
}

export function validateReports(value: unknown, now = Date.now()): ResultReport[] {
  if (!electionIsPublic(now) || !Array.isArray(value) || value.length > 100) return [];
  const latest = new Map<string, ResultReport>();
  for (const candidate of value) {
    const item = record(candidate);
    if (!item || item.electionDate !== "2026-12-06" || (item.contest !== "parliament" && item.contest !== "local") ||
        (item.status !== "provisional" && item.status !== "final")) continue;
    const district = ELECTION_DISTRICTS.find((option) => option.id === item.district)?.id;
    const reviewedBriefing = typeof item.sourceUrl === "string" && REVIEWED_YSK_BRIEFINGS.has(item.sourceUrl);
    const seatDispatch = typeof item.sourceUrl === "string" ? REVIEWED_SEAT_DISPATCHES.get(item.sourceUrl) : undefined;
    const reviewedSeats = item.contest === "parliament" && district !== undefined &&
      (seatDispatch === "national" ? district === "geneli" : seatDispatch === "district" && district !== "geneli");
    const reviewedLocal = item.contest === "local" && typeof item.sourceUrl === "string" &&
      REVIEWED_BRT_LOCAL_AREAS.get(item.sourceUrl)?.has(`${district}:${item.area}`) === true;
    const sourceUrl = officialUrl(item.sourceUrl) ??
      (item.status === "provisional" && (reviewedBriefing || reviewedSeats || reviewedLocal) ? item.sourceUrl as string : null);
    const publishedAt = publishedTimestamp(item.publishedAt, now);
    const countedAt = item.countedAt === undefined || !publishedAt ? undefined : publishedTimestamp(item.countedAt, Date.parse(publishedAt));
    if (item.countedAt !== undefined && !countedAt) continue;
    const area = shortText(item.area, 120);
    if (!district || !sourceUrl || !publishedAt || !area || !Array.isArray(item.rows) || item.rows.length < 1 || item.rows.length > 100) continue;
    const rows = item.rows.flatMap((raw): ResultReport["rows"] => {
      const row = record(raw);
      const label = shortText(row?.label, 100);
      if (!row || !label) return [];
      const { votes, percent, seats } = row;
      if ((votes !== undefined && !inRange(votes, 10_000_000)) ||
          (percent !== undefined && !inRange(percent, 100, false)) ||
          (seats !== undefined && !inRange(seats, 50)) ||
          (votes === undefined && percent === undefined && seats === undefined)) return [];
      return [{ label, votes: votes as number | undefined, percent: percent as number | undefined, seats: seats as number | undefined }];
    });
    if (rows.length !== item.rows.length || new Set(rows.map((row) => row.label.toLocaleLowerCase("tr"))).size !== rows.length) continue;
    if ((reviewedBriefing || reviewedLocal) && rows.some((row) => row.seats !== undefined)) continue;
    if (reviewedSeats && (rows.some((row) => row.seats === undefined) ||
        (seatDispatch === "district" && rows.some((row) => row.percent !== undefined || row.votes !== undefined)) ||
        (seatDispatch === "national" && rows.reduce((sum, row) => sum + (row.seats ?? 0), 0) !== 50))) continue;
    const counted = record(item.counted);
    if (item.counted !== undefined && (!counted || !inRange(counted.total, 10_000) || counted.total < 1 ||
        !inRange(counted.opened, counted.total))) continue;
    const tally = counted ? { opened: counted.opened as number, total: counted.total as number } : undefined;
    if (item.status === "final" && tally && tally.total !== tally.opened) continue;
    const report = { contest: item.contest, status: item.status, district, sourceUrl, publishedAt, countedAt: countedAt ?? undefined, area, rows, counted: tally } satisfies ResultReport;
    const key = `${report.contest}:${report.district}:${report.area.toLocaleLowerCase("tr")}`;
    const previous = latest.get(key);
    if (!previous || (previous.status !== "final" && report.status === "final") ||
        (previous.status === report.status && previous.publishedAt < report.publishedAt)) latest.set(key, report);
  }
  return Array.from(latest.values()).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function noticeDistricts(title: string): DistrictId[] {
  const normalized = title.toLocaleLowerCase("tr").normalize("NFD")
    .replace(/\p{M}/gu, "").replace(/ı/g, "i");
  const pattern = /(?:^|[^a-z])(lefkosa|gazimagusa|magusa|girne|guzelyurt|iskele|lefke)(?=$|[^a-z])/g;
  const ids = Array.from(normalized.matchAll(pattern), (match) =>
    (match[1] === "magusa" ? "gazimagusa" : match[1]) as DistrictId);
  return ids.length ? [...new Set(ids)] : ["geneli"];
}

export function officialNotices(value: unknown, contest: ContestId, now = Date.now()): SourceNotice[] {
  if (!electionIsPublic(now) || !Array.isArray(value)) return [];
  return value.slice(0, 20).flatMap((raw): SourceNotice[] => {
    const post = record(raw);
    const rendered = shortText(record(post?.title)?.rendered, 400);
    const sourceUrl = officialUrl(post?.link);
    const rawUtc = typeof post?.date_gmt === "string" ? post.date_gmt : "";
    const publishedAt = publishedTimestamp(rawUtc.endsWith("Z") ? rawUtc : `${rawUtc}Z`, now);
    if (!rendered || !sourceUrl || !publishedAt) return [];
    const title = load(rendered, undefined, false).text().replace(/\s+/g, " ").trim();
    const normalized = title.toLocaleLowerCase("tr");
    if (!/(?:^|[^\p{L}])(?:sonuçları(?:nın|na)?|sonucu(?:nun)?)(?=$|[^\p{L}])/u.test(normalized) ||
        /(?:nasıl|adayların|adaylık|seçmen|katılım|itiraz|propaganda|takvim|muhtemel)/u.test(normalized)) return [];
    const explicitContest = contest === "parliament" ? /milletvekil|meclis/u : /yerel|belediye|muhtar|ihtiyar/u;
    return explicitContest.test(normalized) ? [{ title, sourceUrl, publishedAt, districts: noticeDistricts(title) }] : [];
  }).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
