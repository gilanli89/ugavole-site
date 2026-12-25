import assert from "node:assert/strict";
import test from "node:test";
import type { CalendarEvent } from "../src/lib/events/calendar";
import { weekendMusic } from "../src/lib/events/weekend-music";

function show(id: string, extra: Partial<CalendarEvent> = {}): CalendarEvent {
  return {
    id, title: id, category: "Konser", startsOn: "2026-12-26", startsAt: "20:00",
    venue: "Sahne", location: "Lefkoşa", region: "north", description: "Konser",
    source: { name: "Program", url: "https://example.com" }, verifiedOn: "2026-12-24",
    ...extra,
  };
}

test("magazine lists the next timed music event per region and weekend day in Cyprus", () => {
  const events = [
    show("sun", { startsOn: "2026-12-27", category: "Canlı müzik" }),
    show("sat-late", { startsAt: "22:00" }), show("sat-early"),
    show("south", { region: "south", startsAt: "21:00", category: "Müzik ve dans" }),
    show("market", { category: "Pazar", startsAt: "09:00" }),
    show("untimed", { startsAt: undefined }),
    show("friday", { startsOn: "2026-12-25", endsOn: "2026-12-27" }),
  ];
  const ids = (at: string) => weekendMusic(events, new Date(at)).map(e => e.id);
  assert.deepEqual(ids("2026-12-25T10:00Z"), ["sat-early", "south", "sun"]);
  assert.deepEqual(ids("2026-12-26T18:00Z"), ["south", "sat-late", "sun"]);
  assert.deepEqual(ids("2026-12-26T22:01Z"), ["sun"]);
});

test("an empty weekend falls forward only once, even across the new year", () => {
  const events = [
    show("ended"), show("weekday", { startsOn: "2026-12-31" }),
    show("next", { startsOn: "2027-01-02" }), show("later", { startsOn: "2027-01-09" }),
  ];
  const now = new Date("2026-12-27T10:00Z");
  assert.deepEqual(weekendMusic(events, now).map(e => e.id), ["next"]);
  assert.deepEqual(weekendMusic(events.filter(e => e.id !== "next"), now), []);
});
