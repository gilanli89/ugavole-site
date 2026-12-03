import { load } from "cheerio";
import { unstable_cache } from "next/cache";
import { EXCHANGE_FEED_URL, EXCHANGE_SOURCE_URL, type ExchangeBulletin, type RatePair } from "@/lib/exchange";
import { cyprusDay, EXCHANGE_REFRESH_SECONDS } from "@/lib/guncel";

const MIRROR_FEED_URL = "https://www.kktcmerkezbankasi.org/kur/gunluk.xml";
const MAIN_CURRENCIES = ["USD", "EUR", "GBP"];
const CURRENCY_NAMES = new Intl.DisplayNames("tr-TR", { type: "currency", fallback: "none" });
const BANK_DATE = /\b(\d{2})\/(\d{2})\/(\d{4})\b/g;

function parseBankDates(value: string) {
  return Array.from(value.matchAll(BANK_DATE), ([, day, month, year]) => {
    const date = `${year}-${month}-${day}`;
    const parsed = new Date(`${date}T00:00:00Z`);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
      throw new Error("KKTCMB bülteninde geçersiz tarih");
    }
    return date;
  });
}

export function parseExchangeBulletin(xml: string): ExchangeBulletin {
  const $ = load(xml, { xml: true });
  const root = $("KKTCMB_Doviz_Kurlari");
  const [date] = parseBankDates(root.children("Kur_Tarihi").text());
  const validity = parseBankDates(root.children("Gecerli_Tarih_Araligi").text());
  const [validFrom] = validity;
  const validThrough = validity.at(-1);
  const number = root.children("Duyuru_No").text().trim();
  if (!date || !validFrom || !validThrough || validThrough < validFrom
    || validity.length > 2 || !/^\d{4}\/\d+$/.test(number)) {
    throw new Error("KKTCMB bülteninin tarih aralığı veya numarası okunamadı");
  }

  const rates = new Map<string, RatePair>();
  for (const element of root.children("Resmi_Kurlar").children("Resmi_Kur").toArray()) {
    const row = $(element);
    const field = (tag: string) => row.children(tag).text().trim();
    const code = field("Sembol");
    const unit = Number(field("Birim"));
    const buy = Number(field("Doviz_Alis").replace(",", "."));
    const sell = Number(field("Doviz_Satis").replace(",", "."));
    if (!/^[A-Z]{3}$/.test(code) || rates.has(code) || !Number.isSafeInteger(unit) || unit <= 0
      || !Number.isFinite(buy) || buy <= 0 || !Number.isFinite(sell) || sell <= 0) {
      throw new Error("KKTCMB bülteninde geçersiz döviz satırı");
    }
    rates.set(code, {
      code,
      name: CURRENCY_NAMES.of(code) ?? field("Isim"),
      unit,
      buy,
      sell,
      updated_at: date,
    });
  }

  const primary = MAIN_CURRENCIES.map((code) => rates.get(code));
  if (!primary.every((rate): rate is RatePair => rate !== undefined)) {
    throw new Error("KKTCMB bülteninde dolar, euro veya sterlin kuru eksik");
  }

  return {
    pairs: [...primary, ...Array.from(rates.values()).filter((rate) => !MAIN_CURRENCIES.includes(rate.code))],
    rate_date: date,
    valid_from: validFrom,
    valid_through: validThrough,
    bulletin_number: number,
  };
}

async function fetchBulletin(url: string) {
  const response = await fetch(url, {
    headers: { Accept: "application/xml, text/xml" },
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`KKTCMB kur bülteni HTTP ${response.status}`);
  const bulletin = parseExchangeBulletin(await response.text());
  return { ...bulletin, checked_at: new Date().toISOString() };
}

async function fetchOfficialBulletin(today: string) {
  const current = await fetchBulletin(EXCHANGE_FEED_URL)
    .catch(() => fetchBulletin(MIRROR_FEED_URL))
    .catch(() => null);
  if (current && current.valid_from <= today && today <= current.valid_through) return current;

  const dated = await fetchBulletin(`${EXCHANGE_SOURCE_URL}/XML/${today}`).catch(() => null);
  if (dated && dated.valid_from <= today && today <= dated.valid_through) return dated;

  if (current && current.valid_from <= today) return current;
  throw new Error("Bugün için geçerli KKTCMB kur bülteni alınamadı");
}

// Cache the validated bulletin so an invalid upstream response cannot replace it.
const loadExchangeBulletin = unstable_cache(
  fetchOfficialBulletin,
  ["kktcmb-daily-fx-bulletin-by-cyprus-day-v2"],
  { revalidate: EXCHANGE_REFRESH_SECONDS },
);

export function fetchExchangeBulletin(day = cyprusDay()) {
  return loadExchangeBulletin(day);
}
