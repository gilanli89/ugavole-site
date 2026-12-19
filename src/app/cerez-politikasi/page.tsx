import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Çerez politikası ve izin ayarları",
  description: "Ugavole’de analitik ve reklam tercihlerini ayrı ayrı yönet. Hangi çerezlerin ve oyun kayıtlarının tarayıcında saklandığını öğren.",
  path: "/cerez-politikasi",
});

export default function CerezPolitikasiPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">
        Çerez politikası ve izin ayarları
      </h1>
      <p className="mb-8 mt-3 text-sm text-ugavole-body">
        Son güncelleme <time dateTime="2026-12-19">19 Aralık 2026</time>
      </p>

      <div className="editorial-prose">
        <p>
          Ugavole’de analitik ve reklam tercihleri ayrıdır. Ziyaret ölçümüne izin vermek
          kişiselleştirilmiş reklamları kabul ettiğiniz anlamına gelmez.
        </p>
        <p>
          <a href="#cerez-tercihleri">Sayfanın altındaki çerez tercihlerine gidin.</a>{" "}
          “Analitik çerez tercihleri” düğmesine bastığınızda eski tercihiniz sıfırlanır.
          Açılan kutuda “İzin ver” veya “Reddet” seçeneğini kullanın.
          Reklam izinlerini yönetmek için sunulduğunda “Reklam çerez tercihleri”ni açın.
        </p>

        <h2>Hangi bilgi ne kadar kalır?</h2>
        <p>
          Tarayıcınızın kaydettiği <code>ugavole_consent</code> çerezi analitik iznine
          verdiğiniz yanıtı en fazla 365 gün hatırlar. Çerezi silerseniz soruyu yeniden
          görürsünüz. Giriş yapılan alanlarda oturumu sürdürmek için de çerez kullanılabilir.
        </p>
        <p>
          İzin verdiğinizde Google Analytics, ziyaretleri ve oturumları ayırt etmek için{" "}
          <code>_ga</code> ve <code>_ga_</code> ile başlayan çerezler kullanabilir.{" "}
          <a href="https://support.google.com/analytics/answer/11397207?hl=tr">Google’ın açıkladığı</a>{" "}
          varsayılan süre iki yıldır. Tarayıcınız veya hizmet ayarları bu süreyi değiştirebilir.
          Okunan sayfalar ve ilgili bir yazıya geçiş gibi etkileşimler ölçülebilir.
        </p>

        <h2>Reklam tercihleri nasıl değiştirilir?</h2>
        <p>
          Reklam hizmeti etkin olduğunda Google ve reklam ortakları, izinlerinize bağlı olarak
          bu siteye ve diğer sitelere önceki ziyaretlerinizden yararlanarak reklam seçmek veya
          sonuçlarını ölçmek için çerez kullanabilir.{" "}
          <a href="https://adssettings.google.com/">Google reklam ayarlarından</a> kişiselleştirmeyi
          kapatabilirsiniz. Katılımcı diğer sağlayıcılar için{" "}
          <a href="https://optout.aboutads.info/">WebChoices</a> aracına bakabilirsiniz.
          Kişiselleştirmeyi kapattığınızda yine sayfanın konusuyla ilgili reklamlar görebilirsiniz.
        </p>

        <h2>Oyun kayıtları ve tema tercihi nerede tutulur?</h2>
        <p>
          Açık ya da koyu tema tercihi, kelime oyunu davetini daha önce görüp görmediğiniz
          ve Çukur Rallisi’nde kullandığınız takma ad ile en iyi skorunuz tarayıcınızın
          yerel depolama alanında tutulabilir. Site verilerini tarayıcı ayarlarından
          temizlemek bu cihazdaki kayıtları siler. Puan tablosuna gönderdiğiniz bir skor
          bundan etkilenmez.
        </p>
        <p>
          Ayrıntılar için <Link href="/gizlilik">gizlilik politikasını</Link> ve{" "}
          <a href="https://business.safety.google/privacy/">Google’ın veri kullanımı açıklamasını</a>{" "}
          inceleyebilir ya da <Link href="/iletisim#haklar">bize ulaşabilirsiniz</Link>.
        </p>
      </div>
    </article>
  );
}
