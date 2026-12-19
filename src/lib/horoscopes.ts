import editorialEditions from "@/data/horoscope-editions.json";
import { getPublishedDailyHoroscope, ZODIAC_SIGNS } from "./api/horoscope";
import { cyprusDay, formatCyprusDay } from "./guncel";

export function horoscopeDate(day: string) {
  return formatCyprusDay(day, {
    day: "numeric", month: "long", year: "numeric", weekday: "long",
  });
}

export async function getHoroscopeEdition(
  now = new Date(),
  loadPartnerEdition?: Parameters<typeof getPublishedDailyHoroscope>[1],
) {
  const today = cyprusDay(now);
  const daily = await getPublishedDailyHoroscope(today, loadPartnerEdition);
  // An outage can make the active edition older than today. Never display
  // that same edition twice, or turn a gap in publication into a new date.
  const previous = daily && editorialEditions.reduce<(typeof editorialEditions)[number] | null>(
    (latest, edition) => edition.date < daily.date && (!latest || edition.date > latest.date)
      ? edition : latest,
    null,
  );
  return { today, signs: ZODIAC_SIGNS, daily, previous };
}
