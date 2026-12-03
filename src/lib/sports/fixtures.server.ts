import "server-only";

import { unstable_cache } from "next/cache";
import { parseKtffFixtureWeek, ktffFixtureUrl, selectFixtureGroups, type FixtureWeek } from "./fixtures";
import { FIXTURE_SNAPSHOT_CHECKED_AT, KTFF_FIXTURE_SNAPSHOT } from "./fixtures-snapshot";
import { KTFF_LEAGUES, type KtffLeague } from "./standings";

const MAX_PAGE_BYTES = 1_000_000;
const MAX_CACHE_AGE_MS = 24 * 60 * 60 * 1_000;

async function readFixturePage(league: KtffLeague, week?: number): Promise<FixtureWeek> {
  const response = await fetch(ktffFixtureUrl(league, week), {
    cache: "no-store",
    redirect: "error",
    headers: { Accept: "text/html" },
    signal: AbortSignal.timeout(6_000),
  });
  const reader = response.body?.getReader();
  if (!response.ok || !response.headers.get("content-type")?.includes("text/html") || !reader) {
    await reader?.cancel();
    throw new Error("ktff_fixture_page_unavailable");
  }
  const decoder = new TextDecoder();
  let size = 0;
  let html = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_PAGE_BYTES) {
      await reader.cancel();
      throw new Error("ktff_fixture_page_too_large");
    }
    html += decoder.decode(value, { stream: true });
  }
  const parsed = parseKtffFixtureWeek(html + decoder.decode(), league, week);
  if (!parsed) throw new Error("ktff_fixture_page_invalid");
  return parsed;
}

const getFixtureWeek = unstable_cache(
  async (id: KtffLeague["id"], week: number | null) => {
    const league = KTFF_LEAGUES.find((value) => value.id === id);
    if (!league) throw new Error("ktff_fixture_league_unknown");
    return { data: await readFixturePage(league, week ?? undefined), checkedAt: new Date().toISOString() };
  },
  ["sports-ktff-fixture-week-v1"], { revalidate: 900 },
);

async function loadFixtureWeek(id: KtffLeague["id"], week?: number) {
  const found = await getFixtureWeek(id, week ?? null);
  if (Date.now() - Date.parse(found.checkedAt) > MAX_CACHE_AGE_MS) throw new Error("ktff_fixture_week_stale");
  return found;
}

export async function getKtffFixtures(today: string) {
  return Promise.all(KTFF_LEAGUES.map(async (league) => {
    const snapshot = KTFF_FIXTURE_SNAPSHOT[league.id];
    const saved = selectFixtureGroups(snapshot.matches, today);
    const fixtureUrl = ktffFixtureUrl(league);
    const fallback = {
      league, fixtureUrl, season: "2026-2027", checkedAt: FIXTURE_SNAPSHOT_CHECKED_AT,
      upcoming: saved.upcoming, results: saved.results,
      upcomingSource: snapshot.scheduleSource, resultsSource: snapshot.resultsSource,
      upcomingIsSnapshot: true, resultsIsSnapshot: true,
    };
    try {
      const latest = await loadFixtureWeek(league.id);
      const { data } = latest;
      const year = Number(today.slice(0, 4)) - (today.slice(5) < "07-01" ? 1 : 0);
      if (data.season !== `${year}-${year + 1}`) return fallback;
      const activeGroups = selectFixtureGroups(data.matches, today);
      const dates = data.matches.flatMap((match) => match.day ? [match.day] : []).sort();
      const upcomingAnchorStale = dates.length > 0 && (
        Date.parse(today) - Date.parse(dates.at(-1) ?? today) > 21 * MAX_CACHE_AGE_MS
      );
      // A response for an old week is not a current schedule (e.g. a stale origin cache).
      if (upcomingAnchorStale && saved.upcoming) return fallback;
      const previous = data.weeks.includes(data.week - 1) ? data.week - 1 : null;
      const next = data.weeks.includes(data.week + 1) ? data.week + 1 : null;
      const hasDatedUpcoming = activeGroups.upcoming?.matches.some((match) => match.status === "scheduled");
      const [prevData, nextData] = await Promise.all([
        activeGroups.results || previous == null ? null : loadFixtureWeek(league.id, previous).catch(() => null),
        hasDatedUpcoming || next == null ? null : loadFixtureWeek(league.id, next).catch(() => null),
      ]);
      const extraMatches = [prevData, nextData].flatMap((entry) => entry?.data.season === data.season ? entry.data.matches : []);
      const groups = selectFixtureGroups([...data.matches, ...extraMatches], today);
      const allowFallback = data.season === fallback.season;
      return {
        league, fixtureUrl, season: data.season, checkedAt: latest.checkedAt,
        upcoming: groups.upcoming ?? (allowFallback ? saved.upcoming : null),
        results: groups.results ?? (allowFallback ? saved.results : null),
        upcomingSource: groups.upcoming ? ktffFixtureUrl(league, groups.upcoming.week) : snapshot.scheduleSource,
        resultsSource: groups.results ? ktffFixtureUrl(league, groups.results.week) : snapshot.resultsSource,
        upcomingIsSnapshot: !groups.upcoming,
        resultsIsSnapshot: !groups.results,
      };
    } catch {
      return fallback;
    }
  }));
}
