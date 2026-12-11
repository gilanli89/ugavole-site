import assert from "node:assert/strict";
import test from "node:test";
import { parseMonthlyPharmacies } from "../src/lib/api/pharmacy";

test("KTEB monthly fallback matches the report month, year and exact duty day", () => {
  const row = (date: string, name: string) =>
    `<tr><td>${date}</td><td>08:00 - 20:00</td><td>${name}</td><td>Yeni Erenköy</td><td>0123</td></tr>`;
  const html = `
    <table><tr><td><span id="CpAll_DutyPharmacyList_7_lblListHeaderCondition">(TÜM BÖLGELER - ARALIK 2026)</span></td></tr></table>
    <table><tbody>
      ${row("09 Aralık [Çarşamba]", "Önceki gün")}
      ${row("10 Aralık [Perşembe]", "Örnek Eczanesi")}
      ${row("11 Aralık [Cuma]", "Sonraki gün")}
    </tbody></table>`;

  assert.deepEqual(parseMonthlyPharmacies(html, "2026-12-10"), [{
    id: 1, name: "Örnek Eczanesi", address: "Yeni Erenköy", phone: "0123",
    open_hours: "08:00 - 20:00", district: "",
  }]);
  const [withTwoNumbers] = parseMonthlyPharmacies(html.replaceAll("0123", "(0392) 123 45 67 - (0533) 123 45 67"), "2026-12-10");
  assert.equal(withTwoNumbers.phone, "(0392) 123 45 67");
  assert.deepEqual(withTwoNumbers.phones, ["(0392) 123 45 67", "(0533) 123 45 67"]);
  assert.deepEqual(parseMonthlyPharmacies(html, "2025-12-10"), []);
  assert.deepEqual(parseMonthlyPharmacies(html, "2026-11-10"), []);
  assert.deepEqual(parseMonthlyPharmacies(html.replace("ARALIK 2026", "KASIM 2026"), "2026-12-10"), []);
  assert.deepEqual(parseMonthlyPharmacies(html.replace("10 Aralık [Perşembe]", "10 Aralık [Cuma]"), "2026-12-10"), []);
});
