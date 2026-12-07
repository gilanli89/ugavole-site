import assert from "node:assert/strict";
import { test } from "node:test";
import { ELECTION_EMBARGO_END, ELECTION_DISTRICTS, electionIsPublic, getElectionDistrict } from "../src/lib/election/december-2026";
import { officialNotices, officialUrl, validateReports } from "../src/lib/election/results";

const after = Date.parse("2026-12-06T20:00:00Z");
const sourceUrl = "https://ysk.gov.ct.tr/2026/12/06/belge/";
const report = {
  electionDate: "2026-12-06",
  contest: "parliament",
  district: "geneli",
  area: "Örnek test kapsamı",
  status: "provisional",
  publishedAt: "2026-12-06T18:00:00Z",
  sourceUrl,
  counted: { opened: 1, total: 2 },
  rows: [{ label: "Test verisi", percent: 10, votes: 0 }],
};

test("results never become public before 19:00 North Cyprus time", () => {
  assert.equal(electionIsPublic(ELECTION_EMBARGO_END - 1), false);
  assert.equal(electionIsPublic(ELECTION_EMBARGO_END), true);
  const display = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Famagusta", hour: "2-digit", minute: "2-digit" });
  assert.equal(display.format(ELECTION_EMBARGO_END), "19:00");
  assert.deepEqual(validateReports([report], ELECTION_EMBARGO_END - 1), []);
});

test("only contextual, current, attributed and internally consistent compiled results render", () => {
  assert.equal(validateReports([report], after)[0]?.rows[0].votes, 0);
  assert.deepEqual(validateReports([{ ...report, electionDate: "2022-12-25" }], after), []);
  assert.deepEqual(validateReports([{ ...report, status: "final" }], after), []);
  assert.deepEqual(validateReports([{ ...report, publishedAt: "2026-12-06T20:00:01Z" }], after), []);
  assert.deepEqual(validateReports([{ ...report, rows: [{ label: "Test verisi", percent: 111 }] }], after), []);
  assert.deepEqual(validateReports([{ ...report, sourceUrl: "https://ysk.gov.ct.tr.evil.invalid/2026/12/06/belge/" }], after), []);
  assert.equal(officialUrl("https://ysk.gov.ct.tr/wp-content/uploads/2026/12/test.pdf"), "https://ysk.gov.ct.tr/wp-content/uploads/2026/12/test.pdf");
  assert.equal(officialUrl("https://ysk.gov.ct.tr/wp-content/uploads/2025/10/test.pdf"), null);
});

test("an official final report is not replaced by a later provisional count", () => {
  const final = { ...report, status: "final", counted: undefined };
  assert.equal(validateReports([final, { ...report, publishedAt: "2026-12-06T19:30:00Z" }], after)[0]?.status, "final");
});

test("official notices keep category, publication time and status separate", () => {
  const newPost = { date_gmt: "2026-12-06T18:00:01", link: sourceUrl, title: { rendered: "Milletvekilliği Erken Genel Seçimi Sonuçlarının İlanı" } };
  assert.equal(officialNotices([newPost], "parliament", after).length, 1);
  assert.equal(officialNotices([newPost], "local", after).length, 0);
  assert.equal(officialNotices([newPost], "parliament", ELECTION_EMBARGO_END - 1).length, 0);
  assert.equal(officialNotices([{ ...newPost, date_gmt: "2026-12-06T16:59:59" }], "parliament", after).length, 0);
  assert.equal(officialNotices([{ ...newPost, title: { rendered: "Seçmen katılım sonuçları" } }], "parliament", after).length, 0);
});

test("county filtering only selects known options and keeps counted results separate", () => {
  assert.equal(ELECTION_DISTRICTS.length, 7);
  assert.equal(getElectionDistrict("guzelyurt").name, "Güzelyurt");
  assert.equal(getElectionDistrict(["guzelyurt", "girne"]).id, "geneli");
  assert.equal(getElectionDistrict("fake").id, "geneli");
  assert.equal(validateReports([{ ...report, district: "fake" }], after).length, 0);
  assert.equal(validateReports([{ ...report, district: "girne" }, { ...report, district: "iskele" }], after).length, 2);
});

