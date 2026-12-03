import Link from "next/link";
import { cornerstoneVideo } from "@/lib/ugavole-videos";

const wordLink = "font-bold text-ugavole-text underline decoration-ugavole-yellow decoration-2 underline-offset-4 hover:decoration-current";
const sourceLink = "mt-2 inline-block text-sm font-semibold text-ugavole-muted underline underline-offset-4 hover:text-ugavole-text";
const heading = "mb-2 font-editorial text-xl font-bold text-ugavole-text";

export default function SozlukReadingGuide() {
  return (
    <article aria-label="Kıbrıs Türkçesinde gündelik hayat" className="pb-5 pt-1 text-base leading-7 text-ugavole-body">
      <p className="max-w-3xl">
        “Pirillilerim cebimde” diyen biri cebindeki misketlerden söz eder.
        “Pirilli oynayalım mı?” diye sorduğundaysa seni oyuna çağırır.
        Kıbrıs Türkçesinde bir kelimeyi hangi anlamda duyduğunu çoğu zaman yanındaki fiil söyler.
        Sofradan sokağa, birkaç örneğe birlikte bakalım.
      </p>

      <div className="mt-6 grid gap-x-10 gap-y-7 lg:grid-cols-2">
        <section>
          <h3 className={heading}>Bir tabak pirohunun içinde ne var?</h3>
          <p>
            Hamur açılırken sofrada bir kâse <a className={wordLink} href="#kelime-nor">nor</a> görebilirsin.
            Hellim yapılırken ayrılan peynir altı suyundan elde edilen bu peynir, <a className={wordLink} href="#kelime-pirohu">pirohu</a> için iç harcı olur.
            Hamur parçaları doldurulup suda haşlanır. Yemekten sonra ev sahibi “Macun ister misin?” diye sorarsa
            küçük bir tabakta şuruplu ceviz ya da turunç ikram edebilir.
          </p>
          <a className={sourceLink} href="https://www.joghat.org/uploads/2023-vol-6-issue-4-full-text-356.pdf#page=14">Yılmabaşar ve Durlu Özkaya’nın Kıbrıs mutfağı araştırması (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>Avluda hangi oyun kuruluyor?</h3>
          <p>
            Biri uzun, biri kısa iki değnek varsa <a className={wordLink} href="#kelime-lingiri">lingiri</a> oynanabilir.
            Uzun değnekle vurulan kısa çubuk havalanır. Çocuklar yere bir kare çizip karşılıklı taş diziyorsa oyunun adı
            {" "}<a className={wordLink} href="#kelime-andrez">andrez</a> olabilir. Bir anlatıda bu iki kelimeye rastladığında
            elde tutulan şeye dikkat et. Biri çelik çomak, öteki üçtaş oyunudur.
          </p>
          <a className={sourceLink} href="https://dergipark.org.tr/tr/download/article-file/542394#page=4">Fatih Balcı’nın Kıbrıs Türk çocuk oyunları derlemesi (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>Bir seleyi ya da işlemeyi adıyla tanımak</h3>
          <p>
            Ekmek konan yayvan, örgülü bir kabın adı <a className={wordLink} href="#kelime-sesta">sesta</a> olabilir.
            Usta, buğday ya da arpa saplarını dolayarak deseni oluşturur.
            Bir örtü için kullanılan <a className={wordLink} href="#kelime-lapta-isi">Lapta işi</a> sözü ise nakşın tekniğini anlatır.
            İşleyen kişi, motifin her adımında kumaşın ipliklerini sayar. Bu nedenle “hesap işi” adıyla da karşılaşırsın.
          </p>
          <a className={sourceLink} href="https://akmb.gov.tr/wp-content/uploads/2024/02/1-Prof.-Aysen-SOYSALDI-Kibris-El-Sanatlari-ve-Etnografyasi.pdf">Aysen Soysaldı’nın Kıbrıs el sanatları araştırması (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>“Falya attı” diyen ne anlatır?</h3>
          <p>
            Biri tuttuğu balığın boyunu her anlatışında biraz daha uzatıyorsa bir arkadaşı “Yine falya attı” diyebilir.
            {" "}<a className={wordLink} href="#kelime-falya-atmak">Falya atmak</a>, büyük bir yalan söylemek anlamına gelir.
            “Tam senden konuşuyorduk, fandi gibi çıktın” sözünde ise konuşanı şaşırtan, karşısındaki kişinin beklenmedik anda gelişidir.
            Bu ifadeleri sözlükte eylemin mastar biçimiyle bulabilirsin.
          </p>
          <a className={sourceLink} href="https://turkoloji.cu.edu.tr/pdf/sirvan_kalsin_kibris_agzinda_argo.pdf">Şirvan Kalsın ve Ahmet Pehlivan’ın Kıbrıs ağzında argo çalışması (PDF)</a>
        </section>
      </div>

      <p className="mt-6 border-t border-ugavole-border pt-4">
        Selamlaşma ve sohbetten örnekler için{" "}
        <Link className={wordLink} href="/haber/kibris-agzinda-gunluk-hayati-kurtaran-15-ifade">Kıbrıs ağzında günlük hayatta kullanılan 15 ifade</Link>.
        Konuşmaya da kulak vermek istersen <Link className={wordLink} href={cornerstoneVideo.path}>Kıbrıs kelimeleri ve şivesi videosunu izle</Link>.
      </p>
    </article>
  );
}
