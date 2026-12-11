export const CYPRUS_TIME_ZONE = "Europe/Nicosia";
export const PHARMACY_SOURCE_URL = "https://www.kteb.org/dp/?lang=tr";
export const PHARMACY_REFRESH_SECONDS = 5 * 60;
export const HOROSCOPE_REFRESH_SECONDS = 15 * 60;
export const WEATHER_REFRESH_SECONDS = 30 * 60;
export const EXCHANGE_REFRESH_SECONDS = 60 * 60;

const cyprusDayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: CYPRUS_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function cyprusDay(at = new Date()): string {
  const parts = cyprusDayFormat.formatToParts(at);
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function formatCyprusDay(day: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("tr-TR", {
    ...options,
    timeZone: CYPRUS_TIME_ZONE,
  });
}

export function pharmacyPhones(pharmacy: { phone: string; phones?: string[] }): string[] {
  return pharmacy.phones ?? (pharmacy.phone ? [pharmacy.phone] : []);
}
