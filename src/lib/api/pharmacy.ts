import * as cheerio from "cheerio";
import { unstable_cache } from "next/cache";
import { cyprusDay, formatCyprusDay, PHARMACY_REFRESH_SECONDS, PHARMACY_SOURCE_URL } from "@/lib/guncel";

export const PHARMACY_MONTHLY_URL = "https://www.kteb.org/lists/dplist/?lang=tr";

export type Pharmacy = {
  id: number;
  name: string;
  address: string;
  phone: string;
  phones?: string[];
  district: string;
  open_hours: string;
  detail_url?: string;
};

export type PharmacyResponse = {
  pharmacies: Pharmacy[];
  date: string;
  source?: string;
  source_url?: string;
  checked_at?: string;
};

function phoneFields(values: string[]) {
  const phones = [...new Set(values.map((number) => number.trim()).filter(Boolean))];
  return phones.length > 1 ? { phone: phones[0], phones } : { phone: phones[0] ?? "" };
}

function normalizeDistrict(raw: string): string {
  const map: Record<string, string> = {
    "GAZİMAĞUSA": "Gazimağusa",
    "MAĞUSA": "Gazimağusa",
    "LEFKOŞA": "Lefkoşa",
    "GİRNE": "Girne",
    "GÜZELYURT": "Güzelyurt",
    "LEFKE": "Lefke",
    "İSKELE": "İskele",
    "KARPAZ": "Karpaz",
    "ÜST MESARYA": "Üst Mesarya",
    "ALT MESARYA": "Alt Mesarya",
  };
  const key = raw.toLocaleUpperCase("tr-TR").replace(/\s+BÖLGESİ$/, "").trim();
  return map[key] ?? key.charAt(0) + key.slice(1).toLocaleLowerCase("tr-TR");
}

export function parsePharmacies(html: string, day: string): Pharmacy[] {
  const $ = cheerio.load(html);
  const pharmacies: Pharmacy[] = [];
  const [year, month, date] = day.split("-");
  const expectedDate = `${date}.${month}.${year}`;

  // Her bölge paneli: id="CpAll_DutyPharmacies_7_pnl*"
  $("[id^='CpAll_DutyPharmacies_7_pnl']").each((_i, panel) => {
    // Bölge adını bölge başlığı div'inden al
    const districtRaw = $(panel)
      .find(".col-md-12.text-center")
      .first()
      .text()
      .trim();
    const district = districtRaw ? normalizeDistrict(districtRaw) : "Bilinmiyor";

    // Her eczane article'ı
    $(panel).find("article").each((_j, article) => {
      const nameEl = $(article).find("h1.h4.title, h1.title, .h4.title").first();
      const dutyDate = $(article).find(".icon-calendar-full").closest("tr").find("td").last().text().trim();
      if (dutyDate.split(/\s/)[0] !== expectedDate) return;

      // Adı temizle: sadece eczane adı metni (alt elementleri hariç)
      const name = nameEl
        .clone()
        .children()
        .remove()
        .end()
        .text()
        .trim();

      const phones = nameEl.find("a[href^='tel:']").map((_k, link) =>
        ($(link).attr("href") ?? "").slice(4)
      ).get();

      // Saat: icon-clock'dan sonraki td
      const hours = nameEl
        .find(".icon-clock")
        .closest("tr")
        .find("td")
        .last()
        .text()
        .trim();

      // Adres: icon-map-marker'dan sonraki td
      const address = nameEl
        .find(".icon-map-marker")
        .closest("tr")
        .find("td")
        .last()
        .text()
        .trim();

      // Detay linki
      const detailHref = nameEl.find("a.btn-clean").attr("href");
      const detail_url = detailHref?.startsWith("/PharmacyDetail.aspx?")
        ? new URL(detailHref, PHARMACY_SOURCE_URL).href
        : undefined;

      if (name) {
        pharmacies.push({
          id: pharmacies.length + 1,
          name,
          ...phoneFields(phones),
          address,
          district,
          open_hours: hours,
          detail_url,
        });
      }
    });
  });

  return pharmacies;
}

// The monthly report gives the year in its heading and the day/month in each row.
export function parseMonthlyPharmacies(html: string, day: string): Pharmacy[] {
  const $ = cheerio.load(html);
  const heading = $("[id$='lblListHeaderCondition']");
  const month = formatCyprusDay(day, { month: "long" });
  const year = day.slice(0, 4);
  const expectedHeading = `(TÜM BÖLGELER - ${month.toLocaleUpperCase("tr-TR")} ${year})`;
  if (heading.text().trim() !== expectedHeading) return [];

  const expectedDate = `${day.slice(8)} ${month} [${formatCyprusDay(day, { weekday: "long" })}]`;
  const pharmacies: Pharmacy[] = [];
  heading.closest("table").next("table").find("tbody > tr").each((_i, row) => {
    const cells = $(row).children("td").map((_j, cell) => $(cell).text().trim()).get();
    if (cells.length !== 5 || cells[0] !== expectedDate) return;
    const [, open_hours, name, address, phone] = cells;
    if (name && open_hours) {
      // This report has no district column. Keep the official address as published.
      const phones = phone.split(/\s*(?:[,;/]|\s[-–]\s)\s*/);
      pharmacies.push({ id: pharmacies.length + 1, name, address, ...phoneFields(phones), district: "", open_hours });
    }
  });
  return pharmacies;
}

async function readKteb(url: string): Promise<string> {
  const response = await fetch(url, {
    cache: "no-store",
    headers: { "Accept-Language": "tr-TR,tr;q=0.9" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`KTEB yanıtı: ${response.status}`);
  return response.text();
}

async function fetchPharmacies(day: string) {
  let sourceUrl = PHARMACY_SOURCE_URL;
  const daily = await readKteb(sourceUrl).catch(() => "");
  let pharmacies = parsePharmacies(daily, day);
  if (pharmacies.length === 0) {
    sourceUrl = PHARMACY_MONTHLY_URL;
    pharmacies = parseMonthlyPharmacies(await readKteb(sourceUrl), day);
  }
  if (pharmacies.length === 0) throw new Error(`KTEB ${day} için nöbet listesi sunmadı`);
  return { pharmacies, date: day, source: "kteb.org", source_url: sourceUrl, checked_at: new Date().toISOString() };
}

const loadPharmacies = unstable_cache(fetchPharmacies, ["kteb-daily-or-monthly-roster-v2"], {
  revalidate: PHARMACY_REFRESH_SECONDS,
});

export async function getPharmacySnapshot(day = cyprusDay()): Promise<PharmacyResponse> {
  const snapshot = await loadPharmacies(day);
  if (Date.now() - Date.parse(snapshot.checked_at) > 30 * 60_000) {
    // After a quiet period Next can return a stale value while revalidating.
    // Give this reader a verified roster immediately, even on the first visit.
    return fetchPharmacies(day);
  }
  return snapshot;
}

export async function scrapePharmacies(day = cyprusDay()): Promise<Pharmacy[]> {
  return (await getPharmacySnapshot(day)).pharmacies;
}
