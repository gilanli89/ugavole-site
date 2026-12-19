import { buildMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Gizlilik Politikası",
  description: "Ugavole’de okur katkılarının ve oyun skorlarının nasıl işlendiğini, Google hizmetlerini ve gizlilik tercihlerinizi nasıl yöneteceğinizi öğrenin.",
  path: "/gizlilik",
});

export default function GizlilikPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-ugavole-text mb-2">Gizlilik Politikası</h1>
      <p className="text-ugavole-muted text-sm mb-8">Son güncelleme <time dateTime="2026-12-19">19 Aralık 2026</time></p>

      <div className="prose prose-lg dark:prose-invert max-w-none
        prose-headings:font-black prose-headings:text-ugavole-text
        prose-p:text-ugavole-body prose-p:leading-relaxed
        prose-strong:text-ugavole-text
        prose-a:text-ugavole-text dark:prose-a:text-[#F5C518]">

        <p>
          ugavole.com (&quot;biz&quot;, &quot;sitemiz&quot;) olarak kişisel verilerinizin gizliliğine önem veriyoruz.
          Bu politika, sitemizi ziyaret ettiğinizde hangi verileri topladığımızı, nasıl kullandığımızı
          ve haklarınızın neler olduğunu açıklar.
        </p>

        <h2>1. Toplanan Veriler</h2>
        <p>Kullandığınız özelliğe ve tercihlerinize bağlı olarak aşağıdaki veriler işlenebilir.</p>
        <ul>
          <li>Kötüye kullanımı önlemek için tek yönlü özetlenmiş ağ ve tarayıcı sinyalleri</li>
          <li>Analitik izni verdiğinizde ziyaret ettiğiniz sayfalar, okuma süresi ve site içi bağlantılara tıklamalar</li>
          <li>Cihaz ve işletim sistemi bilgileri</li>
          <li>Gönüllü olarak gönderdiğiniz katkı, kaynak, ad ve iletişim bilgileri</li>
          <li>Çukur Rallisi’nde çevrimiçi oynarken seçtiğiniz takma ad, oyun hareketleri ve skor. Takma ad ve skor puan tablosunda görünebilir.</li>
        </ul>

        <h2>2. Verilerin Kullanımı</h2>
        <p>Veri işleme amaçlarımız kullandığınız özelliğe göre değişir.</p>
        <ul>
          <li>Sitenin düzgün çalışmasını sağlamak</li>
          <li>Kullanıcı deneyimini iyileştirmek</li>
          <li>İçerik ve hizmet kalitesini artırmak</li>
          <li>Teknik sorunları tespit etmek ve çözmek</li>
          <li>Spam, otomatik gönderim ve güvenlik ihlallerini önlemek</li>
          <li>Kullanıcı katkılarını doğrulamak, düzenlemek ve moderasyon sonucunu takip etmek</li>
        </ul>

        <h2>3. Saklama Süreleri</h2>
        <p>
          Site üzerinden gönderilen katkıların iletişim ve kötüye kullanım kayıtları için
          varsayılan saklama süresi en fazla 180 gündür. Bu süre dolduğunda kayıtlar otomatik temizleme kapsamına girer. Hukuki bir yükümlülük,
          devam eden hak ihlali incelemesi veya güvenlik olayı bulunursa gerekli kayıtlar olay
          sonuçlanana kadar daha uzun tutulabilir. Yayımlanan katkının kamusal içerik bölümü,
          kaldırma talebi veya editoryal karar verilene kadar yayında kalabilir.
        </p>

        <h2>4. Çerez Kullanımı</h2>
        <p>
          Analitik izin tercihinizi hatırlamak ve oturumları yönetmek için çerezlerden
          yararlanıyoruz. Açık veya koyu tema tercihiniz ve bazı oyun kayıtlarınız
          tarayıcınızın yerel depolama alanında saklanabilir.
        </p>
        <p>
          Analitik ölçüm ve reklam izinleri ayrı ayrı yönetilir. Sayfanın altındaki{" "}
          <a href="#cerez-tercihleri">çerez tercihlerinden</a> analitik seçiminizi sıfırlayabilir
          ve varsa reklam ayarlarınızı açabilirsiniz. Kayıt süreleri ve silme seçenekleri için{" "}
          <Link href="/cerez-politikasi">çerez politikasına</Link> bakabilirsiniz.
        </p>

        <h2>5. Üçüncü taraf hizmetler</h2>
        <p>
          Google hizmetleri yüklendiğinde tarayıcınız IP adresiniz ve ziyaret ettiğiniz
          sayfanın adresi gibi bilgileri Google’a iletebilir. Google bu bilgileri hizmetlerini
          sağlamak, güvenliği korumak ve tercihlerinize bağlı olarak ölçüm ve kişiselleştirme
          yapmak için işleyebilir.{" "}
          <a href="https://business.safety.google/privacy/">Google’ın veri kullanımı</a> ve{" "}
          <a href="https://policies.google.com/technologies/partner-sites?hl=tr">iş ortağı sitelerine ilişkin açıklaması</a>{" "}
          bu işlemleri ayrıntılandırır.
        </p>

        <h3>Google Analytics</h3>
        <p>
          Yalnızca izin verdiğinizde Google Analytics ile site trafiğini ölçeriz.
          Analitik izniniz reklam kişiselleştirmesini açmaz. Ayrıntıları{" "}
          <a href="https://policies.google.com/privacy?hl=tr">Google’ın gizlilik politikasından</a>{" "}
          inceleyebilirsiniz.
        </p>

        <h3>Google AdSense ve reklam ortakları</h3>
        <p>
          Reklam hizmeti etkin olduğunda ve gerekli izinler alındığında Google dâhil
          üçüncü taraf sağlayıcılar çerez kullanabilir. Google ve iş ortakları bu çerezlerle Ugavole’ye veya başka sitelere
          yaptığınız önceki ziyaretlere göre reklam seçebilir ve reklamların etkisini ölçebilir.
          Kişiselleştirmeyi{" "}
          <a href="https://adssettings.google.com/">Google reklam ayarlarından</a>{" "}
          kapatabilirsiniz. Diğer katılımcı sağlayıcılarla ilgili tercihlerinizi{" "}
          <a href="https://optout.aboutads.info/">WebChoices</a> üzerinden yönetebilirsiniz.
        </p>

        <h3>Harita, video ve sosyal medya</h3>
        <p>
          <Link href="/harita">Kıbrıs rehber haritasını</Link> açtığınızda tarayıcınız
          harita görüntülerini OpenStreetMap sunucularından ister. Video oynatıcısı ise YouTube’a
          bağlanır. Bu bağlantılar sırasında sağlayıcılar IP adresinizi görebilir.
        </p>
        <p>
          Sosyal hesaplarımızdan bize yazarken
          mesajınız ve profiliniz ilgili platform üzerinden iletilir. O platformun kendi
          veri işleme ve saklama kuralları geçerlidir.
        </p>

        <h3>Okur katkıları</h3>
        <p>
          Site içindeki katkı formları etkinse istenmeyen gönderileri engellemek için Cloudflare
          Turnstile ile doğrulama yapılır. Gönderiler, moderasyon kayıtları ve gerekli iletişim
          bilgileri Supabase altyapısında saklanır. İletişim ve güvenlik alanları kamuya açık
          içerik görünümüne dahil edilmez.
        </p>

        <h2>6. Veri Hakları</h2>
        <p>
          Kişisel verilerinizle ilgili olarak aşağıdaki talepleri bize iletebilirsiniz.
          Talebinizi ilgili mevzuata göre değerlendiririz. Kişisel Verilerin Korunması Kanunu
          (KVKK) ve Avrupa Genel Veri Koruma Yönetmeliği (GDPR) kapsamındaki haklar,
          ilgili düzenlemenin geçerli olduğu durumlarda saklıdır.
        </p>
        <ul>
          <li>Verilerinize erişim ve kopyasını talep etme</li>
          <li>Hatalı verilerin düzeltilmesini isteme</li>
          <li>Verilerinizin silinmesini talep etme (&quot;unutulma hakkı&quot;)</li>
          <li>Veri işlemeye itiraz etme</li>
          <li>Veri taşınabilirliği talep etme</li>
        </ul>
        <p>
          Bu haklarınızı kullanmak için{" "}
          <Link href="/iletisim#haklar">iletişim sayfamızdan</Link> bize ulaşabilirsiniz.
        </p>

        <h2>7. Veri Güvenliği</h2>
        <p>
          Gönderim sıklığını sınırlamak için ağ ve tarayıcı sinyallerinden tek yönlü
          özetler üretiyoruz. Katkı gönderirken metne kimlik belgesi numarası, özel adres
          veya başkasının iletişim bilgilerini eklemeyin.
        </p>

        <h2>8. Çocukların Gizliliği</h2>
        <p>
          Sitemiz 13 yaşın altındaki çocuklardan bilerek kişisel veri toplamaz. Böyle bir veri
          toplandığının farkına varırsak derhal sileriz.
        </p>

        <h2>9. Politika Değişiklikleri</h2>
        <p>
          Bu gizlilik politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler olduğunda
          sayfa üstündeki tarihi güncelleriz. Çerez tercihlerinizi dilediğinizde değiştirebilirsiniz.
        </p>

        <h2>10. İletişim</h2>
        <p>
          Gizlilik politikamızla ilgili sorularınız için{" "}
          <Link href="/iletisim#haklar">iletişim kanallarımızdan</Link> bize ulaşabilirsiniz.
        </p>
      </div>
    </div>
  );
}
