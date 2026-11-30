import assert from "node:assert/strict";
import test from "node:test";
import {
  getCalendarDay,
  getCurrentEvents,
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
