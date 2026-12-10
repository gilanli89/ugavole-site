import assert from "node:assert/strict";
import test from "node:test";
import { getHoroscopeEdition } from "../src/lib/horoscopes";
import { getPublishedDailyHoroscope, readPartnerHoroscope, ZODIAC_SIGNS } from "../src/lib/api/horoscope";
import editorialEditions from "../src/data/horoscope-editions.json";

function edition(date: string) {
  return getHoroscopeEdition(new Date(date));
}

test("all 12 existing sign fragments retain the weekly and monthly readings", () => {
  const { periods, signs } = edition("2026-12-03T09:00:00Z");
  assert.deepEqual(signs.map(({ id }) => id), [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra",
    "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
  ]);
  const readings = signs.flatMap(({ weekly, monthly }) => [weekly, monthly]);
  assert.equal(new Set(readings).size, 24);
  assert.ok(readings.every((reading) => reading.split(/\s+/).length >= 18));
  assert.match(periods.daily.label, /3 Aralık 2026 Perşembe/);
  assert.equal(periods.weekly.start, "2026-11-30");
  assert.equal(periods.weekly.end, "2026-12-06");
  assert.equal(periods.monthly.label, "Aralık 2026");
});

test("the active day flips at Cyprus midnight while week and month stay intact", () => {
  const previous = edition("2026-12-03T21:59:59Z");
  const next = edition("2026-12-03T22:00:00Z");
  assert.equal(previous.periods.daily.start, "2026-12-03");
  assert.equal(next.periods.daily.start, "2026-12-04");
  assert.deepEqual(previous.periods.weekly, next.periods.weekly);
  assert.deepEqual(previous.periods.monthly, next.periods.monthly);
  previous.signs.forEach((sign, index) => {
    assert.equal(sign.weekly, next.signs[index].weekly);
    assert.equal(sign.monthly, next.signs[index].monthly);
  });
});

test("weekly text changes at Cyprus-local Monday, not Sunday midnight UTC", () => {
  const previous = edition("2026-12-06T21:59:59Z");
  const next = edition("2026-12-06T22:00:00Z");
  assert.equal(previous.periods.weekly.start, "2026-11-30");
  assert.equal(next.periods.weekly.start, "2026-12-07");
  assert.equal(next.periods.weekly.end, "2026-12-13");
  previous.signs.forEach((sign, index) => {
    assert.notEqual(sign.weekly, next.signs[index].weekly);
    assert.equal(sign.monthly, next.signs[index].monthly);
  });
});

test("month rollover respects a Cyprus summer UTC+3 midnight and leap dates", () => {
  const previous = edition("2026-07-31T20:59:59Z");
  const next = edition("2026-07-31T21:00:00Z");
  assert.equal(previous.periods.monthly.end, "2026-07-31");
  assert.equal(next.periods.daily.start, "2026-08-01");
  assert.equal(next.periods.monthly.start, "2026-08-01");
  previous.signs.forEach((sign, index) => {
    assert.notEqual(sign.monthly, next.signs[index].monthly);
    assert.equal(sign.weekly, next.signs[index].weekly);
  });
  assert.equal(edition("2028-02-10T05:00:00Z").periods.monthly.end, "2028-02-29");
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
