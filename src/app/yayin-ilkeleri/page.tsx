import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Yayın ilkeleri ve düzeltme politikası",
  description: "Ugavole’de haber kaynaklarını, etkinlik tarihlerini ve okur katkılarını nasıl kontrol ediyoruz? Yapay zekâ kullanımı ve hata bildirme yolları.",
  path: "/yayin-ilkeleri",
});

export default function YayinIlkeleriPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="mb-7 border-b border-ugavole-border pb-6">
        <h1 className="font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">
          Yayın ilkeleri ve düzeltme politikası
        </h1>
        <p className="mt-3 text-sm font-semibold text-ugavole-body">
          Ugavole · <time dateTime="2026-12-19">19 Aralık 2026</time>
        </p>
      </header>
      <div className="editorial-prose">
        <p>
          Lefkoşa’da <Link href="/haber/lefkosa-iplik-pazari-yeni-yil-2026">İplik Pazarı Sokağı’ndaki yeni yıl pazarı</Link>{" "}
          için 19 ve 20 Aralık 2026 tarihleri duyuruldu. Peki Eril Cambaz’ı dinlemek isteyen biri hangi gün gitmeli?
          Derneğin programına göre konser yalnızca cumartesi akşamı. Haberde pazarın açılışıyla
          konserin başlama saatini bu yüzden ayrı verdik.
        </p>

        <h2 id="kaynaklar" className="scroll-mt-24">Bilgiyi nereden alıyoruz?</h2>
        <p>
          Etkinliklerde düzenleyenin programını, kamu kararlarında belgenin kendisini ya da ilgili
          kurumun açıklamasını arıyoruz. Yerel yayınların aktardığı ayrıntıları karşılaştırıyoruz.
          Sağlık ve güvenlik gibi hassas konularda ikinci bir güvenilir kaynak arıyoruz.
          Okurun da kontrol edebilmesi için dayandığımız kaynaklara bağlantı veriyoruz.
        </p>
        <p>
          Bir iddiayı kimin dile getirdiğini ve varsa karşı tarafın yanıtını belirtiyoruz.
          Duyuru tarihiyle olayın gerçekleştiği tarihi ayırıyoruz.
          Bir afişte ücret belirtilmemesi, girişin ücretsiz olduğu anlamına gelmiyor.
        </p>
        <p>
          Rehberlerde önerilerimizi kaynaklardan gelen bilgilerle birlikte açıklıyoruz.
          Örneğin <Link href="/haber/girne-sakli-koyleri">Girne çevresindeki köyler yazısında</Link>{" "}
          eski yer adlarının kayıtlarına bağlantı verdik. Köyleri iki rotaya ayırmak ise
          aynı yöndeki durakları birlikte gezmek isteyenlere önerimiz.
        </p>

        <h2 id="yapay-zeka" className="scroll-mt-24">Yapay zekâyı nasıl kullanıyoruz?</h2>
        <p>
          Konu ararken, kaynakları karşılaştırırken, Türkçe haber yazarken ve temsili
          kapaklar üretirken yapay zekâ kullanıyoruz. Bazı yazılar önceden belirlediğimiz
          kurallara göre otomatik olarak yayımlanabiliyor.{" "}
          <Link href="/hakkimizda#yayinci">Ortak imzamız</Link> her yazının bir muhabirin
          yerinde gözlemine dayandığı anlamına gelmiyor.
        </p>
        <p>
          Yapay zekâ çıktısını haber kaynağı saymıyoruz. Temsili kapaklar konuyu
          canlandırmak içindir. Olay anını belgeleyen bir fotoğraf yerine kullanılamaz.
        </p>

        <h2>Okur katkıları nasıl değerlendiriliyor?</h2>
        <p>
          Bir ihbar, araştırmanın başlangıcı. Önce gönderilen bilgilerin kaynağına bakar,
          varsa görsellerin yayın iznini kontrol ederiz. Her öneri haber olmayabilir. <Link href="/haber-yukle">Haber önerirken</Link> başkalarının
          özel bilgilerini paylaşma.
        </p>

        <h2 id="duzeltmeler" className="scroll-mt-24">Hata ile yeni gelişmeyi nasıl ayırıyoruz?</h2>
        <p>
          İlk duyuruda doğru olan bir saat sonradan değişirse bu bir güncellemedir.
          Örneğin <Link href="/haber/tseri-noel-etkinligi-20-aralik-2026">Tseri’deki şenlik</Link>{" "}
          ertelendiğinde belediyenin ilk duyurduğu tarihi ve yeni tarihi birlikte verdik.
          Bir saati baştan yanlış aktarmışsak düzeltme gerekir.
        </p>
        <p>
          <Link href="/iletisim#duzeltme">Düzeltme isteğine</Link> yazının bağlantısını,
          ilgili cümleyi ve varsa dayandığın belgeyi ekle. Bildirimi kaynakla karşılaştırırız.
          Önemli bir hatayı doğruladığımızda aynı sayfada neyi düzelttiğimizi ve tarihini belirtiriz.
        </p>
      </div>
    </article>
  );
}
