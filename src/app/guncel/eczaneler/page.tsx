import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import PharmacyResults from "@/components/widgets/PharmacyResults";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { getPharmacySnapshot, PHARMACY_MONTHLY_URL } from "@/lib/api/pharmacy";
import { cyprusDay, PHARMACY_REFRESH_SECONDS, PHARMACY_SOURCE_URL } from "@/lib/guncel";
import { breadcrumbSchema, buildMetadata, serializeJsonLd } from "@/lib/seo";

const title = "KKTC Nöbetçi Eczaneler";
const path = "/guncel/eczaneler";
const canonical = `https://ugavole.com${path}`;
const linkStyle = "font-semibold underline underline-offset-2";

export const metadata: Metadata = buildMetadata({
  title: `${title} | Bugünkü Liste ve Nöbet Saatleri`,
  description: "Lefkoşa, Girne, Gazimağusa, Güzelyurt, Lefke, İskele ve diğer bölgelerde bugün hangi eczane nöbetçi? KTEB çizelgesinden adres, telefon ve nöbet saatleri.",
  path,
});

export default async function EczanelerPage() {
  await connection();
  const day = cyprusDay();
  const data = await getPharmacySnapshot(day).catch(() => null);
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": canonical,
    url: canonical,
    name: title,
    inLanguage: "tr",
    ...(data && {
      dateModified: data.date,
      isBasedOn: data.source_url ?? PHARMACY_SOURCE_URL,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: data.pharmacies.length,
        itemListElement: data.pharmacies.map((pharmacy, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Pharmacy",
            name: pharmacy.name,
            address: pharmacy.address || undefined,
            telephone: pharmacy.phones ?? (pharmacy.phone || undefined),
          },
        })),
      },
    }),
  };
  const breadcrumbs = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://ugavole.com" },
    { name: "Güncel", url: "https://ugavole.com/guncel" },
    { name: title, url: canonical },
  ]);

  return (
    <>
      <RefreshGuncel seconds={PHARMACY_REFRESH_SECONDS} day={day} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([pageSchema, breadcrumbs]) }} />
      <nav aria-label="Sayfa yolu" className="mx-auto max-w-4xl px-4 pt-6 text-xs text-ugavole-muted">
        <Link href="/guncel" className={linkStyle}>Güncel</Link> <span aria-hidden="true">›</span> Nöbetçi eczaneler
      </nav>
      <PharmacyResults key={day} day={day} data={data} />
      <section className="mx-auto max-w-4xl space-y-3 px-4 pb-10 text-sm text-ugavole-muted">
        <h2 className="font-bold text-ugavole-text">Nöbet hangi saatte başlıyor ve bitiyor?</h2>
        <p>Liste Kıbrıs’ta gece yarısı yeni takvim gününe geçer. Eczaneye gitmeden önce kartındaki başlangıç ve bitiş saatine bakın. Bitiş saati 00.00 ise nöbet o günün sonunda biter. “Telefonla çağrı” yazan saatlerde hizmet almak için karttaki numarayı arayın.</p>
        <p>Başka bir gün için <a href={PHARMACY_MONTHLY_URL} className={linkStyle}>KTEB aylık nöbet çizelgesini</a> inceleyebilirsiniz. Bölgelere ve mevsime göre değişen uygulamalar <a href="https://www.kteb.org/corporate/workinghours/?lang=tr" className={linkStyle}>KTEB çalışma ve nöbet saatlerinde</a> açıklanır.</p>
        <p><Link href="/guncel/hava-durumu" className={linkStyle}>Kıbrıs hava durumu</Link> · <Link href="/guncel/doviz" className={linkStyle}>KKTC döviz kurları</Link> · <Link href="/guncel/burclar" className={linkStyle}>Günlük burç yorumları</Link></p>
      </section>
    </>
  );
}
