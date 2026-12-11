import assert from "node:assert/strict";
import test from "node:test";
import { parseExchangeBulletin } from "../src/lib/api/exchange";
import { parsePharmacies } from "../src/lib/api/pharmacy";
import { KKTC_CITIES, parseMetForecast } from "../src/lib/api/weather";
import { cyprusDay } from "../src/lib/guncel";

test("Cyprus date switches locally before the UTC date", () => {
  assert.equal(cyprusDay(new Date("2026-11-30T21:59:59Z")), "2026-11-30");
  assert.equal(cyprusDay(new Date("2026-11-30T22:00:00Z")), "2026-12-01");
  assert.equal(cyprusDay(new Date("2026-07-31T21:00:00Z")), "2026-08-01");
});

test("KTEB parser skips old and undated duty entries", () => {
  const entry = (name: string, date: string) => `
    <article><h1 class="h4 title">${name}
      <table><tr><td><i class="icon-calendar-full"></i></td><td>${date}</td></tr></table>
    </h1></article>`;
  const html = `<section id="CpAll_DutyPharmacies_7_pnlTest">
    <div class="col-md-12 text-center">İSKELE BÖLGESİ</div>
    ${entry("Önceki Eczane", "30.11.2026 (Pazartesi)")}
    ${entry("Bugünkü Eczane", "01.12.2026 (Salı)")}
    ${entry("Tarihsiz Eczane", "")}
  </section>`;

  const pharmacies = parsePharmacies(html, "2026-12-01");
  assert.deepEqual(pharmacies.map(({ name, district }) => ({ name, district })), [
    { name: "Bugünkü Eczane", district: "İskele" },
  ]);
  assert.deepEqual(parsePharmacies(html, "2026-12-02"), []);
});

test("KTEB keeps distinct telephone links in official order alongside the primary number", () => {
  const html = `<section id="CpAll_DutyPharmacies_7_pnlGirne"><article><h1 class="h4 title">
    ÖZENİR ECZANESİ
    <table><tr><td><i class="icon-calendar-full"></i></td><td>11.12.2026 (Cuma)</td></tr>
    <tr><td><a href="tel:(0542) 876 06 60">Birinci</a> - <a href="tel:(0533) 876 06 60">İkinci</a>
    <a href="tel:(0542) 876 06 60">Birinci</a></td></tr></table>
  </h1></article></section>`;
  const [pharmacy] = parsePharmacies(html, "2026-12-11");
  assert.equal(pharmacy.phone, "(0542) 876 06 60");
  assert.deepEqual(pharmacy.phones, ["(0542) 876 06 60", "(0533) 876 06 60"]);
});

test("KKTCMB rates retain the bank's weekend validity, quote units and rate type", () => {
  const forex = (code: string, unit: number, buy: string, sell: string) => `
    <Resmi_Kur><Sembol>${code}</Sembol><Birim>${unit}</Birim>
      <Doviz_Alis>${buy}</Doviz_Alis><Doviz_Satis>${sell}</Doviz_Satis>
      <Efektif_Alis>0.00000</Efektif_Alis><Efektif_Satis>0.00000</Efektif_Satis>
    </Resmi_Kur>`;
  const xml = `<KKTCMB_Doviz_Kurlari>
    <Kur_Tarihi>30/11/2026</Kur_Tarihi><Duyuru_No>2026/224</Duyuru_No>
    <Gecerli_Tarih_Araligi>28/11/2026 - 30/11/2026</Gecerli_Tarih_Araligi>
    <Resmi_Kurlar>
      ${forex("USD", 1, "50.60440", "50.69550")}
      ${forex("EUR", 1, "55.50580", "55.60580")}
      ${forex("GBP", 1, "66.30990", "66.65560")}
      ${forex("JPY", 100, "31.70000", "31.90000")}
    </Resmi_Kurlar>
    <Capraz_Kurlar><Capraz_Kur><Sembol>USD</Sembol></Capraz_Kur></Capraz_Kurlar>
  </KKTCMB_Doviz_Kurlari>`;

  const bulletin = parseExchangeBulletin(xml);
  assert.equal(bulletin.rate_date, "2026-11-30");
  assert.equal(bulletin.bulletin_number, "2026/224");
  assert.equal(bulletin.valid_from, "2026-11-28");
  assert.equal(bulletin.valid_through, "2026-11-30");
  assert.deepEqual(bulletin.pairs.map(({ code, unit, buy, sell }) => [code, unit, buy, sell]), [
    ["USD", 1, 50.6044, 50.6955],
    ["EUR", 1, 55.5058, 55.6058],
    ["GBP", 1, 66.3099, 66.6556],
    ["JPY", 100, 31.7, 31.9],
  ]);
  assert.throws(() => parseExchangeBulletin(xml.replace("50.60440", "")), /geçersiz döviz satırı/);
  assert.throws(() => parseExchangeBulletin(xml.replace("28/11/2026", "31/11/2026")), /geçersiz tarih/);
});

test("MET forecast distinguishes its published model time from valid time and respects Cyprus midnight", () => {
  const row = (time: string, temperature: number, symbol_code: string) => ({
    time,
    data: {
      instant: { details: { air_temperature: temperature, relative_humidity: 73, wind_speed: 3.4 } },
      next_1_hours: { summary: { symbol_code } },
    },
  });
  const report = {
    properties: {
      meta: { updated_at: "2026-12-02T17:55:00Z" },
      timeseries: [
        row("2026-12-02T21:00:00Z", 20, "clearsky_day"),
        row("2026-12-02T22:00:00Z", 10.5, "cloudy"),
        row("2026-12-03T10:00:00Z", 16, "rainshowers_day"),
        row("2026-12-03T22:00:00Z", 9, "clearsky_night"),
      ],
    },
  };
  const current = parseMetForecast(KKTC_CITIES[0], report, new Date("2026-12-02T22:12:00Z"));
  assert.equal(current.fetched_at, "2026-12-02T17:55:00.000Z");
  assert.equal(current.valid_at, "2026-12-02T22:00:00.000Z");
  assert.equal(current.temp, 11);
  assert.equal(current.feels_like, null);
  assert.equal(current.wind_speed, 12);
  assert.deepEqual(current.forecast[0], { date: "2026-12-03", temp_min: 11, temp_max: 16, description: "Sağanak yağış", icon: "09d" });
  assert.throws(() => parseMetForecast(KKTC_CITIES[0], report, new Date("2026-12-05T12:00:00Z")), /güncel değil/);
  assert.throws(() => parseMetForecast(KKTC_CITIES[0], report, new Date("2026-12-03T04:00:00Z")), /saatlik model tahmini yok/);
});
