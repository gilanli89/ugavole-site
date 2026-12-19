import { NextResponse } from "next/server";
import { KKTC_CITIES } from "@/lib/api/weather";
import { nearbySchedule } from "@/lib/content/city-guides";
import { getCurrentEvents, validateEventCalendar } from "@/lib/events/calendar";
import calendar from "@/lib/events/events.json";

export async function GET() {
  const schedule = getCurrentEvents(validateEventCalendar(calendar));
  const events = KKTC_CITIES.flatMap(city =>
    nearbySchedule(schedule, city.name).map(event => ({
      ...event,
      city: city.name,
      lat: city.lat,
      lng: city.lon,
      locationScope: "city-centre",
      url: event.source.url,
    }))
  );
  return NextResponse.json(
    { events, count: events.length },
    { headers: { "Cache-Control": "s-maxage=300" } }
  );
}
