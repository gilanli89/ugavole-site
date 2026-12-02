import assert from "node:assert/strict";
import test from "node:test";
import { KTFF_LEAGUES, parseKtffStandings } from "../src/lib/sports/standings";
import { KTFF_STANDINGS_SNAPSHOT } from "../src/lib/sports/standings-snapshot";
import { CYPRIOT_PRESS_BRIEFS, WORLD_SPORTS_BRIEFS, filterSportsBriefs } from "../src/lib/sports/briefs";

const league = KTFF_LEAGUES[0];
const headers = "<thead><tr>" + ["#", "Takım", "O", "G", "B", "M", "A", "Y", "AV", "Puan"].map((h) => `<th>${h}</th>`).join("") + "</tr></thead>";
function makeTable(team: string, count = 15, inconsistent = false) {
  const body = Array.from({ length: count }, (_, index) => `<tr><td>${index + 1}</td><td><h6>${team} ${index}</h6></td><td>12</td><td>10</td><td>2</td><td>${inconsistent ? 1 : 0}</td><td>40</td><td>9</td><td>+31</td><td>31</td></tr>`).join("");
  return `<div class="tab-pane"><table class="table-standings--full">${headers}<tbody>${body}</tbody></table></div>`;
}
function makePage(overall: string, alt: string = makeTable("İç saha")) {
  return `<h2>${league.heading}</h2><div class="tab-content">${overall}${alt}</div>`;
}

test("KTFF parser selects the overall table and preserves source rank and deductions", () => {
  const rows = parseKtffStandings(makePage(makeTable("Takım")), league);
  assert.equal(rows?.length, 15);
  assert.deepEqual(rows?.[0], { rank: 1, team: "Takım 0", played: 12, won: 10, drawn: 2, lost: 0, goalDifference: 31, points: 31 });
  assert.equal(rows?.[14].rank, 15);
});

test("KTFF parser rejects mismatched league, home-only tab, partial or inconsistent official tables", () => {
  assert.equal(parseKtffStandings(makePage(makeTable("Takım")), KTFF_LEAGUES[1]), null);
  assert.equal(parseKtffStandings(makePage('<div class="tab-pane"></div>'), league), null);
  assert.equal(parseKtffStandings(makePage(makeTable("Takım", 3)), league), null);
  assert.equal(parseKtffStandings(makePage(makeTable("Takım", 15, true)), league), null);
});

test("verified fallback tables contain all clubs without synthesising rankings", () => {
  for (const { id } of KTFF_LEAGUES) {
    const table = KTFF_STANDINGS_SNAPSHOT[id];
    assert.equal(table.length, 15);
    assert.equal(new Set(table.map((row) => row.team)).size, 15);
    for (const [index, row] of table.entries()) {
      assert.equal(row.rank, index + 1);
      assert.equal(row.played, row.won + row.drawn + row.lost);
    }
  }
  assert.equal(KTFF_STANDINGS_SNAPSHOT["super-lig"][0].points, 32);
  assert.equal(KTFF_STANDINGS_SNAPSHOT["birinci-lig"][0].points, 28);
});

test("dated briefs never appear before verification and remain available as a historical selection", () => {
  assert.equal(filterSportsBriefs(WORLD_SPORTS_BRIEFS, "2026-12-01").length, 0);
  assert.equal(filterSportsBriefs(WORLD_SPORTS_BRIEFS, "2026-12-02").length, 3);
  assert.equal(filterSportsBriefs(WORLD_SPORTS_BRIEFS, "2026-12-16").length, 3);
  assert.equal(filterSportsBriefs(CYPRIOT_PRESS_BRIEFS, "2026-12-16").length, 3);
});
