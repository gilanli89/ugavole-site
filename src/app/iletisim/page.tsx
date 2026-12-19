import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import ContactChannels from "./ContactChannels";

export const metadata = buildMetadata({
  title: "İletişim ve haber düzeltme talepleri",
  description: "Ugavole’ye haber önerisi, program değişikliği, düzeltme ya da telif talebi iletmek için hangi bilgileri, hangi kanaldan gönderebilirsin?",
  path: "/iletisim",
});

export default function IletisimPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 id="kanallar" className="scroll-mt-24 font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">
        Ugavole’ye ulaş
      </h1>
      <p className="mt-4 text-lg leading-8 text-ugavole-body">
        Bize Instagram veya Facebook üzerinden özel mesajla yazabilirsin.
        Aşağıdaki hesaplardan birini açıp “Mesaj gönder” seçeneğini kullan.
      </p>
      <ContactChannels />
      <p className="mb-9 text-sm leading-6 text-ugavole-body">
        Bu bağlantılar Ugavole’nin profilini yeni sekmede açar. Mesaj göndermek için
        ilgili platformda oturum açman gerekebilir. Mesajlarında o platformun gizlilik kuralları geçerlidir.
      </p>
      <div className="editorial-prose">
        <h2 id="duzeltme" className="scroll-mt-24">Haberde bir hata mı gördün?</h2>
        <p>
          <a href="#kanallar">Özel mesajına</a> “Düzeltme” yazarak başla. Haberin bağlantısını, hangi bilgiyi
          yanlış bulduğunu ve varsa doğru bilgiyi gösteren kaynağı ekle. Bir etkinlik ertelendiyse
          düzenleyenin yeni duyurusu hem haberi hem de takvimdeki kaydı kontrol etmemize yardımcı olur.
        </p>
        <p>
          Haberde adı geçen taraf olarak yanıt vermek istiyorsan hangi ifadeye yanıt verdiğini
          ve açıklamanın sana mı, temsil ettiğin kuruma mı ait olduğunu belirt.{" "}
          <Link href="/yayin-ilkeleri#duzeltmeler">Düzeltme politikamızı oku.</Link>
        </p>

        <h2 id="haber-onerisi" className="scroll-mt-24">Bir haber veya etkinlik mi önereceksin?</h2>
        <p>
          <Link href="/haber-yukle">Haber önerisi rehberinde</Link> yer, tarih ve kaynak
          bilgilerini nasıl ileteceğini bulabilirsin. İş birliği taleplerinde kuruluşun adını,
          önerini ve varsa planladığın tarihi yaz.
        </p>

        <h2 id="haklar" className="scroll-mt-24">Telif ve gizlilik talepleri</h2>
        <p>
          İlgili sayfanın bağlantısını ve hangi metin, görsel ya da kayda ilişkin başvurduğunu
          belirt. Telif başvurularında varsa eserin ilk yayımlandığı sayfanın bağlantısını{" "}
          <a href="#kanallar">özel mesajla ilet</a>.
          Kimlik belgesi, ev adresi, sağlık bilgisi veya şifre gönderme.
        </p>
        <p>
          <Link href="/gizlilik">Gizlilik politikası</Link> ve{" "}
          <Link href="/cerez-politikasi">çerez tercihleri</Link> hakkında bilgi alabilirsin.
        </p>
      </div>
    </div>
  );
}
