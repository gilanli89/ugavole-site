import * as cheerio from "cheerio";
import { unstable_cache } from "next/cache";
import { cyprusDay, PHARMACY_REFRESH_SECONDS, PHARMACY_SOURCE_URL } from "@/lib/guncel";

export type Pharmacy = {
  id: number;
  name: string;
  address: string;
  phone: string;
  district: string;
  open_hours: string;
  detail_url?: string;
};

export type PharmacyResponse = {
  pharmacies: Pharmacy[];
  date: string;
  source?: string;
  checked_at?: string;
};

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

      // Telefon: href="tel:..." olan link
      let phone = "";
      nameEl.find("a[href^='tel:']").each((_k, a) => {
        const num = ($(a).attr("href") ?? "").replace("tel:", "").trim();
        if (num) { phone = num; return false; } // ilk geçerli numarayı al
      });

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
          phone,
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

const loadPharmacies = unstable_cache(async (day: string) => {
  const response = await fetch(PHARMACY_SOURCE_URL, {
    cache: "no-store",
    headers: { "Accept-Language": "tr-TR,tr;q=0.9" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`KTEB yanıtı: ${response.status}`);
  const pharmacies = parsePharmacies(await response.text(), day);
  if (pharmacies.length === 0) throw new Error(`KTEB ${day} için nöbet listesi sunmadı`);
  return { pharmacies, date: day, source: "kteb.org", checked_at: new Date().toISOString() };
}, ["kteb-pharmacy-snapshot-by-cyprus-day"], { revalidate: PHARMACY_REFRESH_SECONDS });

export async function getPharmacySnapshot(day = cyprusDay()): Promise<PharmacyResponse> {
  const snapshot = await loadPharmacies(day);
  if (Date.now() - Date.parse(snapshot.checked_at) > PHARMACY_REFRESH_SECONDS * 6_000) {
    throw new Error("KTEB nöbet listesi yakın zamanda doğrulanamadı");
  }
  return snapshot;
}

export async function scrapePharmacies(day = cyprusDay()): Promise<Pharmacy[]> {
  return (await getPharmacySnapshot(day)).pharmacies;
}
