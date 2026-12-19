import Link from "next/link";
import { dictionarySources as source } from "@/lib/sozluk-sources";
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
        Tanımı okuduktan sonra örnek cümlede söze hangi eylemin eşlik ettiğine bak.
      </p>

      <div className="mt-6 grid gap-x-10 gap-y-7 lg:grid-cols-2">
        <section>
          <h3 className={heading}>Bahçede gusbo mu gerekir, kürek mi?</h3>
          <p>
            “Şu toprağı önce gusboyla gevşet.” Burada istenen alet bir <a className={wordLink} href="#kelime-gusbo">kazma</a>.
            Sert zemini kırdıktan sonra gevşeyen toprağı kürekle taşırsın.
            Kelimeyi basılı bir metinde “guspo” diye görürsen de aynı alet anlatılıyor.
          </p>
          <a className={sourceLink} href={source.press(139).url}>Bozbıyık’ın gazete dili araştırmasında guspo (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>Golifa yenir mi, kolay mı sanılır?</h3>
          <p>
            Bir komşu “Golifayı kâselere paylaştırdım” diyorsa buğday, nar, badem ve kuru üzümle hazırlanan
            {" "}<a className={wordLink} href="#kelime-gollifa">yılbaşı ikramından</a> söz ediyor.
            Aynı komşu narı tek tek ayıklarken “<a className={wordLink} href="#kelime-golifa-zannetding-galiba">Golifa zannetding galiba</a>”
            derse işin beklediğinden zor çıktığına takılıyor.
          </p>
          <a className={sourceLink} href={source.slang(7).url}>Kalsın ve Pehlivan’ın golifa maddesi (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>Bir tabak pirohunun içinde ne var?</h3>
          <p>
            Hamur açılırken sofrada bir kâse <a className={wordLink} href="#kelime-nor">nor</a> görebilirsin.
            Hellim yapılırken ayrılan peynir altı suyundan elde edilen bu peynir, <a className={wordLink} href="#kelime-pirohu">pirohu</a> için iç harcı olur.
            Hamur parçaları doldurulup suda haşlanır. Yemekten sonra ev sahibi “Macun ister misin?” diye sorarsa
            küçük bir tabakta şuruplu ceviz ya da turunç ikram edebilir.
          </p>
          <a className={sourceLink} href={source.food(12).url}>Yılmabaşar ve Durlu Özkaya’nın Kıbrıs mutfağı araştırması (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>Avluda hangi oyun kuruluyor?</h3>
          <p>
            Biri uzun, biri kısa iki değnek varsa <a className={wordLink} href="#kelime-lingiri">lingiri</a> oynanabilir.
            Uzun değnekle vurulan kısa çubuk havalanır. Çocuklar yere bir kare çizip karşılıklı taş diziyorsa oyunun adı
            {" "}<a className={wordLink} href="#kelime-andrez">andrez</a> olabilir. Bir anlatıda bu iki kelimeye rastladığında
            elde tutulan şeye dikkat et. Biri çelik çomak, öteki üçtaş oyunudur.
          </p>
          <a className={sourceLink} href={source.games(4).url}>Fatih Balcı’nın Kıbrıs Türk çocuk oyunları derlemesi (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>Bir seleyi ya da işlemeyi adıyla tanımak</h3>
          <p>
            Ekmek konan yayvan, örgülü bir kabın adı <a className={wordLink} href="#kelime-sesta">sesta</a> olabilir.
            Usta, buğday ya da arpa saplarını dolayarak deseni oluşturur.
            Bir örtü için kullanılan <a className={wordLink} href="#kelime-lapta-isi">Lapta işi</a> sözü ise nakşın tekniğini anlatır.
            İşleyen kişi, motifin her adımında kumaşın ipliklerini sayar. Bu nedenle “hesap işi” adıyla da karşılaşırsın.
          </p>
          <a className={sourceLink} href={source.craft(15).url}>Aysen Soysaldı’nın Kıbrıs el sanatları araştırması (PDF)</a>
        </section>

        <section>
          <h3 className={heading}>“Falya attı” diyen ne anlatır?</h3>
          <p>
            Biri tuttuğu balığın boyunu her anlatışında biraz daha uzatıyorsa bir arkadaşı “Yine falya attı” diyebilir.
            {" "}<a className={wordLink} href="#kelime-falya-atmak">Falya atmak</a>, büyük bir yalan söylemek anlamına gelir.
            “Tam senden konuşuyorduk, fandi gibi çıktın” sözünde ise konuşanı şaşırtan, karşısındaki kişinin beklenmedik anda gelişidir.
            Bu ifadeleri sözlükte eylemin mastar biçimiyle bulabilirsin.
          </p>
          <a className={sourceLink} href={source.slang(5).url}>Şirvan Kalsın ve Ahmet Pehlivan’ın Kıbrıs ağzında argo çalışması (PDF)</a>
        </section>
      </div>

      <section className="mt-6 border-t border-ugavole-border pt-4">
        <h3 className={heading}>Kaynaklar ve örnekler nasıl okunur?</h3>
        <p>
          Bir maddenin altındaki “Kaynaklar” bölümünden anlamın veya farklı yazılışın geçtiği çalışmaya gidebilirsin.
          PDF bağlantıları dosyanın ilgili sayfasını açar. Dizindeki örnek cümleler kelimenin kullanımını göstermek için yazıldı.
          Okur önerileri incelemeden sonra “Topluluk katkısı” etiketiyle görünür.
        </p>
        <p className="mt-2">
          Bir sözü başka anlamda duydun mu? <Link className={wordLink} href="/iletisim">Bize yaz</Link>.
          Kelimenin yanında duyduğun yöreyi ve bir örnek cümleyi de ekleyebilirsin.
        </p>
      </section>
      <p className="mt-6 border-t border-ugavole-border pt-4">
        Selamlaşma ve sohbetten örnekler için{" "}
        <Link className={wordLink} href="/haber/kibris-agzinda-gunluk-hayati-kurtaran-15-ifade">Kıbrıs ağzında günlük hayatta kullanılan 15 ifade</Link>.
        Konuşmaya da kulak vermek istersen <Link className={wordLink} href={cornerstoneVideo.path}>Kıbrıs kelimeleri ve şivesi videosunu izle</Link>.
      </p>
    </article>
  );
}
