import assert from "node:assert/strict";
import test from "node:test";
import { getHoroscopeEdition } from "../src/lib/horoscopes";

function edition(date: string) {
  return getHoroscopeEdition(new Date(date));
}

test("all 12 existing sign fragments have three distinct Turkish readings", () => {
  const { periods, signs } = edition("2026-12-03T09:00:00Z");
  assert.deepEqual(signs.map(({ id }) => id), [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra",
    "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
  ]);
  const readings = signs.flatMap(({ daily, weekly, monthly }) => [daily, weekly, monthly]);
  assert.equal(new Set(readings).size, 36);
  assert.ok(readings.every((reading) => reading.split(/\s+/).length >= 18));
  assert.match(periods.daily.label, /3 Aralık 2026 Perşembe/);
  assert.equal(periods.weekly.start, "2026-11-30");
  assert.equal(periods.weekly.end, "2026-12-06");
  assert.equal(periods.monthly.label, "Aralık 2026");
});

test("a Cyprus-local daily flip changes every daily reading while leaving week and month intact", () => {
  const previous = edition("2026-12-03T21:59:59Z");
  const next = edition("2026-12-03T22:00:00Z");
  assert.equal(previous.periods.daily.start, "2026-12-03");
  assert.equal(next.periods.daily.start, "2026-12-04");
  assert.deepEqual(previous.periods.weekly, next.periods.weekly);
  assert.deepEqual(previous.periods.monthly, next.periods.monthly);
  previous.signs.forEach((sign, index) => {
    assert.notEqual(sign.daily, next.signs[index].daily);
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
