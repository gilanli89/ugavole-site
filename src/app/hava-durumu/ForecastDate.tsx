import { getCalendarDay } from "@/lib/events/calendar";
import { formatCyprusDay } from "@/lib/guncel";

export function forecastDates(now = new Date()) {
  const today = getCalendarDay(now);
  // Advance the Famagusta calendar date, not the clock across a DST boundary.
  const next = new Date(`${today}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return { today, tomorrow: next.toISOString().slice(0, 10) };
}

type DateProps = { date: string; today: string; tomorrow: string };

export function ForecastDate({ date, today, tomorrow }: DateProps) {
  const stamp = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(stamp.getTime()) || stamp.toISOString().slice(0, 10) !== date) {
    return (
      <span className="block min-h-8 text-xs">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Tarih belirtilmedi</span>
      </span>
    );
  }
  const relative = date === today ? "Bugün" : date === tomorrow ? "Yarın" : null;
  return (
    <time dateTime={date} className="flex min-h-8 flex-col justify-end text-xs">
      {relative && <span className="font-semibold">{relative}</span>}
      <span aria-hidden="true">{formatCyprusDay(date, { weekday: "short" })}</span>
      <span className="sr-only">{formatCyprusDay(date, { day: "numeric", month: "long", weekday: "long" })}</span>
    </time>
  );
}
