import { formatCyprusDay } from "@/lib/guncel";

export const EXCHANGE_SOURCE = "KKTC Merkez Bankası";
export const EXCHANGE_SOURCE_URL = "https://mb.gov.ct.tr/tr/veriler/doviz_kurlari/kur_sorgulama";
export const EXCHANGE_FEED_URL = "https://mb.gov.ct.tr/kur/gunluk.xml";

export function exchangeArchiveUrl(day: string) {
  return `https://www.mb.gov.ct.tr/kur/tarih/${day.replaceAll("-", "")}`;
}

export type RatePair = {
  code: string;
  name: string;
  unit: number;
  buy: number;
  sell: number;
  updated_at: string;
};

export type ExchangeBulletin = {
  pairs: RatePair[];
  rate_date: string;
  valid_from: string;
  valid_through: string;
  bulletin_number: string;
};

export function formatExchangeDate(date: string, month: "short" | "long" = "long") {
  return formatCyprusDay(date, { day: "numeric", month, year: "numeric" });
}

export function formatExchangeValidity({ valid_from, valid_through }: ExchangeBulletin) {
  const from = formatExchangeDate(valid_from);
  return valid_from === valid_through ? from : `${from} – ${formatExchangeDate(valid_through)}`;
}

export const CURRENCY_FLAGS: Record<string, string> = {
  USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", AUD: "🇦🇺", CHF: "🇨🇭",
  SAR: "🇸🇦", JPY: "🇯🇵", CAD: "🇨🇦", DKK: "🇩🇰", SEK: "🇸🇪",
  NOK: "🇳🇴", KWD: "🇰🇼", CNY: "🇨🇳",
};
