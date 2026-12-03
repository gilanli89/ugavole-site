import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { fetchExchangeBulletin } from "@/lib/api/exchange";
import { CURRENCY_FLAGS, EXCHANGE_SOURCE, EXCHANGE_SOURCE_URL, formatExchangeValidity } from "@/lib/exchange";
import { cyprusDay, EXCHANGE_REFRESH_SECONDS } from "@/lib/guncel";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "KKTC Döviz Kurları | Dolar, Euro ve Sterlin",
  description: "KKTC Merkez Bankası’nın resmî döviz kurları. Bugün dolar, euro ve sterlin kaç TL? Alış ve satış fiyatlarını bültenin geçerlilik tarihiyle görün.",
  path: "/guncel/doviz",
});

const rateFormat = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 5,
  maximumFractionDigits: 5,
});

export default async function DovizPage() {
  await connection();
  const today = cyprusDay();
  const bulletin = await fetchExchangeBulletin(today).catch(() => null);
  const current = bulletin && bulletin.valid_from <= today && today <= bulletin.valid_through;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <RefreshGuncel seconds={EXCHANGE_REFRESH_SECONDS} day={today} />
      <h1 className="text-2xl font-bold text-ugavole-text">KKTC Döviz Kurları</h1>
      <p className="mt-2 text-sm text-ugavole-muted">
        Dolar, euro ve sterlin başta olmak üzere KKTC Merkez Bankası’nın yayımladığı resmî döviz alış ve satış kurları.
        Tablodaki tutarlar Türk lirası (TL) cinsindendir.
      </p>
      <div className="mb-5 mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ugavole-muted">
        {bulletin && <span>Geçerlilik: <strong>{formatExchangeValidity(bulletin)}</strong> · Bülten {bulletin.bulletin_number} · Kıbrıs yerel tarihi</span>}
        <a href={EXCHANGE_SOURCE_URL} className="font-semibold underline underline-offset-2">{EXCHANGE_SOURCE}</a>
      </div>

      {bulletin && !current && (
        <p role="status" className="mb-4 rounded-xl border border-ugavole-border bg-ugavole-surface-2 p-4 text-sm text-ugavole-text">
          Bugün için geçerli yeni bülten doğrulanamadı. Aşağıda yalnız son alınan bülten var; değerler bugünün kuru olarak okunmamalı.
        </p>
      )}

      {bulletin ? (
        <div className="overflow-hidden rounded-2xl border border-ugavole-border bg-ugavole-surface shadow-sm">
          <table className="w-full text-sm">
            <caption className="sr-only">KKTC döviz alış ve satış kurları</caption>
            <thead className="border-b border-ugavole-border bg-ugavole-surface-2 text-xs">
              <tr>
                <th scope="col" className="px-3 py-3 text-left sm:px-5">Para birimi</th>
                <th scope="col" className="px-3 py-3 text-right sm:px-5">Alış (TL)</th>
                <th scope="col" className="px-3 py-3 text-right sm:px-5">Satış (TL)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ugavole-border">
              {bulletin.pairs.map((pair) => (
                <tr key={pair.code}>
                  <th scope="row" className="px-3 py-3 text-left sm:px-5">
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className="text-lg">{CURRENCY_FLAGS[pair.code] ?? "💱"}</span>
                      <div>
                        <span className="block font-bold">{pair.unit > 1 ? `${pair.unit} ` : ""}{pair.code}</span>
                        <span className="block text-xs font-normal text-ugavole-muted">{pair.name}</span>
                      </div>
                    </div>
                  </th>
                  <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums sm:px-5">{rateFormat.format(pair.buy)}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-right font-bold tabular-nums sm:px-5">{rateFormat.format(pair.sell)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p role="status" className="rounded-2xl border border-ugavole-border bg-ugavole-surface-2 p-4 text-sm">
          Resmî kur bülteni şu anda yüklenemiyor. Kurları Merkez Bankası sayfasından kontrol edebilirsiniz.
        </p>
      )}

      <section className="mt-6 space-y-2 text-sm text-ugavole-muted">
        <h2 className="font-bold text-ugavole-text">Döviz alış ve satış kuru neyi gösterir?</h2>
        <p>
          Alış kuru bankanın dövizi alırken, satış kuru dövizi satarken kullandığı TL karşılığını gösterir.
          Tablodaki resmî kurlar bankaların veya döviz bürolarının işlem fiyatlarından farklı olabilir.
        </p>
        <p>Tablo yeni bülten yayımlandığında güncellenir. Hafta sonu ve tatillerde bankanın belirttiği geçerlilik aralığını esas alın.</p>
        <p><Link href="/kategori/ekonomi" className="font-semibold underline underline-offset-2">Kıbrıs ekonomi haberleri</Link> · <Link href="/guncel/hava-durumu" className="font-semibold underline underline-offset-2">Kıbrıs hava durumu</Link> · <Link href="/guncel/eczaneler" className="font-semibold underline underline-offset-2">Nöbetçi eczaneler</Link></p>
      </section>
    </div>
  );
}
