import assert from "node:assert/strict";
import test from "node:test";
import { fetchOfficialBulletin } from "../src/lib/api/exchange";

function bulletin(day: number) {
  const date = `${day}/12/2026`;
  const rows = ["USD", "EUR", "GBP"].map((code) => `
    <Resmi_Kur><Sembol>${code}</Sembol><Birim>1</Birim>
      <Doviz_Alis>50.00</Doviz_Alis><Doviz_Satis>50.10</Doviz_Satis></Resmi_Kur>`);
  return new Response(`<KKTCMB_Doviz_Kurlari>
    <Kur_Tarihi>${date}</Kur_Tarihi><Duyuru_No>2026/232</Duyuru_No>
    <Gecerli_Tarih_Araligi>${date}</Gecerli_Tarih_Araligi>
    <Resmi_Kurlar>${rows.join("")}</Resmi_Kurlar></KKTCMB_Doviz_Kurlari>`);
}

test("KKTCMB tries the official mirror when neither the main feed nor the archive covers today", async (t) => {
  const responses = [bulletin(10), new Response(null, { status: 503 }), bulletin(12)];
  const request = t.mock.method(globalThis, "fetch", async () => responses.shift());
  assert.equal((await fetchOfficialBulletin("2026-12-12")).valid_from, "2026-12-12");
  assert.equal(request.mock.calls.length, 3);
});

test("KKTCMB keeps the most recent past bulletin if the new one is dated tomorrow", async (t) => {
  const responses = [bulletin(13), bulletin(10), bulletin(11)];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  assert.equal((await fetchOfficialBulletin("2026-12-12")).valid_from, "2026-12-11");
});

test("KKTCMB never returns a future bulletin as today's rate", async (t) => {
  t.mock.method(globalThis, "fetch", async () => bulletin(13));
  await assert.rejects(fetchOfficialBulletin("2026-12-12"), /geçerli KKTCMB/);
});
