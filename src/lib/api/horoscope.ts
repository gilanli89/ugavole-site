import { unstable_cache } from "next/cache";
import { HOROSCOPE_REFRESH_SECONDS } from "@/lib/guncel";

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

type Reading = { text: string; url: string };
type DailyHoroscopes = Record<string, Reading>;
type ProviderResponse = {
  date?: string;
  full?: boolean;
  lang?: string;
  items?: Array<{ sign: string; text: string; url: string }>;
};

export const fetchDailyHoroscopes = unstable_cache(async (day: string): Promise<DailyHoroscopes> => {
  const response = await fetch("https://sigastra.com/api/v1/daily?lang=tr", {
    cache: "no-store",
    headers: { Referer: "https://ugavole.com/guncel/burclar" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`Sigastra yanıtı: ${response.status}`);

  const data: ProviderResponse = await response.json();
  if (data.date !== day || data.full !== false || data.lang !== "tr" || !Array.isArray(data.items)) {
    throw new Error("Sigastra bugün için Türkçe özet yayınlamadı");
  }

  const readings: DailyHoroscopes = {};
  for (const sign of ZODIAC_SIGNS) {
    const item = data.items.find((entry) => entry.sign?.toLowerCase() === sign.id);
    if (!item?.text?.trim() || !item.url?.startsWith("https://sigastra.com/tr/")) {
      throw new Error(`Sigastra burç özeti eksik: ${sign.id}`);
    }
    readings[sign.id] = { text: item.text.trim(), url: item.url };
  }
  return readings;
}, ["sigastra-tr-horoscopes-by-cyprus-day"], { revalidate: HOROSCOPE_REFRESH_SECONDS });
