import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ForecastDate, forecastDates } from "../src/app/hava-durumu/ForecastDate";

test("forecast rolls over at local midnight, including DST, leap day and New Year", () => {
  for (const [instant, today, tomorrow] of [
    ["2026-12-16T21:59:59Z", "2026-12-16", "2026-12-17"],
    ["2026-12-16T22:00:00Z", "2026-12-17", "2026-12-18"],
    ["2026-07-31T21:00:00Z", "2026-08-01", "2026-08-02"],
    ["2026-03-28T21:45:00Z", "2026-03-28", "2026-03-29"],
    ["2026-10-24T21:15:00Z", "2026-10-25", "2026-10-26"],
    ["2028-02-28T10:00:00Z", "2028-02-28", "2028-02-29"],
    ["2026-12-31T10:00:00Z", "2026-12-31", "2027-01-01"],
  ]) {
    assert.deepEqual(forecastDates(new Date(instant)), { today, tomorrow });
  }
});

test("only the matching forecast date gets Yarın, including when days are missing", () => {
  const dates = forecastDates(new Date("2026-12-17T08:00:00Z"));
  const label = (date: string) => renderToStaticMarkup(createElement(ForecastDate, { date, ...dates }));
  assert.match(label("2026-12-17"), /Bugün.*Per/);
  assert.match(label("2026-12-18"), /Yarın.*>Cum<.*18 Aralık Cuma/);
  assert.match(label("2026-12-19"), />Cmt</);
  for (const day of ["2026-12-16", "2026-12-19", "2026-12-25", "", "2026-02-30", "2026-12-18T12:00Z"]) {
    assert.doesNotMatch(label(day), /Bugün|Yarın|Invalid Date/);
  }
  assert.match(label("2026-02-30"), /Tarih belirtilmedi/);
});
