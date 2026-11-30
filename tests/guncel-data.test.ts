import assert from "node:assert/strict";
import test from "node:test";
import { parsePharmacies } from "../src/lib/api/pharmacy";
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
