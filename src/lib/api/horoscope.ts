import { unstable_cache } from "next/cache";
import { HOROSCOPE_REFRESH_SECONDS } from "@/lib/guncel";
import editorialEditions from "@/data/horoscope-editions.json";

export const ZODIAC_SIGNS = [
  { id: "aries", name: "Koç", emoji: "♈", dates: "21 Mar – 19 Nis" },
  { id: "taurus", name: "Boğa", emoji: "♉", dates: "20 Nis – 20 May" },
  { id: "gemini", name: "İkizler", emoji: "♊", dates: "21 May – 20 Haz" },
  { id: "cancer", name: "Yengeç", emoji: "♋", dates: "21 Haz – 22 Tem" },
  { id: "leo", name: "Aslan", emoji: "♌", dates: "23 Tem – 22 Ağu" },
  { id: "virgo", name: "Başak", emoji: "♍", dates: "23 Ağu – 22 Eyl" },
  { id: "libra", name: "Terazi", emoji: "♎", dates: "23 Eyl – 22 Eki" },
  { id: "scorpio", name: "Akrep", emoji: "♏", dates: "23 Eki – 21 Kas" },
  { id: "sagittarius", name: "Yay", emoji: "♐", dates: "22 Kas – 21 Ara" },
  { id: "capricorn", name: "Oğlak", emoji: "♑", dates: "22 Ara – 19 Oca" },
  { id: "aquarius", name: "Kova", emoji: "♒", dates: "20 Oca – 18 Şub" },
  { id: "pisces", name: "Balık", emoji: "♓", dates: "19 Şub – 20 Mar" },
] as const;

type DailyHoroscope = {
  date: string;
  overview: string;
  author: string;
  sources: { name: string; url: string }[];
  readings: Record<string, string>;
};

type ProviderResponse = {
  date?: string;
  full?: boolean;
  lang?: string;
  attribution?: { localizedHref?: string; canonicalRequired?: boolean };
  items?: { sign?: string; text?: string }[];
};

export function readPartnerHoroscope(data: ProviderResponse, day: string): DailyHoroscope | null {
  if (data.date !== day || data.lang !== "tr" || data.full !== false ||
      data.attribution?.canonicalRequired !== false || !Array.isArray(data.items)) return null;

  const credit = data.attribution.localizedHref;
  if (!credit || !/^https:\/\/sigastra\.(tr|com)\//.test(credit)) return null;
  const readings: Record<string, string> = {};
  for (const { id } of ZODIAC_SIGNS) {
    const text = data.items.find((item) => item?.sign?.toLowerCase() === id)?.text?.trim();
    if (!text) return null;
    readings[id] = text;
  }

  return {
    date: day,
    author: "Sigastra",
    overview: "Sigastra’nın bu tarih için yayımladığı kısa Türkçe yorumları aşağıda okuyabilirsin. Kaynak bağlantısı yorumların tamamına götürür.",
    sources: [{ name: "Powered by Sigastra", url: credit }],
    readings,
  };
}

const fetchPartnerEdition = unstable_cache(async (day: string): Promise<DailyHoroscope | null> => {
  try {
    const response = await fetch("https://sigastra.com/api/v1/daily?lang=tr", {
      cache: "no-store",
      headers: { Referer: "https://ugavole.com/guncel/burclar" },
      signal: AbortSignal.timeout(5_000),
    });
    if (response.ok) return readPartnerHoroscope(await response.json(), day);
  } catch {
    // The page keeps its last dated editorial edition during partner outages.
  }
  return null;
}, ["sigastra-licensed-daily-teasers"], { revalidate: HOROSCOPE_REFRESH_SECONDS });

export async function getPublishedDailyHoroscope(day: string, loadPartnerEdition = fetchPartnerEdition): Promise<DailyHoroscope | null> {
  const local = editorialEditions.reduce<(typeof editorialEditions)[number] | undefined>((latest, edition) =>
    edition.date <= day && (!latest || edition.date > latest.date) ? edition : latest, undefined);
  const editorial = local ? { ...local, author: "Ugavole Editörleri" } : null;
  if (editorial?.date === day) return editorial;
  return (await loadPartnerEdition(day)) ?? editorial;
}
