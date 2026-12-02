import { load } from "cheerio";

export const KTFF_LEAGUES = [
  { id: "super-lig", name: "AKSA Süper Lig", path: "/ligler/aksa-super-lig-163", heading: "AKSA Süper Lig Puan Durumu" },
  { id: "birinci-lig", name: "AKSA 1. Lig", path: "/ligler/aksa-1lig-164", heading: "AKSA 1.Lig Puan Durumu" },
] as const;
export const KTFF_ORIGIN = "https://ktff.org";
export type KtffLeague = (typeof KTFF_LEAGUES)[number];
export type StandingRow = {
  rank: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalDifference: number;
  points: number;
};

// The federation page includes home/away and sidebar tables. Never substitute
// one for the overall table, and preserve KTFF's order for clubs tied on points.
export function parseKtffStandings(html: string, league: KtffLeague): StandingRow[] | null {
  const $ = load(html);
  const normalize = (value: string) => value.replace(/\s+/g, " ").trim();
  if (!$("h2").toArray().some((heading) => normalize($(heading).text()) === league.heading)) return null;

  const table = $(".tab-content > .tab-pane").first().find("table.table-standings--full").first();
  const headers = table.find("thead th").map((_, cell) => normalize($(cell).text())).get();
  if (headers.join("|") !== "#|Takım|O|G|B|M|A|Y|AV|Puan") return null;

  const rows = table.find("tbody tr").toArray();
  if (rows.length < 8 || rows.length > 24) return null;

  const teams = new Set<string>();
  const parsed: StandingRow[] = [];
  for (const [index, row] of rows.entries()) {
    const cells = $(row).children("td, th");
    if (cells.length !== 10) return null;
    const team = normalize(cells.eq(1).find("h6").text());
    const numbers = [0, 2, 3, 4, 5, 6, 7, 8, 9].map((column) => normalize(cells.eq(column).text()));
    if (!team || team.length > 90 || teams.has(team) || numbers.some((number) => !/^[+-]?\d{1,3}$/.test(number))) return null;
    const [rank, played, won, drawn, lost, scored, conceded, goalDifference, points] = numbers.map(Number);
    if (rank !== index + 1 || played < 0 || won < 0 || drawn < 0 || lost < 0 || scored < 0 || conceded < 0 ||
      won + drawn + lost !== played || scored - conceded !== goalDifference || points > won * 3 + drawn) return null;
    teams.add(team);
    parsed.push({ rank, team, played, won, drawn, lost, goalDifference, points });
  }
  return parsed;
}
