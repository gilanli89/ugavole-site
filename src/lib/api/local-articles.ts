/**
 * Editöryal içerikler — WordPress'e gerek kalmadan doğrudan sitede yayınlanır.
 * Yeni yazı eklemek için bu diziye bir nesne ekle ve deploy et.
 */

import type { Article } from "./news";
import { EDITORIAL_ARTICLES } from "./editorial-articles";

export const LOCAL_ARTICLES: Article[] = [
  ...EDITORIAL_ARTICLES,
  {
    id: "local-kibris-kahvesi-kulturu",
    title: "Kıbrıs Kahvesi: Bir Fincanın İçinde Saklı Kültür",
    seo_title: "Kıbrıs Kahvesi Nasıl Yapılır? Cezve ve Sipariş Rehberi",
    excerpt:
      "Kıbrıs kahvesi nasıl pişirilir, sade ya da orta nasıl istenir? Cezveden köy kahvesine, adada küçük bir fincanın etrafında kurulan sohbete bakıyoruz.",
    content: `
<p>Kahveyi söylemeden önce şekerini düşünün. Kıbrıs kahvesinde şeker fincan masaya geldikten sonra değil, cezvedeyken eklenir. Bir de yanında su gelirse onu kahveye katmayın. İkisi ayrı içilir; kahvenin dibinde biriken telve ise fincanda kalır. İlk siparişte bu üç ayrıntıyı bilmek yeter.</p>

<h2>Kıbrıs kahvesiyle Türk kahvesi aynı mı?</h2>
<p>Hazırlama biçimleri birbirine çok yakın: İncecik öğütülmüş kahve suyla birlikte küçük bir kapta ısıtılır ve süzülmeden fincana dökülür. Bu yüzden üstte köpük, dipte telve vardır. Kıbrıs’ın resmî turizm rehberinde uzun saplı kap <em>mbriki</em>, kahvenin üstünde biriken köpük ise <em>kaimaki</em> diye geçer. Türkçe konuşulan bir masada bunlara cezve ve köpük denir. İsimleri ayıran şey katı bir tarif çizgisinden çok, kahvenin hangi dilde ve hangi sofrada istendiğidir.</p>
<p>UNESCO’nun 2013’te listeye aldığı unsur, Türkiye’nin aday gösterdiği <em>Türk kahvesi kültürü ve geleneği</em>. Bu kayıt, içeceğin kendisinden çok hazırlama, ikram etme ve birlikte içme etrafındaki geleneğe ilişkin. Kıbrıs’taki kahve alışkanlığını anlamak içinse adanın kendi kahvehane ve ev sofralarına bakmak daha faydalı.</p>

<h2>Bir fincanı evde nasıl pişirirsiniz?</h2>
<ol>
  <li><strong>Suyu fincanla ölçün.</strong> Her küçük fincan için cezveye bir fincan su ve bir tepeleme çay kaşığı ince çekilmiş kahve koyun. Şeker istiyorsanız bu aşamada ekleyip karıştırın.</li>
  <li><strong>Cezveden uzaklaşmayın.</strong> Kısık ateşte ısıtın. Kenarlarda oluşan köpük yukarı yürümeye başladığında cezveyi çekin; taşmasını beklemeyin.</li>
  <li><strong>Ağır ağır dökün.</strong> Köpüğü dağıtmamaya çalışarak küçük fincana aktarın. Telvenin biraz çökmesini bekleyin ve son yudumu zorlamayın; dipteki koyu kısım telve.</li>
</ol>
<p>Ölçü, ilk deneme için bir başlangıç noktası. Fincanınız daha büyükse aynı kaşıkla daha hafif bir sonuç alırsınız. Sonraki denemede hem suyu hem kahveyi birden değiştirmek yerine birini sabit tutun; neyin fark yarattığını anlamak daha kolay olur.</p>

<h2>Kahve nasıl sipariş edilir?</h2>
<p>Türkçe sipariş verirken “Bir sade kahve alabilir miyim?” deyin ya da ne kadar şeker istediğinizi söyleyin. Rumca bir menüde resmî turizm rehberinin verdiği karşılıklar <em>sketo</em> (şekersiz), <em>metrio</em> (orta) ve <em>glyki</em> (tatlı). Şeker ölçüsü her fincanda aynı olmayabilir; emin değilseniz sipariş verirken sorun. Sıcak ve telveli kahveyi istiyorsanız, özellikle buzlu kahvelerin de olduğu bir menüde “Kıbrıs kahvesi” diye belirtmek işinizi kolaylaştırır.</p>

<h2>Köy kahvesinde fincandan fazlası var</h2>
<p>Bir kahvehanede fincan küçük olabilir ama masa hemen kalkmak için kurulmamıştır. Masada açılmış bir tavla, su bardağı ve yarım kalmış bir sohbet, hızlı kahve servisinden başka bir düzeni anlatır. Her mahallenin kahvehanesi aynı değildir; durup bakmaya değer olan da bu farktır. Bir geziyi kahve molasıyla kuracaksanız en iyi fincanı aramak kadar, rahatça oturabileceğiniz bir meydan ya da çarşı seçmek de işe yarar.</p>
<p>Evde kahveyi kahvaltının arkasına bırakmayı sevenler için <a href="/haber/hellim-rehberi">hellim rehberimizde</a> karpuzdan ızgaraya birkaç farklı eşleşme var. Mola öncesi çarşıya uğrayacaksanız <a href="/haber/kibrista-pazar-alisverisinin-yazilmamis-kurallari">Kıbrıs’ta pazar alışverişi rehberi</a> de tezgâh başında neye bakacağınızı anlatıyor.</p>

<h2>Kaynaklar</h2>
<p>Hazırlama, servis ve sipariş terimleri: <a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-drinks/cyprus-coffee/">Visit Cyprus, Cyprus Coffee</a>. Kültürel miras kaydı: <a href="https://ich.unesco.org/en/rl/turkish-coffee-culture-and-tradition-00645">UNESCO, Türk kahvesi kültürü ve geleneği</a>.</p>
    `.trim(),
    cover_image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
    source_url: "https://ugavole.com/haber/kibris-kahvesi-kulturu",
    original_source_url: "https://www.visitcyprus.com/discover-cyprus/food-drink/local-drinks/cyprus-coffee/",
    source_name: "ugavole",
    category: "Kültür",
    published_at: "2026-04-03T10:00:00",
    updated_at: "2026-12-02T18:10:47Z",
    is_ugc: false,
    author: "ugavole",
  },
  {
    id: "local-girne-sakli-koyleri",
    title: "Girne çevresinde 5 köy: Karaman’dan Esentepe’ye iki rota",
    seo_title: "Girne Çevresinde Gezilecek 5 Köy: Karaman, Lapta ve Doğu Rotası",
    excerpt:
      "Girne’den köy gezisine Karaman, Zeytinlik ve Lapta’yla mı, Esentepe ve Kaplıca’yla mı başlamalı? İki rota, eski yer adları ve harita notları.",
    content: `
<p>Girne’den köy gezisine çıkacaksan önce yönünü seç: Batıda Zeytinlik, Karaman ve Lapta; doğuda Esentepe ile daha ilerideki Kaplıca. Beşini tek öğleden sonraya sıkıştırmak yerine, aynı yöndeki durakları birleştir. İki isimli yerlerde haritaya doğru adı yazmak, rotayı kurmanın ilk işi.</p>
<h2>Girne’nin batısı: Zeytinlik, Karaman ve Lapta</h2>
<h3>Zeytinlik (Templos/Temros)</h3>
<p>Girne’ye yakın bir ilk durak. PRIO’nun yer adları çalışmasında eski haritalarda Templos, Kıbrıslı Türklerin kullanımında Temros, güncel Türkçe adlandırmada Zeytinlik olarak geçiyor. <strong>Karaman’a gitmeden önce</strong> kısa bir mahalle yürüyüşü istersen burada dur. Büyük bir ziyaret alanı veya her gün açık bir pazar arama; köyün sokakları aynı zamanda evlerin girişi.</p>
<h3>Karaman (Karmi)</h3>
<p>Beşparmak yamaçlarına çıktığında haritaya yalnız “Karaman” değil, <strong>Karmi, Girne</strong> yaz; benzer isimleri ayırır. Kuzey Kıbrıs turizm rehberi, köydeki eski evleri onarma girişiminin 1979’da başladığını anlatıyor. Meydandaki Meryem Ana Kilisesi gezi için bir yön noktası. Açık olduğunu varsaymadan meydandan yan sokaklara yürüyüp taş evlere kamuya açık sokaktan bakabilirsin. Özel avlulara girme.</p>
<h3>Lapta (Lapithos)</h3>
<p>Eski haritalardaki <strong>Lapithos</strong>, bugünkü Lapta. Köy merkezini görmek istiyorsan haritada sahil yerine merkezi seç; bunlar aynı durak gibi görünse de farklı yürüyüşler çıkarır. Karaman’da yamaç sokaklarına zaman ayırdıysan Lapta’ya ikinci bir uzun yürüyüş değil, kısa bir mola olarak yer ver. Kapaktaki yamaç görünümü Lapta’dan.</p>
<h2>Girne’nin doğusu: Esentepe ve Kaplıca</h2>
<h3>Esentepe (Agios Amvrosios)</h3>
<p>Girne’nin doğusunda, Beşparmak’ın kuzey eteğinde. Eski bir harita <strong>Agios Amvrosios</strong> diyebilir; <a href="https://www.prio-cyprus-displacement.net/default_print.asp?id=627">Trikomo ise Yeni İskele’nin eski adı</a>, Esentepe değil. Köye girmek istiyorsan navigasyonda kıyı tesislerinden birini değil, Esentepe merkezini seç. Kıyıda durmakla yamaç köyünde yürümek iki ayrı plan.</p>
<h3>Kaplıca (Davlos)</h3>
<p>Kaplıca, Esentepe’den daha doğuda ve Kantara yakınında. Artık Girne merkez çevresindeki kısa rotada değilsin; bunu ayrı bir doğu gezisinin durağı say. Tarihî ad olan Davlos’u arattığında doğru yeri bulduğunu bölgenin kıyı ve Kantara konumuyla kontrol et. Adının yakınlardaki mineralli kaynaktan gelmesi, köyde halka açık bir termal tesis olduğu anlamına gelmez.</p>
<p><strong>Tek öğleden sonran varsa:</strong> Zeytinlik ve Karaman’ı seç ya da doğuda Esentepe’ye odaklan. Liman tarafını başka bir güne bırakacaksan <a href="/haber/girnede-kalabaliktan-uzak-bir-gun">Girne’de sakin bir gün rehberi</a> şehir içi bir seçenek.</p>
<h2>Kaynaklar ve kapak</h2>
<p><a href="https://www.visitncy.com/discover/karmi-village/">Visit North Cyprus: Karaman/Karmi</a>. PRIO yer adı kayıtları: <a href="https://www.prio-cyprus-displacement.net/default_print.asp?id=463">Zeytinlik</a>, <a href="https://www.prio-cyprus-displacement.net/default_print.asp?id=451">Lapta</a>, <a href="https://www.prio-cyprus-displacement.net/default_print.asp?id=420">Esentepe</a>, <a href="https://www.prio-cyprus-displacement.net/default_print.asp?id=564">Kaplıca</a>. Kapak: <a href="https://commons.wikimedia.org/wiki/File:Lapta_general_view.jpg">muffinn / Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>; kırpıldı.</p>
    `.trim(),
    cover_image: "/editorial/2026-12-02/girne-sakli-koyleri.webp",
    cover_alt: "Lapta yamaçlarında yeşillikler arasındaki evler",
    original_source_url: "https://www.visitncy.com/discover/karmi-village/",
    source_url: "https://ugavole.com/haber/girne-sakli-koyleri",
    source_name: "ugavole",
    category: "Gezi",
    published_at: "2026-04-02T11:00:00Z",
    updated_at: "2026-12-02T20:20:00Z",
    is_ugc: false,
    author: "ugavole",
  },
  {
    id: "local-hellim-rehberi",
    title: "Hellim Rehberi: Sadece Peynir Değil, Bir Kimlik",
    seo_title: "Hellim Rehberi: Nasıl Pişirilir, PDO Ne Demek?",
    excerpt:
      "Hellim nasıl yapılır, tavada nasıl kızartılır, paketteki PDO ne anlama gelir? Kıbrıs’ın peynirini pazardan sofraya taşıyan pratik rehber.",
    content: `
<p>Hellimi eşit kalınlıkta dilimleyip ısınmış tavada iki yüzünü kızartın. Kenarları renk alır, içi yumuşar ama tost peyniri gibi tavaya yayılmaz. Aynı peynir yazın hiç pişmeden karpuzun yanına da konur. Hangisini alacağınızı düşünürken önce nerede kullanacağınıza karar verin: Soğuk bir kahvaltı tabağında mı, tavada mı, yoksa bir sandviçte mi?</p>

<h2>Hellim nasıl yapılır ve neden tavada dağılmaz?</h2>
<p>Sütten elde edilen peynir telemesi süzülüp parçalara ayrılır. Parçalar daha sonra sıcak peyniraltı suyunda pişirilir. Tuzlama, nane ve parçanın katlanması, Kıbrıs’ta kayda geçen üretim yönteminin ayırt edici adımlarıdır. Peyniri tavada diğer pek çok peynir gibi akıp gitmeden dilim hâlinde pişirebilmenizin arkasında bu üretim yöntemi var. Ancak “erimez” demek yanmayacağı anlamına gelmez; tava başında yine durmak gerekir.</p>
<p>Koyun, keçi ve inek sütü bilgisi için paketin içindekiler bölümünü okuyun. Kat yerini veya nane yaprağını görmek heyecan verici olabilir ama süt bileşimini bunlardan anlayamazsınız. Rafın önünde benzer iki paket arasında kalırsanız sütleri ve tuz değerini karşılaştırmak, ambalajdaki “geleneksel” kelimesinden daha çok şey söyler.</p>

<h2>Paketteki PDO neyi gösteriyor?</h2>
<p>Avrupa Birliği, “Χαλλούμι (Halloumi) / Hellim” adını 2021’de <strong>Korumalı Menşe Adı</strong> (PDO) olarak tescil etti. AB’de bu korumalı adla pazarlanacak ürünün Kıbrıs’ta ve belirlenen üretim şartlarına uygun üretilmesi gerekiyor. Bu, bütün ızgara peynirlerinin aynı olduğu anlamına gelmediği gibi Kıbrıs’ta üretilen her peynirin otomatik olarak PDO belgeli olduğu anlamına da gelmiyor. Avrupa Komisyonu 2023’te belgenin ilk kez bir Kıbrıslı Türk üreticiye de verildiğini duyurdu.</p>
<p>Koruma işareti köken ve üretim koşullarını anlamaya yardım eder; damak zevkinize karar vermez. Tadını tarif edeceğiniz zaman da “daha yoğun naneli”, “daha az tuzlu” ya da “tavada daha diri” gibi somut farklar, bir pakete yalnız “daha iyi” demekten daha faydalı.</p>

<h2>Hellim tavada nasıl kızartılır?</h2>
<ol>
  <li>Peyniri birbirine yakın kalınlıkta dilimleyin ve yüzeydeki fazla nemi kâğıt havluyla alın.</li>
  <li>Tavayı önceden ısıtın. Dilimleri üst üste gelmeyecek şekilde koyun; yüzey kızarana kadar sık sık oynatmayın.</li>
  <li>İki yüzü de renk alınca çıkarın. Bir tabağa üst üste yığıp bekletmek yerine sıcakken servis edin.</li>
</ol>
<p>İlk dilimi tadıp tabağın kalanını ona göre kurun. Peynir tuzluysa ayrıca tuz serpmek yerine yanında domates, karpuz veya ekmek deneyebilirsiniz. Hepsini kızartmak zorunda da değilsiniz: Yarısını soğuk, yarısını sıcak denemek aynı paketin iki farklı kullanımını görmenin en kolay yolu.</p>

<h2>Karpuzdan kahvaltıya, bir de sıcak sofraya</h2>
<p>Karpuzla hellim yaz kahvaltısında ya da hafif bir akşam öğününde birlikte yenebiliyor. Köy ekmeği ve zeytin soğuk tabağı tamamlar; ızgaradaki dilimlerse sandviçe, yumurtanın yanına veya meze sofrasına yakışır. Masada sıcak bir başka Kıbrıs klasiği olsun derseniz <a href="/haber/seftali-kebabi-adi-nereden-geliyor">şeftali kebabının hazırlanışına ve nasıl sipariş edileceğine</a> de bakın. Sofranın sonuna küçük bir fincan koymak isterseniz <a href="/haber/kibris-kahvesi-kulturu">Kıbrıs kahvesi rehberinde</a> cezve ölçüsü ve sipariş terimleri var.</p>

<h2>Hellim yapımı nerede izlenebilir?</h2>
<p>Girne’de 28 Kasım 2026’da düzenlenen <a href="/haber/girne-gastro-show-hellim-2026">Bandabulya Gastro Show</a> etkinliğinde hellim yapımı ziyaretçilere canlı gösterildi. Bu geçmiş bir etkinlik. Yeni bir mutfak gösterisi veya atölye arıyorsanız <a href="/etkinlikler">Kıbrıs etkinlik takvimini</a> kontrol edin.</p>

<p>Lofou Noel Köyü’nün 2026 programında 11 Aralık Cuma 11.00–13.00 arasında köy ilkokulunda ücretsiz bir hellim yapımı atölyesi duyuruldu. <a href="https://www.visitcyprus.com/wp-content/uploads/2026/11/Lofou_Christmas_Village_2026-2027_EN-1.pdf#page=10">Lofou’nun 11 Aralık programı</a>. Hafta sonu için <a href="/haber/kibris-noel-koyleri-2026-takvimi">Noel köyleri rehberine</a> de bakabilirsiniz.</p>

<h2>Kaynaklar</h2>
<p>Üretim ve korumalı ad: <a href="https://eur-lex.europa.eu/eli/reg_impl/2021/591/oj">AB tescil kararı</a> ve <a href="https://commission.europa.eu/news-and-media/news/first-turkish-cypriot-halloymi-halloumihellim-cheese-awarded-protected-designation-origin-2023-03-28_en">Avrupa Komisyonu, ilk Kıbrıslı Türk üreticinin sertifikası</a>. Geleneksel sofradaki kullanım: <a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-produce/halloumi-cheese/">Visit Cyprus, Halloumi Cheese</a>.</p>
    `.trim(),
    cover_image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=1200&q=80",
    source_url: "https://ugavole.com/haber/hellim-rehberi",
    original_source_url: "https://eur-lex.europa.eu/eli/reg_impl/2021/591/oj",
    source_name: "ugavole",
    category: "Yemek",
    published_at: "2026-04-01T09:30:00",
    updated_at: "2026-12-02T18:10:47Z",
    is_ugc: false,
    author: "ugavole",
  },
  {
    id: "local-kibris-muzik-kulturu",
    title: "Kıbrıs halk müziğinde karşılamayı nasıl tanırsınız?",
    excerpt:
      "Mendil oyunu ile sirto arasındaki bağ, yedili ritim ve Kıbrıs’ta sözle atışma geleneği. Bir dans kaydını dinlerken yakalayabileceğiniz ipuçları.",
    original_source_url: "https://dergipark.org.tr/tr/download/article-file/3337731",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>İki oyuncu karşı karşıya duruyor. Ezgi değişiyor ama yeni bir oyun başladığına karar vermeden önce biraz bekleyin. Kıbrıs’ta karşılama, art arda gelen dört bölümle oynanabiliyor. İkinci bölümle üçüncü arasındaki geçişi bazen ayaklarınız kulağınızdan önce fark eder.</p>

<h2>Ritmin değiştiği yeri nasıl bulursunuz?</h2>
<p>Buğçe Dikmenay Özer’in Kıbrıslı Türk ve Rumların halk dansları üzerine araştırmasında, ikinci karşılamanın ölçüsü 7/8, üçüncünün 2/4 olarak veriliyor. Çalışmanın anlattığı erkek karşılamalarında müzisyenler araya kısa bir geçiş ezgisi koyuyor. Parça sona ermiş gibi duraksamadan üçüncü bölüme geçiyorlar.</p>
<p>Bir kaydı iki defa dinleyin. İlk seferinde eşlik eden vuruşları, ikincisinde oyuncuların adımı nerede değiştirdiğini izleyin. Aynı yerde değişiyorsa bölümler arasındaki geçişi yakalamış olabilirsiniz. Yalnız çalgılara bakarak iki toplumun danslarını ayırt etmek güç. Araştırmada keman, darbuka ve zilli def her ikisinde de kullanılan çalgılar arasında.</p>

<h2>Mendil oyunu ile sirto arasında nasıl bir bağ var?</h2>
<p>Özer, bazı sirtoların Kıbrıslı Türkler arasında mendil oyunu adıyla da bilindiğini aktarıyor. Arşivde bir gösteriyi ararken önce “mendil oyunu”, ardından “Kıbrıs sirto” diye arayın. Aynı adla karşılaşsanız bile ezginin ve adımların nasıl yorumlandığını ayrı ayrı karşılaştırın.</p>

<h2>Keman aynı, bu kez söz sırası kimde?</h2>
<p>Kıbrıs Rumcasında <em>tsiattista</em> adıyla bilinen atışmada bir kişinin söylediği uyaklı dizelere öbürü kısa sürede karşılık veriyor. Keman ya da lavta da eşlik edebiliyor. Burada takip edilecek şey, cevabın önceki dizenin neresine dokunduğu. UNESCO’nun 2011’de listeye aldığı geleneğin kaydındaki videoyu bu gözle izleyebilirsiniz.</p>
<p>Bir gösteriyi canlı izlemek için <a href="/etkinlikler">Kıbrıs etkinlik takviminde</a> güncel sahne programına bakın.</p>

<h2>Kaynaklar</h2>
<p><a href="https://dergipark.org.tr/tr/download/article-file/3337731">Buğçe Dikmenay Özer, Kıbrıs Türk ve Rum halk dansları müziklerinin karşılıklı etkileşimi (2023, PDF)</a> · <a href="https://ich.unesco.org/en/RL/tsiattista-poetic-duelling-00536">UNESCO, Tsiattista kaydı ve videosu</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `.trim(),
    cover_image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&q=80",
    source_url: "https://ugavole.com/haber/kibris-muzik-kulturu",
    source_name: "ugavole",
    category: "Kültür",
    published_at: "2026-03-31T14:00:00",
    is_ugc: false,
    author: "ugavole",
  },
  {
    id: "local-kktc-plajlari-rehberi",
    title: "Kuzey Kıbrıs’ta hangi plaja gitmeli? Dört kumsalın farkı",
    excerpt:
      "Duş ve kabin için Kervansaray, Mağusa gezisine yakın bir mola için Glapsides. Alagadi’de gözlem tarihleri ve Altınkum’da yuvalama dönemi kuralları.",
    original_source_url: "https://www.visitncy.com/discover/beaches/",
    updated_at: "2026-12-25T12:47:50+02:00",
    seo_title: "KKTC plajları | Kervansaray, Glapsides, Alagadi ve Altınkum",
    content: `
<p>Girne’de denizden çıkıp doğrudan akşam yemeğine gidecekseniz Kervansaray’ın duş ve soyunma kabinleri işinize yarar. Mağusa’dan çıkıyorsanız Glapsides’te de duş var. Alagadi’de planı kaplumbağaların yuvalama dönemi, Karpaz’daki Altınkum’da ise yanınızda ne götürdüğünüz belirliyor.</p>


<h2>Kervansaray mı, Glapsides mi?</h2>
<p><strong>Kervansaray</strong> için Visit North Cyprus’un tesis listesinde duş, soyunma kabini, şezlong, şemsiye ve restoran bulunuyor. Girne Limanı’ndan kalkan tur tekneleri de koya uğruyor. Şamandıralar yüzücülere ayrılan alanın sınırını gösteriyor.</p>
<p><strong>Glapsides</strong> Mağusa’nın kuzeyinde, kıyısı sığ ve uzun bir kumsal. Turizm rehberinde duş, tuvalet, yiyecek ve içecek imkânları da belirtiliyor. <a href="/haber/magusa-surlaricini-yuruyerek-kesfetme-rehberi">Mağusa Surlariçi yürüyüşünü</a> aynı güne koyduysanız sabah Kara Kapısı ile Namık Kemal Meydanı arasını gezip öğleden sonrayı sahile ayırabilirsiniz.</p>
<p>Sezon dışında bu iki plaja yürüyüş için de gidebilirsiniz. Üstünüzü değiştirecek bir yere ihtiyacınız varsa yola çıkmadan işletmeye o gün kabinlerin ve duşların açık olup olmadığını sorun. Şezlong ve şemsiye ücretlerini ayrı ayrı öğrenin.</p>


<h2>Alagadi’de ne zaman hangi etkinliğe katılabilirsiniz?</h2>
<p>Girne’nin yaklaşık 15 kilometre doğusundaki <strong>Alagadi</strong> için yazın gündüz plaj ziyaretiyle akşam gözlemini ayrı planlayın. Yuvalama döneminde kumsal geceleri halka kapalı. SPOT’un düzenlediği programlarda ise katılım koşulları etkinliğe göre değişiyor.</p>
<ul><li><strong>Haziran ve temmuz.</strong> Yetişkin dişileri gözlemek için düzenlenen gece yürüyüşüne önceden kayıt gerekiyor. En yoğun dönem haziran ortası ile temmuz ortası. Her gece kaplumbağa görüleceğinin garantisi yok.</li>
<li><strong>20 Temmuz’dan eylül sonuna kadar.</strong> Yavruların çıkışından sonra hangi yuvanın ziyaretçilere açık bir çalışmada inceleneceğine ekip aynı gün karar veriyor. Duyuru yapılırsa bu çalışmalar genellikle 16.00 civarında başlıyor.</li>
<li><strong>Yavruların denize bırakılması.</strong> Hafta içi sınırlı katılımlı akşam etkinlikleri için rezervasyon o gün telefonla alınıyor. Hafta sonu halka açık buluşma olup olmadığını <a href="https://cyprusturtles.org/where-to-watch-turtles">SPOT’un gözlem rehberinden</a> kontrol edin.</li></ul>


<h2>Altınkum’a şemsiye götürülür mü?</h2>
<p>Altınkum’da tesis bulunmadığı için içme suyu, yiyecek ve atıkları geri taşıyacağınız bir çanta hazırlayın. Çevre Koruma Dairesinin yaz duyurusunda hem Altınkum hem Alagadi yuvalama sahilleri arasında. Bu alanlarda kuma şemsiye dikmeyin, şezlong yerleştirmeyin ve kumsala araçla girmeyin. Gölgeye ihtiyaç duyuyorsanız uzun bir deniz günü için tesisli bir kıyı seçin.</p>
<p>Kısa bir sahil molasıyla manastır gezisini birleştirmek isteyenler <a href="/haber/karpaz-yolculugu-yola-cikmadan-bilmeniz-gerekenler">Karpaz yolculuğu için 12 maddelik listedeki</a> dönüş saati hesabını kullanabilir.</p>
<p><strong>Düzeltme, 19 Aralık 2026.</strong> Önceki sürümde Escape Beach’in konumu yanlış verilmişti. Bu bilgiyi ve doğrulayamadığımız ücret, sıcaklık ve erişim genellemelerini kaldırdık.</p>


<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/beaches/">Visit North Cyprus, kumsallar ve tesisler</a> · <a href="https://cyprusturtles.org/where-to-watch-turtles">SPOT, Alagadi’de yuvalama dönemi ve ziyaret koşulları</a> · <a href="https://cevre.gov.ct.tr/en-us/HABERLER/220lkem%C4%B0zde-bulunan-6-214zel-199evre-koruma-b214lges%C4%B0-%C4%B0le-bazi-214neml%C4%B0-sah%C4%B0llerde-den%C4%B0z-kaplumba%C4%9Falari-220reme-ve-yuvalama-sezonu-ba%C5%9Fladi">Çevre Koruma Dairesi, deniz kaplumbağalarının yuvaladığı sahiller</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `.trim(),
    cover_image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
    source_url: "https://ugavole.com/haber/kktc-plajlari-rehberi",
    source_name: "ugavole",
    category: "Gezi",
    published_at: "2026-03-30T08:00:00",
    is_ugc: false,
    author: "ugavole",
  },
];
