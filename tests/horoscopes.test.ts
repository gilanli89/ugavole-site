import assert from "node:assert/strict";
import test from "node:test";
import { getHoroscopeEdition, horoscopeDate } from "../src/lib/horoscopes";
import { getPublishedDailyHoroscope, readPartnerHoroscope, ZODIAC_SIGNS } from "../src/lib/api/horoscope";
import editorialEditions from "../src/data/horoscope-editions.json";

function edition(date: string) {
  return getHoroscopeEdition(new Date(date), async () => null);
}

test("all 12 existing sign fragments remain available without generated readings", async () => {
  const { signs } = await edition("2026-12-03T09:00:00Z");
  assert.deepEqual(signs.map(({ id }) => id), [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra",
    "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
  ]);
  for (const sign of signs) {
    assert.ok(sign.name && sign.dates && sign.emoji);
    assert.ok(!("weekly" in sign) && !("monthly" in sign));
  }
  assert.equal(horoscopeDate("2026-12-03"), "3 Aralık 2026 Perşembe");
});

test("the requested date flips at Cyprus midnight in winter and summer, including leap days", async () => {
  assert.equal((await edition("2026-12-03T21:59:59Z")).today, "2026-12-03");
  assert.equal((await edition("2026-12-03T22:00:00Z")).today, "2026-12-04");
  assert.equal((await edition("2026-07-31T20:59:59Z")).today, "2026-07-31");
  assert.equal((await edition("2026-07-31T21:00:00Z")).today, "2026-08-01");
  assert.equal((await edition("2028-02-28T22:00:00Z")).today, "2028-02-29");
});

test("sign comparisons use the previous real editorial edition and preserve dates during a gap", async () => {
  const sorted = [...editorialEditions].sort((a, b) => a.date.localeCompare(b.date));
  const first = sorted[0];
  const latest = sorted[sorted.length - 1];
  const afterLast = new Date(Date.parse(latest.date) + 86_400_000);
  const beforeFirst = new Date(Date.parse(first.date) - 86_400_000);
  const missing = await edition(beforeFirst.toISOString());
  assert.equal(missing.daily, null);
  assert.equal(missing.previous, null);
  for (const [index, item] of sorted.entries()) {
    const result = await edition(item.date);
    assert.equal(result.daily?.date, item.date);
    assert.deepEqual(result.previous, sorted[index - 1] ?? null);
  }
  const outage = await edition(afterLast.toISOString());
  assert.equal(outage.daily?.date, latest.date);
  assert.deepEqual(outage.previous, sorted[sorted.length - 2] ?? null);
});

test("a current attributed partner preview keeps the most recent Ugavole reading for comparison", async () => {
  const latest = [...editorialEditions].sort((a, b) => b.date.localeCompare(a.date))[0];
  const next = new Date(Date.parse(latest.date) + 86_400_000);
  const result = await getHoroscopeEdition(next, async (day) => readPartnerHoroscope({
    date: day, full: false, lang: "tr",
    attribution: { localizedHref: "https://sigastra.tr/gunluk-burc", canonicalRequired: false },
    items: ZODIAC_SIGNS.map(({ id, name }) => ({ sign: id, text: name })),
  }, day));
  assert.equal(result.daily?.date, result.today);
  assert.equal(result.daily?.author, "Sigastra");
  assert.deepEqual(result.previous, latest);
});

test("each editorial date has 12 original readings with dated source links and is selected on its day", async () => {
  const ids = ZODIAC_SIGNS.map((sign) => sign.id).sort();
  const allDates = new Set<string>();
  const allReadings = new Set<string>();
  for (const edition of editorialEditions) {
    assert.equal(allDates.has(edition.date), false);
    allDates.add(edition.date);
    assert.equal(new Date(edition.date).toISOString().slice(0, 10), edition.date);
    assert.ok(edition.overview.trim());
    assert.ok(edition.sources.length >= 1);
    for (const source of edition.sources) {
      assert.ok(source.name.trim());
      assert.equal(new URL(source.url).protocol, "https:");
    }
    assert.deepEqual(Object.keys(edition.readings).sort(), ids);
    for (const text of Object.values(edition.readings)) {
      assert.ok(text.trim());
      assert.equal(allReadings.has(text), false);
      allReadings.add(text);
    }
    const result = await getPublishedDailyHoroscope(edition.date, async () => assert.fail("Unexpected partner request"));
    assert.deepEqual(result?.readings, edition.readings);
  }
});

test("the partner edition requires a matching day, complete previews and its licensed attribution", () => {
  const day = "2026-12-12";
  const payload = {
    date: day, full: false, lang: "tr",
    attribution: { localizedHref: "https://sigastra.tr/gunluk-burc", canonicalRequired: false },
    items: ZODIAC_SIGNS.map(({ id, name }) => ({ sign: id.toUpperCase(), text: name })),
  };
  assert.equal(readPartnerHoroscope(payload, day)?.readings.aries, "Koç");
  assert.equal(readPartnerHoroscope(payload, "2026-12-11"), null);
  assert.equal(readPartnerHoroscope({ ...payload, full: true }, day), null);
  assert.equal(readPartnerHoroscope({ ...payload, items: payload.items.slice(1) }, day), null);
  assert.equal(readPartnerHoroscope({ ...payload, attribution: { ...payload.attribution, localizedHref: "https://sigastra.tr.example.org/" } }, day), null);
});

test("during an outage a past edition keeps its printed date and future editions stay hidden", async () => {
  const editions = editorialEditions.map((edition) => edition.date).sort();
  const dayBeforeFirst = new Date(Date.parse(editions[0]) - 86_400_000).toISOString().slice(0, 10);
  const latest = editions[editions.length - 1];
  const dayAfterLast = new Date(Date.parse(latest) + 86_400_000).toISOString().slice(0, 10);
  assert.equal(await getPublishedDailyHoroscope(dayBeforeFirst, async () => null), null);
  assert.equal((await getPublishedDailyHoroscope(dayAfterLast, async () => null))?.date, latest);
});
