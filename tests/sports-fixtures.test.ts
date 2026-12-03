import assert from "node:assert/strict";
import { test } from "node:test";
import { KTFF_LEAGUES } from "../src/lib/sports/standings";
import { parseKtffFixtureWeek, selectFixtureGroups } from "../src/lib/sports/fixtures";
import { KTFF_FIXTURE_SNAPSHOT } from "../src/lib/sports/fixtures-snapshot";

const [superLig, firstLig] = KTFF_LEAGUES;
const row = (number: number, score: string, flag: string, time = "14:00", origin = "https://ktff.org") => `
  <a class="league-fixture-match" href="${origin}/maclar/${number}">
    <h2 class="league-fixture-team__name">Ev ${number}</h2>
    <div class="league-fixture-result__time">${time}</div>
    <div class="league-fixture-result__score ${flag}">${score}</div>
    <h2 class="league-fixture-team__name">Konuk ${number}</h2>
  </a>`;
const group = (heading: string, ...rows: string[]) => `
  <section class="league-fixture-day"><header class="league-fixture-day__heading">${heading}</header>${rows.join("")}</section>`;
const page = (week: number, ...groups: string[]) => `
  <section class="league-fixtures-shell">
    <header class="league-fixtures-heading"><h1>AKSA Süper Lig Fikstürü</h1><span>2026-2027</span></header>
    <nav>${[12, 13, 14].map((number) => `<a class="league-rounds__item" href="${superLig.path}/fikstur?hafta=${number}">${number}</a>`).join("")}</nav>
    <div class="league-fixtures-week__badge">${week}. Hafta</div>
    <div class="league-fixtures-list">${groups.join("")}</div>
  </section>`;

test("reads official layout including final scores, 0–0, scheduled and postponed matches", () => {
  const html = page(13,
    group("05 Aralık 2026, Cumartesi", row(25410, "0 - 0", ""), row(25411, "vs", "is-pending")),
    group("07 Aralık 2026, Pazartesi", row(25412, "Ertelendi", "is-postponed")),
    group("Tarih belirlenmedi", row(25413, "vs", "is-pending", "—")),
  );
  const result = parseKtffFixtureWeek(html, superLig, 13);
  assert.ok(result);
  assert.equal(result.week, 13);
  assert.deepEqual(result.weeks, [12, 13, 14]);
  assert.deepEqual(result.matches.map(({ week, day, time, score, status }) => ({ week, day, time, score, status })), [
    { week: 13, day: "2026-12-05", time: "14:00", score: [0, 0], status: "finished" },
    { week: 13, day: "2026-12-05", time: "14:00", score: null, status: "scheduled" },
    { week: 13, day: "2026-12-07", time: "14:00", score: null, status: "postponed" },
    { week: 13, day: null, time: null, score: null, status: "date-pending" },
  ]);
});

test("rejects wrong weeks/leagues, invalid season dates and foreign match links", () => {
  const good = page(13, group("05 Aralık 2026, Cumartesi", row(25411, "vs", "is-pending")));
  assert.equal(parseKtffFixtureWeek(good, superLig, 12), null);
  assert.equal(parseKtffFixtureWeek(good, firstLig, 13), null);
  assert.equal(parseKtffFixtureWeek(good.replace("2026-2027", "2025-2026"), superLig, 13), null);
  assert.equal(parseKtffFixtureWeek(good.replace("05 Aralık", "35 Aralık"), superLig, 13), null);
  assert.equal(parseKtffFixtureWeek(good.replace("https://ktff.org", "https://example.com"), superLig, 13), null);
});

test("dated fallback shows both complete weekly selections and stops showing expired fixtures", () => {
  for (const { matches } of Object.values(KTFF_FIXTURE_SNAPSHOT)) {
    const { upcoming, results } = selectFixtureGroups(matches, "2026-12-03");
    assert.equal(upcoming?.week, 13);
    assert.equal(upcoming.matches.length, 7);
    assert.equal(results?.week, 12);
    assert.equal(results.matches.length, 7);
    assert.equal(selectFixtureGroups(matches, "2026-12-08").upcoming, null);
  }
});
