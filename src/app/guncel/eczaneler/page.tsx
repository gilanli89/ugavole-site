import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import PharmacyResults from "@/components/widgets/PharmacyResults";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { getPharmacySnapshot } from "@/lib/api/pharmacy";
import { cyprusDay, PHARMACY_REFRESH_SECONDS, PHARMACY_SOURCE_URL } from "@/lib/guncel";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "KKTC Nöbetçi Eczaneler | Bugünkü Liste ve Nöbet Saatleri",
  description: "Lefkoşa, Girne, Gazimağusa, Güzelyurt, Lefke, İskele ve Karpaz için KTEB nöbet çizelgesinden bugünkü eczane, adres, telefon ve yerel saat bilgileri.",
  path: "/guncel/eczaneler",
});

export default async function EczanelerPage() {
  await connection();
  const day = cyprusDay();
  const data = await getPharmacySnapshot(day).catch(() => null);

  return (
    <>
      <RefreshGuncel seconds={PHARMACY_REFRESH_SECONDS} day={day} />
      <PharmacyResults key={day} day={day} data={data} />
      <section className="mx-auto max-w-4xl space-y-2 px-4 pb-10 text-sm text-ugavole-muted">
        <h2 className="font-bold text-ugavole-text">Bugünkü nöbetçi eczaneyi nasıl bulurum?</h2>
        <p>Önce bulunduğunuz bölgeyi seçin. Eczanenin kartındaki adres, nöbet saati ve telefon numarasını kontrol edin. Nöbetler Kıbrıs yerel takvimine göre her gece yeni güne geçer; saatler eczaneye göre değişebilir.</p>
        <p><a href={PHARMACY_SOURCE_URL} className="font-semibold underline underline-offset-2">Kıbrıs Türk Eczacılar Birliği’nin resmî nöbet listesi</a> · <Link href="/guncel/hava-durumu" className="font-semibold underline underline-offset-2">Kıbrıs hava durumu</Link> · <Link href="/guncel/doviz" className="font-semibold underline underline-offset-2">KKTC döviz kurları</Link></p>
      </section>
    </>
  );
}
