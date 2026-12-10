import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { fetchExchangeBulletin } from "@/lib/api/exchange";
import { CURRENCY_FLAGS, EXCHANGE_SOURCE, EXCHANGE_SOURCE_URL, exchangeArchiveUrl, formatExchangeDate, formatExchangeValidity } from "@/lib/exchange";
import { CYPRUS_TIME_ZONE, cyprusDay, EXCHANGE_REFRESH_SECONDS } from "@/lib/guncel";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";

const canonical = "https://ugavole.com/guncel/doviz";
const title = "KKTC Döviz Kurları";
const description = "KKTC Merkez Bankası’nın dolar, euro ve sterlin için TL alış ve satış kurlarını görün. Son resmî bülten, geçerlilik tarihi ve kur tablosu.";

export const metadata: Metadata = buildMetadata({
  title: "KKTC Döviz Kurları: Dolar, Euro ve Sterlin Kaç TL?",
  description,
  path: "/guncel/doviz",
});

const rateFormat = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 5,
  maximumFractionDigits: 5,
});

const checkFormat = new Intl.DateTimeFormat("tr-TR", {
  timeZone: CYPRUS_TIME_ZONE,
  dateStyle: "long",
  timeStyle: "short",
});

const highlights = [
  { code: "USD", label: "Dolar", id: "dolar-tl" },
  { code: "EUR", label: "Euro", id: "euro-tl" },
  { code: "GBP", label: "Sterlin", id: "sterlin-tl" },
] as const;

const linkStyle = "font-semibold text-ugavole-text underline decoration-ugavole-yellow-dark underline-offset-4 hover:decoration-current";
const headingStyle = "font-editorial text-xl font-bold text-ugavole-text sm:text-2xl";

