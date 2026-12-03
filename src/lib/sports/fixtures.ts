import { load } from "cheerio";
import { KTFF_ORIGIN, type KtffLeague } from "./standings";

export type FixtureMatch = {
  id: string;
  week: number;
  home: string;
  away: string;
  day: string | null;
  time: string | null;
  score: [number, number] | null;
  status: "scheduled" | "finished" | "postponed" | "date-pending";
};

export type MatchGroup = { week: number; matches: FixtureMatch[] };

export function selectFixtureGroups(matches: FixtureMatch[], today: string): {
  upcoming: MatchGroup | null;
  results: MatchGroup | null;
} {
  const upcomingMatches = matches
    .filter(({ day, status }) => (status === "scheduled" && day != null && day >= today) || status === "date-pending" || status === "postponed")
    .sort((a, b) => (a.day ?? "9999").localeCompare(b.day ?? "9999") || (a.time ?? "99:99").localeCompare(b.time ?? "99:99"));
  const upcomingWeek = upcomingMatches.find((match) => match.status === "scheduled")?.week;
  const completed = matches
    .filter((match) => match.status === "finished")
    .sort((a, b) => b.week - a.week || (b.day ?? "").localeCompare(a.day ?? "") || (b.time ?? "").localeCompare(a.time ?? ""));
  const latestWeek = completed[0]?.week;
  const pendingWeek = upcomingWeek ?? upcomingMatches.find((match) => latestWeek == null || match.week >= latestWeek)?.week;
  return {
    upcoming: pendingWeek == null ? null : {
      week: pendingWeek,
      matches: upcomingMatches.filter((match) => match.week === pendingWeek),
    },
    results: latestWeek == null ? null : {
      week: latestWeek,
      matches: completed.filter((match) => match.week === latestWeek),
    },
  };
}

export type FixtureWeek = { season: string; week: number; weeks: number[]; matches: FixtureMatch[] };

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const normalize = (value: string) => value.replace(/\s+/g, " ").trim();
const TIME = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const DATE_PENDING = /^(?:tarih(?:i)? (?:belirlenmedi|belli değil)|tarih bekleniyor|tarihsiz|program açıklanmadı|belli değil|[-–—])$/iu;
const POSTPONED = /^(?:ertelendi|tehir|ertelenen maç|postponed)$/iu;

function parseDay(text: string): string | null {
  const found = /^(\d{1,2}) ([^ ]+) (\d{4})(?:, [^,]+)?$/.exec(text);
  if (!found) return null;
  const month = MONTHS.indexOf(found[2]) + 1;
  if (!month || Number(found[1]) < 1 || Number(found[1]) > 31) return null;
  const day = `${found[3]}-${String(month).padStart(2, "0")}-${found[1].padStart(2, "0")}`;
  const parsed = new Date(day);
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === day ? day : null;
}

export function parseKtffFixtureWeek(html: string, league: KtffLeague, expectedWeek?: number): FixtureWeek | null {
  const $ = load(html);
  const shell = $(".league-fixtures-shell").first();
  const heading = normalize(shell.find(".league-fixtures-heading h1").text());
  if (heading !== league.heading.replace("Puan Durumu", "Fikstürü")) return null;
  const season = normalize(shell.find(".league-fixtures-heading span").text());
  const seasonMatch = /^(\d{4})[-–/](\d{4})$/.exec(season);
  if (!seasonMatch || Number(seasonMatch[1]) + 1 !== Number(seasonMatch[2])) return null;
  const base = `${league.path}/fikstur`;
  const weeks = shell.find(".league-rounds__item").toArray().flatMap((node) => {
    try {
      const link = new URL($(node).attr("href") ?? "", KTFF_ORIGIN);
      const label = normalize($(node).text());
      return link.origin === KTFF_ORIGIN && link.pathname === base && link.searchParams.get("hafta") === label &&
        /^\d{1,2}$/.test(label) && Number(label) >= 1 && Number(label) <= 60 ? [Number(label)] : [];
    } catch {
      return [];
    }
  });
  const week = Number(/^(\d{1,2})\. Hafta$/.exec(normalize(shell.find(".league-fixtures-week__badge").text()))?.[1]);
  if (!weeks.includes(week) || (expectedWeek != null && week !== expectedWeek)) return null;
  const matchNodes = shell.find(".league-fixtures-list .league-fixture-match").toArray();
  if (!matchNodes.length || matchNodes.length > 25) return null;
  const ids = new Set<string>();
  const matches: FixtureMatch[] = [];
  for (const node of matchNodes) {
    const row = $(node);
    const teams = row.find(".league-fixture-team__name").map((_, element) => normalize($(element).text())).get();
    if (teams.some((name) => /^bay$/iu.test(name))) continue;
    if (teams.length !== 2 || teams.some((name) => !name || name.length > 90) || teams[0] === teams[1]) return null;
    let link: URL;
    try {
      link = new URL(row.attr("href") ?? "", KTFF_ORIGIN);
    } catch {
      return null;
    }
    const id = /^\/maclar\/(\d{1,10})\/?$/.exec(link.pathname)?.[1];
    if (link.origin !== KTFF_ORIGIN || !id || ids.has(id)) return null;
    ids.add(id);
    const sourceDate = normalize(row.closest(".league-fixture-day").find(".league-fixture-day__heading").text());
    const day = parseDay(sourceDate);
    if (day && (day < `${seasonMatch[1]}-07-01` || day >= `${seasonMatch[2]}-07-01`)) return null;
    const sourceTime = normalize(row.find(".league-fixture-result__time").text());
    const time = TIME.test(sourceTime) ? sourceTime : null;
    const scoreElement = row.find(".league-fixture-result__score");
    const sourceScore = normalize(scoreElement.text());
    const scoreParts = /^(\d{1,2})\s*[-–:]\s*(\d{1,2})$/.exec(sourceScore);
    const postponed = scoreElement.hasClass("is-postponed") || POSTPONED.test(sourceScore) || POSTPONED.test(sourceDate);
    const pending = scoreElement.hasClass("is-pending") || /^(?:vs\.?|[-–—]|)$/iu.test(sourceScore);
    const score: FixtureMatch["score"] = scoreParts && !postponed && !scoreElement.hasClass("is-pending")
      ? [Number(scoreParts[1]), Number(scoreParts[2])] : null;
    if (!score && !postponed && !pending) continue;
    if (!day && !postponed && !DATE_PENDING.test(sourceDate) && sourceDate !== "") continue;
    matches.push({
      id, week, home: teams[0], away: teams[1], day, time, score,
      status: postponed ? "postponed" : score ? "finished" : day ? "scheduled" : "date-pending",
    });
  }
  return matches.length ? { season, week, weeks: [...new Set(weeks)], matches } : null;
}

export function ktffFixtureUrl(league: KtffLeague, week?: number) {
  return `${KTFF_ORIGIN}${league.path}/fikstur${week == null ? "" : `?hafta=${week}`}`;
}
