import { CYPRUS_TIME_ZONE, EXCHANGE_REFRESH_SECONDS } from "@/lib/guncel";

export type RatePair = {
  code: string;
  name: string;
  buy: number;
  sell: number;
  updated_at: string;
};

type SunDovizItem = {
  id: number;
  dovizcins: string;
  dovizAd: string;
  alisKur: number;
  satisKur: number;
  sonDegisiklik: string;
};

const CURRENCY_NAMES: Record<string, string> = {
  USD: "Amerikan Doları",
  EUR: "Euro",
  GBP: "İngiliz Sterlini",
  AUD: "Avustralya Doları",
  CHF: "İsviçre Frangı",
  SAR: "Suudi Riyali",
  JPY: "Japon Yeni",
  CAD: "Kanada Doları",
};

// Sun Döviz — online.sundoviz.com iframe API'si
const SUNDOVIZ_API = "https://online.sundoviz.com/services/api.php";

export function formatExchangeTime(value: string, includeDate = false): string | null {
  const hasOffset = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value);
  const timestamp = new Date(hasOffset ? value : `${value}Z`);
  if (!Number.isFinite(timestamp.getTime())) return null;
  // Sun Döviz emits KKTC wall-clock timestamps without an explicit UTC offset.
  return timestamp.toLocaleString("tr-TR", {
    timeZone: hasOffset ? CYPRUS_TIME_ZONE : "UTC",
    ...(includeDate ? { day: "numeric", month: "long", year: "numeric" } : {}),
    hour: "2-digit",
    minute: "2-digit",
  });
}

export async function fetchExchangeRates(): Promise<RatePair[]> {
  const res = await fetch(SUNDOVIZ_API, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; ugavole-bot/1.0)",
      Referer: "https://online.sundoviz.com/services/index.php",
    },
    next: { revalidate: EXCHANGE_REFRESH_SECONDS },
    signal: AbortSignal.timeout(8_000),
  });

  if (!res.ok) throw new Error(`Sun Döviz API hatası: ${res.status}`);

  const data: SunDovizItem[] = await res.json();

  const pairs = data.filter((item) => item && typeof item.dovizcins === "string"
    && typeof item.dovizAd === "string" && typeof item.sonDegisiklik === "string"
    && Number.isFinite(item.alisKur) && Number.isFinite(item.satisKur));
  if (pairs.length === 0) throw new Error("Sun Döviz geçerli kur verisi sunmadı");

  return pairs.map((item) => ({
    code: item.dovizcins,
    name: CURRENCY_NAMES[item.dovizcins] ?? item.dovizAd
      .split(" ")
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" "),
    buy: item.alisKur,
    sell: item.satisKur,
    updated_at: item.sonDegisiklik,
  }));
}