export default async function DovizPage() {
  await connection();
  const today = cyprusDay();
  const data = await fetchExchangeBulletin(today).catch(() => null);
  const current = data && data.valid_from <= today && today <= data.valid_through;
  const lastCheck = data ? new Date(data.checked_at) : null;
  const bulletinUrl = data ? exchangeArchiveUrl(data.rate_date) : null;
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonical,
    url: canonical,
    name: title,
    description,
    inLanguage: "tr",
    isPartOf: { "@type": "WebSite", url: "https://ugavole.com" },
    ...(data && {
      mainEntity: {
        "@type": "Dataset",
        "@id": `${canonical}#kur-tablosu`,
        name: `KKTC Merkez Bankası ${data.bulletin_number} sayılı döviz bülteni`,
        description: "Bültendeki her para biriminin kotasyon birimi ve Türk lirası cinsinden döviz alış ve satış değerleri.",
        creator: { "@type": "Organization", name: EXCHANGE_SOURCE, url: "https://mb.gov.ct.tr" },
        isBasedOn: bulletinUrl,
        temporalCoverage: `${data.valid_from}/${data.valid_through}`,
      },
    }),
  };
  const breadcrumbs = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Güncel", url: "https://ugavole.com/guncel" },
    { name: "KKTC Döviz Kurları", url: canonical },
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <RefreshGuncel seconds={EXCHANGE_REFRESH_SECONDS} day={today} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([pageSchema, breadcrumbs]) }} />
      <nav aria-label="Sayfa yolu" className="mb-4 flex flex-wrap gap-2 text-xs text-ugavole-muted">
        <Link href="/guncel" className={linkStyle}>Güncel</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Döviz kurları</span>
      </nav>
      <h1 className="font-editorial text-3xl font-black tracking-tight text-ugavole-text sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ugavole-body sm:text-base">
        Dolar, euro ve sterlin kaç TL? Aşağıda KKTC Merkez Bankası’nın yayımladığı döviz alış ve satış kurları var.
        Banka her bültende kurların hangi tarihlerde geçerli olduğunu belirtir. Bankaların ve döviz bürolarının işlem fiyatları farklı olabilir.
      </p>

      <div className="my-5 rounded-2xl border border-ugavole-border bg-ugavole-surface p-4 text-sm leading-6 text-ugavole-body">
        <a href={EXCHANGE_SOURCE_URL} className={linkStyle}>{EXCHANGE_SOURCE} · Resmî kaynak</a>
        {data && bulletinUrl && (
          <dl className="mt-2 grid gap-x-5 gap-y-1 sm:grid-cols-2">
            <div><dt className="inline font-semibold text-ugavole-text">Kur tarihi: </dt><dd className="inline"><time dateTime={data.rate_date}>{formatExchangeDate(data.rate_date)}</time></dd></div>
            <div><dt className="inline font-semibold text-ugavole-text">Geçerlilik: </dt><dd className="inline">{formatExchangeValidity(data)}</dd></div>
            <div><dt className="inline font-semibold text-ugavole-text">Bülten: </dt><dd className="inline"><a href={bulletinUrl} className={linkStyle}>{data.bulletin_number} (XML)</a></dd></div>
            {lastCheck && Number.isFinite(lastCheck.getTime()) && <div><dt className="inline font-semibold text-ugavole-text">Kaynak kontrolü: </dt><dd className="inline"><time dateTime={data.checked_at}>{checkFormat.format(lastCheck)}</time> (Kıbrıs)</dd></div>}
          </dl>
        )}
      </div>

      {data && !current && (
        <p role="status" className="mb-4 rounded-xl border border-ugavole-border bg-ugavole-surface-2 p-4 text-sm text-ugavole-text">
          Bugün için geçerli yeni bülten doğrulanamadı. Aşağıdaki değerler son doğrulanan bültene ait; günün kuru olarak okunmamalı.
        </p>
      )}

      {data ? (
        <>
          <section aria-labelledby="ana-para-birimleri" className="mb-6">
            <h2 id="ana-para-birimleri" className={headingStyle}>{current ? "Dolar, euro ve sterlin kaç TL?" : "Son bültende dolar, euro ve sterlin"}</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-3">
              {highlights.map(({ code, label, id }) => {
                const pair = data.pairs.find((entry) => entry.code === code);
                if (!pair) return null;
                return (
                  <li key={code} className="min-w-0">
                    <a href={`#${id}`} className="block rounded-xl border border-ugavole-border bg-ugavole-surface px-3 py-2.5 text-sm text-ugavole-body hover:border-ugavole-yellow-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark">
                      <span className="block font-bold text-ugavole-text">{label} / TL</span>
                      <span className="block text-xs">{code} · Satış</span>
                      <strong className="block text-base tabular-nums text-ugavole-text">{rateFormat.format(pair.sell)}</strong>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="kur-tablosu">
            <h2 id="kur-tablosu" className={headingStyle}>Döviz alış ve satış tablosu</h2>
            <p className="mb-3 mt-1 text-sm text-ugavole-muted">Tutarlar Türk lirası cinsinden. Birim sütununda 100 yazıyorsa tutar o paranın 100 birimi içindir.</p>
            <div className="overflow-x-auto rounded-2xl border border-ugavole-border bg-ugavole-surface shadow-sm">
              <table className="w-full text-xs sm:text-sm">
                <caption className="sr-only">KKTC Merkez Bankası {data.bulletin_number} sayılı döviz alış ve satış bülteni</caption>
                <thead className="border-b border-ugavole-border bg-ugavole-surface-2">
                  <tr>
                    <th scope="col" className="px-2 py-3 text-left sm:px-5">Para birimi</th>
                    <th scope="col" className="px-1 py-3 text-right sm:px-3">Birim</th>
                    <th scope="col" className="px-2 py-3 text-right sm:px-5">Alış (TL)</th>
                    <th scope="col" className="px-2 py-3 text-right sm:px-5">Satış (TL)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ugavole-border">
                  {data.pairs.map((pair) => (
                    <tr id={highlights.find((item) => item.code === pair.code)?.id} key={pair.code} className="scroll-mt-24 target:bg-ugavole-yellow/20">
                      <th scope="row" className="px-2 py-2.5 text-left sm:px-5">
                        <div className="flex items-center gap-2">
                          <span aria-hidden="true" className="hidden text-lg sm:block">{CURRENCY_FLAGS[pair.code] ?? "💱"}</span>
                          <div>
                            <span className="block font-bold">{pair.code}</span>
                            <span className="block text-xs font-normal text-ugavole-muted">{pair.name}</span>
                          </div>
                        </div>
                      </th>
                      <td className="px-1 py-2.5 text-right tabular-nums sm:px-3">{pair.unit}</td>
                      <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums sm:px-5">{rateFormat.format(pair.buy)}</td>
                      <td className="whitespace-nowrap px-2 py-2.5 text-right font-bold tabular-nums sm:px-5">{rateFormat.format(pair.sell)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        <p role="status" className="rounded-2xl border border-ugavole-border bg-ugavole-surface-2 p-4 text-sm">
          Resmî kur bülteni şu anda yüklenemiyor. <a href={EXCHANGE_SOURCE_URL} className={linkStyle}>Merkez Bankası’nın tarih bazlı kur sorgulamasını</a> açabilirsiniz.
        </p>
      )}

      <div className="mt-7 space-y-6 text-sm leading-relaxed text-ugavole-body">
        <section aria-labelledby="kur-nasil-okunur" className="space-y-2">
          <h2 id="kur-nasil-okunur" className={headingStyle}>Döviz alış ve satış kuru nasıl okunur?</h2>
          <p><strong>TL verip döviz alacaksan</strong> kurumun satış kuruna; <strong>döviz verip TL alacaksan</strong> alış kuruna bak. Karşılaştırırken aynı işlem türünü, geçerli kuru ve varsa komisyonu sor. Bülten, bankaların ve döviz bürolarının uygulayacağı fiyatı belirlemez.</p>
          <p><strong>Efektif kur</strong> nakit banknot işlemleri için ayrı bir sütundur. Bu sayfada bültendeki <strong>döviz</strong> alış ve satış sütunları gösterilir, efektif değerler değil.</p>
        </section>
        <section aria-labelledby="kur-ne-zaman-guncellenir" className="space-y-2">
          <h2 id="kur-ne-zaman-guncellenir" className={headingStyle}>KKTC Merkez Bankası kuru ne zaman güncellenir?</h2>
          <p>Ugavole, sayfa açıldığında Kıbrıs tarihine göre geçerli bülteni arar. Aynı gün içinde kaynak saatlik olarak yeniden kontrol edilir. Hafta sonu ve tatillerde bir bülten birkaç günü kapsayabilir. Geçerlilik aralığı bu günleri, kaynak kontrolü ise bültenin en son ne zaman doğrulandığını gösterir.</p>
          <p>Önceki bir tarihe bakmak için <a href={EXCHANGE_SOURCE_URL} className={linkStyle}>KKTC Merkez Bankası kur arşivini</a>, haberler için <Link href="/kategori/ekonomi" className={linkStyle}>Kıbrıs ekonomi gündemini</Link> açın.</p>
        </section>
      </div>
    </div>
  );
}