test("explicitly named districts scope official notices, while unscoped notices remain in Geneli", () => {
  const post = { date_gmt: "2026-12-06T18:00:01", link: sourceUrl };
  assert.deepEqual(officialNotices([{ ...post, title: { rendered: "İskele ve Güzelyurt Milletvekilliği Sonuçları" } }], "parliament", after)[0]?.districts, ["iskele", "guzelyurt"]);
  assert.deepEqual(officialNotices([{ ...post, title: { rendered: "MAĞUSA: Belediye Seçim Sonuçları" } }], "local", after)[0]?.districts, ["gazimagusa"]);
  assert.deepEqual(officialNotices([{ ...post, title: { rendered: "Milletvekilliği Erken Genel Seçimi Sonuçları" } }], "parliament", after)[0]?.districts, ["geneli"]);
});

test("reviewed YSK briefing links are limited to exact provisional bulletins without seats", () => {
  const bulletin = { ...report, sourceUrl: "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16031", countedAt: "2026-12-06T17:55:00Z" };
  assert.equal(validateReports([bulletin], after)[0]?.countedAt, "2026-12-06T17:55:00.000Z");
  assert.deepEqual(validateReports([{ ...bulletin, sourceUrl: bulletin.sourceUrl + "?other=1" }], after), []);
  assert.deepEqual(validateReports([{ ...bulletin, status: "final", counted: undefined }], after), []);
  assert.deepEqual(validateReports([{ ...bulletin, rows: [{ label: "Not seats", seats: 26 }] }], after), []);
  assert.deepEqual(validateReports([{ ...bulletin, countedAt: "2026-12-06T19:00:00Z" }], after), []);
  assert.equal(officialUrl(bulletin.sourceUrl), null);
});

test("the overnight full-count release reconciles seats and keeps the two Güzelyurt ballots distinct", async () => {
  const { default: release } = await import("../src/lib/election/december-2026-reports.json");
  const now = Date.parse("2026-12-07T05:00:00Z");
  const accepted = validateReports(release, now);
  const national = accepted.find((entry) => entry.contest === "parliament" && entry.district === "geneli")!;
  assert.deepEqual(national.counted, { opened: 998, total: 998 });
  assert.equal(national.status, "provisional");
  assert.equal(national.rows.find((r) => r.label === "CTP")?.seats, 25);
  const districts = accepted.filter((entry) => entry.contest === "parliament" && entry.district !== "geneli");
  assert.equal(districts.length, 6);
  for (const row of national.rows) {
    assert.equal(districts.flatMap((entry) => entry.rows).filter((r) => r.label === row.label)
      .reduce((sum, r) => sum + (r.seats ?? 0), 0), row.seats);
  }
  const local = accepted.find((entry) => entry.contest === "local" && entry.district === "guzelyurt")!;
  assert.deepEqual(local.counted, { opened: 66, total: 66 });
  assert.equal(local.rows[0].votes! - local.rows[1].votes!, 266);
  const iskele = accepted.filter((entry) => entry.contest === "local" && entry.district === "iskele" && entry.counted);
  assert.deepEqual(iskele.map((entry) => entry.counted?.opened), [46, 25]);
  assert.deepEqual(iskele.map((entry) => entry.rows[0].votes! - entry.rows[1].votes!), [418, 38]);
  const lefke = accepted.find((entry) => entry.contest === "local" && entry.district === "lefke")!;
  assert.deepEqual(lefke.counted, { opened: 35, total: 35 });
  assert.equal(lefke.rows.reduce((sum, r) => sum + (r.votes ?? 0), 0), 5333);
  const nationalInput = release.find((entry) => entry.contest === "parliament" && entry.district === "geneli")!;
  assert.deepEqual(validateReports([{ ...nationalInput, district: "guzelyurt" }], now), []);
  assert.deepEqual(validateReports([{ ...nationalInput, status: "final" }], now), []);
  const localInput = release.find((entry) => entry.contest === "local" && entry.district === "guzelyurt")!;
  assert.deepEqual(validateReports([{ ...localInput, district: "girne" }], now), []);
});
