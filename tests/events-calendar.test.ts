import assert from "node:assert/strict";
import test from "node:test";
import {
  getCalendarDay,
  getCalendarWeekend,
  getCurrentEvents,
  getWeekendEvents,
  validateEventCalendar,
  type CalendarEvent,
} from "../src/lib/events/calendar";
import calendar from "../src/lib/events/events.json";

const example: CalendarEvent = {
  id: "ornek-etkinlik",
  region: "north",
  title: "Örnek etkinlik",
  category: "Tiyatro",
  location: "Lefkoşa",
  venue: "Örnek sahne",
  startsOn: "2026-12-04",
  startsAt: "20:00",
  description: "Örnek açıklama",
  source: { name: "Örnek kurum", url: "https://example.com/event" },
  verifiedOn: "2026-11-30",
};

test("the bundled event snapshot has valid fields and unique IDs", () => {
  assert.deepEqual(validateEventCalendar(calendar), calendar.events);
});

test("entries with invalid dates, reversed end times, or unsafe links are rejected", () => {
  for (const event of [
    { ...example, startsOn: "2026-02-30" },
    { ...example, endsOn: "2026-12-03" },
    { ...example, endsAt: "19:59" },
    { ...example, source: { ...example.source, url: "http://example.com" } },
    { ...example, source: { ...example.source, url: "https://example.com@other.example/event" } },
  ]) {
    assert.throws(() => validateEventCalendar({ events: [event] }), /Invalid calendar entry/);
  }
  assert.throws(() => validateEventCalendar({ events: [example, example] }), /Duplicate calendar entry/);
});

test("the calendar switches date at midnight in Cyprus", () => {
  assert.equal(getCalendarDay(new Date("2026-12-03T21:59:59Z")), "2026-12-03");
  assert.equal(getCalendarDay(new Date("2026-12-03T22:00:00Z")), "2026-12-04");
});

test("events stay through their last day and upcoming entries are ordered by date and time", () => {
  const events = [
    { ...example, id: "upcoming", startsOn: "2026-12-05" },
    { ...example, id: "same-day" },
    { ...example, id: "earlier-time", startsAt: "18:00" },
    { ...example, id: "ongoing", startsOn: "2026-12-02", endsOn: "2026-12-04" },
    { ...example, id: "past", startsOn: "2026-12-03" },
  ];

  assert.deepEqual(getCurrentEvents(events, "2026-12-04").map(({ id }) => id), [
    "ongoing", "earlier-time", "same-day", "upcoming",
  ]);
  assert.deepEqual(getCurrentEvents(events, "2026-12-05").map(({ id }) => id), ["upcoming"]);
});


test("the weekend selection keeps the current weekend on Saturday and Sunday", () => {
  const firstWeekend = { startsOn: "2026-12-05", endsOn: "2026-12-06" };
  for (const day of ["2026-12-02", "2026-12-05", "2026-12-06"]) {
    assert.deepEqual(getCalendarWeekend(day), firstWeekend);
  }
  assert.deepEqual(getCalendarWeekend("2026-12-07"), { startsOn: "2026-12-12", endsOn: "2026-12-13" });
  assert.deepEqual(getCalendarWeekend("2026-12-30"), { startsOn: "2027-01-02", endsOn: "2027-01-03" });
});

test("weekend selection includes multi-day overlaps and excludes expired Saturday events on Sunday", () => {
  const events = [
    { ...example, id: "fri-only" },
    { ...example, id: "through-weekend", endsOn: "2026-12-06" },
    { ...example, id: "sat", startsOn: "2026-12-05" },
    { ...example, id: "sun", startsOn: "2026-12-06" },
    { ...example, id: "mon", startsOn: "2026-12-07" },
  ];
  assert.deepEqual(getWeekendEvents(events, "2026-12-02").map(({ id }) => id), ["through-weekend", "sat", "sun"]);
  assert.deepEqual(getWeekendEvents(events, "2026-12-06").map(({ id }) => id), ["through-weekend", "sun"]);
  assert.deepEqual(getWeekendEvents(events, "2026-12-07"), []);
});
