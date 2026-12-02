import "server-only";

import { unstable_cache } from "next/cache";
import { KTFF_LEAGUES, KTFF_ORIGIN, parseKtffStandings, type KtffLeague, type StandingRow } from "./standings";
import { KTFF_STANDINGS_SNAPSHOT, SNAPSHOT_CHECKED_AT } from "./standings-snapshot";

const MAX_PAGE_BYTES = 1_000_000;

async function readOfficialPage(response: Response): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("ktff_page_missing");
  const decoder = new TextDecoder("utf-8");
  let bytes = 0;
  let html = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return html + decoder.decode();
    bytes += value.byteLength;
    if (bytes > MAX_PAGE_BYTES) {
      await reader.cancel();
      throw new Error("ktff_page_too_large");
    }
    html += decoder.decode(value, { stream: true });
  }
}

type Verification = { rows: StandingRow[]; checkedAt: string };

const fetchKtffTable = unstable_cache(async (id: KtffLeague["id"]): Promise<Verification> => {
  const league = KTFF_LEAGUES.find((entry) => entry.id === id);
  if (!league) throw new Error("ktff_league_unknown");
  const response = await fetch(`${KTFF_ORIGIN}${league.path}/puan-durumu`, {
    cache: "no-store",
    redirect: "error",
    headers: { Accept: "text/html" },
    signal: AbortSignal.timeout(3_500),
  });
  if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
    throw new Error("ktff_page_unavailable");
  }
  const rows = parseKtffStandings(await readOfficialPage(response), league);
  if (!rows) throw new Error("ktff_table_invalid");
  return { rows, checkedAt: new Date().toISOString() };
}, ["sports-ktff-overall-v1"], { revalidate: 3_600 });

export async function getKtffTables() {
  return Promise.all(KTFF_LEAGUES.map(async (league) => {
    try {
      const verified = await fetchKtffTable(league.id);
      // Do not surface an indefinitely retained cache entry as a fresh fetch.
      if (Date.now() - Date.parse(verified.checkedAt) > 24 * 60 * 60 * 1_000) throw new Error("ktff_table_stale");
      return { league, ...verified, isSnapshot: false };
    } catch {
      return { league, rows: KTFF_STANDINGS_SNAPSHOT[league.id], checkedAt: SNAPSHOT_CHECKED_AT, isSnapshot: true };
    }
  }));
}
