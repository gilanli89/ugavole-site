/**
 * Editöryal içerikler — WordPress'e gerek kalmadan doğrudan sitede yayınlanır.
 * Yeni yazı eklemek için bu diziye bir nesne ekle ve deploy et.
 */

import type { Article } from "./news";
import { EDITORIAL_ARTICLES } from "./editorial-articles";
import { addRailwayVisitGuide } from "./railway-visit-guide";

export const LOCAL_ARTICLES: Article[] = [
  ...EDITORIAL_ARTICLES.map(addRailwayVisitGuide),
  {
    id: "local-kibris-kahvesi-kulturu",
    title: "Kıbrıs Kahvesi: Bir Fincanın İçinde Saklı Kültür",
    seo_title: "Kıbrıs Kahvesi Nasıl Yapılır? Cezve ve Sipariş Rehberi",
    excerpt:
      "Kıbrıs kahvesini cezvede pişirin, Türkçe ve Rumca sipariş edin. Lefkoşa’nın kavurma geleneği ve köy kahvesindeki fincanın hikâyesi.",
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
<p>Türkçe sipariş verirken “Bir sade kahve alabilir miyim?” deyin ya da ne kadar şeker istediğinizi söyleyin. Rumca sipariş için <em>éna kypriakó, skéto</em> (bir sade Kıbrıs kahvesi) diyebilirsiniz. <em>Métrio</em> orta, <em>glykí</em> tatlı demek. Visit Cyprus bu son iki seçeneği sırasıyla bir ve iki çay kaşığı şekerle tarif ediyor; fincan ve kaşık ölçüsü işletmeye göre değişebilir. Menülerde <em>frappé</em> ile de karşılaşabilirsiniz: O soğuk kahve, burada anlattığımız ise cezvede pişen ve telvesiyle fincana gelen sıcak kahve. <a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-drinks/">Visit Cyprus içecek rehberi</a>.</p>

<h2>Köy kahvesinde fincandan fazlası var</h2>
<p>Judy Findlay’in 1960 tarihli <em>The Coffee Shop</em> tablosunda bir adam gazetesini açmış, bir başkası sandalyeye ters oturmuş, bir seyyar satıcı da meydanda işini yapıyor. <a href="https://cvar.severis.org/en/explore/our-blog/sneak-peek/sneak-peek-the-coffee-shop/">CVAR’ın koleksiyon kaydına</a> göre resimdeki yer Beylerbeyi ya da Lapta olabilir; kesin değil. Resim, kahvehanenin yalnızca sipariş verilen değil, haberin okunduğu ve sokağın izlendiği bir yer olduğunu da gösteriyor.</p>
<p><a href="https://www.cyprusfoodmuseum.com/en/sylloges/trofima/items-offered-kafenio-traditional-coffee-shop">Kıbrıs Yemek Müzesi’nin kaydında</a> geleneksel kahvehanenin menüsünde kahvenin yanında lokum, çay, limonata ve badem şerbeti <em>soumada</em> da var. Bu, bugün her kahvehanede aynı şeyleri bulacağınız anlamına gelmiyor. Ama bir fincanın niye bütün masayı tarif etmeye yetmediğini anlatıyor.</p>
<h2>Lefkoşa Surlariçi’nde kavurma geleneği</h2>
<p>Kahvehaneyle kuru kahveci aynı iş değil: Birinde oturup kahve içersiniz, öbüründen evde cezveye koyacağınız kavrulmuş kahveyi alırsınız. Özerlat ailesi, <a href="https://www.ozerlat.com/">kendi tarihçesinde</a> başlangıcını 1917’ye ve Derviş Tahmis’in Ermou Sokağı’ndaki evine bağlıyor. Lefkoşa’nın eski sokaklarında kahve molası vermek isterseniz <a href="/haber/lefkosada-bir-gun-surlarici-rotasi">Surlariçi yürüyüş rotasına</a> bakın.</p>
<p>Evde kahveyi kahvaltının arkasına bırakmayı sevenler için <a href="/haber/hellim-rehberi">hellim rehberimizde</a> karpuzdan ızgaraya birkaç farklı eşleşme var. Mola öncesi çarşıya uğrayacaksanız <a href="/haber/kibrista-pazar-alisverisinin-yazilmamis-kurallari">Kıbrıs’ta pazar alışverişi rehberi</a> de tezgâh başında neye bakacağınızı anlatıyor.</p>

<h2>Kaynaklar</h2>
<p>Hazırlama, servis ve sipariş terimleri: <a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-drinks/cyprus-coffee/">Visit Cyprus, Cyprus Coffee</a>. Kültürel miras kaydı: <a href="https://ich.unesco.org/en/rl/turkish-coffee-culture-and-tradition-00645">UNESCO, Türk kahvesi kültürü ve geleneği</a>.</p>
<p><em>Kapak: <a href="https://commons.wikimedia.org/wiki/File:Cypriot_coffee_cup_(8132816258).jpg">Cypriot coffee cup</a>, Michal Osmenda / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Kırpıldı ve WebP biçimine dönüştürüldü.</em></p>
    `.trim(),
    cover_image: "/editorial/2026-12-17/kibris-kahvesi-fincani.webp",
    cover_alt: "Metal tepside, beyaz tabağın üzerinde kenarında kahve izi kalmış küçük bir Kıbrıs kahvesi fincanı",
    source_url: "https://ugavole.com/haber/kibris-kahvesi-kulturu",
    original_source_url: "https://www.visitcyprus.com/discover-cyprus/food-drink/local-drinks/cyprus-coffee/",
    source_name: "ugavole",
    category: "Kültür",
    published_at: "2026-04-03T10:00:00",
    updated_at: "2026-12-17T19:24:50Z",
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
    title: "Kıbrıs'ın Sesi: Adaya Özgü Müzik Geleneği",
    excerpt:
      "Kıbrıs türküleri, Rum zeybekleri, karışık düğün müzikleri ve bugün gençlerin yeniden keşfettiği geleneksel enstrümanlar. Ada'nın sesi, tarihinin kadar renkli.",
    content: `
<p>Kıbrıs'ta müzik, toplumsal belleğin en güçlü taşıyıcılarından biri. Yüzyıllarca farklı kültürlerin bir arada yaşadığı bu adada, müzik de bu çok sesli mirası yansıtır.</p>

<h2>Geleneksel Kıbrıs Türküleri</h2>
<p>Kıbrıslı Türklerin halk müziği, Anadolu geleneğiyle ortaktır ancak kendine has bir yerel renk taşır. "Mani" adı verilen kısa, doğaçlama şiirler söylenirdi — özellikle düğünlerde ve toplantılarda. Ney, bağlama, def ve zil bu müziğin temel enstrümanlarıdır.</p>

<h2>Kıbrıs Sivas'ı: Kaşıklı Oyunlar</h2>
<p>Adanın en tanınan halk danslarından biri kaşık oyunudur. İki kaşık ritim tutmak için kullanılır, ayaklar hızlı adımlar atar. Köy düğünlerinde hâlâ görülebilir bu gelenek, özellikle Güzelyurt ve Lefke bölgelerinde.</p>

<h2>Karışık Miras: Kıbrıs Rumlarıyla Ortak Ezgiler</h2>
<p>Adanın tarihine bakıldığında, Kıbrıslı Türkler ve Kıbrıslı Rumların yüzyıllarca aynı köylerde yaşadığı görülür. Bu birliktelik müziğe de yansımıştır. Bazı türküler iki toplumda da yaşar, farklı dillerde ama aynı melodiyle.</p>

<h2>Bugün Neler Dinleniyor?</h2>
<p>Girne'nin bar ve cafe sahnelerinde canlı müzik oldukça aktif. Türkiye'den ve yerel sanatçılardan oluşan karma programlar sık sık düzenlenir. Lefkoşa'daki bazı küçük mekanlar ise geleneksel müziği canlandıran genç grupların sahne aldığı yerlere dönüşmüş.</p>

<p>Bir konser veya festival programı için yaz aylarını kollamak iyi fikir — hem kültürpark etkinlikleri hem de açık hava sahneleri bu dönemde dolup taşar.</p>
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
    title: "KKTC'nin En İyi Plajları: Bilinen ve Gizli Kalan",
    excerpt:
      "Mavi bayraklılardan keşfedilmemiş koyculara, şezlongsuz doğal kumlardan KKTC'nin su sporları merkezlerine — ada turizminin kalbine doğru bir rehber.",
    content: `
<p>Kuzey Kıbrıs'ın kıyı şeridi, güneşli günlerin büyük çoğunluğunda turkuaz renkli, temiz ve sakin bir deniz sunar. Ama her plaj aynı değil — kalabalıktan uzak durmak isteyenler için seçenekler var.</p>

<h2>Popüler ve Köklü Plajlar</h2>

<h3>Alagadi (Turtle Beach)</h3>
<p>Girne'nin doğusunda, deniz kaplumbağalarının yuvalama alanı. Gece turları düzenlenir, yuvadan çıkan yavruları görmek mümkün (yaz aylarında). Gündüz sakin ve temiz, ücretsiz giriş.</p>

<h3>Escape Beach (Gemikonağı Yakını)</h3>
<p>Batı kıyısında, açık denize bakan geniş bir kumsal. Rüzgâr sörfü ve dalgıçlık için popüler. Yanında küçük lokantalar var.</p>

<h3>Acapulco Beach (Girne)</h3>
<p>Şehre en yakın büyük plaj. Sezonunda kalabalık, her türlü su sporunu burada bulabilirsiniz.</p>

<h2>Gizli Kalan Koylar</h2>

<h3>Koruçam Burnu Etekleri</h3>
<p>Kıbrıs'ın kuzeybatı ucuna doğru uzanan yolda, işaretlenmemiş patikalarla inen küçük koylar. Arabanızı yolun kenarına çekin, 10 dakika yürüyün — kimse yok.</p>

<h3>Kaplıca Köyü Sahili</h3>
<p>Kuzeydoğu ucunda, sakin bir balıkçı köyünün önündeki küçük kumsal. Öğleden sonra gölgeli, akşamüstü renk değiştiren deniz.</p>

<h2>Pratik Bilgiler</h2>
<ul>
  <li>Kıbrıs denizi Haziran–Ekim arasında 26–29°C'ye ulaşır.</li>
  <li>Yüksek sezon Temmuz–Ağustos: kalabalık ve pahalı.</li>
  <li>Mayıs ve Eylül ideal — sıcak deniz, az insan.</li>
  <li>Plajların büyük kısmı ücretsiz; şezlong kiralama isteğe bağlı.</li>
</ul>

<p>Hangi plajı seçerseniz seçin, sabah erken saatlerde ya da öğleden sonra 17:00'dan itibaren gidin — hem serin hem sakin olur.</p>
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
