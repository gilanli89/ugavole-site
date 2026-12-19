// City reference points, not the viewer's GPS position.
export const cities = [
  { id: "lefkosa", label: "Lefkoşa", lat: 35.1856, lng: 33.3823 },
  { id: "girne", label: "Girne", lat: 35.3317, lng: 33.3192 },
  { id: "gazimagusa", label: "Gazimağusa", lat: 35.1264, lng: 33.9419 },
  { id: "guzelyurt", label: "Güzelyurt", lat: 35.2031, lng: 32.9961 },
  { id: "iskele", label: "İskele", lat: 35.2867, lng: 33.8833 },
] as const;

const zone = "Asia/Famagusta";
const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: zone });
const clock = new Intl.DateTimeFormat("tr-TR", {
  timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
const dateLabel = new Intl.DateTimeFormat("tr-TR", {
  timeZone: zone, weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const dayMs = 86_400_000;
const rad = Math.PI / 180;
const epoch = Date.UTC(2000, 0, 1, 12);

export function islandDay(now: number) {
  return calendar.format(now);
}

export function nextDay(day: string) {
  // Increment the calendar date, not the instant: the island's DST transition can change the day length.
  return new Date(Date.parse(day + "T00:00:00Z") + dayMs).toISOString().slice(0, 10);
}

export function longDate(day: string) {
  return dateLabel.format(Date.parse(day + "T12:00:00Z"));
}

export function islandTime(iso: string) {
  return clock.format(Math.round(Date.parse(iso) / 60_000) * 60_000);
}

// USNO approximate solar coordinates, https://aa.usno.navy.mil/faq/sun_approx
function solarPosition(time: number) {
  const days = (time - epoch) / dayMs;
  const anomaly = (357.529 + 0.98560028 * days) * rad;
  const mean = (280.459 + 0.98564736 * days) % 360;
  const longitude = (mean + 1.915 * Math.sin(anomaly) + 0.020 * Math.sin(2 * anomaly)) * rad;
  const obliquity = (23.439 - 0.00000036 * days) * rad;
  const ascension = Math.atan2(Math.cos(obliquity) * Math.sin(longitude), Math.cos(longitude));
  return {
    declination: Math.asin(Math.sin(obliquity) * Math.sin(longitude)),
    correctionMinutes: 4 * (((mean - ascension / rad + 540) % 360) - 180),
  };
}

// NOAA hour-angle method for the five locations above. All events occur on
// the same UTC calendar date as the local date at these longitudes.
export function solarTimes(city: (typeof cities)[number], day: string) {
  const start = Date.parse(day + "T00:00:00Z");
  const lat = city.lat * rad;
  function crossing(elevation: number, morning = false) {
    let time = start + dayMs / 2;
    // Re-evaluate declination and the equation of time at the estimated crossing.
    for (let i = 0; i < 3; i++) {
      const { declination, correctionMinutes } = solarPosition(time);
      const angle = Math.acos(
        (Math.sin(elevation * rad) - Math.sin(lat) * Math.sin(declination)) /
        (Math.cos(lat) * Math.cos(declination))
      ) / rad;
      const minutes = 720 - 4 * (city.lng + (morning ? angle : -angle)) - correctionMinutes;
      time = start + minutes * 60_000;
    }
    return new Date(time).toISOString();
  }
  const sunsetISO = crossing(-0.833);
  const { declination } = solarPosition(Date.parse(sunsetISO));
  const westAngle = Math.acos(
    (Math.sin(declination) - Math.sin(lat) * Math.sin(-0.833 * rad)) /
    (Math.cos(lat) * Math.cos(-0.833 * rad))
  );
  return {
    date: day,
    sunriseISO: crossing(-0.833, true),
    goldenHourISO: crossing(6),
    sunsetISO,
    duskISO: crossing(-6),
    sunsetBearing: Math.round(360 - westAngle / rad),
  };
}
