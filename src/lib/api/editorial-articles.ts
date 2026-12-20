import type { Article } from "./news";

type EditorialArticle = {
  slug: string;
  title: string;
  seo_title?: string;
  cover_alt?: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category:
    | "Gezi"
    | "Kültür"
    | "Yemek"
    | "Yaşam"
    | "Eğlence"
    | "Gündem"
    | "Siyaset"
    | "Spor"
    | "Magazin"
    | "Sağlık"
    | "Dünya"
    | "Ekonomi"
    | "Teknoloji"
    | "Bilim & Uzay";
  published_at: string;
  updated_at?: string;
  original_source_url?: string;
  ad_eligible?: boolean;
};

function editorial(input: EditorialArticle): Article {
  return {
    id: `editorial-${input.slug}`,
    title: input.title,
    seo_title: input.seo_title,
    cover_alt: input.cover_alt,
    excerpt: input.excerpt,
    content: input.content.trim(),
    cover_image: input.cover_image.includes("images.unsplash.com")
      ? `${input.cover_image}?auto=format&fit=crop&w=1400&q=82`
      : input.cover_image,
    source_url: `https://ugavole.com/haber/${input.slug}`,
    original_source_url: input.original_source_url,
    ad_eligible: input.ad_eligible,
    source_name: "ugavole",
    category: input.category,
    published_at: input.published_at,
    updated_at: input.updated_at,
    is_ugc: false,
    author: "Ugavole Editörleri",
  };
}

export const EDITORIAL_ARTICLES: Article[] = [
  editorial({
    "slug": "baf-attikon-film-muzikleri-21-aralik-2026",
    "title": "Baf’ta film müzikleri konseri ücretsiz",
    "seo_title": "Baf’ta ücretsiz film müzikleri konseri | 21 Aralık Attikon",
    "excerpt": "Baf’ta Orchestra Lumiere, 21 Aralık Pazartesi saat 20.00’de Attikon’da sahneye çıkacak. Disney ve Pixar müziklerinin de yer aldığı konser için kayıt formu.",
    "category": "Eğlence",
    "cover_alt": "Kış görüntülerinin yansıtıldığı perdenin önünde bir viyolonsel ve açık nota defteri",
    "original_source_url": "https://pafos.org.cy/events/cinema-in-concert-christmas-edition/",
    "content": "<p>Baf’ta Disney ve Pixar filmlerinin müziklerini canlı dinlemek isteyenler için Attikon’daki aile konseri ücretsiz. Orchestra Lumiere, <strong>21 Aralık Pazartesi saat 20.00’de</strong> sahneye çıkacak.</p>\n<h2>Nasıl yer ayırtılır?</h2>\n<p>Baf Belediyesi’nin <a href=\"https://zfrmz.eu/pWPaaMpsr0gI6HpuUagM\" target=\"_blank\" rel=\"noopener noreferrer\">Cinema in Concert için ön kayıt formunda</a> “Αριθμός Ατόμων” alanı, konsere kaç kişinin geleceğini soruyor. Formda ad, soyad, telefon ve e-posta adresi de isteniyor.</p>\n<p>Attikon Kültür Merkezi, Baf’ta Evagora Pallikaridi Caddesi’nde. Belediyenin takviminde konser için Kıbrıs saatiyle <strong>20.00–22.00</strong> aralığı ayrılmış. Yer durumunu belediyenin verdiği <strong>26 932014</strong> numarasından sorabilirsin.</p>\n<h2>Hangi bestecilerin müzikleri çalınacak?</h2>\n<p>John Williams, Hans Zimmer ve Howard Shore’un film müziklerini bu kez Kyriakos Kosta’nın oda topluluğu için yaptığı düzenlemelerle Orchestra Lumiere seslendirecek. Piyano, flüt, keman, viyolonsel, kontrbas ve vurmalı çalgılara elektronik sesler de katılacak.</p>\n<p>Noel ve aile filmlerinden seçilen parçalara Andreas Christoforou’nun hazırladığı video eşlik edecek. Baf programını <a href=\"/etkinlikler#baf-attikon-cinema-in-concert-21-aralik-2026\">etkinlik takvimindeki Attikon konser kartında</a> da bulabilirsin.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://pafos.org.cy/events/cinema-in-concert-christmas-edition/\" target=\"_blank\" rel=\"noopener noreferrer\">Baf Belediyesi, Cinema in Concert programı, adresi ve ön kayıt bilgileri</a></li><li><a href=\"https://en.sigmalive.com/paphos-presents-festive-concert-featuring-favourite-film-soundtracks/\" target=\"_blank\" rel=\"noopener noreferrer\">SigmaLive, Orchestra Lumiere konseri ve müzisyenler</a></li></ul>",
    "cover_image": "/editorial/2026-12-20/baf-attikon-film-muzikleri-21-aralik-2026.webp",
    "published_at": "2026-12-20T09:10:39+02:00"
  }),
  editorial({
    "slug": "elena-kallinikou-berlin-2027",
    "title": "Kıbrıslı oyuncu Elena Kallinikou Berlin yolunda",
    "seo_title": "Elena Kallinikou, European Shooting Stars 2027 seçkisinde",
    "excerpt": "Kıbrıslı oyuncu Elena Kallinikou, Berlin’de 12–15 Şubat’ta sinemacılarla buluşacak on isimden biri. Seçici kurul, oyuncunun beden diline dikkat çekti.",
    "category": "Magazin",
    "cover_alt": "Projektör ışığında kırmızı kadife sinema koltuğuna yaslanmış bir film makarası",
    "original_source_url": "https://efp-online.com/news/european-shooting-stars-2027-young-talent-on-the-rise",
    "content": "<p>Kıbrıslı oyuncu Elena Kallinikou, <strong>European Shooting Stars 2027</strong> için seçilen on oyuncudan biri oldu. Kallinikou, Berlin Film Festivali sırasında 12–15 Şubat’ta yönetmenlerle, yapımcılarla ve rol dağılımından sorumlu isimlerle buluşacak.</p>\n<h2>Jürinin dikkatini ne çekti?</h2>\n<p>Kallinikou’nun sahne geçmişinde fiziksel tiyatronun ayrı bir yeri var. Oyuncu, enacttheatre topluluğunun kurucularından. European Film Promotion’ın 17 Aralık’ta açıkladığı seçkide beş kişilik jüri, Kallinikou’nun kamera karşısındaki etkisini ve bedenini kullanma biçimini özellikle vurguladı.</p>\n<h2>Kıbrıs sineması için bir ilk</h2>\n<p>Kallinikou’nun başrolünü üstlendiği <em>The Lion at My Back</em>, Karlovy Vary Film Festivali’nde Kristal Küre için yarışan ilk Kıbrıs filmi oldu. Tonia Mishiali’nin yönettiği yapım festivalden Ekümenik Jüri Büyük Ödülü ile döndü.</p>\n<p>Oyuncunun sıradaki filmi Christos Georgiou imzalı <em>Worthy</em>. Şubat ayında ise Kallinikou, 30. yılını kutlayan program kapsamında Berlin’de uluslararası basının karşısına çıkacak.</p>\n<p>Adadan festivallere uzanan başka filmleri <a href=\"/haber/selanik-film-festivali-kibris-2026\">Selanik’teki Kıbrıs bağlantılı yapımlar</a> arasında da bulabilirsin.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://efp-online.com/news/european-shooting-stars-2027-young-talent-on-the-rise\" target=\"_blank\" rel=\"noopener noreferrer\">European Film Promotion, 2027 seçkisi ve jürinin oyunculara ilişkin değerlendirmeleri</a></li><li><a href=\"https://parathyro.politis.com.cy/news/1085453/h-elena-kallinikoy-anamesa-sta-deka-anerkhomena-asteria-toy-efropaikou-kinimatoghrafoy\" target=\"_blank\" rel=\"noopener noreferrer\">Politis, Kallinikou’nun Avrupa seçkisine girişi</a></li><li><a href=\"https://www.yeniduzen.com/kibrisli-oyuncu-elena-kallinikou-2027de-avrupanin-yukselen-yildizlari-arasina-secild-202902h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Yenidüzen, Kıbrıslı oyuncunun Berlin programı</a></li></ul>",
    "cover_image": "/editorial/2026-12-20/elena-kallinikou-berlin-2027.webp",
    "published_at": "2026-12-20T09:10:38+02:00"
  }),
  editorial({
    "slug": "dreamway-hurgada-dans-2026",
    "title": "DreamWay’den iki dansçı Mısır’da ilk üçte",
    "seo_title": "Hurgada’da DreamWay’den iki dansçı aynı finalde ilk üçte",
    "excerpt": "Mısır’daki Latin dansları finalinde Adelina Memruk birinci, Aymina Düzdaban üçüncü oldu. Vals ve cha cha cha’da da iki ikincilik geldi.",
    "category": "Spor",
    "cover_alt": "Turkuaz kumaşın önünde, ışıkları yansıtan ahşap pistte bir çift altın renkli dans ayakkabısı",
    "original_source_url": "https://dancestats.cz/competition/flymark/1001013595",
    "content": "<p>Mısır’ın Hurgada kentinde dört dansçının yarıştığı Latin dansları finalinde ilk üç sıradan ikisini Kuzey Kıbrıs’tan DreamWay Dans Kulübü aldı. <strong>Adelina Memruk birinci, Aymina Düzdaban üçüncü</strong> oldu.</p>\n<h2>Aynı finalde kimler piste çıktı?</h2>\n<p>12 Aralık’ta Aldau Red Sea Dans Festivali’nde çocuklar tek başlarına yarıştı. Yedi hakem samba, cha cha cha ve jive performanslarını değerlendirdi. Üç dansın sonunda tek bir sıralama çıktı.</p>\n<p>İkinci sırayı Birleşik Arap Emirlikleri’nden Dance Me International kulübünün sporcusu aldı. Dördüncü sırada da DreamWay’den Vasilisa Andrushko vardı.</p>\n<h2>Vals ve cha cha cha’da iki ikincilik</h2>\n<p>Düzdaban aynı gün yavaş vals ve cha cha cha’dan oluşan iki danslı yarışmada da piste çıktı. Üç yarışmacının katıldığı bu finali ikinci bitirdi. Daha küçüklerin aynı iki dansta yarıştığı kategoride ise iki finalistten biri olan Ela Akın ikinci oldu.</p>\n<p>MYK Haber’in 19 Aralık’ta aktardığına göre Yana Surmai’nin çalıştırdığı beş dansçı, 10–13 Aralık’taki festival boyunca toplam 22 madalya kazandı.</p>\n<p>Adadaki takımların ve sporcuların diğer sonuçları için <a href=\"/spor\">Ugavole’nin spor sayfasına</a> bakabilirsin.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://dancestats.cz/competition/flymark/1001013595\" target=\"_blank\" rel=\"noopener noreferrer\">DanceStats ve Flymark, samba, cha cha cha ve jive finali</a></li><li><a href=\"https://dancestats.cz/competition/flymark/1001013545\" target=\"_blank\" rel=\"noopener noreferrer\">Çocuklar kategorisinde vals ve cha cha cha sonuçları</a></li><li><a href=\"https://dancestats.cz/competition/flymark/1001013544\" target=\"_blank\" rel=\"noopener noreferrer\">En küçük yaş grubunda vals ve cha cha cha sonuçları</a></li><li><a href=\"https://www.dancenetwork.app/competitions/aldau-red-sea-dance-festival-hurghada-egypt-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">DanceNetwork, Hurgada festivalinin tarihleri ve yeri</a></li><li><a href=\"https://www.mykibris.com/yasam/haber/misirdaki-dans-yarismasinda-kktcye-22-madalya-78668\" target=\"_blank\" rel=\"noopener noreferrer\">MYK Haber, DreamWay ekibinin Mısır sonuçları</a></li></ul>",
    "cover_image": "/editorial/2026-12-20/dreamway-hurgada-dans-2026.webp",
    "published_at": "2026-12-20T09:10:37+02:00"
  }),
  editorial({
    "slug": "tseri-noel-etkinligi-20-aralik-2026",
    "title": "Tseri’de ertelenen Noel şenliği pazar günü",
    "seo_title": "Tseri Noel şenliği 20 Aralık’ta nerede, saat kaçta?",
    "excerpt": "Lakatamia Belediyesi, Tseri’deki Noel şenliğini 20 Aralık’a erteledi. Meydanda çocuklara hediye, herkese sıcak çikolata var. Giriş ücretsiz.",
    "category": "Yaşam",
    "cover_alt": "Işıklı çam ağacının önünde sıcak çikolata dolu beyaz kupa ve kırmızı kurdeleli hediye kutusu",
    "original_source_url": "https://www.lakatamia.org.cy/%ce%b1%ce%bd%ce%b1%ce%b2%ce%bf%ce%bb%ce%ae-%cf%84%ce%b7%cf%82-%cf%87%cf%81%ce%b9%cf%83%cf%84%ce%bf%cf%85%ce%b3%ce%b5%ce%bd%ce%bd%ce%b9%ce%ac%cf%84%ce%b9%ce%ba%ce%b7%cf%82-%ce%b5%ce%ba%ce%b4%ce%ae/",
    "content": "<p>Tseri’de bir hafta ertelenen Noel şenliği, <strong>20 Aralık Pazar günü saat 17.00’de</strong> Agios Andronikos ve Athanasia Meydanı’nda başlayacak. Giriş ücretsiz, meydanda herkese sıcak çikolata ikram edilecek.</p>\n<p>Lakatamia Belediyesi, 13 Aralık’taki yağmur tahmini üzerine buluşmayı bir hafta erteledi. Yer, başlangıç saati ve program aynı kaldı. Haritada meydanı <strong>Πλατεία Αγίων Ανδρονίκου &amp; Αθανασίας</strong> adıyla arayabilirsiniz.</p>\n<h2>Noel Baba saat kaçta gelecek?</h2>\n<p>Belediyenin afişindeki 17.00, şenliğin başlangıç saati. Noel Baba’nın meydana gelişi için ayrı bir saat verilmiyor. Çocukların her birine küçük bir hediye getirecek.</p>\n<p>Okullar, korolar ve dans okulları sahne alacak. Programda DJ performansı da var. Meydanda yiyecek ve içecek tezgâhları kurulacak.</p>\n<h2>Hafta sonu çocuklarla nereye gidilir?</h2>\n<p><a href=\"/etkinlikler#tseri-noel-bulusmasi-20-aralik-2026\">Tseri’deki şenliğin yerini ve saatini</a> takvimde bulabilirsiniz. Mağusa’da gündüz bir etkinlik arayan aileler için <a href=\"/haber/gazimagusa-christmas-bazaar-2026\">Bandabuliya’daki ücretsiz çocuk atölyeleri</a> cumartesi ve pazar öğle saatlerinde başlıyor. Katılım yaşı atölyeye göre değişiyor.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.lakatamia.org.cy/%ce%b1%ce%bd%ce%b1%ce%b2%ce%bf%ce%bb%ce%ae-%cf%84%ce%b7%cf%82-%cf%87%cf%81%ce%b9%cf%83%cf%84%ce%bf%cf%85%ce%b3%ce%b5%ce%bd%ce%bd%ce%b9%ce%ac%cf%84%ce%b9%ce%ba%ce%b7%cf%82-%ce%b5%ce%ba%ce%b4%ce%ae/\" target=\"_blank\" rel=\"noopener noreferrer\">Lakatamia Belediyesi, Tseri için yeni tarih</a></li><li><a href=\"https://www.lakatamia.org.cy/wp-content/uploads/2026/12/%CE%A7%CF%81%CE%B9%CF%83%CF%84%CE%BF%CF%85%CE%B3%CE%B5%CE%BD%CE%BD%CE%B9%CE%AC%CF%84%CE%B9%CE%BA%CE%B7-%CE%95%CE%BA%CE%B4%CE%AE%CE%BB%CF%89%CF%83%CE%B7-%CE%A4%CF%83%CE%AD%CF%81%CE%B9-2026-1-1-819x1024.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Belediyenin etkinlik afişi, meydan ve ikramlar</a></li><li><a href=\"https://kids.cy/en/events/christmas-celebration-in-tseri-district-lakatamia-2026-12-20\" target=\"_blank\" rel=\"noopener noreferrer\">Kids.cy, Tseri’de giriş ve çocuk programı</a></li></ul>",
    "cover_image": "/editorial/2026-12-19/tseri-noel-etkinligi-20-aralik-2026.webp",
    "published_at": "2026-12-19T09:06:22+02:00"
  }),
  editorial({
    "slug": "lefkosa-iplik-pazari-yeni-yil-2026",
    "title": "İplik Pazarı’nda Eril Cambaz saat kaçta?",
    "seo_title": "Lefkoşa İplik Pazarı’nda Eril Cambaz konseri saat kaçta?",
    "excerpt": "Lefkoşa Surlariçi’nde Eril Cambaz 19 Aralık’ta sahne alacak. İplik Pazarı Sokağı’nda iki gün sürecek Yeni Yıl Pazarı’nın açılış ve konser saatleri.",
    "category": "Magazin",
    "cover_alt": "Akşam ışığında dar bir sokakta kurulan yılbaşı tezgâhlarında seramikler ve küçük çanlar",
    "original_source_url": "https://lefkosagenclik.org/etkinlikler/71",
    "content": "<p>Eril Cambaz, Lefkoşa Surlariçi’ndeki İplik Pazarı Sokağı’nda <strong>19 Aralık Cumartesi saat 20.00’de</strong> sahneye çıkacak. Yeni Yıl Pazarı’nda tezgâhlar hem cumartesi hem de 20 Aralık Pazar günü Kıbrıs saatiyle <strong>10.00’da</strong> açılıyor.</p>\n<h2>Konser için hangi gün gitmeli?</h2>\n<p>İki gün arasında seçim yapacaksanız Eril Cambaz konseri yalnızca cumartesi akşamının programında. Pazar sabahı aynı sokakta yine el işi ürünler ve hediyelikler bulabilirsiniz.</p>\n<p>Lefkoşa Gençlik Derneği, pazarı Lefkoşa Türk Belediyesi’nin katkısıyla kuruyor. Sokakta yiyecek ve giyim tezgâhları da olacak. Derneğin iki günlük programında canlı müzik, dans gösterileri ve yeni yıl çekilişi var. Çekilişin saati henüz açıklanmadı.</p>\n<h2>Lefkoşa’daki iki pazar nerede kuruluyor?</h2>\n<p>Konserin adresi <a href=\"/etkinlikler#lefkosagenclik-yeni-yil-pazari-19-20-aralik-2026\">Surlariçi’ndeki İplik Pazarı Sokağı</a>. Aynı hafta sonu Lefkoşa’nın güneyinde el işi tasarımlara bakmak isteyenler için <a href=\"/haber/lefkosa-handmade-noel-pazari-2026\">Eleftheria Meydanı’ndaki Handmade in Cyprus pazarı</a> iki gün de 11.00’de açılıyor.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://lefkosagenclik.org/etkinlikler/71\" target=\"_blank\" rel=\"noopener noreferrer\">Lefkoşa Gençlik Derneği, 19 Aralık açılışı ve adres</a></li><li><a href=\"https://genclikfederasyonu.org/tr/etkinlikler/113\" target=\"_blank\" rel=\"noopener noreferrer\">Gençlik Federasyonu, 20 Aralık programı</a></li><li><a href=\"https://sondakikakibris.com/haber/lefkosa-genclik-dernegi-lefkosada-yeni-yil-pazari-kuracak\" target=\"_blank\" rel=\"noopener noreferrer\">Son Dakika Kıbrıs, dernek yürütme kurulunun konser ve çekiliş duyurusu</a></li></ul>",
    "cover_image": "/editorial/2026-12-19/lefkosa-iplik-pazari-yeni-yil-2026.webp",
    "published_at": "2026-12-19T09:06:21+02:00"
  }),
  editorial({
    "slug": "ercan-unal-ustel-tasyapi-t-t-haciz-uyarisi",
    "title": "Ercan’da Ünal Üstel ve Taşyapı tartışması: T&T’ye haciz uyarısı",
    "seo_title": "Ünal Üstel ve Taşyapı | Ercan’da T&T’ye haciz uyarısı",
    "excerpt": "Ünal Üstel, Ercan işletmecisi T&T’ye borçlar ödenmezse haciz işlemi başlatılacağını bildirdiklerini açıkladı. Emrullah Turanlı ne yanıt verdi?",
    "category": "Gündem",
    "cover_alt": "Hayalî bir havalimanı terminali ve önünde muhasebe evrakını simgeleyen kâğıtlar, temsili çizim",
    "original_source_url": "https://www.mykibris.com/kktc/haber/turanlinin-hakareti-sonrasi-ustel-ttye-iliskin-etegindeki-taslari-doktu-78594",
    "content": "<p>Ercan Havalimanı’nın işletmecisi T&amp;T’ye, borçlarını ödememesi halinde haciz işlemlerine başlanacağına ilişkin yazı gönderildiğini Ünal Üstel 17 Aralık’ta açıkladı. Taşyapı Yönetim Kurulu Başkanı ve T&amp;T ortağı Emrullah Turanlı ise vergi borcu bulunduğunu reddetti. Üstel’in açıklamasının ardından Turanlı, konuyu yargıya taşımaya hazır olduğunu söyledi.</p>\n<p>Havalimanının kurumsal tarihçesinde T&amp;T’nin işletmeyi Ocak 2013’te devraldığı, yeni terminalin ise 20 Temmuz 2023’te açıldığı belirtiliyor. Üstel’in açıklaması, işletmeci T&amp;T ile Taşyapı adına yürütülen ayrı tahsilat işlemlerini kapsıyor.</p>\n<h2>Üstel, T&amp;T ve Taşyapı için hangi tarihleri verdi?</h2>\n<p>Üstel’in yazılı açıklamasına göre <strong>23 Ekim 2025’te</strong> T&amp;T ve Taşyapı için ayrı ayrı borç tahakkuk ettirildi ve tutarlar tahsil edilmek üzere Vergi Dairesine gönderildi. Üstel, incelemelerde eski Ercan kargo ambarından teslim edilen ve yeni terminalde kullanılan ithal mallara ilişkin bazı evrakın işleme alınmadığının görüldüğünü söyledi.</p>\n<p>Üstel ayrıca, T&amp;T’nin devlete ödemesi gereken ciro payında denetimle belirlendiğini söylediği eksik tutarların <strong>19 Aralık 2025’te</strong> kamu alacağına dönüştürüldüğünü açıkladı. Verdiği takvime göre T&amp;T’ye <strong>22 Aralık 2025’te</strong> ödeme emri tebliğ edildi. Şirket <strong>26 Aralık’ta</strong> itiraz etti. Ödeme yapılmazsa haciz sürecinin başlayacağına ilişkin bilgilendirme yazısının tarihi ise <strong>23 Kasım 2026</strong>.</p>\n<p>Üstel, denetimlerin otopark, reklam ve ticari alan gelirlerini de kapsadığını söyledi. Bazı ticari alanların alt yükleniciler üzerinden kiralanmasının devletin ciro payını etkileyip etkilemediğinin incelendiğini belirtti.</p>\n<h2>Turanlı ve taksiciler kira konusunda ne söylüyor?</h2>\n<p>Turanlı, 13 Aralık’ta yayımlanan söyleşide Üstel ve Maliye Bakanı Özdemir Berova’nın, Ercan’daki taksicilerden kira tahsil edilmesini engellediğini ileri sürdü. Bu gelirden devlete de pay düşeceğini savundu. Berova, vergi ve geçmiş dönem borçları için bildirimlerin yapıldığını, taksi duraklarıyla ilgili sorunların ise Ulaştırma Bakanlığının alanına girdiğini söyledi.</p>\n<p>Havaalanı Taksiciler Birliği Başkanı Seydi Vakkas Polat, sürücülerin ruhsat harcı ödediğini belirtti. İşletmecinin durak için ayrıca kira istemesinin mevzuatta dayanağı bulunmadığını savundu. Turanlı, 17 Aralık’taki yanıtında ise şirketin yolcu garantisi olmadan yatırım yaptığını söyledi ve Üstel’i canlı yayına çağırdı.</p>\n<h2>Haciz uygulandı mı?</h2>\n<p>Üstel’in açıklamasında aktarılan işlem, ödeme yapılmaması halinde hacze başlanacağını bildiren yazı. Açıklamada iki şirketten istenen toplam tutar verilmedi. 18 Aralık itibarıyla haczin uygulandığını veya Turanlı’nın son açıklamasını izleyen yeni bir dava başvurusu yapıldığını gösteren kamuya açık belgeye ulaşılamadı.</p>\n<p>Ercan’a gidecek yolcular, <a href=\"/haber/ercan-havalimani-otobus-saatleri-kibhas\">KIBHAS güzergâh ve otobüs saatleri rehberine</a> bakabilir.</p>\n<p><em>Kapak yapay zekâyla üretilmiş temsili bir çizimdir.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.mykibris.com/kktc/haber/turanlinin-hakareti-sonrasi-ustel-ttye-iliskin-etegindeki-taslari-doktu-78594\" target=\"_blank\" rel=\"noopener noreferrer\">MyKıbrıs, Ünal Üstel’in 17 Aralık tarihli yazılı açıklaması</a></li>\n<li><a href=\"https://www.yeniduzen.com/turanlidan-ustel-ve-berovaya-suclama-ustelden-haciz-yaniti-202867h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Yenidüzen, tarafların karşılıklı açıklamaları</a></li>\n<li><a href=\"https://www.youtube.com/watch?v=qCFNCYr-ZHo\" target=\"_blank\" rel=\"noopener noreferrer\">Murat Muratoğlu ve Selçuk Geçer’in Emrullah Turanlı ile söyleşisi</a></li>\n<li><a href=\"https://www.mhahaber.com/ercanda-haciz-tartismasi-buyuyor-turanlidan-sert-yanit\" target=\"_blank\" rel=\"noopener noreferrer\">MHA, Emrullah Turanlı’nın 17 Aralık tarihli yanıtı</a></li>\n<li><a href=\"https://www.mykibris.com/kktc/haber/cakal-ifadelerine-berovanin-yorumu-ercandaki-denetimler-birilerinin-canini-sikmis-olabilir-78577\" target=\"_blank\" rel=\"noopener noreferrer\">MyKıbrıs, Özdemir Berova’nın açıklaması</a></li>\n<li><a href=\"https://www.mykibris.com/kktc/haber/taksicilerden-turanliya-yanit-ikinci-kira-mevzuatimizda-yok-78528\" target=\"_blank\" rel=\"noopener noreferrer\">MyKıbrıs, Taksiciler Birliğinin açıklaması</a></li>\n<li><a href=\"https://bugunkibris.com/ustel-giderayak-ercan-dosyasini-acti-gercek-ciro-gizlenmis-olabilir/\" target=\"_blank\" rel=\"noopener noreferrer\">Bugün Kıbrıs, açıklamada yanıtı verilmeyen sorular</a></li>\n<li><a href=\"https://www.ercanhavalimani.aero/tr/kurumsal/kurumsal-hakkimizda\" target=\"_blank\" rel=\"noopener noreferrer\">Ercan Havalimanı, işletmenin kurumsal tarihçesi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-18/ercan-unal-ustel-tasyapi-t-t-haciz-uyarisi.webp",
    "published_at": "2026-12-18T13:54:36+02:00"
  }),
  editorial({
    "slug": "kib-tek-elektrik-ariza-telefonlari",
    "title": "Elektrik kesilince KIB-TEK’te hangi numara aranır?",
    "seo_title": "KIB-TEK elektrik arıza telefonları | Beş bölgenin numarası",
    "excerpt": "Lefkoşa, Girne, Mağusa, İskele ve Güzelyurt için KIB-TEK arıza telefonları ve 18 Aralık’ta Lapta’daki planlı kesintinin kapsadığı iki yer.",
    "category": "Yaşam",
    "cover_alt": "Gün batımında kiremit çatılı evlerin önünde bir elektrik direği ve direğe bağlı trafo",
    "original_source_url": "https://www.kibtek.com/guzelyurt-bolgesi/",
    "content": "<p>Lefkoşa, Girne, Mağusa ve İskele’de elektrik kesilince KIB-TEK’e arıza bildirmek için <strong><a href=\"tel:188\">188</a></strong> veya <strong><a href=\"tel:+903926000960\">0392 600 09 60</a></strong> aranabilir. Güzelyurt için kurumun verdiği numara ise <strong><a href=\"tel:+905488888884\">0548 888 88 84</a></strong>.</p>\n<h2>Bölge müdürlüğünün rehberinde arıza hattı nerede?</h2>\n<p>Güzelyurt bölge müdürlüğünün telefon rehberinde tesis, sayaç kontrolü ve arıza için ayrı satırlar var. Cep telefonuna kaydederken “Elektrik Arıza” satırına bak. KIB-TEK’in diğer dört bölge sayfasında aynı yerde kısa hat ve sabit telefon birlikte yazıyor.</p>\n<h2>18 Aralık’ta Lapta için hangi bölgeler duyuruldu?</h2>\n<p>18 Aralık 2026 Cuma günü için yapılan duyuruda iki yerin adı geçiyor. Bunlar <strong>Lapta Sağlık Ocağı çevresi ve Lapta Yavuzlar Lisesi</strong>. KIB-TEK, orta gerilim şebekesindeki çalışma için Kıbrıs saatiyle 10.00–13.00 aralığını bildirdi.</p>\n<p>Duyuru Lapta’nın tamamını kapsamıyordu. Başka bir sokaktaki kesintiyi Girne’nin arıza hatlarına sorarken mahalle ve sokak adını da belirt.</p>\n<h2>Fatura ödemesi için hangi adres kullanılıyor?</h2>\n<p>Kurum, internetten fatura ödemesi için <a href=\"https://online.kibtek.com/\">online.kibtek.com</a> adresine yönlendiriyor. Elektriğin kesilmesi ve yeniden bağlanmasıyla ilgili işlemler için bölge rehberlerinde “Kesme Ulama” başlığını ara.</p>\n<p>Lapta’da mesai dışında eczane arıyorsan <a href=\"/guncel/eczaneler\">Girne bölgesindeki nöbetçi eczanelerin adres ve saatlerine</a> bakabilirsin.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.kibtek.com/lefkosa-bolgesi/\" target=\"_blank\" rel=\"noopener noreferrer\">KIB-TEK Lefkoşa Bölgesi, birim telefonları</a></li><li><a href=\"https://www.kibtek.com/girne-bolgesi/\" target=\"_blank\" rel=\"noopener noreferrer\">KIB-TEK Girne Bölgesi, birim telefonları</a></li><li><a href=\"https://www.kibtek.com/magusa-bolgesi/\" target=\"_blank\" rel=\"noopener noreferrer\">KIB-TEK Mağusa Bölgesi, birim telefonları</a></li><li><a href=\"https://www.kibtek.com/iskele-bolgesi/\" target=\"_blank\" rel=\"noopener noreferrer\">KIB-TEK İskele Bölgesi, birim telefonları</a></li><li><a href=\"https://www.kibtek.com/guzelyurt-bolgesi/\" target=\"_blank\" rel=\"noopener noreferrer\">KIB-TEK Güzelyurt Bölgesi, birim telefonları</a></li><li><a href=\"https://tak.gov.ct.tr/public/haber-detay/lapta-saglik-ocagi-civari-ve-lapta-yavuzlar-lisesinde-cuma-gunu-elektrik-kesintisi-olacak-1\" target=\"_blank\" rel=\"noopener noreferrer\">Türk Ajansı Kıbrıs, 16 Aralık tarihli Lapta duyurusu</a></li><li><a href=\"https://www.mykibris.com/kktc/haber/laptada-3-saatlik-kesinti-78608\" target=\"_blank\" rel=\"noopener noreferrer\">MyKıbrıs, 18 Aralık tarihli kesinti haberi</a></li><li><a href=\"https://www.kibtek.com/odeme-noktalari/\" target=\"_blank\" rel=\"noopener noreferrer\">KIB-TEK ödeme noktaları</a></li></ul>",
    "cover_image": "/editorial/2026-12-18/kib-tek-elektrik-ariza-telefonlari.webp",
    "published_at": "2026-12-18T09:17:12+02:00",
    "updated_at": "2026-12-20T09:10:39+02:00"
  }),
  editorial({
    "slug": "gazimagusa-christmas-bazaar-2026",
    "title": "Mağusa’da ücretsiz çocuk atölyeleri saat kaçta?",
    "seo_title": "Mağusa Christmas Bazaar 2026 | Çocuk atölyeleri ve kayıt",
    "excerpt": "19–20 Aralık’ta Mağusa Bandabuliya’daki dokuz ücretsiz çocuk atölyesinin yaş grupları, saatleri, kontenjanları ve kayıt telefonları.",
    "category": "Eğlence",
    "cover_alt": "Ahşap masada kırmızı kurdeleli yeşil keçe çam ağacı, boyalı yıldızlar ve ip",
    "original_source_url": "https://www.gazimagusabelediyesi.org/%f0%9f%8e%84%e2%9c%a8-christmas-bazaarda-yeni-yil-heyecanini-birlikte-yasiyoruz/",
    "content": "<p>Mağusa Bandabuliya’da ücretsiz çocuk atölyeleri 19 Aralık Cumartesi ve 20 Aralık Pazar günü <strong>12.00’de</strong> başlıyor. Cumartesi son atölye 15.45’te bitiyor, pazar günkü kurabiye atölyesi içinse afişte bitiş saati 16.30.</p>\n<p>Çocuğunuz dört yaşındaysa iki seçenek de cumartesi günü. Saat 13.30’da kapıya çelenk, 15.00’te makarnadan yılbaşı ağacı yapabilir. Pazar günü en küçük katılımcılar beş yaşında.</p>\n<h2>19 Aralık Cumartesi hangi yaşa hangi atölye var?</h2>\n<ul><li><strong>12.00–12.45</strong> Seramik boyama, 7–12 yaş, 20 kişilik.</li>\n<li><strong>13.30–14.00</strong> Kapı çelengi tasarımı, 4–6 yaş, 15 kişilik.</li>\n<li><strong>14.15–14.45</strong> Zil süsü yapımı, 5–9 yaş, 15 kişilik.</li>\n<li><strong>15.00–15.45</strong> Makarnadan yılbaşı ağacı, 4–9 yaş, 20 kişilik.</li></ul>\n<h2>20 Aralık Pazar kurabiye atölyesi kaç kişilik?</h2>\n<p>Gökçe Mohaç Çevik’le kurabiye yapacak grup 10 çocukla sınırlı. Günün daha erken saatlerinde kapı süsü yapan çocuklar da kurabiye adam şekliyle çalışacak.</p>\n<ul><li><strong>12.00–12.45</strong> Çanta boyama, 7–9 yaş, 20 kişilik.</li>\n<li><strong>13.30–14.15</strong> Tuval boyama, 7–12 yaş, 15 kişilik.</li>\n<li><strong>14.20–14.50</strong> Kurabiye adam şeklinde kapı süsü, 8–12 yaş, 15 kişilik.</li>\n<li><strong>15.00–15.45</strong> Elf tasarımı, 5–12 yaş, 15 kişilik.</li>\n<li><strong>15.50–16.30</strong> Kurabiye yapımı, 5–10 yaş, 10 kişilik.</li></ul>\n<h2>Bandabuliya’daki atölyelere nasıl kayıt olunur?</h2>\n<p>Gazimağusa Belediyesi ve Sakarya MAGEM kayıt ve bilgi için <strong>08.00–15.30</strong> arasında <strong>0392 365 27 60</strong> veya <strong>0548 816 60 46</strong> numaralarını aramanızı istiyor. Belediyenin genel duyurusunda atölyeler ve ücretsiz yüz boyama için 12.00–16.00 aralığı yazıyor. Pazar günü son seansa katılacaksanız afişteki 16.30 çıkışını kayıt sırasında teyit edin.</p>\n<h2>Noel Baba çocuklarla nerede buluşacak?</h2>\n<p>Her iki gün saat 13.00’te buluşma yeri <strong>Namık Kemal Meydanı</strong>. Öğlen başlayan ilk atölyeyle bu buluşma arasında 15 dakika var. Pazar akşamı saat 18.00’de meydanda Grup Deniz Feneri sahne alacak.</p>\n<p><a href=\"/etkinlikler#gazimagusa-christmas-bazaar-19-aralik-2026\">Mağusa Christmas Bazaar’ın sahne ve atölye programını</a> takvimde ayrı ayrı görebilirsiniz. Hafta sonu için bir başka seçenek de <a href=\"/haber/girne-cocuk-sanat-atolyeleri-2026\">Girne’deki yaratıcı sanat ve seramik kursları</a>.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.gazimagusabelediyesi.org/%f0%9f%8e%84%e2%9c%a8-christmas-bazaarda-yeni-yil-heyecanini-birlikte-yasiyoruz/\" target=\"_blank\" rel=\"noopener noreferrer\">Gazimağusa Belediyesi ve Sakarya MAGEM, gün gün atölye afişleri ve kayıt</a></li><li><a href=\"https://www.gazimagusabelediyesi.org/%f0%9f%8e%84%e2%9c%a8-yeni-yilin-buyusu-christmas-bazaarda-%e2%9c%a8%f0%9f%8e%84/\" target=\"_blank\" rel=\"noopener noreferrer\">Gazimağusa Belediyesi, meydan programı ve yüz boyama saatleri</a></li></ul>",
    "cover_image": "/editorial/2026-12-18/gazimagusa-christmas-bazaar-2026.webp",
    "published_at": "2026-12-18T09:17:13+02:00"
  }),
  editorial({
    "slug": "kuzey-kibris-yilbasi-programlari-2027",
    "title": "Kuzey Kıbrıs’ta yılbaşı gecesi kim nerede?",
    "seo_title": "Kuzey Kıbrıs yılbaşı programları | 31 Aralık 2026",
    "excerpt": "Bafra’da Berkay, Mağusa’da Berkay Deniz, Girne’de yemekli geceler ve Lefkoşa’da üç parti. Sekiz mekânın saatleri ve giriş koşulları.",
    "category": "Magazin",
    "cover_alt": "Bordo sahne perdesinin önünde bir mikrofon, arka planda ışıkların altında davul seti",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/berkay-31-aralik",
    "content": "<p>31 Aralık 2026 Perşembe gecesi <strong>Berkay</strong> Bafra’da Nuh’un Gemisi’nde, <strong>Berkay Deniz</strong> ise Mağusa’da Shamrock Live’da sahne alacak. Girne’de Golden Cage’in programında Oğuzhan, Korineum’da Ezgi Akgürgen ve Eril Cambaz Band var.</p>\n<h2>Bafra’da Berkay konserine konaklama dahil mi?</h2>\n<p>Nuh’un Gemisi için satışa çıkan tek ve çift kişilik paketler <strong>iki gece konaklama</strong> içeriyor. Otele giriş 30 Aralık Çarşamba, çıkış 1 Ocak Cuma. Konser bileti de paket fiyatına dahil.</p>\n<p>Gişe Kıbrıs’ta konseri Mağusa başlığı altında göreceksiniz. Otelin adresi Bafra Turizm Bölgesi’nde. Etkinlik sayfasındaki saat 22.00, yaş sınırı 18.</p>\n<h2>Mağusa’da iki mekânın giriş koşulları neler?</h2>\n<p><strong>Shamrock Live</strong> programı saat 21.00’de başlıyor. Berkay Deniz’le birlikte Hüseyin Cınkılıç ve Göktuğ Akbaş da kadroda. Mekân, erkek konuklardan eşli gelmelerini istiyor.</p>\n<p>Eski Lions Garden’daki <strong>Leo Club</strong> partisi saat 22.00’de. Burada eşli giriş şartı yok. Her iki mekânda da yaş sınırı 18.</p>\n<h2>Girne’de yemekli programlar kaçta başlıyor?</h2>\n<p>Korineum’da ilk durak lobideki şöminenin başı. Saat 20.00’de sıcak şarap ve kestane ikramı var. Yarım saat sonra Carob Island Restoran’da altı servislik gala yemeği başlıyor.</p>\n<p>Ezgi Akgürgen ve Eril Cambaz Band’ın repertuvarında 70’lerin ve 80’lerin pop şarkıları var. Gece yarısını geçince, 1 Ocak saat 00.30’da müziği DJ Serdar Eren devralacak.</p>\n<p><strong>Golden Cage</strong> kapılarını 20.30’da açacak. Oğuzhan’a orkestra eşlik edecek. Yemekli gecede dans ve perküsyon gösterileri de var.</p>\n<h2>Lefkoşa’da hangi partide yaş sınırı 20?</h2>\n<p><strong>KAPI Lefkoşa</strong>’da Technoport ve Plan B iki sahne kuruyor. Saat 21.00’de başlayacak geceye katılmak için 20 yaşını doldurmak gerekiyor. Erkek konuklar için eşli giriş şartı var.</p>\n<p>Aynı saatte <strong>Mısırlızade Sahnesi</strong>’nde FAMUSIC’in DJ programı var. Michael Klotz, ASLØ, AVDJI ve Umut Ozsoy listede. Havoc ile Polgasm aynı seti paylaşacak. Yaş sınırı 18.</p>\n<p><strong>Berlin Lefkoşa</strong>’daki parti saat 22.00’de başlıyor. Girişte biletle birlikte kimlik isteniyor. Yaş sınırı 18 ve erkek konukların eşli gelmesi gerekiyor.</p>\n<p>Saatler Kıbrıs yerel saatiyle verildi. Bilette yazan başlangıç saatiyle sanatçının sahneye çıkışı farklı olabilir. <a href=\"/etkinlikler#girne-korineum-yilbasi-31-aralik-2026\">31 Aralık etkinlik takviminden</a> mekânları saat sırasıyla karşılaştırabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.gisekibris.com/etkinlikler/berkay-31-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Berkay konseri ve konaklama paketi</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/yilbasi-x-shamrock-live-31-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Shamrock Live yılbaşı kadrosu</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/leo-club-yeni-yil-partisi-31-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Leo Club giriş koşulları</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/oguzhan-la-sasaali-geceler-31-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Golden Cage yemekli programı</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/new-year-s-eve-party-at-korineum\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Korineum yılbaşı akışı</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/technoport-nye\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, KAPI’da Technoport ve Plan B</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/famusic-presents-new-year-s-eve-misirlizade-cinema-hall-31-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Mısırlızade’de FAMUSIC</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/berlin-hall-x-yilbasi-31-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Berlin Hall yılbaşı partisi</a></li><li><a href=\"https://www.noahsark.com.tr/tr/\" target=\"_blank\" rel=\"noopener noreferrer\">Nuh’un Gemisi, Bafra’daki otelin adresi</a></li></ul>",
    "cover_image": "/editorial/2026-12-18/kuzey-kibris-yilbasi-programlari-2027.webp",
    "published_at": "2026-12-18T09:17:14+02:00"
  }),
  editorial({
    "slug": "lefkosa-ara-bolge-astronomi-festivali-2026",
    "title": "Ara bölgede Türkçe planetaryum seansları saat kaçta?",
    "seo_title": "Lefkoşa’da Türkçe planetaryum seansları | 19 Aralık",
    "excerpt": "Lefkoşa’daki Under One Sky festivalinde Türkçe planetaryum gösterileri, gökyüzü söyleşisi, ücretsiz kayıt ve Ledra Palace giriş noktası.",
    "category": "Yaşam",
    "cover_alt": "Akşam karanlığında taş duvarlı bir avluda gökyüzüne çevrilmiş beyaz teleskop ve uzakta Ay",
    "original_source_url": "https://underonesky.space/",
    "content": "<p>Lefkoşa’da ara bölgede bulunan Ledra Palace’ta 19 Aralık Cumartesi akşamı Türkçe planetaryum gösterileri <strong>18.25’te ve 19.45’te</strong> başlayacak. Under One Sky astronomi festivalinde iki gösteri de 20 dakika sürecek ve arada Türkçe bir gökyüzü söyleşisi olacak.</p>\n<h2>İlk seansa yetişemezseniz nasıl bir rota izleyebilirsiniz?</h2>\n<p>Saat 19.00’da haritada 4 numarayla gösterilen Kültür Odası’nda Türkçe söyleşiye katılabilirsiniz. Söyleşi 19.30’da bitecek. Ledra Palace’taki 6 numaralı salona geçmek için ikinci gösteriye kadar 15 dakikanız var.</p>\n<p>Önce şişme kubbenin altında gökyüzünü izlemek isteyenler için de aynı süre kalıyor. İlk Türkçe seans 18.45’te sona eriyor. Gecenin toplam altı planetaryum gösterisinden diğer dördü İngilizce ve Yunanca.</p>\n<h2>İki mekân, tek giriş noktası</h2>\n<p>Katılım ücretsiz. Birlikte gitseniz de her ziyaretçi için ayrı bir <a href=\"https://form.typeform.com/to/sntG7Xka\" target=\"_blank\" rel=\"noopener noreferrer\">festival kayıt formu</a> doldurmanız gerekiyor. Alana vardığınızda ilk durak Markou Drakou üzerindeki Ledra Palace Oteli’nin kapısında bulunan danışma masası. <a href=\"https://underonesky.space/downloads/Under-One-Sky-Map.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Festival haritasındaki</a> sarı rota buradan Goethe Enstitüsüne uzanıyor.</p>\n<p>17.00–17.45 arasındaki açılış Goethe Enstitüsünde. Gecenin konusu, şehir ışıklarının Kıbrıs’ta yıldızları görmeyi nasıl zorlaştırdığı. Hava açıksa avluda teleskoplarla gözlem de yapılacak. Bulutlu havada kapalı salonlardaki program devam edecek.</p>\n<p>Festival 21.00’de bitecek. Cumartesi için <a href=\"/guncel/hava-durumu\">Lefkoşa tahminine</a> ve <a href=\"/etkinlikler#lefkosa-ara-bolge-astronomi-festivali-19-aralik-2026\">hafta sonunun diğer etkinliklerine</a> de bakabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://underonesky.space/\" target=\"_blank\" rel=\"noopener noreferrer\">Under One Sky, saatler ve ziyaretçi bilgileri</a></li><li><a href=\"https://underonesky.space/downloads/Under-One-Sky-Agenda.pdf?v=20261216\" target=\"_blank\" rel=\"noopener noreferrer\">Organizatörün üç dildeki seans çizelgesi</a></li><li><a href=\"https://www.mykibris.com/yasam/haber/lefkosadaki-ara-bolgede-yildizlar-altinda-astronomi-festivali-78571\" target=\"_blank\" rel=\"noopener noreferrer\">MyKıbrıs, iki toplumlu festivalin hazırlığı</a></li></ul>",
    "cover_image": "/editorial/2026-12-17/lefkosa-ara-bolge-astronomi-festivali-2026.webp",
    "published_at": "2026-12-17T09:14:31+02:00"
  }),
  editorial({
    "slug": "girne-cocuk-sanat-atolyeleri-2026",
    "title": "Girne’de çocuklar için sanat kursları ne kadar?",
    "seo_title": "Girne’de çocuk sanat atölyeleri | Ücretler ve yaş grupları",
    "excerpt": "Girne Belediyesi Oda Tiyatrosu’nda yaratıcı sanat ve seramik torna kurslarının günleri, ücretleri, yaş sınırları ve kayıt telefonu.",
    "category": "Yaşam",
    "cover_alt": "Turkuaz pencerenin önünde seramik tornasında biçimlendirilmiş bir kâse, sünger ve ahşap aletler",
    "original_source_url": "https://www.girnebelediyesi.com/cocuklara-yonelik-sanat-atolyeleri-devam-ediyor/",
    "content": "<p>Girne Belediyesi Oda Tiyatrosu’nda çocuklar için yaratıcı sanat kursunun ücreti <strong>4.000 TL</strong>. Pazar günkü seramik torna kursu için de belediye aynı ücreti açıkladı.</p>\n<p>15 Aralık tarihli duyuruda bu tutar her bir kurs için ayrı ayrı veriliyor. Ücretin kaç dersi kapsadığı ve malzemelerin fiyata dahil olup olmadığı belirtilmedi.</p>\n<h2>Hangi yaşta hangi atölyeye gidilebilir?</h2>\n<p><strong>Perşembe günleri 16.30–18.00</strong> arasında 5–12 yaş grubunun yaratıcı sanat atölyesi var. Çalışma bir buçuk saat sürüyor.</p>\n<p><strong>Pazar günleri 14.00–15.30</strong> arası ise 9–13 yaş grubuna ayrıldı. Çocuklar bu derste seramik tornasında çalışıyor. İki atölyeyi de sanat eğitmeni Nevin Halis yürütüyor.</p>\n<p>9–12 yaş grubundaki çocuklar iki atölyeye de katılabiliyor. Çocuğunuz 13 yaşındaysa bu iki seçenekten yalnızca pazar günkü seramik atölyesi yaşına uygun.</p>\n<h2>Küçük çocuklar için kayıt nereden yapılıyor?</h2>\n<p>Oda Tiyatrosu’nun üçüncü katında erken çocukluk dönemi için sanat ve oyun atölyelerine de yeni kayıt alınıyor. Hafta içi ve hafta sonu grupları açılacak. Bu grupların ücreti ve saatleri ayrıca açıklanmadı.</p>\n<p>Girne Belediyesi üç atölye için de <strong>0533 879 42 42</strong> numarasını verdi. Yer durumunu ve kursa hangi dersten itibaren katılabileceğinizi bu numaradan öğrenebilirsiniz. <a href=\"/etkinlikler#girne-seramik-torna-atolyesi-20-aralik-2026\">Kıbrıs etkinlik takviminde</a> çocuklarla gidilebilecek başka atölyeler de var.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.girnebelediyesi.com/cocuklara-yonelik-sanat-atolyeleri-devam-ediyor/\" target=\"_blank\" rel=\"noopener noreferrer\">Girne Belediyesi, üç atölyenin kayıt ve ders bilgileri</a></li><li><a href=\"https://giynikgazetesi.com/cocuklara-yonelik-sanat-atolyeleri-devam-ediyor/\" target=\"_blank\" rel=\"noopener noreferrer\">Giynik Gazetesi, 15 Aralık tarihli atölye duyurusu</a></li></ul>",
    "cover_image": "/editorial/2026-12-17/girne-cocuk-sanat-atolyeleri-2026.webp",
    "published_at": "2026-12-17T09:14:32+02:00"
  }),
  editorial({
    "slug": "hitit-kibris-kupasi-ceyrek-final-2026",
    "title": "Kıbrıs Kupası’nda çeyrek finale kimler kaldı?",
    "seo_title": "Hitit Kıbrıs Kupası’nda çeyrek finale kalan 8 takım",
    "excerpt": "Doğan Türk Birliği penaltılarla, MTG ikinci yarıdaki üç golle turu geçti. Hitit Kıbrıs Kupası’nda son sekiz takım ve çeyrek final fikstürünün durumu.",
    "category": "Spor",
    "cover_alt": "Kale direğinin hemen yanında beyaz fileye takılan lacivert desenli futbol topu",
    "original_source_url": "https://ktff.org/kupalar/kibris-kupasi-10/fikstur?tur=5189",
    "content": "<p>Girne’de Doğan Türk Birliği, Alsancak’ta Mağusa Türk Gücü 16 Aralık Çarşamba günü erteleme maçlarını kazanarak Hitit Kıbrıs Kupası’nda çeyrek finale çıkan son iki takım oldu. Daha önce tur atlayan <strong>Esentepe, Küçük Kaymaklı, Mesarya, Aslanköy, Karşıyaka ve China Bazaar Gençlik Gücü</strong> ile birlikte son sekiz takım böylece belli oldu.</p>\n<h2>Girne’de 1–1 biten maçta Doğan nasıl tur atladı?</h2>\n<p>Girne 20 Temmuz Mete Adanır Stadı’nda Cihangir 71. dakikada Meye ile öne geçti. Doğan’ın cevabı üç dakika sonra oyuna ikinci yarıda giren Arda Eren Metin’den geldi.</p>\n<p>Uzatmalarda da skor değişmedi. Federasyonun fikstüründe görünen <strong>1–1</strong>, 120 dakikanın sonucu. Seri penaltı atışlarında ise Doğan Türk Birliği, Cihangir’e <strong>4–2</strong> üstünlük sağladı.</p>\n<h2>MTG aynı rakiple dört gün sonra yeniden oynayacak</h2>\n<p>Alsancak Mustafa Hidayet Çağlar Stadı’nda ilk yarı golsüz geçti. MTG, 51. dakikada penaltıdan öne geçtikten sonra 76 ve 90. dakikalarda iki gol daha buldu. Mağusa ekibi, Alsancak Yeşilova deplasmanından 3–0’lık galibiyetle döndü.</p>\n<p>İki ekip 20 Aralık Pazar günü bu kez ligde karşılaşacak. Ev sahibi MTG olacak. Gazimağusa Dr. Fazıl Küçük Stadı’ndaki maç Kıbrıs saatiyle 14.00’te, Türkiye saatiyle 15.00’te başlayacak. Mağusa ekibinin galibiyeti halinde <a href=\"/haber/aksa-super-lig-15-hafta-mac-programi-2026\">ilk devrenin lideri de değişecek</a>.</p>\n<h2>Çeyrek final eşleşmeleri belli mi?</h2>\n<p>17 Aralık sabahı <a href=\"https://ktff.org/kupalar/kibris-kupasi-10/fikstur?tur=5190\" target=\"_blank\" rel=\"noopener noreferrer\">KTFF’nin çeyrek final ilk maçları sayfasında</a> henüz bir karşılaşma listelenmiyordu. Yeni maç tarihlerini ve sonuçları <a href=\"/spor\">Kıbrıs spor haberlerinden</a> takip edebilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://ktff.org/kupalar/kibris-kupasi-10/fikstur?tur=5189\" target=\"_blank\" rel=\"noopener noreferrer\">KTFF, Hitit Kıbrıs Kupası ikinci tur sonuçları</a></li><li><a href=\"https://www.sporyeni.com/kupada-alinan-sonuclar-32782h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Spor Yeni, çeyrek finale çıkan sekiz takım</a></li><li><a href=\"https://www.halkinsesikibris.com/dogan-penaltilarda-cihangiri-devirdi\" target=\"_blank\" rel=\"noopener noreferrer\">Halkın Sesi, Doğan Türk Birliği ile Cihangir’in penaltı serisi</a></li><li><a href=\"https://www.halkinsesikibris.com/kargalar-ikinci-yarida-turladi\" target=\"_blank\" rel=\"noopener noreferrer\">Halkın Sesi, Alsancak’taki erteleme maçı</a></li><li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=15\" target=\"_blank\" rel=\"noopener noreferrer\">KTFF, AKSA Süper Lig 15. hafta fikstürü</a></li></ul>",
    "cover_image": "/editorial/2026-12-17/hitit-kibris-kupasi-ceyrek-final-2026.webp",
    "published_at": "2026-12-17T09:14:33+02:00"
  }),
  editorial({
    "slug": "larnaka-motosikletli-noel-baba-korteji-2026",
    "title": "Motosikletli Noel Baba 20 Aralık’ta Larnaka sokaklarında",
    "seo_title": "Larnaka Motosikletli Noel Baba Korteji | 20 Aralık 2026",
    "excerpt": "Larnaka’da 20 Aralık’ta motosikletli Noel Baba korteji saat 16.30’da ESSO istasyonundan başlayacak. Mahalleler, Finikoudes ve çarşı güzergâhı.",
    "category": "Kültür",
    "cover_alt": "Larnaka sahilinden esinlenen bir sokakta Noel Baba şapkası takan kasklı motosikletliler, temsili görsel",
    "original_source_url": "https://www.larnaka.org.cy/o-agios-vasilis-erchetai-sti-larnaka-me-ti-synodeia-motosikletiston/",
    "content": "<p>Larnaka’da 20 Aralık Pazar günü Noel Baba’ya Motoriders Club Larnaca üyeleri eşlik edecek. Motosiklet korteji saat <strong>16.30’da</strong> Giannou Kranidioti Bulvarı’ndaki <strong>ESSO istasyonundan</strong> kalkacak. Belediye, mahallelerden geçip sahil ve çarşıya uzanan güzergâhı duyurdu.</p>\n<h2>Kortej hangi mahallelerden geçecek?</h2>\n<p>İlk bölüm Tsiakkilero, Kokkines ve Agioi Anargyroi mahallelerinden geçiyor. Motosikletliler buradan sırasıyla Livadia ve Voroklini’ye uğrayacak. Bu iki bölgede korteji izlemek isteyenler de kalkış noktasına gitmeden, belediyenin açıkladığı güzergâh üzerinden kendilerine bir yer seçebilir.</p>\n<p>Şehir merkezine dönüşte Makariou ve Athinon bulvarları var. Athinon, sahildeki Finikoudes boyunca uzanan cadde. Merkezdeki sırayı haritada takip etmek isteyenler için belediyenin listesi Pavlou Valsamaki, Nikolaou Rossou, Zinonos Kitieos, Zinonos Pieridi ve Gladstonos sokaklarıyla devam ediyor. Listede son sokak Ermou.</p>\n<h2>16.30’da nerede olmak gerekiyor?</h2>\n<p>Saat 16.30 istasyondaki hareket saati. Belediye Voroklini, Finikoudes veya Ermou için ayrı geçiş saatleri vermedi. Korteji başlarken görmek isteyenler navigasyonda <strong>Giannou Kranidioti 34</strong> adresini arayabilir. Sahilde ya da çarşıda bekleyecekler ise kendi noktalarına akışın daha sonra ulaşacağını hesaba katmalı. Organizasyonun bitiş saati ve sürücü olarak katılım koşulları yayımlanan duyuruda yer almıyor.</p>\n<p>Ararken 12 Aralık tarihli Noel geçidi de karşınıza çıkabilir. Larnaka Turizm Kurulu’nun programında yer alan o etkinlik Akropolis Meydanı’ndan başlamıştı ve dans okulları katılmıştı. Motoriders Club Larnaca’nın belediyeyle birlikte düzenlediği 20 Aralık korteji ise ayrı bir program. Yola çıkarken belediyenin güncel duyurusundaki tarihi ve kalkış noktasını kontrol edin.</p>\n<h2>Aynı gün çarşıda ne var?</h2>\n<p>Ermou Meydanı’ndan hareket eden gezi treni 20 Aralık’ta 10.00–13.00 ve 15.00–18.00 arasında çalışacak. Aynı pazar Zouchouri Meydanı’ndaki Noel pazarı da açık. Turizm kurulunun takviminde burada el işi tezgâhları, yiyecek stantları, müzik ve dans yer alıyor. Korteji şehir merkezinde bekleyecekler için iki durak da hafta sonu rotasına eklenebilir. Pazarın takviminde 18–23 Aralık aralığı da var, böylece korteje mahallelerden birinde bakanlar çarşı gezisini başka güne bırakabilir.</p>\n<p>Larnaka’ya öğleden önce geçecekseniz <a href=\"/haber/larnaka-tuz-golu-flamingo-tekke-rehberi\">Tuz Gölü ve Hala Sultan Tekkesi rehberimizde</a> kısa bir gündüz rotası bulabilirsiniz. Adadaki diğer programlar <a href=\"/etkinlikler\">Ugavole etkinlik takviminde</a>.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.larnaka.org.cy/o-agios-vasilis-erchetai-sti-larnaka-me-ti-synodeia-motosikletiston/\" target=\"_blank\" rel=\"noopener noreferrer\">Larnaka Belediyesi, motosiklet kortejinin saati ve tam güzergâhı</a></li><li><a href=\"https://www.cityoflarnaka.com/o-agios-vasilis-ercheai-sti-larnaka-me-ti-synodeia-ton-toy-motoriders-club-larnaca/\" target=\"_blank\" rel=\"noopener noreferrer\">City of Larnaka, 14 Aralık tarihli yerel haber</a></li><li><a href=\"https://eventshub.cy/en/event/santa-motorcycle-convoy-2026-2026-12-20\" target=\"_blank\" rel=\"noopener noreferrer\">EventsHub, 15 Aralık tarihli etkinlik kaydı ve kalkış noktası</a></li><li><a href=\"https://www.cityoflarnaka.com/ta-christoygenna-synechizontai-sti-larnaka-deite-to-programma-ton-epomenon-imeron/\" target=\"_blank\" rel=\"noopener noreferrer\">City of Larnaka, 15 Aralık tarihli hafta sonu programı ve gezi treni</a></li><li><a href=\"https://larnakaregion.com/news/seasonal-events-christmas-2026\" target=\"_blank\" rel=\"noopener noreferrer\">Larnaka Turizm Kurulu, Noel pazarı ve 12 Aralık geçidi</a></li></ul>",
    "cover_image": "/editorial/2026-12-16/larnaka-motosikletli-noel-baba-korteji-2026.webp",
    "published_at": "2026-12-16T15:59:32+02:00"
  }),
  editorial({
    "slug": "lefkosa-rustem-baglam-sergisi-2026",
    "title": "Bağlam sergisi Lefkoşa’da baskı resim ve seramiği buluşturdu",
    "seo_title": "Lefkoşa Rüstem Kitabevi’nde Bağlam sergisi",
    "excerpt": "DAÜ’nün Bağlam sergisi Lefkoşa’daki Rüstem Kitabevi’nde açıldı. Baskı resimler ve seramikler, öğrencilerin rölyefleriyle yan yana.",
    "category": "Kültür",
    "cover_alt": "Seramik rölyefler ile kâğıda basılmış desenleri bir araya getiren temsili sergi düzeni",
    "cover_image": "/editorial/2026-12-16/lefkosa-rustem-baglam-sergisi-2026.webp",
    "original_source_url": "https://yenibakisgazetesi.com/baglam-sergisi-lefkosada-acildi/",
    "published_at": "2026-12-16T15:59:32+02:00",
    "content": "<p>Rüstem Kitabevi’ndeki açılışta kâğıda basılmış resimlerin yanında seramikler ve öğrencilerin yaptığı rölyefler yer aldı. Doğu Akdeniz Üniversitesi’nin <strong>ArkeoSanat 2 “Bağlam” sergisi</strong>, bu işleri Lefkoşa’da bir araya getirdi. Açılışı 14 Aralık Pazartesi saat 18.00 için duyurulan serginin açıldığını Yeni Bakış 16 Aralık’ta aktardı.</p>\n<h2>Bir motif kâğıttan kile geçince ne değişir?</h2>\n<p>Baskı resimde biçim ve renk bir yüzeye aktarılır. Rölyefte ise biçimi, yüzeyden yükselen ya da yüzeye oyulan bölümler oluşturur. Sergiyi kuran ekip, bir motifin farklı malzemelerde nasıl göründüğünden hareketle onun hangi nesnede kullanıldığına ve o nesnenin gündelik hayattaki yerine de bakıyor.</p>\n<p>Projenin sorumlusu Elif Doğru, öğrencilerle kültürel mirastaki motiflerin kökeni ve kullanım alanları üzerine çalıştı. Öğrenciler, küratör Ayhatun Ateşin’in yürüttüğü Pratik Sanatlar dersinde bu çalışmadan yola çıkarak kendi rölyeflerini ve heykellerini yaptı. Sergi, DAÜ Güzel Sanatlar ve Arkeoloji kulüplerinin ortak çalışması. Öğrencilerin rölyef ve heykelleri, sergide sanatçıların baskı resimleri ve seramikleriyle birlikte yer aldı.</p>\n<h2>Rüstem Kitabevi’ndeki sergi ne zamana kadar açık?</h2>\n<p>Açılış saati duyurulmuş olsa da yayımlanan kaynaklarda <strong>serginin kapanış tarihi ve günlük ziyaret saatleri belirtilmiyor</strong>. Kitabevine bu sergi için gidecekler, yola çıkmadan önce sergi alanının açık olup olmadığını mekândan teyit edebilir.</p>\n<p>Ateşin’in kültürel mirasa bu kez fotoğrafla yaklaştığı bir başka çalışma da Girne’de. Ahu Akbaş ile birlikte hazırladığı <a href=\"/haber/bellapais-kadinlar-fotograf-sergisi-2026\">Bellapais’teki kadın portreleri sergisinde</a> kıyafetler ve takılar öne çıkıyor. Lefkoşa ve Girne’de programı yayımlanan diğer sergileri <a href=\"/etkinlikler\">Kıbrıs etkinlik takviminde</a> bulabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://yenibakisgazetesi.com/baglam-sergisi-lefkosada-acildi/\" target=\"_blank\" rel=\"noopener noreferrer\">Yeni Bakış, 16 Aralık tarihli açılış haberi</a></li><li><a href=\"https://brtk.net/dau-arkeosanat-2-baglam-sergisi-rustem-kitabevinde-aciliyor/\" target=\"_blank\" rel=\"noopener noreferrer\">BRTK, 14 Aralık açılış programı ve serginin çalışma süreci</a></li></ul>"
  }),
  editorial({
    "slug": "fikri-karayel-girne-rocks-lyra-19-aralik-2026",
    "title": "Girne’de Fikri Karayel saat kaçta sahneye çıkacak?",
    "seo_title": "Fikri Karayel Girne konseri 19 Aralık’ta saat kaçta?",
    "excerpt": "Girne Rocks Lyra’da 19 Aralık Cumartesi kapılar 20.00’de açılıyor. Fikri Karayel’in sahne saati, Hasan Zenne’nin gösterisi ve cuma gecesinin programı.",
    "category": "Magazin",
    "cover_alt": "Mor ve turuncu ışıklarla aydınlanan sahnede mikrofon ve arkasında akustik gitar",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/fikri-karayel-x-rocks-lyra-19-aralik",
    "content": "<p>Girne’de Rocks Lyra’nın 19 Aralık Cumartesi programında <strong>Fikri Karayel saat 22.00’de</strong> sahneye çıkacak. Bilet sayfasında görünen 20.00, kapıların açılacağı saat.</p>\n<h2>Konserden önce kim sahnede?</h2>\n<p>Gişe Kıbrıs’ın açıkladığı akışa göre gece DJ performansıyla başlayacak. Saat 20.30’da Hasan Zenne ve dansçılar <em>The House of Show</em> ile sahneye çıkacak. Karayel’in konserinden sonra müzik yine DJ’le sürecek.</p>\n<p>İlk gösteriyi de izlemek isteyenlerin kapı açılışıyla gösteri arasında yarım saati var. Yalnız Karayel’i dinlemeyi planlayanlar içinse kapıların açılmasıyla konser arasında iki saat bulunuyor.</p>\n<h2>Rocks Lyra’da cuma gecesi ne var?</h2>\n<p>Girne Kordonboyu Caddesi’ndeki Rocks Hotel’de bulunan mekânın iki gece üst üste programı var. <a href=\"/etkinlikler#cihan-cobanoglu-rocks-lyra-girne-18-aralik-2026\">18 Aralık Cuma günü solist Cihan Çobanoğlu</a>. Kapı açılışı ve dans gösterisi iki gün de aynı saatte.</p>\n<p>Hafta sonu için bilet seçerken <a href=\"/etkinlikler#fikri-karayel-rocks-lyra-girne-19-aralik-2026\">19 Aralık Fikri Karayel programındaki</a> gün ve sanatçı adını birlikte kontrol etmekte fayda var. İki etkinlik ayrı ayrı satışta.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.gisekibris.com/etkinlikler/fikri-karayel-x-rocks-lyra-19-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, Fikri Karayel sahne programı</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/cihan-cobanoglu-x-rocks-lyra-18-aralik\" target=\"_blank\" rel=\"noopener noreferrer\">Gişe Kıbrıs, 18 Aralık Cihan Çobanoğlu programı</a></li><li><a href=\"https://osdoyuro.com/tr/events/fikri-karayel-rocks-lyra-musical-club-19-dec\" target=\"_blank\" rel=\"noopener noreferrer\">OsdoYuro, Rocks Lyra adresi ve konser tarihi</a></li></ul>",
    "cover_image": "/editorial/2026-12-16/fikri-karayel-girne-rocks-lyra-19-aralik-2026.webp",
    "published_at": "2026-12-16T15:36:35+02:00"
  }),
  editorial({
    "slug": "aksa-super-lig-15-hafta-mac-programi-2026",
    "title": "MTG, Alsancak Yeşilova’yı 4–0 yenerek devreyi lider kapattı",
    "seo_title": "AKSA Süper Lig 15. hafta sonuçları | MTG 37 puanla lider",
    "excerpt": "Mağusa Türk Gücü ilk devreyi Doğan Türk Birliği’nin iki puan önünde bitirdi. AKSA Süper Lig’in 15. haftasındaki yedi maçın sonuçları ve ilk üç sıranın puanları.",
    "category": "Spor",
    "cover_alt": "Yeşil futbol sahasında sarı köşe bayrağı, arka planda küçük bir tribün ve palmiyeler",
    "original_source_url": "https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=15",
    "content": "<p>Gazimağusa Dr. Fazıl Küçük Stadı’nda Alsancak Yeşilova’yı <strong>4–0</strong> yenen Mağusa Türk Gücü, AKSA Süper Lig’in ilk devresini <strong>37 puanla lider</strong> tamamladı. Son haftayı bay geçen Doğan Türk Birliği 35 puanla ikinci, Mesarya deplasmanında altı gol atan China Bazaar Gençlik Gücü ise 34 puanla üçüncü oldu.</p>\n<h2>MTG’nin gollerini kimler attı?</h2>\n<p>Emmanuel Ernest 32. dakikada MTG’yi öne geçirdi. İlk yarısı 1–0 biten maçta Kenan Özerinç 74. dakikada farkı ikiye çıkardı. Ernest 83’te, Özerinç de 89’da ikinci golünü attı.</p>\n<h2>AKSA Süper Lig’de 15. haftanın sonuçları</h2>\n<p>Haftaya Doğan’ın bir puan gerisinde giren MTG, 20 Aralık Pazar günkü galibiyetle iki puan öne geçti. Yedi maçın da başlama saati Kıbrıs’ta 14.00, Türkiye’de 15.00 olarak belirlenmişti.</p>\n<h3>19 Aralık Cumartesi</h3>\n<ul><li>Küçük Kaymaklı <strong>4–1</strong> Baf Ülkü Yurdu, Şehit Hüseyin Ruso Stadı</li><li>Esentepe <strong>0–2</strong> Aslanköy, Erdal Barut Stadı</li></ul>\n<h3>20 Aralık Pazar</h3>\n<ul><li>Değirmenlik <strong>1–2</strong> Yenicami, Cihangir Stadı</li><li>Karşıyaka <strong>0–1</strong> Dumlupınar, Şampiyon Melekler Stadı</li><li>Mesarya <strong>1–6</strong> China Bazaar Gençlik Gücü, Paşaköy Hasan Onalt Stadı</li><li>Mağusa Türk Gücü <strong>4–0</strong> Alsancak Yeşilova, Gazimağusa Dr. Fazıl Küçük Stadı</li><li>Çetinkaya <strong>1–4</strong> Cihangir, Lefkoşa Atatürk Stadı</li></ul>\n<p>Karşıyaka’da tek golle kazanan Dumlupınar, <a href=\"/haber/aksa-super-lig-14-hafta-mac-programi-2026\">Değirmenlik karşısında aldığı 5–1’lik galibiyetin</a> ardından bir basamak daha yükseldi. Mağusa ekibi ilk devreyi 21 puanla altıncı sırada bitirdi.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=15\" target=\"_blank\" rel=\"noopener noreferrer\">KTFF, AKSA Süper Lig 15. hafta skorları ve maç yerleri</a></li><li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/puan-durumu\" target=\"_blank\" rel=\"noopener noreferrer\">KTFF, ilk devrenin sonundaki puan durumu</a></li><li><a href=\"https://www.sporyeni.com/ilk-yarinin-lideri-magusa-turk-gucu-4-0-32815h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Spor Yeni, MTG’nin golleri ve dakikaları</a></li><li><a href=\"https://www.sporyeni.com/futbolda-alinan-sonuclar-32810h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Spor Yeni, 20 Aralık maç sonuçları</a></li></ul>",
    "cover_image": "/editorial/2026-12-16/aksa-super-lig-15-hafta-mac-programi-2026.webp",
    "published_at": "2026-12-16T15:36:35+02:00",
    "updated_at": "2026-12-20T20:10:19+02:00"
  }),
  editorial({
    "slug": "kktc-cso-yeni-yil-konserleri-2026",
    "title": "Mağusa ve Lefkoşa’da iki ücretsiz yeni yıl konseri",
    "seo_title": "KKTC CSO yeni yıl konserleri 24 ve 25 Aralık’ta nerede?",
    "excerpt": "KKTC Cumhurbaşkanlığı Senfoni Orkestrası 24 Aralık’ta Gazimağusa’da, 25 Aralık’ta Lefkoşa’da sahne alacak. İki konser de ücretsiz ve saat 20.00’de.",
    "category": "Kültür",
    "cover_alt": "Kırmızı bir koltuğa yaslanmış kemanın ahşap sırtı ve sahnedeki yılbaşı ışıkları",
    "original_source_url": "https://cb.gov.ct.tr/basin/haberler/kktc-cumhurbaskanligi-senfoni-orkestrasindan-yeni-yil-konseri",
    "content": "<p>KKTC Cumhurbaşkanlığı Senfoni Orkestrası’nın ücretsiz yeni yıl konserleri <strong>24 Aralık Perşembe Gazimağusa’da</strong>, <strong>25 Aralık Cuma Lefkoşa’da</strong> yapılacak. İki akşam da saat 20.00’de başlayacak konserleri şef Ali Hoca yönetecek.</p>\n<h2>Mağusa’da hangi salona gidilecek?</h2>\n<p>İlk konserin adresi <a href=\"/etkinlikler#kktc-cso-yeni-yil-gazimagusa-24-aralik-2026\">Gazimağusa Rauf Raif Denktaş Kültür ve Kongre Sarayı</a>. Cumhurbaşkanlığının 15 Aralık’ta yayımladığı duyuruya göre iki konser de halka açık.</p>\n<h2>Lefkoşa’daki konser ne zaman?</h2>\n<p>Orkestra ertesi akşam <a href=\"/etkinlikler#kktc-cso-yeni-yil-lefkosa-25-aralik-2026\">Cumhurbaşkanlığı Mavi Salon’da</a> dinleyiciyle buluşacak. Bu, orkestranın sezon programında 2026’yı kapatan konser olacak.</p>\n<p>Lefkoşa’da aralık takviminde bir de <a href=\"/haber/lefkosa-dunya-koro-gunu-konseri-2026\">beş koronun katılacağı Dünya Koro Günü konseri</a> var. Korolar 18 Aralık’ta saat 19.30’da YDÜ Atatürk Kültür ve Kongre Merkezi’nde, senfoni orkestrası 25 Aralık’ta saat 20.00’de Mavi Salon’da.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://cb.gov.ct.tr/basin/haberler/kktc-cumhurbaskanligi-senfoni-orkestrasindan-yeni-yil-konseri\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC Cumhurbaşkanlığı, yeni yıl konserleri duyurusu</a></li><li><a href=\"https://cb.gov.ct.tr/tr/press_office/news/cso-26-27-sezon-programi\" target=\"_blank\" rel=\"noopener noreferrer\">Cumhurbaşkanlığı Senfoni Orkestrası, 2026–2027 sezon programı</a></li><li><a href=\"https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16182\" target=\"_blank\" rel=\"noopener noreferrer\">Radyo Güven, 15 Aralık konser haberi</a></li></ul>",
    "cover_image": "/editorial/2026-12-16/kktc-cso-yeni-yil-konserleri-2026.webp",
    "published_at": "2026-12-16T15:36:35+02:00"
  }),
  editorial({
    "slug": "girne-art-rooms-cicek-fotograf-sergisi",
    "title": "Girne’de çiçeklerin hafızası Art Rooms’ta",
    "seo_title": "Girne Art Rooms Fotoğraf Sergisi | Ziyaret Saatleri",
    "excerpt": "Ali Ghorbani Moghaddam’ın Girne Art Rooms’taki fotoğraf sergisi 4 Şubat 2027’ye kadar açık. Ücretsiz serginin ziyaret saatleri ve konumu.",
    "category": "Kültür",
    "cover_alt": "Loş bir galeriyi çağrıştıran duvar önünde solmuş çiçek siluetleri ve koyu renkli çerçeveler",
    "original_source_url": "https://arucad.edu.tr/event/ali-ghorbani-moghaddamin-the-things-we-leave-behind-sergisi/",
    "cover_image": "/editorial/2026-12-15/girne-art-rooms-cicek-fotograf-sergisi.webp",
    "content": "<p>Girne’de Ecevit Caddesi’ndeki Art Rooms’ta bir çiçeğin eğilen sapı, insan portresinin bir parçasına dönüşüyor. Ali Ghorbani Moghaddam’ın <strong>The Things We Leave Behind</strong> fotoğraf sergisi, 11 Aralık’ta açıldı ve <strong>4 Şubat 2027’ye kadar</strong> ücretsiz gezilebiliyor.</p>\n<h2>Sergide ne var?</h2>\n<p>Paris’te yaşayan fotoğrafçı, çiçeklerle insan figürlerini katmanlı görüntülerde bir araya getiriyor. Bir karede yüzün çizgilerine, bir diğerinde yaprağın kıvrımına bakarken iki biçimi birbirinden ayırmak güçleşebiliyor. ARUCAD’ın sergi metni, sanatçının analog ve dijital teknikleri bir arada kullandığını ve hafızanın zamanla değişmesini fotoğrafın dokusuyla düşündürdüğünü anlatıyor.</p>\n<p>Paris College of Art’ın 14 Aralık tarihli yazısı, Girne’deki serginin sanatçının <em>The Petals of Memory</em> kitabıyla aynı dönemde izleyiciye ulaştığını belirtiyor. Kitapta çiçeklerin tazeliğini kaybederken aldığı yeni biçimlere odaklanan fotoğrafçı, sergide çiçeklerle insan bedeni arasındaki görsel benzerliğin peşinden gidiyor. Solmuş bir yaprağın rengi ya da bir portreye karışan sap, iki çalışmayı birbirine bağlayan ayrıntılar.</p>\n<h2>Fotoğrafçı neden Art Rooms’a döndü?</h2>\n<p>Kıbrıs Türk Haber’in açılış haberine göre ARUCAD Fotoğraf Bölümü’nü 2022’de bitiren Moghaddam, mezuniyet projesini de aynı galeride sergilemişti. Dört yıl sonra döndüğü mekânda portre ve natürmort çalışmalarını buluşturuyor. ARUCAD, sanatçının Girne’deki eğitiminin ardından Paris College of Art’ta moda filmi ve fotoğrafçılık alanında yüksek lisans yaptığını aktarıyor.</p>\n<h2>Art Rooms’a ne zaman gidilir?</h2>\n<p>Galeri, Girne merkezinde Ecevit Caddesi’ndeki The House Restaurant’ın alt katında. <strong>Pazar hariç 13.30–20.30</strong> saatlerinde açık. Anadolu Ajansı da aynı ziyaret saatlerini veriyor. Özel günlerde programı teyit etmek için galerinin <a href=\"https://www.artroomsatthehouse.com/hakknda1\">iletişim sayfasına</a> bakabilirsiniz.</p>\n<p>Girne’de bir başka fotoğraf sergisi arıyorsanız <a href=\"/haber/bellapais-kadinlar-fotograf-sergisi-2026\">Bellapais’teki kadın portreleri sergisine</a> veya <a href=\"/etkinlikler\">Ugavole etkinlik takvimine</a> göz atabilirsiniz.</p>\n<p><em>Kapak görseli sergi için hazırlanmış temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://arucad.edu.tr/event/ali-ghorbani-moghaddamin-the-things-we-leave-behind-sergisi/\">ARUCAD · serginin açılışı ve içeriği</a></li><li><a href=\"https://www.pca.paris.edu/beyond-the-bloom-ali-ghorbani-moghaddam-explores-memory-in-his-new-book-the-petals-of-memory/\">Paris College of Art · sergi tarihleri ve fotoğraf kitabı</a></li><li><a href=\"https://www.artroomsatthehouse.com/about\">Art Rooms · galeri ve ücretsiz giriş</a></li><li><a href=\"https://www.artroomsatthehouse.com/hakknda1\">Art Rooms · adres ve ziyaret saatleri</a></li><li><a href=\"https://www.haberler.com/amp/ali-ghorbani-moghaddam-in-sergisi-girne-de-art-20527249-haberi/\">Anadolu Ajansı · 15 Aralık sergi haberi</a></li><li><a href=\"https://www.kibristurk.com/ali-ghorbani-moghaddamin-ikinci-sergisi-girnede-acildi\">Kıbrıs Türk Haber · sanatçının galeriye dönüşü</a></li></ul>",
    "published_at": "2026-12-15T12:52:38+02:00"
  }),
  editorial({
    "slug": "lefkosa-dunya-koro-gunu-konseri-2026",
    "title": "Lefkoşa’da beş koro Dünya Koro Günü için sahnede",
    "seo_title": "Lefkoşa Dünya Koro Günü Konseri | 18 Aralık 2026",
    "excerpt": "Lefkoşa Belediye Orkestrası’nın beş korosu 18 Aralık’ta saat 19.30’da YDÜ Atatürk Kültür ve Kongre Merkezi’nde. Konserin kadrosu ve mekân bilgisi.",
    "category": "Kültür",
    "cover_alt": "Loş bir sahnede kuyruklu piyano ve yükseltilere dizilmiş ahşap koro sandalyeleri",
    "original_source_url": "https://www.yeniduzen.com/lefkosa-belediye-orkestrasi-korolarindan-dunya-koro-gunu-konseri-202758h.htm",
    "content": "<p>Yakın Doğu Üniversitesi Atatürk Kültür ve Kongre Merkezi’nde 18 Aralık Cuma akşamı <strong>beş ayrı koro</strong> sahneye çıkacak. Lefkoşa Belediye Orkestrası’nın Dünya Koro Günü konseri saat <strong>19.30’da</strong> başlayacak.</p>\n<h2>Konserde hangi korolar var?</h2>\n<p>Minörler Korosu ve Mezzolar Korosu’nun yanı sıra Çoksesli Gençlik Korosu da programa katılıyor. Kadroda orkestranın iki genç vokal topluluğu daha var. <strong>LBOFem</strong> genç kadın, <strong>LBOY</strong> ise genç erkek vokal topluluğunun adı. Farklı yaş gruplarından koristlerin aynı konserde yer alması, akşam boyunca birden fazla topluluğu dinleme fırsatı veriyor.</p>\n<p>Koroları <strong>Hare Yakula</strong> yönetecek. Nihan Görgü ve Rüzgar Çetinalp piyano eşliklerini üstleniyor, Tülin İpek Türkoğulları ise koro asistanı olarak görev yapıyor. Lefkoşa Türk Belediyesi 15 Aralık’ta yayımladığı programda kadroyu duyurdu. Eser listesi ve koroların hangi sırayla çıkacağı duyuruda yer almıyor.</p>\n<p>Uluslararası Koro Müziği Federasyonu’nun bu yıl 13 Aralık için yaptığı Dünya Koro Günü çağrısının teması dinleme cesaretiydi. Lefkoşa’daki 18 Aralık konseri de bu gün dolayısıyla düzenleniyor.</p>\n<p>Korolar aynı merkezde geçen aralık ayında da Dünya Koro Günü için buluşmuştu. Minörler, Mezzolar ve Çoksesli Gençlik Korosu o konserde de Yakula yönetiminde şarkı söylemişti.</p>\n<h2>Konser nerede, giriş için bilet gerekiyor mu?</h2>\n<p>Salon için navigasyonda <strong>Yakın Doğu Üniversitesi Atatürk Kültür ve Kongre Merkezi</strong> adını kullanın. Üniversite, kampüsün adresini Yakın Doğu Bulvarı, 99138 Lefkoşa olarak veriyor. Aynı merkezde birden fazla salon var. Belediye duyurusunda hangi salonun kullanılacağı, giriş ücreti ve rezervasyon bilgisi belirtilmemiş. Yola çıkmadan önce etkinliğin son duyurusuna bakabilirsiniz.</p>\n<p>Bu hafta aynı merkeze başka bir konser için de gidenler takvimde iki ayrı tarih görecek. <a href=\"/etkinlikler#hikayeleriyle-kibris-turkuleri-16-aralik-2026\">Hikâyeleriyle Kıbrıs Türküleri</a> 16 Aralık Çarşamba günü saat 20.00’de, koro konseri ise <a href=\"/etkinlikler#lefkosa-dunya-koro-gunu-konseri-18-aralik-2026\">18 Aralık Cuma programında</a>. Saatler Kıbrıs yerel saatiyle.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://lefkosabelediyesi.org/haberler/lefkosa-belediye-orkestrasi-korolarindan-dunya-koro-gunu-konseri\" target=\"_blank\" rel=\"noopener noreferrer\">Lefkoşa Türk Belediyesi, 15 Aralık tarihli konser duyurusu</a></li><li><a href=\"https://www.yeniduzen.com/lefkosa-belediye-orkestrasi-korolarindan-dunya-koro-gunu-konseri-202758h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Yenidüzen, koro kadrosu ve konser saati</a></li><li><a href=\"https://neu.edu.tr/kampuste-yasam/ataturk-kultur-ve-kongre-merkezi/\" target=\"_blank\" rel=\"noopener noreferrer\">Yakın Doğu Üniversitesi, merkezin salonları ve kampüs adresi</a></li><li><a href=\"https://lefkosabelediyesi.org/haberler/lbodan-dnya-koro-gn-konseri\" target=\"_blank\" rel=\"noopener noreferrer\">Lefkoşa Türk Belediyesi, 2025 Dünya Koro Günü konseri</a></li><li><a href=\"https://lefkosabelediyesi.org/haberler/kibris-turkuleri-hikayeleriyle-sahneye-tasiniyor\" target=\"_blank\" rel=\"noopener noreferrer\">Lefkoşa Türk Belediyesi, 16 Aralık’taki türkü konseri</a></li><li><a href=\"https://ifcm.net/news/1301/celebrate-world-choral-day-2026--the-courage-to-listen\" target=\"_blank\" rel=\"noopener noreferrer\">Uluslararası Koro Müziği Federasyonu, 2026 Dünya Koro Günü tarihi ve teması</a></li></ul>",
    "cover_image": "/editorial/2026-12-15/lefkosa-dunya-koro-gunu-konseri-2026.webp",
    "published_at": "2026-12-15T12:52:38+02:00"
  }),
  editorial({
    "slug": "bellapais-yeni-yil-pazari-2026",
    "title": "Bellapais pazarına ücretsiz otobüs nereden kalkıyor?",
    "seo_title": "Bellapais Yeni Yıl Pazarı’na ulaşım ve konser saatleri",
    "excerpt": "18–20 Aralık’ta Girne’den Bellapais Yeni Yıl Pazarı’na ücretsiz otobüs var. Baldöken ve Ozanköy’deki duraklar, konserler ve Noel Baba’nın saatleri.",
    "category": "Yaşam",
    "cover_alt": "Köydeki yılbaşı tezgâhında hasır yıldızlar, kurutulmuş portakal dilimleri ve ahşap süsler",
    "original_source_url": "https://www.girnebelediyesi.com/bellapais-yeni-yil-pazari-18-aralikta-basliyor/",
    "content": "<p>Bellapais Yeni Yıl Pazarı’na giden ücretsiz otobüsler Girne’de <strong>Baldöken Otoparkı’ndan</strong> kalkacak. 18, 19 ve 20 Aralık’ta aynı otobüslerle festival alanından Girne’ye de dönülebilecek.</p>\n<h2>İlk otobüs saat kaçta?</h2>\n<p>Girne Belediyesi 17 Aralık sabahı itibarıyla ilk ve son otobüsün kalkış saatlerini duyurusunda belirtmedi. Programdaki <strong>10.00</strong> pazarın açılış saati. Yola çıkmadan önce <a href=\"/guncel/hava-durumu\">Girne için güncel hava tahminine</a> de bakabilirsiniz.</p>\n<p>Arabayı köye kadar çıkarmak istemeyenler için ikinci bir durak var. Bellapais Çemberi’nde, Ozanköy Sahası’nın önünden minibüsler kalkacak. Girne Belediyesi ücretsiz ulaşım bilgisini Baldöken hattı için verdi. Minibüs ücreti ve sefer aralıkları duyuruda yer almıyor.</p>\n<h2>Meydanda hangi gün kim sahnede?</h2>\n<p>Bellapais Köy Meydanı’nda tezgâhlar üç gün de saat <strong>10.00’da</strong> açılacak. Cuma ve cumartesi akşamı saat 20.00’ye kadar alışveriş yapılabilecek.</p>\n<ul><li><strong>18 Aralık Cuma</strong> günü Yağmur Özerem 15.00–17.00 arasında sahnede. Konserden önce ve sonra müzik Kıbrıs DJ Academy’ye emanet.</li>\n<li><strong>19 Aralık Cumartesi</strong> günü YDÜ Dans Grubu’nun 14.30’daki gösterisini saat 15.30’da Al&amp;Koko konseri izleyecek.</li>\n<li><strong>20 Aralık Pazar</strong> günü 13.30’da KKTC Filipinliler Derneği’nin dans gösterisi, 14.30’da ChorAll Vocal Studio var. Ezgi Akgürgen 15.30–17.30 arasında sahne alacak. Belediye pazar günü için ayrı bir tezgâh kapanış saati vermedi.</li></ul>\n<h2>Noel Baba’yı görmek için kaçta gidilir?</h2>\n<p>Çocuklarla gidecekler iki gün arasından seçim yapabilir. Noel Baba hem cumartesi hem pazar <strong>12.00–14.00</strong> arasında hediye dağıtacak.</p>\n<p><a href=\"/etkinlikler#bellapais-yeni-yil-pazari-18-20-aralik-2026\">Pazarın takvim kaydında</a> ulaşım bilgisini de bulabilirsiniz. Köyde biraz daha vakti olanlar için Bellapais Manastırı’nda <a href=\"/haber/bellapais-kadinlar-fotograf-sergisi-2026\">55 kadın portresini buluşturan sergi</a> 10 Ocak’a kadar sürüyor.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.girnebelediyesi.com/bellapais-yeni-yil-pazari-18-aralikta-basliyor/\" target=\"_blank\" rel=\"noopener noreferrer\">Girne Belediyesi, üç günlük sahne ve ulaşım programı</a></li><li><a href=\"https://www.yeniduzen.com/bellapais-yeni-yil-pazari-18-aralikta-baslayacak-201976h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Yenidüzen, Bellapais Köy Meydanı’ndaki pazar</a></li></ul>",
    "cover_image": "/editorial/2026-12-15/bellapais-yeni-yil-pazari-2026.webp",
    "published_at": "2026-12-15T09:05:11+02:00",
    "updated_at": "2026-12-17T09:14:33+02:00"
  }),
  editorial({
    "slug": "baraka-kisa-film-gecesi-15-aralik-2026",
    "title": "Kızılbaş’ta bir akşamda beş ücretsiz kısa film",
    "seo_title": "Lefkoşa Baraka’da 15 Aralık ücretsiz kısa film gecesi",
    "excerpt": "Kızılbaş’taki Baraka Kültür Merkezi’nde 15 Aralık akşamı beş ülkeden beş film gösterilecek. Bilet gerekmiyor. İlk film 19.15’te, söyleşi 20.45’te.",
    "category": "Kültür",
    "cover_alt": "Boş kırmızı koltukların karşısında mavi ışıkla aydınlanan küçük bir sinema perdesi",
    "original_source_url": "https://savaskarsitifilmfestivali.org/gosterim-programlari/lefkosa.html",
    "content": "<p>Lefkoşa’da Kızılbaş’taki <strong>Baraka Kültür Merkezi</strong>, 15 Aralık Salı akşamı beş ülkeden beş kısa filmi ücretsiz gösterecek. Biletsiz girilebilen gecede saat 19.00’daki sunuşun ardından ilk film 19.15’te başlayacak.</p>\n<p>Uluslararası Savaş Karşıtı Film Festivali’nin 12 Aralık’ta açılan Lefkoşa programı bu seçkiyle sona eriyor. Beş film için ayrılan süre toplam 75 dakika.</p>\n<h2>Perde hangi filmle açılıyor?</h2>\n<p>Türkiye’den Adar Baran Değer’in <strong>Soğuk (Sar)</strong> filminde bir çift dondurucu havada sınırı geçmeye çalışıyor. Polonya’dan <strong>Sığınak</strong> ise izleyiciyi ailesiyle bir çiftlik evine sığınan genç bir kızın bir gününe götürüyor.</p>\n<p>Üçüncü sırada Afganistan’da seçim günü geçen <strong>Mardazma</strong> var. İran yapımı <strong>Sonu Olmayan Yol</strong> geleceğe uzanıyor. Kuraklık yüzünden bir su mühendisini aramaya çıkan adamın çöldeki yol arkadaşı küçük bir kız.</p>\n<p>Gecenin son filmi Sudan’dan. Omer Tarig Amir’in <strong>Meçhul Kader</strong> adlı belgeselinde sözü Hartum’da savaşı yaşayanlar alıyor.</p>\n<h2>Filmlerden sonra söyleşi ne zaman?</h2>\n<p>Gösterimler 20.30’da bitecek. On beş dakikalık aranın ardından saat <strong>20.45’te</strong> başlayacak söyleşinin 21.30’da sona ermesi planlanıyor.</p>\n<p>Programın tamamı aynı mekânda. <a href=\"/etkinlikler#baraka-bes-kisa-film-lefkosa-15-aralik-2026\">Kızılbaş’taki gösterimin yeri ve saatleri</a> Ugavole etkinlik takviminde de yer alıyor.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://savaskarsitifilmfestivali.org/gosterim-programlari/lefkosa.html\" target=\"_blank\" rel=\"noopener noreferrer\">Festivalin Lefkoşa seçkisi ve söyleşi saatleri</a></li><li><a href=\"https://baraka.cc/?p=12490\" target=\"_blank\" rel=\"noopener noreferrer\">Baraka Kültür Merkezi’nin gösterim duyurusu</a></li><li><a href=\"https://www.kibrisligazetesi.com/haber/69557/uluslararasi-savas-karsiti-film-festivali-nde-ikinci-gun/\" target=\"_blank\" rel=\"noopener noreferrer\">Kıbrıslı Gazetesi, 14 Aralık tarihli ikinci gün haberi</a></li></ul>",
    "cover_image": "/editorial/2026-12-15/baraka-kisa-film-gecesi-15-aralik-2026.webp",
    "published_at": "2026-12-15T09:05:11+02:00"
  }),
  editorial({
    "slug": "ktsyd-basketbol-kupasi-2026",
    "title": "KTSYD Kupası’nda yarı finaller UKÜ’de, finaller Lefkoşa’da",
    "seo_title": "KTSYD Basketbol Kupası 20 ve 23 Aralık maç programı",
    "excerpt": "Mağusa Canbulat, Soyer Spor’u 84–68 yenerek yarı finale çıktı. KTSYD Basketbol Kupası’nda değişen salonlar, eşleşmeler ve Kıbrıs ile Türkiye saatleri.",
    "category": "Spor",
    "cover_alt": "Kapalı spor salonunda kırmızı çemberin hemen üzerindeki basketbol topu ve beyaz file",
    "original_source_url": "https://www.sporyeni.com/ktsyd-basketbol-kupasinda-yeni-takvim-belli-oldu-32795h.htm",
    "content": "<p>KTSYD Basketbol Kupası’nda üç yarı final <strong>20 Aralık Pazar günü UKÜ Spor Salonu’nda</strong> oynanacak. İki final içinse adres Lefkoşa Atatürk Spor Salonu, tarih <strong>23 Aralık Çarşamba</strong>.</p>\n<p><strong>19 Aralık güncellemesi.</strong> Elektrik kesintilerinin ardından maçların yeri ve takvimi değişti. İlk programda Güzelyurt’ta 22 Aralık’ta oynanacağı duyurulan finaller bir gün ileri alındı.</p>\n<h2>UKÜ’de ilk maç saat kaçta?</h2>\n<p>18 Aralık Cuma günü erkekler ön elemesinde Soyer Spor’u 84–68 yenen Mağusa Canbulat, pazar günü ilk maçta Soyer Gelişim’le karşılaşacak. Uluslararası Kıbrıs Üniversitesi Spor Salonu’nda günün son maçında kadınlar finaline çıkacak ikinci takım belli olacak.</p>\n<ul><li><strong>Kıbrıs 12.00, Türkiye 13.00</strong> · Soyer Gelişim – Mağusa Canbulat (erkekler)</li><li><strong>Kıbrıs 14.00, Türkiye 15.00</strong> · Kooperatif Merkez Bankası – Ada Eğitim (erkekler)</li><li><strong>Kıbrıs 16.00, Türkiye 17.00</strong> · Doğu Akdeniz Üniversitesi Tenis Kulübü – Ada Eğitim (kadınlar)</li></ul>\n<h2>23 Aralık’ta kupalar hangi maçlarla sahibini bulacak?</h2>\n<p>Kadınlarda kurayla doğrudan finale çıkan Mağusa Canbulat, pazar günkü yarı finalin galibiyle Kıbrıs saatiyle <strong>18.00’de</strong>, Türkiye saatiyle 19.00’da karşılaşacak.</p>\n<p>Erkeklerde iki yarı finalin kazananları aynı salonda Kıbrıs saatiyle <strong>20.00’de</strong>, Türkiye saatiyle 21.00’de sahaya çıkacak.</p>\n<p>Hafta sonunun diğer karşılaşmalarını <a href=\"/spor\">Ugavole spor sayfasında</a>, ada genelindeki programları <a href=\"/etkinlikler\">etkinlik takviminde</a> bulabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiştir ve temsilidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.sporyeni.com/ktsyd-basketbol-kupasinda-yeni-takvim-belli-oldu-32795h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Spor Yeni, güncellenen salonlar ve maç saatleri</a></li><li><a href=\"https://haberkibris.com/ktsyd-basketbol-kupasinda-yeni-takvim-belli-oldu-1430-2026-12-18.html\" target=\"_blank\" rel=\"noopener noreferrer\">Haber Kıbrıs, takvim değişikliği ve finaller</a></li><li><a href=\"https://sondakikakibris.com/haber/ktsyd-basketbol-kupasinda-magusa-canbulat-yari-finalde\" target=\"_blank\" rel=\"noopener noreferrer\">Son Dakika Kıbrıs, ön eleme sonucu ve pazar eşleşmeleri</a></li><li><a href=\"https://www.ktsyd.org/2026/12/18/ktsyd-basketbol-kupasi-yeniden-parkede\" target=\"_blank\" rel=\"noopener noreferrer\">KTSYD, değişiklik öncesindeki ilk program ve kura</a></li></ul>",
    "cover_image": "/editorial/2026-12-15/ktsyd-basketbol-kupasi-2026.webp",
    "published_at": "2026-12-15T09:05:11+02:00",
    "updated_at": "2026-12-19T09:06:23+02:00"
  }),
  editorial({
    "slug": "sila-usar-incirli-ankara-ziyareti-14-aralik-2026",
    "title": "İncirli, TDP ile ilk ön görüşmenin tarihini Ercan’da açıkladı",
    "seo_title": "İncirli’nin Ercan açıklaması ve Ankara ziyaretinin gündemi",
    "excerpt": "Sıla Usar İncirli, Ankara yolculuğu öncesi mali konularda neden beklemek istemediklerini ve 16 Aralık’ta TDP ile ön görüşme yapacaklarını anlattı.",
    "category": "Siyaset",
    "cover_alt": "Ercan ve Ankara arasındaki yolculuğu simgeleyen uçak illüstrasyonu",
    "original_source_url": "https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/16160",
    "content": "<p>CTP Genel Başkanı Sıla Usar İncirli, 14 Aralık Pazartesi günü Ercan Havalimanı’nda, koalisyon için ilk ön görüşmeyi <strong>16 Aralık Çarşamba günü Toplumcu Demokrasi Partisiyle (TDP)</strong> yapacaklarını açıkladı. Ankara’ya hareketinden önce gazetecilerin sorularını yanıtlayan İncirli, mali konularda bazı çalışmaların hükümet kurulana kadar bekleyemeyeceğini söyledi.</p>\n<h2>Ankara ziyaretinin gündeminde ne var?</h2>\n<p>İncirli, gelirlerle giderler arasındaki açığa ve 2027 bütçesinin henüz yasalaşmamasına dikkat çekti. Ankara programında Türkiye Cumhurbaşkanı Yardımcısı Cevdet Yılmaz’la mali ve ekonomik konuları görüşeceklerini, iki tarafın teknik ekiplerinin de ayrıntılar üzerinde çalışacağını belirtti.</p>\n<h2>Hükümet kurma süreci nasıl ilerleyecek?</h2>\n<p>İncirli, hükümeti kurma görevini resmen almadan da partilerle konuşmaya başlayacaklarını anlattı. TDP ile çarşamba günü yapılacağını duyurduğu toplantı, bu sürecin ilk adımı. <a href=\"/haber/kktc-6-aralik-2026-secimleri-sandik-saatleri\">6 Aralık seçimlerine ilişkin rehberde</a> seçimin nasıl yapıldığına dair ayrıntılar yer alıyor.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/16160\">Radyo Güven ve TAK · Ercan’daki basın toplantısı</a></li><li><a href=\"https://www.yeniduzen.com/mali-tablo-cok-agir-bir-dakikanin-bile-onemi-var-202731h.htm\">Yenidüzen · Ankara temaslarının mali gündemi</a></li><li><a href=\"https://www.kibristurk.com/incirli-ankara-ziyareti-oncesi-ercanda-basin-toplantisi-duzenledi\">Kıbrıs Türk · TDP ile ön görüşme takvimi</a></li></ul>\n<p><em>Kapak görseli temsili bir çizimdir.</em></p>",
    "cover_image": "/editorial/2026-12-14/sila-usar-incirli-ankara-ziyareti-14-aralik-2026.webp",
    "published_at": "2026-12-14T09:00:22+02:00",
    "updated_at": "2026-12-14T20:01:29+02:00"
  }),
  editorial({
    "slug": "girne-kazi-gocmesi-imo-incelemesi",
    "title": "Girne’deki kazı göçmesi için İMO incelemeye başladı",
    "seo_title": "Girne kazı göçmesi: İMO komitesi incelemeye başladı",
    "excerpt": "Girne’de 7 Aralık’ta meydana gelen derin kazı ve iksa göçmesinin nedenlerini üç kişilik İnşaat Mühendisleri Odası komitesi araştırıyor.",
    "category": "Gündem",
    "cover_alt": "Kazı ve destek duvarını simgeleyen temsili teknik çizim",
    "original_source_url": "https://tak.gov.ct.tr/haber-detay/girnedeki-gocme-icin-kurulan-imo-komitesi-calismaya-basladi-13-12-2026",
    "content": "<p>Girne’de 7 Aralık’ta meydana gelen derin kazı ve iksa göçmesini araştırmak üzere kurulan üç kişilik İnşaat Mühendisleri Odası (İMO) komitesi çalışmaya başladı. Türk Ajansı Kıbrıs, komitenin göreve başladığını 13 Aralık’ta bildirdi. Göçmenin nedeni hakkında kesinleşmiş bir sonuç henüz açıklanmadı.</p>\n<h2>İksa nedir?</h2>\n<p>İksa, bir kazının kenarındaki toprağı yerinde tutmak ve kazı çevresini desteklemek için kullanılan sistemin adı. Duyurudaki “iksa göçmesi” bu destek yapısıyla ilgili bir olay bildiriyor; sistemin neden göçtüğünü ya da sorumluluğun kimde olduğunu tek başına göstermiyor.</p>\n<h2>Komite hangi sorulara yanıt arayacak?</h2>\n<p>İlk toplantısını 11 Aralık Cuma günü yapan komite, zeminin nasıl araştırıldığını ve kazı sırasında sahanın nasıl denetlendiğini inceleyecek. Kazı duvarını zemine bağlayan geçici ankrajların ne kadar süreyle kullanılmak üzere tasarlandığı da inceleme kapsamında.</p>\n<p>İMO, bulguları kamuoyuyla paylaşacağını duyurdu. İncelemeye ilişkin yeni açıklamaları <a href=\"/haberler\">Ugavole haber akışında</a> takip edebilirsiniz.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://tak.gov.ct.tr/haber-detay/girnedeki-gocme-icin-kurulan-imo-komitesi-calismaya-basladi-13-12-2026\">Türk Ajansı Kıbrıs · İMO komitesinin çalışmaları</a></li><li><a href=\"https://bugunkibris.com/girnedeki-derin-kazi-gocmesini-arastiracak-uzman-komite-calismalarina-basladi/\">Bugün Kıbrıs · İlk toplantı ve teknik incelemenin kapsamı</a></li></ul>\n<p><em>Kapak görseli temsili bir çizimdir.</em></p>",
    "cover_image": "/editorial/2026-12-14/girne-kazi-gocmesi-imo-incelemesi.webp",
    "published_at": "2026-12-14T09:00:22+02:00",
    "updated_at": "2026-12-14T09:08:35+02:00"
  }),
  editorial({
    "slug": "kktc-telekom-son-odeme-14-aralik-2026",
    "title": "Telekom’da eski borçlar için son ödeme günü 14 Aralık",
    "seo_title": "KKTC Telekom son ödeme günü: Hangi aboneler etkileniyor?",
    "excerpt": "Telekomünikasyon Dairesi abonelerinin 31 Ekim 2026’ya kadar olan açık borçları için son ödeme günü 14 Aralık. Duyuru yalnız borçlu aboneleri kapsıyor.",
    "category": "Gündem",
    "cover_alt": "Telefon ve fatura simgelerinden oluşan temsili illüstrasyon",
    "original_source_url": "https://telekom.gov.ct.tr/Announcements/Detail/4",
    "content": "<p>KKTC Telekomünikasyon Dairesi abonelerinin 31 Ekim 2026’ya kadar biriken borçlarını kapatması için son gün <strong>14 Aralık Pazartesi</strong>. Dairenin 27 Kasım’da yayımladığı duyuruya göre, belirtilen döneme ait açık hesabı bulunan ve ödeme yapmayan abonelerin ses, veri ve internet hizmetleri kesilecek.</p>\n<h2>Hizmet kesintisi ile hat iptali arasındaki fark ne?</h2>\n<p>31 Ekim sonuna kadar biriken borçlar için duyurulan işlem hizmet kesintisi. Daire kesinti için saat vermedi. Duyuru yalnızca Telekomünikasyon Dairesi abonelerini kapsıyor.</p>\n<p>Hat iptali içinse ayrı bir tarih ve borç süresi var. Daire, Kasım 2025 sonu itibarıyla 12 fatura dönemini aşan borcu bulunan abonelerin hatlarını iptal edeceğini ve aboneliklerini sonlandıracağını bildirdi.</p>\n<h2>Ödeme nereden yapılabilir?</h2>\n<p>Ödemeler Dairenin muhasebe gişelerinden veya anlaşmalı bankalardan yapılabiliyor. Hesabıyla ilgili bilgi almak isteyenler resmî duyurunun altındaki Lefkoşa, Girne, Gazimağusa ve Güzelyurt birimlerinin telefonlarına ulaşabilir.</p>\n<p>Diğer yerel duyuruları <a href=\"/haberler\">Ugavole haber akışında</a> takip edebilirsiniz.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://telekom.gov.ct.tr/Announcements/Detail/4\">Telekomünikasyon Dairesi · Ödeme koşulları ve ilçe telefonları</a></li><li><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/15858\">Radyo Güven · 31 Ekim’e kadarki borçlar için son tarih</a></li></ul>\n<p><em>Kapak görseli temsili bir çizimdir.</em></p>",
    "cover_image": "/editorial/2026-12-14/kktc-telekom-son-odeme-14-aralik-2026.webp",
    "published_at": "2026-12-14T09:00:22+02:00",
    "updated_at": "2026-12-14T09:08:35+02:00"
  }),
  editorial({
    "slug": "kktc-hava-durumu-14-aralik-2026",
    "title": "Kuzey Kıbrıs’ta 14 Aralık hava durumu: Yer yer sağanak bekleniyor",
    "seo_title": "14 Aralık 2026 KKTC hava durumu: Yağış ne zaman?",
    "excerpt": "14 Aralık Pazartesi Kuzey Kıbrıs’ta yer yer sağanak bekleniyor. En yüksek sıcaklık kıyılarda ve iç kesimlerde 17–18 derece civarında olacak.",
    "category": "Gündem",
    "cover_alt": "Bulut ve yağmur simgeleriyle hazırlanmış hava illüstrasyonu",
    "original_source_url": "https://www.mykibris.com/kktc/haber/hava-saganak-yagmurlu-ruzgar-firtinamsi-esecek-78438",
    "content": "<p>Kuzey Kıbrıs’ta 14 Aralık Pazartesi yer yer sağanak ve gök gürültülü sağanak bekleniyor. Meteoroloji Dairesinin sabah tahmininde yağış için kesin bir başlangıç saati verilmiyor.</p>\n<h2>Sıcaklık kaç derece olacak?</h2>\n<p>En yüksek sıcaklığın kıyılarda ve iç kesimlerde 17–18 derece civarında kalması bekleniyor. Kuzeyden ve doğudan esecek rüzgârın zaman zaman kuvvetleneceği tahmin ediliyor.</p>\n<h2>Karpaz ve kuzey sahili için geceki uyarı sürüyor mu?</h2>\n<p>Karpaz ve kuzey sahili için 13 Aralık Pazar saat 16.00’da başlayan kuvvetli yağış uyarısı, 14 Aralık Pazartesi Kıbrıs saatiyle 06.00’da sona erdi. Taurus ve Delta deniz bölgeleri için pazar saat 18.00’de başlayan fırtına uyarısı da aynı saatte bitti.</p>\n<p>Günlük sağanak tahmini ise pazartesi için geçerli. Gazimağusa’da <a href=\"/haber/aksa-super-lig-14-hafta-mac-programi-2026\">Dumlupınar–Değirmenlik maçına</a> gidecekler, yola çıkmadan önce <a href=\"/guncel/hava-durumu\">şehir bazlı hava tahminini</a> kontrol edebilir.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.mykibris.com/kktc/haber/hava-saganak-yagmurlu-ruzgar-firtinamsi-esecek-78438\">MyKıbrıs · 14 Aralık sabah tahmini</a></li><li><a href=\"https://www.yeniduzen.com/meteorolojiden-kuvvetli-yagis-ve-denizde-firtina-uyarisi-202688h.htm\">Yenidüzen · Kara ve deniz uyarılarının geçerlilik saatleri</a></li><li><a href=\"https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/16146\">Radyo Güven · 13 Aralık tarihli uyarılar</a></li></ul>\n<p><em>Kapak görseli temsili bir çizimdir.</em></p>",
    "cover_image": "/editorial/2026-12-14/kktc-hava-durumu-14-aralik-2026.webp",
    "published_at": "2026-12-14T09:00:22+02:00",
    "updated_at": "2026-12-14T09:08:35+02:00"
  }),
  editorial({
    "slug": "karpaz-kuvvetli-yagis-13-aralik-2026",
    "title": "Karpaz ve kuzey sahilinde kuvvetli yağış bekleniyor",
    "seo_title": "Karpaz ve kuzey sahilinde yağış uyarısı kaçta başlıyor?",
    "excerpt": "Karpaz ve kuzey sahili için 13 Aralık saat 16.00’dan 14 Aralık 06.00’ya kadar yer yer kuvvetli yağış beklentisi var. Denizde fırtına uyarısı 18.00’de başlıyor.",
    "category": "Gündem",
    "cover_alt": "Zeytin ağacının arkasında denize doğru inen yağmur bulutları ve Karpaz kıyısını betimleyen temsili çizim",
    "original_source_url": "https://www.kibrisgercek.com/meteorolojiden-kuvvetli-yagis-ve-sel-uyarisi",
    "content": "<p>Karpaz ve kuzey sahilinde <strong>13 Aralık Pazar saat 16.00’dan 14 Aralık Pazartesi saat 06.00’ya kadar</strong> yer yer kuvvetli sağanak bekleniyor. Meteoroloji Dairesinin pazar sabahı yayımladığı uyarıya göre bu sürede bazı noktalara metrekare başına 21 ila 50 kilogram yağış düşebilir.</p>\n<h2>Yağış nerede kuvvetlenecek?</h2>\n<p>Daire, bölge genelinde sağanak ve gök gürültülü sağanak öngörüyor. Saat 06.24’te yayımlanan 46 numaralı uyarıda yağışın özellikle kuzey kıyısı ile Karpaz’da kuvvetlenebileceği belirtiliyor. Verilen miktar, 14 saatlik uyarı süresince yerel olarak beklenen toplam yağışı ifade ediyor.</p>\n<p>Meteoroloji, sel ve taşkın riskinin yanı sıra dolu, yıldırım ve yağış sırasında kuvvetli rüzgâra karşı tedbir çağrısı yaptı. Sabah saatlerinde bu uyarıyla bağlantılı bir taşkın ya da yol kapanması teyit edilemedi.</p>\n<h2>Denizde fırtına uyarısı ne zaman başlıyor?</h2>\n<p>Taurus ve Delta deniz bölgeleri için ayrı bir uyarı var. Başlangıç saati, karadaki yağış uyarısından iki saat sonra, <strong>pazar 18.00</strong>. Güney ve batı yönlerinden esen rüzgârın kuzey ve batıya dönerek 8 kuvvetinde fırtınaya ulaşması bekleniyor.</p>\n<p>İki uyarının da bitişi Kıbrıs saatiyle pazartesi 06.00. İlçe merkezlerindeki sıcaklık ve yağış tahminlerini <a href=\"/guncel/hava-durumu\">Kıbrıs hava durumu sayfasında</a> şehir şehir görebilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiş temsili bir çizimdir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"http://kktcmeteor.org/ihbar/yagis\">Meteoroloji Dairesi · 46 numaralı yağış uyarısı</a></li><li><a href=\"http://kktcmeteor.org/ihbar/ruzgar\">Meteoroloji Dairesi · 23 numaralı deniz uyarısı</a></li><li><a href=\"https://www.kibrisgercek.com/meteorolojiden-kuvvetli-yagis-ve-sel-uyarisi\">Kıbrıs Gerçek · kuzey sahili ve Karpaz için yağış miktarı</a></li><li><a href=\"https://www.gundemkibris.com/meteorolojiden-firtina-uyarisi-4\">Gündem Kıbrıs · Taurus ve Delta’da fırtına beklentisi</a></li></ul>",
    "cover_image": "/editorial/2026-12-13/karpaz-kuvvetli-yagis-13-aralik-2026.webp",
    "published_at": "2026-12-13T09:07:16+02:00"
  }),
  editorial({
    "slug": "grup-210-lefkosa-tatlisu-2026",
    "title": "Grup 210 Lefkoşa ve Tatlısu’da sahneye çıkıyor",
    "seo_title": "Grup 210 Lefkoşa ve Tatlısu konserleri kaç TL?",
    "excerpt": "Grup 210, 18 Aralık’ta Lefkoşa’da, 19 Aralık’ta Tatlısu’da çalacak. Cafe’s Akustik’te giriş 550 TL. Zambak Tatil Köyü’nde yemekli ve konaklamalı paketler var.",
    "category": "Magazin",
    "cover_alt": "Kırmızı sahne ışıklarında elektro gitar, arkada davul seti ve solda begonvillerle temsili konser sahnesi",
    "original_source_url": "https://kibrisbiletcim.com/tr/etkinlikler/grup-210-cafes-akustik",
    "content": "<p>Grup 210’u <strong>18 Aralık Cuma Lefkoşa’da</strong> dinlemek isteyenler için Cafe’s Akustik’te giriş 550 TL. Grubun ertesi akşam Tatlısu’daki Zambak Tatil Köyü’nde vereceği konserde ise bilet fiyatına yemek de dahil ve seçenekler 2.750 TL’den başlıyor.</p>\n<h2>Cuma akşamı Lefkoşa’da konser saat kaçta?</h2>\n<p>Haydar Aliyev Caddesi üzerindeki Cafe’s Akustik’te konser Kıbrıs saatiyle <strong>21.00’de</strong> başlayacak. Kıbrıs Biletcim bu gece için tek bir standart giriş bileti listeliyor. Mekânın haritası da Lefkoşa konserinin bilet sayfasında.</p>\n<h2>Tatlısu’da iki paket arasındaki fark ne?</h2>\n<p>19 Aralık Cumartesi günü Zambak Tatil Köyü’ndeki program, Lefkoşa’daki konserden bir saat erken, <strong>20.00’de</strong> başlayacak. Tatlısu’daki gece için gişede iki seçenek var.</p>\n<ul><li><strong>2.750 TL</strong> ödeyenler konsere katılıp sabit menüden yararlanabiliyor.</li><li><strong>5.500 TL’lik</strong> pakette konser ve sabit menüye tesiste konaklama da ekleniyor. Gişe bu seçenek için kontenjanın sınırlı olduğunu belirtiyor.</li></ul>\n<p>İki gecenin satış ekranı ayrı. Bileti alırken tarih kadar mekân adına da bakmakta fayda var. Gişenin her iki konser için yayımladığı koşullara göre biletlerde iptal, iade ve değişiklik yapılmıyor.</p>\n<p>Elektronik bilet e-posta ve kısa mesajla geliyor. Girişte telefondan göstermek yeterli. Hafta sonunun diğer konserlerini <a href=\"/etkinlikler\">Kıbrıs etkinlik takviminde</a> gün gün bulabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiş temsili bir çizimdir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://kibrisbiletcim.com/tr/etkinlikler/grup-210-cafes-akustik\">Kıbrıs Biletcim · Lefkoşa seansı ve standart giriş</a></li><li><a href=\"https://kibrisbiletcim.com/tr/etkinlikler/grup-210-zambak-tatil-koyu\">Kıbrıs Biletcim · Tatlısu seansı ve paket seçimi</a></li><li><a href=\"https://bilettakvimi.com/lefkosa/grup-210-cafe-s-akustik-18-aralik-2026\">Bilet Takvimi · Lefkoşa seansı</a></li></ul>",
    "cover_image": "/editorial/2026-12-13/grup-210-lefkosa-tatlisu-2026.webp",
    "published_at": "2026-12-13T09:07:15+02:00"
  }),
  editorial({
    "slug": "kibris-mevlana-anma-programi-14-17-aralik-2026",
    "title": "Girne’den Lefkoşa’ya dört günde dört ücretsiz sema buluşması",
    "seo_title": "Kıbrıs Mevlânâ Anma Programı | 14–17 Aralık 2026",
    "excerpt": "Mevlânâ’yı anma programı 14 Aralık’ta Girne’de başlayacak, 17 Aralık’ta Lefkoşa Mevlevihanesi’nde bitecek. Dört ücretsiz etkinliğin saatleri ve yerleri.",
    "category": "Kültür",
    "cover_alt": "Taş kemerin altında beyaz tennuresi açılmış bir semazenin lacivert ve toprak tonlarında temsili çizimi",
    "original_source_url": "https://www.evkaf.org/mevl-n-nin-vuslatinin-753-yilinda-tasavvuf-ve-sema-bulusmasi/",
    "content": "<p>Lefkoşa Mevlevihanesi’nde sema törenini izlemek isteyenler için tarih <strong>17 Aralık Perşembe, saat 19.00</strong>. Bu tören, Mevlânâ Celâleddîn-i Rûmî’nin vefatının 753. yılı için Kuzey Kıbrıs’ta düzenlenen dört günlük programı kapatacak. İlk buluşma ise üç gün önce Girne’de. Lefkoşa Yunus Emre Enstitüsünün 11 Aralık’ta basına aktardığı programa göre dört etkinliğin tamamı halka açık ve ücretsiz.</p>\n<h2>Hangi gün, hangi şehirde?</h2>\n<ul><li><strong>14 Aralık Pazartesi, 16.00 — Girne.</strong> İlk tasavvuf müziği dinletisi ve sema gösterisi Uluslararası Final Üniversitesi’nde.</li><li><strong>15 Aralık Salı, 18.30 — Güzelyurt.</strong> İkinci durak, Kalkanlı’daki ODTÜ Kuzey Kıbrıs Kampüsü.</li><li><strong>16 Aralık Çarşamba, 19.00 — Gazimağusa.</strong> Doğu Akdeniz Üniversitesi programı Mustafa Afşin Ersoy Salonu’nda ağırlayacak.</li><li><strong>17 Aralık Perşembe, 19.00 — Lefkoşa.</strong> Şeb-i Arûs töreni Surlariçi’ndeki Lefkoşa Mevlevihanesi’nde düzenlenecek.</li></ul>\n<p>Tüm saatler Kıbrıs yerel saatiyle. Öğleden sonraki açılışa yetişemeyenler için ilk akşam programı salı günü Kalkanlı’da.</p>\n<h2>Lefkoşa Mevlevihanesi nerede?</h2>\n<p>Mevlevihane, Lefkoşa surlarının içinde, Girne Kapısı’nın hemen ilerisinde. Eski Eserler ve Müzeler Dairesine göre 17. yüzyılın başında kurulan tekkeden bugüne semahane ile türbe bölümleri ulaştı. Yapı, 1963’te müze olarak ziyarete açıldı. Restorasyonun ardından Mayıs 2025’te yeniden ziyaretçi kabul etmeye başladı.</p>\n<p>Semahanenin içinde müzisyenler için ayrılmış bir bölüm var. Güneydeki kapı, Girne Caddesi boyunca uzanan altı kubbeli türbeye açılıyor.</p>\n<p>Programı Lefkoşa Yunus Emre Enstitüsü, Kıbrıs Vakıflar İdaresi ve Türkiye Maarif Vakfının KKTC temsilciliği birlikte düzenliyor. Konuklar arasında Türkiye Kültür ve Turizm Bakanlığı Güzel Sanatlar Genel Müdürlüğü sanatçıları bulunuyor. Salonla veya katılımla ilgili ayrıntı sormak isteyenler enstitüye <strong>0392 227 31 79</strong> numarasından ulaşabilir. Aynı tarihlerdeki diğer etkinlikler için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> bakabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla üretilmiş temsili bir çizimdir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.evkaf.org/mevl-n-nin-vuslatinin-753-yilinda-tasavvuf-ve-sema-bulusmasi/\">Kıbrıs Vakıflar İdaresi · dört günlük program ve afiş</a></li><li><a href=\"https://www.tak.gov.ct.tr/haber-detay/mevlanayi-anma-etkinlikleri-pazartesi-gunu-basliyor-1\">Türk Ajansı Kıbrıs · 11 Aralık duyurusu</a></li><li><a href=\"https://www.havadiskibris.com/mevlanayi-anma-etkinlikleri-pazartesi-gunu-basliyor/\">Havadis · katılım koşulları ve enstitünün açıklaması</a></li><li><a href=\"https://eemd.gov.ct.tr/M%C3%9CZE-VE-%C3%96REN-YERLER%C4%B0/Lefko%C5%9Fa-B%C3%B6lgesi/Mevlevi-M%C3%BCzesi\">Eski Eserler ve Müzeler Dairesi · Lefkoşa Mevlevi Müzesi</a></li></ul>",
    "cover_image": "/editorial/2026-12-13/kibris-mevlana-anma-programi-14-17-aralik-2026.webp",
    "published_at": "2026-12-13T09:07:14+02:00"
  }),
  editorial({
    "slug": "girne-resq-rally-2026",
    "title": "Girne Kale Arkası’nda paramedik öğrencileri yarışıyor",
    "seo_title": "Girne ResQ Rally 2026 saat kaçta, nerede izlenir?",
    "excerpt": "Girne Kale Arkası’ndaki ResQ Rally 12 Aralık’ta 20.00’ye kadar halka açık. Paramedik öğrencilerinin yarışacağı parkurlar ve DJ Beste’nin sahne saati.",
    "category": "Yaşam",
    "cover_alt": "Deniz kenarındaki simülasyon parkuruna kırmızı çantayla yürüyen üç paramedik öğrencisinin temsili çizimi",
    "original_source_url": "https://www.girnebelediyesi.com/resq-rally-2026-12-aralikta-girne-kale-arkasinda-gerceklestirilecek/",
    "content": "<p>Girne Kale Arkası’nda 12 Aralık Cumartesi günü üniversitelerin paramedik öğrencileri <strong>ResQ Rally 2026</strong> için yarışıyor. Girne Belediyesi’nin ev sahipliğindeki etkinlik saat <strong>20.00’ye kadar</strong> sürecek ve izlemek isteyen herkese açık.</p>\n<h2>Parkurlarda neler canlandırılacak?</h2>\n<p>Burada “ralli” adını taşıyan yarışın konusu, hastaneye varmadan önce geçen dakikalar. Öğrenciler bir parkurda kalbi duran bir hastaya müdahaleyi, bir başkasında birden fazla kişinin yaralandığı bir trafik kazasını canlandıracak. Programda hastayı güvenli biçimde taşıma da var.</p>\n<p>Senaryolar hem çocuk hem de yetişkin hastalar için hazırlandı. Seyircinin takip edebileceği ayrıntılardan biri, süre işlerken ekibin birden fazla işi nasıl paylaştığı. Belediye, her parkurun başlama saatini ayrı ayrı açıklamadı.</p>\n<h2>DJ Beste saat kaçta sahne alacak?</h2>\n<p>Belediyenin 08.00–20.00 arasına yayılan programında <strong>DJ Beste’nin performansı saat 15.00’te</strong>. Müzik için uğrayacakların da gideceği yer Kale Arkası. Verilen saatler Kıbrıs saati.</p>\n<p>Girne’de pazar günü için de bir plan arıyorsanız <a href=\"/haber/girne-acik-pazar-yilbasi-soleni-2026\">13 Aralık’ta Açık Pazar’da düzenlenecek yılbaşı şöleninin programına</a> ya da <a href=\"/etkinlikler#hafta-sonu\">hafta sonu etkinlik takvimine</a> bakabilirsiniz.</p>\n<p><em>Kapak, yarışma parkurunu anlatan temsili bir çizimdir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.girnebelediyesi.com/resq-rally-2026-12-aralikta-girne-kale-arkasinda-gerceklestirilecek/\">Girne Belediyesi’nin 7 Aralık tarihli ResQ Rally programı</a></li><li><a href=\"https://www.kibristurk.com/resq-rally-2026-cumartesi-gunu-girnede\">Kıbrıs Türk’ün yarışma parkurları ve müzik programı haberi</a></li></ul>",
    "published_at": "2026-12-12T09:04:42+02:00",
    "cover_image": "/editorial/2026-12-12/girne-resq-rally-2026.webp"
  }),
  editorial({
    "slug": "lefkosa-belediye-tiyatrosu-aralik-2026",
    "title": "Lefkoşa Belediye Tiyatrosu’nda Yanlışlık ve Bir İhtimal Kabare hangi günler sahnede?",
    "seo_title": "Lefkoşa Belediye Tiyatrosu | 18 ve 21 Aralık oyunları",
    "excerpt": "Kızılbaş’ta 18 Aralık’ta Yanlışlık, 21 Aralık’ta Bir İhtimal Kabare sahnede. İki oyunun bilet fiyatı, konusu ve KTÖS üyelerine ayrılan seans.",
    "category": "Kültür",
    "cover_alt": "Kırmızı perdeler arasında iki ayrı ışıkla aydınlanan sandalye ve eski tip sahne mikrofonunun temsili çizimi",
    "original_source_url": "https://www.gisekibris.com/organizasyon-sirketleri/ltb",
    "content": "<p>Lefkoşa Belediye Tiyatrosu’nun Kızılbaş Sahnesi’nde <strong>18 Aralık Cuma akşamı Yanlışlık</strong>, <strong>21 Aralık Pazartesi akşamı Bir İhtimal Kabare</strong> oynanacak. İki gösteri de Kıbrıs saatiyle 20.00’de başlıyor ve Gişe Kıbrıs her biri için 210 TL bilet fiyatı gösteriyor.</p>\n<h2>Bir İhtimal Kabare için hangi pazartesi?</h2>\n<p>Gişe takviminde birbirini izleyen iki pazartesi görünse de arada önemli bir fark var. Lefkoşa Türk Belediyesi’nin 10 Aralık’ta duyurduğu programa göre <strong>14 Aralık gösterimi KTÖS üyelerine ayrıldı</strong>. Oyunu izlemek isteyen diğer seyirciler için belediyenin işaret ettiği tarih <a href=\"https://www.gisekibris.com/etkinlikler/bir-ihtimal-kabare-21-aralik\">21 Aralık seansı</a>.</p>\n<p>Aliye Ummanel’in yazıp yönettiği oyun, 1958 ile 1963 arasındaki Lefkoşa’yı bir kabarenin içinden anlatıyor. Dışarıda şehrin tarihi yön değiştirirken içerideki insanlar aynı sahnede kalmanın yolunu arıyor. Ersen Sururi’nin oyun için bestelediği müziklere Osman Ateş’in koreografisi eşlik ediyor.</p>\n<h2>Cuma akşamı sahnede nasıl bir hikâye var?</h2>\n<p>Albert Camus’nün <a href=\"https://www.gisekibris.com/etkinlikler/yanlislik-18-aralik\">18 Aralık’ta sahnelenecek Yanlışlık</a> oyununda mekân, bir anne ile kızının işlettiği otel. İkili, yalnız gelen varlıklı konukları öldürüp paralarını alıyor. Yıllar önce evden ayrılan oğul geri dönünce aile aynı çatı altında yeniden bir araya geliyor.</p>\n<p>Ayberk Erkay’ın Türkçeye çevirdiği oyunu Nehir Demirel yönetiyor. Aralık tarihlerini kaçıracaklar için gişenin ocak listesinde de iki seçenek var. Yanlışlık 8 Ocak Cuma, Bir İhtimal Kabare 11 Ocak Pazartesi günü saat 20.00’de görünüyor.</p>\n<p>Seans ve koltuk seçimi için <a href=\"https://www.gisekibris.com/organizasyon-sirketleri/ltb\">Lefkoşa Türk Belediyesi’nin güncel gişe listesine</a> bakabilirsiniz. Aynı akşama başka bir plan ekleyecekseniz <a href=\"/etkinlikler\">Kıbrıs etkinlik takviminde</a> tarih ve mekânı karşılaştırabilirsiniz.</p>\n<p><em>Kapaktaki sahne temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://ahbapgazetesi.com/2026/12/hm-03e716703ff4b3dcd04bb736/\">Belediyenin 14 ve 21 Aralık ayrımını açıkladığı TAK haberi</a></li><li><a href=\"https://www.gisekibris.com/organizasyon-sirketleri/ltb\">Gişe Kıbrıs’ta oyun tarihleri ve bilet fiyatları</a></li></ul>",
    "published_at": "2026-12-12T09:04:41+02:00",
    "cover_image": "/editorial/2026-12-12/lefkosa-belediye-tiyatrosu-aralik-2026.webp"
  }),
  editorial({
    "slug": "baf-statos-tarhana-atolyesi-2026",
    "title": "Baf’ın dağ köyünde cumartesi pekmezli bisküvi, pazar tarhana",
    "seo_title": "Baf’ta Statos köyünün tarhana ve bisküvi atölyeleri",
    "excerpt": "Statos–Agios Fotios’ta 12 Aralık’ta üzüm pekmezli bisküvi, 13 Aralık’ta tarhana yapılacak. Atölyelerin saatleri ve köyün hafta sonu programı.",
    "category": "Yemek",
    "cover_alt": "Hasır tepside Kıbrıs tarhanası, yanında halka bisküviler ve küçük bir kâsede üzüm pekmeziyle hazırlanmış temsili sofra",
    "original_source_url": "https://www.visitcyprus.com/wp-content/uploads/2026/11/statos-christmas-villages-2026-2027_en.pdf#page=9",
    "content": "<p>Baf’a yaklaşık 31 kilometre uzaklıktaki <strong>Statos–Agios Fotios</strong> köyünde 12 Aralık Cumartesi üzüm pekmezli bisküvi, 13 Aralık Pazar ise Kıbrıs tarhanası yapılacak. Hafta sonunun iki mutfak atölyesi de yerel saatle <strong>11.30’da başlayıp 13.30’da bitecek</strong>.</p>\n<h2>Tarhana yapımını görmek için ne zaman gitmeli?</h2>\n<p>Pazar günü Noel köyü saat 10.00’da açılıyor. Panayiota Themistokleous’un <a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/11/statos-christmas-villages-2026-2027_en.pdf#page=9\">tarhana atölyesi</a> açılıştan bir buçuk saat sonra başlayacak. Öğleden sonra gidenler koroya ve konsere yetişebilir, fakat tarhana yapımını kaçırır.</p>\n<p>Kıbrıs tarhanasının iki temel malzemesi kırık buğday ve ekşitilmiş süt. Adanın turizm dairesinin yayımladığı <a href=\"https://www.visitcyprus.com/discover-cyprus/food-drink/local-recipes/trachanas-soup-cracked-wheat/\">tarhana çorbası tarifinde</a> tencereye hellim de giriyor. Köy programında ise atölyenin konusu tarhananın hazırlanışı. Çorba ikramına ilişkin bir bilgi yer almıyor.</p>\n<h2>Cumartesi mi, pazar mı?</h2>\n<p><strong>12 Aralık Cumartesi</strong> köy 11.00–20.00 arasında açık. Dimitra’nın <a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/11/statos-christmas-villages-2026-2027_en.pdf#page=8\">üzüm pekmezli bisküvi atölyesi</a> kapılar açıldıktan yarım saat sonra başlıyor. Ardından 14.00’te Geroskipou’dan halk dansları topluluğu sahneye çıkacak. Saat 14.30’da Savvas Ignatiou’nun piyano programı var.</p>\n<p><strong>13 Aralık Pazar</strong> kapanış bir saat erken, 19.00’da. Tarhanadan sonra köyde kalacaklar için 15.00’te Akamas Belediyesi korosu, 17.00’de Marilena Charalambous’un konseri var. Konser 18.30’da sona erecek.</p>\n<p>Bu hafta sonu köyleri karşılaştırmak için <a href=\"/haber/kibris-noel-koyleri-2026-takvimi\">Kıbrıs’ın dokuz Noel köyü rehberine</a>, adanın iki tarafındaki diğer programlar için <a href=\"/etkinlikler#hafta-sonu\">hafta sonu takvimine</a> bakabilirsiniz.</p>\n<p><em>Kapaktaki tarhana ve bisküvi sofrası temsili bir görseldir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.statos-agiosphotios.org/christougenniatiko-chorio-statou-agiou-fotiou/\">Statos–Agios Fotios Köy Konseyi’nin ziyaret saatleri</a></li><li><a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/11/statos-christmas-villages-2026-2027_en.pdf#page=9\">Visit Cyprus’un tarihli atölye ve konser programı, 8 ve 9. sayfalar</a></li></ul>",
    "published_at": "2026-12-12T09:04:40+02:00",
    "cover_image": "/editorial/2026-12-12/baf-statos-tarhana-atolyesi-2026.webp"
  }),
  editorial({
    "slug": "ercan-havalimani-otobus-saatleri-kibhas",
    "title": "Ercan Havalimanı’ndan şehre nasıl gidilir? KIBHAS servis rehberi",
    "seo_title": "Ercan Havalimanı Otobüs Saatleri: KIBHAS Servis Rehberi",
    "excerpt": "Ercan’dan Lefkoşa, Girne, Mağusa, Güzelyurt ve Lefke’ye KIBHAS servisi. Güncel seferi, bilet ücretini ve ineceğin durağı nasıl kontrol edeceğini öğren.",
    "category": "Gezi",
    "cover_alt": "Kıbrıs’ta havalimanı servisini anlatan temsili sarı otobüs çizimi",
    "original_source_url": "https://kibhas.org/",
    "cover_image": "/editorial/2026-12-11/ercan-havalimani-otobus-saatleri-kibhas.webp",
    "content": "<p>Ercan’a indiysen <a href=\"https://kibhas.org/\">KIBHAS sefer ekranında</a> “Nereden” alanında <strong>Ercan Havalimanı</strong> seçeneğini, “Nereye” alanında gideceğin bölgeyi seç. Uçağa yetişeceksen yönü tersine çevirip varış noktası olarak Ercan’ı seç.</p>\n<h2>Girne, Lefkoşa, İskele ve Güzelyurt için hangi hattı seçmeli?</h2>\n<p>Şehirden havalimanına dönerken Girne ve Lefkoşa listede ayrı ayrı görünüyor. İskele’den yola çıkıyorsan <strong>Mağusa/İskele</strong>, Güzelyurt’tan çıkıyorsan <strong>Lefke/Güzelyurt</strong> seçeneğine bak.</p>\n<h2>Sefer saatini, bileti ve ücreti nereden öğrenirsin?</h2>\n<ol><li>Güzergâhı belirledikten sonra durağını ve yolculuk tarihini seç. Ardından “Saat” alanındaki kalkışlara bak.</li>\n<li><a href=\"https://play.google.com/store/apps/details?hl=tr&amp;id=com.nokosoft.kibhasmobil\">KIBHAS uygulamasından</a> durakları ve güncel ücreti kontrol et. Uygulamadan bilet de alabiliyorsun.</li>\n<li>Geç saatte iniyorsan veya tabloda istediğin sefer görünmüyorsa, yola çıkmadan <strong>0533 870 78 48</strong> numaralı Ercan KIBHAS ofisinden teyit al. <a href=\"https://www.ercanhavalimani.aero/tr/iletisim/bize-ulasin-iletisim\">Ercan Havalimanı iletişim rehberi</a></li></ol>\n<p>Son servise yetişmek için uçaktan inip bagajını alacağın süreyi de hesaba kat. Bir sonraki sefer yoksa havalimanının yolcu rehberinde <strong>24 saat taksi hizmeti</strong> belirtiliyor. Taksiye binmeden önce tam adresi söyleyip toplam ücreti sor. <a href=\"https://www.ercanhavalimani.aero/tr/yolcu-ziyaretci-rehberi\">Ercan Havalimanı yolcu rehberi</a></p>\n<h2>Şehre varınca yol bitmeyebilir</h2>\n<p>“Girne servisi” yazması, otelinin kapısında ineceğin anlamına gelmez. Konaklama Alsancak ya da Çatalköy tarafındaysa, uygulamadaki son durağı adresinle karşılaştır. Mağusa yönünde de son durakla İskele’de kalacağın yer arasındaki mesafeye bak. Şehir içindeki ikinci yolculuğun süresini ve ücretini baştan hesaba kat.</p>\n<p>Dönüşte de durağa son dakika gitme. KIBHAS, kapasite dolduğunda aracın tarifedeki saatten önce hareket edebileceğini belirtiyor. İşletmenin yayımladığı ücretsiz bagaj hakkı <strong>iki parça ve toplam 30 kg</strong>. Sınırı aşacaksan ek ücreti önce sor.</p>\n<p>Havalimanı dışında şehirler arasında devam edeceksen <a href=\"/haber/kibris-sehirlerarasi-otobus-saatleri\">Kıbrıs şehirlerarası otobüs saatleri rehberine</a> bak. Lefkoşa’da kalıyorsan <a href=\"/haber/lefkosada-bir-gun-surlarici-rotasi\">Surlariçi yürüyüş rotası</a> ilk günü planlamak için iyi bir başlangıç.</p>\n<p><em>Sefer ekranını 18 Aralık 2026’da, havalimanı bilgilerini 11 Aralık 2026’da kontrol ettik. Sefer saatini ve bilet ücretini yolculuk günü işletmeden teyit et.</em></p>",
    "published_at": "2026-12-11T08:48:05+00:00",
    "updated_at": "2026-12-18T09:17:14+02:00"
  }),
  editorial({
    "slug": "kibris-yeni-gecis-kapilari-haspolat-kiracikoy",
    "title": "Kıbrıs’ta iki yeni geçiş noktası için uzlaşı sağlandı",
    "seo_title": "Kıbrıs’ta Yeni Geçiş Kapıları | Haspolat ve Kiracıköy",
    "excerpt": "New York görüşmesinde Haspolat ve Kiracıköy–Gaziler–Eğlence güzergâhı için uzlaşı sağlandı. Açılış tarihi ve üç aylık takip süreci hakkında bilinenler.",
    "category": "Gündem",
    "cover_alt": "Kıbrıs’ın Mesarya Ovası’nı çağrıştıran bir manzarada kıvrılan iki kır yolu",
    "original_source_url": "https://news.rik.cy/article/2026/12/11/sumphonia-gia-atheenou-kai-mia-melia-sten-trimere/",
    "cover_image": "/editorial/2026-12-11/kibris-yeni-gecis-kapilari-haspolat-kiracikoy.webp",
    "content": "<p>Haspolat geçişi ile Kiracıköy’ü Gaziler üzerinden Eğlence’ye bağlayacak güzergâh için New York’ta uzlaşı sağlandı. Tufan Erhürman ile Nikos Hristodulidis, BM Genel Sekreteri António Guterres’le yaptıkları görüşmenin ardından kaydedilen ilerlemeyi üç ay içinde bildirmeyi kabul etti. İki nokta için de açılış tarihi açıklanmadı.</p>\n<h2>İki yeni geçiş noktası nerede?</h2>\n<p>İlk nokta, Lefkoşa’nın doğusundaki <strong>Haspolat (Mia Milia)</strong>. İkinci güzergâh ise <strong>Kiracıköy (Athienou), Gaziler (Pyroi) ve Eğlence’yi (Aglandjia)</strong> birbirine bağlayacak. New York’tan bildiren Cyprus Mail’e göre ikinci güzergâhın yaklaşık üç kilometresi BM kontrolündeki ara bölgeden geçecek. Guterres, bu kesimi BM misyonunun izleyeceğini belirtti.</p>\n<p>Güzergâhların Yunanca adları, haberlerde ve haritalarda farklı yazımlarla karşınıza çıkabilir. RİK iki yeni noktayı Mia Milia ve Athienou–Pyroi–Aglandjia adlarıyla aktardı. Türkçe yer adları, BM temsilcisinin kasımda sunduğu paketi haberleştiren Anadolu Ajansı’nın aktarımında da bu biçimde yer alıyor. Havadis’in haberine göre BM Genel Merkezi’ndeki üçlü görüşmeyi çalışma yemeği izledi. Görüşme New York’ta 10 Aralık akşamı yapılırken haberler Kıbrıs saatiyle 11 Aralık sabahı yayımlandı.</p>\n<h2>Üç ay içinde ne olacak?</h2>\n<p>RİK ve Cyprus Mail’in görüşme sonrası açıklamalardan aktardığı üç aylık süre, ilerlemenin raporlanması için. Guterres, tarafların uygulamanın sonraki adımlarını belirlemeyi kabul ettiğini söyledi. Kapıların hangi gün hizmete gireceği, çalışma saatleri ve bu güzergâhlarda uygulanacak geçiş düzeni hakkında görüşme çıkışında ayrıntı verilmedi. Kapsamlı Kıbrıs müzakerelerinin yeniden başlayacağı gün de belirlenmedi.</p>\n<h2>Kasımda duyurulan geçişler hangileriydi?</h2>\n<p>9 Kasım’daki buluşmanın ardından Erhürman’ın duyurduğu iki hat Akıncılar–Limya ve Kambo–Gemikonağı’ydı. Kasım açıklaması bu iki hattın eş zamanlı açılması konusunda anlaşmaya varıldığını belirtiyordu. New York haberinde geçen Haspolat ve Kiracıköy–Gaziler–Eğlence ise ayrı güzergâhlar. Yeni bir hattı günlük yolculuğunda kullanmayı düşünenler için takvim ve geçiş düzeni, uygulama duyurusuyla netleşecek. Mevcut Yeşil Hat geçişlerinin nasıl işlediğine dair arka planı <a href=\"/haber/kibris-schengen-son-durum\">Ugavole’nin Kıbrıs ve Schengen rehberinde</a> bulabilirsiniz.</p>\n<p><em>Kapak görseli temsili bir Kıbrıs manzarasıdır.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://news.rik.cy/article/2026/12/11/sumphonia-gia-atheenou-kai-mia-melia-sten-trimere/\">RİK · New York görüşmesi sonrası iki güzergâh ve üç aylık takip</a></li><li><a href=\"https://cyprus-mail.com/2026/12/11/leaders-agree-two-new-crossings-at-final-guterres-meeting\">Cyprus Mail · New York’tan görüşme haberi ve ara bölge ayrıntısı</a></li><li><a href=\"https://www.havadiskibris.com/uclu-gorusme-tamamlandi-calisma-yemegine-gecildi/\">Havadis · üçlü görüşme ve çalışma yemeği</a></li><li><a href=\"https://bugunkibris.com/erhurman-turkiye-ile-terminolojide-farkliliklarimiz-var-hareket-noktamiz-ayni/\">Bugün Kıbrıs · 9 Kasım’da duyurulan iki geçiş noktası</a></li><li><a href=\"https://www.haberler.com/amp/bm-temsilcisi-holguin-dort-gecis-noktali-pakete-20398789-haberi/\">Anadolu Ajansı · güzergâhların Türkçe ve Yunanca adları</a></li></ul>",
    "published_at": "2026-12-11T09:24:07+02:00"
  }),
  editorial({
    "slug": "kibris-deniz-ruzgar-uyarisi-11-aralik-2026",
    "title": "Kıbrıs’ta 11 Aralık deniz uyarısı batı ve güney kıyıları için",
    "seo_title": "Kıbrıs’ta deniz uyarısı | 11 Aralık 2026",
    "excerpt": "Kıbrıs’ta 11 Aralık saat 09.00–18.00 arasında batı ve güney kıyı açıklarında 6 Beaufort rüzgâr bekleniyor. 45 numaralı deniz uyarısının ayrıntıları.",
    "category": "Gündem",
    "cover_alt": "Kıbrıs’ın batı kıyısını çağrıştıran taşlık sahil açıklarında rüzgârla kabaran deniz",
    "original_source_url": "https://www.dom.org.cy/FORECAST/sea_d_en.html",
    "cover_image": "/editorial/2026-12-11/kibris-deniz-ruzgar-uyarisi-11-aralik-2026.webp",
    "content": "<p>Baf açıklarında tekneye çıkmayı planlayanlar için 11 Aralık Cuma’nın önemli saat aralığı <strong>09.00–18.00</strong>. Kıbrıs Meteoroloji Dairesi, adanın batı ve güney kıyı sularında güneybatı ve batı yönlerinden esen rüzgârın yer yer 6 Beaufort’a ulaşmasını bekliyor. 45 numaralı deniz uyarısı, kıyıdan açığa doğru 8 kilometrelik alanı kapsayan bültende yer alıyor.</p>\n\n<h2>Uyarı hangi saatlerde ve nerede geçerli?</h2>\n<p>Daire, uyarıya 10 Aralık Perşembe saat 23.00’te yayımladığı deniz bülteninde yer verdi ve cuma 05.30 bülteninde aynı saatleri ve bölgeleri korudu. Saatler Kıbrıs yerel saatiyle. Uyarıya göre deniz batı ve güneyde orta derecede dalgalı, batı kıyılarında zaman zaman daha çalkantılı olacak.</p>\n<p>Bölgelere ayrılan deniz tahmininde batı kıyısında sabah 3–4 Beaufort olan rüzgârın kademeli olarak 4–5’e çıkması, öğleden sonra yer yer 6’ya ulaşması bekleniyor. Güney kıyısında da öğleden sonra güneybatı rüzgârı yer yer 5–6 Beaufort olarak tahmin ediliyor. Kuzey ve doğu açıklarında öğleden sonra 5–6 Beaufort beklentisi bölgesel tabloda ayrıca görülüyor. 45 numaralı uyarı ise batı ve güney kıyı sularına yönelik.</p>\n<p>Cuma gecesi tahmininde batı ve güney kıyılarında rüzgârın önce 4–5, ardından 3–4 Beaufort’a düşmesi bekleniyor. Sabah bülteni, batı kıyısında akşam denizin bir süre daha orta derecede dalgalı kalacağını öngörüyor. Akşam rotası olanlar için bültendeki gece satırı da bu yüzden önemli.</p>\n\n<h2>6 Beaufort ne anlama geliyor?</h2>\n<p>Beaufort ölçeğinde 6, saatte yaklaşık <strong>39–49 kilometre</strong> ya da denizcilik ölçüsüyle 22–27 knot rüzgâra karşılık geliyor. Bu değer rüzgârı tarif ediyor. Dalga durumu her kıyı için bültende ayrı belirtiliyor. Deniz bülteni görüşün genel olarak iyi olmasını bekliyor, ancak sağanak anında görüş orta veya zayıf seviyeye inebilir.</p>\n\n<h2>Kıyıda yağış da bekleniyor mu?</h2>\n<p>Kıbrıs kamu yayıncısı RİK’in 11 Aralık sabahı aktardığı kara tahmininde, denize açık kıyılarda güneybatı ile batı yönlü rüzgârın yer yer 6 Beaufort’a çıkabileceği belirtiliyor. Aynı tahminde, akşamüstü yağış ve yerel gök gürültülü sağanak ihtimali özellikle batı ve kuzeybatı için öne çıkıyor. İç bölgelerde gündüz rüzgârı için 3–4 Beaufort öngörülüyor.</p>\n<p>Denizde ya da kıyıda plan yapıyorsanız, çıkış saatinize ve rotanıza karşılık gelen tahmini son bültenden kontrol edin. Şehir bazında günlük tahminler ve önümüzdeki beş gün için <a href=\"/guncel/hava-durumu\">Ugavole Kuzey Kıbrıs hava durumu rehberine</a> bakabilirsiniz.</p>\n<p><em>Kapak, Kıbrıs kıyısında rüzgârlı deniz koşullarını gösteren temsili bir görseldir.</em></p>\n<h2>Kaynaklar</h2><ul><li><a href=\"https://www.dom.org.cy/FORECAST/sea_d_en.html\">Kıbrıs Meteoroloji Dairesi, 10 Aralık 23.00 deniz bülteni ve 45 numaralı uyarı</a></li><li><a href=\"https://www.dom.org.cy/FORECAST/sea_a_en.html\">Kıbrıs Meteoroloji Dairesi, 11 Aralık 05.30 deniz bülteni</a></li><li><a href=\"https://news.rik.cy/article/2026/12/11/tmema-meteorologias-1o-deltio-kairou-111226/\">RİK, 11 Aralık sabahı yayımlanan kara tahmini</a></li><li><a href=\"https://www.met.ie/index.php/forecasts/marine-inland-lakes/beaufort-scale\">İrlanda Meteoroloji Servisi, Beaufort ölçeği</a></li></ul>",
    "published_at": "2026-12-11T09:24:07+02:00"
  }),
  editorial({
    "slug": "gikad-kadinlar-zirvesi-bellapais-2026",
    "title": "GİKAD Kadınlar Zirvesi Bellapais’te açıldı, oturumlar Acapulco’da",
    "seo_title": "GİKAD Kadınlar Zirvesi 2026 | Bellapais ve Acapulco",
    "excerpt": "GİKAD Kadınlar Zirvesi 10 Aralık’ta Bellapais’te açıldı. 11–12 Aralık Acapulco oturumları, konuşmacılar ve 10 Ocak’a dek süren fotoğraf sergisi.",
    "category": "Kültür",
    "cover_alt": "Bellapais Manastırı’nı çağrıştıran taş kemerler arasında kadın portrelerinden oluşan temsili fotoğraf sergisi",
    "original_source_url": "https://www.kuzeykibrishaberim.com/haber/964",
    "cover_image": "/editorial/2026-12-11/gikad-kadinlar-zirvesi-bellapais-2026.webp",
    "content": "<p>Bellapais Manastırı’nda bir kadın portresindeki dokuma ya da takı, fotoğraf sergisinin anlattığı hikâyenin parçası. Kıbrıs Türk Girişimci Kadınlar Derneği’nin (GİKAD) altıncı <strong>İş’te Kadınlar Zirvede</strong> buluşması 10 Aralık 2026’da bu sergiyle birlikte Bellapais’te açıldı. Ana oturumlar 11–12 Aralık’ta Çatalköy’deki Acapulco Resort Hotel’de devam edecek.</p>\n<h2>Bellapais’teki 55 fotoğraf ne anlatıyor?</h2>\n<p>“Zamanı Üzerinde Taşıyan Kadınlar” için Ahu Akbaş ile Ayhatun Ateşin, farklı coğrafyalara yaptıkları yolculuklarda çektikleri fotoğraflardan 55 kare seçti. Portrelerdeki başlıklar, örgüler ve kumaş desenleri, kuşaktan kuşağa aktarılan zanaat ve giyim geleneklerine bakmak için birer ayrıntı. Kıbrıs Türk Haber’in aktardığı sergi duyurusuna göre seçki <strong>10 Ocak 2027’ye kadar</strong> manastırda görülebilecek. Serginin düzenlenmesine Eski Eserler Dairesi ile Yunus Emre Enstitüsü de katkı verdi.</p>\n<h2>Acapulco’daki oturumlarda kimler var?</h2>\n<p>Kıbrıs Haberci’nin 10 Aralık’ta aktardığı programda oyuncu ve sosyal girişimci Mert Fırat, psikiyatrist ve yazar Dr. Gülseren Budayıcıoğlu ile gazeteci ve program yapımcısı Saba Tümer konuşmacılar arasında. 10 Aralık’taki açılış haberinde, dört kıta ve 12 ülkeden 550 girişimci kadının zirveye katılmasının beklendiği bildirildi. Onur konukları arasında Dünya Kadın Girişimciler Birliği (FCEM) Başkanı Patricia Isabel Garcia ve birliğin onursal başkanı Marie-Christine Oghly yer alıyor.</p>\n<p>GİKAD’ın katılımcı rehberine göre Acapulco’daki program iki gün de saat 09.00’da başlıyor. Önceden kayıt yaptıranlar yaka kartı işlemleri için salon girişindeki kayıt masasına saat 08.00’den itibaren uğrayabiliyor. Rehberde ön kayıt için son tarih 30 Kasım olarak yer alıyor.</p>\n<h2>“Yeni Dünya” başlığı altında ne konuşulacak?</h2>\n<p>2021’de Girne’de başlayan buluşma, bu yıl kadınların teknoloji, ekonomi ve karar alma süreçlerindeki rolüne odaklanıyor. Yapay zekâ ve sürdürülebilir tarım, aynı programda ele alınacak başlıklardan ikisi. Programda ayrıca farklı ülkelerden girişimcileri bir araya getiren ikili iş görüşmeleri ve sivil toplum temsilcileriyle yuvarlak masa toplantısı var. GİKAD Başkanı İçim Çağıner Kavuklu, Bellapais’teki açılış konuşmasında farklı kuşakların deneyimlerini paylaşmasını zirvenin amaçları arasında gösterdi.</p>\n<p>Girne’de kadın sanatçıların işlerine bir başka örnek de kasım ayında belediye binasında düzenlenen <a href=\"/haber/girne-siirden-tuvale-sergisi\">Şiirden Tuvale sergisi</a>. Orada 32 Kıbrıs Türk şiiri, 32 kadın sanatçının resimleriyle yan yana gelmişti. Bellapais’te ise günlük hayatta taşınan desenleri ve el işlerini fotoğrafın içinden okumak mümkün.</p>\n<p><em>Kapak, Bellapais’teki sergiyi konu alan temsili bir görseldir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.kuzeykibrishaberim.com/haber/964\">Kuzey Kıbrıs Haber · 10 Aralık açılışı ve katılımcılar</a></li><li><a href=\"https://www.kibrishaberci.com/iste-kadinlar-zirvesi-basliyor-12-ulkeden-550-girisimci-kadin-kuzey-kibrista-bulusacak/\">Kıbrıs Haberci · zirve programı ve konuşmacılar</a></li><li><a href=\"https://gikad.org/iste-kadinlar-zirvede/\">GİKAD · zirvenin başlangıcı ve katılımcı profili</a></li><li><a href=\"https://gikad.org/wp-content/uploads/2026/11/KKTC-icin-Katilimci-Rehberi-ISTE-KADINLAR-ZIRVEDE-VI-1.pdf\">GİKAD · 2026 katılımcı rehberi, saatler ve kayıt</a></li><li><a href=\"https://www.kibristurk.com/zamani-uzerinde-tasiyan-kadinlar-sergisi-bellapaiste-aciliyor\">Kıbrıs Türk Haber · fotoğraf sergisi ve ziyaret tarihi</a></li><li><a href=\"https://sondakikacyprus.com/kavuklu-kadinlar-gelecegin-mimarlari-olmali/\">Son Dakika Cyprus · Bellapais’teki açılış konuşması</a></li><li><a href=\"https://www.mhahaber.com/bellapais-manastirinda-kadinlarin-kulturel-mirasi-55-fotografla-anlatilacak\">MHA Haber · sergiye katkı veren kurumlar</a></li></ul>",
    "published_at": "2026-12-11T09:24:07+02:00"
  }),
  editorial({
    "slug": "aksa-super-lig-14-hafta-mac-programi-2026",
    "title": "5–1’lik galibiyet Dumlupınar’ı yedinci sıraya taşıdı",
    "seo_title": "AKSA Süper Lig 14. hafta sonuçları ve puan durumu",
    "excerpt": "Dumlupınar, Gazimağusa’da 1–0 geriye düştüğü Değirmenlik maçını 5–1 kazandı ve 18 puana çıktı. Doğan Türk Birliği haftayı 35 puanla lider tamamladı.",
    "category": "Spor",
    "cover_alt": "Dağların eteğinde, projektörlerle aydınlatılmış futbol sahası ve çizgiye yakın bir top",
    "original_source_url": "https://ktff.org/maclar/aksa-super-lig-14-dumlupin-25419/25419",
    "cover_image": "/editorial/2026-12-11/aksa-super-lig-14-hafta-mac-programi-2026.webp",
    "content": "<p>Gazimağusa Dr. Fazıl Küçük Stadı’nda 14 Aralık Pazartesi günü oynanan maçta Dumlupınar, Değirmenlik’i <strong>5–1 yendi</strong>. Bu sonuçla 18 puana ulaşan Dumlupınar, Yenicami’yi geçerek yedinci sıraya çıktı. Değirmenlik 7 puanla 15. sırada kaldı.</p>\n<p>19–20 Aralık maçlarının statları ile Kıbrıs ve Türkiye saatleri için <a href=\"/haber/aksa-super-lig-15-hafta-mac-programi-2026\">AKSA Süper Lig 15. hafta maç programına</a> bakabilirsiniz.</p>\n<h2 id=\"pazartesi-maci\">Dumlupınar maçı nasıl çevirdi?</h2>\n<p>Kıbrıs saatiyle 18.00’de, Türkiye saatiyle 19.00’da başlayan maçın ilk golü üçüncü dakikada geldi. Şükrü Hilmi Erdoğan’ın penaltısıyla öne geçen Değirmenlik’e Dumlupınar, 19. dakikada Yasin Kurt’un penaltısıyla karşılık verdi. Mert Güçlücan’ın 45. dakikadaki golü ilk yarının skorunu 2–1 yaptı.</p>\n<p>İkinci yarıda yedi dakikaya üç gol sığdı. KTFF, 65 ve 72. dakikalardaki golleri Koray Hasan Özteknik’in kendi kalesine attığı goller olarak kaydetti. 68. dakikada ise Berk Büyükkal topu ağlara gönderdi.</p>\n<h2>AKSA Süper Lig’de 14. haftayı kim lider bitirdi?</h2>\n<p>Girne 20 Temmuz Mete Adanır Stadı’nda Çetinkaya’yı 3–2 yenen <strong>Doğan Türk Birliği</strong>, AKSA Süper Lig’in 14. haftasında 35 puanla liderliğe yükseldi. Cihangir deplasmanında 2–1 mağlup olan Mağusa Türk Gücü, bir maç eksiğiyle 34 puanda kaldı.</p>\n<h2>12 Aralık Cumartesi maçları nasıl bitti?</h2>\n<p>Kıbrıs saatiyle 14.00’te, Türkiye saatiyle 15.00’te başlayan dört maçta toplam 21 gol atıldı. En farklı galibiyet Gaziköy’den geldi.</p>\n<ul><li>Doğan Türk Birliği <strong>3–2</strong> Çetinkaya · Girne 20 Temmuz Mete Adanır Stadı</li><li>Cihangir <strong>2–1</strong> Mağusa Türk Gücü · Cihangir Stadı</li><li>Alsancak Yeşilova <strong>1–5</strong> Esentepe · Alsancak Mustafa Hidayet Çağlar Stadı</li><li>Aslanköy <strong>7–0</strong> Mesarya · Gaziköy Şenol Stadı</li></ul>\n<h2>Lefkoşa derbisini kim kazandı?</h2>\n<p>Lefkoşa Atatürk Stadı’nda bir gol geriye düşen <strong>Yenicami, Küçük Kaymaklı’yı 2–1 yendi</strong>. 13 Aralık Pazar günü Kıbrıs saatiyle 14.00’te, Türkiye saatiyle 15.00’te başlayan maçta ilk golü 22. dakikada Küçük Kaymaklı’dan Godwin Odibo attı. Üç dakika sonra Musa Abdulahi Danjuma eşitliği sağladı.</p>\n<p>64. dakikada Chikezei Miracle Nwaorisa’nın golüyle derbiyi kazanan Yenicami, 16 puana ulaştı ve haftayı sekizinci sırada bitirdi. Küçük Kaymaklı 12 puanda kaldı.</p>\n<h2>Haftanın açılışında Gençlik Gücü’nün gollerini kimler attı?</h2>\n<p>China Bazaar Gençlik Gücü, 11 Aralık Cuma akşamı Lefkoşa Atatürk Stadı’nda Karşıyaka’yı 5–1 yenerek 31 puana çıktı. Karşıyaka 20 puanda kaldı.</p>\n<p>İlk golü 11. dakikada Ahmet Sönmez attı. Arif Uysal 26. dakikada farkı ikiye çıkardı. Issiaka Bamba’nın 39. dakikadaki golüyle Gençlik Gücü ilk yarıyı 3–0 önde bitirdi. İkinci yarının başında Karşıyaka, Wesley Nurettin McDonald ile bir gol buldu. Amara Fofana 72. dakikada skoru 4–1’e taşıdı. Bamba 87. dakikada ikinci golünü attı.</p>\n<p><a href=\"/spor\">Kıbrıs spor haberlerini</a> Ugavole’nin spor sayfasından takip edebilirsiniz.</p>\n<p><em>Kapak, yerel futbol haftasını konu alan temsili bir görseldir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://ktff.org/maclar/aksa-super-lig-14-yenicami-25418/25418\">KTFF · Yenicami–Küçük Kaymaklı maç sonucu ve goller</a></li><li><a href=\"https://ktff.org/maclar/aksa-super-lig-14-dumlupin-25419/25419\">KTFF · Dumlupınar–Değirmenlik maç kaydı</a></li><li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/fikstur\">KTFF · 14. hafta maçları ve sonuçlar</a></li><li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/puan-durumu\">KTFF · AKSA Süper Lig puan durumu</a></li><li><a href=\"https://www.sporyeni.com/dogan-son-nefeste-kazandi-liderlige-yukseldi-3-2-32759h.htm\">Spor Yeni · Doğan Türk Birliği ile Çetinkaya’nın Girne’deki maçı</a></li><li><a href=\"https://www.sporyeni.com/mtg-cihangir-deplasmanindan-agir-yara-aldi-2-1-32761h.htm\">Spor Yeni · Cihangir ile Mağusa Türk Gücü maçı</a></li><li><a href=\"https://ktff.org/maclar/25420\">KTFF · Gençlik Gücü–Karşıyaka maç sonucu ve goller</a></li><li><a href=\"https://www.sporyeni.com/gg-gol-olup-yagdi-5-1-32753h.htm\">Spor Yeni · Lefkoşa’daki maçın özeti</a></li><li><a href=\"https://tribunkibris.com/super-ligde-haftanin-programi-18/\">Tribün Kıbrıs · 14. hafta statları ve saatleri</a></li><li><a href=\"https://tribunkibris.com/gece-maclarinin-baslama-saatleri-degisti-2/\">Tribün Kıbrıs · 10 Aralık akşamı saat güncellemesi</a></li><li><a href=\"https://www.halkinsesikibris.com/aksa-liglerinde-14-hafta-heyecani-cuma-aksami-basliyor\">Halkın Sesi · 14. hafta maç programı</a></li><li><a href=\"https://www.mhahaber.com/futbol/kktc-super-lig-puan-durumu-ve-fikstur\">MHA Haber · KTFF verileriyle puan durumu ve 13. hafta sonuçları</a></li></ul>",
    "published_at": "2026-12-11T09:24:07+02:00",
    "updated_at": "2026-12-19T09:06:23+02:00"
  }),
  editorial({
    "slug": "bar-psikologu-lefkosa-11-aralik-2026",
    "title": "Ferhat Aydın 11 Aralık’ta Lefkoşa’da Bar Psikoloğu ile sahnede",
    "seo_title": "Bar Psikoloğu Lefkoşa 11 Aralık 2026 | Saat ve Bilet",
    "excerpt": "Ferhat Aydın’ın Bar Psikoloğu gösterisi 11 Aralık’ta Lefkoşa Mısırlızade Sahnesi’nde. 20.00 seansı, bilet seçenekleri ve 18 yaş sınırı.",
    "category": "Eğlence",
    "cover_alt": "Bordo perdeli küçük bir sahnede, sıcak ışık altında boş bir tabure ve mikrofon",
    "original_source_url": "https://www.adatickets.com/etkinlik-detay/bar-psikologu-psikogosteri-11-aralik-stand-up-misirlizade-sahnesi",
    "content": "<p>Lefkoşa’da Mısırlızade Sokak’taki sahnede cuma akşamının konusu insan ilişkileri. Psikolog Ferhat Aydın, <strong>Bar Psikoloğu</strong> adını verdiği gösteriyi <strong>11 Aralık 2026 Cuma günü saat 20.00’de</strong> Mısırlızade Sahnesi’ne getiriyor. AdaTickets’in programında bitiş 21.30 olarak görünüyor. Saatler Kıbrıs yerel saatiyle.</p>\n<h2>Bar Psikoloğu nasıl bir gösteri?</h2>\n<p>Ferhat Aydın, psikolojiye ve terapiye dair gündelik klişeleri sahneye taşıyor. Yapımın tanıtımında insan ilişkileri ve gündelik hayat öne çıkıyor. Aydın’ın konuşmacı profili, formatı psikoloji konularını mizahla anlatan bir sahne sohbeti olarak tarif ediyor. Program salondaki izleyicilere yönelik bir sahne gösterisi olarak duyuruldu.</p>\n<h2>Bilet nereden alınır, yaş sınırı var mı?</h2>\n<p><a href=\"https://www.adatickets.com/etkinlik-detay/bar-psikologu-psikogosteri-11-aralik-stand-up-misirlizade-sahnesi\">AdaTickets’in tekil etkinlik sayfasında</a> standart tek kişilik giriş bileti 550 TL olarak listeleniyor. Satış ekranında indirimli bir kategori de bulunuyor. Geçerli fiyatı ve o kategoride yer kalıp kalmadığını satın almadan önce aynı sayfadan kontrol edin. AdaTickets tek girişlik QR kodun kapıda okutulacağını belirtiyor. <a href=\"https://www.gisekibris.com/etkinlikler/bar-psikologu-psikogosteri\">Gişe Kıbrıs’ın etkinlik ilanında</a> yaş sınırı 18 olarak belirtilmiş.</p>\n<h2>Mısırlızade Sahnesi nerede?</h2>\n<p><a href=\"https://www.biletix.com/mekan/K3A00/TURKIYE/tr\">Biletix’in salon kaydında</a> adres Mısırlızade Sokak, Lefkoşa 99010. Navigasyona salon adıyla birlikte <strong>59H5+94R</strong> konum kodu da girilebilir. AdaTickets’teki 20.00, programın başlangıç saati. Giriş sırasını hesaba katıp QR kodu yola çıkmadan hazır etmek iyi olur.</p>\n<p>Aynı akşam başka bir sahne arayanlar <a href=\"/etkinlikler\">Ugavole etkinlik takviminde</a> şehir ve tarihe göre programı inceleyebilir.</p>\n<p><em>Kapak, etkinlik için hazırlanmış temsili bir sahne illüstrasyonudur.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.adatickets.com/etkinlik-detay/bar-psikologu-psikogosteri-11-aralik-stand-up-misirlizade-sahnesi\">AdaTickets · tarih, saat ve bilet seçenekleri</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/bar-psikologu-psikogosteri\">Gişe Kıbrıs · gösteri tanımı ve yaş sınırı</a></li><li><a href=\"https://www.biletix.com/mekan/K3A00/TURKIYE/tr\">Biletix · Mısırlızade Sahnesi adresi</a></li><li><a href=\"https://www.konusmaci.com/ferhat-aydin-bar-psikologu\">Konuşmacı Ajansı · Ferhat Aydın ve gösteri formatı</a></li></ul>",
    "cover_image": "/editorial/2026-12-11/bar-psikologu-lefkosa-11-aralik-2026.webp",
    "published_at": "2026-12-11T09:07:09+02:00"
}),
  editorial({
    "slug": "girne-acik-pazar-yilbasi-soleni-2026",
    "title": "Girne Açık Pazar’da 13 Aralık’ta yılbaşı şöleni",
    "seo_title": "Girne Açık Pazar Yılbaşı Şöleni 2026 | Saat ve Program",
    "excerpt": "Girne Açık Pazar’daki yılbaşı şöleni 13 Aralık Pazar 10.00–17.00 arasında. Çarşamba Pazarı’nda dans, darbuka, koro, hediyelik tezgâhları ve çocuk etkinlikleri var.",
    "category": "Kültür",
    "cover_alt": "Açık hava pazarında yılbaşı süsleri ve paketlenmiş hediyelerle dolu bir tezgâh",
    "original_source_url": "https://www.girnebelediyesi.com/girne-acik-pazarda-yilbasi-soleni/",
    "cover_image": "/editorial/2026-12-11/girne-acik-pazar-yilbasi-soleni-2026.webp",
    "published_at": "2026-12-11T09:07:09+02:00",
    "content": "<p>Girnelilerin Çarşamba Pazarı diye bildiği <strong>Girne Açık Pazar</strong>, <strong>13 Aralık 2026 Pazar günü Kıbrıs saatiyle 10.00–17.00</strong> arasında yılbaşı şölenine ev sahipliği yapacak. Bellapais Inner Wheel Kulübü’nün Girne Belediyesi’nin katkısıyla düzenlediği programda hediyelik tezgâhları, dans gösterileri ve çocuk etkinlikleri var.</p>\n<h2>Şölen programında neler var?</h2>\n<p>Nicosia Dance House ve tango gösterileri programın dans bölümünde. Müzikte yılbaşı bandosu, İngiliz korosunun dinletisi, DJ performansı ve Nidal Hamidan’ın darbuka gösterisi yer alıyor. Belediye duyurusunda gösterilerin ayrı başlangıç saatleri açıklanmadı. Özellikle bir gösteriyi görmek isteyenler yola çıkmadan önce belediyeden programı teyit edebilir.</p>\n<p>Hediye alışverişi için satış tezgâhları, mola vermek için yiyecek ve içecek stantları kurulacak. Çocuklara yönelik etkinlikler ve yılbaşı çekilişi de duyurulan programa dahil. Belediye afişinde çocuk etkinliklerinin yaş aralığı ve çekiliş koşulları belirtilmiyor.</p>\n<h2>Girne’de pazar günü için hangi saat ve konum geçerli?</h2>\n<p>Konum ararken afişteki adla <strong>Girne Açık Pazar</strong> veya belediye duyurusundaki diğer adıyla <strong>Çarşamba Pazarı</strong> yazın. Şölenin günü pazar, ziyaret saatleri 10.00 ile 17.00 arası. Resmî duyuruda ve etkinlik afişinde giriş ücreti belirtilmedi.</p>\n<p>Gösterileri de görmek istiyorsanız ziyaretinizi 17.00’ye bırakmadan programı kontrol edin. Birden fazla durak planlıyorsanız <a href=\"/etkinlikler#hafta-sonu\">Ugavole hafta sonu etkinlik takviminde</a> Kuzey ve Güney Kıbrıs’taki programları saat ve mekâna göre karşılaştırabilirsiniz.</p>\n<p><em>Kapak görseli temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.girnebelediyesi.com/girne-acik-pazarda-yilbasi-soleni/\">Girne Belediyesi’nin 9 Aralık duyurusu</a></li>\n<li><a href=\"https://www.girnebelediyesi.com/wp-content/uploads/2026/12/yilbasi-senligi.jpg\">Belediyenin yayımladığı etkinlik afişi</a></li>\n<li><a href=\"https://www.yeniduzen.com/girne-acik-pazarda-yilbasi-senligi-202518h.htm\">Yenidüzen’in 8 Aralık tarihli TAK haberi</a></li>\n</ul>"
}),
  editorial({
    "slug": "larnaka-skala-acik-atolyeler-2026",
    "title": "Larnaka’nın Skala mahallesinde beş sanat atölyesi kapılarını açıyor",
    "seo_title": "Larnaka Skala Açık Atölyeler | 12 Aralık 2026",
    "excerpt": "Larnaka’nın Skala mahallesindeki beş sanat mekânı 12 Aralık’ta 17.00’de açılıyor. Ücretsiz İngilizce ve Yunanca turların saatleri ve rezervasyon bilgisi.",
    "category": "Kültür",
    "cover_image": "/editorial/2026-12-11/larnaka-skala-acik-atolyeler-2026.webp",
    "cover_alt": "Larnaka’nın Skala mahallesini çağrıştıran dar bir sokakta, açık atölye kapısından görünen tablolar ve çalışma masası",
    "original_source_url": "https://www.tickettailor.com/events/artionculturalassociationlarnaca/2563210",
    "content": "<p>Larnaka’nın tarihî Kıbrıslı Türk mahallesi Skala’da, 12 Aralık Cumartesi <strong>beş sanat mekânı 17.00’den itibaren</strong> ziyaretçileri ağırlayacak. Boz Kurt Sokağı’ndaki Mesoyios Sanatçılar Parkı’ndan kalkan iki ücretsiz rehberli tur var. İngilizce tur 17.30’da, Yunanca tur 19.30’da başlayacak.</p>\n<h2>Atölyeleri rehbersiz gezmek mümkün mü?</h2>\n<p>Artion Kültür Derneği’nin Open Studios buluşmasında katılan sanat mekânları en az 20.30’a kadar açık kalacak. İsteyen kendi güzergâhını çizip atölyelere uğrayabilecek. Etkinliğin amacı sanatçıları çalışma alanlarında tanımak. Bir eserin nasıl ortaya çıktığını merak ediyorsanız, kullandıkları malzemeleri ve çalışırken aldıkları kararları doğrudan kendilerine sorabilirsiniz.</p>\n<p>Cyprus Events Map programında <strong>Fotos Demetriou, Christiana Charalambous, Efthymios Symeou, Multispace Art &amp; Act ve Michail Elia</strong> yer alıyor. Larnaka Bölge Turizminin kültür yürüyüşü haritası da eski mahallenin sokaklarındaki zanaat atölyelerini ayrı bir durak olarak gösteriyor. Cumartesi ziyareti, bu sokakların güncel sanat üretimine de bakma fırsatı veriyor.</p>\n<h2>Ücretsiz tura nasıl kayıt olunur?</h2>\n<p>Aimilia Andreou ile Konstantinos Charilaou’nun yürüttüğü turlar yaklaşık bir saat sürüyor. Bir dil ve saat seçerek <a href=\"https://www.tickettailor.com/events/artionculturalassociationlarnaca/2563210\">Artion’un rezervasyon sayfasından</a> yer ayırtmak gerekiyor. Dernek, katılımcıların hareket saatinden 10 dakika önce Mesoyios Sanatçılar Parkı’nda olmasını istiyor. Saatler Kıbrıs yerel saatiyle.</p>\n<p>Akşamı mahallede kendi temponuzda geçirmek istiyorsanız 17.00’deki açılışla başlayabilirsiniz. Larnaka’da başka bir durak arıyorsanız <a href=\"/etkinlikler#hafta-sonu\">Ugavole hafta sonu etkinlik takvimine</a> göz atın.</p>\n<p><em>Kapak görseli Skala’dan esinlenen temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.tickettailor.com/events/artionculturalassociationlarnaca/2563210\">Artion Kültür Derneği’nin programı ve tur rezervasyonu</a></li><li><a href=\"https://letsgo.cy/en/blog/larnaca-this-weekend-1213-december-events-guide-2026-12-12\">LetsGo Cyprus’un 10 Aralık tarihli Larnaka hafta sonu seçkisi</a></li><li><a href=\"https://cypruseventsmap.com/events/a-walk-through-larnaca-s-creative-neighbourhood/\">Cyprus Events Map’in katılımcı listesi</a></li><li><a href=\"https://larnakaregion.com/storage/app/media/MAPS/1.%20Larnaka%20Cultural%20Walk%202020%20LR.pdf#page=1\">Larnaka Bölge Turizminin kültür yürüyüşü haritası</a></li></ul>",
    "published_at": "2026-12-11T09:07:09+02:00"
}),
  editorial({
    "slug": "omonia-celtic-maci-10-aralik-2026",
    "title": "Celtic, Omonia’yı Lefkoşa’da 3–2 yendi",
    "seo_title": "Omonia–Celtic Maç Sonucu | 10 Aralık 2026",
    "excerpt": "Omonia, GSP’de devreyi 2–1 önde kapattı. Celtic, Kasper Høgh’un 89. dakikadaki penaltısıyla Avrupa Ligi maçını 3–2 kazandı.",
    "category": "Spor",
    "cover_alt": "Yeşil ve krem renkli iki atkı, arkada aydınlatılmış futbol sahası",
    "original_source_url": "https://www.celticfc.com/news/2026/december/10/kasper-is-spot-on-as-celtic-win-in-cyprus/",
    "content": "<p>Lefkoşa’daki GSP Stadı’nda <strong>Celtic, Omonia’yı 3–2 yendi.</strong> 10 Aralık 2026’da oynanan Avrupa Ligi maçında Omonia devreyi 2–1 önde kapattı. Celtic, Kasper Høgh’un 89. dakikadaki penaltısıyla skoru çevirdi.</p>\n<h2>Omonia ilk yarıda iki kez öne geçti</h2>\n<p>Muamer Tanković 11. dakikada Omonia’yı öne geçirdi. Camilo Durán, 23. dakikada Celtic adına eşitliği sağladı. Ewandro Costa’nın 34. dakikadaki golü Lefkoşa ekibini yeniden öne taşıdı. İlk yarı bu skorla tamamlandı.</p>\n<h2>Celtic galibiyet golünü nasıl buldu?</h2>\n<p>Hyun-jun Yang, ikinci yarının başında 48. dakikada skoru 2–2’ye getirdi. Celtic ilk kez 89. dakikada, Kasper Høgh’un penaltı golüyle öne geçti. Avrupa Ligi lig aşamasının altıncı haftasında oynanan karşılaşma 3–2 sona erdi.</p>\n<p>Omonia’nın Lefkoşa’daki ocak ayı Avrupa Ligi maçını takip edenler için <a href=\"/haber/omonia-besiktas-maci-lefkosa-28-ocak-2027\">Omonia–Beşiktaş maç rehberinde</a> 28 Ocak karşılaşmasının saati ve stat bilgisi yer alıyor.</p>\n<p><em>Kapak, karşılaşma için hazırlanmış temsili bir futbol illüstrasyonudur.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.celticfc.com/news/2026/december/10/kasper-is-spot-on-as-celtic-win-in-cyprus/\">Celtic FC’nin maç raporu</a></li><li><a href=\"https://www.uefa.com/uefaeuropaleague/match/2050161/\">UEFA’nın maç kaydı</a></li><li><a href=\"https://www.sportsmole.co.uk/football/omonia/europa-league/preview/omonia-vs-celtic-prediction-team-news-lineups_610770.html\">Sports Mole’un maç sonucu ve gol dakikaları</a></li></ul>",
    "cover_image": "/editorial/2026-12-10/omonia-celtic-maci-10-aralik-2026.webp",
    "published_at": "2026-12-10T09:11:28+02:00",
    "updated_at": "2026-12-11T09:07:09+02:00"
}),
  editorial({
    "slug": "pyla-forest-beach-noel-pazari-2026",
    "title": "Pyla’daki Forest Beach Noel pazarı 11–13 Aralık’ta",
    "seo_title": "Pyla Forest Beach Noel Pazarı 2026 | Saat ve Bilet",
    "excerpt": "Pyla’daki Forest Beach Noel pazarı 11–13 Aralık’ta kuruluyor. Kıbrıs saatiyle açılış saatleri, 2,50 avroluk giriş ve çocuk biletinin ayrıntıları.",
    "category": "Kültür",
    "cover_alt": "Kıyıda ağaçların altında ışıklı pazar tezgâhları ve el yapımı seramikler",
    "original_source_url": "https://forestmarketcyprus.com/",
    "content": "<p>Pyla’daki Dekelya Yolu üzerinde, Forest Beach’in ağaçlık alanında üç akşam Noel pazarı kurulacak. Forest Market, <strong>11 Aralık 2026 Cuma 17.00–22.00</strong>, <strong>12 Aralık Cumartesi ve 13 Aralık Pazar 15.00–22.00</strong> arasında açık olacak. Saatler Kıbrıs yerel saatiyle.</p>\n<h2>Forest Beach Noel pazarı nerede ve saat kaçta?</h2>\n<p>Pazar, Larnaka bölgesinde Pyla’daki Forest Beach’te düzenleniyor. Navigasyona <strong>Forest Beach, Dhekelia Road, Pyla</strong> yazabilir veya organizatörün program sayfasındaki haritayı açabilirsiniz. Larnaka merkezindeki Zouhouri Meydanı Noel pazarı başka bir etkinlik ve o da aynı hafta sonu açık. Yol tarifi alırken iki adresi ayırmakta fayda var.</p>\n<p>Organizatör, açık havada da dolaşılacağı için kat kat giyinmeyi ve rahat ayakkabı seçmeyi öneriyor.</p>\n<h2>Giriş ve Noel Baba ziyareti ne kadar?</h2>\n<p>Organizatör, pazar girişini <strong>12 yaş ve üzeri için 2,50 avro</strong> olarak duyuruyor. 12 yaşın altındaki çocuklar yanlarında bir yetişkinle pazara ücretsiz girebiliyor. <a href=\"https://forestmarketcyprus.com/tickets\">Forest Market’in bilet ekranında</a> cuma, cumartesi ve pazar için ayrı giriş seçenekleri bulunuyor.</p>\n<p>Noel Baba’nın kulübesine girmek isteyenler için yaş farkı olmadan kişi başı <strong>5 avroluk ayrı bilet</strong> var. Çocuğun ücretsiz pazar girişi, kulübe ziyaretini kapsamıyor. Organizatör, stant yerlerinin dolduğunu da duyurdu. Bu duyuru, tezgâh açmak isteyen satıcılara yönelik.</p>\n<h2>Tezgâhlarda ve çocuk programında neler var?</h2>\n<p>Forest Market Cyprus, 150’den fazla tezgâh duyurdu. El yapımı süsler ve hediyeliklerin yanında fırın ürünleri ve mevsimlik tatlılar da programda. Sıcak baharatlı şarap servisinin yanı sıra alkolsüz baharatlı elma içeceği de listeleniyor.</p>\n<p>Çocuklar için hazine avı, el işi etkinlikleri ve Noel Baba’ya mektup bırakabilecekleri bir posta kutusu duyuruldu. Programda her etkinlik için ayrı bir saat yayımlanmadığı için belirli bir etkinliği hedefliyorsanız hareket etmeden önce <a href=\"https://forestmarketcyprus.com/\">Forest Market’in güncel duyurusuna</a> bakın.</p>\n<p>12 Aralık Cumartesi gündüz Larnaka merkezinde olacaksanız <a href=\"/haber/larnaka-bozmas-noel-pazari-2026\">Bozmas Noel pazarı rehberinde</a> saatleri bulabilirsiniz. Diğer hafta sonu planları için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> göz atabilirsiniz.</p>\n<p><em>Kapak görseli, yapay zekâyla üretilmiş temsilî bir Noel pazarı sahnesidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://forestmarketcyprus.com/\">Forest Market Cyprus · Resmî program ve konum</a></li>\n<li><a href=\"https://forestmarketcyprus.com/tickets\">Forest Market Cyprus · Gün seçimi ve biletler</a></li>\n<li><a href=\"https://vendors.forestmarketcyprus.com/\">Forest Market Cyprus · Stant rezervasyon duyurusu</a></li>\n<li><a href=\"https://thepearcyprus.com/guides/christmas-markets-cyprus-2026/\">The Pear · 7 Aralık güncellemeli Kıbrıs Noel pazarları rehberi</a></li>\n<li><a href=\"https://market-cyprus.com/navid.62.nwsid.1113.pg.1/forestbeach-christmas-market.htm\">Market Cyprus · Pyla etkinlik bilgileri</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-10/pyla-forest-beach-noel-pazari-2026.webp",
    "published_at": "2026-12-10T09:11:28+02:00"
  }),
  editorial({
    "slug": "lil-zey-kibris-konserleri-2026",
    "title": "Lil Zey Kıbrıs’ta iki konserde sahne alacak",
    "seo_title": "Lil Zey Kıbrıs Konserleri 2026 | Tarih, Saat ve Bilet",
    "excerpt": "Lil Zey, 11 Aralık’ta Lefkoşa Berlin Hall’da, 12 Aralık’ta Gazimağusa Leo Club’da. Kıbrıs konserlerinin saat, bilet ve giriş bilgileri.",
    "category": "Magazin",
    "cover_alt": "Mor ışıklarla aydınlatılmış boş sahne ve siyah sahne monitörü",
    "original_source_url": "https://linktr.ee/lilzeylive",
    "content": "<p>Lefkoşa Surlariçi’ndeki Berlin Hall, Lil Zey’in Kıbrıs programındaki ilk durak. Rapçi <strong>11 Aralık 2026 Cuma</strong> burada, <strong>12 Aralık Cumartesi</strong> ise Gazimağusa’daki Leo Club’da sahne alacak. İki bilet kaydında da Kıbrıs saatiyle 22.00 yazıyor. Gazimağusa’da bu saat kapı açılışını gösteriyor.</p>\n<h2>Lefkoşa konseri nerede ve bilet kaç TL?</h2>\n<p>Berlin Hall, Gişe Kıbrıs’ın mekân sayfasında Lefkoşa Surlariçi’nde listeleniyor. Gişe Kıbrıs, cuma gecesi için etkinlik saatini <strong>22.00</strong> ve fiyat aralığının alt sınırını <strong>600 TL</strong> olarak gösteriyor. <a href=\"https://www.gisekibris.com/etkinlikler/lil-zey-x-berlin-lefkosa\">Berlin Hall bilet sayfasında</a> giriş koşulları ve satıştaki seçenekler yer alıyor. Etkinliğe 18 yaş ve üzeri izleyiciler girebiliyor. Ayrı sahne saati duyurulmadı.</p>\n<h2>Gazimağusa’da kapılar kaçta açılıyor?</h2>\n<p>Cumartesi konseri, AdaTickets’ta Lions Garden Club adıyla görünen <strong>Leo Club</strong>’da. <a href=\"https://www.gisekibris.com/etkinlikler/lil-zey-leo-club\">Gişe Kıbrıs’ın Leo Club ilanına</a> göre kapılar <strong>22.00’de</strong> açılıyor ve konser ilerleyen saatlerde başlayacak. Etkinlik 18 yaş ve üzeri izleyicilere açık. 10 Aralık kontrolünde bilet fiyatı <strong>800 TL</strong> olarak listelendi. Sanatçının turne sayfasındaki Gazimağusa bağlantısı <a href=\"https://adatickets.com/etkinlik-detay/lil-zey-leo-club-kibris-etkinlikleri-magusa-12-aralik\">AdaTickets bilet ekranına</a> gidiyor.</p>\n<h2>İki gece için neye dikkat etmeli?</h2>\n<p>Lil Zey, kendi programında iki Kıbrıs durağını da canlı konser olarak duyurdu. Bilet alırken özellikle şehir ve tarihi kontrol edin. Gazimağusa gecesi için biletteki giriş tarihi 12 Aralık Cumartesi. Bilet kategorisi ve kontenjan için gitmeden önce satış sayfasına tekrar bakın.</p>\n<p>Hafta sonunu şehir şehir planlamak için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> bakabilirsiniz. Cumartesi Girne’de kalacaksanız <a href=\"/haber/levent-yuksel-girne-konseri-12-aralik-2026\">Levent Yüksel’in Girne konseri rehberinde</a> kapı ve sahne saatleri ayrı ayrı yer alıyor.</p>\n<p><em>Kapak görseli yapay zekâyla oluşturulmuş temsilî bir konser sahnesidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://linktr.ee/lilzeylive\">Lil Zey’in resmî konser takvimi</a></li>\n<li><a href=\"https://www.gisekibris.com/mekanlar/berlinlefkosa\">Gişe Kıbrıs · Berlin Hall konumu ve güncel fiyat aralığı</a></li>\n<li><a href=\"https://www.gisekibris.com/etkinlikler/lil-zey-leo-club\">Gişe Kıbrıs · Leo Club kapı saati ve giriş koşulları</a></li>\n<li><a href=\"https://adatickets.com/etkinlik-detay/lil-zey-leo-club-kibris-etkinlikleri-magusa-12-aralik\">AdaTickets · Gazimağusa bilet ve mekân kaydı</a></li>\n<li><a href=\"https://www.nrgplay.com/haberler/kibrista-aralik-ayi-konserlerle-geciyor\">NRG Play · Aralık konserleri programı, 2 Aralık 2026</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-10/lil-zey-kibris-konserleri-2026.webp",
    "published_at": "2026-12-10T09:11:28+02:00"
  }),
  editorial({
    "slug": "ael-enosis-paralimni-kibris-kupasi-2026",
    "title": "AEL, Enosis’i 2–1 yenip Kıbrıs Kupası’nda çeyrek finale çıktı",
    "seo_title": "AEL–Enosis Maç Sonucu 2–1 | Kıbrıs Kupası",
    "excerpt": "AEL Limasol, Alphamega Stadı’nda Enosis Paralimni’yi 2–1 yenerek Kıbrıs Kupası’nda çeyrek finale yükseldi. Goller ve ikinci tur programı.",
    "category": "Spor",
    "cover_alt": "Temsili stadyum tünelinden görünen futbol sahası ve sarı mavi tribünler",
    "original_source_url": "https://sports.rik.cy/article/2026/12/9/ael-enp-2-1-ekane-ten-douleia-kai-prokritheke-stous-8/",
    "content": "<p>AEL Limasol, 9 Aralık’ta Alphamega Stadı’nda Enosis Neon Paralimni’yi <strong>2–1</strong> yendi ve Kıbrıs Kupası’nda çeyrek finale yükseldi. Limasol’daki ikinci tur maçında üç gol de ilk yarıda geldi.</p>\n<h2>Goller ve kırmızı kart ne zaman geldi?</h2>\n<p>Jair Tavares, AEL’yi 5. dakikada öne geçirdi. Dimitris Theodorou 18. dakikada Enosis adına eşitliği sağladı. Enosis, Marios Peratikos’un 25. dakikada ikinci sarı kartı görmesiyle 10 kişi kaldı. AEL, 27. dakikada Chinedu Geoffrey’nin penaltısıyla yeniden öne geçti. İkinci yarıda skor değişmedi.</p>\n<h2>AEL ikinci tura nasıl geldi?</h2>\n<p>AEL, kupadaki ilk maçında 3 Kasım’da İraklis Yerolakkou’yu 2–1 geçmişti. Enosis ise eylül ayındaki kura gereği ilk turu maç yapmadan atladı. Kupa karşılaşmasından üç gün önce AEL, aynı stadyumda Apollon’u Diogo Gomes’in golüyle 1–0 yenmişti. <a href=\"/haber/ael-apollon-limasol-derbisi-6-aralik-2026\">Limasol derbisi rehberinde</a> o karşılaşmanın ayrıntıları var.</p>\n<h2>Kupada sırada hangi maç var?</h2>\n<p>AEL, tek maç üzerinden oynanan ikinci turda çeyrek finale çıkan ilk takım oldu. Kıbrıs Futbol Federasyonunun yayımladığı takvimde sıradaki eşleşme, 16 Aralık’taki Krasava–ASIL karşılaşması. İkinci tur programı ocak ayındaki altı maçla tamamlanacak. Adadaki diğer maçlar için <a href=\"/etkinlikler\">Ugavole etkinlik takvimine</a> göz atabilirsiniz.</p>\n<p><em>Kapak görseli yapay zekâyla oluşturulmuş temsilî bir stadyum sahnesidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://sports.rik.cy/article/2026/12/9/ael-enp-2-1-ekane-ten-douleia-kai-prokritheke-stous-8/\">RIK · Maçın golleri ve tur sonucu</a></li>\n<li><a href=\"https://cna.org.cy/en/sports/article/11330033/niki-ael-epi-enp-me-2-1-kai-prokrisi-stoys-8-toy-kypelloy-coca-cola\">Kıbrıs Haber Ajansı · Maç sonucu</a></li>\n<li><a href=\"https://ael.com.cy/en/match/ael-enp/\">AEL · Karşılaşmanın kulüp kaydı</a></li>\n<li><a href=\"https://cfa.com.cy/Gr/news/54170\">Kıbrıs Futbol Federasyonu · İkinci tur takvimi</a></li>\n<li><a href=\"https://www.cfa.com.cy/En/game_details/68153713/68153890\">Kıbrıs Futbol Federasyonu · Limasol derbisi kaydı</a></li>\n<li><a href=\"https://cfa.com.cy/Gr/fixtures/68536100\">Kıbrıs Futbol Federasyonu · İlk tur sonuçları</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-09/ael-enosis-paralimni-kibris-kupasi-2026.webp",
    "published_at": "2026-12-09T09:34:19+02:00",
    "updated_at": "2026-12-10T09:11:28+02:00"
  }),
  editorial({
    "slug": "lefkosa-klasik-otomobil-noel-gecidi-13-aralik-2026",
    "title": "Klasik otomobilli Noel geçidi 13 Aralık’ta Lefkoşa’da",
    "seo_title": "Lefkoşa Noel Geçidi 2026 | Klasik Otomobil Rotası",
    "excerpt": "Lefkoşa’da 13 Aralık 2026 klasik otomobil geçidinin ücretsiz durakları, Engomi ve Stasikratous saatleri ile Eleftheria Meydanı finali.",
    "category": "Kültür",
    "cover_alt": "Noel ışıkları altında Akdeniz sokağında süslenmiş klasik otomobiller",
    "original_source_url": "https://allevents.in/nicosia/cyprus-christmas-parade-2026/200031165295014",
    "content": "<p>Noel süsleriyle donatılan klasik otomobiller 13 Aralık Pazar günü Lefkoşa sokaklarına çıkacak. Cyprus Christmas Parade, sabah Makarios Hastanesi çevresinden başlayıp Engomi ve Stasikratous duraklarından geçerek Eleftheria Meydanı’nda sona erecek. Kıbrıs Klasik Otomobil Gezi Kulübü üyelerinin araçlarını görmek için konvoyun tamamını takip etmek gerekmiyor. Yol üzerindeki duraklar ve meydandaki final ücretsiz.</p>\n<h2>Lefkoşa Noel geçidinin rotası ve saatleri</h2>\n<p>Organizatörün rota listesi, saat 10.00’da Kyriakou Matsi ve Nikis caddelerinden Makarios Hastanesi’ne uzanan ilk etabı gösteriyor. Yerel duyurular, halka açık resmî açılışı aynı saatte hastanede veriyor. Rota listesine göre araçlar hastaneden yaklaşık 11.15’te ayrılacak. Acropoleos Caddesi ve Athalassas kavşağından geçerek 11.30 civarında Stavrou Caddesi’ne ulaşacak, ardından Strovolos ve Başkanlık Sarayı çevresinden Engomi’ye yönelecek.</p>\n<ul>\n<li><strong>12.00 civarı.</strong> Alphamega Engomi’de yaklaşık yarım saatlik durak ve kısa bir gösteri.</li>\n<li><strong>13.30 civarı.</strong> Stasikratous Sokağı’nda otomobilleri yakından görmek ve fotoğraflamak için ikinci durak.</li>\n<li><strong>14.00 civarı.</strong> Konvoy Stasikratous’tan ayrılıp Makarios Caddesi üzerinden eski şehre girecek. Organizatörün listesinde OXI kavşağı ve Faneromeni Kilisesi çevresi de var.</li>\n<li><strong>15.00 civarı.</strong> Eleftheria Meydanı’nda canlı müzik, dans ve kapanış töreni.</li>\n</ul>\n<p>Bu saatler Kıbrıs yerel saatiyle ve yaklaşık olarak veriliyor. Konvoyun kavşaklardan geçişi trafiğe göre öne veya geriye kayabilir. Araçların durduğu Engomi ve Stasikratous, fotoğraf çekmek için bir kavşakta konvoyu beklemekten daha elverişli. Organizatörün tam listesinde, araçların Eleftheria’dan geçip Faneromeni çevresinde tur attıktan sonra kapanış için meydana döneceği de belirtiliyor.</p>\n<h2>Çocuklarla hangi durağa gidilir?</h2>\n<p>Araçlara öncelik verenler için Engomi durağının avantajı, konvoyun yaklaşık 30 dakika kalması. Öğleden sonra merkeze çıkacak aileler Stasikratous’ta otomobilleri gördükten sonra Eleftheria Meydanı’ndaki canlı müzik ve dans programını seçebilir. Organizatörler meydanda bir halk dansları gösterisi ve kostümlü Noel karakterlerinin yer aldığı bir program duyurdu.</p>\n<p>Stasikratous’ta 12 ve 13 Aralık’ta 10.00–20.00 arasında ayrı bir sokak programı da var. Korolar, yerel stantlar ve yiyecek köşeleri, otomobil konvoyu gelmeden önce aynı bölgede vakit geçirmek isteyenlere seçenek sunuyor.</p>\n<p>Belediyenin hafta sonu takviminde cumartesi saat 17.00’de Makarios Caddesi’nden Eleftheria Meydanı’na bir çocuk geçidi de var. Aynı meydanda 12 Aralık Cumartesi <a href=\"/haber/lefkosa-fotograf-maratonu-yardim-pazari-2026\">Lefkoşa Fotoğraf Maratonu ve yardım pazarı</a> düzenlenecek. İki gün için başka durak arıyorsanız <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takvimindeki</a> güncel programlara bakabilirsiniz.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://allevents.in/nicosia/cyprus-christmas-parade-2026/200031165295014\">Cyprus Christmas Parade – organizatörün tam güzergâhı</a></li><li><a href=\"https://en.politis.com.cy/culture/agenda/1080458/classic-cars-music-and-christmas-magic-set-for-nicosia-parade\">Politis – 8 Aralık, açılış ve ücretsiz final</a></li><li><a href=\"https://www.checkincyprus.com/article/90861/e-khristougenniatike-parelase-tes-leukosias-erkhetai-ten-kuriake/\">Check In Cyprus – 8 Aralık, duraklar ve meydan programı</a></li><li><a href=\"https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=4\">Lefkoşa Belediyesi – hafta sonu programları</a></li><li><a href=\"https://knews.kathimerini.com.cy/en/business/cyprus-business-agenda-dec-7%E2%80%9313-2026\">KNEWS – 7 Aralık, Stasikratous hafta sonu programı</a></li></ul>\n<p><em>Kapak görseli, Noel geçidi temasını yansıtan ve yapay zekâyla üretilmiş temsili bir illüstrasyondur.</em></p>",
    "cover_image": "/editorial/2026-12-09/lefkosa-klasik-otomobil-noel-gecidi-13-aralik-2026.webp",
    "published_at": "2026-12-09T09:34:19+02:00"
  }),
  editorial({
    "slug": "eurovision-2027-kibris-sarki-basvurusu",
    "title": "Kıbrıs’ın Eurovision 2027 şarkısı için son başvuru 13 Aralık",
    "seo_title": "Kıbrıs Eurovision 2027 Şarkı Başvurusu | 13 Aralık",
    "excerpt": "George Perris’in Eurovision 2027’de söyleyeceği şarkı için son başvuru 13 Aralık saat 23.59. Kimler başvurabilir, formda hangi belgeler isteniyor?",
    "category": "Magazin",
    "cover_alt": "Stüdyo masasında siyah kulaklık, boş defter ve piyano tuşları",
    "original_source_url": "https://corporate.rik.cy/esc-2027-song-selection/",
    "content": "<p>Kıbrıs’ı Eurovision 2027’de temsil edecek George Perris’in söyleyeceği şarkı için başvurular <strong>13 Aralık 2026 Pazar günü Kıbrıs saatiyle 23.59’da</strong> kapanıyor. Kıbrıs Radyo Televizyon Kurumu CyBC, sanatçıyı seçti ve şarkı için açık çağrı başlattı. Perris, 8 Aralık’ta Yunan kamu yayıncısı ERT’nin sabah programına konuk olduğunda kendisine yaklaşık 150 şarkı gönderildiğinin söylendiğini aktardı. Perris, bir balad söylemek istediğini de anlattı.</p>\n<h2>Kimler şarkı gönderebilir?</h2>\n<p>CyBC, bestecilere, söz yazarlarına ve şarkı yaratıcılarına vatandaşlık ya da ikamet şartı koymuyor. Profesyoneller ve ilk kez böyle bir çağrıya katılanlar başvurabiliyor. Bir kişi veya ekip, her biri koşulları karşılamak kaydıyla birden fazla şarkı gönderebilir. Demoda kullanılan ses değerlendirme içindir. Yarışmada Kıbrıs adına sahne alacak isim George Perris.</p>\n<p>Şarkının özgün olması, <strong>üç dakikayı aşmaması</strong> ve 1 Eylül 2026’dan önce yayımlanmamış veya kamuya açık biçimde seslendirilmemiş olması gerekiyor. Aynı şarkı bu Eurovision sezonunda başka bir ülkenin seçimine gönderilmişse kabul edilmiyor. CyBC, besteyi ve sözleri insanların yaratmasını istiyor. Yapay zekâyla üretilen ya da müziği, sözleri veya başka temel yaratıcı unsurları yapay zekâyla önemli ölçüde şekillenen eserler şartı karşılamıyor.</p>\n<h2>Başvuru formuna ne yükleniyor?</h2>\n<p><a href=\"https://corporate.rik.cy/eurovision-2027-en/\">CyBC’nin çevrim içi formu</a> demo kaydını <strong>WAV formatında</strong> istiyor. Şarkı sözlerinin tamamı, besteci, söz yazarı ve yapımcı bilgileri, başvuru sahibinin iletişim bilgileri ve hak beyanı da gerekiyor. Birden çok eser sahibi adına başvuran kişi, ilgili kişilerin yazılı yetkilerini sunmalı. Dosyayı yükledikten sonra CyBC’nin alındı onayını kontrol edin. Kurum, başvuru zamanını kendi sistemine ulaşan kayıt üzerinden belirliyor.</p>\n<p>Şarkıyı gönderdikten sonra bir tanıtım videosu yayımlamayı düşünüyorsanız değerlendirme sürecini de hesaba katın. Şartlara göre süreç tamamlanana kadar şarkıyı kamuya açıklamak veya yayımlamak için CyBC’nin önceden yazılı onayı gerekiyor.</p>\n<h2>Kıbrıs’ın şarkısı nasıl seçilecek?</h2>\n<p>Kurum önce koşullara uyan başvuruları değerlendirecek. Seçilen şarkılar canlı yayında sunulacak. Resmî şartlara göre sonuçta izleyici oyu ile uzman jüri oyu eşit ağırlık taşıyacak. Eurovision’un resmî takvimi, Kıbrıs’ın şarkı finalini 6 Şubat 2027 Cumartesi günü gösteriyor. Perris, söyleşisinde bu yayın için üç şarkı kaydetmeyi planladığını anlattı. Oylamanın uygulama ayrıntılarını CyBC yayın öncesinde duyuracak.</p>\n<p>Adada bu hafta sonu canlı müzik dinlemek isteyenler için <a href=\"/haber/levent-yuksel-girne-konseri-12-aralik-2026\">Levent Yüksel’in 12 Aralık Girne konserinin saat ve bilet bilgilerini</a> derledik.</p>\n<p><em>Kapak görseli yapay zekâyla oluşturulmuş temsilî bir stüdyo sahnesidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://corporate.rik.cy/esc-2027-song-selection/\">CyBC · Resmî şarkı çağrısı</a></li>\n<li><a href=\"https://cybc-live-c0d88c0c0329463880899f538858-629d3a6.aldryn-media.com/documents/ESC2027_-_OPEN_CALL_FOR_SONG_SUBMISSIONS.pdf\">CyBC · Başvuru şartlarının tam metni</a></li>\n<li><a href=\"https://www.tlife.gr/eidhseis-nea/media/giorgos-perris-epina-kafe-ston-ethniko-kipo-otan-me-kalesan-gia-ti-eurovision-me-akousan-ola-ta-zoa/1805120/amp/\">TLIFE · Perris’in 8 Aralık ERT söyleşisi</a></li>\n<li><a href=\"https://www.eurovision.com/calendar/\">Eurovision · Resmî yarışma takvimi</a></li>\n<li><a href=\"https://ogaegreece.com/kypros-giwrgos-perris-6-fevrouariou-ethnikos-telikos/\">OGAE Greece · ERT söyleşisinin aktarımı</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-09/eurovision-2027-kibris-sarki-basvurusu.webp",
    "published_at": "2026-12-09T09:34:19+02:00"
  }),
  editorial({
    "slug": "pafiakos-knack-roeselare-cev-kupasi-2026",
    "title": "Pafiakos, CEV Kupası’nda Knack Roeselare’ye 3–0 yenildi",
    "seo_title": "Pafiakos–Knack Roeselare Maç Sonucu | 0–3",
    "excerpt": "Knack Roeselare, Baf’ta Pafiakos’u 3–0 yendi. CEV Kupası ilk maçının setleri 23–25, 20–25 ve 21–25 bitti. Rövanş 5 Ocak 2027’de Belçika’da.",
    "category": "Spor",
    "cover_alt": "Turkuaz ışıklı temsili voleybol salonunda filenin hemen üstünde sarı ve mavi top",
    "original_source_url": "https://www-old.cev.eu/Competition-Area/MatchStatistics.aspx?ID=87552&setN=0",
    "content": "<p><strong>Pafiakos–Knack Roeselare maçı</strong>, Belçika ekibinin <strong>3–0</strong> üstünlüğüyle tamamlandı. Erkekler CEV Kupası son 32 turunun 8 Aralık 2026 Salı günü Baf’taki Afrodite Spor Salonu’nda oynanan ilk maçında Pafiakos setleri <strong>23–25, 20–25 ve 21–25</strong> kaybetti. CEV maç kaydına göre üç set toplam 90 dakika sürdü.</p>\n\n<h2>Baf’taki ilk maçın yayın ve tribün bilgisi</h2>\n<p>Karşılaşma Kıbrıs saatiyle 19.30’da, Türkiye saatiyle 20.30’da başladı. Knack Roeselare, 7 Aralık’ta Baf’taki maçı <strong>EuroVolleyTV</strong> üzerinden izleme olanağını duyurmuştu. Setlere ve oyunculara ilişkin ayrıntılar CEV’in maç merkezinde yer alıyor.</p>\n<p>İlk maç için Kıbrıs Voleybol Federasyonu, spor akademilerinin tişörtü veya eşofmanıyla gelen çocuklara, veli ya da refakatçileriyle birlikte Afrodite’nin batı tribününde ücretsiz giriş duyurmuştu. Uygulama, kulüp veya spor dalı ayrımı olmaksızın Kıbrıs’taki tüm spor akademilerini kapsıyordu.</p>\n\n<h2>Rövanş 5 Ocak’ta Belçika’da</h2>\n<p>Pafiakos, Şampiyonlar Ligi elemelerinde Hırvatistan temsilcisi Mladost Zagreb’e elendikten sonra Avrupa sezonuna CEV Kupası’nda devam ediyor. Giorgos Platritis’in çalıştırdığı Baf ekibi, 4 Aralık’ta aynı salonda oynadığı Kıbrıs Ligi maçında Foinikas Pylas’ı 3–0 yendi. Kıbrıs Voleybol Federasyonu, Pafiakos’u son iki sezonun lig şampiyonu olarak kaydediyor.</p>\n<p>İki ayaklı eşleşmenin rövanşı 5 Ocak 2027’de Roeselare’deki REO Arena’da. CEV takvimindeki 20.30 Belçika saati, Kıbrıs’ta 21.30’a ve Türkiye’de 22.30’a karşılık geliyor.</p>\n<p>İlk maçı kazanan Knack, rövanşı da kazanırsa son 16’ya kalacak. Pafiakos Belçika’da galip gelirse ekipler birer galibiyete ulaşacak. CEV’in bu sezon uyguladığı kurala göre bu durumda, maçların set skorları ne olursa olsun turu rövanşın hemen ardından oynanacak altın set belirleyecek. Altın set 15 sayıya oynanıyor ve kazanmak için en az iki sayı fark gerekiyor.</p>\n<p>Adadaki diğer spor karşılaşmaları için <a href=\"/spor\">Ugavole Spor</a> sayfasına, yaklaşan programlar için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> bakabilirsiniz.</p>\n\n<p><em>Kapak, yapay zekâyla oluşturulmuş temsili bir voleybol görselidir.</em></p>\n\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www-old.cev.eu/Competition-Area/MatchStatistics.aspx?ID=87552&amp;setN=0\">CEV Baf maç merkezi</a> ve <a href=\"https://www-old.cev.eu/Competition-Area/MatchPage.aspx?CID=13348&amp;ID=1949&amp;PID=3546&amp;mID=87568\">rövanş takvimi</a></li>\n<li><a href=\"https://volleyball.org.cy/archives/153466\">Kıbrıs Voleybol Federasyonu maç ve giriş duyurusu</a> ve <a href=\"https://volleyball.org.cy/archives/153496\">yerel lig takvimi</a></li>\n<li><a href=\"https://knackvolley.be/\">Knack Roeselare’nin 7 Aralık yayın duyurusu</a> ve <a href=\"https://www.eurovolley.tv/\">EuroVolleyTV</a></li>\n<li><a href=\"https://inside.cev.eu/articles/cev/cev-announces-revisited-golden-set-rule/\">CEV’in güncel altın set kuralı</a></li>\n<li><a href=\"https://lemesosblog.com/i-pafos-ypodechetai-ti-rozelare-stous-32-tou-cev-cup/\">Lemesos Blog’un 7 Aralık tarihli maç haberi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-08/pafiakos-knack-roeselare-cev-kupasi-2026.webp",
    "published_at": "2026-12-08T09:20:30+02:00",
    "updated_at": "2026-12-08T22:09:55+02:00"
  }),
  editorial({
    "slug": "levent-yuksel-girne-konseri-12-aralik-2026",
    "title": "Levent Yüksel 12 Aralık’ta Girne’de sahne alacak",
    "seo_title": "Levent Yüksel Girne Konseri 2026 | Saat ve Bilet",
    "excerpt": "Levent Yüksel’in 12 Aralık’ta Girne Merit Royal Diamond Hotel’deki konseri 22.30’da başlayacak. Kapı saati, bilet ve giriş koşulları.",
    "category": "Magazin",
    "cover_alt": "Mavi sahnede sıcak ışıkla aydınlanan mikrofon ve arkada bulanık oturma düzeni",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/levent-yuksel-12-aralik",
    "content": "<p>Levent Yüksel, 12 Aralık 2026 Cumartesi akşamı Girne’nin Alsancak bölgesindeki Merit Royal Diamond Hotel’de sahne alacak. Merit’in konser takviminde yer alan gecenin kapıları Kıbrıs saatiyle <strong>21.00’de açılacak</strong>, konser <strong>22.30’da başlayacak</strong>. Bilet ilanının üst kısmında görünen 21.00, organizatörün giriş için duyurduğu saat. Cumartesi akşamı için yemek veya ulaşım planı yapanların iki saati ayrı ayrı hesaba katmasında fayda var.</p>\n<h2>Konser nerede ve oturma düzeni nasıl?</h2>\n<p>Konser, Merit Royal Diamond Hotel’in Alsancak’taki adresinde yapılacak. Merit, aynı bölgedeki Royal ve Royal Premium otelleri için ayrı kayıtlar yayımlıyor. Navigasyonda otelin tam adını, <strong>Merit Royal Diamond Hotel</strong> olarak aramak, özellikle bölgeye ilk kez gidenler için işe yarar. Gece oturmalı düzende yapılacak. Organizatör, yerleşimi bilet kategorisine ve rezervasyon sırasına göre düzenleyeceğini belirtiyor.</p>\n<h2>Bilet ve giriş koşulları</h2>\n<p>Gişe Kıbrıs’ın 8 Aralık’ta kontrol edilen konser listesinde bilet fiyatı <strong>8.000 TL</strong> olarak görünüyordu. Satıcı, girişte bilet ve barkod kontrolü yapacağını, satın alınan biletlerde değişim veya devir kabul etmediğini belirtiyor. Konser <strong>18 yaş ve üzeri</strong> katılımcılara açık. Etkinlik için özenli giyim isteniyor. Satış koşullarında şort ve terlikle girişe izin verilmeyeceği de belirtiliyor.</p>\n<p>Arkadaş grubuyla plan yapanlar için oturma düzeni kadar rezervasyon koşulları da önemli. Otel, kadın ve erkek katılımcı sayısının eşit olmadığı rezervasyonları bedel iadesi yapmadan iptal etme hakkını saklı tuttuğunu duyuruyor. Ödeme öncesinde son fiyatı, yer durumunu ve grubunuz için geçerli koşulları bilet ekranında kontrol edin. Etkinlik boyunca kokteyl menü ile alkollü ve alkolsüz içecek servisi duyuruldu. Barkodunuzu da salona varmadan telefonunuzda hazır edebilirsiniz.</p>\n<h2>Med Cezir’den bugüne</h2>\n<p>Yüksel’in ilk albümü <em>Med Cezir</em> 1993’te yayımlandı. “Tuana”, “Kadınım” ve “Dedikodu” aynı albümde yer alıyor. “Tuana”nın 2025’te çıkan <em>30. Yıl Senfonik</em> projesinde bir canlı yorumu da var. Hafta sonu öncesi aynı parçanın iki kaydına kulak vermek, Yüksel’in yıllar içinde sesini farklı düzenlemelerde nasıl kullandığını duymak için iyi bir başlangıç. Konser duyurusunda şarkı listesi yer almıyor.</p>\n<p>Cumartesiye başka bir durak eklemek isteyenler, <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takviminde</a> Girne ve çevresindeki konserleri, sergileri ve sahne programlarını karşılaştırabilir. Aynı akşam başka bir pop konseri arayanlar için Acapulco Live’da <a href=\"/haber/ido-tatlises-girne-konseri-12-aralik-2026\">İdo Tatlıses konseri</a> de programda.</p>\n<p><em>Kapak görseli yapay zekâyla oluşturulmuş temsilî bir konser sahnesidir.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.merithotels.com/konserler\">Merit Hotels · Konser takvimi</a></li>\n<li><a href=\"https://www.gisekibris.com/etkinlikler/levent-yuksel-12-aralik\">Gişe Kıbrıs · Konser koşulları</a></li>\n<li><a href=\"https://www.gisekibris.com/tr\">Gişe Kıbrıs · Güncel bilet listesi</a></li>\n<li><a href=\"https://www.merithotels.com/iletisim\">Merit Hotels · Otel konumu</a></li>\n<li><a href=\"https://paradiseproduction.com.tr/sanatcilar/levent-yuksel/\">Paradise Production · Sanatçı biyografisi</a></li>\n<li><a href=\"https://music.apple.com/tr/artist/levent-y%C3%BCksel/264449403\">Apple Music · Albüm ve canlı kayıtlar</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-08/levent-yuksel-girne-konseri-12-aralik-2026.webp",
    "published_at": "2026-12-08T09:20:30+02:00"
  }),
  editorial({
    "slug": "leventis-afterlife-of-things-lefkosa-2026",
    "title": "Lefkoşa’da şişe kapakları ve jüt çuvallar galeriye taşınıyor",
    "seo_title": "The Afterlife of Things Lefkoşa’da | Leventis Galerisi",
    "excerpt": "The Afterlife of Things 8 Aralık’ta Lefkoşa’da açılıyor. Leventis Galerisi’ndeki serginin ziyaret saatleri, 13 Aralık turu ve film programı.",
    "category": "Kültür",
    "cover_alt": "Açık renk sergi kaidesinde metal şişe kapakları, bordo dokuma ve jüt kumaş",
    "original_source_url": "https://leventisgallery.org/event/the-afterlife-of-things/",
    "content": "<p>Lefkoşa’daki A. G. Leventis Galerisi’nde <em>The Afterlife of Things</em> sergisi 8 Aralık Salı günü 19.00’da açılıyor. Bir sanatçının metal şişe kapaklarını dokuma gibi yan yana getirdiği sergi, Afrika ve diasporasından 13 sanatçının işlerini buluşturuyor. Geçici sergi salonu 9 Aralık’tan itibaren normal ziyaret düzenine geçecek ve sergi 23 Mayıs 2027’ye kadar sürecek.</p>\n<h2>Bir şişe kapağının galeride ne işi var?</h2>\n<p>Sergide gündelik hayattan tanıdığımız plastik, kumaş, jüt çuval ve metal parçaları heykellere ve yerleştirmelere dönüşüyor. Sergiye katılan El Anatsui’nin işinde tel ile birleştirilen metal şişe kapakları, ışığı yansıtan dokuma benzeri bir yüzey oluşturuyor. Birkaç adım yaklaşınca uzaktan bir bütün gibi görünen yüzeyin hangi parçalardan yapıldığı seçiliyor. Leilah Babirye, Ibrahim Mahama ve Tschabalala Self de sergideki isimler arasında.</p>\n<p>Sergiyi galeri ekibiyle birlikte hazırlayan küratör Maria Varnava, bu malzemeleri geçmişleriyle birlikte ele alıyor. Bir çuvalın nereden geldiği, ne taşımak için kullanıldığı ve kimin elinden geçtiği gibi sorular, serginin emek ve ticaret tarafını açıyor. Gezerken bir eserin önce malzemesine, sonra o malzemenin gündelik hayattaki işine bakmak, serginin farklı sanatçıları arasında bağlantı kurmanın bir yolu.</p>\n<h2>Ziyaret saatleri, Yunanca tur ve film</h2>\n<p>8 Aralık’taki açılışın ardından sergi çarşamba günleri 10.00–20.00, perşembeden pazara 10.00–17.00 arasında gezilebilecek. Pazartesi, salı ve resmî tatillerde galeri kapalı. Adres Anastasios G. Leventis Sokağı 5. Galerinin standart giriş ücreti 5 avro ve 18 yaş altına giriş ücretsiz. Galeride basamaksız giriş ve bütün katlara ulaşan asansör var.</p>\n<p>Sergiyi rehberle gezmek isteyenler için 13 Aralık Pazar günü 12.00–13.00 arasında Yunanca tur düzenleniyor. Kontenjan sınırlı ve rezervasyon gerekli. Galeri, hafta içi 09.00–13.00 ve 14.00–16.30 arasında +357 22 668838 numarasından veya galerinin etkinlik sayfasındaki e-posta adresinden rezervasyon alıyor.</p>\n<p>Serginin sinema programı da 9 Aralık Çarşamba 19.30’da, Krzysztof Kieślowski’nin <em>The Double Life of Véronique</em> filmiyle başlıyor. Aynı binadaki Constantine Leventis Salonu’nda yapılacak gösterimde Yunanca ve İngilizce altyazı bulunuyor. Film gösterimi 5 avro ve ayrıca rezervasyon gerektiriyor.</p>\n<p>Lefkoşa’da çağdaş sanatla devam etmek isteyenler <a href=\"/haber/nimac-who-owns-the-pedestals-lefkosa-2026\">NiMAC’taki Who Owns the Pedestals sergisine</a> ve <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takvimine</a> göz atabilir.</p>\n<p><em>Kapak, serginin malzeme temasını anlatan yapay zekâyla üretilmiş temsili bir görseldir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://leventisgallery.org/event/the-afterlife-of-things/\">A. G. Leventis Galerisi – sergi, küratör ve ziyaret saatleri</a></li><li><a href=\"https://knews.kathimerini.com.cy/en/business/cyprus-business-agenda-dec-7%E2%80%9313-2026\">KNEWS – 7 Aralık gündemi ve açılış saati</a></li><li><a href=\"https://dialogos.com.cy/wp-content/uploads/2026/11/19112026.pdf#page=16\">Dialogos – El Anatsui’nin sergideki eseri</a></li><li><a href=\"https://leventisgallery.org/visit/plan-your-visit/\">A. G. Leventis Galerisi – standart giriş ve erişilebilirlik</a></li><li><a href=\"https://leventisgallery.org/el/event/special-guided-tour-afterlife-gr/\">A. G. Leventis Galerisi – Yunanca tur ve rezervasyon</a></li><li><a href=\"https://leventisgallery.org/event/film-screening-the-double-life-of-veronique/\">A. G. Leventis Galerisi – 9 Aralık film gösterimi</a></li></ul>",
    "cover_image": "/editorial/2026-12-08/leventis-afterlife-of-things-lefkosa-2026.webp",
    "published_at": "2026-12-08T09:20:30+02:00"
  }),
  editorial({
    "slug": "kibris-kids-fest-lefkosa-2026",
    "title": "Kıbrıs Kids Fest 12–13 Aralık’ta Lefkoşa’da",
    "seo_title": "Kıbrıs Kids Fest Lefkoşa | 12–13 Aralık 2026",
    "excerpt": "Kıbrıs Kids Fest, 12–13 Aralık’ta Lefkoşa Mısırlızade Sahnesi’nde. Paw Patrol, Kuromi ve Dostları, Tom ve Jerry seansları ve bilet bilgileri.",
    "category": "Eğlence",
    "cover_alt": "Renkli yıldızlar ve kırmızı perdelerle süslenmiş temsili çocuk tiyatrosu sahnesi",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/tom-ve-jerry-kibris-kids-fest",
    "content": "<p>Kıbrıs Kids Fest, 12 ve 13 Aralık 2026’da Lefkoşa’daki Mısırlızade Sahnesi’ne üç çocuk oyunu getiriyor. Paw Patrol sabah ve akşamüstü olmak üzere iki kez sahneye çıkacak. Kuromi ve Dostları öğlen, Tom ve Jerry ise öğleden sonra izlenebilecek. Cumartesi ve pazarın programı aynı.</p>\n<h2>12 ve 13 Aralık sahne programı</h2>\n<ul>\n<li><strong>11.00</strong> Paw Patrol</li>\n<li><strong>13.00</strong> Kuromi ve Dostları</li>\n<li><strong>15.00</strong> Tom ve Jerry</li>\n<li><strong>17.00</strong> Paw Patrol</li>\n</ul>\n<p>Her seans için yaklaşık 45 dakika ayrılmış. Sabah 11.00’de başlayan Paw Patrol 11.45’te, günün son gösterimi ise 17.45’te bitiyor. Üç oyunun tamamı aynı salonda. Bilet sayfalarında gösterimler ayrı ayrı yer alıyor ve satın alırken hem tarih hem seans seçiliyor.</p>\n<p>Aynı gün iki oyun görmek isteyen ailelerin ardışık seanslar arasında bir saat 15 dakikası var. Kuromi’nin oyunu 13.45’te bitiyor ve Tom ile Jerry 15.00’te perde açıyor. Biletleri alırken iki oyunun da aynı güne seçildiğini kontrol edin.</p>\n<h2>Bilet seçenekleri ve giriş bilgileri</h2>\n<p>AdaTickets’in 7 Aralık’ta görüntülenen sayfalarında tek kişilik giriş ile iki kişilik 1+1 seçeneği ayrı ayrı 330 TL olarak listeleniyordu. 13 yaşına kadar geçerli çocuk bileti seçeneği 1 TL görünüyordu. Satış sayfası, 1+1 seçeneğinin iki kişiye tek QR kodla giriş hakkı verdiğini belirtiyor. Gişe Kıbrıs, üç yaş ve üzerindeki çocuklar için bilet gerektiğini duyuruyor. Ödeme öncesinde seçtiğiniz seansın fiyatını, bilet türünü ve güncel kontenjanı kontrol edin.</p>\n<p>Sahne, Gişe Kıbrıs’ta Rauf Denktaş Üniversitesi Kültür Merkezi ve eski Mısırlızade Sineması adıyla da geçiyor. Haritada yer ararken bu adları kullanabilirsiniz. AdaTickets, girişte biletin QR kodunun gösterilmesini istiyor. Dijital bileti telefonda önceden hazır etmek ve birlikte girecek kişilerin aynı seansı seçtiğini kontrol etmek kapıda zaman kazandırabilir.</p>\n<p>Hafta sonuna başka bir durak eklemek isterseniz <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takviminde</a> Lefkoşa ve adanın diğer şehirlerindeki programlara bakabilirsiniz.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://adatickets.com/etkinlik-detay/paw-patrol-kibris-kids-fest-misirlizade-sahnesi-lefkosa-13-aralik\">AdaTickets · Paw Patrol seansları</a></li>\n<li><a href=\"https://adatickets.com/etkinlik-detay/kuromi-ve-dostlari-kibris-kids-fest-misirlizade-sahnesi-lefkosa-12-aralik\">AdaTickets · Kuromi ve Dostları seansları</a></li>\n<li><a href=\"https://adatickets.com/etkinlik-detay/tom-ve-jerry-kibris-kids-fest-misirlizade-sahnesi-lefkosa-12-aralik\">AdaTickets · Tom ve Jerry seansları</a></li>\n<li><a href=\"https://www.gisekibris.com/etkinlikler/tom-ve-jerry-kibris-kids-fest\">Gişe Kıbrıs · Yaş ve mekân bilgisi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-07/kibris-kids-fest-lefkosa-2026.webp",
    "published_at": "2026-12-07T09:27:25+02:00"
  }),
  editorial({
    "slug": "lefkosa-fotograf-maratonu-yardim-pazari-2026",
    "title": "Lefkoşa’da fotoğraf maratonu ve yardım pazarı 12 Aralık’ta",
    "seo_title": "Lefkoşa Fotoğraf Maratonu ve Yardım Pazarı | 12 Aralık",
    "excerpt": "Eleftheria Meydanı’nda 12 Aralık fotoğraf maratonu için kayıt 08.30’da, yarışma 10.00’da. Yardım pazarının saatleri ve katılım ayrıntıları.",
    "category": "Kültür",
    "cover_alt": "Lefkoşa’nın taş sokaklarından esinlenen fotoğraf baskıları ve ahşap masada duran makine",
    "original_source_url": "https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=4",
    "content": "<p>Lefkoşa’nın Eleftheria Meydanı, 12 Aralık 2026 Cumartesi günü hem fotoğraf çekmek hem de bir fotoğraf baskısı seçmek isteyenleri buluşturacak. Kıbrıs Fotoğraf Derneği’nin Lefkoşa şubesi, Lefkoşa Belediyesiyle birlikte beşinci uluslararası fotoğraf maratonunu düzenliyor. Aynı meydanda derneğin ilk yardım amaçlı fotoğraf pazarı da kurulacak. Yarışmaya katılacaklar için kayıt 08.30’da, baskılara bakmak isteyenler için pazar 10.00’da başlıyor.</p>\n<h2>Fotoğraf maratonuna nasıl katılınır?</h2>\n<p>Derneğin etkinlik duyurusuna göre yarışma kaydı Eleftheria Meydanı’nda <strong>08.30’da</strong> açılacak, çekim <strong>10.00’da</strong> başlayacak. Yarışmaya katılım 5 avro. Hem amatörler hem de profesyoneller telefonlarıyla veya fotoğraf makineleriyle katılabiliyor. Konular başlangıçtan hemen önce açıklanacağı için sabah meydana gelirken ne çekeceğinize karar vermeniz gerekmiyor. Organizasyon, en yüksek puan için 100 avro ödül duyurdu.</p>\n<p>Teslim saati veya çekim sınırı gibi ayrıntıları öğrenmek isteyenler, derneğin Lefkoşa şubesine <a href=\"https://cpsnicosia.com.cy/en/contact\" target=\"_blank\" rel=\"noopener noreferrer\">resmî iletişim sayfasından</a> ulaşabilir.</p>\n<h2>Yardım pazarı 10.00–20.00 arasında</h2>\n<p>Yarışmacılar çekime başlarken meydandaki bir başka program da açılacak. Yardım pazarı için dernek üyeleri ve fotoğraf dostları kendi çalışmalarını gönüllü olarak bağışladı. Ziyaretçiler bu baskılardan birini satın alabilecek. Dernek, pazar gelirinin tamamının kalp hastalığı olan çocuklara ve ailelerine destek veren Ebeveynler ve Dostlar Derneğine aktarılacağını duyurdu.</p>\n<p>Pazara uğramak isteyenler için esas saat aralığı <strong>10.00–20.00</strong>. Duyurudaki 5 avro, fotoğraf maratonuna kayıt ücreti. Pazar duyurusunda baskı fiyatları yer almıyor. Belediyenin Noel programındaki 09.00–20.00 satırı ise iki etkinliği birlikte gösteriyor. Meydana sabah erkenden gidecekseniz kayıt saatini, yalnızca baskılara göz atmayı planlıyorsanız pazarın açılışını esas alın. Saatler Kıbrıs yerel saatiyle.</p>\n<p>Belediyenin aynı meydan için duyurduğu programda 11.00’de çocuk kitabı sunumu ve masal anlatımı, 11.30’da Terra Santa korosu var. Saat 17.00’de ise çocukların Noel geçidi Makariou Caddesi’nden meydana doğru ilerleyecek. Bu programı pazar ziyaretinizle birleştirebilirsiniz.</p>\n<p>Aynı meydanda kurulan <a href=\"/haber/lefkosa-handmade-noel-pazari-2026\">Handmade Noel Pazarı</a> 12–13 Aralık’ta 11.00–20.00 arasında açık. El işi tezgâhları, fotoğraf baskılarının satıldığı yardım pazarından ayrı bir etkinlik.</p>\n<p>Lefkoşa’da aynı gün için başka bir durak arıyorsanız <a href=\"/etkinlikler\">Ugavole Kıbrıs Etkinlik Takvimi</a> üzerinden şehir ve tarihe göre programı inceleyebilirsiniz.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Lefkoşa Belediyesi’nin 12 Aralık programı, sayfa 4</a></li>\n<li><a href=\"https://allevents.in/event/200031209541853\" target=\"_blank\" rel=\"noopener noreferrer\">Kıbrıs Fotoğraf Derneği Lefkoşa şubesinin maraton duyurusu</a></li>\n<li><a href=\"https://allevents.in/event/200031110991232\" target=\"_blank\" rel=\"noopener noreferrer\">Kıbrıs Fotoğraf Derneği Lefkoşa şubesinin yardım pazarı duyurusu</a></li>\n<li><a href=\"https://cypruseventsmap.com/events/photography-becomes-an-act-of-love/\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Events Map’in 6 Aralık’ta kontrol ettiği pazar kaydı</a></li>\n<li><a href=\"https://pediheart.org.cy/el/what_we_do/\" target=\"_blank\" rel=\"noopener noreferrer\">Gelirin aktarılacağı derneğin destek çalışmaları</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-07/lefkosa-fotograf-maratonu-yardim-pazari-2026.webp",
    "published_at": "2026-12-07T09:27:25+02:00"
  }),
  editorial({
    "slug": "limasol-dunya-kiyi-oltaciligi-sampiyonasi-2026",
    "title": "Limasol’da Dünya Kıyı Oltacılığı Şampiyonası",
    "seo_title": "Limasol Dünya Kıyı Oltacılığı Şampiyonası | 8–11 Aralık",
    "excerpt": "Limasol’da Dünya Kıyı Oltacılığı Şampiyonası 8–11 Aralık’ta Lady’s Mile Plajı’nda. Yarışlar 10.00–14.00 arasında ve seyir ücretsiz.",
    "category": "Spor",
    "cover_alt": "Limasol kıyısından esinlenen temsili plajda denize doğru uzanan oltalar",
    "original_source_url": "https://www.visitcyprus.com/event/33rd-shore-angling-world-championship-for-clubs-7-11-12-2026/",
    "content": "<p><strong>Limasol’da Dünya Kıyı Oltacılığı Şampiyonası</strong>, Lady’s Mile Plajı’nda 8–11 Aralık 2026 tarihlerinde dört yarış günüyle devam edecek. Kıbrıs Sportif Balıkçılık Federasyonu’nun düzenlediği 33. kulüpler şampiyonasında resmî antrenman 7 Aralık Pazartesi yapılacak. Salıdan cumaya müsabakalar Kıbrıs saatiyle <strong>10.00–14.00</strong> arasında. Yarışları kıyıdan izlemek ücretsiz.</p>\n\n<h2>Lady’s Mile’da dört günlük yarış programı</h2>\n<p>7 Aralık Pazartesi günü 10.00–14.00 arasında takımlar resmî antrenmana çıkacak. İlk puanlı yarış 8 Aralık Salı. İkinci yarış 9 Aralık Çarşamba, üçüncüsü 10 Aralık Perşembe, dördüncüsü 11 Aralık Cuma günü yapılacak. Dört günün de başlama ve bitiş saatleri aynı. Türkiye’den programı takip edenler için yarış aralığı 11.00–15.00.</p>\n<p>Uluslararası federasyonun takviminde organizasyonun tamamı 5–12 Aralık olarak yer alıyor. Bu aralık kafilelerin gelişini ve şampiyona programının diğer bölümlerini de içeriyor. Kıyıdaki müsabakaları görmek isteyenler için tarih 8–11 Aralık, adres ise Limasol’daki Lady’s Mile Plajı. Gitmeden önce Visit Cyprus sayfasındaki konum bağlantısına ve resmî programa bakabilirsiniz.</p>\n\n<p>Lady’s Mile, Akrotiri Yarımadası’nın doğu kıyısında. Program, yarışmacıların yem dağıtımı için saat 08.10’da hazırlığa başlayacağını gösteriyor. Seyir için esas saat 10.00. Cuma günü kıyıdaki son yarış 14.00’te tamamlanacak. Saat 19.00’da planlanan kapanış töreni, gündüz müsabakalarının ardından programın ayrı bir bölümü.</p>\n\n<h2>Beş kıyı bölümü, 16 kulüp</h2>\n<p>Şampiyonanın kayıt listesinde sekiz ülkeden 16 kulüp var. Ev sahibi Kıbrıs’ı Mediterranean Sport Fishing Club ve S.I.S.E.A.L. Club temsil ediyor. Belçika, Fransa, Almanya, İtalya, Hollanda, Portekiz ve İspanya’dan da takımlar kayıtlı. Kıbrıs’ın iki kulübü beş yarışmacı ve birer yedekle listede yer alıyor.</p>\n<p>Yarışmacılar uzun oltalarıyla sahilden denize atış yapıyor. Parkur kıyı boyunca beş bölüme ayrılıyor ve her kulüpten bir sporcu her bölümde yarışıyor. Takım sıralamasında, sporcuların kendi bölümlerinde aldığı dereceler hesaba katılıyor. Sahilde farklı noktalara dağılmış sporcuları gördüğünüzde aynı kulübün yarışının neden tek bir yerde geçmediğini bu düzen açıklıyor.</p>\n<p>Katılımcı listesinde kıyı bölümleri A’dan E’ye kadar harflerle gösteriliyor. Şampiyonayı ilk kez izleyecekseniz iki Kıbrıs kulübünün adını not edip programdaki herhangi bir yarış gününde sahile uğrayabilirsiniz. Adadaki diğer karşılaşmalar için <a href=\"/spor\">Ugavole Spor</a> sayfasına, bu haftanın programları için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> bakabilirsiniz.</p>\n<p><em>Kapak, kıyı oltacılığını anlatmak için yapay zekâyla oluşturulmuş temsili bir illüstrasyondur.</em></p>\n\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.visitcyprus.com/event/33rd-shore-angling-world-championship-for-clubs-7-11-12-2026/\">Visit Cyprus etkinlik sayfası ve konum</a></li>\n<li><a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/10/shore-PROGRAM.pdf\">Resmî şampiyona programı</a></li>\n<li><a href=\"https://fips-m.cips-fips.com/championships/2026-shore-angling-clubs/\">Uluslararası federasyon takvimi</a> ve <a href=\"https://competicion.fepyc.com/rkwfips/deportistas_MMC.php?id_competicion=260190\">katılımcı listesi</a></li>\n<li><a href=\"https://afentiko.eu/afixeis-lemesos-pagkosmio-alieias-ladys-mile-20261205-12/\">Afentiko’nun 5 Aralık tarihli yerel haberi</a></li>\n<li><a href=\"https://lemesosblog.com/pagkosmio-protathlima-alieias-sto-ladys-mile/\">Lemesos Blog yarış formatı</a> ve <a href=\"https://lemesosblog.com/ladys-mile-pagkosmio-protathlima-alieias-aktis-6-11-dekemvriou-2026/\">5 Aralık tarihli program haberi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-07/limasol-dunya-kiyi-oltaciligi-sampiyonasi-2026.webp",
    "published_at": "2026-12-07T09:27:25+02:00"
  }),
  editorial({
    "slug": "magusa-turk-gucu-dogan-turk-birligi-7-aralik-2026",
    "title": "Mağusa Türk Gücü–Doğan Türk Birliği maçı ne zaman?",
    "seo_title": "Mağusa Türk Gücü–Doğan Türk Birliği Maçı | Saat, Yayın",
    "excerpt": "Mağusa Türk Gücü–Doğan Türk Birliği maçı 7 Aralık’ta Gazimağusa’da. Kıbrıs’ta 19.00, Türkiye’de 20.00’de başlayacak zirve mücadelesi BRT-2’de.",
    "category": "Spor",
    "cover_alt": "Projektörle aydınlanan çim sahanın beyaz çizgisinde siyah-beyaz futbol topunun temsili çizimi",
    "original_source_url": "https://ktff.org/maclar/25417",
    "content": "<p><strong>Mağusa Türk Gücü–Doğan Türk Birliği maçı</strong>, 7 Aralık 2026 Pazartesi günü Gazimağusa Dr. Fazıl Küçük Stadı’nda oynanacak. AKSA Süper Lig’in 13. hafta karşılaşması Kıbrıs saatiyle <strong>19.00</strong>, Türkiye saatiyle <strong>20.00</strong>’de başlayacak. Bayrak Radyo Televizyon Kurumu, maçı <strong>BRT-2</strong> ekranlarından canlı yayımlayacağını duyurdu.</p>\n\n<h2>Gazimağusa’da bir puanlık zirve randevusu</h2>\n<p>Doğan Türk Birliği, 12 maçta 32 puanla lider. Mağusa Türk Gücü ise 11 maçta topladığı 31 puanla ikinci sırada. İki takımın da 10 galibiyeti var ve ikisi de ligde henüz yenilmedi. Aradaki bir puanlık fark, Doğan’ın iki, Mağusa’nın bir beraberlik almış olmasından geliyor. Mağusa’nın bir maç eksiği olduğu için pazartesi gecesi karşılaşma bittiğinde de iki ekibin oynadığı maç sayısı farklı kalacak.</p>\n<p>Ev sahibi kazanırsa 34 puanla ilk sırayı alacak. Beraberlikte Doğan Türk Birliği 33 puanla liderliğini koruyacak, Mağusa 32 puana çıkacak. Doğan sahadan üç puanla ayrılırsa 35 puana ulaşacak ve farkı dörde çıkaracak. Cumartesi günü Değirmenlik’i 4–2 yenen üçüncü sıradaki China Bazaar Gençlik Gücü ise 28 puanda.</p>\n\n<h2>İki takımın son lig maçları nasıl bitti?</h2>\n<p>Mağusa Türk Gücü 12. haftada Lefkoşa deplasmanında Çetinkaya’yı 3–2 geçti. Doğan Türk Birliği de Girne’de Esentepe’yi 4–1 yendi. Federasyonun 6 Aralık sabahı yayımdaki tablosuna göre Doğan ligde 40, Mağusa 37 gol attı. Her iki ekip de dokuz gol yedi.</p>\n<h2>13. hafta ne zaman tamamlanacak?</h2>\n<p>13. haftanın beş karşılaşması 5 Aralık Cumartesi oynandı. Günün sonuçları arasında Küçük Kaymaklı’nın Dumlupınar karşısındaki 4–0’lık galibiyeti ve Alsancak Yeşilova’nın Mesarya deplasmanında aldığı 6–2’lik sonuç da var. Pazartesi günü Gazimağusa’daki maça paralel olarak Baf Ülkü Yurdu ile Yenicami de Güzelyurt Üner Berkalp Stadı’nda Kıbrıs saatiyle 19.00’da karşılaşacak. Gazimağusa’daki maçı, yerel spor basınında yayımlanan hakem programına göre Turgay Misk yönetecek.</p>\n<p>Kıbrıs futbolundaki diğer haberler için <a href=\"/spor\">Ugavole’un Kıbrıs futbolu ve fikstür sayfasına</a> bakabilirsiniz. Maç bilgisi <a href=\"/etkinlikler\">Ugavole etkinlik takviminde</a> de yer alıyor.</p>\n\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://ktff.org/maclar/25417\">KTFF maç merkezi</a></li>\n<li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/puan-durumu\">KTFF puan durumu</a> ve <a href=\"https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=13\">13. hafta fikstürü</a></li>\n<li><a href=\"https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=12\">KTFF 12. hafta sonuçları</a></li>\n<li><a href=\"https://brtk.net/aksa-futbol-ligleri-13-hafta-heyecani-yarin-baslayacak/\">BRTK canlı yayın duyurusu</a> ve <a href=\"https://brtk.net/aksa-super-lig-12-hafta-tamamlandi/\">12. hafta özeti</a></li>\n<li><a href=\"https://tribunkibris.com/super-ligde-zorlu-gunu/\">Tribün Kıbrıs maç ve hakem programı</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-06/magusa-turk-gucu-dogan-turk-birligi-7-aralik-2026.webp",
    "published_at": "2026-12-06T12:59:17+02:00"
  }),
  editorial({
    "slug": "baf-lefkosa-film-muzigi-konserleri-2026",
    "title": "Baba filminin müziği Baf ve Lefkoşa’da canlı çalınacak",
    "seo_title": "Baf ve Lefkoşa Film Müziği Konserleri | 10–11 Aralık",
    "excerpt": "Kıbrıs Senfoni Orkestrası 10 Aralık’ta Baf’ta, 11 Aralık’ta Lefkoşa’da Baba’nın da aralarında olduğu filmlerin müziklerini çalacak.",
    "category": "Kültür",
    "cover_alt": "Loş tiyatro sahnesinde piyano, çello ve kıvrılmış film şeridiyle temsili bir konser kapağı",
    "original_source_url": "https://www.cyso.org.cy/?p=14773",
    "content": "<p><em>Baba</em> filminin müziği, Kıbrıs Senfoni Orkestrası’nın <strong>10 Aralık 2026’da Baf’ta, 11 Aralık’ta Lefkoşa’da</strong> vereceği konserlerde canlı çalınacak. Şef Yiannis Protopapas’ın yönetiminde Nino Rota ve Nikos Kypourgos’un müziklerinin buluştuğu iki konser de Kıbrıs saatiyle 20.30’da.</p>\n<h2>Baba’dan Never on Sunday’e</h2>\n<p>Programın bir ucunda Nino Rota var. <em>Baba</em>, <em>Amarcord</em> ve <em>8½</em> için yazdığı müziklerle <em>A Time for Us</em> aynı akşamın repertuvarında. Rota’yı yalnızca <em>Baba</em> ile tanıyanlar için Fellini filmlerinden gelen parçaları da canlı dinlemek, bestecinin farklı filmlerde nasıl bir ses kurduğunu duymak için iyi bir fırsat.</p>\n<p>Diğer uçta ise besteci Nikos Kypourgos’un <em>Sweet Suite</em> adlı eseri var. Kypourgos, Manos Hadjidakis’in dokuz film müziğinden aldığı temalarla bu orkestra eserini besteledi. <em>Never on Sunday</em> ve <em>The 300 Spartans</em> bu seçkinin iki örneği. İki seçki, film müziğini sahneye farklı biçimlerde taşıyor. Rota seçkisinde farklı filmlerin müzikleri art arda duyulacak. <em>Sweet Suite</em> ise ayrı filmler için yazılan melodileri tek bir orkestra eserinde buluşturuyor.</p>\n<h2>Baf ve Lefkoşa konserleri nerede?</h2>\n<p>10 Aralık’taki konser Baf’ta Markideio Belediye Tiyatrosu’nda, 11 Aralık’taki konser Lefkoşa’da Baf Kapısı yakınındaki Pallas Tiyatrosu’nda. Her iki salonda da gişe konserden 90 dakika önce, saat 19.00’da açılacak. Çevrim içi bilet alırken şehir ve salon adını kontrol etmekte fayda var. Program ve başlangıç saati iki akşam için aynı.</p>\n<h2>Bilet fiyatları ve ücretsiz rezervasyon</h2>\n<p><a href=\"https://cyso.interticket.com/program/kinimatographiki-moysiki-cinematic-music-3451/7494?lang=en\">Baf biletleri</a> ve <a href=\"https://cyso.interticket.com/program/kinimatographiki-moysiki-cinematic-music-3452/7495?lang=en\">Lefkoşa biletleri</a> ayrı sayfalarda. Orkestranın tarifesinde A bölgesi 25 avro, indirimli 18 avro. B bölgesi 20 avro, indirimli 15 avro. Öğrenciler, askerler, emekliler ve duyuruda belirtilen aile grupları, durumlarını belgeleyerek indirimden yararlanabiliyor.</p>\n<p>İşsizler, garantili asgari gelir desteği alanlar ve engelli kişiler için ücretsiz giriş seçeneği var. Ücretsiz yer isteyenlerin, ilgili belgeyle birlikte konserden en geç iki iş günü önce orkestranın program sayfasındaki e-posta adresine yazması gerekiyor. Orkestra, engelli izleyiciler için ayrılan yerlerin sınırlı olduğunu belirtiyor. Rezervasyon ve salonla ilgili sorular için programda verilen telefon +357 22 463144.</p>\n<p>Konser tarihleri dışında adada başka bir sahne etkinliği arıyorsanız <a href=\"/etkinlikler\">Ugavole Kıbrıs Etkinlik Takvimi</a> üzerinden şehir ve tarih bilgilerine bakabilirsiniz.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.cyso.org.cy/?p=14773\" target=\"_blank\" rel=\"noopener noreferrer\">Kıbrıs Senfoni Orkestrası’nın programı ve bilet koşulları</a></li>\n<li><a href=\"https://cyso.interticket.com/program/kinimatographiki-moysiki-cinematic-music-3451/7494?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">10 Aralık Baf konseri bilet sayfası</a></li>\n<li><a href=\"https://cyso.interticket.com/program/kinimatographiki-moysiki-cinematic-music-3452/7495?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">11 Aralık Lefkoşa konseri bilet sayfası</a></li>\n<li><a href=\"https://cyprus-mail.com/2026/11/30/cinema-and-christmas-melodies-final-cyprus-symphony-orchestra-concerts-for-2026\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail’in 30 Kasım tarihli konser haberi</a></li>\n<li><a href=\"https://cyprushotspots.com/events/cso-cinematic-music\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Hotspots’un 3 Aralık’ta kontrol ettiği program</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-06/baf-lefkosa-film-muzigi-konserleri-2026.webp",
    "published_at": "2026-12-06T12:59:17+02:00"
  }),
  editorial({
    "slug": "strovolos-noel-otobusu-2026",
    "title": "Strovolos’un müzikli Noel otobüsü nereden kalkıyor?",
    "seo_title": "Strovolos Noel Otobüsü | 6, 12, 13 ve 20 Aralık 2026",
    "excerpt": "Strovolos’un müzikli Noel otobüsü 6, 12, 13 ve 20 Aralık’ta yola çıkıyor. İki kalkış bölgesi, saatler ve Akropolis Parkı programı.",
    "category": "Yaşam",
    "cover_alt": "Bir otobüs koltuğunda duran trompet ve camda yansıyan Noel ışıklarının temsili çizimi",
    "original_source_url": "https://www.strovolos.org.cy/to-christougenniatiko-mousiko-leoforeio-epistrefei-ston-strovolo/",
    "content": "<p>Strovolos’un müzikli Noel otobüsü, <strong>6 ve 20 Aralık’ta Stavrou Caddesi’nin 69 numara hizasındaki yan yolundan</strong> kalkacak. <strong>12 ve 13 Aralık’ta</strong> ise otobüs, Akropolis Parkı’ndaki Noel festivalinin programında yer alacak.</p>\n<h2>Otobüs 6, 12, 13 ve 20 Aralık’ta hangi saatlerde çalışacak?</h2>\n<ul>\n<li><strong>6 ve 20 Aralık pazar günleri, 16.00–19.00.</strong> Kalkış ve dönüş noktası Stavrou Caddesi’ndeki 69 numaranın kuzey tarafında, Stavrou İlkokulu otoparkının yakınında.</li>\n<li><strong>12 Aralık Cumartesi ve 13 Aralık Pazar, 15.00–19.00.</strong> Belediye bu iki öğleden sonra için Akropolis Parkı’ndaki festival alanını gösteriyor. Yol boyunca Strovolos Belediyesi ile Avrupa Kıbrıs Üniversitesi’nin ortak senfonik bandosu canlı çalacak.</li>\n</ul>\n<p>Saatler Kıbrıs yerel saatiyle. Belediyenin 4 Aralık’ta yayımladığı program, otobüsün çalışacağı saat aralıklarını veriyor. Seferlerin tek tek kalkış saati, biniş ücreti ve festival günlerinde park içindeki kesin biniş noktası duyuruda belirtilmiyor.</p>\n<h2>Akropolis Parkı’nda otobüsten önce ne var?</h2>\n<p>Parktaki pazar ve sahne programı 12 ve 13 Aralık’ta <strong>11.00–21.00</strong> arasında. Cumartesi saat 11.00’de park meydanında Eleni Papachristoforou’nun gölge tiyatrosu var. Pazar günü ana sahnede belediye korosu saat 11.00’de, yaylı çalgılar orkestrası 12.30’da sahneye çıkacak. Otobüsteki müziği çalacak bando da pazar günü 13.30’da ana sahnede.</p>\n<p>Parktaki tezgâhlarda hediyelikler, sıcak yiyecekler ve tatlılar olacak. Çocuk gösterisi ile otobüs turunu aynı güne sığdırmak isteyenler öğleden önce parktaki programı izleyip 15.00’ten sonra otobüse geçebilir. Diğer sahnelerin saatleri <a href=\"https://www.strovolos.org.cy/wp-content/uploads/ChristmasAkropolisFestivalProgramm.pdf\">belediyenin festival programında</a>, Lefkoşa çevresindeki diğer buluşmalar ise <a href=\"/etkinlikler\">Ugavole etkinlik takviminde</a>.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.strovolos.org.cy/to-christougenniatiko-mousiko-leoforeio-epistrefei-ston-strovolo/\">Strovolos Belediyesi, 4 Aralık otobüs programı ve kalkış noktaları</a></li>\n<li><a href=\"https://www.strovolos.org.cy/christougenniatiko-festival-sto-parko-akropolis-stis-12-13-12-26-gemato-me-ti-mageia-ton-christougennon/\">Strovolos Belediyesi, 3 Aralık festival duyurusu</a></li>\n<li><a href=\"https://www.strovolos.org.cy/wp-content/uploads/ChristmasAkropolisFestivalProgramm.pdf\">Strovolos Belediyesi, festivalin sahne programı</a></li>\n<li><a href=\"https://market-cyprus.com/navid.62.nwsid.1127.pg.1/strovolos-christmas-festival.htm\">Market Cyprus, tarih ve saat kontrolü</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-06/strovolos-noel-otobusu-2026.webp",
    "published_at": "2026-12-06T12:59:17+02:00"
  }),
  editorial({
    "slug": "baf-kosu-grand-prix-6-aralik-2026",
    "title": "Baf’ta Grand Prix koşusu 6 Aralık’ta: Başlangıç saati ve yol düzeni",
    "seo_title": "Baf Grand Prix Koşusu | 6 Aralık 2026 Saat ve Rota",
    "excerpt": "Baf Grand Prix koşusu 6 Aralık’ta kale önünde başlıyor. Yarı maraton, 10 km ve aile koşusu saatleri, yeni parkur ve limandaki yol düzeni.",
    "category": "Spor",
    "cover_alt": "Temsili çizimde gün doğumunda Baf Kalesi’nin karşısındaki kıyı yolunda koşan üç kişi",
    "original_source_url": "https://koeas.org.cy/anakoinwseis/peftei-i-avlaia-sto-cyprus-road-races-grand-prix-stin-pafo-6-12/",
    "content": "<p>Baf Kalesi’nin önündeki meydan, <strong>6 Aralık Pazar günü Cyprus Road Races Grand Prix’nin son etabına</strong> ev sahipliği yapacak. Yarı maraton Kıbrıs saatiyle 08.30’da, Türkiye saatiyle 09.30’da başlayacak. Beşinci ve son etapta start ve finiş, Kato Baf limanında aynı meydanda.</p>\n<h2>Hangi koşu saat kaçta başlıyor?</h2>\n<p>Kıbrıs Atletizm Federasyonunun (KOEAS) 4 Aralık’ta yayımladığı programa göre 10 kilometre yarışı 09.20’de, şirket takımlarının da katıldığı 5 kilometre yarışı 09.35’te başlayacak. Çocuklar ve aileler için düzenlenen iki ayrı 1 kilometrelik parkurun startı 11.00’de. Bunlar Kıbrıs saatleri. Türkiye’den programı takip edenler için sırasıyla 10.20, 10.35 ve 12.00’ye denk geliyor.</p>\n<p>Kaydını tamamlamış ve göğüs numarasını henüz almamış koşucular, numarayı pazar sabahı Baf Kalesi’ndeki çıkış noktasından teslim alabilecek. Federasyon, yarışmacıların kendi start saatlerinden en az bir saat önce numaralarını almalarını istiyor. Yarı maraton için bu, Kıbrıs saatiyle en geç 07.30 demek.</p>\n<h2>Parkur neden değişti, limana gidiş nasıl etkileniyor?</h2>\n<p>Geroskipou’da Aqua Mare yakınındaki yol çalışmaları nedeniyle federasyon, yarı maraton ve 10 kilometrelik yarışın rotasını değiştirdi. Her iki parkura da kaleden Kral Mezarları yönüne uzanan kıyı yaya yolunun bir bölümü eklendi. Kalenin önündeki çıkış ve bitiş noktası aynı kaldı.</p>\n<p>Federasyonun Baf trafik polisi ve belediyeyle ilgili duyurusuna göre, pazar sabahı yarışlar bitene kadar Poseidonos Caddesi’nin Kale Meydanı ile Geroskipou turizm kavşağı arasındaki kesimi kapalı olacak. Danais Caddesi’nin Kaligoula kavşağından Poseidonos yönüne giden kısmı da düzenlemeye dahil. İzlemek için limana gidecekler, araçla meydana kadar ulaşabileceklerini varsaymadan önce <a href=\"https://koeas.org.cy/anakoinwseis/peftei-i-avlaia-sto-cyprus-road-races-grand-prix-stin-pafo-6-12/\">federasyonun güzergâh ve trafik duyurusuna</a> bakabilir.</p>\n<p>Yarıştan sonra çevreyi gezmek isteyenler için <a href=\"/haber/baf-arkeoloji-parki-kral-mezarlari-rehberi\">Baf Arkeoloji Parkı ve Kral Mezarları rehberimizde</a> iki ayrı ziyaret noktasının giriş ve rota bilgileri var. Adanın diğer etkinlikleri <a href=\"/etkinlikler\">Ugavole etkinlik takviminde</a>.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://koeas.org.cy/anakoinwseis/peftei-i-avlaia-sto-cyprus-road-races-grand-prix-stin-pafo-6-12/\">Kıbrıs Atletizm Federasyonu, 4 Aralık programı ve trafik düzeni</a></li>\n<li><a href=\"https://www.visitpafos.org.cy/events/cyprus-grand-road-prix-pafos-2026/\">Visit Pafos, etkinlik kaydı</a></li>\n<li><a href=\"https://lemesosblog.com/allazoun-dyo-diadromes-sto-gkran-pri-pafou/\">Lemesos Blog, 4 Aralık parkur ve yol değişikliği haberi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-05/baf-kosu-grand-prix-6-aralik-2026.webp",
    "published_at": "2026-12-05T22:48:56+02:00"
  }),
  editorial({
    "slug": "bellapais-kadinlar-fotograf-sergisi-2026",
    "title": "Bellapais Manastırı’nda 55 kadın portresi, gündelik hayatın izinde",
    "seo_title": "Bellapais Fotoğraf Sergisi | 10 Aralık 2026",
    "excerpt": "Bellapais Manastırı’nda Ahu Akbaş ile Ayhatun Ateşin’in 55 portresi bir araya geliyor. Sergi 10 Aralık’ta açılıyor ve 10 Ocak’a kadar sürüyor.",
    "category": "Kültür",
    "cover_alt": "Gotik taş kemer önünde dokuma, dantel, gümüş kolye ve fotoğraf makinesiyle oluşturulmuş temsili natürmort",
    "original_source_url": "https://tak.gov.ct.tr/public/haber-detay/zamani-uzerinde-tasiyan-kadinlar-fotograf-sergisi-bellapais-manastirinda-aciliyor-05-12-2026",
    "content": "<p>Bellapais Manastırı’nda <strong>10 Aralık Perşembe günü</strong> açılacak “Zamanı Üzerinde Taşıyan Kadınlar” sergisinin merkezinde 55 fotoğraf var. Ahu Akbaş ile Ayhatun Ateşin’in farklı coğrafyalardaki seyahatlerinden seçtiği kadın portreleri, açılış resepsiyonunun ardından saat 17.00’de ziyarete açılacak.</p>\n<h2>Portrelere hangi ayrıntılar yön veriyor?</h2>\n<p>Duyuruda adı geçen ayrıntılar arasında kumaşa işlenmiş desen, saç örgüsü, takı ve başlık var. Sergi bu objeleri, gündelik yaşamda kullanılmaya devam eden ve kuşaktan kuşağa aktarılan alışkanlıkların izleri olarak ele alıyor. İki fotoğrafçının ayrı yolculuklarından gelen portreler bir araya geldiğinde, aynı tür eşyanın farklı yerlerde nasıl taşındığına bakmak da mümkün oluyor.</p>\n<p>Bellapais’in Gotik taş işçiliğine dikkat çeken <a href=\"https://eemd.gov.ct.tr/M%C3%9CZE-VE-%C3%96REN-YERLER%C4%B0/Girne-B%C3%B6lgesi/Bellapais-Manast%C4%B1r%C4%B1\">Eski Eserler ve Müzeler Dairesi’nin mekân rehberi</a> kabartmalarda kitap okuyan bir kadın ve tespihli bir kadın figürü de tarif ediyor. Manastır gezisini sergiyle birleştirenler, taşta işlenmiş bu küçük ayrıntılara da bakabilir. Fotoğraflarla kabartmalar arasında yüzyıllar var, bakışın takıldığı yer ise benzer: elde, başta ya da giyside taşınan bir eşya.</p>\n<h2>Bellapais sergisi ne zamana kadar açık?</h2>\n<p>Sergi, Kıbrıs Türk Girişimci Kadınlar Derneğinin (GİKAD) “Yeni Dünya” temalı <strong>İş’te Kadınlar Zirvede VI</strong> buluşmasının sanat programında. Zirve 10–12 Aralık tarihlerinde Acapulco Resort Hotel’de düzenlenecek. Bellapais’teki sergi ise <strong>10 Ocak 2027’ye kadar</strong> sürecek. Eski Eserler ve Müzeler Dairesi ile Yunus Emre Enstitüsü de sergiye katkı veriyor.</p>\n<p>5 Aralık duyurusunda sergiye özel günlük ziyaret saatleri ve giriş ücreti yer almıyor. 17.00 bilgisi 10 Aralık’taki açılış için. Başka bir gün gitmeyi planlayanlar, manastırın genel ziyaret bilgileriyle birlikte sergiye giriş koşullarını ayrıca teyit edebilir. Girne ve çevresindeki diğer programları <a href=\"/etkinlikler\">Ugavole’un Kıbrıs etkinlik takviminden</a> takip edebilirsiniz.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur. Sergilenen eserleri göstermez.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://tak.gov.ct.tr/public/haber-detay/zamani-uzerinde-tasiyan-kadinlar-fotograf-sergisi-bellapais-manastirinda-aciliyor-05-12-2026\">Türk Ajansı Kıbrıs, 5 Aralık sergi duyurusu</a></li>\n<li><a href=\"https://www.kibrispostasi.com/c49-KULTUR-SANAT/n622013-zamani-uzerinde-tasiyan-kadinlar-fotograf-sergisi-bellapais-manastirinda-aciliyor\">Kıbrıs Postası, sergi ve zirve programı</a></li>\n<li><a href=\"https://tak.gov.ct.tr/haber-detay/iste-kadinlar-zirvede-vi-duzenlenecek-1\">Türk Ajansı Kıbrıs, 4 Aralık zirve duyurusu</a></li>\n<li><a href=\"https://eemd.gov.ct.tr/M%C3%9CZE-VE-%C3%96REN-YERLER%C4%B0/Girne-B%C3%B6lgesi/Bellapais-Manast%C4%B1r%C4%B1\">Eski Eserler ve Müzeler Dairesi, Bellapais Manastırı</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-05/bellapais-kadinlar-fotograf-sergisi-2026.webp",
    "published_at": "2026-12-05T22:48:56+02:00"
  }),
  editorial({
    "slug": "kibris-sehirlerarasi-otobus-saatleri",
    "title": "Kıbrıs’ta şehirlerarası otobüs saatleri değişti: Nereden, kaçta kalkıyor?",
    "seo_title": "Kıbrıs Şehirlerarası Otobüs Saatleri | Yeni Tarife",
    "excerpt": "Güney Kıbrıs’ta InterCity Buses tarifesi 5 Aralık’ta değişti. Lefkoşa, Larnaka, Limasol ve Baf için kalkış durakları, son sefer ve bilet bilgileri.",
    "category": "Yaşam",
    "cover_alt": "Temsili çizimde portakal ağaçlarının önündeki durakta bekleyen beyaz şehirlerarası otobüs",
    "original_source_url": "https://intercity-buses.com/larlimnew/",
    "content": "<p>Lefkoşa’nın Solomos Meydanı’ndan Larnaka’ya otobüsle gidecekler için <strong>5 Aralık 2026’dan itibaren yeni sefer çizelgesi</strong> geçerli. InterCity Buses, Güney Kıbrıs’taki tüm şehirlerarası hatlarında hafta içi ve hafta sonu saatlerini güncelledi.</p>\n<h2>Lefkoşa–Larnaka otobüsü nereden kalkıyor?</h2>\n<p><a href=\"https://intercity-buses.com/routes/niclarnew/\">Lefkoşa–Larnaka çizelgesinde</a> Lefkoşa’daki ana kalkış noktası <strong>Dionysios Solomos Meydanı</strong>. Larnaka’dan dönüş saatleri için tabloda Nikolaidis Binası’nı arayın. Çizelgede bazı seferlerin farklı bir noktadan başladığı veya Alampra ile Kıbrıs Üniversitesi gibi duraklardan geçtiği dipnotla belirtiliyor. Operatör iki uç arasındaki yolculuğu yaklaşık 1 saat 15 dakika olarak veriyor.</p>\n<h2>Larnaka–Limasol hattında son otobüs kaçta?</h2>\n<p><a href=\"https://intercity-buses.com/larlimnew/\">5 Aralık tarifesine göre</a> hafta içi son otobüs Larnaka’daki Nikolaidis Binası’ndan <strong>21.15’te</strong>, Limasol’daki Yeni Liman’dan ters yönde <strong>21.20’de</strong> kalkıyor. Cumartesi, pazar ve resmî tatillerde iki yönde de son sefer 19.30. Bunlar başlangıç durağı için yerel saatler.</p>\n<p><a href=\"https://intercity-buses.com/routes/limpafnew/\">Limasol–Baf hattında</a> Baf tarafındaki kalkış noktası Karavella Otobüs Terminali. Bu hat, cumartesi ile pazar ve tatil günlerini ayrı sütunlarda gösteriyor. Larnaka’dan Baf’a gidecekler, çizelgede Limasol’dan sonra aynı araçla devam eden seferlerin dipnotuna bakabilir.</p>\n<h2>Bilet nereden alınır?</h2>\n<p>Larnaka–Limasol hattında tek yön bilet <strong>5 avro</strong>, gidiş-dönüş <strong>9 avro</strong>. InterCity’nin yeni çizelgesine göre şoför, normal tek yön bileti ve kâğıt aylık bilet için nakit kabul ediyor. Gidiş-dönüş kâğıt bileti satış noktalarından alınabiliyor. Hatlar arasında ücret değişebildiği için başka bir şehir çifti için kendi çizelgesindeki fiyatı kontrol edin.</p>\n<p>Akşam dönüşü de otobüsle yapacaksanız önce son seferi ve kalktığı durağı seçin. Baf’a gezi planlayanlar, Karavella’ya varış saatini <a href=\"/haber/baf-arkeoloji-parki-kral-mezarlari-rehberi\">Baf Arkeoloji Parkı ve Kral Mezarları ziyaret rehberiyle</a> birlikte değerlendirebilir.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://intercity-buses.com/larlimnew/\">InterCity Buses, 5 Aralık tarife duyurusu ve Larnaka–Limasol çizelgesi</a></li>\n<li><a href=\"https://intercity-buses.com/routes/niclarnew/\">InterCity Buses, Lefkoşa–Larnaka çizelgesi</a></li>\n<li><a href=\"https://intercity-buses.com/routes/limpafnew/\">InterCity Buses, Limasol–Baf çizelgesi</a></li>\n<li><a href=\"https://intercity-buses.com/routes/nicpafnew/\">InterCity Buses, Lefkoşa–Baf çizelgesi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-05/kibris-sehirlerarasi-otobus-saatleri.webp",
    "published_at": "2026-12-05T22:48:56+02:00"
  }),
  editorial({
    "slug": "ael-apollon-limasol-derbisi-6-aralik-2026",
    "title": "AEL–Apollon derbisi ne zaman? Limasol’da bilet ve yayın bilgisi",
    "seo_title": "AEL–Apollon Derbisi | 6 Aralık 2026 Saat ve Bilet",
    "excerpt": "AEL–Apollon derbisi 6 Aralık’ta Alphamega’da. Kıbrıs ve Türkiye saatleri, yayın kanalı ve tribünlere göre bilet durumu.",
    "category": "Spor",
    "cover_alt": "Saha kenarında lacivert-sarı ve mavi-beyaz atkılar, arkada projektörle aydınlanan çim saha",
    "original_source_url": "https://www.cfa.com.cy/En/fixtures/68153713",
    "content": "<p>Limasol derbisinde AEL ile Apollon, <strong>6 Aralık Pazar günü Alphamega Stadı’nda</strong> karşılaşıyor. Kıbrıs Ligi’nin 13. hafta maçı Kıbrıs’ta <strong>19.00</strong>, Türkiye’de <strong>20.00’de</strong> başlayacak.</p>\n<h2>Alphamega’da hangi tribün için bilet var?</h2>\n<p>AEL, federasyon fikstüründe ev sahibi. Apollon, kendi taraftarına kuzey tribününü ayıran ön satış duyurusunu 1 Aralık’ta yayımladı. Apollon, 3 Aralık’ta bu kontenjanın tükendiğini duyurdu. Bu bilgi Apollon’a ayrılan biletleri kapsıyor. AEL tarafı için ön satış duyurusu ve <a href=\"https://tickets.ael.com.cy/\">kulübün bilet portalı</a> ayrı. AEL’in duyurusunda batı, doğu ve güney tribünleri ev sahibi taraftarlarına ayrılıyor ve kapıların 17.30’da açılması planlanıyor. Standart bilet fiyatı yetişkin için 20, öğrenci için 15, çocuk için 5 avro. Satın almadan önce kulübün maç kartı ve taraftar kartı koşullarını kontrol edin.</p>\n<p>Ekrandan takip edecekler için Cablenet’in Kıbrıs yayın çizelgesi <strong>Cytavision Sports 1HD</strong> kanalını gösteriyor. Çizelgedeki 19.00, Kıbrıs saati.</p>\n<h2>Derbi öncesi iki takım arasında kaç puan var?</h2>\n<p>Federasyonun puan tablosunda 12 maç sonunda <strong>AEL 23 puanla beşinci, Apollon 22 puanla altıncı</strong>. AEL yedi, Apollon altı kez kazandı. Aradaki tek puan, derbideki bir galibiyetin iki komşu sırayı değiştirebileceği anlamına geliyor.</p>\n<p>AEL, 1 Aralık’ta Larnaka deplasmanından AEK ile 1–1 berabere dönerek bir puan aldı. Apollon, 2 Aralık’ta derbinin de oynanacağı Alphamega’da Omonia Aradippou’yu 4–0 yendi.</p>\n<p>Ligdeki diğer karşılaşmalar için <a href=\"/spor\">Ugavole’un Kıbrıs futbolu ve fikstür sayfasına</a> bakabilirsiniz.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.cfa.com.cy/En/fixtures/68153713\">Kıbrıs Futbol Federasyonu maç fikstürü</a> ve <a href=\"https://www.cfa.com.cy/En/competitions/68124755\">puan tablosu</a></li>\n<li>Federasyon maç kayıtları <a href=\"https://www.cfa.com.cy/En/game_details/68153713/68153889\">AEK–AEL</a> ve <a href=\"https://www.cfa.com.cy/En/game_details/68153713/68153883\">Apollon–Omonia Aradippou</a></li>\n<li><a href=\"https://www.apollon.com.cy/%CF%80%CE%BB%CE%B7%CF%81%CE%BF%CF%86%CE%BF%CF%81%CE%AF%CE%B5%CF%82-%CF%80%CF%81%CE%BF%CF%80%CF%8E%CE%BB%CE%B7%CF%83%CE%B7%CF%82-%CE%B5%CE%B9%CF%83%CE%B9%CF%84%CE%B7%CF%81%CE%AF%CF%89%CE%BD-%CE%B1-6/\">Apollon’un bilet duyurusu</a> ve <a href=\"https://www.alphanews.live/sports/anakoinose-to-anamenomeno-sold-out-o-apollonas-enopsei-tou-lemesianou-nterbi/\">3 Aralık kontenjan haberi</a></li>\n<li><a href=\"https://www.kerkida.net/eidiseis/a-katigoria/ael/ael-ta-eisitiria-gia-apollona\">Kerkida’da AEL ön satış duyurusu</a> ve <a href=\"https://cablenet.com.cy/tv/live-events/\">Cablenet yayın çizelgesi</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-04/ael-apollon-limasol-derbisi-6-aralik-2026.webp",
    "published_at": "2026-12-04T10:46:18+02:00"
  }),
  editorial({
    "slug": "shirvanna-goc-defilesi-girne-2026",
    "title": "Shirvanna’nın Göç defilesine Girne’de ikinci seans",
    "seo_title": "Shirvanna Göç Defilesi Girne | 12 Aralık İkinci Seans",
    "excerpt": "Shirvanna’nın Göç defilesi 12 Aralık’ta Girne kolektif’te. İkinci seansın saati, bilet ve yaş bilgisi, Akdoğan’dan Sidney’e koleksiyonun hikâyesi.",
    "category": "Magazin",
    "cover_alt": "Taş duvarlı bir atölyede manken üzerine yerleştirilmiş açık ve koyu renk dokuma kumaşlar",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/goc-shirvanna-fashion-show-2",
    "content": "<p>Akdoğan’da aileden kalan giysilerden ve kumaşlardan beslenen Shirvanna’nın <strong>Göç defilesine Girne’de ikinci seans</strong> açıldı. 12 Aralık Cumartesi günü Girne kolektif’teki ek gösteri <strong>19.00’da</strong> başlayacak, kapılar 18.00’de açılacak.</p>\n<h2>Girne’de ikinci defileye nasıl gidilir?</h2>\n<p>Yetkili biletçi Gişe Kıbrıs’ta ikinci seansın ayrı etkinlik sayfası var. İlk seansta kapı 15.00, defile 16.00. Akşamki seans için saatler 18.00 ve 19.00. 4 Aralık sabahı ilk gösterinin listelenen kategorileri tükenmişti. İkinci seansta 1.650 ve 2.200 TL’lik seçenekler görünüyordu. Salon oturmalı, etkinlik 18 yaş ve üzeri. Güncel fiyat ve boş koltuk için bilet sayfasındaki <em>Session II</em> başlığına bakın.</p>\n<h2>Akdoğan’dan Avustralya podyumuna hangi hikâye gidiyor?</h2>\n<p>Shirvanna’nın kurucusu Mert Özyürekliler, eylül ayında TAK’a verdiği ve Kıbrıs Kaynak’ın yayımladığı söyleşide Akdoğan’daki aile çevresinden topladığı eski giysilerden ve masa örtülerinden söz etti. Söyleşide Göç koleksiyonunu aralıkta Kıbrıs’ta izleyiciyle buluşturma planını da anlattı. Dedesinin evini atölyeye dönüştüren tasarımcı, Lapta hesap işi ve Lefkara işi gibi zanaat tekniklerini de araştırıyor. Bu yöntemleri moda tasarımında yeniden yorumladığını söyleşide anlatıyor.</p>\n<p>Marka, kasım ayında Sidney’in batısındaki Parramatta’da düzenlenen <strong>FOMA Futures</strong> programına da katıldı. Aralık başında yayımlanan Avustralya haberleri Shirvanna’yı podyumda yer alan markalar arasında saydı ve koleksiyonu İngilizce <em>Migration</em> adıyla aktardı. Etkinliğin 19 Kasım’da gerçekleştiği, Yeni Güney Galler Valiliğinin program kaydından da doğrulanabiliyor. Eylüldeki söyleşide Sidney’e koleksiyondan bir seçki götürmeyi, Kıbrıs gösterisinde ise tamamını tanıtmayı planladığını söylemişti.</p>\n<p>Defileyi hafta sonu planına ekleyecekler için <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takviminde</a> adanın iki tarafındaki konser, sergi ve gösteriler tarih sırasıyla yer alıyor.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili bir atölye görselidir. Koleksiyondan parça göstermez.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li>Gişe Kıbrıs <a href=\"https://www.gisekibris.com/etkinlikler/goc-shirvanna-fashion-show-2\">ek seans bilet sayfası</a> ve <a href=\"https://www.gisekibris.com/etkinlikler/goc-shirvanna-fashion-show\">ilk seans sayfası</a></li>\n<li><a href=\"https://www.kibriskaynak.com/haberler/mert-ozyurekliler-kibrisin-tasarimlarini-shirvanna-ile-dunyaya-tasiyor/\">Kıbrıs Kaynak’ta Mert Özyürekliler söyleşisi</a></li>\n<li><a href=\"https://cfotech.com.au/story/epson-backs-foma-futures-2026-creative-economy-showcase\">CFOtech’in etkinlik haberi</a>, <a href=\"https://www.ecovoice.com.au/epson-supports-foma-futures-2026-as-part-of-the-powerhouse-parramatta-opening-festival/\">EcoVoice’un koleksiyon haberi</a> ve <a href=\"https://www.governor.nsw.gov.au/photo-galleries/foma-futures-runway-event\">Yeni Güney Galler Valiliği program kaydı</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-04/shirvanna-goc-defilesi-girne-2026.webp",
    "published_at": "2026-12-04T10:46:18+02:00"
  }),
  editorial({
    "slug": "nimac-who-owns-the-pedestals-lefkosa-2026",
    "title": "Lefkoşa’nın eski elektrik santralinde kaideyi konu alan sergi",
    "seo_title": "Who Owns the Pedestals | Lefkoşa NiMAC Sergisi",
    "excerpt": "Who Owns the Pedestals 4 Aralık’ta Lefkoşa’da açılıyor. NiMAC’taki 15 sanatçılı serginin teması, adresi ve 30 Mayıs’a kadar ziyaret saatleri.",
    "category": "Kültür",
    "cover_alt": "Beton galeride yandan gelen ışıkla gölgeleri uzayan iki boş taş kaide",
    "original_source_url": "https://nimac.org.cy/who-owns-the-pedestals/",
    "content": "<p>Lefkoşa’nın eski elektrik santralinde bu kez serginin konusu, eseri yerden yükselten kaidenin kendisi. <strong>Who Owns the Pedestals</strong> sergisi 4 Aralık Cuma saat <strong>19.00’da</strong> NiMAC’ta açılıyor ve <strong>30 Mayıs 2027’ye</strong> kadar görülebilecek.</p>\n<h2>NiMAC’ta kaide neden serginin merkezinde?</h2>\n<p>Heykele bakarken göz çoğu zaman üzerinden geçtiği kaideyi fark etmiyor. Küratör Elena Stylianou, 15 sanatçıyı bir araya getirdiği bu sergide bakışı o basamağa indiriyor. Bir kişinin heykelini yükseltmek kimin hatırlanacağına ilişkin bir seçim. Heykeli kaldırıp kaideyi boş bırakmak da kamusal alanda yeni bir soru açıyor.</p>\n<p>Serginin iki referansı bu farkı belirginleştiriyor. Constantin Brancusi’nin heykellerinde kaide, eserin biçimine dahil olabiliyor. Londra’daki Trafalgar Meydanı’nda ise uzun süre boş kalan Dördüncü Kaide, 1998’de çağdaş sanat için kullanılmaya başladı. Lefkoşa’daki program bu iki örneği yan yana getirip dikkati hem eserin yapısına hem de onu görünür kılan yere çeviriyor.</p>\n<p>Yapıtlar heykelin yanı sıra fotoğraf, çizim ve videoya da uzanıyor. Katılımcılar arasında Elina Ioannou, Efi Savvides, Phanos Kyriacou, Alexis Fidetzis ve Marina Xenofontos var. Kurumun sergi metni, sanat eserini ayakta tutan ama çoğu ziyaretçinin görmediği emeği de gündeme getiriyor. Teknisyen ve konservatörlerin işi bu yüzden kaide tartışmasının bir parçası.</p>\n<h2>NiMAC nerede, sergi hangi saatlerde açık?</h2>\n<p>Kültür merkezi surlarla çevrili eski şehrin güney bölümünde, <strong>19 Palias Ilektrikis</strong> adresinde. NiMAC, elektrik santralinin yenilenmesiyle bu binada 1994’te açıldı. Serginin normal ziyaret saatleri çarşamba–cumartesi 10.00–20.00, pazar 10.00–18.00. Merkez pazartesi ve salı kapalı. Genel giriş ücretsiz. Açılışa yetişemeyenler için sergi mayıs sonuna kadar programda.</p>\n<p>Eski Lefkoşa’da başka bir kültür durağı arıyorsanız <a href=\"/etkinlikler\">Ugavole’un etkinlik takviminde</a> sergiler ve sahne programlarıyla gününüzü planlayabilirsiniz.</p>\n<p><em>Kapak yapay zekâyla oluşturulmuş temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://nimac.org.cy/who-owns-the-pedestals/\">NiMAC’ın sergi programı ve ziyaret saatleri</a></li>\n<li><a href=\"https://nimac.org.cy/\">NiMAC’ın eski elektrik santrali tarihçesi</a> ve <a href=\"https://www.visitcyprus.com/discover-cyprus/culture/museums-galleries/the-nicosia-lefkosia-municipal-arts-centre-nimac/\">Visit Cyprus ziyaret bilgileri</a></li>\n<li><a href=\"https://www.philenews.com/politismos/article/1804126/politistiki-atzenta-paraskevi-4-dekemvriou-2026/\">4 Aralık kültür ajandası</a></li>\n</ul>",
    "cover_image": "/editorial/2026-12-04/nimac-who-owns-the-pedestals-lefkosa-2026.webp",
    "published_at": "2026-12-04T10:46:18+02:00"
  }),
  editorial({
    "slug": "kuzey-kibris-gece-hayati",
    "title": "Kuzey Kıbrıs gece hayatı rehberi: Barlar, kulüpler ve casinolar",
    "seo_title": "Kuzey Kıbrıs Gece Hayatı | Bar, Kulüp ve Casino Rehberi",
    "excerpt": "Girne’den İskele’ye Kuzey Kıbrıs gece hayatı: Barlar, DJ ve canlı müzik, sahil mekânları, casino giriş kuralları ve gece ulaşımı.",
    "category": "Gezi",
    "cover_alt": "Sıcak ışıklarla aydınlanan Akdeniz limanı ve deniz üzerinde ay ışığı, temsili Ugavole illüstrasyonu",
    "original_source_url": "https://www.visitncy.com/discover-category/night-life/",
    "ad_eligible": false,
    "content": "<p><strong>Kuzey Kıbrıs’ta gece dışarı çıkmak için ilk kez plan yapıyorsanız, dans ve DJ programı için Girne’ye, yürüyerek birkaç durak yapmak için Lefkoşa Surlariçi’ne, sahilde akşam yemeği ve müzik için İskele’ye bakın.</strong> Mağusa’da kale içiyle sahil otelleri ayrı rotalar; Bafra’da ise programı çoğu zaman tesisin kendi takvimi belirliyor. Mekân adı kadar, o akşam ne çalındığı ve eve nasıl döneceğiniz de önemli.</p>\n<p><strong>Son kaynak kontrolü: <time datetime=\"2026-12-03\">3 Aralık 2026</time>.</strong> Bu yazı haftalık program ilanı veya işletme sıralaması değil. Saat, fiyat ve kapı koşulları değişebildiği için işletmenin veya organizatörün kendi duyurusuna bağlantı verdik. Tarihli programlar için <a href=\"/etkinlikler\">Ugavole Kıbrıs Etkinlik Takvimi</a> ayrı çalışır.</p>\n\n<h2 id=\"bolge-sec\">Nereye gidelim? Bölgeyi akşama göre seçin</h2>\n<ul>\n<li><strong><a href=\"#girne\">Girne ve Çatalköy</a>:</strong> Limanda erken akşam, teras barı, DJ seti ve programlı dans gecesi.</li>\n<li><strong><a href=\"#lefkosa\">Lefkoşa</a>:</strong> Surlariçi’nde avlu ve sohbet, tiyatro veya konserle birleşen bir şehir akşamı.</li>\n<li><strong><a href=\"#magusa\">Gazimağusa</a>:</strong> Kale içinde yürüyüş ve yemek; tiyatro ve konser varsa tarihî mekânda kültür programı.</li>\n<li><strong><a href=\"#iskele\">İskele / Long Beach ve Bafra</a>:</strong> Sahil restoranı, maç yayını, karaoke veya resort programı.</li>\n<li><strong><a href=\"#batida-aksam\">Güzelyurt ve Lefke</a>:</strong> Festival sahnesi, yerel etkinlik ve daha sakin bir akşam.</li>\n<li><strong><a href=\"#casino\">Casino bilgisi</a>:</strong> Hangi bölgelerde otel bünyesinde bulunuyor, kimler girebiliyor?</li>\n</ul>\n\n<h2 id=\"girne\">Girne: Liman, teras ve dans kulüpleri</h2>\n<p><a href=\"https://www.visitncy.com/discover/kyrenia-harbour/\">Girne Eski Limanı</a>, özellikle başka yere gitmeden sahilde yemek ve yürüyüş yapmak isteyenler için iyi bir başlangıç. Yüksek ses yerine sohbet arıyorsanız mekâna sadece “canlı müzik var mı?” diye sormayın; sahne saatini ve masanın hoparlöre yakınlığını da öğrenin. Bir avlu masasıyla dans pistinin kenarındaki masa aynı akşamı yaşatmıyor.</p>\n<figure><img src=\"/editorial/2026-12-03/girne-eski-liman-gece.webp\" width=\"1080\" height=\"810\" alt=\"Girne Eski Limanı’nda gece, tekneler ve iç limana vuran kıyı ışıkları\" loading=\"lazy\" decoding=\"async\"><figcaption>Girne Eski Limanı gece. Fotoğraf: <a href=\"https://commons.wikimedia.org/wiki/File:Kyrenia_Harbour_at_night.jpg\">Seksen iki yüz kırk beş / Wikimedia Commons</a> · <a rel=\"license\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> · Boyutu küçültülüp WebP’ye dönüştürüldü.</figcaption></figure>\n<ul>\n<li><strong>Sky Lounge &amp; Bar, Girne merkez:</strong> Lord’s Palace’ın terasındaki seçenek. <a href=\"https://lordspalace.com/eglence/\">Otelin eğlence sayfasında</a> rezervasyon ve eşli katılım şartı belirtiliyor; tek kişi veya arkadaş grubuyla gitmeden önce kapı koşulunu kontrol edin.</li>\n<li><strong>Odyssey Club, Girne merkez:</strong> Aynı otelin dans ve DJ mekânı. <a href=\"https://lordspalace.com/eglence/\">İşletme sayfasında</a> tech house, afro house, EDM ve R&amp;B gibi türler yer alıyor; belirli gece için DJ kadrosuna ve ilan edilen giriş şartına bakın.</li>\n<li><strong>Chamada Club, Çatalköy:</strong> Konser ve kulüp geceleri için <a href=\"https://www.bubilet.com.tr/mekan/chamada-club\">bilet platformunda ayrı mekân sayfası</a> bulunan bir adres. Listede gelecek tarih görünmüyorsa bunu o gecenin açık olduğuna dair teyit saymayın. Limanda başlayıp burada bitirecekseniz dönüşü ayrı planlayın.</li>\n<li><strong>Bellapais Manastırı, Beylerbeyi:</strong> Dans kulübüne alternatif olarak canlı klasik müzik arayanlara. <a href=\"https://bellapaismusicfestival.com/\">Bellapais Müzik Festivali</a> organizatörünün duyurusunu açıp yıl ve tarih kontrolü yapın. Festival sayfası, her gece konser olduğu anlamına gelmez.</li>\n</ul>\n\n<h2 id=\"lefkosa\">Lefkoşa: Surlariçi’nde avlu, tiyatro ve bar</h2>\n<p><a href=\"https://www.visitncy.com/discover/bandabulya-nicosia/\">Bandabuliya</a> ve Arasta çevresi, yürüyerek birbirine yakın duraklar kurabileceğiniz bir başlangıç. Bu akşam için sahne programı bulamadıysanız bir avluya oturup yemeğe kalmak da iyi bir plan. <strong>Avlu Nicosia</strong> için <a href=\"https://avlumenu.com/\">mekânın kendi menüsü</a> var; DJ ya da canlı müzik belirli akşam için ayrıca teyit edilmeli.</p>\n<figure><img src=\"/editorial/2026-12-03/lefkosa-buyuk-han-avlu.webp\" width=\"1080\" height=\"432\" alt=\"Lefkoşa Büyük Han’ın taş kemerleri ve ortasındaki mescitle geniş avlusu\" loading=\"lazy\" decoding=\"async\"><figcaption>Lefkoşa Surlariçi’ndeki Büyük Han’ın avlusu. Fotoğraf: <a href=\"https://commons.wikimedia.org/wiki/File:B%C3%BCy%C3%BCk_Han_(Great_Inn)_at_North_Nicosia.jpg\">ToprakM / Wikimedia Commons</a> · <a rel=\"license\" href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> · Boyutu küçültülüp WebP’ye dönüştürüldü.</figcaption></figure>\n<p>Surlariçi’yle Dereboyu’nu tek bir sokak gibi düşünmeyin. Eski kentte yürüyüş, kent merkezinde daha geç saatli bir buluşma yapacaksanız iki durağı baştan seçin. Gösteri öncesi kısa bir rota için <a href=\"/haber/lefkosada-bir-gun-surlarici-rotasi\">Ugavole Lefkoşa Surlariçi rehberine</a> göz atın.</p>\n\n<h2 id=\"magusa\">Gazimağusa: Kale içi akşamı, konser ve Yeni Boğaziçi</h2>\n<p>Mağusa’da sakin bir akşam için Namık Kemal Meydanı çevresinde yemek ve kale içi yürüyüşüyle başlayabilirsiniz. Konser düşünüyorsanız özellikle mekân adını okuyun: <strong>Othello Kalesi</strong> ile <strong>Salamis Antik Tiyatrosu</strong> aynı yerde değil. <a href=\"https://www.gazimagusabelediyesi.org/9-uluslararasi-magusa-kultur-ve-sanat-festivali/\">Belediyenin Mağusa Kültür ve Sanat Festivali arşivinde</a> ikisi de program mekânı olarak geçiyor. Bu arşiv bir güncel konser ilanı değil.</p>\n<figure><img src=\"/editorial/2026-12-03/gazimagusa-othello-kalesi.webp\" width=\"1080\" height=\"810\" alt=\"Gazimağusa’daki Othello Kalesi’nin yuvarlak taş burcu ve kemerli girişi\" loading=\"lazy\" decoding=\"async\"><figcaption>Gazimağusa Surlariçi’ndeki Othello Kalesi’nin girişi. Fotoğraf: <a href=\"https://commons.wikimedia.org/wiki/File:Othello_Castle,_Famagusta_(01).jpg\">Chris06 / Wikimedia Commons</a> · <a rel=\"license\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> · Boyutu küçültülüp WebP’ye dönüştürüldü.</figcaption></figure>\n<p>Kale içindeki durakları <a href=\"/haber/magusa-surlaricini-yuruyerek-kesfetme-rehberi\">Mağusa Surlariçi yürüyüş rehberi</a> ile birleştirin. Yeni Boğaziçi tarafındaki <strong>Salamis Bay Conti</strong> için ise <a href=\"https://salamisbayconti.com/faqs\">tesisin güncel bilgi sayfasında</a> yemek, bar ve sezonluk eğlenceyi ayrı kontrol edin. Otel dışından gelenlerin bir gösteriye kabulü, odası olan misafirlerin koşullarıyla aynı olmak zorunda değil.</p>\n\n<h2 id=\"iskele\">İskele, Long Beach ve Bafra: Sahil akşamı mı, otel programı mı?</h2>\n<ul>\n<li><strong>Pera Mackenzie, İskele:</strong> Sahil restoranı ve lounge. <a href=\"https://www.peramackenzie.com/home\">İşletme sayfası</a> akşam yemeğiyle lounge saatlerini ayrı listeliyor ve restoran için akşam kıyafet kuralı yayımlıyor. Yazın açık hava ilanını kış programı sanmayın.</li>\n<li><strong>Locale Sports Bar, Long Beach:</strong> <a href=\"https://localesportsbar.com/events\">İşletmenin etkinlik sayfası</a> maç yayını, karaoke ve DJ gecelerini listeliyor. Belirli maçın veya temalı gecenin programını gitmeden teyit edin.</li>\n</ul>\n<p><strong>Bafra, Long Beach’le aynı akşam rotası değil.</strong> Bafra’daki bir otelde sahne, gala veya başka bir etkinlik düşünüyorsanız organizatör ilanında otele dışarıdan giriş, bilet ve dönüş ayrıntılarına bakın. Otelin akşam programı, bağımsız bir kulüp gecesi gibi herkese açık olmayabilir.</p>\n\n<h2 id=\"batida-aksam\">Güzelyurt ve Lefke: Gösteri varsa takvimden bakın</h2>\n<p>Batıda aradığınız şey bir festival sahnesiyse <a href=\"https://www.guzelyurtfestival.org/duyurular/\">Güzelyurt Portakal Festivali duyuruları</a> ve <a href=\"https://lefkebelediyesi.com/etkinlikler/\">Lefke Belediyesi etkinlik sayfası</a> doğru başlangıç. Belediye sayfasında eski kayıtlar da durabiliyor. Yılı, günü ve başlangıç saatini birlikte okuyun; program yoksa eski afişten yeni konser çıkarmayın.</p>\n\n<h2 id=\"casino\">Kuzey Kıbrıs’ta casinolar: Bölgeler ve giriş kuralları</h2>\n<p><strong>3 Aralık 2026’da kontrol edilen birleştirilmiş <a href=\"https://mevzuat.gov.ct.tr/Portals/48/31-2009-SANS%20OYUNLARI%20YASASI.pdf#page=15\">31/2009 sayılı Şans Oyunları Yasası’nın 15. maddesine</a> göre</strong> şans oyunu salonuna giriş, <strong>25 yaşını doldurmuş</strong> ve <strong>KKTC’de öğrenim görmeyen</strong> kişilerden, KKTC yurttaşı olmayan yabancılara veya ikametgâhı KKTC dışında bulunan KKTC yurttaşlarına açık. Girişte kimlik belgesi ibraz edilir. KKTC’de ikamet eden KKTC yurttaşları ve KKTC’de öğrenim görenler bu koşulları karşılamaz. Otelde konaklamak bu kuralları değiştirmez.</p>\n<p>Otel ile kumar salonunun koşulları ayrı. Örneğin aynı tesisteki konserin, restoranın ve şans oyunu salonunun giriş şartları birbirinden farklı olabilir. Aşağıdakiler işletmelerin kendi sayfalarında adı geçen tesislerden bir seçki; resmî ruhsat dökümü veya kumar tavsiyesi değil:</p>\n<ul>\n<li><strong>Girne / Alsancak:</strong> Lord’s Palace (Girne merkez) ve Merit Royal Diamond (Alsancak); tesis bilgileri için <a href=\"https://lordspalace.com/eglence/\">Lord’s Palace</a> ve <a href=\"https://www.merithotels.com/en/merit-royal-diamond-hotel\">Merit Hotels</a>.</li>\n<li><strong>Lefkoşa:</strong> <a href=\"https://www.merithotels.com/en/merit-lefkosa-hotel\">Merit Lefkoşa Hotel</a>.</li>\n<li><strong>Gazimağusa / Yeni Boğaziçi:</strong> <a href=\"https://salamisbayconti.com/faqs\">Salamis Bay Conti</a>.</li>\n<li><strong>Bafra:</strong> <a href=\"https://concordehotels.com/en/otels/concorde-luxury-resort\">Concorde Luxury Resort</a> ve <a href=\"https://kayahotels.com/wp-content/uploads/KAYA_ARTEMIS_FACTSHEET%20TR_2026_2027_KIS.pdf\">Kaya Artemis</a>. Kaya’nın dosyası 2026–2027 kış konseptini anlatıyor; belirli bir gala tarihi ilanı değil.</li>\n</ul>\n<p>Bu bölümde promosyon, bahis bağlantısı veya oyun tavsiyesi yok. Para kaybetme riski vardır; kumar bir gelir yöntemi değildir.</p>\n\n<h2 id=\"ulasim\">Kapı, ücret ve dönüş: Çıkmadan önce beş kontrol</h2>\n<ol>\n<li><strong>Etkinlik bugün mü?</strong> Afişin yılını ve gününü, kapı açılışıyla sahne saatini ayrı kontrol edin.</li>\n<li><strong>Toplam ne tutuyor?</strong> Bilet, kapı ücreti, masa asgarisi ve yemek menüsü ayrı kalemler olabilir. Para birimini ve biletin neyi kapsadığını öğrenin.</li>\n<li><strong>Kapı şartı var mı?</strong> Kimlik, yaş, rezervasyon, kıyafet ve grup koşullarına bakın. “Nightclub” araması tek başına yeterli değil: <a href=\"https://www.visitncy.com/discover-category/night-life/\">Visit North Cyprus</a> yerel kullanımda “club” ile “nightclub” kelimelerinin farklı türde mekânları ifade edebildiğine dikkat çekiyor. Dans etmek istiyorsanız mekânın gerçek DJ veya konser ilanını arayın.</li>\n<li><strong>Masa ve giriş size uygun mu?</strong> Basamaksız giriş, erişilebilir tuvalet, oturma yeri veya kapalı alan gerekiyorsa bunları ayrı ayrı teyit edin.</li>\n<li><strong>Nasıl döneceksiniz?</strong> Dolmuşun gece de çalışacağını varsaymayın. <a href=\"https://www.visitncy.com/transportation/\">Visit North Cyprus ulaşım rehberinde</a> toplu taşıma ve taksi seçenekleri ayrı anlatılıyor. Geç dönecekseniz taksiyi önceden ayarlayın, alınacağınız noktayı ve ücreti netleştirin. Alkol aldıysanız araç kullanmayın.</li>\n</ol>\n<p>Daha sakin bir akşam istiyorsanız kaydedilecek ilk iki sayfa: <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimi</a> ve <a href=\"/gun-batimi\">Kıbrıs gün batımı rehberi</a>. Bir mekânın kapandığını ya da burada bir adresin yanlış olduğunu fark ettiyseniz <a href=\"/iletisim\">Ugavole’a bildirin</a>.</p>\n<p><em>Kapak, Ugavole için çizilmiş temsili bir gece manzarasıdır; belirli bir işletmeyi göstermez.</em></p>",
    "cover_image": "/editorial/2026-12-03/kuzey-kibris-gece-hayati.webp",
    "published_at": "2026-12-03T18:03:17Z",
    "updated_at": "2026-12-03T18:23:13Z"
  }),
  editorial({
    "slug": "kibris-schengen-son-durum",
    "title": "Kıbrıs Schengen’e girdi mi? Larnaka, Baf ve Yeşil Hat için son durum",
    "seo_title": "Kıbrıs Schengen’e Girdi mi? Larnaka, Baf ve Yeşil Hat",
    "excerpt": "Kıbrıs Schengen’e girdi mi? 1 Aralık’taki Komisyon açıklamasının ardından Larnaka ve Baf uçuşlarında ve Yeşil Hat geçişlerinde hangi kurallar geçerli?",
    "category": "Gündem",
    "cover_alt": "Havalimanı uçuşu ile kara geçişini iki ayrı kartla anlatan temsili çizim",
    "original_source_url": "https://home-affairs.ec.europa.eu/news/commission-concludes-cyprus-ready-fully-integrate-schengen-area-2026-12-01_en",
    "content": "<p><strong>3 Aralık 2026 itibarıyla Kıbrıs, Schengen’e tam olarak katılmış değil.</strong> Avrupa Komisyonu 1 Aralık’ta Kıbrıs Cumhuriyeti’nin tam katılım için teknik koşulları karşıladığını açıkladı. Sırada AB Konseyi’nin oybirliğiyle alacağı nihai karar var. Uçak bileti olanlar ve Yeşil Hat’tan geçecekler için şimdilik yürürlükteki kontroller geçerli.</p>\n<h2>Schengen için 1 Aralık’ta ne açıklandı?</h2>\n<p><a href=\"https://home-affairs.ec.europa.eu/news/commission-concludes-cyprus-ready-fully-integrate-schengen-area-2026-12-01_en\">Avrupa Komisyonunun değerlendirmesi</a>, teknik hazırlık sürecinin tamamlandığını söylüyor. İç sınır kontrollerinin ne zaman kalkacağını ise Avrupa Parlamentosuna danışıldıktan sonra AB Konseyi belirleyecek. <a href=\"https://www.gov.cy/en/president-of-the-republic-presidency/written-statement-by-the-government-spokesman-mr-konstantinos-letympiotis-on-the-progress-of-cyprus-accession-to-the-schengen-area/\">Kıbrıs Cumhuriyeti hükümetinin 1 Aralık açıklaması</a> da yürürlük tarihi için Konsey kararını işaret ediyor.</p>\n<h2>Larnaka ve Baf uçuşlarında pasaport kontrolü kalktı mı?</h2>\n<p>Hayır. Bugünkü programınızı mevcut kurallara göre yapın. Larnaka ve Baf havalimanlarında, kontrolün kalkacağı varsayımıyla pasaportunuzu ya da geçerli seyahat belgenizi evde bırakmayın. Tam katılım yürürlüğe girdiğinde değişiklik, kural olarak diğer Schengen ülkeleriyle yapılan uçuşlardaki iç sınır kontrollerini ilgilendirecek. Schengen dışındaki bir ülkeden gelen yolcu için dış sınır kuralları ayrı.</p>\n<p>Vize ve kabul şartları pasaporta, varsa oturum belgesine ve güzergâha bağlı. Uçuş öncesinde kendi durumunuz için <a href=\"https://www.gov.cy/mfa/en/\">Kıbrıs Cumhuriyeti Dışişleri Bakanlığının konsolosluk bilgilerini</a> ve taşıyıcının belge şartlarını kontrol edin. Kıbrıs Cumhuriyeti’nin <a href=\"https://www.gov.cy/mfa-embassycopenhagen/en/uncategorized/notice-to-visa-applicants/\">resmî hava giriş noktaları listesinde</a> Larnaka ve Baf var. Ercan bu listede yer almıyor; Larnaka ve Baf’a ilişkin Schengen hazırlığı Ercan’a ilişkin bir statü değişikliği getirmiyor.</p>\n<h2>Yeşil Hat geçişlerinde ne değişecek?</h2>\n<p>Lefkoşa’da Lokmacı’dan yürüyerek geçmekle Larnaka’dan bir Schengen ülkesine uçmak farklı işlemler. Komisyon, Yeşil Hat’ın AB’nin dış sınırı olmadığını vurguluyor. Hat üzerindeki kontrollerin ilgili Schengen standartlarına denk sayılması için ayrı bir karar teklif etti. Komisyon, bu teklifin <a href=\"https://www.mof.gov.cy/mof/customs/customs.nsf/All/05AEEF243C9BFC8BC22572BF002D0A28\">yürürlükteki Yeşil Hat Tüzüğü’nün geçiş kurallarını</a> değiştirmediğini belirtiyor. Hangi noktadan geçeceğinizi ve hangi belgenin gerektiğini mevcut kurallara göre kontrol edin.</p>\n<p>İzlenecek belge, AB Konseyi’nin kabul ettiği nihai karar ve kararda yazan yürürlük tarihi. O tarihe kadar bir haber başlığını bilet veya geçiş planına uygulamayın. Güneyde bir gezi planlıyorsanız <a href=\"/haber/larnaka-tuz-golu-flamingo-tekke-rehberi\">Larnaka Tuz Gölü rehberine</a> ve <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> de göz atabilirsiniz.</p>\n<p><em>Kapak, havalimanı ve kara geçişi farkını anlatan temsili Ugavole çizimidir; coğrafi harita değildir.</em></p>",
    "cover_image": "/editorial/2026-12-03/kibris-schengen-son-durum.webp",
    "published_at": "2026-12-03T17:00:35Z"
  }),
  editorial({
    "slug": "kktc-deprem-toplanma-alanlari",
    "title": "KKTC’de deprem toplanma alanı nasıl bulunur? İlçe ilçe resmî harita",
    "seo_title": "KKTC Deprem Toplanma Alanları | Resmî Harita",
    "excerpt": "KKTC’de en yakın deprem toplanma alanını Sivil Savunma haritasında bulun. İlçe seçimi, konum izni, aile buluşma planı ve acil durum hattı.",
    "category": "Yaşam",
    "cover_alt": "Yeşil toplanma alanı simgesi ve ona yürüyen iki kişiyi gösteren temsili çizim",
    "original_source_url": "https://sivilsavunmatoplanmaalanlari.gov.ct.tr/",
    "content": "<p><strong>KKTC’de en yakın deprem toplanma alanını</strong>, <a href=\"https://sivilsavunmatoplanmaalanlari.gov.ct.tr/\">Sivil Savunma Teşkilatı Başkanlığının resmî haritasından</a> bulabilirsiniz. Ev için bir yer seçmek iyi bir başlangıç. Günün yarısı başka bir mahallede geçiyorsa işinizin veya okulunuzun yakınında da bir nokta belirleyin.</p>\n<h2>Resmî haritada toplanma alanı nasıl aranır?</h2>\n<ol>\n<li><a href=\"https://sivilsavunmatoplanmaalanlari.gov.ct.tr/\">Acil Durum Toplanma Alanları haritasını</a> açın. Konum paylaşmak istemiyorsanız ilçe seçeneğini ve <strong>Toplanma Alanı Ara…</strong> kutusunu kullanın. Aramaya örneğin Gönyeli, Alsancak veya Lefke diye başlayabilirsiniz.</li>\n<li>Telefonunuzda konum kullanacaksanız sayfadaki <strong>En Yakın Toplanma Alanına Git</strong> düğmesine dokunun ve tarayıcı isterse konum izni verin. Konumu evden değil işten açarsanız sonuç bulunduğunuz yere göre değişir.</li>\n<li>Haritada açılan noktanın adını ve yerini not edin. Güzergâhı yürüyerek kontrol edin. Özellikle ana yol geçişini, yokuşu, basamakları ve alternatif girişi önceden görmek akşam karanlığında işinizi kolaylaştırır.</li>\n</ol>\n<h2>Lefkoşa’dan Lefke’ye ilçe bazında nasıl bakılır?</h2>\n<p>Haritada <strong>Lefkoşa, Gazimağusa, Girne, Güzelyurt, İskele ve Lefke</strong> için kendi mahallenize yaklaşın. Evle okul ayrı ilçelerdeyse iki alanı da kaydedin. Ailece bir yer belirlerken sadece “parkta buluşuruz” demek yerine parkın adını ve hangi girişinde buluşacağınızı konuşun. İnternet kesintisi ihtimaline karşı haritayı şimdiden telefona ekran görüntüsü olarak kaydetmek veya adresi kâğıda yazmak işe yarar.</p>\n<p>Haritada <strong>toplanma alanı, çadırkent, lojistik alanı ve ilk yardım merkezi</strong> ayrı işaretlerle gösteriliyor. İlk buluşma için harita anahtarındaki <strong>Toplanma Alanı</strong> simgesini arayın. Ailenizde tekerlekli sandalye kullanan, görme güçlüğü yaşayan veya desteğe ihtiyaç duyan biri varsa en yakın görünen nokta yerine güzergâhını birlikte kontrol ettiğiniz yeri seçin.</p>\n<h2>Toplanma alanına ne zaman gidilir?</h2>\n<p><a href=\"https://sivilsavunma.gov.ct.tr/s%C4%B0v%C4%B0l-savunma-te%C5%9Fk%C4%B0lati-ba%C5%9Fkanli%C4%9Fi-deprem-felaket%C4%B0ne-y214nel%C4%B0k-alinacak-tedb%C4%B0rler%C4%B0-a199ikladi-1\">Sivil Savunmanın deprem kılavuzu</a> sarsıntı sırasında korunmayı, sarsıntı durduktan ve güvenli biçimde çıkabildikten sonra toplanma alanına gitmeyi öneriyor. Yetkililerin duyurularını izleyin ve acil yardım araçları için yolları boş bırakın. Sivil Savunmanın KKTC afet ve acil durum hattı <a href=\"tel:101\">101</a>; adres öğrenmek için haritayı, yardım gereken acil durumlarda hattı kullanın.</p>\n<p>Bir de yedek buluşma yeri belirleyin. İlk rotada yol kapanırsa veya aileden biri o noktaya güvenle ulaşamazsa sıradaki yeri herkes bilsin. Yağışlı günlerde evden çıkmadan önce <a href=\"/haber/3-aralik-2026-kktc-hava-durumu\">yakın tarihli yağış ve yol uyarılarında olduğu gibi</a> yol bilgisinin tarihine bakın; eski bir “trafiğe açıldı” haberi anlık durumu göstermez.</p>\n<p><em>Bu yazı acil durum duyurusu değil, önceden hazırlık rehberidir. Kapak temsili Ugavole çizimidir; gerçek bir toplanma alanının konumunu göstermez.</em></p>",
    "cover_image": "/editorial/2026-12-03/kktc-deprem-toplanma-alanlari.webp",
    "published_at": "2026-12-03T17:00:35Z"
  }),
  editorial({
    "slug": "3-aralik-2026-ysk-bilgilendirme-erisim",
    "title": "3 Aralık YSK gündemi: Sandığa erişim ihtiyacı için son gün",
    "seo_title": "3 Aralık 2026 YSK Gündemi | Sandığa Erişim ve Kimlik",
    "excerpt": "6 Aralık KKTC seçimleri öncesi YSK’nin 3 Aralık programı, sandığa erişim için ilçe kurulu rehberi ve oy verirken kabul edilen belgeler.",
    "category": "Siyaset",
    "cover_alt": "Erişilebilir sandık girişini gösteren sarı ve mavi temsili Ugavole çizimi",
    "original_source_url": "https://ysk.gov.ct.tr/wp-content/uploads/2026/11/YSK-24-Nolu-Duyuru.pdf",
    "content": "<p><strong>6 Aralık 2026 Pazar günü</strong> KKTC’de milletvekilliği erken genel seçimi ile yerel seçim aynı gün yapılıyor. Sandığına merdiven ya da rampa eksikliği nedeniyle erişemeyeceğini önceden bilen seçmenler için <strong>3 Aralık Perşembe</strong> önemli: Yüksek Seçim Kurulu (YSK), bu tarihe kadar ilgili ilçe kuruluna haber verilmesi hâlinde ek önlem alınabileceğini duyurdu.</p>\n<h2>3 Aralık’ta YSK’nin gündeminde ne var?</h2>\n<p><a href=\"https://tak.gov.ct.tr/public/gundem-detay/2026-12-03\">Türk Ajansı Kıbrıs’ın günlük gündeminde</a> iki seçimle ilgili bir YSK bilgilendirme toplantısı var. Toplantı Kıbrıs saatiyle 10.30 için listelendi. <a href=\"https://pio.mfa.gov.ct.tr/ysk-milletvekilligi-secim-takvimini-acikladi/\">Erken genel seçim takviminde</a> ve <a href=\"https://pio.mfa.gov.ct.tr/yerel-secimler-icin-takvim-aciklandi/\">yerel seçim takviminde</a> seçmen kartı ve bilgi broşürü dağıtımının son günü de 3 Aralık. Gündem kaydı bir program duyurusu; toplantıda alınmış yeni bir karar anlamına gelmiyor.</p>\n<h2>Sandığa erişim için hangi numara aranır?</h2>\n<p>Önce <a href=\"https://ysk.gov.ct.tr/nerede-oy-kullanacagim/\">YSK’nin resmî sandık sorgusundan</a> sandık yerinizi ve numaranızı kontrol edin. Oy verme odası üst kattaysa veya girişte rampa yoksa ilgili ilçe kuruluna ulaşın. Ararken okulun veya binanın adını ve sandık numaranızı elinizin altında tutmanız, hangi giriş ya da kat için yardım istediğinizi anlatmayı kolaylaştırır.</p>\n<ul><li>Lefkoşa: <a href=\"tel:+903926122025\">0392 612 20 25</a> · Gazimağusa: <a href=\"tel:+903926122040\">0392 612 20 40</a></li><li>Girne: <a href=\"tel:+903926122056\">0392 612 20 56</a> · Güzelyurt: <a href=\"tel:+903926122072\">0392 612 20 72</a></li><li>İskele: <a href=\"tel:+903926122082\">0392 612 20 82</a> · Lefke: <a href=\"tel:+903926122098\">0392 612 20 98</a></li></ul>\n<p>Numaralar ve 3 Aralık tarihi <a href=\"https://ysk.gov.ct.tr/wp-content/uploads/2026/11/YSK-24-Nolu-Duyuru.pdf\">YSK’nin 24 No’lu duyurusunda</a> yer alıyor. Duyuru ek önlem alınabileceğini söylüyor; belirli bir düzenlemenin hazır olduğunu varsaymayın, kuruldan teyit edin.</p>\n<h2>Sandığa hangi belgeyle gidilir?</h2>\n<p><a href=\"https://ysk.gov.ct.tr/wp-content/uploads/2026/12/YSK-27-Nolu-Duyuru.pdf\">YSK’nin 27 No’lu duyurusuna</a> göre sandık listesinde kayıtlı seçmen için KKTC kimlik kartı, KKTC pasaportu veya KKTC sürüş ehliyetinden biri yeterli. Duyuru, polis kimlik kartı ile Kıbrıs Türk Federe Devleti kimlik kartı ve pasaportunu da kabul edilen belgeler arasında sayıyor. Oy verme saatleri ve pusulalar için <a href=\"/haber/kktc-6-aralik-2026-secimleri-sandik-saatleri\">6 Aralık sandık rehberine</a> bakabilirsiniz.</p>\n<p><em>Kapak, Ugavole’nin temsili çizimidir.</em></p>",
    "cover_image": "/editorial/2026-12-03/3-aralik-2026-ysk-bilgilendirme-erisim.webp",
    "published_at": "2026-12-03T07:10:54Z"
  }),
  editorial({
    "slug": "3-aralik-2026-kktc-benzin-fiyatlari",
    "title": "KKTC’de benzine 2 TL indirim: 95 ve 98 oktanın yeni fiyatları",
    "seo_title": "KKTC Benzin Fiyatları | 3 Aralık 2026’da 2 TL İndirim",
    "excerpt": "3 Aralık 2026’da KKTC’de 95 oktan benzin 69,12 TL, 98 oktan 70,12 TL oldu. Eski fiyatlarla farkı ve 40 litrelik alım örneği.",
    "category": "Ekonomi",
    "cover_alt": "Kıbrıs köyünde sarı-kırmızı eski bir benzin pompası ve depoyu gösteren temsili illüstrasyon",
    "original_source_url": "https://www.yeniduzen.com/akaryakit-fiyatlarina-2-tl-indirim-202339h.htm",
    "content": "<p>KKTC’de <strong>3 Aralık 2026 Perşembe saat 00.00’dan itibaren</strong> 95 ve 98 oktan kurşunsuz benzinin litre fiyatı <strong>2 TL düştü</strong>. Yeni fiyat 95 oktanda <strong>69,12 TL</strong>, 98 oktanda <strong>70,12 TL</strong>.</p>\n<h2>95 ve 98 oktan benzinin yeni litre fiyatları</h2>\n<ul><li><strong>95 oktan:</strong> Litre fiyatı 71,12 TL’den <strong>69,12 TL’ye</strong> düştü.</li><li><strong>98 oktan:</strong> Litre fiyatı 72,12 TL’den <strong>70,12 TL’ye</strong> düştü.</li></ul>\n<p>Ekonomi ve Enerji Bakanı Hasan Taçoy yeni fiyatları 2 Aralık’ta Genç TV’de açıkladı. <a href=\"https://www.yeniduzen.com/akaryakit-fiyatlarina-2-tl-indirim-202339h.htm\">Yenidüzen’in aktardığı fiyatlar</a> ve <a href=\"https://www.kibrispostasi.com/c50-EKONOMI/n621759-benzin-fiyatlarinda-2-tl-daha-indirim\">Kıbrıs Postası’nın aktardığı bakanlık açıklaması</a> iki benzin türündeki indirimin gece yarısında başladığını belirtiyor. Bu fiyatlar benzin için; aynı indirimin motorine de uygulandığı sonucunu çıkarmayın.</p>\n<h2>40 litre alırken ne kadar fark eder?</h2>\n<p>Her iki benzin türünde de 40 litrelik alım, önceki tarifeye göre <strong>80 TL daha ucuz</strong>. Örneğin 40 litre 95 oktan benzin, 2.844,80 TL yerine 2.764,80 TL tutuyor. 30 litre alırsanız fark 60 TL, 50 litre alırsanız 100 TL.</p>\n<p>Yola çıkacaksanız <a href=\"/haber/3-aralik-2026-kktc-hava-durumu\">3 Aralık sağanak tahminine ve dünkü yol kapanışının son durumuna</a> da bakabilirsiniz.</p>\n<p><em>Kapak temsili editoryal illüstrasyondur; gerçek bir istasyonun fotoğrafı değildir. Fiyatlar 3 Aralık 2026 tarihli tarife değişikliğini gösterir.</em></p>",
    "cover_image": "/editorial/2026-12-03/3-aralik-2026-kktc-benzin-fiyatlari-kapak.webp",
    "published_at": "2026-12-03T07:10:54Z"
  }),
  editorial({
    "slug": "3-aralik-2026-kktc-hava-durumu",
    "title": "3 Aralık KKTC hava durumu: Sağanak bekleniyor, yollar için ne biliniyor?",
    "seo_title": "3 Aralık 2026 KKTC Hava Durumu | Sağanak ve Yollar",
    "excerpt": "Meteoroloji 3 Aralık’ta sağanak veya gök gürültülü sağanak bekliyor. Gazimağusa–İskele’de 2 Aralık’ta kapanan kesim yeniden açılmıştı.",
    "category": "Gündem",
    "cover_alt": "Kıbrıs kırsalında sağanak altında uzanan ıslak bir yolu gösteren temsili editoryal illüstrasyon",
    "original_source_url": "https://tak.gov.ct.tr/public/haber-detay/hava-sicakligi-4-derece-dusecek-yagislar-pazartesi-gunune-kadar-etkisini-surdurecek-1",
    "content": "<p><strong>3 Aralık 2026 Perşembe</strong> KKTC’de sağanak veya gök gürültülü sağanak bekleniyor. Meteoroloji Dairesi’nin <a href=\"https://tak.gov.ct.tr/public/haber-detay/hava-sicakligi-4-derece-dusecek-yagislar-pazartesi-gunune-kadar-etkisini-surdurecek-1\">TAK’ın aktardığı 3–9 Aralık tahmininde</a> dönemin ilk yarısında iç kesimler ve sahiller için beklenen en yüksek sıcaklık <strong>17–20 °C</strong>. Bunlar tahmin; belirli bir mahallede yağışın başladığı veya bir yolun kapalı olduğu anlamına gelmiyor.</p>\n<h2>Gazimağusa–İskele yolunda son doğrulanan durum ne?</h2>\n<p>Gazimağusa–İskele ana yolunun Boğaztepe ile Tatlı Petrol kavşakları arasındaki bölümü, <strong>2 Aralık Çarşamba</strong> su taşkını nedeniyle geçici olarak kapatılmıştı. <a href=\"https://brtk.net/bogaztepe-ve-tatli-petrol-kavsaklari-arasi-trafige-acildi/\">BRTK’nin aktardığı polis açıklamasına</a> göre su tahliye edilince aynı gün yeniden trafiğe açıldı. Bu, 2 Aralık için doğrulanmış bilgi; bugünkü güzergâhın anlık durumunu göstermiyor.</p>\n<p>Girne ve Ciklos tarafındaki uyarılar da <a href=\"/haber/girne-saganak-yagis-yol-uyarisi-2-aralik-2026\">2 Aralık yağışına ilişkin ayrı kayıtta</a>. Yola çıkmadan önce <a href=\"https://polis.gov.ct.tr/\">Polis Genel Müdürlüğünün</a> son duyurularına bakın. Derinliğini kestiremediğiniz su birikintisine araçla girmeyin.</p>\n<h2>Hafta sonu için tahmin ne diyor?</h2>\n<p><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/15970\">Meteoroloji Dairesi’nin Radyo Güven’de aktarılan tahminine</a> göre yağış cuma ve cumartesi de bekleniyor. 6 Aralık Pazar için sağanak ve günün ilerleyen bölümünde havanın açması öngörülüyor. Pazar günü sandığa gidecekler hem hava durumunu yeniden kontrol edebilir hem de <a href=\"/haber/3-aralik-2026-ysk-bilgilendirme-erisim\">sandık yeri ve erişim bilgilerine</a> önceden bakabilir.</p>\n<p><em>Kapak temsili editoryal illüstrasyondur; 3 Aralık’tan çekilmiş bir yol fotoğrafı değildir.</em></p>",
    "cover_image": "/editorial/2026-12-03/3-aralik-2026-kktc-hava-durumu-kapak.webp",
    "published_at": "2026-12-03T07:10:54Z"
  }),
  editorial({
    "seo_title": "Manifest Grubu Kimdir? Üyeleri ve Şarkıları",
    "cover_alt": "Koyu mavi bir yüzeyde altı pembe ve mor ışık halkasından oluşan temsili pop koreografisi illüstrasyonu",
    "slug": "manifest-grubu-uyeleri",
    "title": "Manifest grubu kimdir? Big5’ten Lefkoşa’ya altı üyenin hikâyesi",
    "excerpt": "Manifest grubu kimdir? Altı üyesinin geçmişi, Big5 Türkiye’den çıkışı, en bilinen şarkıları ve Lefkoşa ile Girne konserleri.",
    "category": "Eğlence",
    "published_at": "2026-12-02T20:18:43Z",
    "cover_image": "/editorial/2026-12-02/manifest-grubu-uyeleri.webp",
    "original_source_url": "https://manifestgirlband.com/tr/",
    "content": "<p>Manifest, 2025’te <strong>Big5 Türkiye</strong> yarışmasından çıkan altı kişilik bir Türk pop grubu. Kadrosunda <strong>Esin Bahat, Hilal Yelekçi, Lidya Pınar, Mina Solak, Sueda Uluca ve Zeynep Sude Oktay</strong> var. Grubu ilk kez Girne konseriyle duyduysanız, hikâyenin başına dönmek için “Zamansızdık” klibini açın. Daha ilk şarkıda, neden Manifest’i dinlemek kadar izlemenin de işin parçası olduğu anlaşılıyor. <a href=\"https://manifestgirlband.com/tr/\">Grubun resmî tanıtımı</a> · <a href=\"https://www.youtube.com/watch?v=TWo7ktEPxSg\">“Zamansızdık” klibi</a></p>\n<h2>Manifest nasıl kuruldu?</h2>\n<p>Hypers New Media’nın YouTube’da yayımladığı Big5 Türkiye’de adaylar vokal ve dans çalıştı, farklı kadrolarla sahneye çıktı ve ekip hâlinde performans sergiledi. Başlangıçta beş kişilik bir grup düşünülüyordu; finalde jüri altı kişilik bir kadro kurdu. Yarışmayı izleyenler ilk klip yayımlanmadan önce bile bu altı kişiyi prova odasından tanıyordu. Manifest’in çıkışında bunun payı büyük: Dinleyiciler, şarkıyla birlikte aylardır takip ettikleri bir hikâyenin devamını buldu. <a href=\"https://www.elele.com.tr/kimdir/manifest-grubu-kimdir\">Big5’in kamp süreci</a> · <a href=\"https://www.rollingstone.co.uk/uncategorised/manifest-interview-photos-girl-band-65028/\">Rolling Stone UK röportajı</a></p>\n<p>İlk tekli <strong>“Zamansızdık” 7 Şubat 2025’te</strong>, ilk albüm <strong>Manifestival ise 13 Haziran 2025’te</strong> yayımlandı. 11 parçalık albüm, grubun ilk aylarında çıkardığı “Arıyo”, “KTS” ve “Snap”i de bir araya getirdi. <a href=\"https://music.apple.com/us/album/zamans%C4%B1zd%C4%B1k-single/1793603953\">İlk tekli</a> · <a href=\"https://music.apple.com/us/album/manifestival/1813439256\">Manifestival albümü</a></p>\n<h2>Manifest üyeleri kimler?</h2>\n<h3>Esin Bahat</h3>\n<p>Esin’in dans geçmişi pop sahnesinden önceye uzanıyor. Dünya Dans Sporları Federasyonu kayıtlarında, 2024’te İspanya’nın Cambrils kentinde yetişkinler Latin kategorisinde yarıştığı görülüyor. T24’e, Shakira ve Tarkan’da en çok özgürce dans etmelerini sevdiğini anlatmıştı. Esin’in adı “Toz Pembe”nin söz yazarları arasında da var. <a href=\"https://www.worlddancesport.org/Athletes/Esin-Bahat-caf77fad-a0bb-46d7-8dfb-b09f00f14ea3\">Dans federasyonu kaydı</a> · <a href=\"https://www.youtube.com/watch?v=0pg0raFMNIU\">“Toz Pembe” klip künyesi</a></p>\n<h3>Hilal Yelekçi</h3>\n<p>Hilal, Big5 döneminde İstanbul Teknik Üniversitesi’nde bilgisayar mühendisliği okuyordu; K-pop da ilgi alanlarından biriydi. İlk albüm döneminde, bir şarkıyı kendi dilleriyle yazıp söylemek istediğini anlatmıştı. Bir yıl sonra bu isteğin somut karşılığı geldi: Hilal, “Başrol Sensin”in söz ve müziğinde imzası bulunan altı üyeden biri. <a href=\"https://www.elele.com.tr/kimdir/manifest-grubu-kimdir\">Big5 dönemi profili</a> · <a href=\"https://t24.com.tr/yazarlar/binnaz-saktanber/manifest-bizim-icin-turkiye-de-yeni-bir-donem-baslattilar-desinler-cok-isteriz,50463\">Grubun T24 söyleşisi</a> · <a href=\"https://www.youtube.com/watch?v=ICfGdpZCE1Q\">“Başrol Sensin” künyesi</a></p>\n<h3>Lidya Pınar</h3>\n<p>Lidya uzun yıllar buz pateni yaptı. Grup öncesinde video çekip kurguluyor, bazı işlerinde kameranın arkasında çalışıyordu. Bu uğraş Manifest’e de taşındı: “Yaşanacaksa” klibini Lidya yönetti. Onu tanımak için güzel bir başlangıç noktası; klibi izlerken hem grubun bir üyesini hem de görüntünün arkasındaki bakışı görüyorsunuz. <a href=\"https://www.elele.com.tr/kimdir/manifest-grubu-kimdir\">Big5 dönemi profili</a> · <a href=\"https://t24.com.tr/yazarlar/binnaz-saktanber/manifest-bizim-icin-turkiye-de-yeni-bir-donem-baslattilar-desinler-cok-isteriz,50463\">Lidya’nın klip üzerine anlattıkları</a></p>\n<h3>Mina Solak</h3>\n<p>İstanbul Bilgi Üniversitesi’nde sanat ve kültür yönetimi eğitimi alan Mina, Manifest’ten önce de profesyonel olarak dans ediyordu. T24 söyleşisinde Edis’le daha önce çalıştığını ve yeniden ortak bir iş yapmak istediğini anlattı. 2026’da Zeki Arkun ve üç grup arkadaşıyla birlikte “Toz Pembe”nin sözlerine imza attı. <a href=\"https://www.elele.com.tr/kimdir/manifest-grubu-kimdir\">Mina’nın Big5 dönemi profili</a> · <a href=\"https://t24.com.tr/yazarlar/binnaz-saktanber/manifest-bizim-icin-turkiye-de-yeni-bir-donem-baslattilar-desinler-cok-isteriz,50463\">T24 söyleşisi</a> · <a href=\"https://www.youtube.com/watch?v=0pg0raFMNIU\">“Toz Pembe” künyesi</a></p>\n<h3>Sueda Uluca</h3>\n<p>Sueda, Big5 döneminde Özyeğin Üniversitesi’nde iletişim tasarımı okuyordu. Yarışmadan önce dans eğitmenliği de yapmıştı. Müzikal beğenisi sorulduğunda Rihanna’nın adını veren Sueda’nın, grubun birinci yılı için hazırlanan “Başrol Sensin”de hem söz yazarı hem besteci olarak kredisi bulunuyor. <a href=\"https://www.elele.com.tr/kimdir/manifest-grubu-kimdir\">Big5 dönemi profili</a> · <a href=\"https://t24.com.tr/yazarlar/binnaz-saktanber/manifest-bizim-icin-turkiye-de-yeni-bir-donem-baslattilar-desinler-cok-isteriz,50463\">T24 söyleşisi</a> · <a href=\"https://www.youtube.com/watch?v=ICfGdpZCE1Q\">Şarkı künyesi</a></p>\n<h3>Zeynep Sude Oktay</h3>\n<p>Zeynep de gruba profesyonel dans deneyimiyle geldi. Big5 döneminde Marmara Üniversitesi’nde halkla ilişkiler ve tanıtım okuyordu. İlk albüm hazırlanırken içine sinmeyen ayrıntıları ekip içinde konuştuklarını ve üretim sürecine katıldıklarını anlatmıştı. Daha sonra “Toz Pembe”nin söz yazarları arasında yer aldı. <a href=\"https://www.elele.com.tr/kimdir/manifest-grubu-kimdir\">Big5 dönemi profili</a> · <a href=\"https://t24.com.tr/yazarlar/binnaz-saktanber/manifest-bizim-icin-turkiye-de-yeni-bir-donem-baslattilar-desinler-cok-isteriz,50463\">T24 söyleşisi</a> · <a href=\"https://www.youtube.com/watch?v=0pg0raFMNIU\">Şarkı künyesi</a></p>\n<h2>Manifest’in müziği nerede duruyor?</h2>\n<p>Altı kişinin aynı anda yön değiştirdiği bir koreografi görünce K-pop benzetmesi anlaşılır. Kayıtları dinleyince başka akrabalıklar da duyuluyor. “Zamansızdık”ın ritmi Latin popa, “Toz Pembe”nin parlak düzenlemesi 2000’ler popuna yakın. “Hileli”de Ajda Pekkan’la aynı şarkıyı paylaşmaları ise iki kuşağın Türkçe pop söyleyişini yan yana duymak için iyi bir fırsat. <a href=\"https://www.youtube.com/watch?v=eNRirw_HGDQ\">“Toz Pembe” dans videosu</a> · <a href=\"https://music.apple.com/tr/album/hileli/1895942716\">Ajda Pekkan’la “Hileli”</a></p>\n<p>Grubun şarkı yazımındaki değişim de dinlemeye değer. İlk albüm çıktığında Hilal, henüz albümde kendi yazdıkları bir şarkı bulunmadığını söylüyordu. 2026’da yayımlanan “Başrol Sensin”de altı üyenin de söz ve müzik kredisi var. “Toz Pembe”deyse Esin, Lidya, Mina ve Zeynep, Zeki Arkun’la sözleri paylaşıyor. Böyle bakınca Manifestival ile sonraki tekliler arasında kulaktan önce künyede fark edilen bir değişim var. <a href=\"https://t24.com.tr/yazarlar/binnaz-saktanber/manifest-bizim-icin-turkiye-de-yeni-bir-donem-baslattilar-desinler-cok-isteriz,50463\">Albüm dönemi söyleşisi</a> · <a href=\"https://www.youtube.com/watch?v=ICfGdpZCE1Q\">“Başrol Sensin”</a> · <a href=\"https://www.youtube.com/watch?v=0pg0raFMNIU\">“Toz Pembe”</a></p>\n<h2>Lefkoşa, Wembley, Girne</h2>\n<p>Manifest, <strong>25 Nisan 2026’da Lefkoşa’da, Yakın Doğu Üniversitesi NEU Event Park’ta</strong> sahne aldı. Sonbaharda, 9 Ekim’de İngilizce teklisi “TRALALA”yı çıkardı; bir hafta sonra <strong>16 Ekim’de Londra’daki OVO Arena Wembley’de</strong> ilk Birleşik Krallık konserini verdi. Kasım sonunda grubun adı yeniden Kıbrıs konser takvimindeydi: Girne’deki Concorde Aria için 28 ve 29 Kasım tarihleri listelendi, ilk gecenin biletleri önceden tükendi. <a href=\"https://www.mykibris.com/hayat/haber/manifest-neu-event-park-konseriyle-sahnelere-geri-dondu-69564\">Lefkoşa konser haberi</a> · <a href=\"https://www.ovoarena.co.uk/events/detail/manifest\">OVO Arena</a> · <a href=\"/haber/manifest-girne-iki-konser-2026\">Ugavole’nin Girne konser rehberi</a></p>\n<p>Bu sahne takviminin öncesinde İstanbul’daki Eylül 2025 konseri nedeniyle bir yargılama da yaşandı. Aralık 2025’te mahkeme hükmün açıklanmasını geri bıraktı ve üyelerin yurt dışına çıkış yasağını kaldırdı. <a href=\"https://medyascope.tv/2025/12/15/manifest-grubu-uyelerine-mustehcenlikten-hapis-cezasi-verildi/\">Karara ilişkin haber</a></p>\n<h2>İlk kez dinleyecekseniz hangi şarkılardan başlayın?</h2>\n<ol><li><strong>Zamansızdık:</strong> Grubun ilk kaydı. Önce klibini izleyin; vokal geçişleriyle koreografinin nerelerde buluştuğuna dikkat edin.</li><li><strong>Snap:</strong> Albümün hareketli tarafı. Bu kez de <a href=\"https://music.apple.com/us/artist/manifest/1793856618\">Wembley konserinin çalma listesi</a> üzerinden sahne repertuvarında nereye oturduğuna bakın.</li><li><strong>Başrol Sensin:</strong> Altı üyenin birlikte yazdığı bir şarkıda nasıl duyulduğunu merak edenlere.</li><li><strong>Hileli:</strong> Manifest’i Ajda Pekkan’la aynı kayıtta duyup iki kuşağın pop yorumunu karşılaştırmak için.</li><li><strong>TRALALA:</strong> İngilizceye geçtiklerinde grubun sesinde neyi değiştirdiklerini merak ediyorsanız. <a href=\"https://www.officialcharts.com/chart-news/manifest-interview-tralala-wembley/\">Şarkı üzerine Official Charts röportajı</a></li></ol>\n<p>Ada’da yeni bir konser arıyorsanız <a href=\"/etkinlikler\">Ugavole Kıbrıs Etkinlik Takvimi</a> üzerinden yaklaşan etkinliklere bakabilirsiniz.</p>\n<p><em>Kapak temsili editoryal illüstrasyondur; grup üyelerinin veya gerçek bir konserin fotoğrafı değildir.</em></p>"
}),
  editorial({
    slug: "kibris-demiryolu-duraklari-haritasi",
    title: "Kıbrıs’ın kayıp demiryolu: Mağusa’dan Evrihu’ya bir tren yolculuğu",
    seo_title: "Kıbrıs Demiryolu: 1905–1951, duraklar ve interaktif harita",
    excerpt: "Kıbrıs Demiryolu hangi yıllarda çalıştı, nerelerden geçti ve ne taşıdı? Mağusa’dan Evrihu’ya uzanan hattı 10 duraklı harita ve arşiv fotoğraflarıyla keşfedin.",
    category: "Kültür",
    published_at: "2026-12-02T17:14:08+02:00",
    cover_image: "/editorial/2026-12-02/kibris-demiryolu-duraklari-haritasi.webp",
    cover_alt: "Mağusa–Lefkoşa hattında duran buharlı lokomotif ve perondaki demiryolu çalışanları",
    original_source_url: "https://eemd.gov.ct.tr/Portals/46/Guzelyurt%20Tren%20Istasyonu%20Muzesi-Morphou%20Railway%20Station%20of%20Museum_1.pdf",
    content: `<p>Güzelyurt’un narenciyesi Mağusa’ya trenle giderdi. Pazar sabahları ise vagonlara denize gidenler binerdi. Kıbrıs Demiryolu, ilk yolcularını <strong>21 Ekim 1905’te</strong> taşıdı. Son tren <strong>31 Aralık 1951’de</strong> Lefkoşa’dan Mağusa’ya gitti. Bu iki tarih arasında kayıtlara 7.348.643 ücretli yolculuk ve 3.199.934 ton ticari yük geçti. <a href="#kaynak-1">[1]</a> <a href="#kaynak-2">[2]</a></p>

<h2 id="harita">Kıbrıs Demiryolu haritası ve durakları</h2>

<p>Adanın doğusundaki Gazimağusa’dan, eski kayıtlardaki adıyla Famagusta’dan başlayın. Famagusta New Museum, küçük bekleme noktalarıyla birlikte 39 istasyon ve durak sayıyor. Haritada bunlardan onunu seçip eski adlarını ve hikâyelerini görebilirsiniz. <a href="#kaynak-2">[2]</a></p>

<!--kibris-demiryolu-haritasi-->

<h2>Bir gün geçerli, üçüncü mevki bir bilet</h2>

<p>Sağ kenarı delinmiş sarı bir Mağusa–Lefkoşa bileti var. Numarası 92932. Üzerinde üçüncü mevki olduğu, yalnızca kesildiği gün geçerli sayıldığı ve başkasına devredilemeyeceği yazıyor. Cebe sığan bu kâğıt parçası, bugün karayoluyla gidilen iki şehir arasında bir zamanlar gişeden bilet alıp trene binildiğini hatırlatıyor. <a href="#kaynak-8" aria-label="Kaynak 8">[8]</a></p>

<figure style="max-width:245px;margin-inline:auto"><img src="/editorial/2026-12-02/kibris-demiryolu-bilet.webp" alt="92932 numaralı üçüncü mevki Mağusa–Lefkoşa biletinin ön yüzü." loading="lazy" decoding="async"><figcaption>Mağusa–Lefkoşa bileti. Alexander-Michael Hadjilyra / Wikimedia Commons, kamu malı.</figcaption></figure>

<h2>Mağusa’dan Evrihu’ya hat nasıl uzandı?</h2>

<p>İngiliz yönetimi döneminde kurulan Kıbrıs Hükümeti Demiryolu, 21 Ekim 1905’te Mağusa ile Lefkoşa arasında yolcu taşımaya başladı. Mesarya Ovası’nı geçen bu dar hattın iki rayı arasında yalnızca 76,2 santimetre vardı. <a href="#kaynak-2" aria-label="Kaynak 2">[2]</a> Rıhtım ile Mağusa İstasyonu arasındaki 2,4 kilometrelik bağlantı sayesinde gemiden indirilen posta da yoluna raylar üzerinde devam edebiliyordu. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a></p>

<p>Güzelyurt İstasyonu 1907’de açıldı. Buradan Mağusa’ya yolculuk yaklaşık dört saat sürüyordu. Haziran 1915’te raylar Evrihu’ya (Evrychou) ulaştı. Böylece kıyıdan yola çıkan biri, Lefkoşa’yı ve Güzelyurt’u geçip Trodos’un eteklerine kadar gidebiliyordu. Ana hat yaklaşık 120 kilometreydi. Haritalarda görülen 122 kilometreye liman bağlantısı da dâhil. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a> <a href="#kaynak-2" aria-label="Kaynak 2">[2]</a></p>

<figure style="max-width:470px;margin-inline:auto"><a href="/editorial/2026-12-02/kibris-demiryolu-guzergah.png" download><img src="/editorial/2026-12-02/kibris-demiryolu-guzergah.webp" alt="Kıbrıs Demiryolu’nun dört ana durağı ve üç açılış etabı. Mağusa–Lefkoşa 1905, Güzelyurt 1907, Evrihu 1915. Son sefer 1951." loading="lazy" decoding="async"></a><figcaption>Güzergâh ve hizmet yılları. Ugavole infografiğini tam boy indirmek için görsele dokunun.</figcaption></figure>

<h2>Vagonlarda neler vardı?</h2>

<p>Güzelyurt’un bahçeleri, Trodos’un ormanları ve Mağusa’nın rıhtımı aynı yük kayıtlarında buluşuyor. 1918–1919’da yalnız Güzelyurt’tan 21.938 ton yük yola çıktı. Bu sayı, istasyondan sevk edilen bütün yükleri kapsıyor. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a></p>

<p><strong>Narenciye.</strong> Güzelyurt’ta yetişen narenciye trenle Mağusa’ya taşınıyordu. Güzelyurt garında lokomotif hangarının yanı sıra yükün bekleyebileceği ambarlar da vardı. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a></p>

<p><strong>Mektuplar.</strong> Khedivial posta gemilerinin Mağusa’ya getirdiği mektupları tren devralıyordu. Bazı istasyonlar posta acentesi olarak çalışıyor, bazılarından telgraf da çekilebiliyordu. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a> <a href="#kaynak-2" aria-label="Kaynak 2">[2]</a></p>

<p><strong>Kereste.</strong> Trodos Dağları’ndan gelen keresteyi kasaba ve şehirlere tren götürüyordu. Böylece hattın bir ucunda orman ürünleri, öbür ucunda bu yükü bekleyen kentler vardı. <a href="#kaynak-2" aria-label="Kaynak 2">[2]</a></p>

<p><strong>Maden cevheri.</strong> Hükümet demiryolu, Cyprus Mines Corporation adına cevher ve başka maden yükleri taşıdı. Şirketin kendi maden demiryolu da vardı ve orada taşımacılık 1951’den sonra da sürdü. <a href="#kaynak-2" aria-label="Kaynak 2">[2]</a> <a href="#kaynak-9" aria-label="Kaynak 9">[9]</a></p>

<p>1939 tarihli yük tarifesini karıştırınca vagonlara sığabilecek daha küçük şeyler çıkıyor karşımıza. Keçiboynuzu ve buğdayın yanında gramofon plağı ile sinema filmi için de ücret kalemleri var. Tarifede yazanlar demiryolunun hangi gönderileri kabul ettiğini, istasyon kayıtları ise fiilen ne kadar yük taşındığını gösteriyor. <a href="#kaynak-3" aria-label="Kaynak 3">[3]</a></p>

<figure style="max-width:470px;margin-inline:auto"><a href="/editorial/2026-12-02/kibris-demiryolu-vagonlar.png" download><img src="/editorial/2026-12-02/kibris-demiryolu-vagonlar.webp" alt="Güzelyurt narenciyesi, posta, Trodos kerestesi ve maden cevherinin taşınması ile kayıtlı yolculuk ve yük toplamları." loading="lazy" decoding="async"></a><figcaption>Yolcu ve yük kayıtları. Ugavole infografiğini tam boy indirmek için görsele dokunun.</figcaption></figure>

<h2>Pazar günü denize giden tren</h2>

<p>Hangi köyde trene binerseniz binin, istasyonun saati Mağusa’ya ayarlıydı. 1939 nizamnamesinde bunun için ayrı bir madde vardı. Pazarları denize gidenler için özel vagonlar hazırlanır, Mağusa’daki Portakal Festivali zamanı Lefkoşa’dan daha uzun trenler kaldırılırdı. Hipodromdaki yarışların bile ayrı seferi vardı. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a> <a href="#kaynak-3" aria-label="Kaynak 3">[3]</a></p>

<p>Duvara asılan tarife de yolcularla birlikte değişti. 1938 tarihli Mağusa–Lefkoşa tarifesi İngilizce basılmıştı. 1948 afişinde ise başlık ve yolcuya dönük açıklamalar İngilizce, Yunanca ve Türkçe yer alıyordu. <a href="#kaynak-4" aria-label="Kaynak 4">[4]</a> <a href="#kaynak-5" aria-label="Kaynak 5">[5]</a></p>

<figure><img src="/editorial/2026-12-02/kibris-demiryolu-haspolat-koprusu.webp" alt="Haspolat yakınındaki köprü üzerinde dört lokomotif ve köprünün altında toplanan kalabalık." loading="lazy" decoding="async"><figcaption>Mia Milia (Haspolat) yakınındaki köprü. Fotoğrafçı bilinmiyor. Kıbrıs Demiryolu Müzesi / Wikimedia Commons, kamu malı.</figcaption></figure>

<h2>Tren Lefkoşa’dan 14.57’de kalktı</h2>

<p>Evrihu’ya kadar uzanan yolculuk demiryolunun ömründen kısa sürdü. 1932’de Lefkoşa’nın batısındaki kesim kapandı. Ertesi yıl seferler Çamlıköy’e kadar yeniden başladı. Çamlıköy ile Evrihu arasındaki son bölüm ise kapalı kaldı. İkinci Dünya Savaşı sırasında trenler Mağusa Limanı’ndan Lefkoşa yakınındaki askerî havaalanına birlik, erzak ve cephane taşıdı. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a></p>

<p>Karayolu taşımacılığı yaygınlaştıkça işletmenin mali sıkıntıları ağırlaştı. Kapanış kararı Kasım 1951’de duyuruldu. 31 Aralık günü saat 14.57’de Lefkoşa’dan ayrılan son tren, 16.38’de Mağusa’ya vardı. Başında 12 numaralı lokomotif vardı. Aynı makine, 1905’te hattın ilk trenini de çekmişti. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a> <a href="#kaynak-6" aria-label="Kaynak 6">[6]</a></p>

<h2>Kıbrıs Demiryolu’ndan bugüne ne kaldı?</h2>

<p><strong>Güzelyurt’ta</strong> eski yük ambarı 2022’de müze olarak açıldı. Bahçedeki 3 numaralı buharlı lokomotif maden şirketine aitti. <a href="#kaynak-1" aria-label="Kaynak 1">[1]</a></p>

<p><strong>Evrihu’da</strong> eski istasyon binasında belgeler ve maketler sergileniyor. Arka tarafta özgün raylarla yeniden kurulmuş bir peron, avluda ise yük vagonu ve elle çalıştırılan hat kontrol aracı var. <a href="#kaynak-7" aria-label="Kaynak 7">[7]</a></p>

<p>Mağusa’daki eski istasyon avlusunda 1 numaralı lokomotifi görmek mümkün. Liman çevresini yürüyerek keşfetmek için <a href="/haber/magusa-surlaricini-yuruyerek-kesfetme-rehberi">Ugavole’nin Mağusa Suriçi yürüyüş rotasına</a> da göz atabilirsiniz. <a href="https://www.gazimagusabelediyesi.org/tarihi-yerler/">Gazimağusa Belediyesi’nin tarihî yerler rehberi</a>.</p>

<h2>Kaynaklar</h2>

<ol><li id="kaynak-1"><a href="https://eemd.gov.ct.tr/Portals/46/Guzelyurt%20Tren%20Istasyonu%20Muzesi-Morphou%20Railway%20Station%20of%20Museum_1.pdf">Eski Eserler ve Müzeler Dairesi • Güzelyurt Tren İstasyonu Müzesi</a>. Hat uzunluğu, hizmet yılları, yolcu ve yük kayıtları, özel seferler ve Güzelyurt ambarı.</li><li id="kaynak-2"><a href="https://famagustanewmuseum.org/portfolio/famagusta-railway/">Famagusta New Museum • Famagusta Railway</a>. Duraklar, 762 mm ray açıklığı, kereste, maden ve posta taşımacılığı.</li><li id="kaynak-3"><a href="https://www.cylaw.org/KDP/data/1939_1_91.pdf">The Cyprus Gazette • 27 Nisan 1939 tarihli demiryolu nizamnamesi</a>. İstasyon saatlerini düzenleyen 5. madde ve eşya taşıma tarifesi.</li><li id="kaynak-4"><a href="https://cvar.severis.org/en/collections/item/cyprus-government-railway-timetable/13158/">Costas ve Rita Severis Vakfı • 1938 sefer tarifesi</a>. PNT-00414 envanter numaralı Mağusa–Lefkoşa sefer afişi.</li><li id="kaynak-5"><a href="https://www.aepm.eu/publications/conference-proceedings-2/making-history-collections-collectors-and-the-cultural-role-of-printing-museums/niki-sioki-outside-the-printing-museum/">Niki Sioki • Kıbrıs müzelerinde gündelik basılı belgeler</a>. Farklı yılların tarife afişlerinde dil, dizgi ve bilet sınıfları.</li><li id="kaynak-6"><a href="https://cvar.severis.org/en/explore/our-blog/our-research-centre/cyprus-government-railway/">CVAR Araştırma Merkezi • The Cyprus Government Railway</a>. Son seferin kalkış ve varış saatleri.</li><li id="kaynak-7"><a href="https://www.culture.gov.cy/dmculture/DA/DA.nsf/b14288d7890cced6c2256fd300369c86/3f2cf6e8b9e9bf3dc2257de7002dfe14?OpenDocument">Kıbrıs Eski Eserler Dairesi • Cyprus Railways Museum</a>. Evrihu’daki istasyon, özgün raylar ve müze koleksiyonu.</li><li id="kaynak-8"><a href="https://commons.wikimedia.org/wiki/File:CGR_ticket.jpg">Mağusa–Lefkoşa bileti • CGR ticket</a>. 92932 numaralı üçüncü mevki biletinin ön yüzü.</li><li id="kaynak-9"><a href="https://ees.kuleuven.be/eng/unitwin2019/proceedings/ProceedingsUNITWIN2019-Gunce.pdf#page=7">Kağan Günçe ve Damla Mısırlısoy • Kıbrıs demiryolu mirası</a>. İstasyon yapıları, müze panosundaki güzergâh ve maden demiryolu.</li><li id="kaynak-10"><a href="https://www.futurevisionsjournal.com/makale_indir/3693">Güven Şahin • Ulaşım Coğrafyası ve Tarih Perspektifinde Kıbrıs Demiryolu</a>. Saha araştırması, harita ve yer adları.</li></ol>

<h3>Arşiv görselleri</h3>

<p><a href="https://commons.wikimedia.org/wiki/File:Famagusta-Nicosia_railway_line,_officially_opened_on_21_October_1905_%28Collection%3B_Leventio_Municipal_Museum,_Nicosia%29.jpg">Mağusa–Lefkoşa tren fotoğrafı</a>. Fotoğrafçı bilinmiyor. Leventis Belediye Müzesi, Lefkoşa.<br><a href="https://commons.wikimedia.org/wiki/File:Cyprus_Railway_Museum_-_Four_new_Nasmyth_Wilson_locomotives_on_the_bridge_near_Mia_Milea.jpg">Mia Milia köprüsünde lokomotifler</a>. Fotoğrafçı bilinmiyor. Kıbrıs Demiryolu Müzesi’ndeki fotoğrafın kopyası. Dijital rötuş NearEMPTiness.<br><a href="https://commons.wikimedia.org/wiki/File:CGR_ticket.jpg">Üçüncü mevki yolcu bileti</a>. Alexander-Michael Hadjilyra. Wikimedia Commons kayıtlarına göre üç görsel de kamu malıdır.</p>`,
  }),
  editorial({
    "seo_title": "Girne’de Sağanak Yağış | 2 Aralık Yol Uyarısı",
    "cover_alt": "Temsili Girne yamaçlarında, yağmur altında su birikintilerinin görüldüğü boş asfalt yol",
    "slug": "girne-saganak-yagis-yol-uyarisi-2-aralik-2026",
    "title": "Girne’de sağanak yağış ulaşımı zorlaştırdı | Ciklos ve çevre yoluna uyarı",
    "excerpt": "Girne’de sağanak yağış sonrası polis Ciklos, Boğaz Piknik Alanı ve Girne–Alsancak çevre yolunda su birikintileri ve görüş düşüşü uyarısı yaptı.",
    "category": "Gündem",
    "published_at": "2026-12-02T13:49:41+02:00",
    "cover_image": "/editorial/2026-12-02/girne-saganak-yagis-yol-uyarisi-2-aralik-2026.webp",
    "original_source_url": "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/15960",
    "content": "<p><strong>Girne’de sağanak yağış</strong>, 2 Aralık Çarşamba sabahı Girne–Lefkoşa ana yolunda ve Girne–Alsancak çevre yolunda ulaşımı zorlaştırdı. Polis, Ciklos ile Boğaz Piknik Alanı kesiminde ve çevre yolunda yer yer görüşün azaldığını, yolda su birikintileri oluştuğunu bildirdi. Bir önceki akşam Ordu Pazarı çevresinde yağmur suyu yola taşmış, belediye ekipleri menfezleri temizlemeye başlamıştı.</p>\n<h2>Girne’de sağanak yağış hangi yolları etkiledi?</h2>\n<p>Polis Basın Subaylığı’nın 2 Aralık saat 09.34’te yayımlanan açıklaması üç kesime işaret ediyor.</p>\n<ul>\n<li><strong>Ciklos mevkii.</strong> Girne–Lefkoşa ana yolunda su birikintileri ve yer yer görüş kaybı bildirildi.</li>\n<li><strong>Boğaz Piknik Alanı çevresi.</strong> Aynı ana yolun bu kesiminde de yağış sürüş koşullarını zorlaştırdı.</li>\n<li><strong>Girne–Alsancak çevre yolu.</strong> Polis, çevre yolunda da su birikintileri ve görüş düşüşü olduğunu duyurdu.</li>\n</ul>\n<p>Polis, bu güzergâhlarda yavaş ve dikkatli seyir istedi. Girne Belediye Başkanı Murat Şenkul da sabah açıklamasında kent içindeki ekiplerin sahada olduğunu, çevre yolunda da müdahale sürdüğünü bildirdi. Saat 09.34’teki duyuru sabahın yol durumunu gösteriyor. Yola çıkacakların yeni trafik duyurularını ve sahadaki ekiplerin yönlendirmelerini kontrol etmesi gerekiyor.</p>\n<h2>Ordu Pazarı’nda menfezlere müdahale</h2>\n<p>Girne Belediyesi’nin 1 Aralık akşamı aktarılan açıklamasına göre dağdan inen yağmur suyu Ordu Pazarı bölgesindeki menfezleri tıkadı. Biriken su yola taşınca ekipler suyu tahliye etmek ve menfezleri açmak için çalıştı. Belediye sürücülerden bölgedeki trafik işaretlerine ve zabıtanın yönlendirmelerine uymalarını istedi.</p>\n<p>Polis, yine 1 Aralık’ta <strong>Ozanköy–Ciklos kaçış yoluna</strong> kaya parçaları düştüğünü duyurmuştu. Belediye temizlik çalışması başlattı. Bu duyuru, ana yolun Ciklos kesimine ilişkin 2 Aralık uyarısından ayrı bir güzergâha ve bir önceki güne ait.</p>\n<h2>Meteoroloji uyarısı ne zamana kadar?</h2>\n<p>Meteoroloji Dairesi’nin 1 Aralık’ta yayımlanan kuvvetli yağış uyarısı 2 Aralık saat <strong>18.00’e</strong> kadar geçerli. Daire, kuzey sahil ve doğu kesimlerinde yer yer çok kuvvetli yağış beklediğini duyurdu. 2 Aralık sabah tahmininde Girne için günün en yüksek sıcaklığı 18 derece olarak verildi.</p>\n<p>Şehir bazlı tahmin için <a href=\"/guncel/hava-durumu\">Ugavole Kıbrıs hava durumu sayfasına</a> bakabilirsiniz. Yağmur suyu hatlarına ilişkin önceki belediye açıklamasını <a href=\"/haber/girnede-yagmur-suyu-altyapisi-icin-uc-noktali-plan\">Girne’nin yağmur suyu altyapısı dosyasında</a> bulabilirsiniz.</p>\n<p><em>Kapak, yağışlı yol koşullarını anlatan temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2><ul><li><a href=\"https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/15960\">Polis Basın Subaylığı, 2 Aralık saat 09.34 yol uyarısı</a></li><li><a href=\"https://www.kibrispostasi.com/c86-GIRNE/n621653-senkuldan-suruculere-yagis-uyarisi-anayollarda-ciddi-su-birikintileri-var\">Kıbrıs Postası, Girne Belediye Başkanı’nın 2 Aralık açıklaması</a></li><li><a href=\"https://haberkibris.com/girne-belediyesinden-ordu-pazari-bolgesindeki-su-tasmasina-mudahale-2227-2026-12-01.html\">Haber Kıbrıs, 1 Aralık Ordu Pazarı müdahalesi</a></li><li><a href=\"https://www.kibrispostasi.com/c86-GIRNE/n621650-girnede-ordu-pazari-bolgesinde-sular-tasti-belediye-ekipleri-mudahale-ediyor\">Kıbrıs Postası, Girne Belediyesi’nin Ordu Pazarı duyurusu</a></li><li><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/15946\">Polis Basın Subaylığı, 1 Aralık Ozanköy–Ciklos uyarısı</a></li><li><a href=\"https://www.mykibris.com/kktc/haber/polis-uyardi-ozankoy-ciklos-kacis-yoluna-kaya-parcalari-dustu-77905\">MyKıbrıs, 1 Aralık Ozanköy–Ciklos haberi</a></li><li><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/15947\">Meteoroloji Dairesi, 1–2 Aralık kuvvetli yağış uyarısı</a></li><li><a href=\"https://haberkibris.com/meteoroloji-uyardi-yagislar-yer-yer-etkili-olacak-0851-2026-12-02.html\">Haber Kıbrıs, 2 Aralık sabah tahmini</a></li></ul>"
}),
  editorial({
    "seo_title": "Kıbrıs Hafta Sonu Etkinlikleri | 5–6 Aralık 2026",
    "cover_alt": "Bir Kıbrıs çarşısını çağrıştıran taş meydan önünde, kahve ve seramik yıldızın yanında katlanmış rota haritası",
    "slug": "kibris-hafta-sonu-etkinlikleri-5-6-aralik-2026",
    "title": "Kıbrıs’ta hafta sonu nereye gidilir? 5–6 Aralık etkinlikleri",
    "excerpt": "Kıbrıs hafta sonu etkinlikleri 5–6 Aralık’ta Girne’de konsere, Lefkoşa’da Afrika müziğine ve Lakatamia ile Eleftheria’da Noel pazarlarına uzanıyor.",
    "category": "Yaşam",
    "published_at": "2026-12-02T09:01:57+02:00",
    "cover_image": "/editorial/2026-12-02/kibris-hafta-sonu-etkinlikleri-5-6-aralik-2026.webp",
    "original_source_url": "https://www.lakatamia.org.cy/?p=19239",
    "content": "<p><strong>5–6 Aralık 2026 programı sona erdi.</strong> <a href=\"/etkinlikler#hafta-sonu\">Bu hafta sonunun Kıbrıs etkinliklerine göz atın.</a></p>\n<p>5–6 Aralık’ta <strong>Kıbrıs hafta sonu etkinlikleri</strong> arasında üç ayrı Noel pazarı, Girne’de oturmalı bir konser ve Lefkoşa’da Afrika müziği gecesi öne çıkıyor. Lakatamia’da cumartesi akşamı Noel ağacı aydınlatılacak. Pazar günü ise Lefkoşa’nın Eleftheria Meydanı’na Alman Noel Pazarı kuruluyor. Kuzey’de iki müzik buluşması da cumartesi akşamı. Saatler Kıbrıs yerel saatiyle.</p>\n\n<h2>Kıbrıs hafta sonu etkinlikleri | Kuzey’de cumartesi iki sahne</h2>\n<p><strong>5 Aralık Cumartesi, Girne.</strong> Serkan Nişancı, Colony Hotel’deki Misty Bar’da sahneye çıkacak. Bilet duyurusuna göre kapılar 20.30’da açılıyor ve konser oturmalı düzende. Duyurudaki saat kapı açılışına ait. Sahneye çıkış saatini öğrenmek veya masa seçeneklerine bakmak için satış sayfasındaki güncel bilgileri kontrol edin.</p>\n<p><strong>5 Aralık Cumartesi, Lefkoşa.</strong> Canlı müzik ve dans isteyenlerin durağı Cloudnine Cyprus. The Amala Hangout’un sekizinci buluşması 21.00’de başlayacak. AdaTickets programında AfroFuji başlığı altında MOZPROCLASSICBAND ve Northern Affairs Experience yer alıyor. Gecenin sunucuları Queen Yaya ve Miss Esa. Biletin üzerindeki QR kod girişte okutuluyor.</p>\n<p>İki programın saatleri birbirine yakın. Yer seçerken sahne kadar akşamın nasıl geçmesini istediğinize de bakın. Girne’de masa düzeninde bir konser, Lefkoşa’da birden fazla performansın yer aldığı bir gece var. Bilet türleri ve mekâna giriş koşulları her etkinliğin kendi duyurusunda yer alıyor.</p>\n\n<h2>Cumartesi Lakatamia’da pazar ve ağaç ışıkları</h2>\n<p>Lakatamia Noel Köyü, amfitiyatronun dışındaki <strong>Agios Georgios Parkı’nda</strong> kurulacak. Cuma günü 15.00’te açılan pazar, cumartesi ve pazar 11.00–22.00 arasında gezilebilecek. Üç gün de giriş ücretsiz. Ağacın ve park süslemelerinin ışıkları cumartesi 19.00’da yakılacak.</p>\n<p>Cumartesi 16.00–18.00 arasında pastacılık atölyesi var. Belediye bandosu ve korosu 18.30’da sahneye çıkacak. Pazar akşamı da 19.30’da Mixtape Duo çalacak.</p>\n<p>Belediyenin stant listesi alışverişi planlamayı kolaylaştırıyor. Ahşap işler, tığ işi süsler, sabun ve soya mumları aynı alanda. Alçı figür boyama gibi çocuk etkinlikleri de listede. Belediye sayfasındaki park haritası, sanat programı ve stant numaralarını birlikte açarsanız ilginizi çeken tezgâhı kalabalıkta daha kolay bulabilirsiniz.</p>\n\n<h2>Eleftheria Meydanı’nda iki günde iki ayrı pazar</h2>\n<p><strong>5 Aralık Cumartesi, 17.00.</strong> Eleftheria Meydanı’ndaki ilk buluşmayı Center for Social Innovation düzenliyor. CSI Noel Köyü’nde yerel üreticilerin el işleri, yiyecek ve içecek tezgâhları, canlı eğlence ve çocukların da katılabileceği etkinlikler var. Lakatamia’daki ağaç ışıklandırmasıyla arasında iki saat var. İkisini birden görmek isteyenlerin ulaşım süresini hesaba katması iyi olur.</p>\n<p><strong>6 Aralık Pazar, 12.00–20.00.</strong> Kıbrıs Alman Kültür Derneği’nin pazarı, Lefkoşa’nın Eleftheria Meydanı’nda. Windcraft Band ve Eleonora Roussou Duo günün müzik programında. Çocuklara yönelik el işi çalışmaları ve İngilizce, Yunanca, Almanca masal okumaları da duyuruldu. Yiyecek tezgâhları için açıklanan seçenekler arasında gulaş, sosis, vegan burger ve Noel tatlıları var.</p>\n<p>Eleftheria’daki pazar tek günlük. Lakatamia programı ise pazar akşamına kadar sürüyor. Çocuklarla plan yaparken masal okumaları için Eleftheria’ya, stant haritasından yola çıkarak dolaşmak için Lakatamia’ya bakabilirsiniz. Dışarıda zaman geçirmek istemeyenler, pazar günü 19.00’a kadar açık <a href=\"/haber/baf-mythographia-fotograf-sergisi-2026\">Baf’taki ücretsiz MYTHOgraphia sergisini</a> de değerlendirebilir.</p>\n<p><em>Kapak, hafta sonu rotalarını anlatan temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2><ul><li><a href=\"https://www.lakatamia.org.cy/?p=19239\">Lakatamia Belediyesi’nin Noel köyü programı ve stant listesi</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/serkan-nisanci-x-misty-bar-5-aralik\">Gişe Kıbrıs, Serkan Nişancı’nın Girne konseri</a></li><li><a href=\"https://kibrisetkinlikleri.com/etkinlik/the-amala-hangout-80-afrofuji-experience\">Kıbrıs Etkinlikleri ve AdaTickets, The Amala Hangout programı</a></li><li><a href=\"https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=3\">Lefkoşa Belediyesi, Alman Noel Pazarı programı</a></li><li><a href=\"https://ink.com/articles/676319/hristoygenniatiko-horio-me-perissotera-apo-100-periptera-sti-lakatameia\">Avant Garde, 30 Kasım tarihli Lakatamia haberi</a></li><li><a href=\"https://cyprus-mail.com/2026/12/01/the-complete-guide-to-cyprus-christmas-markets\">Cyprus Mail, 1 Aralık tarihli Noel pazarları seçkisi</a></li><li><a href=\"https://csicy.com/more-event/social-christmas-village-by-csi-2026/\">Center for Social Innovation, cumartesi Noel köyü duyurusu</a></li><li><a href=\"https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=3\">Lefkoşa Belediyesi, CSI Noel Köyü takvim kaydı</a></li></ul>",
    "updated_at": "2026-12-10T14:58:38+02:00"
}),
  editorial({
    "seo_title": "Omonia–Pafos Maç Sonucu | 3 Aralık 2026",
    "cover_alt": "Yeşil ve mavi tribünlerin çevrelediği boş temsili futbol sahasında, orta çizgide bir top",
    "slug": "omonia-pafos-maci-3-aralik-2026",
    "title": "Omonia ile Pafos, GSP’de 0–0 berabere kaldı",
    "excerpt": "Omonia ile Pafos FC, Kıbrıs Birinci Ligi’nin 12. haftasında GSP Stadı’nda 0–0 berabere kaldı. İkinci yarıda Majecki’nin kurtarışları öne çıktı.",
    "category": "Spor",
    "published_at": "2026-12-02T09:01:57+02:00",
    "cover_image": "/editorial/2026-12-02/omonia-pafos-maci-3-aralik-2026.webp",
    "original_source_url": "https://www.cfa.com.cy/Gr/game_details/68153713/68153885",
    "content": "<p>Lefkoşa’daki GSP Stadı’nda oynanan <strong>Omonia–Pafos maçı</strong> 3 Aralık 2026’da <strong>0–0</strong> bitti. Kıbrıs Birinci Ligi’nin 12. hafta karşılaşmasından iki takım da birer puan aldı.</p>\n<h2>GSP’de gole en çok kim yaklaştı?</h2>\n<p>Pafos FC’nin maç raporuna göre ilk ciddi fırsatı konuk ekip buldu. Omonia daha sonra oyunu Pafos kalesinin önüne taşıdı. İlk yarıda gol çıkmayınca devreye 0–0 girildi. Pafos, devre arasında orta sahada bir değişikliğe gitti ve Mihai Dragomir’in yerine Miguel Brito’yu aldı.</p>\n<p>İkinci yarının başında Omonia’dan Loïs Diony’nin şutu üst direğe çarptı. Pafos kalecisi Radosław Majecki, hemen ardından Ľubomír Šatka’nın vuruşunu çıkardı. Goal Cyprus’un maç akışına göre Majecki 76. dakikada Florin Tănase’nin şutunda da golü önledi. Omonia’nın son fırsatlarından birinde Andronikos Kakoullis 88. dakikada topu üstten dışarı gönderdi.</p>\n<p>Omonia, 58. dakikada Jaden Sean Montnor’un yerine Babajide David Akintola’yı aldı. Florin Tănase 72. dakikada oyuna girdi. Federasyonun değişiklik kaydına göre Omonia son bölümde Diony ve Šatka’nın yerine Kakoullis ile Loïc Nego’yu sahaya sürdü.</p>\n<h2>Beraberlik puan tablosuna nasıl yansıdı?</h2>\n<p>Omonia, maçla ilgili yayımladığı raporda bilet sayısını 8.488 olarak açıkladı. Beraberlikle Lefkoşa ekibi 23, Pafos ise 20 puana ulaştı. Bu sayılar 3 Aralık maçının hemen sonrasına ait. Omonia’nın Avrupa Ligi programını da takip ediyorsanız, <a href=\"/haber/omonia-besiktas-maci-lefkosa-28-ocak-2027\">Omonia–Beşiktaş maç rehberinde</a> GSP’deki karşılaşmanın saati ve iki kulübün geçmişi yer alıyor.</p>\n<p><em>Kapak görseli karşılaşma için hazırlanmış temsili bir futbol illüstrasyonudur.</em></p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.cfa.com.cy/Gr/game_details/68153713/68153885\">Kıbrıs Futbol Federasyonu maç kaydı</a></li>\n<li><a href=\"https://www.omonoiafc.com.cy/match-report-%CE%BB%CE%B5%CF%85%CE%BA%CE%AE-%CE%B9%CF%83%CE%BF%CF%80%CE%B1%CE%BB%CE%AF%CE%B1-%CE%B1%CF%80%CE%AD%CE%BD%CE%B1%CE%BD%CF%84%CE%B9-%CF%83%CF%84%CE%B7%CE%BD-%CF%80%CE%AC%CF%86%CE%BF%CF%82/\">Omonia’nın 3 Aralık maç raporu</a></li>\n<li><a href=\"https://pafosfc.com.cy/omonia-nicosia-vs-pafos-fc-f-t-0-0-03-12-2026/\">Pafos FC’nin 4 Aralık maç raporu</a></li>\n<li><a href=\"https://goal.philenews.com/podosfero/kypros/a-katigoria/omonoia-pafos-fc-0-0-prasini-yperochi-choris-antikrisma-me-anikito-mageski/\">Goal Cyprus’un 3 Aralık maç akışı</a></li>\n</ul>",
    "updated_at": "2026-12-10T17:41:27+02:00"
}),
  editorial({
    "seo_title": "Küçük Prens Buz Üstünde | Lefkoşa ve Limasol",
    "cover_alt": "Mavi buz sahnesinde turuncu spot ışığı altında bir patenci ve arkasında halkalı bir gezegen",
    "slug": "kucuk-prens-buzda-lefkosa-limasol-2026",
    "title": "Küçük Prens buz üstünde Lefkoşa ve Limasol’a geliyor",
    "excerpt": "Küçük Prens buz üstünde 5 Aralık’ta Lefkoşa’da, 6 Aralık’ta Limasol’da. Gösteri saatleri, bilet fiyatı, çocuk indirimi ve salon adresleri.",
    "category": "Kültür",
    "published_at": "2026-12-02T09:01:57+02:00",
    "cover_image": "/editorial/2026-12-02/kucuk-prens-buzda-lefkosa-limasol-2026.webp",
    "original_source_url": "https://www.atriamusic.com/little-prince",
    "content": "<p><strong>Küçük Prens buz üstünde</strong> 5 Aralık 2026 Cumartesi saat 19.00’da Lefkoşa Belediye Tiyatrosu’na, 6 Aralık Pazar saat 18.30’da ise Limasol’daki Pattihio Tiyatrosu’na geliyor. Antoine de Saint-Exupéry’nin kitabından uyarlanan gösteri, artistik patinaj ile müzikli tiyatroyu buluşturuyor. Biletler 49 avrodan başlıyor. SoldOut Tickets, gösteriyi 3 yaş ve üzeri için listeliyor ve 12 yaşından küçük çocuklara yüzde 30 indirim duyuruyor.</p>\n<h2>Küçük Prens buz üstünde ne anlatıyor?</h2>\n<p>Kitaptaki gezegen yolculuğu bu kez patencilerin hareketleri ve sahnenin üzerinde beliren gökcisimleriyle anlatılacak. Yapımcı Atria Music’in programında havada akrobasi, video projeksiyonları ve LED ışıklı kostümler de var. Küçük Prens’in gezegen gezegen dolaşırken dostluk ve sevgi üzerine sorduğu sorular, gösteri için bestelenen müzikle birlikte sahneye taşınıyor.</p>\n<p>Atria Music, Kıbrıs’taki programı yapımın dünya prömiyeri olarak duyurdu. Gösterinin zemininde soğutma gerektirmeyen sentetik buz kullanılacak. Bu zemin, iki tiyatronun sahnesinde paten koreografisini ve sirk gösterilerini aynı akşam içinde izlemeyi mümkün kılıyor. Cyprus Mail de iki seansı 1 Aralık tarihli kış gösterileri seçkisine aldı.</p>\n<h2>Lefkoşa ve Limasol seansları için bilet bilgileri</h2>\n<p>Cumartesi gösterisi için adres Güney Lefkoşa’da Mouseiou Caddesi 4. <a href=\"https://tickets.atriamusic.com/en/tickets/390\">5 Aralık Lefkoşa bilet sayfası</a> saat 19.00 seansına açılıyor. Pazar gösterisi Pattihio Tiyatrosu’nda, Limasol’da Agias Zonis 4 adresinde. <a href=\"https://tickets.atriamusic.com/index.php/en/tickets/391\">6 Aralık Limasol bilet sayfasında</a> başlama saati 18.30. İki başlangıç saati de Kıbrıs yerel saatiyle veriliyor. Türkiye’den programı takip edenler için karşılıkları cumartesi 20.00, pazar 19.30.</p>\n<p>Gösteri 15 dakikalık ara dahil 1 saat 50 dakika sürüyor. Dönüş yolunu planlarken Lefkoşa için yaklaşık 20.50’yi, Limasol için 20.20’yi esas alabilirsiniz. İndirim 12 yaşından küçük çocuklar için geçerli. Koltuk seçimi, güncel ücret ve bilet durumu seansa göre değişebileceğinden, satın almadan önce seçtiğiniz salonun sayfasını kontrol edin. İncelediğimiz etkinlik sayfalarında gösteri dili veya üst yazı bilgisi belirtilmiyor.</p>\n<h2>Salona ulaşım ve erişim</h2>\n<p><a href=\"https://visitcyprus.com/wp-content/uploads/2023/10/NIC_016_Municipal_Theatre.pdf\">Visit Cyprus’ın Lefkoşa salonu erişim rehberi</a>, zemin katta ve balkonda tekerlekli sandalye yerleri gösteriyor. Bu seansın koltuk düzenini teyit etmek için salonun 22 797 979 numaralı telefonundan bilgi alınabilir. Limasol’daki Pattihio Tiyatrosu ise rampa, erişilebilir tuvalet ve engelli park yerlerini listeliyor. Koltuk düzeni için Pattihio gişesi 25 377 277 numarasından aranabilir. Her iki salonun haritası da organizatörün bilet sayfalarındaki adres bağlantısında yer alıyor.</p>\n<p>Hafta sonuna başka bir durak ekleyecekseniz <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takviminden</a> şehir ve tarihe göre programlara bakabilirsiniz. Kitabın animasyon uyarlamasının da yer aldığı <a href=\"/haber/ayia-napa-marina-kis-sinemasi\">Ayia Napa Marina kış sineması programı</a> ayrı bir hafta sonu seçeneği sunuyor.</p>\n<p><em>Kapak, buz gösterisi için yapay zekâyla hazırlanmış temsili bir sahne illüstrasyonudur.</em></p><h2>Kaynaklar</h2>\n<p><a href=\"https://www.atriamusic.com/little-prince\">Atria Music’in resmî gösteri duyurusu</a>, <a href=\"https://soldout.com.cy/el/event/little-prince-on-ice-2026\">SoldOut Tickets seans ve fiyat bilgileri</a> ve <a href=\"https://cyprus-mail.com/2026/12/01/christmas-ballets-coming-up-in-cyprus\">Cyprus Mail’in 1 Aralık seçkisi</a> programı doğruluyor. Salon bilgileri <a href=\"https://www.strovolos.org.cy/venue/dimotiko-theatro-lefkosias/\">Güney Lefkoşa salon kaydından</a> ve <a href=\"https://www.pattihio.com.cy/contact-us/\">Pattihio Tiyatrosu’nun ulaşım ve erişim sayfasından</a> alındı.</p>\n<p>Kapak görseli yapay zekâ ile üretilmiş temsili bir sahne illüstrasyonudur.</p>"
}),
  editorial({
    "seo_title": "Hitit Kıbrıs Kupası 2. Tur Maç Programı | 2 Aralık",
    "cover_alt": "Yağmurdan sonra ışıkların aydınlattığı boş bir Kıbrıs futbol sahasında çimlerin üzerindeki futbol topu",
    "slug": "hitit-kibris-kupasi-2-aralik-mac-programi",
    "title": "Hitit Kıbrıs Kupası 2. Turunda 2 Aralık Maç Programı",
    "excerpt": "Hitit Kıbrıs Kupası 2. turunda 2 Aralık’ta dört maç var. Kıbrıs ve Türkiye saatleri, statlar, ilk günün sonuçları ve ertelenen karşılaşmalar.",
    "category": "Spor",
    "published_at": "2026-12-01T18:58:40+02:00",
    "cover_image": "/editorial/2026-12-01/hitit-kibris-kupasi-2-aralik-mac-programi.webp",
    "original_source_url": "https://ktff.org/haber/hitit-kibris-kupasi-2-tur-programi",
    "content": "<p><strong>Hitit Kıbrıs Kupası 2. turunda</strong> 2 Aralık 2026 Çarşamba günü dört maç programda. Girne, Gaziköy ve Güzelyurt’taki karşılaşmalar Kıbrıs saatiyle 13.00’te, Türkiye saatiyle 14.00’te başlayacak. Günün son buluşması Lefkoşa Atatürk Stadı’nda. Gençlik Gücü ile Dumlupınar bu maçta Kıbrıs saatiyle 18.00’de, Türkiye saatiyle 19.00’da karşılaşacak. Kıbrıs Türk Futbol Federasyonu (KTFF), tur programını 1 Aralık’ta yayımladı.</p>\n<h2>Hitit Kıbrıs Kupası 2. tur maç programı</h2>\n<p>Öğle kuşağındaki üç maç aynı saatte ve üç ayrı sahada. Tribünden takip edecekler için stat adı, takım adı kadar önemli. Özellikle Türk Ocağı Limasol’un bu turdaki ev sahibi maçı Girne’de. Baf Ülkü Yurdu’nun Karşıyaka’yı ağırlayacağı stat ise Güzelyurt’ta. Akşam maçının yeri Lefkoşa Atatürk Stadı.</p>\n<ul>\n<li><strong>13.00 Kıbrıs / 14.00 Türkiye.</strong> Türk Ocağı Limasol SK – Mesarya SK, Girne 20 Temmuz Mete Adanır Stadı. Hakem Hakan Ünal.</li>\n<li><strong>13.00 Kıbrıs / 14.00 Türkiye.</strong> Aslanköy GSD – Değirmenlik SK, Gaziköy Şenol Stadı. Hakem Ferhat Tuna.</li>\n<li><strong>13.00 Kıbrıs / 14.00 Türkiye.</strong> Baf Ülkü Yurdu – Karşıyaka SK, Güzelyurt Üner Berkalp Stadı. Hakem Evren Karademir.</li>\n<li><strong>18.00 Kıbrıs / 19.00 Türkiye.</strong> China Bazaar Gençlik Gücü TSK – Dumlupınar TSK, Lefkoşa Atatürk Stadı. Hakem Utku Hamamcıoğlu.</li>\n</ul>\n<p>Federasyonun maç sayfalarındaki saatler Kıbrıs yerel saatiyle listeleniyor. Aralık ayında Türkiye bir saat ileride. Maç saatlerini Türkiye’den telefon takvimine ekleyenler bu farkı dikkate alabilir. Dört müsabakanın tarih ve başlangıç saatleri federasyonun güncel fikstüründe, saha ve hakem ayrıntıları ise 1 Aralık tarihli programda yer alıyor.</p>\n<h2>İlk gün iki sonuç, iki erteleme</h2>\n<p>Turun 1 Aralık Salı günü oynanan maçlarından biri İskele Cumhuriyet Stadı’ndaydı. KTFF maç kaydına göre ev sahibi Larnaka Gençler Birliği, Barın Bozak’ın 13. dakikadaki golüyle öne geçti. Esentepe, Boubacar Diedhiou Diallo’nun ilk yarının sonundaki golüyle eşitliği buldu. İkinci yarıda Kaya Miroğlu Bahadır ve Frederic Koloto Vivien’in golleriyle skoru <strong>3–1</strong> yaptı.</p>\n<p>Küçük Kaymaklı ile Çetinkaya arasındaki karşılaşma Şehit Hüseyin Ruso Stadı’nda oynandı. Çetinkaya, Christopher Josue Fourmy ile öne geçti. Billy Auta Michael 49. dakikada skoru eşitledi. Maç kaydına göre Küçük Kaymaklı, Arda Kortay’ın 90. dakikadaki penaltısıyla <strong>2–1</strong> kazandı. Böylece ilk günün tamamlanan iki maçından Esentepe ve Küçük Kaymaklı galip ayrıldı.</p>\n<p>Alsancak Yeşilova – Mağusa Türk Gücü ve Doğan Türk Birliği – Cihangir maçlarını ise KTFF, hava ve saha koşulları nedeniyle erteledi. İlki Alsancak Mustafa Hidayet Çağlar Stadı’nda, ikincisi Girne 20 Temmuz Mete Adanır Stadı’nda oynanacaktı. Federasyon, ertelenen maçların yeni tarihlerini daha sonra duyuracağını bildirdi. Girne’deki Doğan Türk Birliği – Cihangir ertelemesi 1 Aralık fikstürüne ait. 2 Aralık tarihli Türk Ocağı – Mesarya maçı, 1 Aralık akşamı kontrol edilen programda aynı statta yerini koruyordu.</p>\n<h2>Maça gitmeden önce fikstürü kontrol edin</h2>\n<p>Salı günkü ertelemelerin ardından yola çıkmadan önce KTFF’nin fikstür sayfasına yeniden bakmakta fayda var. Federasyon her maç için tarih, saat, durum ve maç numarasını aynı sayfada gösteriyor. Diğer ada buluşmalarını Ugavole’un <a href=\"/etkinlikler\">Kıbrıs etkinlik takviminde</a>, Lefkoşa’nın ocak ayındaki Avrupa karşılaşmasını ise <a href=\"/haber/omonia-besiktas-maci-lefkosa-28-ocak-2027\">Omonia–Beşiktaş maç rehberinde</a> bulabilirsiniz.</p>\n<p><em>Kapak görseli Kıbrıs’taki yerel futbol sahalarından esinlenen temsili bir illüstrasyondur.</em></p>\n<h2>Kaynaklar</h2><ul><li><a href=\"https://ktff.org/haber/hitit-kibris-kupasi-2-tur-programi\">KTFF, 1 Aralık tarihli stat ve hakem programı</a></li><li><a href=\"https://ktff.org/kupalar/kibris-kupasi-10/fikstur\">KTFF, güncel kupa fikstürü ve maç durumları</a></li><li><a href=\"https://ktff.org/haber/hitit-kibris-kupasinda-iki-musabaka-ertelendi\">KTFF, 1 Aralık erteleme duyurusu</a></li><li><a href=\"https://ktff.org/maclar/25999\">KTFF, Gençler Birliği – Esentepe maç kaydı</a></li><li><a href=\"https://ktff.org/maclar/26000\">KTFF, Küçük Kaymaklı – Çetinkaya maç kaydı</a></li><li><a href=\"https://radyofutbol.net/hitit-kibris-kupasi-2-tur-maclari-oynaniyor/\">Radyo Futbol, 2 Aralık maç programı</a></li><li><a href=\"https://kayitkibris.com/haber/hitit-kibris-kupasi-nda-iki-mac-hava-kosullari-nedeniyle-ertelendi\">Kayıt Kıbrıs, 1 Aralık ertelemeleri</a></li></ul>"
}),
  editorial({
    "seo_title": "Baf MYTHOgraphia Fotoğraf Sergisi 2026 | Ziyaret Saatleri",
    "cover_alt": "Temsili bir galeride Baf kıyısının kayaları, ağaç dokusu ve deniz ışığını çağrıştıran üç fotoğraf",
    "slug": "baf-mythographia-fotograf-sergisi-2026",
    "title": "Baf’ta MYTHOgraphia fotoğraf sergisi 6 Aralık’a kadar açık",
    "excerpt": "Baf’ta MYTHOgraphia fotoğraf sergisi 6 Aralık’a dek Palia Ilektriki’de ücretsiz. Ziyaret saatleri, adres ve serginin efsanesi.",
    "category": "Kültür",
    "published_at": "2026-12-01T18:58:40+02:00",
    "cover_image": "/editorial/2026-12-01/baf-mythographia-fotograf-sergisi-2026.webp",
    "original_source_url": "https://cpspafos.com/2026/11/11/%CE%BC%CF%85%CE%B8%CE%BF%CE%B3%CF%81%CE%B1%CF%86%CE%AF%CE%B1-mythographia/",
    "content": "<p>Baf’ta <strong>MYTHOgraphia fotoğraf sergisi</strong>, 6 Aralık Pazar akşamına kadar Kennedy Meydanı yakınındaki Palia Ilektriki Kültür Merkezi’nde ücretsiz gezilebiliyor. Eski elektrik santralinde açılan sergi, Baf’la ilişkilendirilen Kinyras ve Myrrha efsanesinden yola çıkan fotoğrafları bir araya getiriyor. Hafta içi ziyaret saatleri 16.00–19.00, hafta sonu ise 11.00–19.00.</p>\n<h2>MYTHOgraphia fotoğraf sergisi nasıl ortaya çıktı?</h2>\n<p>Kıbrıs Fotoğraf Derneği’nin Baf şubesi ve Petrideion Vakfı, projeyi bir açık çağrıyla başlattı. Çağrıya onlarca fotoğrafçı yanıt verdi. Her katılımcı aynı efsaneye kendi görsel yorumunu önerdi. Fotoğrafçı Pavlos Vryonides, değerlendirme sonunda sergiye ve kataloğa girecek işleri seçti. Proje Baf Belediyesi’nin himayesinde yürütülüyor.</p>\n<p>Efsanenin Baf’la ve Afrodit etrafında anlatılan hikâyelerle bağı, çalışmanın hareket noktası. Düzenleyicilerin tarifine göre fotoğrafçılar atmosfer, biçim ve duygu üzerinden çalıştı. Bu yaklaşım, efsanenin olay sırasını bilmeden de salonda dolaşmayı mümkün kılıyor. Merak edenler ilk turda fotoğrafların ışığına ve yüzeylerine bakabilir. İkinci turda, aynı konu için hangi fotoğrafçının nesneyi öne çıkardığını ve hangisinin bir iz ya da gölgeyle yetindiğini karşılaştırmak sergiyi gezmenin bir yolu.</p>\n<p>Nisanda yayımlanan açık çağrı, katılımcılardan iki tür iş istedi. Fotoğrafçılar aynı fikri altı ila on karelik bir diziyle ya da tek başına okunabilen fotoğraflarla ele alabildi. Seçilen işlerin de bu iki biçimde sergilenmesi planlandı. Bir dizide bakış, karelerin sırasını ve aralarındaki geçişleri izliyor. Tek bir fotoğrafta ise bütün dikkat kadrajın içindeki ayrıntılara toplanıyor.</p>\n<p>Proje bir sergi, bir sanat kataloğu ve kısa filmden oluşuyor. Üçü de 27 Kasım’daki açılış programında yer aldı. Fotoğraf Derneği, kataloğun sergi alanında bulunacağını belirtiyor. Fotoğraflar arasındaki ilişkiye salondan sonra dönmek isteyenler, aynı çalışmaları kitap düzeni içinde de inceleyebiliyor. Bir görüntünün yanındaki iş değiştiğinde hikâyenin nasıl okunduğuna bakmak, iki format arasındaki farkı yakalamak için iyi bir başlangıç.</p>\n<h2>Kennedy Meydanı’ndan eski elektrik santraline</h2>\n<p>Palia Ilektriki, Baf Belediyesi’nin kültür merkezi olarak yeniden işlevlendirdiği eski elektrik üretim tesisi. Belediye, tesisin geçmişinden kalan bazı makinelerin binada görülebildiğini belirtiyor. Burada zaman içinde sanat ve kitap sergileri, küçük konserler ve edebiyat buluşmaları da düzenlendi. Dolayısıyla kısa bir sergi ziyareti, eski santralin bugünkü kullanımını görmek için de fırsat.</p>\n<p>Merkezin açık adresi Vladimirou Herakleous Sokağı 8, Baf. Belediye, Kennedy Meydanı’ndan kısa bir yürüyüşle ulaşılabildiğini söylüyor. Meydana başka bir etkinlik için yolunuz düşüyorsa iki durağı aynı yürüyüşte birleştirebilirsiniz. Bölgeyi aralık takvimi üzerinden tanımak isteyenler, Ugavole’un <a href=\"/haber/baf-noel-gecidi-kennedy-meydani-2026\">Kennedy Meydanı’ndaki Baf Noel geçidi rehberine</a> de bakabilir.</p>\n<h2>Son ziyaret günleri ve saatler</h2>\n<p>2, 3 ve 4 Aralık’ta salona 16.00’dan sonra gidilebilir. Cumartesi 5 Aralık ve serginin son günü olan pazar 6 Aralık’ta kapılar 11.00’de açılacak. Her iki gün de kapanış 19.00. Kısa bir ziyaret için hafta içindeki akşamüstü aralığı yeterli olabilir. Fotoğrafları sindirerek dolaşmak ve kataloğu karıştırmak isteyenler için hafta sonu daha geniş bir zaman aralığı sunuyor.</p>\n<p>Giriş ücretsiz. Grup ziyareti, kataloğa erişim veya mekânda ihtiyaç duyduğunuz bir düzenleme hakkında önceden bilgi almak için derneğin duyurusundaki iletişim numarası +357 99 428868. Baf dışından program yapanlar, adanın iki yakasındaki sergi ve konserleri <a href=\"/etkinlikler\">Ugavole Kıbrıs Etkinlik Takvimi</a> üzerinden de karşılaştırabilir.</p>\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://cpspafos.com/2026/11/11/%CE%BC%CF%85%CE%B8%CE%BF%CE%B3%CF%81%CE%B1%CF%86%CE%AF%CE%B1-mythographia/\">Kıbrıs Fotoğraf Derneği Baf şubesi, sergi duyurusu</a></li>\n<li><a href=\"https://pafos.org.cy/en/erga-ipodomis/palia-ilektriki/\">Baf Belediyesi, Palia Ilektriki Kültür Merkezi</a></li>\n<li><a href=\"https://cpspafos.com/2026/04/20/open-call-mythographia/\">Kıbrıs Fotoğraf Derneği Baf şubesi, nisan ayındaki açık çağrı</a></li>\n<li><a href=\"https://cyprus.bz/el/event/3d59/mythographia-photography-exhibition-2026?date=2026-11-30\">Cyprus.BZ, 1 Aralık’ta güncellenen etkinlik kaydı</a></li>\n</ul>\n<p><em>Kapak görseli serginin konusunu anlatan temsilî bir illüstrasyondur.</em></p>\n"
}),
  editorial({
    "seo_title": "CyHerbia Noel Festivali 2026: Saatler ve Biletler",
    "cover_alt": "Işıklarla süslenmiş yeşil çit labirentinin önünde çelenkli ahşap bahçe kapısı",
    "slug": "avgorou-cyherbia-noel-festivali-2026",
    "title": "CyHerbia Noel Festivali 12–13 Aralık’ta Avgorou’da",
    "excerpt": "CyHerbia Noel Festivali, 12–13 Aralık’ta Avgorou’da. Botanik parkın labirent oyunu, gösteri saatleri, bilet ve atölye ücretleri.",
    "category": "Eğlence",
    "published_at": "2026-12-01T18:58:40+02:00",
    "updated_at": "2026-12-07T20:03:08+02:00",
    "cover_image": "/editorial/2026-12-01/avgorou-cyherbia-noel-festivali-2026.webp",
    "original_source_url": "https://www.cyherbia.com/events/christmas-festival/",
    "content": "<p>Avgorou’daki CyHerbia Noel Festivali, 12 ve 13 Aralık 2026’da botanik parkın çit labirentini bir aile oyununa dönüştürüyor. Park her iki gün de 09.00–17.00 arasında festival ziyaretçilerini ağırlayacak. Kıbrıs’ın güneydoğusunda, Avgorou’nun 101 Levanta Sokağı’ndaki etkinlikte açık hava oyunları, İngilizce ve Yunanca tiyatro seansları, el işi atölyeleri ve bir pazar var. Giriş yetişkinler için 12 avro, 5–12 yaş için 8 avro. Beş yaşın altındaki çocuklar ücretsiz girebiliyor.</p>\n<h2>CyHerbia Noel Festivali labirentte nasıl başlıyor?</h2>\n<p>Programın merkezinde, ziyaretçilerin çitlerin arasına saklanan beş Noel ruhunu aradığı bir görev var. Oyun, Charles Dickens’ın Noel hikâyesindeki Scrooge karakteri üzerine kurulmuş. Çocuklarla gidenler için labirentteki arayışı, aynı karakterin yer aldığı kısa sahne gösterisiyle birleştirmek mümkün. Böylece gün, bir gösteriden diğerine yetişme telaşı yerine, açık havada birlikte yapılacak bir etkinlikle başlayabilir.</p>\n<p>Organizatör, ormanlık alanda halka atma ve okçuluk gibi oyunlar da programladı. Hediyeleri taşıma yarışı ise 10.00 ve 12.00’de. Daha sakin bir durak arayanlar için Noel Baba’ya mektup yazılabilecek bir posta köşesi ile kokuları ayırt etmeye dayanan bir etkinlik var. Açık hava oyunlarına zaman ayıracaksanız hava durumunu kontrol edip zemine uygun ayakkabı seçmek iyi olur.</p>\n<h2>İngilizce ve Yunanca gösteriler ayrı saatlerde</h2>\n<p>Scrooge ve üç hayaleti konu alan oyun 14.00’te İngilizce, 15.00’te Yunanca sahnelenecek. Masal dinletilerinde İngilizce seanslar 10.30, 12.30 ve 15.30’da, Yunanca seanslar 11.00, 13.00 ve 16.00’da. Noel Baba ile buluşma saatleri 11.30, 13.00 ve 15.30. Başlamadan önce en çok istediğiniz seansı seçmek, kalabalık bir programda günü planlamayı kolaylaştırır.</p>\n<p>Örneğin İngilizce tiyatroyu izleyecek bir aile sabah labirente girip araya pazar ve yemek molası koyabilir. Yunanca masal dinletisine odaklanan bir ziyaret içinse 11.00 ve 16.00 seansları erken ya da geç gelme esnekliği sağlıyor. Etkinlik saatleri Kıbrıs yerel saatiyle verilmiş. Ziyaret planını yaparken organizatörün güncel akışını yeniden kontrol edin.</p>\n<h2>Giriş bileti ve atölyeleri ayrı planlayın</h2>\n<p>Festival bileti eğlence programını ve oyunları kapsıyor. Yiyecek, içecek, yüz boyama ve çoğu atölye ayrı ücretli. Sabun, süs ve mum gibi kısa el işi çalışmalarında ücret yapılan ürüne göre değişiyor. Daha uzun bir etkinlik arayan yetişkinler ve gençler için çelenk atölyesi de var. İki saat süren bu çalışma her iki gün 10.00 ve 14.00’te başlıyor. Kişi başı 65 avroluk ücret festival girişini ve malzemeyi içeriyor. Atölyenin yeri sınırlı ve önceden çevrim içi rezervasyon gerekiyor.</p>\n<p>Pazar bölümünde yerel üreticilerin el işi hediyeleri sergilenecek. Parkın Botanicus Bistro’sunda sıcak içeceklerin yanı sıra çay ve kurabiye tadımı, botanik dükkânında ise bal tadımı duyuruldu. Yüz boyamanın ücreti 6 avro. İki yetişkin ve 5–12 yaş aralığında bir çocuk için yalnız giriş toplamı 32 avro ediyor. Etkinlik seçerken yemek ve atölyeleri bu tutarın üzerine eklemek gerekiyor.</p><p>Bilet sayfasına parkın festival duyurusundan ulaşılabiliyor. Etkinliğe gitmeden önce size uygun gösteri dilini, varsa atölye rezervasyonunu ve çocuk biletlerindeki yaş aralığını kontrol edin. Aynı hafta sonu başka bir rota düşünenler <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takvimine</a>, köy pazarı arayanlar da <a href=\"/haber/kibris-noel-koyleri-2026-takvimi\">Kıbrıs Noel köyleri rehberine</a> bakabilir.</p>\n<h2>Kaynaklar</h2><ul><li><a href=\"https://www.cyherbia.com/events/christmas-festival/\">CyHerbia Botanical Park festival programı, saatler ve bilet bilgileri</a></li><li><a href=\"https://cyprus-mail.com/2026/12/01/the-complete-guide-to-cyprus-christmas-markets\">Cyprus Mail, 1 Aralık 2026 etkinlik derlemesi</a></li></ul>\n<p><em>Kapak görseli, festivalin labirent temasını anlatan temsili bir illüstrasyondur.</em></p>\n"
}),
  editorial({
    "slug": "omonia-besiktas-maci-lefkosa-28-ocak-2027",
    "category": "Spor",
    "title": "Omonia–Beşiktaş maçı 28 Ocak’ta Lefkoşa’da",
    "seo_title": "Omonia–Beşiktaş Maçı | 28 Ocak 2027, Lefkoşa Saati",
    "excerpt": "Omonia–Beşiktaş maçı 28 Ocak 2027 Perşembe günü Lefkoşa GSP Stadı’nda. Kıbrıs’ta 22.00, Türkiye’de 23.00. Takımların Avrupa Ligi yolculuğu.",
    "cover_alt": "Sahayı aydınlatan projektörler önünde futbol topu ile yeşil ve siyah beyaz atkılar",
    "original_source_url": "https://www.uefa.com/uefaeuropaleague/match/2050196--omonia-vs-besiktas/matchinfo/",
    "published_at": "2026-11-30T08:39:38.401Z",
    "cover_image": "/editorial/2026-11-30/omonia-besiktas-maci-lefkosa-28-ocak-2027.webp",
    "content": "<p><strong>Omonia–Beşiktaş maçı</strong>, 28 Ocak 2027 Perşembe günü Lefkoşa’daki GSP Stadyumu’nda oynanacak. UEFA Avrupa Ligi lig aşamasının son hafta karşılaşması Kıbrıs saatiyle <strong>22.00’de</strong>, Türkiye saatiyle <strong>23.00’te</strong> başlayacak. Lefkoşa’daki maç, İstanbul’un siyah-beyazlılarıyla Kıbrıs futbolunda sol geleneği ve iki toplum arasındaki bağlarıyla iz bırakmış bir kulübü buluşturuyor.</p>\n<h2>Omonia–Beşiktaş biletleri nereden alınır?</h2>\n<p><strong>11 Aralık 2026 tarihli bilet kontrolü ·</strong> Omonia’nın bu maçı da kapsayan dört maçlık Avrupa Ligi iç saha paketinin satışı 15 Eylül’de sona erdi. Kulübün eylülde yayımladığı maç başı tarifede standart ev sahibi tribünü fiyatları bölüme göre <strong>35–67 avro</strong> arasındaydı. Bu tutarlar eylül tarifesine ait. 28 Ocak için tek maçlık bilet fiyatını bu tarifeden çıkarmak mümkün değil.</p>\n<p><strong>Ev sahibi tribünü:</strong> Omonia’nın <a href=\"https://www.omonoiafc.com.cy/category/ticket-news/\">resmî bilet duyurularını</a> ve <a href=\"https://omonoia.stadium-360.net/omonoia\">çevrim içi bilet sistemini</a> takip edin. Bilet sistemi OMONOIA ONE hesabıyla giriş istiyor.</p>\n<p><strong>Beşiktaş deplasman tribünü:</strong> Satış tarihi, fiyat ve kontenjan için <a href=\"https://www.bjk.com.tr/\">Beşiktaş’ın resmî duyurularını</a> takip edin. Omonia’nın iç saha paketi deplasman tribününü kapsamıyor.</p>\n\n<h2>İki takım Lefkoşa’ya hangi yoldan geliyor?</h2>\n<p>Omonia ve Beşiktaş’ın ortak rakibi Celtic, iki takımı da 3–2 yendi. Beşiktaş 5 Kasım’da deplasmanda, Omonia ise <a href=\"/haber/omonia-celtic-maci-10-aralik-2026\">10 Aralık’ta kendi sahasında</a> aynı skorla puan kaybetti. Lefkoşa’daki son hafta maçından önce iki ekip de 21 Ocak’ta sahaya çıkacak. Omonia Rennes’e konuk olacak, Beşiktaş İstanbul’da Union Saint-Gilloise’ı ağırlayacak.</p>\n<p>UEFA’nın ilk altı maç sonuçlarına göre Beşiktaş üç galibiyet ve bir beraberlikle <strong>10 puan</strong> topladı. Siyah-beyazlılar 26 Kasım’da Hapoel Beer-Sheva’yı 2–1 yendikten sonra 10 Aralık’ta Leverkusen’e 4–0 kaybetti.</p>\n<p>Omonia’nın <strong>6 puanı</strong> ilk iki haftadan geldi. Lefkoşa’da Celta’yı, deplasmanda Celje’yi mağlup etti. Sonraki dört maçta Benfica, N.E.C., Juventus ve Celtic’e yenildi. Omonia önceki sezonun Kıbrıs şampiyonu olarak Avrupa’ya çıktı.</p>\n<p>İlk sekiz takım doğrudan son 16 turuna, 9–24. sıralar arasındaki takımlar play-off’a gidiyor. 21 Ocak sonuçlarıyla tablo değişebileceği için Lefkoşa maçı öncesinde <a href=\"https://www.uefa.com/uefaeuropaleague/standings/\">UEFA’nın güncel sıralamasını</a> kontrol edebilirsin.</p>\n<h2>Omonia’nın sol kimliği 1948’e uzanıyor</h2>\n<p>Omonia, 1948’de APOEL’de yaşanan siyasi ayrışmanın ardından Lefkoşa’da kuruldu. Yunanistan’daki iç savaş sırasında APOEL yönetiminin Atina’ya gönderdiği siyasi içerikli telgrafa karşı çıkan bazı sporcular kulüpten ayrıldı. Onların da yer aldığı bir grup, haziranda yeni kulübü oluşturdu. Omonia, o dönemde Kıbrıs’ta kurulan sol eğilimli spor kulüplerinden biriydi. Zamanla işçi hareketi ve Kıbrıs’ın sol siyasi geleneğiyle anılır oldu. Kulübün resmî kupalar listesinde 2025–26 sezonu dahil 22 Kıbrıs Ligi şampiyonluğu bulunuyor.</p>\n\n<h2>Kıbrıslı Türklerle tribünden sahaya kurulan bağ</h2>\n<p>Geçişlerin yeniden açıldığı 2003’te Cyprus Mail, derbiye bilet almak için Lefkoşa’nın güneyine geçen Kıbrıslı Türk Omonia taraftarlarıyla konuştu. Bir yıl sonra Omonia’nın eski futbolcuları, 1950’ler ve 1960’larda forma giymiş Kıbrıslı Türk oyunculardan oluşan bir takımla yardım maçı oynadı. İki toplumdan eski oyuncular, buluşmayı yakınlaşma girişimi olarak duyurmuştu.</p>\n<p>Bu bağın sahadaki örneklerinden biri <strong>Tahsin Özler</strong>. Omonia altyapısında yetişen 17 yaşındaki Kıbrıslı Türk futbolcu, Ocak 2024’te Digenis Ypsonas’a karşı Kıbrıs Kupası’nda A takım formasını giydi. Cyprus Mail’in maçın ertesi günü yayımladığı habere göre Özler, 1956–57 sezonunda oynayan İbrahim Aziz’den bu yana Omonia A takımına çıkan ilk Kıbrıslı Türk futbolcuydu.</p>\n<p>Omonia’nın o dönemki taraftar grubu Gate 9, 2014’te Ayia Napa maçında Beşiktaş’ın Çarşı grubuna destek veren Türkçe bir pankart açtı. 2018’de Omonia’nın futbol şubesinin şirketleşmesine karşı çıkan Gate 9 çevresindeki taraftarlar ayrı bir kulüp olan <strong>Omonia 29M</strong>’yi kurdu. Beşiktaş’ın 28 Ocak’taki rakibi, Avrupa Ligi’nde mücadele eden Omonia Lefkoşa.</p>\n\n<h2>KKTC bayrağı tribünde ne zaman açıldı?</h2>\n<p>Olay <strong>25 Nisan 2007’de</strong>, yine GSP’de oynanan APOEL–Omonia Kıbrıs Kupası yarı final rövanşında yaşandı. Omonia maçı 2–1 kazandı. Dönemin beIN Sports arşivine göre APOEL tribününden gelen “Türkler” tezahüratına karşılık Omonia tribünündeki bir grup iki <strong>KKTC bayrağı</strong> açtı. Cyprus Mail de o derbideki bayrak olayını kayda geçirdi.</p>\n<p>Karşılaşmanın ardından Omonia yönetimi, tribündeki hakaret içerikli pankart ve sloganları kınadı. Gate 9’un Limasol kolu, bayrak eylemine katılmadığını açıkladı. Aynı açıklamada Kıbrıslı Türklerle spor yoluyla kurdukları ilişkileri ve tribündeki birlikteliği anlattı. Dönemin kaynakları, bayrağı açanları Omonia tribünündeki bir grup olarak aktarıyor.</p>\n\n<h2>Beşiktaş’ın geçmişi ve Lefkoşa’ya giden yol</h2>\n<p>Beşiktaş’ın kökleri 1903’te İstanbul’da kurulan jimnastik kulübüne dayanıyor. Futbol, sonraki yıllarda kulübün başlıca branşlarından biri oldu. UEFA’nın kulüp tarihçesine göre Beşiktaş 1989–90, 1990–91 ve 1991–92 sezonlarında üst üste üç lig şampiyonluğu kazandı. Siyah-beyazlılar 2017–18 Şampiyonlar Ligi’nde grubunu yenilgisiz lider bitirerek son 16’ya kaldı.</p>\n\n<p>Karşılaşma <a href=\"/etkinlikler#omonia-besiktas-avrupa-ligi-2027\">Ugavole etkinlik takviminde</a> de yer alıyor.</p>\n<p><em>Kapak temsili bir futbol illüstrasyonudur.</em></p>\n\n<h2>Kaynaklar</h2>\n<ul>\n<li><a href=\"https://www.uefa.com/uefaeuropaleague/match/2050196--omonia-vs-besiktas/matchinfo/\">UEFA maç merkezi, tarih ve stat</a> · <a href=\"https://www.uefa.com/uefaeuropaleague/match/2050196/\">UEFA maç sayfası ve puan tablosu</a> · <a href=\"https://www.uefa.com/uefaeuropaleague/news/02a8-2177782493b9-69ba3288701d-1000--2026-27-uefa-europa-league-league-phase-fixtures-and-results-by-team/\">UEFA fikstürü ve sonuçlar</a></li>\n<li><a href=\"https://bjk.com.tr/tr/fikstur/4/1/718/682\">Beşiktaş Avrupa Ligi fikstürü</a> · <a href=\"https://www.bjk.com.tr/tr/mobil/mac_merkezi_canli/27167\">Beşiktaş’ın Hapoel Beer-Sheva maç kaydı</a></li>\n<li><a href=\"https://www.cfa.com.cy/En/competitions/68124755\">Kıbrıs Futbol Federasyonu, lig tablosu ve sonuçları</a> · <a href=\"https://www.omonoiafc.com.cy/match-report-12/\">Omonia’nın Juventus maç raporu</a> · <a href=\"https://www.omonoiafc.com.cy/%CF%84%CE%B9%CF%84%CE%BB%CE%BF%CE%B9/\">Omonia’nın şampiyonluk listesi</a></li>\n<li><a href=\"https://www.omonoiafc.com.cy/history/\">Omonia’nın kulüp tarihi</a> · <a href=\"https://www.uefa.com/uefaeuropaleague/news/0237-0e9667c65983-542edd0e047c-1000--ten-claims-to-fame-apoel/\">UEFA, 1948’de APOEL’den ayrılış</a> · <a href=\"https://cyprus-mail.com/2022/05/29/fragmentation-of-the-peoples-team/\">Cyprus Mail, Omonia’nın sol geleneği</a></li>\n<li><a href=\"https://archive.cyprus-mail.com/2003/04/30/tickets-for-the-big-game/\">Cyprus Mail, 2003’te Kıbrıslı Türk Omonia taraftarları</a> · <a href=\"https://archive.cyprus-mail.com/2004/11/04/match-organisers-give-into-critics/\">Cyprus Mail, 2004 yardım maçı</a> · <a href=\"https://cyprus-mail.com/2024/01/19/turkish-cypriot-footballer-makes-history-with-omonia-debut\">Cyprus Mail, Tahsin Özler’in ilk A takım maçı</a></li>\n<li><a href=\"https://www.yeniduzen.com/omoniadan-turkce-pankart-43903h.htm\">Yenidüzen, 2014 Türkçe pankartı</a> · <a href=\"https://cyprus-mail.com/2023/06/04/omonia-29m-the-fan-owned-cyprus-club-making-history/\">Cyprus Mail, Omonia 29M’nin kuruluşu</a></li>\n<li><a href=\"https://beinsports.com.tr/haber/rum-taraftarlar-kktc-bayragi-acti\">beIN Sports arşivi, 2007 KKTC bayrağı haberi</a> · <a href=\"https://archive.cyprus-mail.com/2007/05/13/tales-from-the-coffeeshop-158/\">Cyprus Mail, 2007 derbisi</a> · <a href=\"https://www.contra.gr/podosfairo/katadikazoun-omonoia-apoel/\">Contra, 2007 kulüp ve taraftar açıklamaları</a> · <a href=\"https://www.alphanews.live/sports/nterbi-aionion-sto-kypello-oi-arithmoi-lene-apoel/\">AlphaNews, derbinin tarihi ve skoru</a></li>\n<li><a href=\"https://bjk.com.tr/tr/cms/tarihce/2/81/\">Beşiktaş’ın futbol şeref tablosu</a> · <a href=\"https://www.uefa.com/uefachampionsleague/news/025a-0eaae383a37b-27097f5c9891-1000--besiktas-back-to-winning-ways/\">UEFA, Beşiktaş’ın kuruluşu ve lig tarihçesi</a> · <a href=\"https://www.uefa.com/uefachampionsleague/news/0240-0e9819def05d-4b68f54e8a8a-1000--champions-league-group-stage-at-a-glance/\">UEFA, 2017–18 Şampiyonlar Ligi grup kaydı</a></li>\n<li><a href=\"https://www.omonoiafc.com.cy/%CE%B4%CE%B9%CE%B1%CE%B8%CE%B5%CF%83%CE%B7-%CF%80%CE%B1%CE%BA%CE%B5%CF%84%CE%BF%CF%85-%CE%B5%CE%B9%CF%83%CE%B9%CF%84%CE%B7%CF%81%CE%B9%CF%89%CE%BD-%CE%B3%CE%B9%CE%B1-%CF%84%CE%BF%CF%85/\">Omonia iç saha bilet paketi ve yerel maç saatleri</a></li>\n</ul>",
    "updated_at": "2026-12-19T17:56:15+02:00"
  }),
  editorial({
    "slug": "kktc-6-aralik-2026-secimleri-sandik-saatleri",
    "category": "Siyaset",
    "title": "KKTC’de 6 Aralık seçimleri için sandık ve pusula rehberi",
    "seo_title": "KKTC 6 Aralık 2026 Seçimleri | Sandık Saatleri",
    "excerpt": "KKTC’de 6 Aralık 2026’da erken genel seçim ve yerel seçim birlikte. Oy verme 08.00–18.00. Sandık sorgusu, pusulalar ve YSK duyurusu.",
    "cover_alt": "Temsili seçim ortamında işaretsiz kâğıdın şeffaf sandığa bırakılması",
    "original_source_url": "https://ysk.gov.ct.tr/2026/11/29/duyuru-no-26-oy-kullanma-sekli-ve-evet-muhrunun-gecerliligi-ile-ilgili-duyuru/",
    "published_at": "2026-11-30T08:39:38.401Z",
    "cover_image": "/editorial/2026-11-30/kktc-6-aralik-2026-secimleri-sandik-saatleri.webp",
    "content": "<p>6 Aralık 2026 Pazar günü Kuzey Kıbrıs’ta erken milletvekilliği seçimi ile yerel seçim aynı gün yapılacak. Sandıklar Kıbrıs yerel saatiyle <strong>08.00’de açılacak, 18.00’de kapanacak</strong>. Pazar sabahı ilk bakılacak bilgi, seçmenin hangi binaya ve kaç numaralı sandığa gideceği. Yüksek Seçim Kurulu (YSK), bu bilgiyi <a href=\"https://ysk.gov.ct.tr/nerede-oy-kullanacagim/\">Nerede Oy Kullanacağım?</a> sayfasından gösteriyor.</p>\n<p>İki seçimin aynı güne gelmesi sandıkta birkaç farklı pusula görüleceği anlamına geliyor. YSK’nın 29 Kasım’da yayımladığı 26 numaralı duyuru, nasıl oy kullanılacağını ve mührün hangi durumda geçerli olduğunu açıklıyor. Kurul ayrıca milletvekilliği ve yerel seçimler için ayrı anlatım videoları yayımladı.</p>\n<h2>6 Aralık’ta hangi pusulalar verilecek?</h2>\n<p>Milletvekilliği pusulası sarı. Yerel seçimde belediye başkanlığı pembe, belediye meclisi üyeliği beyaz, muhtarlık mavi, ihtiyar heyeti üyeliği yeşil pusulayla ayrılıyor. Seçmenin alacağı yerel pusulalar kayıtlı olduğu yerde hangi seçimlerin yapıldığına bağlı. Örneğin Erenköy-Karpaz’da tek aday kendiliğinden seçildiği için belediye başkanlığı oylaması yapılmayacak. Belediye meclisi üyeliği seçimi ise orada da var.</p>\n<p>Renkler pusulaları tanımayı kolaylaştırıyor. Oy verme usulü için asıl bakılacak yer pusuladaki görev adı ve YSK’nın ilgili örneği. TAK’ın yayımladığı sandık rehberine göre ihtiyar heyeti üyeliğinde tercih kalemle işaretleniyor. Belediye başkanlığı pusulasında ise adayın karesine mühür basılıyor. Oy pusulaları aynı sandığa atılıyor.</p>\n<h2>Sandık numarası ve oy kullanma yeri nereden öğrenilir?</h2>\n<p>YSK sitesindeki sorguda kimlik kartı numarasıyla kayıtlı oy kullanma yeri ve sandık numarası bulunabiliyor. Daha önce oy verdiğiniz okula gitmeden önce yeni kaydı kontrol etmek, özellikle adresi değişenler için işe yarar. Sorgu sonuç vermezse YSK’nın sitesinden kayıtlı olduğunuz ilçenin seçim kuruluna ulaşabilirsiniz. Kurulun adres sorgusuna ilişkin açıklamasında, ilk kimliğini 10 haneli numarayla alanların bir eşleşme bulamadıklarında numaralarının son altı rakamıyla denememesi gerektiği belirtiliyor.</p>\n<p>Takvime göre 5 Aralık’ta propaganda süreci tamamlanacak ve ertesi gün sandıklar açılacak. TAK’ın 24 Kasım’da yayımladığı bilgilendirmede altı ilçede 998 sandık kurulacağı, kayıtlı seçmen sayısının ise 227 bin 642 olduğu açıklandı. Evde hazırlık yaparken kullanışlı üç bilgi sandık binasının adı, sandık numarası ve 18.00 kapanış saati.</p>\n<p>Sandıkta tereddüt yaşanabilecek ayrıntılar arasında tercih sayıları ve bir pusulada hangi işaretin kullanılacağı var. Milletvekilliği ve belediye meclisi üyeliğinde karma oy uygulanmayacak. Kendi bölgesindeki pusula örneğini görmek isteyenler için YSK duyuruları ve iki ayrı video aşağıda. Gönyeli-Alayköy’de yerel haberleri takip eden okurlar <a href=\"/haber/alaykoy-sosyal-konut-584-insaat-2026\">584 sosyal konut projesindeki son gelişmeyi</a> de okuyabilir.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://ysk.gov.ct.tr/2026/11/29/duyuru-no-26-oy-kullanma-sekli-ve-evet-muhrunun-gecerliligi-ile-ilgili-duyuru/\">YSK’nın 29 Kasım tarihli 26 numaralı duyurusu</a></li><li><a href=\"https://ysk.gov.ct.tr/\">Yüksek Seçim Kurulu duyuruları ve oy kullanma videoları</a></li><li><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/15821\">TAK ve Radyo Güven’in pusula ve sandık rehberi</a></li><li><a href=\"https://pio.mfa.gov.ct.tr/ysk-secmenler-kutukte-kayitli-adreslerini-internetten-sorgulayabilir/\">Enformasyon Dairesinin seçmen sorgusu duyurusu</a></li></ul>\n<p><em>Kapak görseli, oy kullanmayı anlatan temsili bir illüstrasyondur.</em></p>"
  }),
  editorial({
    "slug": "ido-tatlises-girne-konseri-12-aralik-2026",
    "category": "Magazin",
    "title": "İdo Tatlıses 12 Aralık’ta Girne’de sahnede",
    "seo_title": "İdo Tatlıses Girne Konseri 2026 | Saat ve Bilet",
    "excerpt": "İdo Tatlıses’in 12 Aralık Acapulco Live konseri 22.00’de başlayacak. Girne’de kapı açılışı, bilet bağlantısı ve sanatçının son kayıtları.",
    "cover_alt": "Sarı ve mor ışıklarla aydınlatılmış temsili konser sahnesinde mikrofon",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/ido-tatlises-konseri",
    "published_at": "2026-11-30T08:39:38.401Z",
    "cover_image": "/editorial/2026-11-30/ido-tatlises-girne-konseri-12-aralik-2026.webp",
    "content": "<p>İdo Tatlıses 12 Aralık 2026 Cumartesi günü Girne’de, Acapulco Live sahnesinde konser verecek. Bilet sayfasında saat 20.00 yazıyor, ancak bu salonun kapı açılışı. Organizatörün ayrıntı bölümüne göre <strong>konser 22.00’de</strong> başlayacak. Girne’ye başka bir ilçeden gelecekler için iki saatlik fark, yemek ve ulaşım planını doğrudan etkiliyor.</p>\n<h2>İdo Tatlıses Girne konseri için saat ve bilet bilgisi</h2>\n<p>Adres Girne bölgesindeki Acapulco Live. Etkinliği telefon takvimine kaydederken kapı açılışını ve sahne saatini ayrı ayrı not etmek iyi olur. Bilet platformunun genel Girne listesi başlangıç olarak 20.00’yi gösteriyor. Konseri arama sonuçlarından bulan biri bu saati kolayca sahne saati sanabilir. Ayrıntı sayfasında iki saat ayrı yazıldığı için planı o bilgiye göre yapmak daha isabetli.</p>\n<p>Biletler Gişe Kıbrıs’ın etkinlik sayfasında listeleniyor. Fiyat ve müsaitlik satın alma anında değişebildiği için burada sabit bir tutar vermiyoruz. Aynı masada oturmak isteyen gruplar için asıl mesele, seçilen biletin kaç kişiyi kapsadığı ve oturma düzeni. Bunlar net değilse ödeme ekranına geçmeden satıcının o akşam için yayımladığı koşullara bakmakta fayda var. Otelde konaklama planı yapanlar da konser girişinin kendi rezervasyonlarına dahil olup olmadığını ayrıca teyit edebilir.</p>\n<h2>Yeni şarkı ve Girne’de henüz açıklanmayan repertuvar</h2>\n<p>Tatlıses’in 2026 kayıtlarından biri, ağustosta yayımlanan “Yıkılmayız Öyle”. Parçanın klibi 14 Ağustos’ta netd müzik kanalında yayınlandı. Biraz daha eski bir parça arayanlar, 2017 tarihli “Ya da Boşver” kaydını aynı kanalda bulabilir. İki şarkı arasında yaklaşık dokuz yıl var. Konser öncesi sanatçının kataloğuna dönmek isteyenler için bir yeni, bir eski dinleme noktası.</p>\n<p>Girne gecesinin şarkı listesi duyuruda yer almıyor. Bu iki kaydın sahnede seslendirileceği şimdiden belli değil. Sanatçının son kayıtlarından birini canlı duymak isteyenler için bu ayrım önemli. Müzik klibinin yayımlanmış olmasıyla konser repertuvarının açıklanması farklı haberler.</p>\n<p>12 Aralık gecesi için en net bilgi şu. Kapılar 20.00’de açılıyor, İdo Tatlıses’in konseri 22.00’de başlıyor. Programda değişiklik olursa ilk bakılacak yer <a href=\"https://www.gisekibris.com/etkinlikler/ido-tatlises-konseri\">yetkili bilet sayfası</a>. Kuzey ve güneydeki diğer aralık konserlerini <a href=\"/etkinlikler#kuzey-kibris\">Ugavole etkinlik takviminde</a> görebilirsiniz.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.gisekibris.com/etkinlikler/ido-tatlises-konseri\">Gişe Kıbrıs konser duyurusu</a></li><li><a href=\"https://www.adatickets.com/etkinlikler?ci=5\">AdaTickets Girne etkinlik programı</a></li><li><a href=\"https://www.youtube.com/watch?v=NeQA25f8dGY\">netd müzik ve 1992 etiketiyle yayımlanan “Yıkılmayız Öyle” klibi</a></li><li><a href=\"https://www.youtube.com/watch?v=43My3x9alaw\">Deriko Müzik’in “Ya da Boşver” kaydı</a></li></ul>\n<p><em>Kapak görseli temsili bir konser sahnesidir.</em></p>"
  }),
  editorial({
    "slug": "alaykoy-sosyal-konut-584-insaat-2026",
    "category": "Gündem",
    "title": "Alayköy’de 584 sosyal konutun inşaatı başladı",
    "seo_title": "Alayköy Sosyal Konut Projesi | 584 Konutta Son Durum",
    "excerpt": "Alayköy’de 584 sosyal konutun inşaatı başladı. Yer teslimi yapıldı. Başvuru, hak sahipliği ve teslim takvimine dair açıklanan bilgiler.",
    "cover_alt": "Mesarya Ovası’nı andıran temsili bir şantiyede temel hendekleri ve sarı iş makinesi",
    "original_source_url": "https://bugunkibris.com/oguz-alaykoyde-584-sosyal-konutun-insaatina-baslandi/",
    "published_at": "2026-11-30T08:39:38.401Z",
    "cover_image": "/editorial/2026-11-30/alaykoy-sosyal-konut-584-insaat-2026.webp",
    "content": "<p>Lefkoşa’ya bağlı Alayköy’de <strong>584 sosyal konutun inşaatı</strong> başladı. İçişleri Bakanı Dursun Oğuz, 26 Kasım’da ihale sürecinin bittiğini ve Konut Edindirme İdaresi’nin yükleniciye yer teslimi yaptığını duyurdu. Proje böylece şantiye aşamasına geçti. Ev bekleyenlerin merak ettiği satış bedeli ve konutların teslim tarihi ise bu açıklamada yer almadı.</p>\n<h2>Alayköy’de proje hangi aşamada?</h2>\n<p>Oğuz’un açıklamasına göre Konut Edindirme İdaresi, ihaleden sonra sahayı Kıbrıs Türk İnşaat Kooperatifi Ltd.’ye teslim etti. Yüklenici de bu teslimin ardından inşaata başladı. <strong>584</strong>, projede yapılması açıklanan konut sayısı. Bakanlığın bu duyurusunda ayrı bir hak sahibi listesi veya konutların bölümler hâlinde ne zaman teslim edileceğine dair bir takvim yok.</p>\n<p>Kasım ayındaki inşaat duyurusundan önce projenin arazisiyle ilgili bir karar da yayımlanmıştı. 4 Şubat 2026 tarihli Bakanlar Kurulu kararında, Alayköy Sosyal Konut Projeleri için belirtilen arazinin rayiç değerine yüzde 75 indirim uygulanması kararlaştırıldı. Bu oran karar metninde arsa değerine ilişkin. Bir dairenin fiyatını o orandan hesaplamak mümkün değil. Daire bedeli için projeye ait güncel satış ve ödeme koşullarının açıklanmasını beklemek gerekiyor.</p>\n<h2>Başvuru ve hak sahipliği hakkında ne açıklandı?</h2>\n<p>Oğuz, sosyal konut projelerinde başvuru süresi bittikten sonra hak sahiplerinin noter huzurunda belirleneceğini söyledi. Kasım açıklaması bu sıralamayı tekrar ortaya koydu. Önce başvuru süreci tamamlanacak, sonra hak sahipliği belirlenecek. Alayköy’deki şantiye duyurusunda bireysel başvurunun hangi gün yapılacağı, gerekli belgeler veya ödeme planı duyurulmadı.</p>\n<p>Bu yüzden iki farklı duyuruya bakmak gerekiyor. İnşaatla ilgili açıklamalar sahadaki ilerlemeyi anlatıyor. Başvuracak kişiyi ilgilendiren ilan ise koşulları, tarihleri ve kullanılacak resmî kanalı göstermeli. Başka bir sosyal konut projesinde yayımlanan belge listesi veya ödeme koşulu Alayköy için kendiliğinden geçerli sayılmaz. En güncel bilgi <a href=\"https://icisleri.gov.ct.tr/\">İçişleri Bakanlığı’nın duyurularından</a> izlenebilir.</p>\n<p>Alayköy için açıklanan son somut gelişme yer teslimiyle birlikte inşaatın başlaması. Başvuru düşünen birinin sonraki duyuruda arayacağı bilgiler başlangıç ve bitiş tarihleri, hak sahipliği koşulları ile konutların satış ve teslim planı. Konut ve ev giderlerinin genel fiyat tablosundaki yerini merak edenler için <a href=\"/haber/kktc-ekim-enflasyonu-2026\">KKTC’nin ekim enflasyonu rehberinde</a> konut harcamalarının yıllık değişimini de aktardık.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://bugunkibris.com/oguz-alaykoyde-584-sosyal-konutun-insaatina-baslandi/\">İçişleri Bakanı’nın 26 Kasım açıklamasının Bugün Kıbrıs aktarımı</a></li><li><a href=\"https://www.mykibris.com/kktc/haber/alaykoyde-584-sosyal-konut-icin-ilk-kazma-vuruldu-77712\">MYK Kıbrıs’ın aynı gün yayımladığı haber</a></li><li><a href=\"https://basimevi.gov.ct.tr/Portals/6/2026/24.pdf?ver=2026-01-06-122252-107\">Resmî Gazete’de yayımlanan Ü(K-I)179-2026 numaralı Alayköy kararı</a></li></ul>\n<p><em>Kapak görseli temsili bir inşaat alanını gösterir.</em></p>"
  }),
  editorial({
    "slug": "kktc-ekim-enflasyonu-2026",
    "category": "Ekonomi",
    "title": "KKTC’de ekim enflasyonu market sepetine nasıl yansıdı?",
    "seo_title": "KKTC Ekim Enflasyonu 2026 | Market ve Fiyatlar",
    "excerpt": "KKTC’de ekim enflasyonu aylık yüzde 1,07, yıllık yüzde 34,99 oldu. Market fiyatlarındaki farklar ve 4 Aralık’ta açıklanacak yeni bülten.",
    "cover_alt": "Bir alışveriş çantası ve fişin yanında tezgahta duran narlar, limonlar ve salatalıklar",
    "original_source_url": "https://stat.gov.ct.tr/HABERLER/t252ketici-fiyat-endeksi-ekim-2026",
    "published_at": "2026-11-30T08:39:38.401Z",
    "cover_image": "/editorial/2026-11-30/kktc-ekim-enflasyonu-2026.webp",
    "content": "<p>KKTC’de ekim ayında tüketici fiyatları bir önceki aya göre yüzde 1,07 arttı. Yıllık artış yüzde 34,99 oldu. İstatistik Kurumu’nun 5 Kasım’da açıkladığı tabloda gıda ve alkolsüz içeceklerin aylık artışı yüzde 2,72’ye çıkarken lokanta ve oteller grubu yüzde 6 geriledi. Kurum, kasım verisini 4 Aralık 2026’da yayımlayacağını duyurdu. Yeni tablo gelmeden önce ekim verisindeki üç farklı oranın hangi soruya cevap verdiğine bakalım.</p>\n<h2>KKTC enflasyonunda üç oran, üç ayrı dönem</h2>\n<p>Yüzde 1,07, eylülden ekime geçerken endeksin ne kadar değiştiğini gösteriyor. Aralık 2025’i başlangıç kabul edince artış yüzde 29,52. Ekim 2025 ile Ekim 2026 karşılaştırmasında ise yüzde 34,99. Bülten aynı alışveriş sepetinin fiyat hareketini üç ayrı başlangıç noktasından izliyor.</p>\n<p>Bir ay önceki tablo bu ayrımı görünür kılıyor. Eylülde aylık artış yüzde 3,34, yıllık artış yüzde 35,02’ydi. Ekimde aylık artış yavaşladı ve yıllık oran 0,03 puan geriledi. Fiyat endeksi ekimde de yükseldi. Örneğin basitleştirilmiş bir hesapla, eylülde 1.000 lira tutan bir sepet endeksle aynı hızda pahalanmış olsaydı ekimde 1.010 lira 70 kuruş tutardı. Bu, açıklanan oranı somutlaştıran bir örnek. Her hanenin sepeti harcama düzenine göre farklı hareket eder.</p>\n<h2>Market, giyim ve dışarıda yemek aynı hızda değişmedi</h2>\n<p>Ekimde en hızlı aylık artış yüzde 14,09’la giyim ve ayakkabıda görüldü. Haberleşme yüzde 4,20, ulaştırma yüzde 2,68 arttı. Aylık bültende 431 mal veya hizmet çeşidinin ortalama fiyatının yükseldiği, 133’ünün düştüğü yazıyor. Giyim alışverişi, okul servisi veya çok sayıda market harcaması yapılan bir ayda aile bütçesinde hissedilen değişim bu grupların ağırlığına göre farklılaşabilir.</p>\n<p>Manav rafındaki örnekler de birbirinden uzak. Kurum, ekimde ortalama salatalık fiyatının yüzde 84,22 yükseldiğini, narın yüzde 58,18 ve limonun yüzde 40,34 ucuzladığını bildirdi. Eylül bülteninde salatalığın fiyatı yüzde 36,81 gerilemişti. İki oranı birbirine eklemek yanıltıcı olur. Ekim artışı, eylülde düşen fiyat üzerinden hesaplandığı için iki değişimi peş peşe uyguladığımızda ekim ortalaması ağustosun yaklaşık yüzde 16,4 üzerinde kalıyor. Bu hesap yalnız salatalığın ortalama fiyatına ait. Gıda grubunun tamamı için bültendeki yüzde 2,72’ye bakmak gerekir.</p>\n<p>Lokanta ve oteller kalemi de ilk bakışta şaşırtıyor. Eylüle göre yüzde 6 gerileyen bu grubun endeksi, ekim 2025’e göre hâlâ yüzde 24,42 daha yüksek. Ev hesabında kendi fişlerinizi karşılaştırırken aynı ürünün aynı gramajına ve aynı satış koşullarına bakmak, bir aylık kampanyayla kalıcı fiyat hareketini ayırmaya yardımcı olur.</p>\n<p>Geçen yılın ekimiyle karşılaştırınca gıda ve alkolsüz içecekler grubundaki artış yüzde 31,78. Konut, su, elektrik, gaz ve diğer yakıtlarda ise yüzde 30,43. Her iki rakam da aylık bültenin yıllık değişim sütununda yer alıyor.</p>\n<h2>4 Aralık tablosunda neye bakmalı?</h2>\n<p>Kurum kasım verisini açıkladığında önce genel aylık değişime, ardından kendi bütçenizde en çok yer tutan gruba bakabilirsiniz. Gıda harcaması öne çıkıyorsa gıda ve alkolsüz içecekleri, işe gidip gelme maliyeti ağır basıyorsa ulaştırmayı izlemek daha açıklayıcıdır. Aynı grubun birkaç aya ait rakamını Kurumun Excel arşivinde yan yana koyabilirsiniz. Örneğin gıda grubunda aylık artış eylülde yüzde 2,66, ekimde yüzde 2,72. Kasım satırı, artışın üçüncü ayda ne yönde değiştiğini gösterecek. İthal bir ürünün yabancı para karşılığını ayrıca kontrol etmek için Ugavole’un <a href=\"/guncel/doviz\">döviz kurları sayfası</a> kullanılabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<ul><li><a href=\"https://stat.gov.ct.tr/HABERLER/t252ketici-fiyat-endeksi-ekim-2026\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC İstatistik Kurumu, Ekim 2026 tüketici fiyat endeksi ve sonraki bülten tarihi</a></li><li><a href=\"https://istatistik.gov.ct.tr/HABERLER/T252ketici-Fiyat-Endeksi-Eyl252l-2026\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC İstatistik Kurumu, Eylül 2026 tüketici fiyat endeksi</a></li><li><a href=\"https://stat.gov.ct.tr/Portals/39/Basin_Aciklamasi_Ekim_2026_merged_1.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC İstatistik Kurumu, Ekim 2026 ayrıntılı bülteni (PDF)</a></li><li><a href=\"https://istatistik.gov.ct.tr/TEMEL-%C4%B0STAT%C4%B0ST%C4%B0KLER/T%C3%9CKET%C4%B0C%C4%B0-F%C4%B0YAT-ENDEKS%C4%B0/Tablolar-MS-EXCEL\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC İstatistik Kurumu, aylık TÜFE tabloları</a></li></ul>\n<p><em>Kapak görseli temsilîdir.</em></p>"
  }),
  editorial({
    "slug": "guney-kibris-kis-asilari-2026-2027",
    "category": "Sağlık",
    "title": "Güney Kıbrıs’ta kış aşıları için randevu nereden alınır?",
    "seo_title": "Güney Kıbrıs Kış Aşıları 2026–2027 | GeSY",
    "excerpt": "Güney Kıbrıs’ta grip, COVID-19 ve RSV için 2026–2027 kış programı. GeSY hekimi, çocuk aşı merkezi, evde hizmet ve randevu bilgileri.",
    "cover_alt": "Temsili bir klinik bekleme salonunda cep telefonu ve boş bir randevu kartı",
    "original_source_url": "https://www.gov.cy/ygeia/emvoliastiko-plano-enanti-ton-anapnefstikon-ion-gia-to-fthinoporo-cheimonas-2026-2027/",
    "published_at": "2026-11-30T08:39:38.401Z",
    "cover_image": "/editorial/2026-11-30/guney-kibris-kis-asilari-2026-2027.webp",
    "content": "<p>Güney Kıbrıs’ta 2026–2027 kış aşı programı kapsamında grip aşısı için GeSY’ye kayıtlı yetişkin ve çocuklar kendi hekimlerinden randevu alabiliyor. COVID-19 aşısı veya aynı ziyarette grip ve COVID-19 aşısı hakkında bilgi almak isteyenler için Sağlık Bakanlığı aşı merkezlerini gösteriyor. Hangi kapıyı çalacağınız, GeSY kaydınıza, başvuru amacına ve çocuğunuz için randevu alıp almadığınıza göre değişiyor.</p>\n<h2>Grip aşısı için önce kayıtlı hekimi arayın</h2>\n<p>GeSY, Güney Kıbrıs’taki genel sağlık sisteminin adı. Bu sistemin hak sahipleri grip randevusu için kayıtlı oldukları yetişkin hekimiyle veya çocuk doktoruyla görüşebiliyor. Bakanlık, 30 Ekim’de yayımladığı duyuruda Vaxigrip TIV’nin kasımın ilk haftasında bu hekimler üzerinden uygulanmaya başlamasının beklendiğini bildirdi. Aynı duyuru, stok durumunun ve randevunun doğrudan hekimle teyit edilmesini istiyor. Bir ailede farklı hekimlere kayıtlı yetişkin ve çocuklar için telefon görüşmesi de ayrı ayrı yapılabilir.</p>\n<p>Bakanlık kış planında grip ve COVID-19 başlıklarında altı ayı doldurmuş kişileri kapsıyor. Hassas ve risk grubundakilere, özellikle 60 yaş üstündekilere öncelik veriliyor. Plan kapsamındaki ürünleri Bakanlık ücretsiz sağlıyor. GeSY kaydı bulunmayanlar ile iki aşıyı aynı ziyarette yaptırmayı düşünen GeSY hak sahipleri, yetişkin aşı merkezlerine veya anne ve çocuk sağlığı merkezlerine başvurabiliyor. Merkezin çalışma saatlerini ve hangi belgelerin istendiğini yola çıkmadan önce resmî duyurudan kontrol etmek yolunuzu kısaltır.</p>\n<h2>Çocuklar ve evde bakım için ayrı başvuru yolları</h2>\n<p>COVID-19 başlığında yaş, merkezin seçimini belirliyor. Duyuruya göre yetişkinler ve 12–17 yaş grubu yetişkin aşı merkezlerinden randevusuz hizmet alabiliyor. Altı aydan 11 yaşa kadar çocuklar için anne ve çocuk sağlığı merkezinden randevu gerekiyor. Bakanlık her iki çocuk grubu için iki ebeveynin veya vasinin imzaladığı onay formunu belirtiyor. COVID-19 aşısı için duyuruda kimlik kartı, pasaport veya yabancı kayıt belgesi gibi kimlik belgeleri de isteniyor. Önceki dozla veya geçirilmiş COVID-19 ile ilgili zamanlama sorularını, randevu sırasında merkeze iletebilirsiniz.</p>\n<p>Yatağa bağımlı kişiler için grip ve COVID-19 aşılarının evde uygulanmasına yönelik mevcut hizmet bu kış da devam ediyor. Bakanlık, evde hemşirelik ekibine iletilen başvuru formunun kişinin kendisi veya başvuruyu onun adına yapan bir yakını tarafından e-postayla gönderilebildiğini belirtiyor. Form ve gönderim bilgisi kış planında yer alıyor.</p>\n<h2>RSV için aileler ve yetişkinler nereden bilgi alabilir?</h2>\n<p>Bakanlığın RSV programı 75 yaş üstündeki yetişkinleri, belirli riskleri taşıyan 60–74 yaş grubunu ve uygun gebeleri kapsıyor. Belirlenen ölçütleri karşılayan bebek ve çocuklar için ayrıca koruyucu antikor programı var. Bakanlığın ağustos duyurusu aileleri bilgi ve uygunluk değerlendirmesi için kayıtlı hekime veya çocuk doktoruna yönlendiriyor. Çocuğunuz için aradığınızda RSV programını adıyla belirtmek, hekimin doğru başvuru yolunu tarif etmesini kolaylaştırır.</p>\n<p>GeSY kaydınız veya kayıtlı hekiminiz hakkında genel bilgi için sistemin iletişim merkezine adadan 17000, yurt dışından +357 22 017 000 üzerinden ulaşılabiliyor. GeSY çağrıları hafta içi 08.00–20.00, cumartesi 08.00–16.00 arasında alıyor. Çevrimiçi sağlayıcı aramasında ilçe ile belediye veya köy filtreleri bulunuyor. Bakanlığa bağlı aşı merkezlerinin programı için kış planındaki merkez bilgilerine bakılabilir.</p>\n<p>Bu başvuru adımları Güney Kıbrıs’taki GeSY ve Bakanlık merkezleri için geçerli. Adanın kuzeyinde nöbet çizelgesine ulaşmak için Ugavole’un <a href=\"/guncel/eczaneler\">Kuzey Kıbrıs nöbetçi eczaneler sayfası</a> ayrı bir rehber sunuyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<ul><li><a href=\"https://www.gov.cy/ygeia/emvoliastiko-plano-enanti-ton-anapnefstikon-ion-gia-to-fthinoporo-cheimonas-2026-2027/\" target=\"_blank\" rel=\"noopener noreferrer\">Kıbrıs Cumhuriyeti Sağlık Bakanlığı, 2026–2027 kış aşı programı</a></li><li><a href=\"https://www.gov.cy/moh/mi-katigoriopoiimeno/enarxi-chorigisis-ton-antigripikon-emvolion-vaxigrip-tiv/\" target=\"_blank\" rel=\"noopener noreferrer\">Sağlık Bakanlığı, 30 Ekim grip aşısı duyurusu</a></li><li><a href=\"https://www.gov.cy/moh/mi-katigoriopoiimeno/diadikasia-kai-kritiria-chorigisis-toy-monoklonikoy-antisomatos-nirsevimab-beyfortus-gia-tin-prolipsi-tis-nosoy-apo-ton-anapneystiko-sygkytiako-io-rsv-sta-neogna-vrefi-kai-paidia/\" target=\"_blank\" rel=\"noopener noreferrer\">Sağlık Bakanlığı, bebek ve çocuklar için RSV programı</a></li><li><a href=\"https://www.gesy.org.cy/sites/Sites?d=Desktop&amp;locale=en_US&amp;lookuphost=%2Fen-us%2F&amp;lookuppage=hiocontactcenterghs\" target=\"_blank\" rel=\"noopener noreferrer\">GeSY resmî iletişim merkezi</a></li><li><a href=\"https://www.gesy.org.cy/provider-search\" target=\"_blank\" rel=\"noopener noreferrer\">GeSY hekim ve sağlık hizmeti sağlayıcısı araması</a></li></ul>\n<p><em>Kapak görseli temsilîdir.</em></p>"
  }),
  editorial({
    "seo_title": "Lefkoşa Yeni Yıl Konseri 2026 | 19 Aralık Mavi Salon",
    "cover_alt": "Mavi perdelerin önünde koro ve kuyruklu piyanonun yer aldığı temsili konser sahnesi",
    "slug": "lefkosa-mavi-salon-yeni-yil-konseri-2026",
    "title": "19 Aralık’ta Lefkoşa’da yeni yıl konseri Mavi Salon’da",
    "excerpt": "19 Aralık’ta saat 20.00’de Lefkoşa Mavi Salon’da çocuk ve gençlik korolarına solistler, piyanistler ve dansçılar eşlik edecek. Program ve giriş bilgileri.",
    "category": "Kültür",
    "published_at": "2026-11-30T09:00:44+02:00",
    "updated_at": "2026-11-30T09:58:35+02:00",
    "cover_image": "/editorial/2026-11-30/lefkosa-mavi-salon-yeni-yil-konseri-2026.webp",
    "original_source_url": "https://cb.gov.ct.tr/tr/basin/haberler/cumhurbaskanligi-coksesli-korolari-ve-devlet-opera-ve-bale-koordinasyon-merkezi-kktcdob-yeni-yil-konseri-duzenliyor",
    "content": "<p>Lefkoşa’da 19 Aralık Cumartesi akşamı Mavi Salon’un sahnesi çocuklara ve gençlere ait. Cumhurbaşkanlığı Çoksesli Çocuk ve Gençlik Koroları, Devlet Opera ve Bale Koordinasyon Merkezi’yle hazırladığı yeni yıl konseri için Mavi Salon’a çıkıyor. Başlangıç saati 20.00. 27 Kasım tarihli duyuruda konserin halka açık olduğu belirtiliyor. Bilet ve rezervasyon ayrıntıları ise henüz açıklanmış değil.</p>\n<h2>Korolar sahnede, piyanoda üç isim</h2>\n<p>Emine Ferit ve Erkan Dağlı’nın yönettiği korolara piyanoda Esra Poyrazoğlu Alpan, Demet Alkan ve Gözdem İlkay eşlik edecek. Sermin Dikmen Töre ve Tuğrul Enver Töre solist. Dans ve koreografi Petek İnanç ile Kerem Ünal İnanç’a ait. İlk duyuruda üç piyanist de eşlik kadrosunda geçiyor. Dolayısıyla konser duyurusunu bir piyano resitali ya da yalnızca bir dans gösterisi ararken görenler için formatı baştan bilmek işe yarar. Eser sırası açıklanmadığı için solistlerin, koronun ve dansçıların hangi parçalarda bir araya geleceği şimdilik belli değil.</p>\n<p>Çoksesli bir koroyu ilk kez dinleyecekseniz, aynı anda iki ayrı ezgiye kulak vermek konseri daha ilginç kılabilir. İlk başta kulağa en net gelen hattı takip edin. Sonra dikkatinizi gerideki seslere kaydırın. Bir grup ezgiyi sürdürürken bir başkasının bambaşka notalar tuttuğunu fark edersiniz. Dinlerken piyanonun ne zaman koroya eşlik ettiğini, ne zaman kendi başına duyulduğunu seçmeye çalışmak da özellikle çocuklarla paylaşılabilecek küçük bir oyun.</p>\n<p>Mavi Salon’da yakın zamanda Cumhurbaşkanlığı Senfoni Orkestrası’nın <a href=\"/haber/kktc-cso-11-yil-konseri-lefkosa-2026\">11. yıl konseri</a> vardı. Aralık buluşmasının farkı sahneyi kimin dolduracağı. Çocuk ve gençlik korolarının yanında dansçıların da kadroda olması, aynı salonda orkestra konserinden farklı bir akşam izleyeceğimiz anlamına geliyor.</p>\n<h2>Salona gitmeden önce neyi kontrol etmeli?</h2>\n<p>“Halka açık” ifadesi kendi başına ücretsiz giriş ya da rezervasyonsuz oturma anlamına gelmiyor. Duyuruda ücret, koltuk düzeni ve kapı açılış saati yok. Konser günü yaklaşırken düzenleyicinin güncel duyurusuna bakın. Özellikle küçük çocukla gidecekseniz 20.00 başlangıcına göre dönüşü planlayabilmek için programın süresini, ara olup olmadığını ve varsa yaş koşulunu sormak işe yarar.</p>\n<p>Bu tarih için plan yapanların not edeceği yer <strong>Cumhurbaşkanlığı Mavi Salon, Lefkoşa</strong>. Kuzey ve güneydeki diğer aralık planları için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> göz atabilirsiniz.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://cb.gov.ct.tr/tr/basin/haberler/cumhurbaskanligi-coksesli-korolari-ve-devlet-opera-ve-bale-koordinasyon-merkezi-kktcdob-yeni-yil-konseri-duzenliyor\">KKTC Cumhurbaşkanlığı’nın 27 Kasım tarihli konser duyurusu</a></li><li><a href=\"https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/15878\">Radyo Güven ve TAK’ın program haberi</a></li></ul>\n<p><em>Kapak konser için hazırlanan temsili bir illüstrasyondur.</em></p>"
}),
  editorial({
    "seo_title": "Larnaka Bozmas Noel Pazarı 2026 | Tarih ve Atölyeler",
    "cover_alt": "Bir taş boyayan eller, ahşap dilimlerinden süsler ve el yapımı küpelerle temsili Bozmas atölyesi",
    "slug": "larnaka-bozmas-noel-pazari-2026",
    "title": "Larnaka’da Bozmas pazarı ve el işi atölyeleri",
    "excerpt": "Larnaka’daki Bozmas Noel Pazarı 5 ve 12 Aralık’ta 10.00–14.00 arasında açık. Giriş ücretsiz, mini el işi atölyeleri kişi başı 10 avro.",
    "category": "Kültür",
    "published_at": "2026-11-30T09:00:44+02:00",
    "updated_at": "2026-11-30T09:58:35+02:00",
    "cover_image": "/editorial/2026-11-30/larnaka-bozmas-noel-pazari-2026.webp",
    "original_source_url": "https://boz.art/bozmas",
    "content": "<p>Larnaka’da cumartesi sabahı bir taşın üzerine desen çizerek geçebilir. Bozart Creative Space’in kapalı Noel pazarı Bozmas, kasım sonundaki ilk buluşmanın ardından <strong>5 ve 12 Aralık 2026</strong> tarihlerinde yeniden kuruluyor. İki gün de saatler aynı. Tezgâhlar 10.00’da açılıyor, 14.00’te kapanıyor. Giriş ücretsiz. Mini atölyeye oturmak isterseniz kişi başı 10 avro ödüyorsunuz.</p>\n<h2>Bozmas’ta neler var?</h2>\n<p>Küçük bir hediye arıyorsanız el yapımı takılar, yılbaşı süsleri ve yerel üreticilerin getirdiği objeler tezgâhlarda olacak. Organizatör, stantların iki cumartesi arasında değişebileceğini söylüyor. 5 Aralık’ta bir üreticiye rastlamanız, 12 Aralık’ta onu aynı yerde bulacağınız anlamına gelmiyor. Özellikle bir tasarımcının işi için yola çıkacaksanız Bozart’ın o haftaki duyurusuna bakmak daha güvenli.</p>\n<p>Kısa atölyeler işin en eğlenceli tarafı. Açıklanan örnekler arasında taş boyama, ahşap diliminden ağaç süsü ve yılbaşı temalı küpe yapımı var. Çizim yapmaya alışık değilseniz de taş boyama masasına oturabilirsiniz. Elinize bir taş alıp birkaç renk seçmek yeterli bir başlangıç. Daha somut bir hediye peşindeyseniz ahşap süs ya da küpe masası ilginizi çekebilir. Atölyelerin gün içindeki saatleri her cumartesiden önce açıklanıyor ve yer sayısı sınırlı. Aklınıza bir çalışma yattıysa seçtiğiniz günün akışını önceden kontrol edin.</p>\n<p>Pazarda tatlı tezgâhı da var. Bozart, vegan ve glutensiz seçenekler duyuruyor. Belirli bir içerikten kaçınmanız gerekiyorsa ürünün içeriğini tezgâhtaki kişiye sormak en doğru bilgiye ulaşmanın yolu. Tezgâhlarda malzemeyi ve işi yapan kişiyi bir arada görmek, özellikle takı veya ahşap bir parça alacaksanız ilginç olabilir. Nasıl yapıldığını ve evde nasıl saklanacağını doğrudan üreticiden öğrenebilirsiniz.</p>\n<h2>Larnaka’da nereye gitmeli?</h2>\n<p>Adres <strong>Bozart Creative Space, Golgon Sokağı 10, Larnaka</strong>. Burası açık havaya kurulan bir meydan pazarı değil, atölyenin kendi kapalı mekânı. Yağmur ihtimali planı değiştirmiyor. Düzenleyici çevrede ücretsiz sokak parkı bulunduğunu belirtiyor. Haritaya sokak adını girmek, Larnaka’daki diğer Noel etkinlikleriyle karıştırmamak için en kolay yol.</p>\n<p>Tezgâhlara uğramakla yetinecekseniz dört saatlik açılış aralığı içinde size uyan bir saat seçebilirsiniz. Bir şey üretmeye niyetliyseniz önce atölyenin saatine karar verin, tezgâhları ona göre gezin. 28 Kasım’daki ilk pazar geride kaldı. Aralık’ta kalan iki tarih de cumartesiye denk geliyor ve öğleden sonra 14.00’te bitiyor.</p>\n<p>Adada hediye dükkânlarının ötesinde kimlerin ne ürettiğini merak ediyorsanız <a href=\"/haber/kibris-el-isleri-lefkara-sepet-ve-oruculuk\">Kıbrıs el işi rehberimiz</a> Lefkara işi ve sepet örücülüğüne uzanıyor. Aynı hafta sonu başka bir plan da arıyorsanız <a href=\"/etkinlikler\">Kıbrıs etkinlik takviminde</a> kuzey ve güney için güncel seçenekler var.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://boz.art/bozmas\">Bozart Creative Space’in pazar programı ve adresi</a></li><li><a href=\"https://boz.art/events\">Bozart’ın atölye takvimi</a></li></ul>\n<p><em>Kapak Bozmas’taki el işi fikrini anlatan temsili bir illüstrasyondur.</em></p>"
}),
  editorial({
    "seo_title": "Limasol Rialto Caz Festivali 2026 | Program ve Bilet",
    "cover_alt": "Temsili bir tiyatro sahnesinde sıcak ışık altında kontrbas, saksofon ve piyano",
    "slug": "limasol-rialto-caz-festivali-2026",
    "title": "Limasol’da üç gecelik caz programı, Rialto’dan ART STUDIO 55’e",
    "excerpt": "4–6 Aralık 2026’da Limasol Rialto’da sekiz caz topluluğu sahneye çıkıyor. Gün gün program, bilet fiyatları, erişim ve ART STUDIO 55 buluşmaları.",
    "category": "Kültür",
    "published_at": "2026-11-30T09:00:44+02:00",
    "updated_at": "2026-11-30T09:58:35+02:00",
    "cover_image": "/editorial/2026-11-30/limasol-rialto-caz-festivali-2026.webp",
    "original_source_url": "https://www.rialto.com.cy/post/13th-cyprus-jazz-world-music-showcase",
    "content": "<p>Limasol’da caz için tek geceniz varsa, karar vermek için bilet fiyatından önce programa bakın. <strong>4–6 Aralık 2026</strong> tarihlerindeki Cyprus Jazz &amp; World Music Showcase’in cuma gecesinde Kıbrıs ezgileri ve rebetiko var. Cumartesi programı gitara, funk’a ve ritme yaslanıyor. Pazar gecesinde ise Kıbrıslı basçı Cahit Kutrafalı’nın yer aldığı Unity üçlüsünü ve Afro-Küba ritimleriyle çalışan Macumba’yı aynı salonda dinlemek mümkün.</p>\n<p>Sekiz topluluğun sahne alacağı festivalin ana konserleri Limasol’daki Rialto Tiyatrosu’nda üç akşam da <strong>19.30’da</strong> başlıyor. Tiyatro programı kapanınca ART STUDIO 55’teki doğaçlama buluşmasına geçiliyor. Takvimde üç gece için de bu ikinci durak var.</p>\n<h2>Rialto’da hangi geceyi seçmeli?</h2>\n<p><strong>4 Aralık Cuma.</strong> Gandalfinis yeni şarkılar ve enstrümantal parçalarla açıyor. Bunu Alexandros Adam Group izliyor. Gitarist Adam’ın bestelerinde Yunan ve Kıbrıs halk müziği ile rebetikonun izi var. Örneğin “Sorrow”, zeybekiko ritminden yola çıkıyor. Beşlide Delaram Kafashzadeh’in sesi, söz söylemek yerine zaman zaman bir enstrüman gibi melodinin içine giriyor. Halk ezgisiyle doğaçlama arasındaki geçiş geceyi seçmek için başlı başına bir neden.</p>\n<p><strong>5 Aralık Cumartesi.</strong> Ermis Michail Quartet, Chunky Funky ve Fuzz Bus peş peşe çalacak. Ermis Michail’in gitar, kontrbas ve davul üçlüsüne bu konser için Marios Charalambous saksofonla katılıyor. Michail ve davulcu Omiros Miltiadous, gecenin ilerleyen bölümünde Fuzz Bus kadrosunda da var. Aynı müzisyenleri önce dörtlünün içinde, sonra rock, funk ve soul’a daha yakın bir toplulukla dinleyebileceksiniz.</p>\n<p><strong>6 Aralık Pazar.</strong> The Charis Ioannou Quartet’in ardından Christos Yerolatsitis piyanoda, Cahit Kutrafalı elektrik basta ve Stelios Xydias davulda Unity ile sahneye çıkacak. Üçlü, Yerolatsitis’in bu kadro için yazdığı yeni besteleri çalacak. Kapanış Macumba’nın. Dörtlü, ikinci albümü için hazırladığı bestelerde trompet ve klavyeye Afro-Küba ve Karayip ritimleriyle karşılık veriyor.</p>\n<h2>Bilet, gişe ve salona erişim</h2>\n<p>Rialto’nun açıkladığı tek akşam biletleri <strong>10 veya 8 avro</strong>. Üç gecelik festival kartı 20 avro. Gişe hafta içi 10.00–15.00 arasında açık. Profesyonel müzisyenler ile müzik bölümü ve müzik okulu öğrencilerine ücretsiz giriş duyuruldu. Bu gruptaysanız yerinizi nasıl ayıracağınızı gişeden teyit edin.</p>\n<p>Rialto, şehir merkezindeki Kahramanlar Meydanı’nda. Tiyatronun ziyaret sayfasında ana giriş rampası, engelli park alanı ve ayrılmış tekerlekli sandalye yerleri listeleniyor. Belirli bir yer gerekiyorsa bilet almadan önce tiyatroyla görüşebilirsiniz. Ana salondan sonra ART STUDIO 55’e geçmeyi planlayanlar doğaçlama buluşmasına ait ayrıntıları festival programına bakarak teyit edebilir.</p>\n<p>Bu festivalin adındaki “showcase” nereden geliyor? Seyirci için üç gecelik konser programı, müzisyenler içinse adadaki çalışmalarını yurt dışından gelen festival temsilcilerine duyurabilecekleri bir buluşma. Ana etkinlikten önce 21 Kasım’da Soulful Groove Collective, Lemba Kültür Köyü’nde çaldı. Limasol’daki üç gece bu açılışın ardından geliyor. Aynı tiyatrodaki başka bir sahne programını hatırlamak için <a href=\"/haber/limasol-flash-festival-2026\">Flash Festival yazısına</a>, ada genelindeki planlar için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> göz atabilirsiniz.</p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.rialto.com.cy/post/13th-cyprus-jazz-world-music-showcase\">Rialto Tiyatrosu’nun gün gün programı</a></li><li><a href=\"https://www.cyprusjazzworldmusicshowcase.com/edition2026\">Festivalin sanatçı profilleri ve 2026 programı</a></li><li><a href=\"https://rialto.interticket.com/program/cyprus-jazz-and-world-music-showcase-2026-3541\">Rialto’nun bilet sayfası</a></li><li><a href=\"https://www.rialto.com.cy/visit\">Rialto’nun ulaşım ve erişim bilgileri</a></li></ul>\n<p><em>Kapak festival için hazırlanan temsili bir illüstrasyondur.</em></p>"
}),
  editorial({
    "seo_title": "Lefkoşa’da Ambrosia Mağarası: Tarihler, Saat ve Bilet Bilgisi",
    "cover_alt": "Küçük bir kukla sahnesinde fener taşıyan bez kukla ve yeşil perde, Lefkoşa’daki oyunu temsil eden illüstrasyon",
    "slug": "lefkosa-ambrosia-magarasi-kukla-tiyatrosu-2026",
    "title": "Lefkoşa’da Ambrosia Mağarası Kukla Tiyatrosu 20 Aralık’a Kadar",
    "excerpt": "CAPA’nın ilk prodüksiyonu Ambrosia Mağarası, Agios Dometios’ta 29 Kasım’dan 20 Aralık’a dek pazar günleri sahneleniyor. İşte saat, salon, yaş ve bilet bilgileri.",
    "category": "Kültür",
    "published_at": "2026-11-28T13:01:17+02:00",
    "cover_image": "/editorial/2026-11-28/lefkosa-ambrosia-magarasi-kukla-tiyatrosu-2026.webp",
    "original_source_url": "https://soldout.com.cy/el/event/i-spilia-tis-ambrosias-2026",
    "content": "<p>Çocuklarla pazar sabahını canlı bir sahne deneyimine ayırmak isteyenler için Lefkoşa’da birkaç haftaya yayılan bir seçenek var. CAPA’nın (Cyprus Academy of Puppetry Arts) ilk prodüksiyonu olarak duyurulan <em>Ambrosia Mağarası</em>, Güney Lefkoşa’daki Agios Dometios Eski Belediye Binası’nın “Kostas Montis” Salonu’nda sahneleniyor. Yaklaşan seanslar 29 Kasım ile 6, 13 ve 20 Aralık pazar günleri saat 11.30’da başlayacak.</p><h2>Salon, yaş grubu ve bilet bilgisi</h2><p>Resmî bilet sayfasındaki programa göre oyun yaklaşık 55 dakika sürüyor ve beş ile 12 yaş arasındaki çocuklara hitap ediyor. Oyun Yunanca sahneleniyor. Farklı yaşlardan çocuklarla gidecek aileler, bilet almadan önce hem oyun dilini hem de açıklanan yaş aralığını göz önünde bulundurabilir. Genel giriş €12, engelli izleyiciler için €6 olarak listeleniyor. Biletlerin güncel satış durumu ve varsa koltuk seçenekleri SoldOut üzerinden görülebilir.</p><p>Kısa süreli format, günü bütünüyle bir etkinliğe ayırmak istemeyen aileler için pratik olabilir. Ancak önerilen yaş aralığı beşten başlıyor; daha küçük kardeşlerin salona kabulü veya indirimli çocuk bileti için kaynaklarda ayrıca bir koşul yayımlanmıyor. Grup hâlinde gidilecekse bilet alma aşamasında yaş ve oturma düzenini doğrudan satış kanalıyla netleştirmek gerekir.</p><p>Salonun açık adresi Vasileos Pavlou 15, Agios Dometios, 2360 Lefkoşa. Aynı mekânda her pazar aynı başlangıç saati verilmesi, ailelerin gün planını kısa bir tiyatro durağı çevresinde kurmasını kolaylaştırıyor. Yine de trafik, giriş saati ve erişilebilirlik gibi pratik ayrıntılar kaynaklarda ayrıca açıklanmış değil; organizatörün güncel duyurusu son karar noktası olmalı.</p><h2>Bir masalın sahneye taşınan tarafı</h2><p>Yerel kültür gazetesi Philenews, eserin yönetmeni Orestis Sofokleous ile yaptığı söyleşide yapımın CAPA’nın ilk çalışması olduğunu aktarıyor. Bilet sayfasında da el yapımı kuklaların kullanıldığı; dostluk, umut, barış ve çevre eksenindeki bir hikâyenin öne çıktığı belirtiliyor. El yapımı kuklaların öne çıkması, sahne sanatlarıyla yeni tanışan çocuklar için oyunun ayrı bir merak konusu. Oyun sonrası çocuklara hangi kuklayı hatırladıklarını sormak, hikâye üzerine sohbeti başlatmanın basit bir yolu.</p><p>Çocuk odaklı sahne etkinlikleriyle ilgilenenler, Ugavole’deki <a href=\"/haber/lefkosa-jungle-book-aile-konseri\">Lefkoşa Jungle Book aile konseri haberimize</a> de göz atabilir. O içerik farklı ve tamamlanmış bir programı anlatıyor; buradaki kukla tiyatrosu içinse 29 Kasım–20 Aralık arasındaki pazar seansları geçerli.</p><h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://soldout.com.cy/el/event/i-spilia-tis-ambrosias-2026\" target=\"_blank\" rel=\"noopener noreferrer\">SoldOut: tarih, saat, salon, yaş grubu ve ücretler</a></li><li><a href=\"https://www.philenews.com/politismos/article/1797909/orestis-sofokleous-kathe-neo-egchirima-trefi-tin-akoresti-periergia-mou-gia-ti-zoi/\" target=\"_blank\" rel=\"noopener noreferrer\">Philenews, 22 Kasım 2026: CAPA ve ilk prodüksiyon söyleşisi</a></li><li><a href=\"https://cypruseventsmap.com/events/the-cave-of-ambrosia-the-first-production-of-the-new-cyprus/\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Events Map, 27 Kasım 2026 kontrolü: etkinlik takvimi</a></li></ul><p><em>Kapak, Ugavole için üretilmiş temsili bir kukla sahnesi illüstrasyonudur.</em></p>"
}),
  editorial({
    "seo_title": "Agros Noel Köyü 2026: 5–6 Aralık Programı ve Saatleri",
    "cover_alt": "Agros Noel Köyü’nü temsilen dağ köyü meydanında ahşap kulübeler, stilize pembe gül yaprakları ve sıcak ışıklar",
    "slug": "agros-noel-koyu-5-6-aralik-2026-program-saatleri",
    "title": "Agros Noel Köyü 5–6 Aralık: Kaouras Meydanı’nda Program ve Saatler",
    "excerpt": "Agros Noel Köyü’nde 5–6 Aralık programı Kaouras Meydanı’nda dans, çocuk etkinlikleri ve akşam canlı müzikle devam ediyor.",
    "category": "Kültür",
    "published_at": "2026-11-28T13:01:17+02:00",
    "cover_image": "/editorial/2026-11-28/agros-noel-koyu-5-6-aralik-2026-program-saatleri.webp",
    "original_source_url": "https://agros.org.cy/%CF%80%CF%81%CF%8C%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1-%CF%87%CF%81%CE%B9%CF%83%CF%84%CE%BF%CF%85%CE%B3%CE%B5%CE%BD%CE%BD%CE%B9%CE%AC%CF%84%CE%B9%CE%BA%CE%BF%CF%85-%CF%87%CF%89%CF%81%CE%AF%CE%BF%CF%85/",
    "content": "<p>Limasol bölgesindeki <strong>Agros Noel Köyü</strong>, 5–6 Aralık hafta sonunda Kaouras Meydanı’nda dans gösterilerini, çocuk etkinliklerini ve canlı müziği bir araya getiriyor. Her iki gün de ilk gösteri saat 11.00’de. Sabah gelenler dansı izleyebilir, akşamüstü uğrayanlar ise 17.00’de başlayan müzik programına yetişebilir. Noel köyünün sezonu 6 Ocak 2027’ye kadar sürüyor. İşte Aralık ayının ilk hafta sonunda meydanda düzenlenecek etkinlikler ve açıklanan saatleri.</p>\n<h2>5 Aralık Cumartesi: öğleden sonra müzikle tamamlanıyor</h2>\n<p>Cumartesi, Agros Youth Club’ın dans gösterisiyle 11.00–11.30 arasında başlıyor. Ardından 11.30–14.30 saatlerinde yüz boyama ve maskot etkinliği var. Akşamın müzik bölümü 17.00–19.00 arasında Stephanos Hadjiyorkas ile Zenonas Papaphilippou’nun sahnesiyle Kaouras Meydanı’nda. Bu saatler, kısa bir köy yürüyüşüyle öğle programını; meydandaki canlı müzikle de akşamı birleştirmek isteyen aileler için işe yarar bir çerçeve sunuyor.</p>\n<h2>6 Aralık Pazar: çocuk etkinlikleri ve Duo Celeste</h2>\n<p>Pazar günü Xenia Tsolaki Dance School’un gösterisi saat 11.00’de başlıyor. “Play with us” ekibinin yüz boyama ve balon çalışmaları 12.00–14.00 arasında planlanmış. Günün son etkinliği, Duo Celeste’in 17.00–19.00 arasındaki Noel şarkıları programı. Bu nedenle gün ortasında çocuk etkinliği, akşamüstünde müzik isteyenler için iki ayrı zaman aralığı var; tek bir etkinliğe yetişmek isteyenler bütün günü meydanda geçirmek zorunda değil.</p>\n<h2>Agros’a özgü pembe gül teması</h2>\n<p>Agros Community Board’un programında köyün Noel kimliği “Santa Claus of Roses” başlığıyla kuruluyor. Check In Cyprus’un 27 Kasım tarihli yerel haberi de pembe gülün, Agros’un gül yetiştiriciliği ve yerel ürün geleneğine gönderme yaptığını aktarıyor. Bu ayrıntı, etkinliği sıradan bir ışıklandırma programından ayırıyor: meydandaki programın yanında yerel ürünler, geleneksel tatlar ve el işi stantları da sezonun parçası.</p>\n<p>Organizatörün resmî programı etkinlikleri Kaouras Meydanı için listeliyor. Ulaşım, park, stant fiyatları veya atölye rezervasyonları için doğrulanmış ayrıntı bulunmadığından, yola çıkmadan önce Agros Community Board’un güncel duyurusunu kontrol etmek iyi olur. Adadaki diğer resmî durakları karşılaştırmak isteyenler, <a href=\"/haber/kibris-noel-koyleri-2026-takvimi\">Kıbrıs’ın dokuz Noel köyü rehberine</a> de bakabilir; bu sayfa ise Agros’taki 5–6 Aralık programının pratik notudur.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://agros.org.cy/%CF%80%CF%81%CF%8C%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1-%CF%87%CF%81%CE%B9%CF%83%CF%84%CE%BF%CF%85%CE%B3%CE%B5%CE%BD%CE%BD%CE%B9%CE%AC%CF%84%CE%B9%CE%BA%CE%BF%CF%85-%CF%87%CF%89%CF%81%CE%AF%CE%BF%CF%85/\" target=\"_blank\" rel=\"noopener noreferrer\">Agros Community Board: resmî etkinlik ve atölye programı</a></li><li><a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/11/AGROS-BROCHURE-2026-ENG.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Visit Cyprus: Agros 2026–2027 saatli programı</a></li><li><a href=\"https://www.checkincyprus.com/article/90626/khristougenniatiko-khorio-agrou-o-agios-basiles-ton-triantaphullon/\" target=\"_blank\" rel=\"noopener noreferrer\">Check In Cyprus, 27 Kasım 2026: gül teması ve sezon bilgisi</a></li></ul><p><em>Kapak, Agros’un gül temasından esinlenerek Ugavole için üretilmiş temsili bir illüstrasyondur.</em></p>"
}),
  editorial({
    "seo_title": "Near East Bank Klasik Otomobil Rallisi 2026",
    "cover_alt": "Klasik otomobil rallisini temsilen taş duvarlı Kıbrıs yolunda krem renkli klasik otomobil",
    "slug": "near-east-bank-klasik-otomobil-rallisi-2026",
    "title": "Klasik Otomobiller Lefkoşa’dan Gazimağusa’ya Uzanan Rallide",
    "excerpt": "Near East Bank Klasik Otomobil Rallisi, 28–29 Kasım 2026’da düzenleniyor. İlk gün startı YDÜ kampüsünde, ikinci gün başlangıcı Mimoza Beach Hotel önünde.",
    "category": "Yaşam",
    "published_at": "2026-11-28T09:44:14+02:00",
    "cover_image": "/editorial/2026-11-28/near-east-bank-klasik-otomobil-rallisi-2026.webp",
    "original_source_url": "https://tak.gov.ct.tr/public/index.php/haber-detay/ktkod-near-east-bank-klasik-otomobil-rallisi-28-29-kasimda-1",
    "content": "<p>Klasik otomobiller için açıklanan iki günlük hafta sonu programı, Lefkoşa’daki bir başlangıç noktasını Gazimağusa’daki konaklamayla buluşturuyor. Kıbrıs Türk Klasik Otomobil Derneği’nin (KTKOD) düzenlediği Near East Bank Klasik Otomobil Rallisi, 28–29 Kasım 2026 tarihlerinde gerçekleşecek. Türk Ajansı Kıbrıs ve Haber Kıbrıs’ın 26 Kasım tarihli duyurularına göre ilk günün startı, Yakın Doğu Üniversitesi kampüsündeki İkas Süpermarket önünden saat 10.00’da verilecek.</p><h2>İlk gün Lefkoşa’dan, ikinci gün Gazimağusa’dan</h2><p>Programda ekiplerin 28 Kasım sabahı saat 09.00’dan itibaren NEU Event Park’ta toplanması öngörülüyor. Bu buluşmanın ardından verilecek starttan sonra etapların tamamlanması ve günün sonunda Gazimağusa’daki Mimoza Beach Hotel’e ulaşılması planlanıyor. İkinci günün başlangıcı ise 29 Kasım Pazar saat 10.00 için aynı otelin önü olarak açıklandı. Duyurular, güzergâhın ayrıntılı haritasını ya da etapların bitiş saatini paylaşmıyor; bu yüzden belirli bir yola veya zaman aralığına ilişkin ek bilgi vermiyoruz.</p><h2>Ralli takvimini doğru okumak</h2><p>Etkinlik, 2026 Klasik Otomobil Ralli Şampiyonası’nın bir ayağı. Derneğin duyurusu iki günlük programı katılımcı ekiplerin hazırlığı, etaplar ve konaklama üzerinden anlatıyor. Cumartesi ve pazar için aynı başlangıç saatini görenlerin özellikle mekâna dikkat etmesi gerekiyor. Cumartesi adresi üniversite kampüsü, pazar adresi ise Gazimağusa’daki otel önü. Araçları görmek için gitmeyi düşünenler, izleyicilere açık noktaları ve katılım koşullarını organizatöre sorabilir.</p><p>Yerel haberler bu buluşmayı sezonun en uzun rallisi olarak duyurdu. İki güne yayılması, hafta sonu programını tek bir şehirle sınırlamıyor. Başlangıçların ikisi de sabah saatinde, ancak duyuruda etapların tamamı için seyirciye yönelik bir takvim yok. Uğramayı düşünenler için en işe yarar bilgiler iki start saati ve adresler. Bir ekip ya da araç listesini arayanların Kıbrıs Türk Klasik Otomobil Derneği’nin son duyurularını takip etmesi gerekiyor.</p><p>Klasik otomobil merakı, rallinin yanı sıra araçların yan yana sergilendiği buluşmalarda da kendini gösteriyor. Bir otomobili yolda görmenin merakı başka, kaportası ve iç mekânındaki ayrıntılara yakından bakmanın keyfi başka. Ugavole’de daha önce yayımlanan <a href=\"/haber/lefkosa-boyz-stuff-show-2026\">Lefkoşa Boyz Stuff Show haberimiz</a> ise farklı ve tamamlanmış bir etkinliği anlatıyor; otomobil merakının adadaki başka bir durağına bakmak için kullanılabilir.</p><h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://tak.gov.ct.tr/public/index.php/haber-detay/ktkod-near-east-bank-klasik-otomobil-rallisi-28-29-kasimda-1\" rel=\"noopener noreferrer\" target=\"_blank\">Türk Ajansı Kıbrıs, 26 Kasım 2026: ralli duyurusu</a></li><li><a href=\"https://haberkibris.com/ktkod-yilin-en-uzun-rallisine-hazir-1753-2026-11-26.html\" rel=\"noopener noreferrer\" target=\"_blank\">Haber Kıbrıs, 26 Kasım 2026: program ve başlangıç saatleri</a></li><li><a href=\"https://damalibayrak.net/klasik-otomobiller-iki-gunluk-buyuk-ralli-icin-yola-cikiyor/\" target=\"_blank\" rel=\"noopener noreferrer\">Damalı Bayrak, 27 Kasım: iki günlük ralli programı</a></li></ul><p><em>Kapak, ImageGen ile hazırlanmış temsilî bir editoryal illüstrasyondur; gerçek aracı, plakayı, rotayı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Heritage Reimagined: Lefkoşa’da Ortak Miras Sergisi",
    "cover_alt": "Heritage Reimagined sergisini temsilen taş kemerli bir galeride turuncu ve turkuaz soyut eserler",
    "slug": "lefkosa-heritage-reimagined-ortak-miras-sergisi-2026",
    "title": "Ortak Miras, Yeni Bakışlar: Lefkoşa’da Heritage Reimagined",
    "excerpt": "Heritage Reimagined, Lefkoşa’da 30 Kasım’a kadar 45’ten fazla sanatçı ve 100’den fazla eserle Kıbrıs’ın ortak mirasına çağdaş yorumlar getiriyor.",
    "category": "Kültür",
    "published_at": "2026-11-28T09:44:14+02:00",
    "cover_image": "/editorial/2026-11-28/lefkosa-heritage-reimagined-ortak-miras-sergisi-2026.webp",
    "original_source_url": "https://www.undp.org/cyprus/press-releases/heritage-reimagined-art-inspired-shared-cultural-heritage-cyprus",
    "content": "<p>Bir anıtın taşına, eski bir pazarın duvarına ya da ortak hafızada yer eden bir mekâna bugün nasıl bakılır? Lefkoşa’daki <strong>Heritage Reimagined</strong> sergisi bu soruyu çağdaş sanat üzerinden açıyor. Pallouriotissa Eski Pazar’da 27 Kasım’da açılması duyurulan sergi, 30 Kasım 2026’ya kadar ziyaret edilebilecek. Kıbrıslı Rum ve Kıbrıslı Türk 45’ten fazla sanatçının 100’den fazla özgün eseri, adanın ortak kültürel mirasından yola çıkıyor.</p>\n<h2>Bir anıt, birden çok yorum</h2>\n<p>Etkinliğin çıkış noktası, Technical Committee on Cultural Heritage’ın koruma projelerinde yer alan anıtların yanı sıra Kıbrıs’ın ortak mekânları, hatıraları ve kültürel göndermeleri. Resmî duyuruya göre bazı sanatçılar aynı anıtı kaynak alıyor; aynı yapıya farklı tekniklerle ve farklı ayrıntılardan yaklaşıyorlar. Bu, sergiyi yalnız geçmişe bakılan bir vitrin olmaktan çıkarıp hafıza ile güncel üretim arasındaki ilişkiyi düşünmeye açıyor.</p>\n<p>İzleyici için ilginç olan, aynı yerin farklı teknikler ve anlatılarla nasıl değiştiğini karşılaştırmak olabilir. Bu nedenle tek tek eserlere bakmak kadar aralarındaki benzerlikleri ve ayrımları izlemek de anlamlı bir yaklaşım sunuyor.</p>\n<p>Sergi, Technical Committee on Cultural Heritage ile Art Studio Nicholas Panayi işbirliğinde hazırlandı. Avrupa Birliği tarafından finanse edilen projenin uygulamasını Birleşmiş Milletler Kalkınma Programı (UNDP) yürütüyor. Açılış programında komitenin iki eş başkanı, AB ve UNDP temsilcilerinin konuşmaları ile kısa bir görsel sunum ve sanat programı planlandı. Bu çerçeve, eserlerin arkasındaki koruma çalışmalarını da izleyiciyle buluşturuyor.</p>\n<h2>Sanattan çevreye uzanan küçük bir iz</h2>\n<p>Resmî duyuruda, eserlerden elde edilecek gelirin seçili kültürel miras alanlarındaki ağaç dikim çalışmalarına destek vermesinin öngörüldüğü belirtiliyor. Eserlerin ayrıca komitenin hazırlayacağı yayın, takvim veya kartpostal seçkisinde yer alması planlanıyor. Bu iki adım, serginin dört günlük buluşmanın ötesinde dolaşıma girmesini hedefliyor; ancak hangi alanlarda ağaç dikileceği ve seçkinin yayın takvimi henüz açıklanmış değil.</p>\n<h2>Hafta sonu için ziyaret notu</h2>\n<p>AlphaNews’in 26 Kasım tarihli etkinlik bilgisinde, 28–30 Kasım için ziyaret saatleri 11.00–13.00 ve 16.00–21.00 olarak yer alıyor. Ücret veya rezervasyon bilgisi resmî duyuruda bulunmadığından, yola çıkmadan önce organizatörün güncel kanallarını kontrol etmek iyi olur. Serginin Lefkoşa suriçindeki Türk Kıbrıslı bir mekânda ikinci kez gösterilmesi de planlanıyor; yer ve tarih daha sonra açıklanacak. Şehirdeki farklı güncel sanat girişimlerini takip etmek isteyenler, <a href=\"/haber/lefkosa-arty-art-space-acilisi\">Arty Art Space’in Lefkoşa’daki açılışına</a> ilişkin haberimize de bakabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://www.undp.org/cyprus/press-releases/heritage-reimagined-art-inspired-shared-cultural-heritage-cyprus\" target=\"_blank\" rel=\"noopener noreferrer\">UNDP Kıbrıs, 26 Kasım 2026: resmî duyuru</a></li><li><a href=\"https://en.alphanews.live/politismos/heritage-reimagined-cypruss-shared-heritage-through-the-eyes-of-45-greek-cypriot-and-turkish-cypriot-artists/\" target=\"_blank\" rel=\"noopener noreferrer\">AlphaNews, 26 Kasım 2026: etkinlik ve ziyaret saatleri</a></li></ul><p><em>Kapak, ImageGen ile hazırlanmış temsilî bir editoryal illüstrasyondur; gerçek eserleri, sanatçıları veya sergi mekânını göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Limasol’da Noel Ağacı Işıklandırması ve Konser",
    "cover_alt": "Limasol’daki Noel programını temsilen bir üflemeli çalgı ve meydanda ışıklı çam ağacı",
    "slug": "limasol-noel-agaci-isiklandirmasi-2026",
    "title": "Limasol’da Noel Ağacı Töreni Koroyla Başlıyor",
    "excerpt": "Limasol’da 28 Kasım’da gençlik korosu, orkestra ve ücretsiz konser Grigoris Afxentiou Meydanı’nda buluşuyor. Ağacın ışıkları saat 18.00’de yanacak.",
    "category": "Yaşam",
    "published_at": "2026-11-28T09:44:14+02:00",
    "cover_image": "/editorial/2026-11-28/limasol-noel-agaci-isiklandirmasi-2026.webp",
    "original_source_url": "https://www.limassol.org.cy/en/event/%CF%86%CF%89%CF%84%CE%B1%CE%B3%CF%8E%CE%B3%CE%B7%CF%83%CE%B7-%CF%84%CE%BF%CF%85-%CF%87%CF%81%CE%B9%CF%83%CF%84%CE%BF%CF%85%CE%B3%CE%B5%CE%BD%CE%BD%CE%B9%CE%AC%CF%84%CE%B9%CE%BA%CE%BF%CF%85-%CE%B4%CE%AD%CE%BD%CF%84%CF%81%CE%BF%CF%85-%CE%B4%CE%AE%CE%BC%CE%BF%CF%85-%CE%BB%CE%B5%CE%BC%CE%B5%CF%83%CE%BF%CF%8D",
    "content": "<p>Limasol’da Noel ağacının ışıkları yanmadan önce meydanı genç müzisyenler dolduracak. Belediye, 28 Kasım 2026 Cumartesi günü <strong>Grigoris Afxentiou Meydanı</strong>’nda çocuk atölyesi, koro, dans ve konseri bir araya getiren bir program hazırladı. Ağaç saat 18.00’de ışıklandırılacak. Müzik ise bir buçuk saat önce başlayıp törenden sonra da devam edecek. Meydandaki belediye programına katılım ücretsiz.</p>\n<h2>İlk sahne genç müzisyenlerin</h2>\n<p>Saat 16.30’da belediye filarmoni topluluğunun gençlik orkestrası ile Papadakio Belediye Konservatuvarı Gençlik Korosu aynı sahneyi paylaşacak. Saat 17.30’da belediye filarmonisi, Sofia Manousaki ve Diastasi Kültür Topluluğu ile programı sürdürecek. Meydana yalnızca ağacın aydınlanışını izlemek için gelenler 18.00’i not edebilir. Koroyu da dinlemek isteyenler için belediyenin programına göre bir saatten daha uzun bir müzik bölümü var.</p>\n<p>Saat 18.00’de Belediye Başkanı Yiannis Armeftis ve belediye meclisi üyeleri ağacın ışıklarını yakacak. Belediye duyurusunda bu törenin ardından sahne programının süreceği belirtiliyor. Meydandaki konser için ayrıca 19.00 saati veriliyor. Açılışın ilk kısmını kaçıran biri de meydanda kalan programı izleyebilir.</p>\n<h2>Çocuk atölyesi, dans ve 19.00 konseri</h2>\n<p>Belediyenin çocuklara yönelik sanat ve el işi atölyesi 16.00–20.00 arasında açık olacak. Noel Baba’nın 18.30’daki gelişine Ballet House dans okulunun gösterisi eşlik edecek. Çocuklara hediye dağıtımı 18.45 için duyuruldu. Sonrasında <em>Christmas Light</em> konserinde Sotiris Konstantis, Smaragda Diamantidou ve Anna Velanidi sahne alacak. Böylece meydandaki program gençlik korosuyla başlayıp vokallerin öne çıktığı bir konserle kapanacak.</p>\n<p>Çocuklarla gelenler için 16.00’daki atölye ile 18.30’daki dans gösterisi iki ayrı başlangıç noktası sunuyor. Kalabalıkta uzun süre kalmak istemeyen bir aile, atölye ve koroyu dinledikten sonra meydandan ayrılabilir. Önceliği konser olanlarınsa 19.00’a göre plan yapması yeterli. Aynı meydanda birkaç farklı saat olduğu için buluşma planını tek bir etkinliğe göre yapmak daha kolay. Belediye sayfası koro, ışıklandırma ve konser için ayrı saatler veriyor. Meydan programı takvimde 20.00’ye kadar görünüyor.</p>\n<p>Hafta sonunu Limasol’da geçiren ve kapalı mekânda başka bir program arayanlar, <a href=\"/haber/limasol-isik-ve-golge-masal-festivali-2026\">Işık ve Gölge Masal Festivali yazımızdaki</a> pazar oturumlarına da bakabilir. Masal festivalinin kendi mekânları ve katılım koşulları var.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://www.limassol.org.cy/en/event/%CF%86%CF%89%CF%84%CE%B1%CE%B3%CF%8E%CE%B3%CE%B7%CF%83%CE%B7-%CF%84%CE%BF%CF%85-%CF%87%CF%81%CE%B9%CF%83%CF%84%CE%BF%CF%85%CE%B3%CE%B5%CE%BD%CE%BD%CE%B9%CE%AC%CF%84%CE%B9%CE%BA%CE%BF%CF%85-%CE%B4%CE%AD%CE%BD%CF%84%CF%81%CE%BF%CF%85-%CE%B4%CE%AE%CE%BC%CE%BF%CF%85-%CE%BB%CE%B5%CE%BC%CE%B5%CF%83%CE%BF%CF%8D\" target=\"_blank\" rel=\"noopener noreferrer\">Limasol Belediyesi: saat saat resmî program</a></li><li><a href=\"https://cyprus.bz/event/3dbf/fotagogisi-tou-christougenniatikou-dentrou-dimou-lemesou-2026\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus.BZ, 27 Kasım: meydan, saat ve katılım bilgileri</a></li><li><a href=\"https://knews.kathimerini.com.cy/en/news/limassol-moves-two-saturday-christmas-events-off-anexartisias\" target=\"_blank\" rel=\"noopener noreferrer\">KNEWS: 28 Kasım ışıklandırma programı</a></li></ul>\n<p><em>Kapak, ImageGen ile hazırlanmış temsilî bir illüstrasyondur. Gerçek meydanı, töreni veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Baf Noel Geçidi ve Kennedy Meydanı Programı",
    "cover_alt": "Baf’taki Noel geçidini temsilen ışıklı meydan, süslü ağaç ve klasik otomobil",
    "slug": "baf-noel-gecidi-kennedy-meydani-2026",
    "title": "Baf’ta Noel Geçidi Kennedy Meydanı’na Uzanıyor",
    "excerpt": "Baf’ta Noel geçidi 27 Kasım’da 18.30’da başlayacak. Kennedy Meydanı’nda ağaç ışıklandırması, Papazó ve Akyla konseri ile DJ programı var.",
    "category": "Yaşam",
    "published_at": "2026-11-27T09:47:37+02:00",
    "cover_image": "/editorial/2026-11-27/baf-noel-gecidi-kennedy-meydani-2026.webp",
    "original_source_url": "https://pafos.org.cy/events/christougenna-stin-pafo-2026/",
    "content": "<p>Baf’ta Noel sezonunun açılışı, 27 Kasım 2026 Cuma günü bir meydan konserinden önce sokakta başlayacak. Belediyenin geçidinde klasik otomobiller, dans grupları ve uzun bacaklı göstericiler tarihi merkezden geçecek. Son durak Kennedy Meydanı. Geçidin ardından meydandaki Noel ağacı ışıklandırılacak, sahneye Papazó ile konuk sanatçı Akyla çıkacak. Belediye akşamın açık hava programı için girişin ücretsiz olduğunu duyurdu.</p>\n<h2>18.30’da geçit, 19.30’da meydan programı</h2>\n<p>Geçit saat 18.30’da I. Ethnarch Makarios III Lisesi önünden başlayacak. Georgiou Griva Digeni Bulvarı boyunca ilerleyip Kennedy Meydanı’na ulaşacak. Baf Klasik Araç Kulübü’nün otomobilleri kortejde yer alacak. Belediye, bayram döneminde şehrin sokaklarında dolaşan Sevgi Otobüsü’nü de geçide dahil etti. Arabaları ve dans ekiplerini izlemek isteyenler için güzergâh, akşam boyunca meydanda kalmak isteyenler içinse Kennedy Meydanı programın doğal buluşma noktası.</p>\n<p>Meydandaki bölüm 19.30’da başlayacak. Belediye filarmoni topluluğunun eşlik ettiği dans gösterisinin ardından Noel ağacının ışıkları yakılacak. Bu nedenle 19.30’u ağacın tam olarak hangi dakikada aydınlanacağını gösteren bir saat olarak okumamak iyi olur. Belediye metni bu saati meydandaki etkinliklerin başlangıcı olarak veriyor.</p>\n<h2>Konser, DJ ve meydandaki küçük stantlar</h2>\n<p>Papazó meydanda kendi sahne projesi <em>To Balkoni tou Papazó</em> ile yer alacak. Akyla özel konuk, Artemis Kyriakopoulou da konserin katılımcıları arasında. Canlı müzikten sonra DeeJay Radio’nun DJ programı yine aynı meydanda devam edecek. Belediyenin duyurusunda yiyecek ve içecek satan küçük Noel kulübeleri de var. Sıcak şarap ve geleneksel atıştırmalıklar, konser öncesi meydanda oyalanmak isteyenler için seçeneklerden bazıları.</p>\n<p>Akşamı planlarken önce neyi görmek istediğinize karar vermek işinizi kolaylaştırır. Geçit ile ağaç etkinliği arasında bir saat var. Kortejin başlangıcını kaçırırsanız meydana gidip dans, ışıklandırma ve müzik bölümünü izleyebilirsiniz. Yürüyüş rotasını tercih edenlerse buluşacakları kişilere, herkesin tanıyabileceği bir noktayı önceden tarif edebilir. Özellikle çocuklarla gelenler geçidi ve konseri tek bir plan gibi düşünmek zorunda değil. Açık hava programında yalnızca meydandaki bölüme katılmak da mümkün. Saat değişiklikleri için belediyenin duyurusu en doğrudan adres.</p>\n<p>Kış boyunca bir başka gün adanın dağ köylerine çıkmak isteyenler <a href=\"/haber/kibris-noel-koyleri-2026-takvimi\">Kıbrıs’ın Noel köyleri takvimini</a> inceleyebilir. Baf’taki 27 Kasım geçidi şehir merkezine ait ayrı bir program.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://pafos.org.cy/events/christougenna-stin-pafo-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">Baf Belediyesi: geçit güzergâhı ve konser programı</a></li><li><a href=\"https://www.cyprus-mail.com/2026/11/26/whats-on-this-weekend-159\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail, 26 Kasım: hafta sonu etkinlikleri</a></li></ul><p><em>Kapak, ImageGen ile hazırlanmış temsilî bir illüstrasyondur. Gerçek etkinliği, mekânı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Limasol Işık ve Gölge Masal Festivali Programı",
    "cover_alt": "Limasol masal festivalini temsilen açık kitap, fener ve perdede tilki gölgesi",
    "slug": "limasol-isik-ve-golge-masal-festivali-2026",
    "title": "Limasol’da Işık ve Gölge: Masallar Sahnede",
    "excerpt": "Limasol’daki Işık ve Gölge Masal Festivali 29 Kasım’a dek sürüyor. Programda İtalyan halk masalları, anlatı maratonları ve çocuklara özel bir buluşma var.",
    "category": "Kültür",
    "published_at": "2026-11-27T09:47:37+02:00",
    "cover_image": "/editorial/2026-11-27/limasol-isik-ve-golge-masal-festivali-2026.webp",
    "original_source_url": "https://www.technodromio.org/event-list",
    "content": "<p>Bir masalın aynı olay örgüsünü koruyup ülkeden ülkeye başka bir sese bürünmesi, Limasol’un hafta sonuna iyi bir merak sorusu bırakıyor. Technodromio’nun düzenlediği <strong>13. Kıbrıs Anlatı ve Masal Festivali</strong>, 26–29 Kasım 2026’da bu değişimi sahneye taşıyor. Teması Işık ve Gölge, onur konuğu ülke ise İtalya. Cuma akşamı şiirle açılan hafta sonu programı, cumartesi yetişkin atölyelerine ve pazar çocuklara özel bir müze buluşmasına uzanıyor.</p>\n<h2>Calvino’nun derlemesinden Limasol sahnesine</h2>\n<p>27 Kasım Cuma saat 19.30’da Technodromio’da başlayacak hikâye ve şiir gecesinde Elena Asciutti, İtalya’nın Abruzzo bölgesinden bir masal anlatacak. <em>The Shining Fish</em> adıyla programda yer alan anlatı, Italo Calvino’nun İtalyan halk masalları derlemesinden. Ardından Katerina Voskaridou ve Stella Tsigkou’nun Yunan halk masalı geleneğinden hazırladığı bölüm geliyor. Yan yana dinlemek, farklı anlatıcıların ritmini ve bir sahnenin sözcüklerle nasıl kurulduğunu fark etmek için iyi bir fırsat.</p>\n<h2>İki anlatı maratonu ve bir müze sabahı</h2>\n<p>Cumartesi sabahı Technodromio’daki yetişkin atölyelerinde masalların farklı anlatımları ve sone biçiminde hikâye kurma gibi başlıklar ele alınacak. İlk anlatı maratonu 28 Kasım’da saat 18.00’de başlayacak. Programın ikinci kısmında sözlü anlatıya akordeon ve şarkı da katılacak. Pazar günü saat 17.30’daki ikinci maratonun açılışı, Club del Libro di Limassol işbirliğiyle İtalyan edebiyatına ayrıldı. Daha sonraki bölümde Kıbrıs’tan anlatıcılar da sahnede olacak.</p>\n<p>29 Kasım Pazar sabahı çocuklarla gitmek isteyenler için adres değişiyor. Saat 10.00’da <strong>Kıbrıs Tiyatro Müzesi</strong>’nde Athanasia Dafioti, Denizkızının Mücevherleri masalını çocukların katılımıyla anlatacak. Oturum 4–11 yaş grubuna yönelik. Organizatör etkinliğe katılmak için rezervasyon sayfası açtı. Yetişkin oturumlarının yer ve bilet bilgileri ise Technodromio’nun listesinde ayrı ayrı gösteriliyor. Farklı anlatım dilleri ve yaş grupları söz konusu olduğundan, bilet almadan önce seçtiğiniz oturumun ayrıntılarına bakmakta fayda var. Müzedeki program da Technodromio salonundaki maratonlardan ayrı bir kayıt gerektiriyor.</p>\n<p>Festivalin birkaç güne yayılan yapısı, tek bir oturum seçmeyi kolaylaştırıyor. Şiirle ilgilenenler cuma akşamına, farklı sesleri peş peşe dinlemek isteyenler hafta sonundaki maratonlara bakabilir. Geçen hafta Limasol’da okuma ve edebiyat odağındaki başka bir buluşmayı kaçıranlar için <a href=\"/haber/limasol-kitap-fuari-thuram-erikson\">Limasol Kitap Fuarı yazımız</a> da şehirdeki kasım programına bir pencere açıyor.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://www.technodromio.org/event-list\" target=\"_blank\" rel=\"noopener noreferrer\">Technodromio: resmî oturum ve bilet listesi</a></li><li><a href=\"https://www.philenews.com/events/festival-afigisis-ke-paramithiou-tesseris-imeres-me-istories-apo-tin-kipro-ke-ton-kosmo/\" target=\"_blank\" rel=\"noopener noreferrer\">Philenews: festivalin ayrıntılı programı</a></li><li><a href=\"https://www.technodromio.org/event-details/pankosmia-emera-pitzamas-sto-theatriko-mouseio\" target=\"_blank\" rel=\"noopener noreferrer\">Technodromio: Tiyatro Müzesi’ndeki çocuk etkinliği</a></li><li><a href=\"https://cypruseventsmap.com/el/events/light-and-shadow-13th-storytelling-and-fairy-tale-festival-technodromio-word-arts/\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Events Map: 27 Kasım program teyidi</a></li></ul><p><em>Kapak, ImageGen ile hazırlanmış temsilî bir illüstrasyondur. Gerçek etkinliği, mekânı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "KKTC CSO 11. Yıl Konseri: Lefkoşa, 27 Kasım",
    "cover_alt": "KKTC CSO’nun yıl dönümü konserini temsilen lacivert sahnede viyolonsel ve orkestra silüetleri",
    "slug": "kktc-cso-11-yil-konseri-lefkosa-2026",
    "title": "KKTC CSO 11. Yılını Lefkoşa’da Çaykovski’yle Kutluyor",
    "excerpt": "KKTC Cumhurbaşkanlığı Senfoni Orkestrası 27 Kasım’da Mavi Salon’da ücretsiz konser verecek. Şef Tolga Atalay Ün, solist Poyraz Baltacıgil.",
    "category": "Kültür",
    "published_at": "2026-11-27T09:47:37+02:00",
    "cover_image": "/editorial/2026-11-27/kktc-cso-11-yil-konseri-lefkosa-2026.webp",
    "original_source_url": "https://senfoni.gov.ct.tr/HABERLER/11-y%C4%B1l-kurulu%C5%9F-konseri-1th-anniversary-concert",
    "content": "<p>Bir viyolonsel ile orkestranın aynı melodinin etrafında nasıl dolaştığını duymak isteyenler için 27 Kasım 2026’da Lefkoşa’da ücretsiz bir konser var. <strong>KKTC Cumhurbaşkanlığı Senfoni Orkestrası</strong>, 11. kuruluş yıl dönümü programının Lefkoşa ayağında saat 20.00’de Cumhurbaşkanlığı Mavi Salon’da sahneye çıkacak. Orkestrayı Tolga Atalay Ün yönetecek. Akşamın solisti, viyolonsel sanatçısı Poyraz Baltacıgil.</p>\n<h2>İki Çaykovski eseri, iki farklı dinleme biçimi</h2>\n<p>Orkestranın sezon programında Çaykovski’nin <em>Rokoko Varyasyonları</em> ve <em>5. Senfoni</em> yer alıyor. İlk eserde viyolonsel, bir temanın farklı biçimlere bürünmesini orkestrayla birlikte anlatıyor. Bazı bölümlerde solist belirgin biçimde öne çıkarken bazılarında orkestra, viyolonselin bıraktığı cümleyi devralıyor. Aynı melodiyi her dönüşünde tanımaya çalışmak, eseri ilk kez dinleyenler için küçük bir oyun olabilir.</p>\n<p>Beşinci Senfoni’de dinleme odağı tek bir çalgıdan orkestranın bütününe kayıyor. Bir tema daha önce duyulduğu biçimden başka bir renkle karşınıza çıktığında, değişimin hangi çalgılarla geldiğini izlemek işe yarayabilir. Programda iki Çaykovski eserinin buluşması, bir bestecinin solistle kurduğu ilişkiyi ve geniş orkestrayı nasıl kullandığını aynı akşamda yan yana dinleme imkânı sunuyor.</p>\n<h2>Mavi Salon’da ücretsiz konser</h2>\n<p>Kuruluş kutlamasının programı Gazimağusa ve Lefkoşa için iki ayrı tarih içeriyor. Rauf Raif Denktaş Kültür ve Kongre Sarayı ilk durak olarak 26 Kasım için duyuruldu. İkinci konser 27 Kasım Cuma günü Lefkoşa’da. Orkestranın iki tarih için yayımladığı afiş, her iki konserin de saat 20.00’de başlayacağını gösteriyor.</p>\n<p>Cumhurbaşkanlığı konseri halka açık ve ücretsiz olarak duyurdu. Yayımlanan metinlerde kapı açılış saati ve rezervasyon ayrıntısı belirtilmiyor. İlk kez Mavi Salon’a gidecek dinleyicilerin yola çıkmadan önce organizatörün sayfasına bakması, özellikle giriş saatini planlamayı kolaylaştırabilir. Yıl dönümü konserinin belirgin yanı, viyolonselin bir akşam içinde hem sahnenin merkezinde hem orkestranın yaylı grubunun içinde duyulabilmesi. Konser boyunca bütün temaları takip etmeye çalışmak da şart değil. Bir eserde bir tek melodiye ya da viyolonselle orkestranın karşılıklı girişlerine kulak vermek yeterli bir başlangıç.</p>\n<p>Aynı tarihte Lefkoşa’nın başka bir sahnesinde oda müziği dinlemek isteyenler, <a href=\"/haber/lefkosa-kuss-quartet-konseri-2026\">The Shoe Factory’deki Kuss Quartet konserinin programına</a> da bakabilir. Kuss Quartet 20.30’da başlayacağı için iki ayrı programı tek akşama sığdırmak yerine önceden birini seçmek daha rahat olur.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://senfoni.gov.ct.tr/HABERLER/11-y%C4%B1l-kurulu%C5%9F-konseri-1th-anniversary-concert\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC CSO, 24 Kasım: kuruluş konseri duyurusu</a></li><li><a href=\"https://cb.gov.ct.tr/basin/haberler/senfoni-konser\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC Cumhurbaşkanlığı: konser ve katılım bilgileri</a></li><li><a href=\"https://cb.gov.ct.tr/tr/basin/haberler/cso-26-27-sezon-programi\" target=\"_blank\" rel=\"noopener noreferrer\">KKTC Cumhurbaşkanlığı: 2026–2027 sezon repertuvarı</a></li><li><a href=\"https://www.kibrispostasi.com/c49-KULTUR-SANAT/n620684-cumhurbaskanligi-senfoni-orkestrasi-11-kurulus-yil-donumunu-iki-konserle-kutlayacak\" target=\"_blank\" rel=\"noopener noreferrer\">Kıbrıs Postası: orkestranın yıl dönümü programı</a></li></ul><p><em>Kapak, ImageGen ile hazırlanmış temsilî bir illüstrasyondur. Gerçek etkinliği, mekânı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Lefke’de Fikret Demirağ Şiir Festivali",
    "cover_alt": "Lefke’deki Fikret Demirağ Şiir Festivali için temsili taş avluda kitap, mikrofon ve sandalyeler",
    "slug": "lefkede-fikret-demirag-siir-festivali-2026",
    "title": "Lefke’de Şiirle Yavaşlamak: Fikret Demirağ Festivali Başlıyor",
    "excerpt": "Fikret Demirağ Şiir Festivali, 27–29 Kasım’da Lefke’de. İtalyancanın konuk dil olduğu buluşmada şiir, müzik ve Lefkoşa’dan ücretsiz ulaşım var.",
    "category": "Kültür",
    "published_at": "2026-11-26T09:08:01+02:00",
    "cover_image": "/editorial/2026-11-26/lefkede-fikret-demirag-siir-festivali-2026.webp",
    "original_source_url": "https://www.yeniduzen.com/uluslararasi-fikret-demirag-siir-festivali-cuma-gunu-baslayacak-201980h.htm",
    "content": "<p>Lefke, kasımın son hafta sonunda biraz yavaşlamaya çağırıyor. <strong>9. Uluslararası Fikret Demirağ Şiir Festivali</strong>, 27–29 Kasım 2026 tarihlerinde şiirle müziği buluşturacak. Bu yılın ana teması “Şiirle Yavaşlamak”; konuk dili ise İtalyanca. Edebiyatla dolu bir hafta sonu arayanlar için program, okuldan kahveye, antik tiyatrodan şiir tepesine uzanan bir rota öneriyor.</p>\n<h2>Fikret Demirağ Şiir Festivali’nde 37 şair</h2>\n<p>Festival Komitesi adına Tamer Öncül’ün açıklamasını aktaran 23 Kasım tarihli TAK haberine göre, Kıbrıs’tan 26 ve yurt dışından 11 şair katılacak. Onlara 20’yi aşkın müzik sanatçısı eşlik edecek. Festivalin barış çağrısı, “Kardeşim Barışı Ne Zaman Yapacağız” sözüyle ifade ediliyor.</p>\n<p>Komitenin daha önce yayımlanan program metni, buluşmanın geçmişini de anlatıyor: Lefke’de 2011’de başlayan anma etkinlikleri, 2017’den itibaren uluslararası bir şiir festivaline dönüşmüş. Böylece bu yılki program, Demirağ’ın adını taşıyan yerel bir anma geleneğinin farklı dillerle kurduğu bağı sürdürüyor.</p>\n<h2>Üç gün, farklı buluşma noktaları</h2>\n<p>Açılış, 27 Kasım Cuma günü Cengiz Topel Meslek Lisesi’nde yapılacak. Cumartesi programında Lefke Ağaçlı Kahve’deki geleneksel buluşma yer alıyor. Komitenin 6 Kasım’da paylaşılan ayrıntılı duyurusu ayrıca “Şiirle Yavaşlamak” panelini, Soli Antik Tiyatrosu’ndaki etkinliği ve saat 17.00’de Bandobiliya’daki Fikret Demirağ Şiir Odası açılış kokteylini sıralıyor.</p>\n<p>Pazar gününün adresi Bademliköy’deki Fikret Demirağ Şiir Tepesi. Duyuruda Soli ve Şiir Tepesi etkinlikleri için yağmur alternatifi olarak Lefke AKM belirtiliyor. Açık hava duraklarına gitmeyi düşünenlerin son programı kontrol etmesi, farklı bir mekâna yönlendirilme ihtimaline karşı yararlı olacaktır.</p>\n<h2>Lefkoşa’dan ücretsiz minibüs</h2>\n<p>Ulaşım için de bir seçenek açıklanmış durumda. 28 ve 29 Kasım sabahları saat 09.00’da Lefkoşa’daki Ledra Palas Barikatı’ndan Lefke’ye ücretsiz minibüs kaldırılacak. Etkinlikler bittiğinde Lefkoşa’ya dönüş de sağlanacak. Dönüşün kesin saati ve yer ayırtma koşulları haberde belirtilmediği için bunları festival komitesinden öğrenmek gerekiyor.</p>\n<p>Şiir okumalarını dinlerken her dizeyi hemen çözmeye çalışmak yerine bir sesin, tekrarın ya da duraklamanın peşinden gitmeyi deneyebilirsiniz. Yanınızda küçük bir defter olması, aklınızda kalanları sonradan düşünmek için güzel bir yol. Kıbrıs şiirinin farklı sanatlarla ilişkisini merak edenler, arşivimizdeki <a href=\"/haber/girne-siirden-tuvale-sergisi\">Şiirden Tuvale sergisi haberini</a> de okuyabilir. O serginin duyurulan ziyaret dönemi 16 Kasım’da sona erdi; bağlantı, şiirin resimle kurduğu ilişkiye dair önceki haberimize götürüyor.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://www.yeniduzen.com/uluslararasi-fikret-demirag-siir-festivali-cuma-gunu-baslayacak-201980h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Yenidüzen / TAK, 23 Kasım: festival komitesinin duyurusu</a></li><li><a href=\"https://www.edebiyathaber.net/ix-uluslararasi-fikret-demirag-siir-festivali-27-kasimda-basliyor/\" target=\"_blank\" rel=\"noopener noreferrer\">Edebiyat Haber, 6 Kasım: komitenin ayrıntılı programı</a></li></ul><p><em>Kapak, ImageGen ile üretilmiş temsili illüstrasyondur; gerçek etkinliği, mekânı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Lefkoşa Food Expo: 28–29 Kasım Gastronomi Fuarı",
    "cover_alt": "Lefkoşa Food Expo için temsili gastronomi tezgâhında zeytin, peynir, kahve ve mutfak gösterisi",
    "slug": "lefkosa-food-expo-horeca-2026",
    "title": "Lefkoşa’da Lezzet ve Mutfak Buluşması: Food Expo 28–29 Kasım’da",
    "excerpt": "Cyprus Food Expo, 28–29 Kasım’da Lefkoşa’da düzenleniyor. Tadımlar, kahve sunumları ve şef yarışması için mekân, saat ve program ayrıntıları.",
    "category": "Yemek",
    "published_at": "2026-11-26T09:08:01+02:00",
    "cover_image": "/editorial/2026-11-26/lefkosa-food-expo-horeca-2026.webp",
    "original_source_url": "https://aitmultiverse.com/arvani/cyprus-food-expo-2026/",
    "content": "<p>Lefkoşa’da hafta sonunun gündemi sofraya uzanıyor. <strong>Cyprus Food Expo &amp; Gastronomia HoReCa 2026</strong>, 28–29 Kasım’da Engomi’deki Cyprus State Fair alanının 6 numaralı salonunda düzenlenecek. Organizatör Arvani Exhibitions’ın programına göre fuar iki gün de 14.00–19.00 arasında açık olacak. Cyprus Mail’in 26 Kasım tarihli hafta sonu seçkisinde de yer verdiği buluşma, yiyecek ve içecek dünyasını aynı çatı altında topluyor.</p>\n<h2>Food Expo’da tezgâhların arkasına bakış</h2>\n<p>Programda profesyonel şeflerin mutfak gösterileri, kahve ve kokteyl sunumları ile tadımlar bulunuyor. Organizatör, Kıbrıs ve Yunanistan’ın yanı sıra farklı ülkelerden geleneksel lezzetlere yer verileceğini belirtiyor. Bu çerçeve, yalnız yeni bir tat arayanlara değil, bir ürünün nasıl hazırlandığını görmek isteyenlere de hitap ediyor.</p>\n<p>24 Kasım tarihli Yunanca etkinlik duyurusu; gıda ve şarküteri ürünlerini, içecekleri, kahveyi, geleneksel ürünleri ve ham maddeleri fuarın başlıkları arasında sayıyor. Profesyonel mutfak ekipmanı, ambalaj, teknoloji ve konaklama sektörüne yönelik hizmetler de listede. Ziyaretçiler için yeni ürünlerle tanışma, canlı sunumları izleme ve üretici ya da tedarikçilerle görüşme olanakları duyuruluyor.</p>\n<h2>Şef yarışmasının saati farklı</h2>\n<p>Fuarla birlikte bir gastronomi yarışması da yapılacak. Arvani’nin programında yarışmanın saat aralığı 08.00–18.00 olarak veriliyor; bu saatleri fuarın genel ziyaret saatleriyle karıştırmamak gerekiyor. Profesyonel şeflerin yanı sıra öğrenciler ve teknik okul öğrencileri için kategoriler bulunuyor.</p>\n<p>Yarışma “black box” düzeninde: Malzemeleri organizatör sağlıyor ve aynı kategorideki katılımcılar eşit malzemelerle çalışıyor. Geleneksel ve modern Kıbrıs mutfağı ile tabakta tatlı gibi başlıklar, yarışmanın yerel lezzetlerle bağını görünür kılıyor. Seyirci olarak hangi bölümün izlenebileceğini önceden organizatörden öğrenmek faydalı.</p>\n<h2>Gitmeden önce küçük bir lezzet listesi</h2>\n<p>Bir fuarı gezerken her standa uğramaya çalışmak yorucu olabilir. Önce merak ettiğiniz iki alanı seçin: Örneğin kahve ve geleneksel ürünler. Bir tadımda sevdiğiniz aromayı ya da ürünün evde nasıl kullanılabileceğini sormak, ziyareti küçük bir mutfak araştırmasına dönüştürebilir. Üreticiyle konuşma fırsatı bulursanız, saklama önerilerini ve ürünün içeriğini de öğrenebilirsiniz.</p>\n<p>Etkinlik profesyonelleri hedeflese de yerel duyuru gastronomi meraklılarına da sesleniyor. İncelediğimiz kaynaklarda ziyaretçi giriş bedeli açıkça yer almıyor; katılım koşulları için Arvani’nin 22 315477 numaralı hattına başvurulabilir. Aynı hafta sonu adanın başka bir lezzet durağını merak edenler, <a href=\"/haber/girne-gastro-show-hellim-2026\">Girne’deki hellim temalı Gastro Show programına</a> da göz atabilir. İki etkinlik ayrı organizasyonlar ve saatleri kısmen örtüşüyor; planı tek bir güne sıkıştırmak gerekmiyor.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://aitmultiverse.com/arvani/cyprus-food-expo-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">Arvani Exhibitions: resmî fuar ve yarışma programı</a></li><li><a href=\"https://eventshub.cy/event/food-expo-horeca-2026-2026-11-28\" target=\"_blank\" rel=\"noopener noreferrer\">Eventshub, 24 Kasım: Yunanca etkinlik duyurusu</a></li><li><a href=\"https://cyprus-mail.com/2026/11/26/whats-on-this-weekend-159\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail, 26 Kasım: hafta sonu seçkisi</a></li></ul><p><em>Kapak, ImageGen ile üretilmiş temsili illüstrasyondur; gerçek etkinliği, mekânı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Kuss Quartet: Lefkoşa’da 27 Kasım Konseri",
    "cover_alt": "Kuss Quartet konserini temsilen sıcak ışıklı sahnede iki keman, viyola ve viyolonsel",
    "slug": "lefkosa-kuss-quartet-konseri-2026",
    "title": "Lefkoşa’da Dört Yaylı, Üç Besteci: Kuss Quartet Gecesi",
    "excerpt": "Kuss Quartet, 27 Kasım’da Lefkoşa The Shoe Factory’de sahne alacak. Haydn, Janáček ve Schubert eserlerinin yer aldığı konserin programı ve saati.",
    "category": "Kültür",
    "published_at": "2026-11-26T09:08:01+02:00",
    "cover_image": "/editorial/2026-11-26/lefkosa-kuss-quartet-konseri-2026.webp",
    "original_source_url": "https://pharosartsfoundation.org/event/kuss-quartet/",
    "content": "<p>Lefkoşa’da cuma akşamı dört yaylı çalgıya kulak vermek isteyenler için bir buluşma var. <strong>Kuss Quartet</strong>, 27 Kasım 2026’da saat 20.30’da The Shoe Factory’de sahne alacak. Pharos Arts Foundation’ın düzenlediği konser, Haydn, Janáček ve Schubert’in eserlerini aynı programda bir araya getiriyor. Cyprus Mail’in 26 Kasım tarihli hafta sonu seçkisine de giren gece, kasım takvimindeki oda müziği seçeneklerinden biri.</p>\n<h2>Kuss Quartet programında hangi eserler var?</h2>\n<p>Vakfın açıkladığı sıralama, Joseph Haydn’ın Sol majör Op.77 No.1 yaylı dörtlüsüyle başlıyor. Ardından Leoš Janáček’in “Kreutzer Sonatı” adıyla bilinen 1. Yaylı Dörtlüsü gelecek. Programdaki aradan sonra ise Franz Schubert’in Sol majör 15. Yaylı Dörtlüsü, D.887, Op.161 seslendirilecek.</p>\n<p>Janáček’in eserinin arkasında Tolstoy’un aynı adlı novellası bulunuyor. Pharos, Schubert’in dörtlüsünü de dört enstrümanın sınırlarını neredeyse senfonik bir ölçeğe taşıyan bir yapıt olarak tanıtıyor. Bu iki ayrıntı, konseri dinlerken edebiyatla müzik arasındaki bağı ve küçük bir topluluğun yaratabileceği geniş ses dünyasını düşünmek için başlangıç olabilir.</p>\n<h2>Ermou Caddesi’nde yakın bir dinleme deneyimi</h2>\n<p>The Shoe Factory, vakfın Lefkoşa’daki Ermou Caddesi’nde bulunan resital mekânı. Pharos, burayı samimi ölçekli bir dinleme alanı olarak tanımlıyor. Mekânın kültür etkinlikleriyle şehrin tarihî bölümüne farklı yaşlardan dinleyiciler çektiğini de belirtiyor. Konser planını yaparken yalnız topluluğun adına değil, müziğin duyulacağı ortama da bakmak akşamı hayal etmeyi kolaylaştırabilir.</p>\n<p>İlk kez bir yaylı dörtlü dinleyecekler için küçük bir öneri: Baştan sona yalnız ana melodiyi takip etmek zorunda değilsiniz. Bir cümlenin başka bir çalgıda nasıl devam ettiğini veya kısa bir sessizliğin ardından seslerin nasıl yeniden buluştuğunu izleyebilirsiniz. Teknik terimleri bilmeden de bu karşılıklı konuşmadan keyif almak mümkün.</p>\n<h2>Bilet ve akşam planı</h2>\n<p>Resmî etkinlik sayfası biletler için SoldOut Tickets’a yönlendiriyor. Anlık koltuk durumunu doğrulayamadığımız için kalan yer veya bilet fiyatı bilgisi vermiyoruz. Katılımı netleştirmek isteyenler vakfın 22 663871 numaralı hattını ya da etkinlik sayfasındaki bilet bağlantısını kullanabilir.</p>\n<p>Konserin başlangıcı açıklanmış olsa da bitiş saati duyuruda yer almıyor. Dönüş planını buna göre esnek tutmak yararlı olur. Lefkoşa’da farklı bir telli çalgı deneyimi arayanlar, aralık ayındaki <a href=\"/haber/lefkosa-androulidakis-gitar-resitali\">Manolis Androulidakis gitar resitali haberimize</a> de bakabilir. Biri dört müzisyenin ortak sesine, diğeri solo gitara odaklanan iki ayrı program; tarihleri ve katılım koşulları kendi duyurularından takip edilmeli.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://pharosartsfoundation.org/event/kuss-quartet/\" target=\"_blank\" rel=\"noopener noreferrer\">Pharos Arts Foundation: resmî konser programı</a></li><li><a href=\"https://pharosartsfoundation.org/venuecat/event-center/\" target=\"_blank\" rel=\"noopener noreferrer\">Pharos Arts Foundation: The Shoe Factory mekân bilgisi</a></li><li><a href=\"https://cyprus-mail.com/2026/11/26/whats-on-this-weekend-159\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail, 26 Kasım: hafta sonu seçkisi</a></li></ul><p><em>Kapak, ImageGen ile üretilmiş temsili illüstrasyondur; gerçek etkinliği, mekânı veya katılımcıları göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Lefkoşa’da 10. Engelsiz Sanat Gecesi",
    "cover_alt": "Engelsiz Sanat Gecesi için, müzisyenlerle farklı hareket biçimlerine sahip dansçıları buluşturan temsili sahne illüstrasyonu",
    "slug": "lefkosa-engelsiz-sanat-gecesi-2026",
    "title": "Lefkoşa’da Sahne Herkesin: 10. Engelsiz Sanat Gecesi",
    "excerpt": "10. Engelsiz Sanat Gecesi, 26 Kasım saat 19.00’da YDÜ AKKM Büyük Salon’da. Özel eğitim okullarının katılacağı gecenin programı ve ziyaret bilgileri.",
    "category": "Kültür",
    "published_at": "2026-11-25T13:29:39+02:00",
    "cover_image": "/editorial/2026-11-25/lefkosa-engelsiz-sanat-gecesi-2026.webp",
    "original_source_url": "https://www.kibrispostasi.com/c87-LEFKOSA/n620973-engelsiz-sanat-gecesi-yarin-10uncu-kez-duzenleniyor",
    "content": "<p>Lefkoşa’da 26 Kasım akşamının kültür ajandasında, sahneyi farklı yeteneklere açan bir buluşma var. Lefkoşa Türk Belediyesi’nin düzenlediği 10. Engelsiz Sanat Gecesi, perşembe günü saat 19.00’da Yakın Doğu Üniversitesi Atatürk Kültür ve Kongre Merkezi Büyük Salon’da başlayacak. Belediyenin duyurusunu aktaran 25 Kasım tarihli haberler, gecenin dans, müzik ve enstrüman performanslarını bir araya getireceğini bildiriyor.</p>\n<h2>Engelsiz Sanat Gecesi’nde neler var?</h2>\n<p>Programa ülke genelindeki özel eğitim okulları katılacak. Özel gereksinimli bireyler, hem bireysel gösterilerle hem de grup çalışmalarıyla izleyicilerin karşısına çıkacak. Duyuruda farklı sanatsal performanslara da yer verileceği belirtiliyor. Dolayısıyla program, tek bir sanat dalına odaklanan bir dinletiden daha çeşitli bir sahne buluşması olarak hazırlanıyor.</p>\n<p>Bu yılın mesajı “Her yıldızın bir hikâyesi vardır”. Organizasyonun açıkladığı amaç, katılımcıların yaratıcılığını ve sanat yoluyla kendilerini ifade etme biçimlerini görünür kılmak. Onuncu kez yapılacak gecenin merkezinde, sahneye çıkan kişilerin kendi üretimleri bulunuyor.</p>\n<h2>İzleyici için başka bir bakış</h2>\n<p>Bizce böyle bir programa giderken en güzel başlangıç, gösterileri merakla izlemek. Bir dansın ritmine, bir grubun birlikte hareket etmesine ya da bir enstrümanın sesine dikkat kesilmek, sanatçıyla seyirci arasında doğrudan bir bağ kurabilir. Katılımcıları yalnızca etkinliğin başlığındaki tanımla değerlendirmek yerine, ortaya koydukları işi konuşmak bu buluşmanın ruhuna daha yakın.</p>\n<p>Gecenin çekiciliği de burada: Farklı ifade biçimlerini aynı salonda görebilme ihtimali. Her gösterinin aynı tarzda olması gerekmiyor. Bireysel bir performansla toplu bir çalışmanın yan yana gelmesi, izleyene sanatın ne kadar farklı yollarla paylaşılabildiğini düşünmek için alan açıyor. Bu, açıklanan programdan hareketle bizim okuma önerimiz; henüz gerçekleşmemiş gösterilere ilişkin bir izlenim aktarımı değil.</p>\n<h2>Gitmeden önce takvime not edin</h2>\n<p>Adres YDÜ kampüsündeki AKKM Büyük Salon, başlangıç ise 19.00. İncelediğimiz duyurularda gösterilerin tek tek sıralaması, bitiş saati ve bilet koşulları açıklanmıyor. Katılım veya salon erişimi hakkında özel bir ihtiyacınız varsa güncel bilgiyi Lefkoşa Türk Belediyesi’nden almak yerinde olur. Yol ve salona giriş için zaman bırakmak da akşamı daha rahat planlamanıza yardımcı olabilir.</p>\n<p>Lefkoşa’nın farklı sanat buluşmalarını takip edenler, şehirde devam eden <a href=\"/haber/lefkosa-ars-memorativa-sergisi\">Ars Memorativa sergisi hakkındaki yazımızı</a> da okuyabilir. Sergi ile sahne gecesi ayrı organizasyonlar; ikisi de başkentte sanatla karşılaşmak isteyenlere farklı bir durak sunuyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.kibrispostasi.com/c87-LEFKOSA/n620973-engelsiz-sanat-gecesi-yarin-10uncu-kez-duzenleniyor\">Kıbrıs Postası, 25 Kasım</a>; <a href=\"https://voicekibrishaber.com/haber/10-engelsiz-sanat-gecesi-26-kasim-da-duzenlenecek\">Voice Kıbrıs, 25 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek katılımcıları, kostümleri veya salonu göstermez.</p>"
}),
  editorial({
    "seo_title": "Aradippou Soup Fest: Çorba ve Kış Lezzetleri",
    "cover_alt": "Aradippou Soup Fest’i temsilen, ışıklı bir Kıbrıs meydanında trahana, balkabağı çorbası ve borsç kaseleri",
    "slug": "aradippou-soup-fest-2026",
    "title": "Aradippou’da Kışın Sıcak Buluşması: Soup Fest",
    "excerpt": "Aradippou Soup Fest, 30 Aralık’ta Apostolou Louka Meydanı’nda. Trahanadan borsça uzanan menü, çocuk atölyesi ve rezervasyon ayrıntıları açıklandı.",
    "category": "Yemek",
    "published_at": "2026-11-25T13:29:39+02:00",
    "cover_image": "/editorial/2026-11-25/aradippou-soup-fest-2026.webp",
    "original_source_url": "https://aradippou.org.cy/el/event/soup-fest/",
    "content": "<p>Kış akşamı için plan bazen bir kâse çorbayla başlar. Aradippou’nun Soup Fest programı da tam bu fikri bir meydan buluşmasına dönüştürüyor. Belediyenin etkinlik takvimine göre festival, 30 Aralık 2026 Çarşamba günü Apostolou Louka Meydanı’nda saat 18.30’da başlayacak. Cyprus Mail’in 23 Kasım tarihli haberiyle yeniden gündeme gelen etkinlik, Kıbrıs’tan ve farklı mutfaklardan sıcak lezzetleri aynı programda topluyor.</p>\n<h2>Soup Fest menüsünde neler var?</h2>\n<p>Belediyenin duyurduğu seçenekler arasında geleneksel trahana çorbası, balkabağı çorbası ve Rus mutfağından borsç yer alıyor. MasterChef’ten tanınan Stavris Georgiou’nun hazırlayacağı özel seçenekler de programa dahil. Hangi tarifin nasıl sunulacağına ilişkin ayrıntılı bir menü henüz paylaşılmıyor; açıklanan, ziyaretçilerin karşılaşabileceği lezzetlerin genel çerçevesi.</p>\n<p>Bizce bu seçkinin eğlenceli tarafı, tanıdık bir tatla yeni bir merakı yan yana getirmesi. Arkadaşlarla gidildiğinde herkesin aynı çorbayı seçmesi şart değil. Sevilen bir kış yemeğinin başka bir yorumunu konuşmak bile akşamın sohbetini açabilir. Küçük bir tadım planı yaparken porsiyon ve fiyat bilgisini doğrudan stantlardan öğrenmek en pratik yol.</p>\n<h2>Çocuklar için iki atölye saati</h2>\n<p>Programın aileleri ilgilendiren bölümünde Eirini Klokkari’nin “Küçük Şefin Önlüğü” adlı çocuk atölyesi bulunuyor. Belediye iki seans duyuruyor: 18.30–19.15 ve 19.30–20.15. Kontenjan sınırlı olduğundan, katılmak isteyen ailelerin 99 963938 numaralı telefondan yer ayırtması isteniyor.</p>\n<p>Bu ayrıntı, meydana gitmekle atölyeye katılmanın ayrı planlanması gerektiğini gösteriyor. Çocukların etkinliğe dahil olmasını isteyenler önce uygun seansı netleştirebilir, ardından yemek ve gezinti zamanını buna göre ayarlayabilir. Atölyenin yaş aralığı ve katılım bedeli incelediğimiz programda belirtilmiyor; rezervasyon sırasında bu bilgileri de sormak faydalı olur.</p>\n<h2>Meydanda yemek dışında da program var</h2>\n<p>Cyprus Mail, müzik ve çocuklara yönelik eğlencelerin yanı sıra bir Noel fotoğraf köşesinden söz ediyor. Belediye takviminde de yılbaşı dönemi stantları, sıcak şarap ve çeşitli ikramlar sıralanıyor. Böylece program, çorba seçip hemen ayrılmak isteyenlere olduğu kadar meydanda biraz daha vakit geçirmek isteyenlere de seçenek sunuyor.</p>\n<p>Giriş veya tadımların ücretsiz olduğu yönünde doğrulanmış bir bilgi yok. Ziyaret öncesinde güncel belediye programını kontrol etmek iyi olur. Adanın yerel lezzetlerini farklı etkinlikler üzerinden keşfetmek isteyenler için <a href=\"/haber/girne-gastro-show-hellim-2026\">Girne Gastro Show ve hellim odaklı buluşma yazımız</a> da ilgili bir okuma. İki etkinliğin şehirleri ve tarihleri farklı; rota hazırlarken bunu göz önünde bulundurun.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://aradippou.org.cy/el/event/soup-fest/\">Aradippou Belediyesi etkinlik takvimi</a>; <a href=\"https://cyprus-mail.com/2026/11/23/soup-fest-brings-flavours-of-winter-to-aradippou\">Cyprus Mail, 23 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek meydanı, stantları veya servis edilecek yemekleri birebir göstermez.</p>"
}),
  editorial({
    "seo_title": "Robbie Williams Larnaka Konseri: Tarih ve Biletler",
    "cover_alt": "Robbie Williams’ın Larnaka konseri duyurusu için, Akdeniz kıyısında mikrofon ve ışıklı açık hava sahnesi illüstrasyonu",
    "slug": "robbie-williams-larnaka-konseri-2027",
    "title": "Robbie Williams Larnaka’ya Geliyor: Konser Tarihi ve Biletler",
    "excerpt": "Robbie Williams, 24 Temmuz 2027’de Larnaka’daki Land of Tomorrow’da sahne alacak. Bilet satış takvimi, açıklanan kategoriler ve konser ayrıntıları.",
    "category": "Eğlence",
    "published_at": "2026-11-25T13:29:39+02:00",
    "cover_image": "/editorial/2026-11-25/robbie-williams-larnaka-konseri-2027.webp",
    "original_source_url": "https://www.mixfmradio.com/index.php/events/robbie-williams-live-2027",
    "content": "<p>Robbie Williams’ın Larnaka konseri için tarih ve bilet bilgileri açıklandı. İngiliz şarkıcı, 24 Temmuz 2027 Cumartesi günü Land of Tomorrow’da sahne alacak. 24 Kasım’da yayımlanan duyuru, gelecek yazın konser planını şimdiden yapmak isteyen Kıbrıslı dinleyiciler için somut bir tarih veriyor. Etkinliği Moonlight Show Productions düzenliyor.</p>\n<h2>Robbie Williams Larnaka konseri ne zaman?</h2>\n<p>Konser, Horizon Towers Concert Series by SLK kapsamında gerçekleştirilecek. Etkinliğin resmî radyo ortağı Mix FM de kendi sayfasında 24 Temmuz tarihini ve Larnaka’daki mekânı doğruluyor. Kasım ayında gündeme gelen gelişme konserin duyurusu; sahne buluşması ise 2027 yazında yapılacak.</p>\n<p>Bilet satışının başlangıcı, 25 Kasım 2026 Çarşamba saat 10.00 olarak açıklandı. Duyuruda satış adresi Ticketmaster.cy olarak veriliyor. Bu yazı hazırlanırken satış platformunun kuyruk yönlendirmesi nedeniyle anlık koltuk ve kategori müsaitliği doğrulanamadı. Dolayısıyla aşağıdaki rakamlar duyurulan fiyatları gösteriyor; belirli bir kategoride halen bilet bulunduğu anlamına gelmiyor.</p>\n<h2>Açıklanan bilet kategorileri</h2>\n<p>Standart Arena bileti 84,50 avro, Golden Ring kategorisi 176,03 avro olarak listeleniyor. Grandstand A ve B için 321,18 avro, Grandstand Premium için 361,19 avro, VIP Seating içinse 501,23 avro açıklanmış durumda. Erişilebilir bilet kategorisinin duyurulan bedeli 80 avro.</p>\n<p>Organizatörün CBN’de yayımlanan bilgilendirmesine göre listelenen tutarlara hizmet ücretleri ve yüzde 19 KDV dahil. VIP paketinde özel giriş, otopark ve konser öncesi ağırlama gibi ek hizmetler sayılıyor. Kategori seçerken yalnız rakama bakmak yerine alan planını ve paketin kapsamını birlikte incelemek, beklentinize uygun bir tercih yapmanızı kolaylaştırabilir.</p>\n<h2>Şarkı listesi için henüz erken</h2>\n<p>Angels, Feel ve Rock DJ gibi parçalar, Williams’ın adını duyunca pek çok dinleyicinin aklına gelen şarkılar arasında. Ancak duyuruda Larnaka konserinin kesin repertuvarı paylaşılmıyor. Sevdiğiniz bir parçayı canlı dinleme heyecanı anlaşılır; belirli bir şarkının mutlaka çalınacağını söylemek içinse henüz dayanak yok.</p>\n<p>Bizce haberin keyifli tarafı, arkadaş grubunda yaz planlarının şimdiden konuşulmaya başlamasına elverişli olması. Büyük bir konser akşamında birlikte gidilecek kişiler, seçilecek bölüm ve ulaşım planı da deneyimin parçası. Duyurulan tarih ve mekânı kaydedip diğer ayrıntıları organizatörün sonraki açıklamalarıyla tamamlayabilirsiniz.</p>\n<p>Daha yakın tarihli bir ada konseri arayanlar, <a href=\"/haber/manifest-girne-iki-konser-2026\">Manifest’in Girne’deki iki konseri hakkındaki yazımıza</a> göz atabilir. Girne programı kasım ayına, Robbie Williams buluşması temmuz ayına ait. Aynı ajandada yer alsalar da aralarında aylar var; rezervasyon yaparken yılı özellikle kontrol edin.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.mixfmradio.com/index.php/events/robbie-williams-live-2027\">Mix FM resmî etkinlik duyurusu</a>; <a href=\"https://www.cbn.com.cy/article/136412/record-breaking-british-superstar-robbie-williams-to-perform-live-in-larnaca-on-24-july-2027\">CBN, 24 Kasım basın duyurusu</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; sanatçıyı veya gerçek konser alanını göstermez.</p>"
}),
  editorial({
    "seo_title": "Gastro Show Girne 2026: Bandabulya’da Hellim",
    "cover_alt": "Girne Gastro Show’u temsilen, taş kemerler altında hellim ve hamur işleri hazırlanan bir mutfak illüstrasyonu",
    "slug": "girne-gastro-show-hellim-2026",
    "title": "Bandabulya’da Hellim: 28 Kasım 2026 Gastro Show Girne",
    "excerpt": "Girne’nin dördüncü Gastro Show’u 28 Kasım 2026’da Bandabulya’da yapıldı. Ziyaretçiler hellim ve pirohunun nasıl hazırlandığını gösteri mutfağında izledi.",
    "category": "Yemek",
    "published_at": "2026-11-23T08:15:52+02:00",
    "cover_image": "/editorial/2026-11-23/girne-gastro-show-hellim-2026.webp",
    "original_source_url": "https://www.tak.gov.ct.tr/public/index.php/haber-detay/gastro-show-girne-bandabulyada-yapildi-1",
    "content": "<p>Hellimi genellikle dilimlenmiş hâliyle görürüz. Bandabulya’da bu kez tezgâhın öbür tarafı da açıktı: Gelenler peynirin nasıl hazırlandığını adım adım izledi. Girne Belediyesi’nin dördüncü Gastro Show etkinliği, 28 Kasım 2026’da Bandabulya Girne Gastronomi ve Kültür Evi’nde yapıldı.</p>\n<h2>Gösteri mutfağında hellimden pirohuya</h2>\n<p>Hellim günün odağıydı ama tek başına değildi. Nor böreği, hellimli zeytinli bitta, pilavuna ve pirohu da gösteri mutfağında yer aldı. Evde tarifinize dönmek isterseniz <a href=\"/haber/hellim-rehberi\">hellim rehberimiz</a> telemenin nasıl işlendiğini ve hellimin tavada neden dağılmadığını anlatıyor.</p>\n<h2>Bandabulya’nın restorasyon sonrası ilk etkinliği</h2>\n<p>Gastro Show, yenilenen Bandabulya’nın ilk resmî etkinliğiydi. Mutfağın dışındaki programda Zekai Altan’ın hazırladığı belgesel gösterildi. Kemal Deveci kaval çaldı, Girne Genç Sanatseverler Derneği halk dansları sergiledi ve Yağmur Özerem Trio canlı müzik yaptı.</p>\n<p>Bu yazı gerçekleşen etkinliğin arşividir. Yeni programlar için <a href=\"/etkinlikler\">Kıbrıs etkinlik takvimine</a> bakabilirsiniz.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://www.tak.gov.ct.tr/public/index.php/haber-detay/gastro-show-girne-bandabulyada-yapildi-1\" target=\"_blank\" rel=\"noopener noreferrer\">TAK, 29 Kasım: etkinliğin gerçekleştiğine dair haber</a></li><li><a href=\"https://www.yeniduzen.com/4-gastro-show-girne-bandabulyada-gerceklestirildi-202202h.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Yenidüzen’de yayımlanan TAK haberi: gösteri mutfağı ve program</a></li></ul><p><em>Kapak temsili bir illüstrasyondur; etkinlik fotoğrafı değildir.</em></p>"
}),
  editorial({
    "seo_title": "Manifest Girne Konseri: 28–29 Kasım 2026 Arşivi",
    "cover_alt": "Manifest konser haberini temsilen, mor ve altın ışıklar altında altı anonim kadın sanatçı silueti",
    "slug": "manifest-girne-iki-konser-2026",
    "title": "Manifest’ten Girne’de İki Gece: Concorde Aria’ya Ek Konser",
    "excerpt": "Manifest’in 28 ve 29 Kasım 2026 Girne Concorde Aria konser duyurularının arşivi: ek gecenin nasıl eklendiği ve açıklanan salon düzeni.",
    "category": "Eğlence",
    "published_at": "2026-11-23T08:15:52+02:00",
    "updated_at": "2026-12-02T20:18:43Z",
    "cover_image": "/editorial/2026-11-23/manifest-girne-iki-konser-2026.webp",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/manifest-29kasim",
    "content": "<p><strong>Arşiv notu:</strong> Bu yazı, 28–29 Kasım 2026 için yayımlanan Manifest konser duyurularını kayda geçiriyor. İki tarih de geçti. Bu sayfa güncel bilet satışı veya yeni bir konser duyurusu değildir.</p>\n<p>Manifest, Kasım 2026’nın son hafta sonu için Girne’deki Concorde Aria’nın programına iki ayrı tarihle girdi. Gişe Kıbrıs’ın 28 Kasım Cumartesi kaydı “biletler tükendi” olarak işaretlendi. 29 Kasım Pazar günü içinse ayrı bir ek konser duyurusu yayımlandı. 21 Kasım tarihli yerel haber ek gecenin ilk tarihe gelen talebin ardından açıklandığını aktarıyordu.</p>\n<h2>İki ayrı tarih, aynı mekân</h2>\n<p>İki ilanda da mekân Concorde Aria’nın kapalı balo salonu, oturma düzeni ise bistro olarak duyuruldu. Bilet açıklamalarında çocuklar dâhil masa başına en fazla altı kişiden söz ediliyordu. Bu ayrıntı, organizasyonun duyurduğu yerleşimi gösterir; gecelerdeki gerçek katılımı veya grubun hangi parçaları seslendirdiğini doğrulamaz.</p>\n<p>Arşivde bilet platformunun farklı bölümlerinde kapı ve sahne saatleri birbiriyle örtüşmüyor. Bu nedenle zaman çizelgesi ilan edilen iki tarihle sınırlı tutuldu; duyurulardaki saatleri gerçekleşmiş sahne saatleri gibi aktarmıyoruz.</p>\n<h2>Manifest’i Girne konseriyle tanıdıysanız</h2>\n<p><a href=\"/haber/manifest-grubu-uyeleri\">Manifest’in altı üyesini, Big5’ten çıkışını ve hangi şarkılardan başlayabileceğinizi anlatan profilimizde</a> grubun Girne’den önceki Lefkoşa ve Wembley durakları da var. Yaklaşan konserler için <a href=\"/etkinlikler\">Ugavole Kıbrıs Etkinlik Takvimi</a> daha doğru adres.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<ul><li><a href=\"https://www.gisekibris.com/etkinlikler/manifest-29kasim\">Gişe Kıbrıs: 29 Kasım konser duyurusu</a></li><li><a href=\"https://www.gisekibris.com/etkinlikler/manifest\">Gişe Kıbrıs: 28 Kasım konser duyurusu</a></li><li><a href=\"https://www.kibrishaberbulteni.com/manifest-girne-konseri-28-29-kasim/\">Kıbrıs Haber Bülteni, 21 Kasım: ek konser haberi</a></li></ul>\n<p><em>Kapak temsili editoryal illüstrasyondur; gerçek sanatçıları, mekânı veya etkinliği göstermez.</em></p>"
}),
  editorial({
    "seo_title": "Elena Adamou: Limasol’da Nakış ve Zaman",
    "cover_alt": "Elena Adamou sergisinin zaman ve nakış temasını temsilen, kasnakta kumaş ve renkli ipliklerin illüstrasyonu",
    "slug": "elena-adamou-limasol-nakis-sergisi",
    "title": "Zaman İlmek İlmek Birikiyor: Elena Adamou’nun Limasol Sergisi",
    "excerpt": "Elena Adamou’nun ΔS ≥ 0 sergisi, 27 Kasım–9 Ocak arasında The Edit Gallery’de. Nakış, hafıza ve kadın emeği üzerinden zamana farklı bir bakış.",
    "category": "Kültür",
    "published_at": "2026-11-23T08:15:52+02:00",
    "cover_image": "/editorial/2026-11-23/elena-adamou-limasol-nakis-sergisi.webp",
    "original_source_url": "https://www.theeditgallery.com/exhibitions/%CE%B4s-%E2%89%A5-0/",
    "content": "<p>Bir nakışa bakarken yalnız desenini mi görürüz, yoksa onu yapan kişinin saatlerini de mi? Elena Adamou’nun Limasol’da açılacak <strong>ΔS ≥ 0</strong> başlıklı kişisel sergisi, bu soruyu kumaşlar ve nesneler üzerinden düşünmeye davet ediyor. The Edit Gallery’nin programında 27 Kasım 2026–9 Ocak 2027 tarihleri arasında yer alan sergi, yıl sonu sanat rotasına sakin tempolu bir durak ekliyor.</p>\n<h2>Elena Adamou’nun nakışlarında zamanın izi</h2>\n<p>Galerinin tanıtımına göre Adamou, bedenin ritimleri, gündelik hareketlerin tekrarı ve malzemelerdeki yavaş değişimlerle ilgileniyor. Time-Counters adlı nakışlarında üst üste eklenen ilmekler, el hareketlerinin izini biriktiriyor. Ortaya çıkan yüzey, bir desen olmasının yanında, onu üretmek için ayrılan zamanın kaydı olarak da okunabiliyor.</p>\n<p>Başlıktaki ifade termodinamiğin ikinci yasasına gönderme yapıyor. Sanatçı bunu fizik dersi vermekten çok, geçmişin malzemede nasıl iz bıraktığını araştırmak için bir çıkış noktası olarak kullanıyor. Serginin konusu, gündelik deneyimimizde zamanın saat kadranından daha farklı biçimlerde hissedilmesi.</p>\n<p>Yavaşça tamamlanan bir el işini düşünmek bu fikre yaklaşmanın basit bir yolu. Bitmiş parçaya tek bakışta ulaşırken, yapılışındaki duraklamaları ve tekrarları hemen göremeyiz. Sergi ziyaretinde ayrıntılara zaman ayırmak, ilk bakışta fark edilmeyen bu üretim izlerine dikkat etmeyi sağlayabilir.</p>\n<h2>Kişisel emekten ortak hafızaya</h2>\n<p>Cyprus Mail’in 21 Kasım tarihli haberi, sanatçının tekrarlanan el hareketlerini kuşaklar boyunca kadınların yaptığı işlerle ilişkilendirdiğini vurguluyor. Böylece tek bir kişinin çalışma süresi, daha uzun bir emek tarihinin yanına yerleşiyor. İplik, burada hem kullanılan malzeme hem de bu sürekliliği düşünmenin bir aracı.</p>\n<p>Lefkoşa doğumlu Adamou, resim ve kostüm tasarımı eğitimini Milano’daki Brera Güzel Sanatlar Akademisi’nde aldı. Galerinin biyografisine göre 2021’de Kıbrıs’a döndü; bugün Lefkoşa’da yaşıyor ve çalışıyor. Üretiminde nakışın yanında yerleştirme ve video da bulunuyor. Sergiye eşlik eden metni ise Iris Pissaride kaleme alıyor.</p>\n<h2>The Edit Gallery ziyaret takvimi</h2>\n<p>Açılış 27 Kasım Cuma günü 18.30–21.30 arasında yapılacak. Sonraki ziyaretler için normal saatler çarşamba–cuma 15.00–19.00 ve cumartesi 10.00–13.00. Pazartesi ve salı günleri randevuyla ziyaret edilebiliyor. Galeri, Limasol’da Agias Zonis 1, Nicolaou Pentadromos Center 23 adresinde; bilgi telefonu 25 251710.</p>\n<p>Açılış akşamının saatleri normal ziyaret düzeninden farklı. Özellikle yıl sonu tatillerinde yola çıkmadan önce galeriden teyit almak yararlı olur. Limasol’da bedensel deneyim ve zaman üzerine başka bir sanat durağı arayanlar, <a href=\"/haber/limasol-calliope-lia-haraki\">Lia Haraki’nin Calliope sergisine</a> de bakabilir; iki mekânın ziyaret takvimleri ayrı ayrı planlanmalı.</p>\n<h2>Kaynaklar ve görsel notu</h2><ul><li><a href=\"https://www.theeditgallery.com/exhibitions/%CE%B4s-%E2%89%A5-0/\" target=\"_blank\" rel=\"noopener noreferrer\">The Edit Gallery: resmî sergi ve sanatçı bilgileri</a></li><li><a href=\"https://cyprus-mail.com/2026/11/21/elena-adamou-presents-new-exhibition-at-the-edit-gallery\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail, 21 Kasım: sergi haberi</a></li><li><a href=\"https://www.philenews.com/events/ds-%E2%89%A5-0-i-elena-adamou-kenta-to-perasma-tou-chronou-sti-nea-tis-ekthesi/\" target=\"_blank\" rel=\"noopener noreferrer\">Philenews: Yunanca sergi programı</a></li></ul><p><em>Kapak, ImageGen ile üretilmiş temsili editoryal illüstrasyondur; gerçek etkinliği, sanatçıları, mekânı veya sergilenen eserleri göstermez.</em></p>"
}),
  editorial({
    "slug": "limasol-calliope-lia-haraki",
    "title": "Limasol’da Sanatın İçine Bir Yolculuk: Lia Haraki’nin Calliope Sergisi",
    "excerpt": "Lia Haraki’nin Sanctuary of Calliope sergisi 21 Kasım–17 Ocak arasında PSI Foundation’da. Ses, hareket ve katılımcı deneyimler aynı mekânda buluşuyor.",
    "category": "Kültür",
    "published_at": "2026-11-21T11:56:14+02:00",
    "cover_image": "/editorial/2026-11-21/limasol-calliope-lia-haraki.webp",
    "original_source_url": "https://psi.art/exhibitions/sanctuary-of-calliope-lia-haraki/",
    "content": "<p>Limasol’da bu kez sergi gezisinin ritmini yalnız duvarlardaki işler belirlemiyor. Lia Haraki’nin <strong>Sanctuary of Calliope</strong> projesi, sesin, bedenin ve ziyaretçinin kendi temposunun buluştuğu bir deneyim öneriyor. PSI Foundation ile PELMA iş birliğinde hazırlanan sergi, 21 Kasım 2026’da başlayıp 17 Ocak 2027’ye kadar sürecek. Hafta sonu için farklı bir sanat durağı arayanların takvimine girebilecek bir buluşma.</p>\n<h2>Calliope sergisinde dinlemek de deneyimin parçası</h2>\n<p>PSI’ın tanıtımına göre proje, Haraki’nin 25 yılı aşan sanatsal araştırmalarını mekân, ses ve duyular üzerinden yeniden ele alıyor. Performans ve hareketin yanında katılımcı uygulamalar da var. Ziyaretçiden tek bir güzergâhı izlemesi veya belirli bir tepki vermesi beklenmiyor; katılmak, durmak, gözlemlemek ya da yalnızca dinlemek mümkün.</p>\n<p>Serginin adındaki Calliope, epik şiirin mitolojik esin perisi. Haraki’nin yorumunda bu figür; sezgi, empati ve dinlenme gibi kavramları öne çıkarıyor. Böylece sergi, bakılacak nesnelerin ötesinde, ziyaretçinin mekânda geçirdiği zamanı da yaratıcı sürecin içine almayı amaçlıyor.</p>\n<h2>Sergiye eşlik eden buluşmalar</h2>\n<p>Cyprus Mail’in 20 Kasım tarihli haberinde paralel programdan da ayrıntılar var. Vasileia Anaxagorou, 25 Kasım saat 19.00’da beden ve feminist hafıza üzerine bir konuşma yapacak. Haraki’nin 2 Aralık’taki performanslı konuşmasını, 9 Aralık’ta Erica Charalambous’un Calling Calliope buluşması izleyecek.</p>\n<p>Aralık takviminde ayrıca Haraki’nin 16 Aralık atölyesi, Eleana Alexandrou’nun 23 Aralık etkinliği ve 30 Aralık’ta kadın sanatçılara yönelik bir buluşma bulunuyor. Christos Hadjichristou ile Haraki’nin canlı performansı ise 13 Ocak için duyurulmuş durumda. Belirli bir etkinliği hedefleyenlerin onun saatini ayrıca kontrol etmesi yararlı; sergi ziyaret saatleriyle paralel program aynı şey değil.</p>\n<h2>Gitmeden önce takvime bakın</h2>\n<p>Açılış 21 Kasım’da saat 18.00’de. Normal ziyaret saatleri cumartesi ve pazar 16.00–21.00; 26–27 Aralık ile 2–3 Ocak tarihlerinde sergi kapalı. Giriş ücretsiz, rezervasyon gerekmiyor; ziyaretçiler mevcut kapasiteye göre sırayla kabul ediliyor. Mekân, Limasol’da Synergatismou 27 adresindeki eski keçiboynuzu deposunda.</p>\n<p>Bu tür bir ziyareti aceleye getirmemek iyi bir fikir: Önce mekânı dolaşıp sonra dikkatinizi çeken bir ses veya hareketin yanında biraz durabilirsiniz. Ada genelinde deneyime dayalı sanat duraklarını takip ediyorsanız, Lefkoşa’daki <a href=\"/haber/lefkosa-ars-memorativa-sergisi\">Ars Memorativa sergisi</a> de ayrı bir seçenek sunuyor.</p>\n<p><em>Kapak, yapay zekâyla üretilmiş temsili bir editoryal illüstrasyondur; serginin veya eserlerin gerçek görüntüsü değildir.</em></p><h2>Kaynaklar</h2><ul><li><a href=\"https://psi.art/exhibitions/sanctuary-of-calliope-lia-haraki/\" target=\"_blank\" rel=\"noopener noreferrer\">PSI Foundation: resmî sergi bilgileri</a></li><li><a href=\"https://cyprus-mail.com/2026/11/20/lia-haraki-presents-sanctuary-of-calliope\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail, 20 Kasım 2026: paralel program</a></li></ul>",
    "seo_title": "Calliope Sergisi: Lia Haraki Limasol’da",
    "cover_alt": "Calliope sergisini temsilen, tüller ve ses dalgaları arasında dinleyen ziyaretçilerin illüstrasyonu"
}),
  editorial({
    "slug": "lefkosa-handmade-noel-pazari-2026",
    "title": "Lefkoşa Noel Pazarı hangi gün açık? İki adresin saatleri",
    "excerpt": "Lefkoşa Noel Pazarı için Eleftheria Meydanı ile İplik Pazarı Sokağı’nın açılış saatlerini, 27 Aralık’a kadarki günleri ve çocuk programını karşılaştır.",
    "category": "Yaşam",
    "published_at": "2026-11-21T11:56:14+02:00",
    "cover_image": "/editorial/2026-11-21/lefkosa-handmade-noel-pazari-2026.webp",
    "original_source_url": "https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=8",
    "content": "<p>Lefkoşa Noel Pazarı’nı ararken karşına iki adres çıkıyorsa önce saate bak. 19 ve 20 Aralık’ta <strong>İplik Pazarı Sokağı’ndaki</strong> yeni yıl pazarı saat 10.00’da, <strong>Eleftheria Meydanı’ndaki</strong> Handmade in Cyprus ise 11.00’de açılıyor.</p>\n<h2>Eleftheria Meydanı’nda tezgâhlar ne zaman açık?</h2>\n<p>Belediye programının sekizinci sayfasında iki ayrı takvim yan yana duruyor. Davila Hendeği’ndeki eğlence alanının saatleriyle meydandaki el işi pazarının saatleri farklı. Handmade in Cyprus için bakacağın başlık “Χριστουγεννιάτικη Αγορά Πλατείας Ελευθερίας”. Kıbrıs saatiyle program şöyle.</p>\n<ul><li><strong>19–20 Aralık, cumartesi ve pazar</strong> · 11.00–20.00</li><li><strong>21–23 Aralık, pazartesiden çarşambaya</strong> · 17.00–21.00</li><li><strong>24 Aralık Perşembe</strong> · 11.00–20.00</li><li><strong>27 Aralık Pazar</strong> · 11.00–20.00</li></ul>\n<p>Öğle arasında uğramayı düşünüyorsan 21, 22 ve 23 Aralık’ı ele. İş çıkışında ancak 20.00’den sonra meydana varabiliyorsan da tam tersine bu üç akşamı seç. 25 ve 26 Aralık için listede el işi pazarı görünmüyor. Önceki iki hafta sonu 28–29 Kasım ve 12–13 Aralık’tı.</p>\n<h2>Aynı tezgâhı ertesi gün bulabilir misin?</h2>\n<p>Bir seramiği beğenip sonra dönmeyi düşünüyorsan yapan kişinin adını al. Cyprus Mail’in aktardığı plana göre sezon boyunca 200’ü aşkın üretici katılıyor. Bir günde 45’ten fazla üretici yer alıyor ve ertesi gün tezgâhlar el değiştirebiliyor.</p>\n<h2>Çocuklarla gitmek için hangi saati seçmeli?</h2>\n<p>Organizatör çocuklara ücretsiz sanat ve el işi etkinlikleri duyurdu. Belirli bir etkinliğe yetişmek isteyenler için belediye kitapçığında iki örnek var. 20 Aralık Pazar 15.30’da meydanda dans gösterisi başlıyor. 27 Aralık Pazar ise 11.00–12.00 arasında etkileşimli masal anlatımı var. O gün pazar açılır açılmaz gidersen hikâyenin başını da yakalayabilirsin.</p>\n<h2>Surlariçi’ndeki pazarın farkı ne?</h2>\n<p>Lefkoşa Gençlik Derneği’nin <a href=\"/haber/lefkosa-iplik-pazari-yeni-yil-2026\">İplik Pazarı Sokağı’ndaki programı</a> iki günlük. 20 Aralık’tan sonra Eleftheria’daki saatleri bu sokağa uyarlama. Şehir dışında bir gün geçirmek istersen <a href=\"/haber/kibris-noel-koyleri-2026-takvimi\">Noel köylerinin ayrı takviminden</a> açık günleri karşılaştırabilirsin.</p>\n<p><em>Kapak, yapay zekâyla hazırlanan temsili bir çizimdir.</em></p>\n<h2>Kaynaklar</h2>\n<ul><li><a href=\"https://www.nicosia.org.cy/uploads/XMAS/ab8f718100.pdf#page=8\">Lefkoşa Belediyesi, 2026 programı, 6–8. sayfalar</a></li><li><a href=\"https://www.nicosia.org.cy/el/christmas-2026\">Belediyenin Noel etkinlikleri sayfası</a></li><li><a href=\"https://lefkosagenclik.org/etkinlikler/71\">Lefkoşa Gençlik Derneği, yer ve tarih duyurusu</a></li><li><a href=\"https://cyprus-mail.com/2026/11/20/a-european-style-christmas-market-in-heart-of-nicosia\">Cyprus Mail, üreticiler ve çocuk etkinlikleri, 20 Kasım 2026</a></li></ul>",
    "updated_at": "2026-12-19T17:56:15+02:00",
    "seo_title": "Lefkoşa Noel Pazarı 2026: Günler ve Saatler",
    "cover_alt": "Lefkoşa Noel pazarını temsilen, seramik ve sepetlerle dolu el işi tezgâhlarının illüstrasyonu"
}),
  editorial({
    "slug": "limasol-dance-fotograf-sergisi",
    "title": "Dansın Bir Karelik Ömrü: Limasol’da DANCE Fotoğraf Sergisi",
    "excerpt": "Lumière Gallery’deki DANCE sergisi, dans ile fotoğrafı buluşturuyor. 19 Kasım–31 Aralık programının ziyaret saatleri ve serginin odağı.",
    "category": "Kültür",
    "published_at": "2026-11-21T11:56:14+02:00",
    "cover_image": "/editorial/2026-11-21/limasol-dance-fotograf-sergisi.webp",
    "original_source_url": "https://cyprus-mail.com/2026/11/18/exhibition-celebrates-200-years-of-photography",
    "content": "<p>Bir dans adımı bittiğinde geriye ne kalır? Limasol’daki <strong>DANCE</strong> sergisi, bu soruya fotoğraf üzerinden yaklaşan yeni bir kültür durağı. Lumière Contemporary Art Gallery ile Kıbrıs Fotoğraf Derneği’nin Limasol şubesinin hazırladığı karma sergi, 19 Kasım–31 Aralık 2026 takvimiyle sanatseverleri bekliyor. Bedenin hareketini tek bir karede izlemek isteyenler için yıl sonuna uzanan bir ziyaret fırsatı sunuyor.</p>\n<h2>DANCE sergisinde hareketi durdurunca görünenler</h2>\n<p>Cyprus Mail’in 18 Kasım tarihli haberine göre seçki, açık çağrıya katılan Kıbrıs’tan ve yurt dışından fotoğrafçıların çalışmalarını bir araya getiriyor. Serginin merkezinde hareket ile duruş, beden ile mekân ve zaman ile fotoğraf anı arasındaki ilişkiler bulunuyor. Düzenleyiciler projeyi fotoğrafın 200 yılına adanan bir kutlama çerçevesinde sunuyor.</p>\n<p>Dansı fotoğrafta izlerken ilginç olan, hareketin devamını zihnimizde tamamlamamız. Bir bedenin yöneldiği boşluk ya da kadrajın kenarında kalan bir jest, bakışı görüntünün dışına taşıyabilir. Sergiye bu sorularla yaklaşmak için profesyonel fotoğrafçı veya dansçı olmak gerekmiyor; bir karenin sizi neden durdurduğunu düşünmek yeterli bir başlangıç.</p>\n<h2>Aynı tema, farklı bakışlar</h2>\n<p>Philenews’in etkinlik tanıtımı, katılımcıların farklı estetik tercihler, teknikler ve kişisel yorumlarla insan hareketini ele aldığını belirtiyor. Böylece ortak bir konu, tek tip görüntüye dönüşmeden farklı bakışların karşılaştırılmasına alan açıyor. Serginin duyurulan odağı, dansın enerjisi kadar hareketin taşıdığı duygular.</p>\n<p>Ziyaret sırasında iki fotoğrafı yan yana düşünmek küçük bir izleme oyunu olabilir: Birinde dikkatinizi bedene, diğerinde ışığa veya boşluğa verin. Ardından ilk baktığınız kareye dönün. Bu, sergide belirli eserlerin nasıl göründüğüne dair bir tarif değil; fotoğrafa daha yavaş bakmak için basit bir öneri. Hangi görüntünün hangi duyguyu uyandıracağı ise izleyiciye kalıyor.</p>\n<h2>Yıl sonuna kadar ziyaret</h2>\n<p>Philenews programında açılış 19 Kasım saat 18.30 olarak yer alıyor; bu saat normal ziyaret saatleriyle karıştırılmamalı. Sergi için duyurulan düzen çarşamba, perşembe ve cuma 16.00–19.30, cumartesi 11.00–13.00. Bitiş tarihi 31 Aralık. Özellikle tatil dönemine yakın bir gün planlayanlar, galeriye 25 344141 numarasından ulaşarak saatleri teyit edebilir.</p>\n<p>Fotoğrafı farklı bir ortamda ele alan başka bir ada sergisini de keşfetmek isterseniz <a href=\"/haber/larnaka-batik-fotograf-sergisi\">Larnaka’daki batık fotoğrafları sergisi</a> hakkındaki yazımıza göz atabilirsiniz. İki ayrı konu, tek bir görüntünün bakışımızı nasıl yönlendirebildiğini düşünmek için güzel bir karşılaştırma sunuyor.</p>\n<p><em>Kapak, yapay zekâyla üretilmiş temsili bir editoryal illüstrasyondur; sergideki bir eseri veya gerçek etkinlik görüntüsünü göstermez.</em></p><h2>Kaynaklar</h2><ul><li><a href=\"https://cyprus-mail.com/2026/11/18/exhibition-celebrates-200-years-of-photography\" target=\"_blank\" rel=\"noopener noreferrer\">Cyprus Mail, 18 Kasım 2026: sergi haberi</a></li><li><a href=\"https://www.philenews.com/events/dance-200-chronia-fotografias-o-choros-mesa-apo-ton-fotografiko-fako/\" target=\"_blank\" rel=\"noopener noreferrer\">Philenews: sergi ve ziyaret programı</a></li></ul>",
    "seo_title": "DANCE: Limasol’da Dans Fotoğrafları Sergisi",
    "cover_alt": "DANCE fotoğraf sergisini temsilen, kamera ve hareket izleriyle bir dansçı illüstrasyonu"
}),
  editorial({
    "slug": "lefkosa-ars-memorativa-sergisi",
    "title": "Lefkoşa’da Hafızanın Üç Odası: Ars Memorativa Açılıyor",
    "excerpt": "Ars Memorativa, 21 Kasım’da Eski Fransız Kültür Derneği’nde açılıyor. Üç deneyim alanı, dans performansı ve sanatçılar için ayrı başvuru takvimi.",
    "category": "Kültür",
    "published_at": "2026-11-20T10:18:23+02:00",
    "cover_image": "/editorial/2026-11-19/lefkosa-ars-memorativa-sergisi.webp",
    "original_source_url": "https://www.lefkosabelediyesi.org/haberler/eklektik-manifestin-ikinci-etab%C4%B1-21-kasimda-aciliyor",
    "content": "<p>Aynı fotoğrafa başka bir sırayla bakınca hatırladığımız şey de değişir mi? Lefkoşa'da açılacak Ars Memorativa, ziyaretçiyi bu tür soruların içine davet ediyor. Eklektik Manifest'in ikinci edisyonunun yeni sergi etabı, 21 Kasım Cumartesi saat 19.00'da Eski Fransız Kültür Derneği'nde açılacak ve 25 Aralık'a kadar ziyaret edilebilecek.</p>\n<h2>Ars Memorativa’da montaj, kadraj ve kayıt</h2>\n<p>Lefkoşa Türk Belediyesi'nin 18 Kasım duyurusuna göre ARKHE Lefkoşa'nın organize ettiği proje, belediye ve Vedat Kaner Vakfı iş birliğiyle hazırlanıyor. Ulus Baker'in görüntü ve kayıt üzerine düşüncelerinden hareket eden sergide Montaj Odası, Kadraj Odası ve Kayıt Odası bulunuyor. Yapay zekâ desteğiyle geliştirilen bu alanlar, görüntülerle sözcüklerin farklı düzenlemelerini deneyime dönüştürüyor.</p>\n<p>Thomas Balkenhol'un Baker'in ODTÜ GİSAM ders kayıtlarından hazırladığı deneysel film de programda. Açılışta ise Parçalı Anlar adlı dans performansı sunulacak. Koreografi ve kostümler Handan Ergiydiren'e, ses tasarımı Ataman Kınış'a ait; sahnede ARUCAD öğrencileri Nehir Nur Çelik ve İdil İlgi Kabakçı olacak.</p>\n<h2>İzleyici takvimiyle sanatçı takvimini ayırın</h2>\n<p>Projeye eserle katılmak isteyenler için farklı bir takvim var. Belediyenin 12 Kasım tarihli açık çağrısında son başvuru 15 Aralık 2026, seçilen çalışmaların karma sergi açılışı ise 15 Ocak 2027 olarak belirtiliyor. Dolayısıyla kasımdaki sergiyi gezmekle ocaktaki karma sergiye başvurmak aynı işlem değil.</p>\n<p>Çağrı; video, fotoğraf, ses, arşiv ve yeni medya çalışmalarına açık. Bireysel veya kolektif başvurularda mevcut işler ve yeni üretim önerileri değerlendirilebiliyor. Dosyada kısa özgeçmiş, eser bilgileri, en fazla 500 kelimelik proje açıklaması, temayla ilişki, görseller veya izleme bağlantıları ve teknik ihtiyaçlar isteniyor. Ayrıntılı listeyi hazırlığa başlamadan resmî çağrıdan okumak, dosyada eksik bırakmamak açısından yararlı.</p>\n<h2>Bir kayda ikinci kez bakmak</h2>\n<p>Serginin önerdiği bakış, gündelik hayatta da tanıdık: Telefonda duran eski bir fotoğraf bazen görüntüde olmayan bir sesi, bir kişiyi veya bir yolculuğu hatırlatıyor. Aynı kareyi yanına başka bir görüntü koyarak görmek, bu çağrışımı değiştirebilir. Buradaki merak da teknolojinin kendisinden çok, seçme ve yan yana getirme biçimlerimizin hafızaya nasıl dokunduğunda.</p>\n<p>Açılış performansını izlemek istiyorsanız 21 Kasım saatini esas alın; sonraki günler için günlük ziyaret saatlerini ARKHE'den kontrol edin. Duyuru her günün açılış ve kapanış saatlerini vermiyor. Lefkoşa'da sanat gezisine başka bir durak eklemek isteyenler <a href=\"/haber/lefkosa-saray-sanat-turu\">21 Kasım'daki saray ve sanat turuna</a> da bakabilir; o etkinliğin başvuru koşulları ayrıca geçerli.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.lefkosabelediyesi.org/haberler/eklektik-manifestin-ikinci-etab%C4%B1-21-kasimda-aciliyor\">LTB, 18 Kasım duyurusu</a>; <a href=\"https://www.lefkosabelediyesi.org/haberler/eklektik-manifestin-2-edisyonu-ars-memorativa-icin-sanatc%C4%B1lara-acik-cagri\">LTB açık çağrısı</a>; <a href=\"https://www.kibrispostasi.com/c49-KULTUR-SANAT/n620244-eklektik-manifestin-ars-memorativa-sergisi-21-kasimda-sanatseverlerle-bulusuyor\">Kıbrıs Postası</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek mekânı, eserleri veya sanatçıları göstermez.</p>",
    "seo_title": "Ars Memorativa: Lefkoşa’da Üç Odalı Sergi",
    "cover_alt": "Ars Memorativa sergisini temsilen, yansıtılmış görüntüler ve dansçı siluetleriyle tarihî bir salon"
}),
  editorial({
    "slug": "girne-yetenek-iyilik-adina-sergisi",
    "title": "Girne’de Sanatın Patili Dostları: Yetenek İyilik Adına Sergisi",
    "excerpt": "Yetenek İyilik Adına sergisi Girne’de 27 Kasım’a kadar gezilebiliyor. Gelirin Kyrenia Animal Rescue’ya aktarılması planlanıyor; yer ve ziyaret bilgileri.",
    "category": "Yaşam",
    "published_at": "2026-11-20T10:18:23+02:00",
    "cover_image": "/editorial/2026-11-19/girne-yetenek-iyilik-adina-sergisi.webp",
    "original_source_url": "https://www.girnebelediyesi.com/yetenek-iyilik-adina-uluslararasi-yardim-sergisi-acildi/",
    "content": "<p>Girne'de bir sergi gezisinin bu kez patili bir dayanışma tarafı var. Yetenek İyilik Adına adlı uluslararası yardım sergisi, 17 Kasım Salı günü Girne Belediyesi Yeni Hizmet Binası Sergi Salonu'nda açıldı. Belediyenin ertesi gün yayımladığı duyuruya göre sergiden elde edilecek tüm gelirin Kyrenia Animal Rescue'ya, kısa adıyla KAR'a bağışlanması planlanıyor.</p>\n<h2>Yetenek İyilik Adına: şehirlerden gelen ilham</h2>\n<p>Belediyenin katkılarıyla düzenlenen buluşma, farklı ülkelerden sanatçıları, fotoğrafçıları ve genç yetenekleri aynı salonda bir araya getiriyor. Çalışmaların konuları arasında şehirler, ülkeler ve mimari yapılar bulunuyor. Ziyaret süresi 27 Kasım'a kadar devam ediyor; duyuruda salonun mesai saatleri içinde gezilebileceği belirtiliyor.</p>\n<p>Bu nedenle akşam yemeğinden sonra kendiliğinden uğranacak bir etkinlik gibi planlamamakta fayda var. Gideceğiniz günün salon saatini belediyeden öğrenerek kısa bir şehir molasına dönüştürebilirsiniz. Açıklamada eser fiyatları, bağışların toplam tutarı veya gerçekleşmiş bir para aktarımı duyurulmuyor; açıklanan, elde edilecek gelirin yönlendirileceği kurum.</p>\n<h2>Gelirin adresi KAR</h2>\n<p>KAR'ın kendi sitesinde çalışmaları, ihtiyaç içindeki hayvanlara barınma sağlamak, rehabilitasyonlarına destek olmak ve kalıcı yuvalar bulmak etrafında anlatılıyor. Kurum yalnız bağış seçeneği sunmuyor: Gönüllülük, geçici yuva, hayvan sponsorluğu ve yardım mağazaları da destek yolları arasında yer alıyor.</p>\n<p>Geçici yuva programı, örneğin ameliyat sonrası toparlanan ya da bir yerden başka bir yere geçiş sürecindeki kedi ve köpeklerin kısa süreli bakımını kapsayabiliyor. Bu bilgi, serginin desteklemeyi amaçladığı çalışmanın yalnızca bir günlük etkinlikten ibaret olmadığını gösteriyor. Burada belirli bir hayvanın hikâyesini veya bir bağışın kesin sonucunu varsaymak yerine, kurumun açıkladığı faaliyetlere bakmak mümkün.</p>\n<h2>Bir tabloyla başlayan sohbet</h2>\n<p>Bizce serginin hoş yanı, sanat merakıyla hayvan sevgisini aynı ziyaretin içinde buluşturması. Arkadaşınızla bir şehir resminin önünde durup orada yaşamak isteyip istemediğinizi konuşabilir, ardından serginin dayanışma amacını öğrenebilirsiniz. Bir eseri beğenmenin kişisel tarafıyla, bir yerel girişimin ne yaptığını merak etmek birbirini tamamlıyor.</p>\n<p>Sanat satın almayı düşünüyorsanız eser bilgilerini ve ödeme sürecini doğrudan sergi görevlilerine sorun. Yalnız gezmek isteyenler de günlük erişim koşullarını önceden öğrenebilir. Adanın hayvanlarla kurduğu gündelik ilişki üzerine başka bir okuma için <a href=\"/haber/kibris-kedileri-adanin-gorunmez-ev-sahipleri\">Kıbrıs kedileri yazımıza</a> göz atabilirsiniz. Sergi ise bu ilişkiye kültür hayatının içinden katılan, süresi belli bir yerel buluşma sunuyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.girnebelediyesi.com/yetenek-iyilik-adina-uluslararasi-yardim-sergisi-acildi/\">Girne Belediyesi, 18 Kasım</a>; <a href=\"https://kktc.news/yetenek-iyilik-adina-uluslararasi-yardim-sergisi-acildi/\">KKTC News</a>; <a href=\"https://www.kartrnc.org/\">KAR resmî sitesi</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek eserleri, salonu veya sergide hayvan bulunduğunu göstermez.</p>",
    "seo_title": "Yetenek İyilik Adına: Girne’de Yardım Sergisi",
    "cover_alt": "Yetenek İyilik Adına sergisini temsilen, renkli tabloların önünde dinlenen köpek ve kedi illüstrasyonu"
}),
  editorial({
    "slug": "lefkosa-androulidakis-gitar-resitali",
    "title": "Lefkoşa’da Altı Telle Bir Akşam: Androulidakis Resitale Geliyor",
    "excerpt": "Manolis Androulidakis, 5–6 Aralık gitar seminerini 6 Aralık’ta CyBC’de bir resitalle tamamlayacak. Dinleyici ve katılımcılar için program ayrıntıları.",
    "category": "Eğlence",
    "published_at": "2026-11-20T10:18:23+02:00",
    "cover_image": "/editorial/2026-11-19/lefkosa-androulidakis-gitar-resitali.webp",
    "original_source_url": "https://cyprus-mail.com/2026/11/18/greek-guitarist-composer-androulidakis-to-lead-december-seminar-perform-nicosia-recital",
    "content": "<p>Lefkoşa'nın aralık takvimine, sahnede tek gitarın olduğu bir müzik akşamı ekleniyor. Giritli besteci ve gitarist Manolis Androulidakis, 6 Aralık Pazar saat 20.00'de CyBC'nin küçük tiyatrosunda Greek Music on Six Strings adlı resitalini sunacak. Program, AMusEd'in düzenlediği iki günlük gitar seminerinin ardından dinleyiciyle buluşacak.</p>\n<h2>Androulidakis ile önce atölye, sonra resital</h2>\n<p>Cyprus Mail'de 18 Kasım'da yayımlanan organizasyon duyurusuna göre seminer 5–6 Aralık'ta yapılacak. Orta düzey gitar bilgisi ve deneyimi olan katılımcılara yönelik çalışma; müzisyenleri, gitar öğretmenlerini ve genç gitaristleri hedefliyor. Yunan müziğine ilgi duyan meraklıların da katılımına açık olduğu belirtiliyor.</p>\n<p>Seminerin merkezinde, Yunan melodilerini tek gitara uyarlarken daha katmanlı bir ses elde etme yaklaşımı var. Konser ise bu çalışmayı yalnız uygulayarak öğrenmek isteyenlere değil, dinleyerek keşfetmek isteyen daha geniş bir kitleye açıyor. İki günlük eğitime katılmakla pazar akşamı resitali izlemek, programın farklı seçenekleri.</p>\n<h2>Sanatçının farklı müzik alanları</h2>\n<p>Androulidakis'in çalışmaları klasik beste, geleneksel Yunan müziği ve popüler müzik arasında uzanıyor. Bu farklı alanların tek bir enstrümanda buluşması, tanıdık bir melodiyi alışılmış eşliklerinden ayrılmış hâliyle dinleme fikrini de çekici kılıyor. Konser repertuvarındaki eserlerin tek tek isimleri ise açıklanmıyor; belirli bir şarkıyı duyacağınız beklentisiyle gitmemek gerekiyor.</p>\n<p>Organizatör AMusEd, resmî sitesinde enstrüman derslerinin yanı sıra erken çocukluk müzik programları ve eğitimcilere yönelik çalışmalar yürüttüğünü anlatıyor. Müziği öğrenmenin yanında paylaşmayı ve birlikte deneyimlemeyi de faaliyetlerinin merkezine koyuyor. Bu çerçevede seminer, düzenli ders programının dışından gelen bir sanatçıyla buluşma olanağı sunuyor.</p>\n<h2>Dinlerken küçük ayrıntıların peşine düşün</h2>\n<p>Solo bir resitalde dikkati yalnız melodide tutmak zorunda değilsiniz. Bir cümlenin nerede yavaşladığını, bir sesin ne kadar sürdüğünü veya sessizliğin müziğe nasıl karıştığını izlemek de akşamı kişisel bir keşfe dönüştürebilir. Enstrüman çalmıyor olmak böyle bir dinleme deneyimine engel değil; bir parçayı sevmek için önce tekniğini çözmek gerekmiyor.</p>\n<p>Katılım düşünüyorsanız seminer kayıt koşullarını ve resital biletini ayrı ayrı kontrol edin. Haber biletler için More.com'a yönlendiriyor; bu yazıda doğrulanmış bir ücret veya kalan koltuk sayısı vermiyoruz. Eğitim için AMusEd'in 70009039 numaralı bilgi hattı kullanılabilir. Adadaki diğer müzik seçeneklerini merak edenler <a href=\"/haber/maria-papageorgiou-rialto-konseri\">Maria Papageorgiou'nun Rialto konseri haberine</a> de bakabilir; her etkinliğin tarihi ve koşulları kendi programına göre değerlendirilmeli.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://cyprus-mail.com/2026/11/18/greek-guitarist-composer-androulidakis-to-lead-december-seminar-perform-nicosia-recital\">Cyprus Mail, 18 Kasım tarihli basın duyurusu</a>; <a href=\"https://www.amusedcy.com/\">AMusEd resmî sitesi</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; sanatçının veya gerçek konser salonunun fotoğrafı değildir.</p>",
    "seo_title": "Androulidakis: Lefkoşa’da Gitar Resitali",
    "cover_alt": "Androulidakis gitar resitalini temsilen, Lefkoşa manzaralı sahnede sandalyeye yaslanmış klasik gitar"
}),
  editorial({
    "slug": "girne-cocuklar-zeytin-hasadi",
    "title": "Girne’de Ders Zeytin Ağacının Altında: 177 Çocuk Hasatta",
    "excerpt": "Girne Zeytinlik Kent Evi’nde dört okuldan 177 çocuk zeytin topladı, çakistes hazırladı. Belediyenin 13 Kasım duyurusundaki etkinliğin ayrıntıları.",
    "category": "Yaşam",
    "published_at": "2026-11-17T09:10:44+02:00",
    "cover_image": "/editorial/2026-11-17/girne-cocuklar-zeytin-hasadi.webp",
    "original_source_url": "https://www.girnebelediyesi.com/ogrenciler-girne-zeytinlik-kent-evinde-zeytin-hasadina-katildi/",
    "content": "<p>Kahvaltı tabağındaki zeytin, bu kez bir okul etkinliğinin başrolünde. Girne Belediyesi'nin 13 Kasım tarihli açıklamasına göre dört ilkokuldan 177 öğrenci, Zeytinlik Kent Evi'nde zeytin hasadına katıldı. Çocuklar yalnız ağaçtan ürün toplamadı; sofrada karşılarına çıkan tanıdık bir yiyeceğin hazırlık aşamalarını da yakından gördü.</p>\n<h2>Girne’de zeytin hasadı: dört okul aynı bahçede</h2>\n<p>Etkinlikte 23 Nisan, Hasan Cafer, Karaoğlanoğlu ve Mustafa Çağatay ilkokullarından öğrenciler yer aldı. Belediye ekibi zeytinin tarihini, hasat yöntemlerini ve sofraya uzanan yolunu anlattı. Yeşil ve siyah zeytinlerin ayrılması, çakistes için kırma işlemi, siyah zeytinin kurulması ve zeytinyağı elde etme yöntemleri programın konuları arasındaydı.</p>\n<p>Öğrenciler kendi seçtikleri zeytinlerle hazırladıkları siyah zeytinleri ve çakistesi evlerine götürdü. Böylece etkinliğin hatırası, eve taşınabilen bir ürüne dönüştü. Duyuruda etkinliğin kesin günü ayrıca belirtilmediği için bu haberi 17 Kasım'da gerçekleşmiş yeni bir hasat olarak değil, 13 Kasım açıklamasının aktardığı yerel yaşam haberi olarak ele alıyoruz.</p>\n<h2>Tanıdık bir yiyeceğe yeniden bakmak</h2>\n<p>Bu buluşmanın ilgi çekici yanı, gündelik hayatta kolayca gözden kaçabilen bir soruyu öne çıkarması: Sofraya gelen ürün, o noktaya ulaşana kadar hangi ellerden geçiyor? Bir kavanozu market rafında görmekle hazırlanışına katılmak, aynı yiyeceğe iki farklı açıdan bakma fırsatı sunuyor. Etkinliği yalnız bir gezi haberi olmaktan çıkaran da bu küçük bakış değişimi.</p>\n<p>Bizce yerel kültürü çocuklarla konuşmanın güzel başlangıçlarından biri, evde zaten kullanılan malzemeleri merak etmek. Zeytinin hangi köyden geldiği, ailede kimin nasıl hazırladığı veya pazarda neden farklı çeşitlerin bulunduğu üzerine sohbet etmek için büyük bir organizasyon gerekmiyor. Bu sorular, çocukların kendi gözlemlerini anlatmasına alan açabilir; doğru cevabı hemen yetişkinin vermesi de şart değil.</p>\n<h2>Evde sohbeti sürdürmek için</h2>\n<p>Aileler benzer bir deneyimin ardından çocuktan en çok şaşırdığı aşamayı anlatmasını isteyebilir. Birlikte küçük bir resim çizmek veya ürünün ağacından sofraya yolculuğunu sıralamak da sohbeti somutlaştırabilir. Bunlar belediyenin açıkladığı programın ek bölümleri değil, Ugavole'nin etkinlikten hareketle sunduğu basit fikirler.</p>\n<p>Yerel ürünlerle tanışmayı hafta sonuna taşımak isteyenler için <a href=\"/haber/kibrista-pazar-alisverisinin-yazilmamis-kurallari\">Kıbrıs'ta pazar alışverişi rehberimiz</a> de ilgili bir okuma. Üreticiye soru sormak, yalnız ne satın aldığımızı değil, yaşadığımız adanın mutfak hafızasını da merak etmenin bir yolu olabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.girnebelediyesi.com/ogrenciler-girne-zeytinlik-kent-evinde-zeytin-hasadina-katildi/\">Girne Belediyesi, 13 Kasım</a>; <a href=\"https://kktc.news/ogrenciler-girne-zeytinlikte-zeytin-hasadi-yapti/\">KKTC News, 13 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek öğrencileri veya etkinlik anını göstermez.</p>",
    "seo_title": "Girne’de Zeytin Hasadı: 177 Çocuk Katıldı",
    "cover_alt": "Girne’deki zeytin hasadını temsilen, zeytin sepetlerinin başındaki çocukların illüstrasyonu"
}),
  editorial({
    "slug": "kibris-grape-escape-2026",
    "title": "Kıbrıs’ta Beş Bağ Rotası: Grape Escape Kasım Sonunda",
    "excerpt": "Grape Escape için 28–29 Kasım duyurusu yayımlandı. Beş üretici, seans saatleri, her durak için ayrı ücret ve rezervasyon öncesi kontrol notları.",
    "category": "Yemek",
    "published_at": "2026-11-17T09:10:44+02:00",
    "cover_image": "/editorial/2026-11-17/kibris-grape-escape-2026.webp",
    "original_source_url": "https://www.checkincyprus.com/article/90471/5-apo-ta-pio-xekhorista-kupriaka-oinopoieia-anoigoun-tis-portes-tous/",
    "content": "<p>Kasımın son hafta sonu için şehirden uzak bir gastronomi planı arayanlara beş duraklı bir haber var. Check In Cyprus'un 16 Kasım tarihli duyurusuna göre The Grape Escape, 28–29 Kasım 2026'da Zambartas, Vlassides, Kyperounda, Argyrides ve Tsiakkas üreticilerini aynı programda buluşturacak. Ziyaretçiler kendi rotalarını kendileri oluşturabilecek.</p>\n<h2>Grape Escape için her durağın rezervasyonu ayrı</h2>\n<p>Duyurudaki ücret kişi başına, her üretici için ayrı ayrı 10 avro. Listelenen tadım saatleri 11.00, 13.00 ve 15.00; her seans 90 dakika sürüyor. Rezervasyonun seçilen üreticiyle doğrudan yapılması öneriliyor. Bu nedenle beş ismi aynı listede görmek, tek ücretin bütün ziyaretleri kapsadığı anlamına gelmiyor.</p>\n<p>Bu program bilgileri Check In Cyprus haberine dayanıyor. Kontrol sırasında Tsiakkas'ın resmî etkinlik sayfasında aynı hafta sonunun ayrıntılı programı yer almıyordu. Gitmeden önce seçtiğiniz işletmeden tarih, seans, ücret ve yer durumunu teyit edin; haber duyurusunu tamamlanmış bir rezervasyon gibi değerlendirmeyin.</p>\n<h2>Bir aile hikâyesine de uğramak</h2>\n<p>Rotadaki isimlerden Tsiakkas, kendi tarihçesinde başlangıcını 1988'e ve Pelendri dışındaki küçük bir üretime bağlıyor. İlk yıl 500 şişeyle başlayan aile işletmesi, bugün ikinci kuşağın da çalıştığı bir yapıya sahip. Resmî tanıtımında Yiannoudin, Promara, Xynisteri ve Vamvakada gibi yerel üzüm çeşitlerini öne çıkarıyor.</p>\n<p>Bu geçmiş, ziyaret sırasında sorulabilecek güzel sorular da veriyor: Bir aile işletmesinde kuşak değişince üretime bakış nasıl değişir? Yerel bir üzümün adı, yetiştiği yerle nasıl ilişkilidir? Bir tadımı yalnız beğenilen şişeyi seçme anı olarak değil, ürünün arkasındaki insanlarla tanışma fırsatı olarak düşünmek geziye başka bir boyut katabilir.</p>\n<h2>Az durak, daha rahat bir gün</h2>\n<p>Ugavole'nin planlama önerisi, listedeki her yere yetişmeye çalışmadan önce iki durak arasındaki yol süresini hesaplamak. Doksan dakikalık seansların arasına ulaşım ve yemek molası da girecek. Özellikle arkadaş grubuyla gidiyorsanız ortak bir başlangıç saati ve dönüş planı belirlemek, günün geri kalanını sürekli saate bakarak geçirmeyi önleyebilir.</p>\n<p>Rezervasyon sırasında hangi dilde anlatım yapıldığını ve tadıma katılmayan refakatçiler için koşulları da sorun; mevcut duyuru bu ayrıntıları açıklamıyor. Ada mutfağını üreticiyle sohbet ederek keşfetme fikri hoşunuza gidiyorsa <a href=\"/haber/kibrista-pazar-alisverisinin-yazilmamis-kurallari\">Kıbrıs'ta pazar alışverişi rehberimiz</a> de başka bir başlangıç sunuyor. Rotayı sizin merakınız belirlesin; durak sayısı tek başına iyi bir gezi ölçüsü değil.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.checkincyprus.com/article/90471/5-apo-ta-pio-xekhorista-kupriaka-oinopoieia-anoigoun-tis-portes-tous/\">Check In Cyprus, 16 Kasım</a>; <a href=\"https://tsiakkaswinery.com/winery\">Tsiakkas tarihçesi</a>; <a href=\"https://tsiakkaswinery.com/events\">Tsiakkas etkinlik sayfası</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; belirli bir işletmenin fotoğrafı değildir.</p>",
    "seo_title": "Grape Escape 2026: Kıbrıs’ta Beş Bağ Rotası",
    "cover_alt": "Grape Escape bağ rotasını temsilen, sonbahar üzüm bağları ve tadım masasının illüstrasyonu"
}),
  editorial({
    "slug": "girne-sualti-fotograf-odulleri-2026",
    "title": "Girne’de Deniz Altından Ödül Gecesine: Fotoğraf Yarışması Tamamlandı",
    "excerpt": "Girne’nin dördüncü sualtı fotoğraf yarışmasının töreni 14 Kasım’da yapıldı. Ağustostaki çekimler, üç kategori ve görüntülerin özgünlük kuralları.",
    "category": "Kültür",
    "published_at": "2026-11-17T09:10:44+02:00",
    "cover_image": "/editorial/2026-11-17/girne-sualti-fotograf-odulleri-2026.webp",
    "original_source_url": "https://www.cyprushaber.net/4-girne-belediyesi-uluslararasi-sualti-goruntu-avciligi-fotograf-yarismasi-odul-toreni-yapildi/",
    "content": "<p>Girne'de yazın deniz altında başlayan fotoğraf hikâyesi, kasımda ödül törenine taşındı. Dördüncü Girne Belediyesi Uluslararası Sualtı Görüntü Avcılığı Fotoğraf Yarışması'nın töreni, 14 Kasım Cumartesi günü Zeytinlik Kent Evi'nde yapıldı. 16 Kasım'da yayımlanan yerel haberler, ağustostaki yarışmanın bu son buluşmasını aktarıyor.</p>\n<h2>Girne sualtı fotoğraf yarışmasında 35 dalgıç</h2>\n<p>Haberlere göre yarışma, Kıbrıs'ın kuzeyi ve güneyi ile Türkiye'den 35 dalgıcı buluşturdu. Ağustos ayındaki dalışlarda Kervansaray, DenizKızı, Esentepe ve LAÇ Belediyesi Tekin Adalı Spor Kompleksi sahilleri kullanıldı. Fotoğraflar Geniş Açı, Makro ve Serbest kategorilerinde değerlendirildi.</p>\n<p>Organizasyona Kuzey Kıbrıs Dalış Merkezleri Birliği ve çeşitli dalış merkezleri katkı verdi. Yayımlanan tören özetlerinde bireysel derece sahiplerinin tam listesi bulunmadığından burada kazanan isimleri sıralamıyoruz. Haberlerin odağında, yarışmanın tamamlanması ve katılımcıların ödül gecesinde bir araya gelmesi var.</p>\n<h2>Karenin güzelliği kadar özgünlüğü de önemli</h2>\n<p>Belediyenin Serbest kategori kuralları, bu yarışmanın fotoğrafa yaklaşımını anlamak için ayrıca ilginç. Bu kategoriye gönderilen çalışmaların 1 Ocak–31 Ağustos 2026 arasında Kıbrıs sularında çekilmiş olması isteniyordu. Orijinal çekim verilerinin korunması, gerektiğinde RAW dosyaları ve konum bilgileriyle doğrulama yapılabilmesi de kurallar arasında.</p>\n<p>Temel görüntü düzenlemelerine izin verilirken, yapay zekâyla üretilmiş veya önemli ölçüde değiştirilmiş görüntüler kabul edilmiyordu. Bu ayrıntılar geçmiş yarışmanın koşullarıdır; devam eden yeni bir başvuru çağrısı değildir. Fotoğrafın yalnız etkileyici görünmesiyle yetinmeyen, nerede ve nasıl çekildiğiyle de ilgilenen bir değerlendirme çerçevesi ortaya koyuyor.</p>\n<h2>Kıyıdan gördüğümüz adanın başka yüzü</h2>\n<p>Bu tür bir yarışmayı ilginç kılan, bildiğimiz sahilleri başka bir açıdan düşünmeye davet etmesi. Deniz manzarasına bakarken çoğunlukla ufku, kıyıyı veya gün batımını görüyoruz. Sualtı fotoğrafıysa bakışı yüzeyin altına çeviriyor. Bir karede geniş çevre, diğerinde küçük bir ayrıntı öne çıkabiliyor; kategoriler arasındaki fark da izleyiciye bu çeşitliliği hatırlatıyor.</p>\n<p>Fotoğraflara meraklı okurlar için bizce iyi bir soru, görüntüde ilk dikkati çeken şeyin ne olduğu: ışık mı, renk mi, konu mu? Ardından kadrajın dışında nelerin kaldığını düşünmek, tek bir fotoğrafla daha uzun vakit geçirmeyi sağlayabilir. Bunun için yarışmacı veya dalgıç olmak gerekmiyor.</p>\n<p>Adadaki sualtı fotoğraf gündeminin başka bir örneği de <a href=\"/haber/larnaka-batik-fotograf-sergisi\">Larnaka'da bir batığa yerleştirilen fotoğraf sergisi</a>. Girne'deki yarışmadan ayrı olan bu çalışma, denizi hem görüntünün konusu hem serginin mekânı olarak kullanıyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.cyprushaber.net/4-girne-belediyesi-uluslararasi-sualti-goruntu-avciligi-fotograf-yarismasi-odul-toreni-yapildi/\">Cyprus Haber, 16 Kasım</a>; <a href=\"https://www.girnebelediyesi.com/sualtiserbest/\">Girne Belediyesi kategori kuralları</a>; <a href=\"https://giynikgazetesi.com/4-girne-belediyesi-uluslararasi-sualti-goruntu-avciligi-fotograf-yarismasi-odul-toreni-gerceklesti/\">Gıynık, 16 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; yarışmaya katılan fotoğrafları veya ödülleri göstermez.</p>",
    "seo_title": "Girne Sualtı Fotoğraf Yarışması Sonuçlandı",
    "cover_alt": "Girne sualtı fotoğraf yarışmasını temsilen, sualtı kamerası ve deniz canlıları fotoğraflarının illüstrasyonu"
}),
  editorial({
    "slug": "larnaka-batik-fotograf-sergisi",
    "title": "Larnaka’da Galeri Deniz Dibinde: Batıkta Fotoğraf Sergisi",
    "excerpt": "Lambousa batığındaki Silence Below, sualtı fotoğraflarını denizin içinde buluşturuyor. Yıl sonuna kadar süren serginin yeri ve ziyaret ayrıntıları.",
    "category": "Kültür",
    "published_at": "2026-11-16T10:35:14+02:00",
    "cover_image": "/editorial/2026-11-16/larnaka-batik-fotograf-sergisi.webp",
    "original_source_url": "https://www.larnakaregion.com/things-do/diving",
    "content": "<p>Larnaka'da bu serginin kapısından yürüyerek giremiyorsunuz. Silence Below, fotoğrafları bir salonun duvarlarına değil, denizin dibindeki Lambousa batığına taşıyor. Fanos Avouris'in sualtı kareleri, görüntülendikleri dünyayla aynı ortamda izleyiciyle buluşuyor. Adada alışılmışın dışında bir kültür durağı arayanlar için serginin en çarpıcı tarafı da bu.</p>\n<h2>Batık fotoğraf sergisinde denizle buluşma</h2>\n<p>Larnaka Turizm Kurulu'nun girişiminde fotoğrafları batığa Diving Freedom Center'ın serbest dalıcıları yerleştirdi. Çalışmalar Larnaka ve Kıbrıs'ın sualtı dünyasını konu alıyor. Serginin, Turizm Müsteşarlığı desteği ve Balıkçılık Dairesi'nin onayıyla yürütüldüğünü aktaran yerel duyuru, etkinliği bölgenin dalış deneyimini zenginleştiren bir çalışma olarak tanımlıyor.</p>\n<p>Burada sergi mekânı, anlatılan konunun kendisi oluyor. Karadaki bir galeride fotoğrafın içine bakarken, bu düzenlemede fotoğrafın çevresindeki deniz de deneyimin parçası. Sanatla dalışı aynı rotada düşünmek isteyenler açısından ilgi çekici olan, tam da bu alışılmadık yer seçimi.</p>\n<h2>Yeni açılış değil, devam eden bir sergi</h2>\n<p>Cyprus Mail'in 16 Kasım tarihli haberi, serginin hâlihazırda ziyarete açık olduğunu ve 2026 sonuna kadar süreceğini bildiriyor. Kasım başındaki yerel duyurular da aynı sergiyi aktarıyordu. Dolayısıyla söz konusu olan yeni gerçekleşmiş bir açılış değil; yıl bitmeden değerlendirilebilecek, devam eden bir etkinlik.</p>\n<p>Resmî bölge rehberi Lambousa II'yi Voroklini'deki deniz koruma alanında, 20 metre derinlikte ve tekneyle ulaşılan bir batık olarak listeliyor. 23 metre uzunluğundaki römorkörün Şubat 2025'te Elpida ve LEF1 batıkları arasına yerleştirildiği belirtiliyor. Bu bilgiler, sergiyi sıradan bir sahil yürüyüşüyle aynı şekilde planlamamak gerektiğini gösteriyor.</p>\n<h2>Rotaya eklemeden önce</h2>\n<p>Ziyaret düşünüyorsanız organizatör veya bölgedeki dalış merkeziyle ulaşımı, uygunluk koşullarını ve o günkü programı önceden netleştirin. Haberde tek bir günlük seans saati ya da herkes için geçerli bir katılım ücreti açıklanmıyor. Yıl sonuna kadar sürmesi, her gün aynı koşullarda erişilebileceği anlamına gelmiyor.</p>\n<p>Suya girmeden bölgeyi keşfetmek isteyenler için turizm kurulunun sitesinde sanal dalış rotaları da bulunuyor; bunlar serginin çevrim içi kopyası olarak sunulmuyor. Sanatı karada izlemeyi tercih edenler ise <a href=\"/haber/lefkosa-saray-sanat-turu\">Lefkoşa'daki saray ve sanat turuna</a> göz atabilir. İki seçenek, ada gezisinde sergi mekânının da eser kadar merak uyandırabileceğini hatırlatıyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.larnakaregion.com/things-do/diving\">Larnaka Turizm Kurulu dalış rehberi</a>; <a href=\"https://cyprus-mail.com/2026/11/16/photography-meets-the-seabed-at-larnaca-shipwreck\">Cyprus Mail, 16 Kasım</a>; <a href=\"https://www.cityoflarnaka.com/silence-below-i-ypovrychia-fotografia-synanta-ton-vytho-sto-nayagio-lambousa-sti-larnaka/\">City of Larnaka, 4 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek batığı veya sergideki eserleri göstermez.</p>",
    "seo_title": "Larnaka’da Batık Fotoğraf Sergisi: Silence Below",
    "cover_alt": "Larnaka’daki batık fotoğraf sergisini temsilen, deniz altındaki gemi ve çerçeveli görüntülerin illüstrasyonu"
}),
  editorial({
    "slug": "ayia-napa-marina-kis-sinemasi",
    "title": "Ayia Napa Marina’da Kış Sineması: İlk Dört Tarih ve Film Seçkisi",
    "excerpt": "Starlit Screens, Ayia Napa Marina’da 28 Kasım’da başlıyor. İlk dört günün filmleri, İngilizce ve Yunanca seçenekleri, seans ve bilet notları.",
    "category": "Eğlence",
    "published_at": "2026-11-16T10:35:14+02:00",
    "cover_image": "/editorial/2026-11-16/ayia-napa-marina-kis-sinemasi.webp",
    "original_source_url": "https://www.starlitscreens.com/",
    "content": "<p>Ayia Napa Marina, kasım sonundan itibaren akşam planına sinemayı ekliyor. Starlit Screens'in yılbaşı dönemi programında aile filmleri, animasyonlar ve romantik komedi var. Ancak takvimi kaydederken küçük bir ayrıntı önemli: Haberlerde sekiz akşam duyurulurken, organizatörün 16 Kasım'da kontrol ettiğimiz programında ilk dört günün seansları satışa açık görünüyor.</p>\n<h2>Kış sinemasının ilk hafta sonu: fare, elf ve büyücüler</h2>\n<p>28 Kasım Cumartesi günü saat 17.00'de Stuart Little, 19.15'te Elf gösterilecek. Ertesi gün aynı saatlerde sırasıyla Frozen ve Harry Potter and the Philosopher's Stone var. Böylece ilk hafta sonu, animasyonla fantastik macerayı aynı program içinde buluşturuyor; iki filmi birden izlemek ise tamamen sizin akşam planınıza bağlı.</p>\n<p>5 Aralık'ta erken seans The Little Prince'e, ikinci seans The Holiday'e ayrılmış. 6 Aralık'ta ise Klaus ve How the Grinch Stole Christmas izleyiciyle buluşacak. Film seçkisi yalnız çocuklarla gidecek ailelere değil, arkadaşlarıyla tanıdık bir filmi yeniden izlemek isteyenlere de seçenek sunuyor.</p>\n<h2>Filmi seçerken dilini de kontrol edin</h2>\n<p>Organizatörün listesinde Frozen, The Little Prince ve Klaus Yunanca, İngilizce altyazılı olarak görünüyor. Diğer beş film İngilizce, Yunanca altyazılı listelenmiş. Özellikle çocuklarla plan yaparken filmin adını tanımak kadar gösterim diline bakmak da önemli; bu programda Türkçe dublaj veya altyazı belirtilmiyor.</p>\n<p>Starlit Screens'in genel sık sorulan sorular bölümünde yetişkin bileti 12 avro, 12 yaş altı çocuk bileti 8 avro olarak açıklanıyor; patlamış mısır ve su dahil. Aynı bölüm özel gösterimlerde fiyatın değişebileceğini de söylüyor. Bu nedenle bütçeyi kesinleştirmeden önce seçtiğiniz seansın ödeme öncesi görünen fiyatını esas alın.</p>\n<h2>Aralık sonu için ayrı bir not</h2>\n<p>Cyprus Mail'in 14 Kasım tarihli haberinde 27–30 Aralık gösterimleri de duyuruluyor. The Grinch, Home Alone, The Polar Express ve Home Alone 2 bu sonraki bölümde anılan filmler arasında. Ancak bu tarihleri, organizatörün şu anda satışa açtığı ilk dört günle aynı kesinlikte bir bilet seçeneği olarak sunmuyoruz. Aralık sonuna plan yapacakların programı yeniden kontrol etmesi gerekiyor.</p>\n<p>Yerleşim için erken gitmek isteyenlere organizatörün önerisi, gösterimden 15 dakika önce alanda olmak. Arkadaş grubuyla gidiyorsanız önce ortak filmi ve dili seçip ulaşım saatini buna göre ayarlamak işleri kolaylaştırabilir. Hafta sonuna başka bir durak eklemek için <a href=\"/haber/kibris-noel-koyleri-2026-takvimi\">Kıbrıs'ın Noel köyleri takvimine</a> de bakabilirsiniz; her durağın kendi çalışma günlerini ayrıca kontrol edin.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.starlitscreens.com/\">Starlit Screens resmî programı ve SSS</a>; <a href=\"https://cyprus-mail.com/2026/11/14/eight-days-of-christmas-screenings-at-ayia-napa-marina\">Cyprus Mail, 14 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; gerçek etkinlik alanının fotoğrafı değildir.</p>",
    "seo_title": "Ayia Napa Marina’da Kış Sineması Takvimi",
    "cover_alt": "Ayia Napa Marina kış sinemasını temsilen, battaniyeli seyirciler ve liman önündeki açık hava perdesi"
}),
  editorial({
    "slug": "the-cut-of-her-jib-kibris-turnesi",
    "title": "Bir Kayıp Eş, İki Kadın: İskoç Kara Komedisi Kıbrıs Turnesinde",
    "excerpt": "The Cut of Her Jib, 20–28 Kasım’da Limasol, Lefkoşa ve Baf’a geliyor. İngilizce oyunun konusu, beş gösterilik rota ve seans kontrolü notu.",
    "category": "Kültür",
    "published_at": "2026-11-16T10:35:14+02:00",
    "cover_image": "/editorial/2026-11-16/the-cut-of-her-jib-kibris-turnesi.webp",
    "original_source_url": "https://www.artoshouse.org/events/the-cut-of-her-jib.",
    "content": "<p>Otuz yıllık bir evliliğin ardından ortadan kaybolan bir koca, geride kalan eşi ve onun temizlikçisi… The Cut of Her Jib, bu merak uyandıran başlangıcı bir kara komediye dönüştürüyor. İskoç yazar Kathleen Ruddy'nin oyunu, kasım ayında Kıbrıs'ın üç şehrinde toplam beş gösteriyle izleyici karşısına çıkmaya hazırlanıyor.</p>\n<h2>The Cut of Her Jib: gizemden ilişkilere</h2>\n<p>Cyprus Mail'in 15 Kasım tarihli tanıtımında oyunun evlilik, arkadaşlık, sınıf ve orta yaş etrafında ilerlediği anlatılıyor. Kayıp eşin bıraktığı boşluk, iki kadının kendi hayatlarıyla yüzleşmesine alan açıyor. Hikâyenin çıkış noktası gizemli olsa da odağında insanların ilişkiler içinde üstlendiği roller ve bu rollerin artık yetmediği anlar bulunuyor.</p>\n<p>Ruddy, aynı söyleşide oyunu yalnız kadınlara seslenen bir çalışma olarak görmediğini belirtiyor. İlişkiler ve yaş alma üzerine kurulan mizah, farklı izleyicilerin kendinden bir şey bulabileceği bir çerçeve sunuyor. Bu bir gösteri eleştirisi değil; sahnelenmeden önce doğrulanmış tanıtım ve takvim bilgilerine dayanan bir izleme notu.</p>\n<h2>Üç şehirde beş gösteri</h2>\n<p>Turnenin Limasol durağı 20 ve 27 Kasım'da Vinegar Factory. Lefkoşa'da ARTos House, 21 ve 22 Kasım gösterilerine ev sahipliği yapacak. Son durak ise 28 Kasım'da Baf'taki Annabelle Hotel. Böylece tek bir hafta sonuna yetişemeyenler için ikinci hafta bir Limasol seçeneği daha bulunuyor.</p>\n<p>ARTos'un resmî etkinlik sayfası, yapımın Edinburgh Festival Fringe gösterilerinin ardından Kıbrıs'a geldiğini ve 2027'de Birleşik Krallık turnesinin planlandığını belirtiyor. Sunumu Rubber Ear Productions üstleniyor. Ada programı, farklı şehirlerde yaşayan arkadaş gruplarına buluşacakları gösteriyi seçme imkânı veriyor.</p>\n<h2>Bilet almadan önce saat ayrıntısı</h2>\n<p>Gösteriler İngilizce. Dil tercihi, özellikle oyunun diyaloglara ve mizaha dayanan yapısı düşünüldüğünde, planın ilk adımlarından biri olmalı. Türkçe altyazı ya da çeviri desteği doğrulanmış kaynaklarda belirtilmiyor; bu nedenle böyle bir hizmet varmış gibi beklenti oluşturmamak gerekiyor.</p>\n<p>Başlangıç saatinde kaynaklar arasında fark bulunuyor: Cyprus Mail 19.30 yazarken ARTos sayfasının saat alanında 21.30 görünüyor. Lefkoşa seansı için biletteki bilgiyi ve mekânın güncel teyidini esas alın. Resmî etkinlik sayfasındaki bilet bağlantısı üzerinden tarih ve şehir seçimini kontrol etmek, iki farklı haftanın programını karıştırmayı da önler.</p>\n<p>Adada komedi gündemini takip edenler <a href=\"/haber/john-cleese-lefkosa-gosteri-bulusma\">John Cleese'in Lefkoşa buluşmasına ilişkin haberimize</a> de bakabilir. Bu turnede ise merakın merkezinde ünlü bir karakteri yeniden görmekten çok, iki kadının görünürde sıradan bir hayatın içinden nasıl bir hikâye çıkaracağı var.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.artoshouse.org/events/the-cut-of-her-jib.\">ARTos House resmî etkinlik sayfası</a>; <a href=\"https://cyprus-mail.com/2026/11/15/scottish-dark-comedy-the-cut-of-her-jib-comes-to-cyprus\">Cyprus Mail, 15 Kasım</a>. Kapak ImageGen ile üretilmiş temsili illüstrasyondur; oyuncuları veya gerçek sahne tasarımını göstermez.</p>",
    "seo_title": "The Cut of Her Jib: Kıbrıs Turne Takvimi",
    "cover_alt": "The Cut of Her Jib oyununu temsilen, tiyatro sahnesinde konuşan iki kadın ve boş koltuk illüstrasyonu"
}),
  editorial({
    "slug": "lefkosa-cocuk-haklari-festivali-2026",
    "title": "Lefkoşa’da Çocukların Günü: Kızılbaş Parkı’nda Ücretsiz Festival",
    "excerpt": "5. Çocuk Hakları Festivali, 21 Kasım saat 14.00’te Lefkoşa Kızılbaş Parkı’nda. Uçurtmalar, müzik, oyunlar ve atölyelerle ailelere açık program.",
    "category": "Yaşam",
    "published_at": "2026-11-13T10:28:00+02:00",
    "cover_image": "/editorial/2026-11-13/lefkosa-cocuk-haklari-festivali-2026.webp",
    "original_source_url": "https://www.yeniduzen.com/5-cocuk-haklari-festivali-cumartesi-lefkosa-kizilbas-parkinda-201635h.htm",
    "content": "<p>Bir yanda uçurtmalar, diğer yanda müzik ve oyunlar: Lefkoşa'da çocuklarla geçirilecek bir cumartesi için yeni bir tarih var. SOS Çocukköyü Derneği'nin düzenlediği 5. Çocuk Hakları Festivali, 21 Kasım 2026'da saat 14.00'te Kızılbaş Parkı'nda başlayacak. Etkinlik ücretsiz ve halka açık.</p>\n<h2>Parkta oyun, sahnede çocuklar</h2>\n<p>Derneğin 12 Kasım'da basına yansıyan açıklamasında festivalin çıkış noktası, çocukların hakları ve sorumlulukları konusunda farkındalık oluşturmak. Program bu konuyu yalnız konuşmalar üzerinden ele almıyor; oyun, müzik ve katılımlı etkinlikler de günün parçası olacak. Böylece ailece yapılan bir park gezisi, çocuklarla haklar üzerine sohbet açmak için de vesile olabilir.</p>\n<p>Yenidüzen'in TAK kaynaklı haberine göre sahnede SOS Dans Grubu, Lefkoşa Belediye Orkestrası Çocuk ve Çok Sesli Gençlik Korosu, ChorAll Vocal Studio, Nev Çocuk Fitness ve KKTC Cimnastik Federasyonu yer alacak. Radyo Juke da programa eşlik edecek. Çocuklar için hem izleyici olabilecekleri hem de farklı etkinliklere yönelebilecekleri bir gün hazırlanıyor.</p>\n<h2>Uçurtmadan robotik kodlamaya</h2>\n<p>Kıbrıs Gerçek'in aktardığı programda HASDER'in uçurtma ve markutti etkinliği ile Candela Robotic'in robotik kodlama ve yapay zekâ eğitimleri bulunuyor. Mini futbol, geleneksel çocuk oyunları, survivor parkuru ve sürpriz oyunlar da duyurulan seçenekler arasında. Okul Öncesi Eğitim Derneği ise Hak ve Sorumluluklar Atölyesi düzenleyecek.</p>\n<p>Bu çeşitlilik, bütün günü tek bir etkinliğe göre kurmak zorunda olmadığınız anlamına geliyor. Bir çocuk sahne gösterisine ilgi duyarken diğeri oyun alanını merak edebilir. Gitmeden önce programı birlikte okuyup ilk olarak neye bakmak istediklerini sormak, gezi planına onların tercihlerini de katmanın basit bir yolu.</p>\n<h2>Aile takvimine hangi tarihi yazmalı?</h2>\n<p>Duyurunun yayın tarihi 12 Kasım; festival ise 21 Kasım Cumartesi günü. İkisini karıştırmadan takvime kaydetmek gerekiyor. Açıklamada başlangıç saati veriliyor ancak her atölyenin ayrı saat çizelgesi, yaş aralığı ve etkinliğin bitiş saati belirtilmiyor. Belirli bir çalışma için gidecekseniz organizatörün güncel bilgilendirmesini takip edin.</p>\n<p>Çantaya su ve küçük bir mola için ihtiyaç duyacağınız eşyaları eklemek, park gününü daha rahat geçirmenizi sağlayabilir. Her bölüme yetişmeye çalışmak yerine çocuğunuzun ilgisini çeken birkaç etkinliğe zaman bırakın. Lefkoşa'da çocuklarla kültür gezileri için başka bir fikir arayanlar, <a href=\"/haber/cvar-besparmak-cocuk-atolyesi\">CVAR'ın Beşparmak temalı çocuk atölyesi haberimize</a> de göz atabilir; iki etkinliğin tarih ve katılım koşullarını ayrı değerlendirin.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.yeniduzen.com/5-cocuk-haklari-festivali-cumartesi-lefkosa-kizilbas-parkinda-201635h.htm\">Yenidüzen/TAK, 12 Kasım 2026</a>; <a href=\"https://www.kibrisgercek.com/5-cocuk-haklari-festivali-21-kasimda-lefkosada-duzenlenecek\">Kıbrıs Gerçek, 12 Kasım 2026</a>. İki haber aynı SOS açıklamasını aktarıyor. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek festival alanını veya katılımcılarını göstermez.</p>"
}),
  editorial({
    "slug": "akrotiri-siyah-flamingo-melani",
    "title": "Akrotiri’nin Sıra Dışı Misafiri Döndü: Siyah Flamingo Melani",
    "excerpt": "Akrotiri Tuz Gölü’ne dönen bini aşkın flamingonun arasında siyah tüylü Melani de var. Gözlem merkezinden gelen bilgiler ve ziyaret için notlar.",
    "category": "Gezi",
    "published_at": "2026-11-13T10:28:00+02:00",
    "cover_image": "/editorial/2026-11-13/akrotiri-siyah-flamingo-melani.webp",
    "original_source_url": "https://cyprus-mail.com/2026/11/12/flamingos-and-rare-melani-return-to-akrotiri",
    "content": "<p>Pembe flamingoların arasında simsiyah bir siluet: Akrotiri Tuz Gölü'nün dikkat çeken ziyaretçisi Melani yeniden adada. Cyprus Mail'in 12 Kasım 2026 tarihli haberine göre son yağışların ardından göle binden fazla flamingo döndü. Akrotiri Çevre Eğitim Merkezi yöneticisi Dr. Thomas Hadjikyriakou, siyah dişi flamingonun da sürünün içinde olduğunu açıkladı.</p>\n<h2>Pembe kalabalığın içindeki siyah kuş</h2>\n<p>Melani'nin Akrotiri ziyaretleri 2015'e uzanıyor. Haberde aktarılan uzman açıklamasına göre koyu tüylerinin nedeni melanizm adı verilen genetik farklılık. Bu görünüm onu göldeki diğer flamingolar arasında kolayca fark edilen bir kuşa dönüştürüyor. Ancak adı bilinen bir ziyaretçi olması, her gidenin onu görebileceği anlamına gelmiyor.</p>\n<p>MyKıbrıs'ın aynı gün yayımladığı haberde de Akrotiri'deki bini aşkın kuş ve Melani'nin dönüşü aktarılıyor. Haberin başka bölümünde geçen Larnaka gözlemleriyle Akrotiri'yi karıştırmamak gerekiyor: Siyah flamingoya ilişkin bu haberin adresi, Limasol bölgesindeki Akrotiri Tuz Gölü. Fotoğraf için yola çıkmadan önce haritada doğru yeri seçmek küçük ama gerekli bir ayrıntı.</p>\n<h2>Yaklaşmak yerine uzaktan izlemek</h2>\n<p>Merkezin uzmanları kuşlara yaklaşılmamasını ve gölün içine yürünmemesini istiyor; bu davranışlar hem flamingoları hem yaşam alanlarını rahatsız ediyor. Cyprus Mail'e konuşan merkez görevlisi Georgia Theodorou, göle bakan gözlem bölümünde dört teleskop bulunduğunu belirtiyor. Daha yakın bir kare uğruna kuşların alanına girmek yerine, gözlem noktasından bakmak ziyaretin daha uygun yolu.</p>\n<p>Ne kadar kalacakları da kesin değil. Haberde flamingoların çoğunlukla ekim ile şubat arasında görüldüğü, bazı bireylerin koşullara bağlı olarak yıl boyunca kalabildiği anlatılıyor. Bu nedenle Melani'yi belirli bir gün ve saatte görme beklentisiyle kesin bir plan kurmak yerine, gölü ve çevresini tanımayı gezinin merkezine almak daha gerçekçi.</p>\n<h2>Gölün hikâyesini öğrenmek için bir durak</h2>\n<p>Resmî turizm portalı Visit Cyprus, Akrotiri köyündeki merkezin Ekim 2004'ten beri çalıştığını belirtiyor. Sergi odası, kütüphane, gösterim salonu ve yaban hayatı gözlem bölümü bulunan merkez, yarımadanın çevresel ve kültürel özelliklerini tanıtıyor. Bölgenin jeolojik oluşumu ve yaşam alanları üzerine sergiler, kuş gözlemine daha geniş bir çerçeve kazandırabilir.</p>\n<p>Ziyaret öncesinde merkezin güncel açılış saatlerini kontrol edin; turizm sayfasındaki iletişim numarası +357 25 826 562. Adanın başka doğal alanlarına yapılacak gezilerde de benzer bir özen gerekli. <a href=\"/haber/karpaz-yolculugu-yola-cikmadan-bilmeniz-gerekenler\">Karpaz yolculuğu rehberimizdeki</a> işaretli rotalarda kalma, sessizliği koruma ve atıkları geri götürme önerileri, doğayı gezi planının arka fonundan daha fazlası olarak görmeye yardımcı olabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://cyprus-mail.com/2026/11/12/flamingos-and-rare-melani-return-to-akrotiri\">Cyprus Mail, 12 Kasım</a>; <a href=\"https://www.mykibris.com/guney/haber/flamingolar-bu-yil-erken-geldi-77133\">MyKıbrıs, 12 Kasım</a>; <a href=\"https://www.visitcyprus.com/discover-cyprus/nature/excursions/akrotiri-environmental-education-and-information-centre/\">Visit Cyprus merkez tanıtımı</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; Melani'nin gerçek fotoğrafı veya yeni bir gözlemin kanıtı değildir.</p>"
}),
  editorial({
    "slug": "girne-turk-yildizlari-15-kasim-2026",
    "title": "Girne’de Gözler Gökyüzünde: Türk Yıldızları’nın Gösteri Takvimi",
    "excerpt": "Türk Yıldızları 15 Kasım saat 15.30’da Girne’de uçacak. Prova, Kordonboyu’ndaki program ve 14 Kasım konserinin tarihleri burada.",
    "category": "Eğlence",
    "published_at": "2026-11-13T10:28:00+02:00",
    "cover_image": "/editorial/2026-11-13/girne-turk-yildizlari-15-kasim-2026.webp",
    "original_source_url": "https://www.aa.com.tr/tr/gundem/turk-yildizlari-girnede-gosteri-ucusu-yapacak/4121374",
    "content": "<p>Girne'nin hafta sonu takviminde bu kez sahne gökyüzü. Türk Hava Kuvvetlerinin akrobasi timi Türk Yıldızları, KKTC'nin 43. kuruluş yıl dönümü kapsamında 15 Kasım 2026 Pazar günü saat 15.30'da gösteri uçuşu yapacak. Resmî kutlama programında buluşma yeri Girne Kordonboyu'ndaki Atatürk Anıtı önü olarak belirtiliyor.</p>\n<h2>Cuma prova, pazar asıl gösteri</h2>\n<p>Anadolu Ajansı'nın 11 Kasım'da yayımlayıp 12 Kasım'da güncellediği haber, timin sosyal medya duyurusuna dayanıyor. Bu açıklamada 13 Kasım Cuma saat 15.30 prova için, 15 Kasım Pazar saat 15.30 ise gösteri için veriliyor. Saatler KKTC yerel saatiyle duyuruldu. İki uçuşun saatinin aynı olması, günlerin birbirine karışmasına yol açmasın.</p>\n<p>Hafta sonu için arkadaşlarla plan yapıyorsanız davetinize yalnız “15.30'da Girne” yazmak yerine pazar tarihini de ekleyin. Prova programı ile ana gösteri aynı etkinlik olarak değerlendirilmemeli. Haberin duyuru tarihi de uçuşun gerçekleştiği tarih değil; burada paylaşılan bilgiler ilan edilen takvimi anlatıyor.</p>\n<h2>Kordonboyu'nda kutlamalar ve bir gün önce konser</h2>\n<p>Kıbrıs Postası'nın 12 Kasım'da aktardığı Milli Günleri Kutlama Merkez Komitesi programına göre Girne'de pazar günü saat 14.00'te Atatürk Anıtı'nda tören başlayacak. Şiirler, konuşmalar, halk dansları gösterisi ve resmigeçit programın parçaları arasında. Gösteri uçuşunun saati ise bu başlangıçtan farklı: 15.30.</p>\n<p>Aynı açıklama, 14 Kasım Cumartesi saat 15.30'da Girne Atatürk Anıtı'nda Milli Savunma Bakanlığı Mehteran Birliği konserini de duyuruyor. Böylece Girne'deki iki ayrı gün için iki farklı seçenek bulunuyor: Cumartesi müzik programı, pazar törenler ve uçuş gösterisi. Bunları tek güne sıkıştırılmış bir program gibi okumamak gerekiyor.</p>\n<h2>Hafta sonunu kendi temponuzda planlayın</h2>\n<p>Gösteri için şehir dışından gelecekler, buluşacakları kişilere kesin tarih ve konumu önceden iletebilir. Kordonboyu'nda geçireceğiniz zamanı bir yürüyüş veya yemek molasıyla birleştirmek istiyorsanız, kendi planınızı duyurulan başlangıç saatinin etrafına yerleştirin. Kaynaklarda gösterinin toplam süresi belirtilmediği için dönüş saatinizi buna dayanarak kesinleştirmeyin.</p>\n<p>Yola çıkmadan önce organizatörlerin güncel duyurularını yeniden kontrol etmek de yararlı olur. Aynı hafta sonunun müzik tarafını merak edenler, <a href=\"/haber/girne-besder-koro-gunleri-2026\">Girne BESDER Koro Günleri haberimizdeki</a> programı ayrıca inceleyebilir. Uçuşu izlemek ve bir konser dinlemek farklı hazırlıklar gerektirse de kasım ayının şehir gündemini birlikte takip etmek için güzel bir başlangıç sunuyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.aa.com.tr/tr/gundem/turk-yildizlari-girnede-gosteri-ucusu-yapacak/4121374\">Anadolu Ajansı, 11–12 Kasım 2026</a>; <a href=\"https://www.kibrispostasi.com/c35-KIBRIS_HABERLERI/n619620-kktcnin-43uncu-kurulus-yil-donumu-toren-ve-etkinliklerle-kutlanacak\">Kıbrıs Postası, 12 Kasım 2026 resmî program haberi</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek gösterinin, uçuş düzeninin veya izleme noktasının fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "limasol-kitap-fuari-thuram-erikson",
    "title": "Limasol’da Kitapların Yıldızlı Hafta Sonu: Thuram ve Erikson Fuara Geliyor",
    "excerpt": "Limasol Kitap Fuarı 20–22 Kasım’da Lanitis Carob Mills’te. Lilian Thuram, Thomas Erikson ve çocuk etkinlikleriyle üç günlük programın öne çıkanları.",
    "category": "Kültür",
    "published_at": "2026-11-12T09:15:45+02:00",
    "cover_image": "/editorial/2026-11-12/limasol-kitap-fuari-thuram-erikson.webp",
    "original_source_url": "https://limassolbookfair.com/en/geniki-ekthesi/",
    "content": "<p>Bir dünya kupası şampiyonu, çok satan kitapların yazarı ve yeni hikâyeler arayan okurlar aynı yerde buluşursa? Limasol Uluslararası Kitap Fuarı'nın beşinci edisyonu, 20–22 Kasım 2026 tarihlerinde Lanitis Carob Mills'te bu karşılaşmaya hazırlanıyor. Kasım takvimine kitap alışverişinin yanında bir söyleşi de eklemek isteyenler için programda tanıdık isimler var.</p>\n<h2>Futboldan edebiyata uzanan konuklar</h2>\n<p>Cyprus Mail'in 11 Kasım'da aktardığı programa göre Lilian Thuram, bu kez futbolcu kimliğinin yanına yazarlığını koyarak “White Thinking” kitabını tanıtacak. “Surrounded by Idiots” yazarı Thomas Erikson da Kıbrıs'a ilk ziyaretinde fuarın konukları arasında olacak. İki ismin aynı programda bulunması, farklı okuma alışkanlıklarına sahip arkadaşların ortak bir fuar planı yapmasını kolaylaştırabilecek bir ayrıntı.</p>\n<p>Yazar Rea Galanaki ise ana sahnede ödül alacak ve Constantia Soteriou ile Yiannis Baskozos'un katıldığı söyleşide yer alacak. Nicoletta Demetriou'nun sözlü tarih üzerine buluşması ve arkeolog Constantinos Loukopoulos'un Antik Yunan dünyasına uzanan oturumu da duyurulan etkinliklerden. Böylece roman rafları arasında başlayan gezinti, tarih ve hafızaya dair başka sorulara açılabilecek.</p>\n<h2>Cuma sabahından başlayan üç gün</h2>\n<p>Organizatörün 2026 duyurusunda bu yılın belirgin değişikliği, stantların ve etkinlik sahnelerinin cuma sabahından itibaren ziyaretçilere açılması. Resmî katılımcı bilgilendirmesi, üç gün boyunca 10.00–20.00 saatlerini veriyor. Genel fuar tanıtımında 120'den fazla katılımcı ve kitap standı, 150'yi aşkın yazar, konuşmacı ve kültür insanı ile 100'den fazla etkinlik duyuruluyor.</p>\n<p>Bu büyüklükteki bir programı tek ziyaretle bitirmeye çalışmak yerine, önce dinlemek istediğiniz bir konuşmayı seçmek daha keyifli bir rota oluşturabilir. Sonra stantlara bakmak için araya zaman bırakabilirsiniz. Mesleki yayıncılık konferansı da programın bir parçası; bu bölümün katılım ayrıntılarını genel fuar gezisiyle karıştırmadan incelemek gerekiyor.</p>\n<h2>Küçük okurların da takvimi var</h2>\n<p>Çocuklar ve gençler için hikâye anlatımları, etkileşimli kitap sunumları ve çeşitli atölyeler planlanıyor. Ailece gidecekler, seçtikleri etkinliğin dilini, yaş grubunu ve varsa kayıt koşulunu ayrıntılı programdan kontrol ederek hareket edebilir. Sevilen bir yazarın oturumu ile çocuk etkinliği aynı saate denk gelebileceği için küçük bir ön seçim işe yarayabilir.</p>\n<p>Adanın kültür rotasını fuardan önce de takip etmek isteyenler, <a href=\"/haber/lefkosa-arty-art-space-acilisi\">Lefkoşa'daki Arty Art Space açılışına</a> da göz atabilir. Biri kitapları, diğeri resim, heykel ve seramiği buluşturan bu iki durak, kasım ayını farklı şehirlerde sanatla geçirmek isteyenlere ayrı seçenekler sunuyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://limassolbookfair.com/en/geniki-ekthesi/\">Organizatörün 2026 program özeti</a>; <a href=\"https://limassolbookfair.com/en/ekthetes-2026-registration/\">resmî saatler</a>; <a href=\"https://cyprus-mail.com/2026/11/11/three-days-of-books-authors-and-ideas\">Cyprus Mail, 11 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek fuar alanını veya katılımcıları göstermez.</p>"
}),
  editorial({
    "slug": "lefkosa-boyz-stuff-show-2026",
    "title": "Lefkoşa’da Otomobil Tutkunlarının Hafta Sonu: Boyz Stuff Show Geri Dönüyor",
    "excerpt": "Boyz Stuff Show, 14–15 Kasım’da Lefkoşa Devlet Fuarı alanında. Klasik otomobiller, motosikletler ve Yiannimize buluşmasının program ayrıntıları.",
    "category": "Eğlence",
    "published_at": "2026-11-12T09:15:45+02:00",
    "cover_image": "/editorial/2026-11-12/lefkosa-boyz-stuff-show-2026.webp",
    "original_source_url": "https://boyzstuffshow.com/about-us/",
    "content": "<p>Telefon ekranında otomobil videolarını peş peşe izleyenler için bu kez rota Lefkoşa. Boyz Stuff Show, 14 ve 15 Kasım 2026'da Cyprus State Fair, yani Devlet Fuarı alanına dönüyor. Yirmi ikinci kez düzenlenen etkinlik, otomobil ve motosiklet merakını iki günlük bir buluşmaya taşıyor. Cyprus Mail'in 12 Kasım tarihli hafta sonu seçkisinde de yer alan organizasyonun kapıları her iki gün 10.00–22.00 arasında açık olacak.</p>\n<h2>Vitrinin ötesinde bir otomobil buluşması</h2>\n<p>Organizatörün tanıtımı, otomobil kulüpleri ve yarış ekiplerini; yedek parça, bakım, aksesuar ve teknoloji alanındaki katılımcılarla bir araya getiriyor. Aynı çatı altında 17. Klasik ve Spor Otomobil Sergisi de bulunuyor. Bu birliktelik, yalnızca yeni modelleri takip edenlere değil, eski otomobillerin çizgilerine ve kişiselleştirilmiş araçlara merak duyanlara da bakacak farklı köşeler sunuyor.</p>\n<p>Autokinito'nun 5 Kasım'daki program haberinde Bugatti EB110, Lamborghini Aventador ve farklı yarış kategorilerinden otomobiller öne çıkarılıyor. Bunlar sergilenmesi duyurulan araçlar; haberdeki listeyi canlı yarış veya test sürüşü programı olarak okumamak gerekiyor. Aracın tasarımını yakından incelemek ile direksiyonuna geçmek, ayrı deneyimler.</p>\n<h2>Yiannimize iki gün de programda</h2>\n<p>Aynı habere göre otomobil dönüşümleriyle tanınan içerik üreticisi ve girişimci Yiannimize, etkinliğin iki gününde de bulunacak. Underground Scene bölümü ise otomobil ve motosiklet topluluklarını müzik, konuşmalar ve çeşitli buluşmalarla bir araya getirecek. Moto Stuff bölümünde motosikletler ve sürücü ekipmanları; diğer stantlarda bakım ürünleri, ses sistemleri ve aksesuarlar yer alacak.</p>\n<p>Programda oyunlar, ürün tanıtımları ve yiyecek-içecek alanı da duyuruluyor. Mix FM, 14 Kasım Cumartesi 11.00–13.00 arasında etkinlikten canlı yayın yapacağını ayrıca açıkladı. Bu saatler, fuarın tamamının açılış-kapanış saati değil; radyonun iki saatlik yayın penceresi.</p>\n<h2>Gitmeden önce küçük bir rota çıkarın</h2>\n<p>Fotoğraf çekmek istediğiniz araçlarla ilgilendiğiniz stantları önceden ayırmak, kalabalık bir sergide zamanınızı daha rahat kullanmanızı sağlayabilir. Arkadaş grubunda klasik otomobil meraklısı da motosiklet tutkunu da varsa, önce ortak bir buluşma noktası belirlemek iyi bir fikir. Etkinlik iki gün sürdüğü için hangi güne gideceğinizi seçerken özel konuk ve bölüm saatlerini ayrıca inceleyin.</p>\n<p>Bilet bağlantısı organizatörün resmî sitesinde bulunuyor; satın almadan önce gün seçimini ve giriş koşullarını oradan kontrol edin. Ada yollarına dair daha hafif bir okuma isteyenler için <a href=\"/haber/kibrista-araba-kullanmanin-yazilmamis-kurallari\">Kıbrıs'ta araba kullanmanın yazılmamış kuralları</a> yazımız da otomobil sohbetine yerel bir eşlikçi olabilir. Fuarın kendisi için takvime yazılacak adres ve tarihler net: Lefkoşa Devlet Fuarı, 14–15 Kasım.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://boyzstuffshow.com/about-us/\">Boyz Stuff Show</a>; <a href=\"https://autokinito.com.cy/eidiseis/topikes/boyz-stuff-show-2026-i-22i-diorganosi-epistrefei-sti-lefkosia/\">Autokinito, 5 Kasım</a>; <a href=\"https://www.mixfmradio.com/events/live-link-for-boyz-stuff-show\">Mix FM</a>; <a href=\"https://www.cyprus-mail.com/2026/11/12/whats-on-this-weekend-157\">Cyprus Mail, 12 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek araçları ve fuar alanını belgelemez.</p>"
}),
  editorial({
    "slug": "lefkosa-saray-sanat-turu",
    "title": "Lefkoşa’da Sarayın Kapıları Sanat İçin Açılıyor: 21 Kasım Turuna Başvuru",
    "excerpt": "Lefkoşa’daki Cumhurbaşkanlığı Sarayı, 21 Kasım’da sanat turları düzenliyor. İngilizce seçenek, başvuru koşulları ve ulaşım ayrıntıları.",
    "category": "Kültür",
    "published_at": "2026-11-12T09:15:45+02:00",
    "cover_image": "/editorial/2026-11-12/lefkosa-saray-sanat-turu.webp",
    "original_source_url": "https://www.gov.cy/proedros-proedria/anoigei-xana-to-proedriko-gia-ti-defteri-eikastiki-xenagisi-politon/",
    "content": "<p>Lefkoşa'da bir cumartesi gezisinin adresi bu kez alışılmış sergi salonlarından biri değil. Kıbrıs Cumhuriyeti Cumhurbaşkanlığı Sarayı, 21 Kasım 2026'da sanat koleksiyonunu rehberli turlarla ziyaretçilere açacak. 11 Kasım'da yayımlanan resmî duyuru, “Kıbrıs: Dünya, Yer, Söz, Madde” başlıklı sergiyi görmek isteyen yetişkinler için ikinci tur gününün ayrıntılarını paylaşıyor.</p>\n<h2>Tabloların yanında binlerce yıllık parçalar</h2>\n<p>Cyprus Mail'in aktardığı sergide Adamantios Diamantis, Georgios Pol Georgiou, Telemachos Kanthou ve Michael Kassialos gibi Kıbrıslı sanatçıların yapıtları bulunuyor. Çağdaş sanatçıların işleri de seçkiye eşlik ediyor. Antik eserler ise MÖ dördüncü binyıldan MÖ birinci yüzyıla uzanan geniş bir zaman aralığını kapsıyor.</p>\n<p>Bu çeşitlilik, ziyarete yalnızca tablo görmek için gelenlere bile farklı bir bakış rotası sunabilir: Bir resimdeki gündelik hayat ayrıntısını izledikten sonra çok daha eski bir nesnenin karşısında durmak, adanın kültürünü tek bir dönemle sınırlamadan düşünmeye davet ediyor. Kendi gezi notlarını tutanlar için de eserleri malzeme, konu veya dönem üzerinden karşılaştırmak ilginç bir başlangıç olabilir.</p>\n<p>Koleksiyonda Kıbrıs Enstitüsü'nün geliştirdiği “Zaman Makinesi” adlı etkileşimli dijital uygulama da yer alıyor. Turları serginin küratörleri Costas Mantzalos ile Constantinos Kounnis yönetecek. Böylece ziyaret, eserlerin arasında tek başına dolaşmanın yanında sergiyi hazırlayanların anlatımını dinleme imkânı da sunacak.</p>\n<h2>Üç saat seçeneği, önceden başvuru</h2>\n<p>Resmî açıklamaya göre turlar 09.30–10.30, 11.30–12.30 ve 13.30–14.30 aralıklarında düzenlenecek. Her grup için üst sınır 60 kişi. İlk saat diliminde İngilizce bir alt grup ve Kıbrıs işaret dilinde eşzamanlı çeviri imkânı bulunan Yunanca bir alt grup öngörülüyor. İngilizce katılmak isteyenlerin başvuru sırasında bu seçeneği özellikle kontrol etmesi yararlı olur.</p>\n<p>Katılımcıların en az 18 yaşında olması gerekiyor. Yerler başvuru sırasına göre ayrılacak; seçilen ziyaretçilere onay e-postası gönderilecek. Dolayısıyla formu doldurmak ile katılımın kesinleşmesi aynı aşama değil. Gezinizi planlarken ilgili e-postayı bekleyin ve beraber gitmek istediğiniz kişinin başvurusunu da ayrı takip edin.</p>\n<h2>Buluşma noktası sarayın kapısı değil</h2>\n<p>Duyuru, katılımcıların turdan 30 dakika önce English School'un otoparkında bulunmasını istiyor. Saraya ulaşım küçük otobüslerle sağlanacak. Program hareket kısıtlılığı bulunan ziyaretçiler için de erişilebilir olarak açıklanıyor; ihtiyaçlarınıza ilişkin ayrıntıları başvuru kanalı üzerinden netleştirebilirsiniz.</p>\n<p>Şehrin güncel sanat gündemini başka bir durakla tamamlamak isteyenler, <a href=\"/haber/lefkosa-arty-art-space-acilisi\">Arty Art Space'in açılış sergisini</a> de okuyabilir. Saray turu için ise ilk adım Kültür Müsteşarlığının resmî duyurusundaki başvuru bağlantısı: Tarihi takvime eklemeden önce uygun saat ve katılım onayını birlikte kontrol etmek gerekiyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.gov.cy/proedros-proedria/anoigei-xana-to-proedriko-gia-ti-defteri-eikastiki-xenagisi-politon/\">Resmî duyuru, 11 Kasım 2026</a>; <a href=\"https://cyprus-mail.com/2026/11/11/second-tour-or-presidential-palace-art-announced\">Cyprus Mail, 11 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek saray içini veya koleksiyondaki eserleri göstermez.</p>"
}),
  editorial({
    "slug": "kibris-noel-koyleri-2026-takvimi",
    "title": "Kıbrıs Noel köyleri rehberi ve 19–20 Aralık programı",
    "excerpt": "19–20 Aralık’ta Lofou’da çorba ve tarhana atölyeleri, Statos’ta anı koşusu var. Kıbrıs’ın dokuz Noel köyü, etkinlik saatleri ve buluşma yerleri.",
    "category": "Gezi",
    "published_at": "2026-11-11T10:06:48+02:00",
    "cover_image": "/editorial/2026-11-11/kibris-noel-koyleri-2026-takvimi.webp",
    "original_source_url": "https://www.visitcyprus.com/christmas-villages/",
    "content": "<p>Lofou’da 19 Aralık Cumartesi günü saat 13.00’te Louvana çorbası pişirilecek. 20 Aralık Pazar günü ise saat 11.30’da köyde bir evin avlusunda tarhana yapımı gösterilecek. İki atölyenin adresleri farklı.</p>\n<h2>Lofou’da hangi gün hangi adrese gidilir?</h2>\n<p><strong>19 Aralık Cumartesi</strong> günü Lofou Kadın Komitesi, Akis Theodorou Sokağı’nda 3 numarada <a href=\"/etkinlikler#lofou-louvana-corbasi-atolyesi-19-aralik-2026\">Louvana çorbası atölyesi</a> düzenliyor. 13.00–15.00 arasında çorbayla birlikte baharatlı sıcak şarap da hazırlanacak.</p>\n<p><strong>20 Aralık Pazar</strong> günü Zoe Pougiouka, Ioannis Stavrianou Sokağı’nda 4 numaradaki evinin avlusunu açacak. 11.30–13.00 arasındaki <a href=\"/etkinlikler#lofou-tarhana-atolyesi-20-aralik-2026\">tarhana atölyesinin</a> ayrıntıları <a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/11/Lofou_Christmas_Village_2026-2027_EN-1.pdf#page=15\">Lofou’nun resmî programında</a>.</p>\n<h2>Statos’ta pazar sabahı ne var?</h2>\n<p>Statos–Agios Fotios’ta <a href=\"/etkinlikler#statos-stelios-kyriakides-ani-kosusu-20-aralik-2026\">Stelios Kyriakides anısına koşu</a> saat 10.00’da başlayacak. <a href=\"https://www.visitcyprus.com/wp-content/uploads/2026/11/statos-christmas-villages-2026-2027_en.pdf#page=11\">Köyün 20 Aralık programında</a> saat 11.00’de müzede dokuma atölyesi de var. Saatler Kıbrıs yerel saatiyle.</p>\n<h2>Dokuz köyde sezon ne zamana kadar sürüyor?</h2>\n<p>2026 sezonu 21 Kasım’da başladı ve 6 Ocak 2027’ye kadar sürecek.</p>\n<p>Visit Cyprus'un resmî listesinde Agros, Deryneia, Fikardou, Kakopetria, Kalopanagiotis, Kyperounta, Lefkara, Lofou ve Statos-Agios Fotios bulunuyor. Cyprus Mail'in 9 Kasım tarihli haberi de sezonun aynı tarihler arasında düzenleneceğini aktarıyor. Sezon başladı; her köyün hangi gün ve saatlerde açıldığını kendi programından kontrol edin.</p>\n<p>Genel programda kültür etkinlikleri, yerel ürün ve el sanatları tezgâhları, yemek ve zanaat atölyeleri, doğa etkinlikleri ve rehberli köy gezileri yer alıyor. Ancak her köyün kendi programı var. Bir yerde gördüğünüz atölyenin başka bir köyde de aynı gün yapılacağını varsaymak yerine, seçtiğiniz durağın ayrıntılarına bakmak gerekiyor.</p>\n<h2>Dantel sokaklarından çilek diyarına</h2>\n<p>Lefkara, geziyi el sanatları etrafında kurmak isteyenler için dikkat çekici bir seçenek. Resmî turizm sayfası, Larnaka bölgesindeki köyü dantel işlemeleri ve gümüş telkâri işleriyle tanıtıyor. Dar sokaklar ve kiremit çatılı evler arasında yapılacak bir yürüyüş, Noel programına eklenebilecek ayrı bir keşif olabilir. Köyün yaklaşık 650 metre yükseklikte bulunduğunu da rota notuna ekleyin.</p>\n<p>Adanın doğusunda ise Deryneia var. Gazimağusa bölgesindeki yerleşim, resmî tanıtımında çilek üretimi ve geleneksel meslekleri anlatan müzeleriyle öne çıkıyor. Böylece Noel köyü seçimini yalnız ışıklı süslemelere göre yapmak zorunda değilsiniz: Bir durakta zanaat, diğerinde yerel yaşamın izleri gezinize yön verebilir.</p>\n<h2>Bir öğleden sonrayı nasıl planlamalı?</h2>\n<p>Dokuz köyü tek yolculuğa sıkıştırmak yerine, önce bir yerleşim seçmek daha rahat bir plan olabilir. Köyün sokaklarına ve yerel ürünlerine zaman ayırıp etkinlik bölümünü bunun etrafına yerleştirebilirsiniz. Kalabalık bir arkadaş grubuyla gidecekseniz herkesin aynı atölyeye katılmak isteyip istemediğini önceden konuşmak da programı kolaylaştırır.</p>\n<p>21 Kasım–6 Ocak aralığı genel sezonu gösteriyor; her gün aynı saatlerde açık olunacağı anlamına gelmiyor. Yola çıkmadan önce köyün güncel programından gün ve saatleri kontrol edin. Tezgâhları gezme, alışveriş ve mola düzeni için <a href=\"/haber/koy-panayirina-ilk-kez-gidecekler-icin-rehber\">köy panayırına ilk kez gidecekler rehberimiz</a> de hazırlığınıza eşlik edebilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.visitcyprus.com/christmas-villages/\">Visit Cyprus resmî takvimi</a>; <a href=\"https://cyprus-mail.com/2026/11/09/where-christmas-villages-will-operate-this-season\">Cyprus Mail, 9 Kasım 2026</a>; <a href=\"https://www.visitcyprus.com/christmas/lefkara/\">Lefkara</a> ve <a href=\"https://www.visitcyprus.com/christmas/deryneia/\">Deryneia tanıtımları</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek bir etkinlik alanını göstermez.</p>",
    "seo_title": "Kıbrıs Noel köyleri 2026 | Lofou ve Statos hafta sonu programı",
    "updated_at": "2026-12-16T15:36:35+02:00",
    "cover_alt": "Taş evlerin arasındaki köy meydanında ışıklı Noel ağacı, seramik ve sepet tezgâhları"
  }),
  editorial({
    "slug": "lefkosa-arty-art-space-acilisi",
    "title": "Sanayi Sitesinde Sanat Buluşması: Arty Art Space Lefkoşa’da Açılıyor",
    "excerpt": "Arty Art Space, 13 Kasım saat 16.00’da Lefkoşa’da açılıyor. 21 sanatçının resim, seramik ve heykelleri aynı karma sergide buluşacak.",
    "category": "Kültür",
    "published_at": "2026-11-11T10:06:48+02:00",
    "cover_image": "/editorial/2026-11-11/lefkosa-arty-art-space-acilisi.webp",
    "original_source_url": "https://www.mykibris.com/sanat/haber/arty-art-space-sergisi-cuma-gunu-aciliyor-77031",
    "content": "<p>Lefkoşa'da cuma gününün sanat adresi, alışılmış bir galeri caddesinden gelmiyor. Arty Art Space, Esnaf ve Zanaatkârlar Sanayi Sitesi'nde kapılarını bir karma sergiyle açmaya hazırlanıyor. 21 sanatçının katıldığı buluşma, resim, seramik ve heykeli aynı mekânda yan yana getirecek.</p>\n<h2>Adres sanayi sitesinde, saat 16.00</h2>\n<p>MYKibris ve Gıynık'ın 10 Kasım tarihli duyurularında açılış günü cuma olarak belirtiliyor. Takvimde bunun karşılığı 13 Kasım 2026. Başlangıç saati 16.00, adres ise Lefkoşa Esnaf ve Zanaatkârlar Sanayi Sitesi, 8 numara. Hafta sonu öncesine kısa bir sanat molası eklemek isteyenlerin not etmesi gereken üç ayrıntı bunlar.</p>\n<p>Katılımcılar arasında Salih Mustafa Çizel, Ayşe Rabo, Yasemin Bülent, Ahmet Savaş Kale ve Burça Midilli bulunuyor. Farklı ülkelerden sanatçıların da yer aldığı seçki, tek bir teknik veya tek bir sanatçı etrafında kurulmuş değil. Açılışın merak uyandıran yanı, farklı malzemelerle çalışan isimleri birlikte görme fırsatı.</p>\n<h2>Serginin yanında üretime de alan</h2>\n<p>Merkezin açıklanan hedefi, amatör ve profesyonel katılımcıların üretim yapabildiği bir atölye ve sergi ortamı oluşturmak. Plastik sanatlar, seramik ve performans sanatları bu çerçevenin içinde sayılıyor. Bu, yalnızca eserlerin duvara asıldığı bir yerden daha geniş bir kullanım niyetine işaret ediyor; ayrıntılı atölye takvimi ise açılış duyurusunda verilmiyor.</p>\n<p>İlk ziyarette sergiyi gezmek ile ileride bir atölyeye katılmayı düşünmek iki ayrı başlangıç olabilir. Malzemeleri merak edenler, merkezin sonraki programını takip ederek kendilerine uygun bir etkinlik arayabilir. Duyuruda bulunmayan ders saatlerini, kayıt koşullarını veya ücretleri şimdiden kesinleşmiş kabul etmemek gerekiyor.</p>\n<h2>Üç farklı malzemeye bakmak</h2>\n<p>Karma sergiyi gezmek için uzmanlık şart değil. Önce bir resimde dikkatinizi çeken renk veya çizgiyi seçip ardından üç boyutlu bir eserde gözünüzün nereye takıldığını düşünmeyi deneyin. Seramikte yüzey, heykelde hacim, resimde ise boşluk kullanımı farklı sorular doğurabilir. Bakarken kendinize tek bir soru seçmeniz yeterli: Bu eserde beni önce renk mi, biçim mi, yoksa malzeme mi durdurdu?</p>\n<p>Bir arkadaşla geziyorsanız aynı eserde farklı ayrıntılar seçmek sohbeti kendiliğinden başlatabilir. Ada içinde sanat rotasını genişletmek isteyenler, <a href=\"/haber/girne-siirden-tuvale-sergisi\">Girne'deki Şiirden Tuvale sergisine</a> de göz atabilir. Arty Art Space için açıklanan saat açılışa ait; sonraki ziyaret günleri ve serginin kapanış tarihi konusunda mekânın güncel duyurusunu takip etmek en doğru yol.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.mykibris.com/sanat/haber/arty-art-space-sergisi-cuma-gunu-aciliyor-77031\">MYKibris, 10 Kasım 2026</a>; <a href=\"https://giynikgazetesi.com/arty-art-space-sanat-merkezi-cuma-gunu-21-sanatcinin-katilacagi-karma-sergiyle-acilacak/\">Gıynık, 10 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek mekânı veya sergilenecek eserleri göstermez.</p>"
}),
  editorial({
    "slug": "boeing-boeing-yeni-erenkoy",
    "title": "Boeing Boeing Yeni Erenköy’e Geliyor: Uçuş Planı Karışınca Komedi Başlıyor",
    "excerpt": "Mağusahne’nin Boeing Boeing oyunu, 28 Kasım saat 19.30’da Yeni Erenköy Erdoğan Hoşsöz Kültür Sarayı’nda. Oyunun hikâyesi ve gösterim ayrıntıları.",
    "category": "Eğlence",
    "published_at": "2026-11-11T10:06:48+02:00",
    "cover_image": "/editorial/2026-11-11/boeing-boeing-yeni-erenkoy.webp",
    "original_source_url": "https://olaygazete.co.uk/kibris-gundemi/boeing-boeing-tiyatro-oyunu-28-kasimda-yeni-erenkoyde-sahnelenecek.html",
    "content": "<p>Üç ayrı ilişkiyi uçuş saatlerine göre idare edebileceğini düşünen bir adamın planı ne kadar dayanır? Mağusahne'nin “Boeing Boeing” komedisi, bu soruyu 28 Kasım 2026 Cumartesi günü Yeni Erenköy sahnesine taşıyor. Gösterim saat 19.30'da Erdoğan Hoşsöz Kültür Sarayı'nda başlayacak.</p>\n<h2>Karpaz'ın kasım takvimine tiyatro molası</h2>\n<p>Olay Gazetesi'nin belediyeyi kaynak gösteren 10 Kasım tarihli duyurusuna göre oyun, Erenköy-Karpaz Belediyesi iş birliğiyle sahnelenecek. Metin Marc Camoletti'ye ait; yönetmen koltuğunda Şenay Karaaslan var. Böylece kasımın son cumartesisi için plan arayan bölge sakinlerinin önüne, yerel bir tiyatro ekibinin komedi buluşması çıkıyor.</p>\n<p>Kadroda Şenay Karaaslan, Murat Sirhan, Aslan Dik, Olçar Kırca, İrem Yılmaz ve Melike Abacı yer alıyor. Dekor, kostüm ve sahne tasarımını da Karaaslan hazırlıyor. Ses ve ışık çalışmalarında Tuncay Yılmaz ile İşve Sönmez görev alıyor. Altı oyuncunun yer aldığı buluşma, Karpaz’da arkadaşlarla birlikte plan yapılabilecek bir akşam seçeneği olarak takvimde yerini alıyor.</p>\n<h2>Uçuş saatleri değişince dengeler bozuluyor</h2>\n<p>Gişe Kıbrıs'ın yapım tanıtımı, hikâyenin merkezine Bernard'ı yerleştiriyor. Bernard, farklı havayollarında çalışan üç kabin görevlisiyle ilişkilerini uçuş programları sayesinde birbirinden ayrı tutabileceğine inanıyor. Hesabını bozan şey ise bu programların değişmesi. Birbirine çarpmaması gereken hayatlar aynı alanda kesişmeye başlayınca, kurduğu düzen komedinin malzemesine dönüşüyor.</p>\n<p>Oyunun çekici fikri, çok iyi hesaplandığı düşünülen bir planın küçük değişikliklerle çözülmesi. Seyirci için merak, yalnızca sıradaki kişinin kim olduğu değil; bir yalanı kurtarmak için başka hangi açıklamanın gerekeceği. Tanıtımın işaret ettiği kapılar, karşılaşmalar ve karışıklıklar, hikâyeyi takip ederken dikkat edilebilecek unsurlar. Bunların Yeni Erenköy sahnesindeki yorumunu ise gösterim belirleyecek.</p>\n<h2>Bilet için doğru gösterimi sorun</h2>\n<p>28 Kasım gösteriminin bilet bilgileri için duyurulan iletişim numarası 0539 119 70 81. Fiyat bu duyuruda belirtilmiyor. Aynı oyunun başka şehir veya tarihlerdeki satış sayfalarında görülen ücretleri Yeni Erenköy gecesine uygulamadan, bu tarihe ait bilgiyi doğrudan sormak gerekiyor.</p>\n<p>Arkadaşlarla gitmeyi planlıyorsanız buluşma saatini oyunun 19.30 başlangıcından ayrı belirlemek işinizi kolaylaştırabilir. Adanın komedi takvimini daha geniş takip etmek isteyenler için <a href=\"/haber/john-cleese-lefkosa-gosteri-bulusma\">John Cleese'in Lefkoşa programı</a> da ayrı tarih ve etkinlikleriyle okunabilecek bir başka haber. Yeni Erenköy için takvime yazılacak buluşma ise net: 28 Kasım, Erdoğan Hoşsöz Kültür Sarayı.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://olaygazete.co.uk/kibris-gundemi/boeing-boeing-tiyatro-oyunu-28-kasimda-yeni-erenkoyde-sahnelenecek.html\">Olay Gazetesi, 10 Kasım 2026</a>; <a href=\"https://www.gisekibris.com/etkinlikler/boeing-boeing\">Gişe Kıbrıs yapım tanıtımı</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek dekoru veya oyuncuları göstermez.</p>"
}),
  editorial({
    "slug": "deniz-besim-paris-kadin-besteciler",
    "title": "Deniz Besim Paris’te: Piyanonun Başrolünde Kadın Besteciler",
    "excerpt": "Kıbrıslı piyanist Deniz Besim, 21 Kasım’da Paris’te soprano Lucia Wilson ile sahnede. Ücretsiz konserde kadın bestecilerin eserleri seslendirilecek.",
    "category": "Kültür",
    "published_at": "2026-11-11T10:11:17+02:00",
    "cover_image": "/editorial/2026-11-10/deniz-besim-paris-kadin-besteciler.webp",
    "original_source_url": "https://www.paris.fr/evenements/concert-la-repetheque-de-lucia-wilson-deniz-besim-125550",
    "content": "<p>Kıbrıslı piyanist Deniz Besim'in kasım rotasında Paris var. Besim, Meksika-Amerika kökenli lirik soprano Lucia Wilson ile 21 Kasım 2026 Cumartesi günü aynı sahneyi paylaşacak. Monte Le Son festivalinin “Ô Féminins” teması içindeki konser, farklı dönemlerden kadın bestecilerin müziğini piyano ve insan sesiyle buluşturacak.</p>\n<h2>Kıbrıs'tan Paris'e uzanan bir buluşma</h2>\n<p>MYKibris'in 9 Kasım tarihli haberinde duyurulan program, Paris Belediyesi'nin etkinlik takviminde de yer alıyor. Adres, şehrin 12. bölgesindeki Médiathèque Hélène Berr; konser La Répéthèque programı kapsamında düzenleniyor. Resmî takvimde saatler Paris yerel saatiyle 16.00–17.30 olarak veriliyor ve giriş ücretsiz.</p>\n<p>Seçki, Alman ve Fransız Romantik dönem müziğinden çağdaş Latin Amerika repertuvarına uzanıyor. MYKibris ayrıca Kıbrıs'ın geleneksel müziğinden eserlerin de programda bulunacağını aktarıyor. Böylece adadan çıkan bir sanatçının Paris sahnesiyle buluşmasına, farklı müzik gelenekleri arasında kurulan bir bağ da eşlik ediyor.</p>\n<h2>Piyano ile sesin ortak hikâyesi</h2>\n<p>Paris Belediyesi'nin sanatçı tanıtımına göre Besim, École Normale de Musique de Paris'te Pascal Rogé ve Julien Gernay ile eğitimini sürdürüyor. Özgeçmişinde festival konserleri ve orkestra eşliğinde solist olarak çıktığı sahneler bulunuyor. Aynı okuldan mezun olan Wilson ise Olga ve Vladimir Chernov ile çalışmış; opera ve Latin Amerika eserlerine özel ilgi duyuyor.</p>\n<p>Konserin merak uyandıran yanı yalnızca iki sanatçının yan yana gelmesi değil. Aynı akşam içinde farklı dönemlere ve coğrafyalara ait bestelerin duyulacak olması, dinleyiciye seslerin birbirini nasıl tamamladığını takip etme fırsatı sunuyor. Bir parçadaki piyano cümlesine, ardından şarkının onu nasıl sürdürdüğüne kulak vermek güzel bir başlangıç olabilir.</p>\n<h2>Kütüphaneleri müzikle buluşturan festival</h2>\n<p>Monte Le Son, 5 Kasım–5 Aralık 2026 boyunca Paris'in belediye kütüphanelerine yayılıyor. Bu yıl kadın müzisyenlerin üretimini merkeze alan programda klasik müziğin yanında elektronik müzik, gospel, cumbia ve reggaeton gibi türler de var. Besim ve Wilson'ın konseri, bu geniş seçkinin ses ve piyano odaklı duraklarından biri.</p>\n<p>Paris'te yaşayan ya da o tarihlerde şehirde bulunacak okurlar adresi 70 rue de Picpus olarak not edebilir. Katılım ayrıntılarını doğrudan mekânın resmî etkinlik sayfasından kontrol etmek mümkün. Ada müziğinin farklı sahnelerde aldığı biçimlerle ilgilenenler için <a href=\"/haber/kibris-muzik-kulturu\">Kıbrıs müzik kültürü yazımız</a> da bu konser haberine eşlik edebilecek bir okuma.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.paris.fr/evenements/concert-la-repetheque-de-lucia-wilson-deniz-besim-125550\">Paris Belediyesi konser programı</a>; <a href=\"https://www.mykibris.com/sanat/haber/kibrisli-piyanist-deniz-besim-pariste-sahne-alacak-76989\">MYKibris, 9 Kasım 2026</a>; <a href=\"https://www.paris.fr/evenements/festival-monte-le-son-2026-o-feminins-117938\">Monte Le Son festival takvimi</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek konser mekânını veya sanatçıları göstermez.</p>"
}),
  editorial({
    "slug": "ask-icinde-mahpushane-dayanisma-gecesi",
    "title": "Lefkoşa’da Nâzım Hikmet ve Dayanışma: Aşk İçinde Mahpushane",
    "excerpt": "Lefkoşa Belediye Tiyatrosu, Aşk İçinde Mahpushane’yi 18 Kasım’da YDÜ AKM’de sahneliyor. Bilet gelirleri Başak Buba yararına kullanılacak.",
    "category": "Kültür",
    "published_at": "2026-11-11T10:11:17+02:00",
    "cover_image": "/editorial/2026-11-10/ask-icinde-mahpushane-dayanisma-gecesi.webp",
    "original_source_url": "https://www.gisekibris.com/etkinlikler/ask-icinde-mahpushane",
    "content": "<p>Lefkoşa'nın kasım tiyatro takviminde bu kez edebiyatla dayanışma aynı gecede buluşuyor. Lefkoşa Belediye Tiyatrosu, “Aşk İçinde Mahpushane” oyununu 18 Kasım 2026 Çarşamba saat 20.00'de Yakın Doğu Üniversitesi AKM'de sahneleyecek. Nâzım Hikmet'in yaşamını konu alan gösterimin bütün bilet gelirleri Başak Buba'nın tedavisine katkı amacıyla kullanılacak.</p>\n<h2>Bir şairin hayatına sahneden bakış</h2>\n<p>Oyunun uyarlaması, yazımı ve yönetmenliği Yaşar Ersoy'a ait. Gişe Kıbrıs'taki tanıtım, şairin gençlik yıllarından aşklarına, mücadelesinden hapishane dönemine uzanan bir anlatı tarif ediyor. Bu çerçeve, Nâzım Hikmet'i yalnız şiirleriyle tanıyan izleyiciler için hayatının farklı dönemlerini tiyatro diliyle bir arada görme imkânı sunuyor.</p>\n<p>Oyuncu kadrosunda Aytunç Şabanlı, İzel Seylani, Özgür Oktay, Hatice Tezcan, Döndü Özata, Melihat Melis Günalp, Umut Ersoy, Kurtuluş Altaylı ve Altegin Erginel bulunuyor. Dekor ve kostüm tasarımını Özlem Yetkili, müzik yapımı ve seçimini Fatih Çiçekli üstleniyor. Işık tasarımı ile uygulamada Salih Kanatlı'nın imzası var.</p>\n<h2>Kasım gösteriminin özel bir amacı var</h2>\n<p>Bağımsız Gazetesi'nin 9 Kasım'da tiyatronun açıklamasına dayanarak yayımladığı haber, gecenin yardım amacını ve tüm bilet gelirlerinin kullanımını duyuruyor. Aynı bilgi, MYKibris'in 18 Ekim tarihli haberinde de yer almıştı. Dolayısıyla burada yeni açıklanmış bir yapımdan değil, tarihi yaklaşan özel bir gösterimden söz ediyoruz.</p>\n<p>Edebiyatın sahneye taşınması, bir metni okurken kurduğumuz hayalle oyuncunun yorumu arasında ilginç bir karşılaşma yaratabilir. Sesin tonu, sahnedeki bir duraklama ya da müziğin devreye girdiği an, tanıdık bir hikâyeyi başka türlü hissettirebilir. Bu geceyi izlemek isteyenler için merak noktası da şairin yaşamındaki farklı dönemlerin aynı sahne anlatısında nasıl birbirine bağlanacağı.</p>\n<h2>Bilet ve salon bilgileri</h2>\n<p>Gişe Kıbrıs'ın güncel satış sayfasında bilet 300 TL, yaş sınırı ise 12+ olarak belirtiliyor. Takvime eklerken mekânı özellikle YDÜ AKM olarak kaydetmekte yarar var; gösterim tiyatronun başka bir sahnesinde değil, bu salonda yapılacak. Satın almadan önce seçilen tarihin 18 Kasım olduğunu ve güncel koltuk durumunu kontrol edebilirsiniz.</p>\n<p>Akşamı şehirde bir gezintiyle birleştirmek isteyenler, <a href=\"/haber/lefkosada-bir-gun-surlarici-rotasi\">Lefkoşa Surlariçi rotamızdan</a> gündüz için fikir alabilir. Ardından gösteri yerine ulaşım için ayrıca zaman ayırmak iyi olur. Böylece günün kültür gezisi, saat 20.00'de başlayacak tiyatro buluşmasına acele etmeden bağlanabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.gisekibris.com/etkinlikler/ask-icinde-mahpushane\">Gişe Kıbrıs: program ve bilet</a>; <a href=\"https://www.bagimsiz.com/ask-icinde-mahpushane-oyunu-basak-buba-yararina-sahnelenecek\">Bağımsız Gazetesi, 9 Kasım 2026</a>; <a href=\"https://www.mykibris.com/yasam/haber/lefkosa-belediye-tiyatrosu-basak-buba-yararina-sahne-alacak-76130\">MYKibris, 18 Ekim 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek oyunu, dekoru veya kişileri göstermez.</p>"
}),
  editorial({
    "slug": "lythrodontas-farmers-fest-kir-pazari",
    "title": "Vintage Tezgâhlar, Yerel Lezzetler: Lythrodontas’ta Farmers Fest",
    "excerpt": "Farmers Fest, 15 Kasım’da Lexeko Estate’te vintage alışverişi, yerel ürünleri, müziği ve atölyeleri buluşturuyor. Program 10.00–17.00 arasında.",
    "category": "Yaşam",
    "published_at": "2026-11-11T10:11:17+02:00",
    "cover_image": "/editorial/2026-11-10/lythrodontas-farmers-fest-kir-pazari.webp",
    "original_source_url": "https://lexekoestate.com/",
    "content": "<p>Pazar gününü vintage tezgâhları arasında dolaşarak, yerel lezzetler deneyerek ve müzik dinleyerek geçirmek isteyenler için Lythrodontas'ta yeni bir buluşma var. Lexeko Estate'in ilk Farmers Fest etkinliği, 15 Kasım 2026 Pazar günü düzenlenecek. Organizatörün resmî programına göre alan 10.00–17.00 arasında açık olacak; giriş yetişkinler için 10, çocuklar için 5 avro.</p>\n<h2>Kır pazarına vintage dokunuş</h2>\n<p>Lexeko'nun duyurusunda vintage, tasarım ve Y2K kıyafetler; antikalar, taze yerel ürünler, canlı DJ performansı, müzik grupları ve barbekü öne çıkıyor. Yani program yalnızca alışverişe ya da yalnızca yemek yemeye ayrılmış değil. Farklı zevkleri olan arkadaş grupları için aynı alanda birkaç ayrı uğraş bulunuyor.</p>\n<p>Mekân, Lythrodontas'taki çamlıklar ve zeytinliklerle çevrili bir arazi. Lexeko kendi tanıtımında burada tarımsal üretimin sürdüğünü, zeytinlerin elle toplandığını ve kovanların orman kenarında bulunduğunu anlatıyor. Festivalin yerel üreticileri bir araya getirme fikri de bu kırsal ortamla örtüşüyor.</p>\n<h2>Mutfak gösterilerinden canlı müziğe</h2>\n<p>CBN'nin 6 Kasım'da yayımladığı organizasyon bülteninde sokak lezzetleri ve fırın ürünleri için Norris on the Go, Syno Flame Grill, Pikla ve Baked Dough isimleri sıralanıyor. Programda MasterChef Greece ile tanınan Petros Eleftheriades ve şef Katerina Liakos'un mutfak sunumları ile geleneksel hellim yapım gösterisi de bulunuyor.</p>\n<p>Aynı bültende Sophia Flower Studio'nun çiçek düzenleme atölyesi ve Dusty Clouds'un Sip &amp; Paint çalışması duyuruluyor. Müziği ise soul, funk, R&amp;B ve hip-hop gibi türleri buluşturan Mr. Wilson'ın canlı performansı renklendirecek. Atölyelere katılmayı düşünenlerin, giriş biletinin hangi etkinlikleri kapsadığını ve ayrıca kayıt gerekip gerekmediğini organizatörden öğrenmesi iyi olur.</p>\n<h2>Pazar planını rahat tutmak isteyenlere</h2>\n<p>Çocuklar için açıklanan Little Farmers Club programında çiftlik hayvanlarıyla tanışma, ata binme ve oyunlar yer alıyor. Ailece gidecekler, etkinliklerin yaş koşullarını ve gün içindeki saatlerini önceden sorarak kendi planlarını oluşturabilir. Her şeyi tek güne sıkıştırmak yerine, herkesin en çok ilgisini çeken bir iki etkinliği seçmek daha rahat bir gezi sağlayabilir.</p>\n<p>İlk turu bütün tezgâhları görmeye ayırmak, ardından alışveriş ve yemek için geri dönmek de güzel bir yöntem. Yanınıza yeniden kullanılabilir bir çanta alabilir, üreticilere ürünlerinin hikâyesini sorabilirsiniz. Daha fazla hazırlık fikri için <a href=\"/haber/koy-panayirina-ilk-kez-gidecekler-icin-rehber\">köy panayırına ilk kez gidecekler rehberimize</a> bakabilirsiniz. Bu buluşma, kasımın bir pazarını şehir dışındaki lezzet ve tasarım keşiflerine ayırmak isteyenlerin takvimine aday.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://lexekoestate.com/\">Lexeko Estate resmî programı</a>; <a href=\"https://www.cbn.com.cy/article/135736/farmers-fest-a-fresh-take-on-the-countryside-festival\">CBN organizasyon bülteni, 6 Kasım 2026</a>; <a href=\"https://cyprus-mail.com/2026/11/08/from-zivania-to-mushrooms-november-festivals-in-cyprus\">Cyprus Mail seçkisi, 8 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek festival alanını göstermez.</p>"
}),
  editorial({
    "slug": "girne-siirden-tuvale-sergisi",
    "title": "32 Şiir, 32 Kadın Sanatçı: Şiirden Tuvale Girne’de",
    "excerpt": "Şiirden Tuvale, 9–16 Kasım’da Girne Belediyesi Yeni Hizmet Binası’nda. Kıbrıs Türk şiiri, 32 kadın sanatçının yorumuyla resme dönüşüyor.",
    "category": "Kültür",
    "published_at": "2026-11-09T09:47:08+02:00",
    "cover_image": "/editorial/2026-11-09/girne-siirden-tuvale-sergisi.webp",
    "original_source_url": "https://www.girnebelediyesi.com/siirden-tuvale-sergisi-9-kasimda-girne-belediyesi-yeni-hizmet-binasinda-aciliyor/",
    "content": "<p>Bir şiirin rengi ne olurdu? Girne'de açılacak “Şiirden Tuvale”, bu sorunun peşinden gitmek isteyenler için kasım takvimine güzel bir durak ekliyor. Mavi Fırça Sanat Atölyesi'nin hazırladığı serginin açılışı, 9 Kasım 2026 Pazartesi saat 18.00'de Girne Belediyesi Yeni Hizmet Binası'nda yapılacak. Eserler 16 Kasım'a kadar ziyaret edilebilecek.</p>\n<h2>Dizelerden renk ve dokuya</h2>\n<p>Girne Belediyesi'nin 6 Kasım tarihli duyurusuna göre sergi, 1950–1990 dönemindeki Kıbrıs Türk şiirinden besleniyor. Seçilen 32 şiiri, 32 kadın sanatçı görsel bir anlatıma dönüştürüyor. Küratör Zühre Özkaraman; proje koordinasyonunda Feray Atamert, grafik tasarımda ise Zehranaz Güçeri yer alıyor.</p>\n<p>MYKibris'in 8 Kasım tarihli haberinde, serginin daha önce Gazimağusa ve Lefkoşa'da da görüldüğü belirtiliyor. Girne buluşması böylece ada içinde yolculuk eden bir sanat projesinin yeni durağı oluyor. Belediye, serginin bütün sanatseverlere açık olduğunu duyurdu.</p>\n<h2>Bir tabloya şiir gibi bakmak</h2>\n<p>Bu buluşmanın merak uyandıran yanı, kelimelerle kurulan bir dünyanın başka bir malzemeyle yeniden anlatılması. Bir dizeyi okurken zihnimizde beliren görüntü ile bir ressamın seçtiği renk aynı olmak zorunda değil. Tam da bu fark, sergiyi gezerken güzel bir sohbet konusu olabilir: Siz aynı duyguyu hangi renkle anlatırdınız?</p>\n<p>Şiir okumaya alışık olup sergilere mesafeli duranlar için de tersinden bir keşif fırsatı var. Resmin karşısında önce tek bir ayrıntıya odaklanmayı deneyebilirsiniz: Bir çizginin yönüne, iki rengin yan yana gelişine ya da boş bırakılan alana. Teknik terimler aramak yerine, bunların sizde uyandırdığı duyguyu düşünmek yeterli. Yanınızdaki kişinin bambaşka bir ayrıntı seçmesi, gezinin en eğlenceli bölümüne dönüşebilir.</p>\n<h2>Kasımın sanat rotasına eklenebilir</h2>\n<p>Açılışa yetişemeyenler için serginin bir hafta daha devam etmesi plan yapmayı kolaylaştırıyor. Sonraki günlerde gitmek isteyenlerin, duyuruda ayrıca belirtilmeyen günlük ziyaret saatlerini belediyeden öğrenmesi iyi olur. Açılış saati ile diğer günlerin ziyaret düzenini birbirine karıştırmamak gerekiyor.</p>\n<p>Ada genelinde farklı malzemelerle çalışan sanatçıları takip ediyorsanız, <a href=\"/haber/limasol-pretty-things-seramik-sergisi\">Limasol'daki Pretty Things seramik sergisi</a> de kasım rotasına eklenebilecek başka bir durak. Birinde şiirin resme, diğerinde gündelik nesnelerin seramiğe dönüşmesi, iki ziyareti ortak bir soruyla bağlayabilir: Tanıdığımız şeyler başka bir biçime bürününce onları nasıl görüyoruz?</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.girnebelediyesi.com/siirden-tuvale-sergisi-9-kasimda-girne-belediyesi-yeni-hizmet-binasinda-aciliyor/\">Girne Belediyesi, 6 Kasım 2026</a>; <a href=\"https://www.mykibris.com/sanat/haber/siirden-tuvale-yarin-girnede-aciliyor-76951\">MYKibris, 8 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek sergiyi, eserleri veya sanatçıları göstermez.</p>"
}),
  editorial({
    "slug": "john-cleese-lefkosa-gosteri-bulusma",
    "title": "John Cleese Lefkoşa’ya Geliyor: Sahne Gösterisi ve Hayran Buluşması",
    "excerpt": "John Cleese, 10 Kasım’da Eleftheria Arena’da sahnede; 14 Kasım’da Hilton Nicosia’da hayranlarıyla buluşacak. İki etkinliğin ayrıntıları burada.",
    "category": "Eğlence",
    "published_at": "2026-11-09T09:47:08+02:00",
    "cover_image": "/editorial/2026-11-09/john-cleese-lefkosa-gosteri-bulusma.webp",
    "original_source_url": "https://thehubevents.gr/event/john-cleese-live-in-cyprus/",
    "content": "<p>Monty Python ve Fawlty Towers denince akla gelen isimlerden John Cleese, kasım ayında Lefkoşa'nın eğlence gündeminde iki ayrı buluşmayla yer alıyor. İlki 10 Kasım 2026 Salı saat 19.30'da Eleftheria Arena'daki sahne gösterisi. İkincisi, 14 Kasım Cumartesi Hilton Nicosia'da düzenlenecek imza, fotoğraf ve kısa sohbet buluşması.</p>\n<h2>Komedi kariyeri sahneye taşınıyor</h2>\n<p>The HUB Events'in programına göre Cleese, Kıbrıs'taki ilk canlı gösterisinde “Last Time To See Me Before I Die” adlı yapımla seyirci karşısına çıkacak. Program, kariyerinden anıları, birlikte çalıştığı insanları ve kendine özgü kara mizahını bir araya getiriyor. Monty Python ve Fawlty Towers geçmişi, gecenin anlatı dünyasının parçaları arasında.</p>\n<p>Gösterinin sonunda seyircilerin soru sorabileceği bir bölüm de bulunuyor. Biletler organizatörün yönlendirdiği More.com Cyprus üzerinden satışta. Gösterinin iddialı adını kesin bir veda veya sağlık açıklaması olarak okumamak gerekiyor; organizatör de bu başlıkla yapılan turnenin yıllardır devam ettiğini belirtiyor.</p>\n<h2>Hilton'daki buluşma ayrı bir etkinlik</h2>\n<p>Cyprus Comic Con'un 6 Kasım tarihli duyurusunda, 14 Kasım buluşmasının saatleri 12.00–16.00 olarak veriliyor. Kişi başı 100 avroluk katılım; Cleese'den imza, birlikte fotoğraf ve kısa bir konuşmayı kapsıyor. Burada sahne gösterisi sunulmayacak. Dört saatlik aralık etkinliğin toplam çalışma süresi; her bilet sahibine ayrılmış dört saatlik özel görüşme anlamına gelmiyor.</p>\n<p>Organizasyon, ödeme sonrasında barkodlu biletin e-postayla gönderileceğini ve girişte telefondan ya da basılı olarak gösterilebileceğini belirtiyor. Sahne gecesini izlemek ile sanatçıyla tanışmak farklı deneyimler olduğu için, seçim yaparken tarih ve mekân kadar biletin hangi etkinliğe ait olduğuna da bakmak gerekiyor.</p>\n<h2>Lefkoşa'da komedi meraklılarına iki farklı plan</h2>\n<p>Cyprus Mail'in 8 Kasım tarihli yazısı da Cleese'in komedi kariyerini bu yaklaşan ziyaret üzerinden gündeme taşıdı. Tanıdık bir ekran yüzünü canlı izlemek isteyenlerle, yıllardır sevdiği bir oyuncuya birkaç cümle söylemek isteyenler aynı programdan farklı şeyler bekleyebilir. Bu iki seçenek tam da o ayrımı görünür kılıyor.</p>\n<p>Hayran buluşmasına gitmeyi düşünüyorsanız, uzun bir konuşma hazırlamak yerine sizin için anlamı olan tek bir sahneyi veya anıyı seçmek güzel bir başlangıç olabilir. Gününü şehir gezisiyle birleştirmek isteyenler <a href=\"/haber/lefkosada-bir-gun-surlarici-rotasi\">Lefkoşa Surlariçi rotamıza</a> da göz atabilir; gezi ile etkinlik mekânı arasındaki ulaşım için ayrıca zaman ayırmakta yarar var.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://thehubevents.gr/event/john-cleese-live-in-cyprus/\">The HUB Events resmî gösteri programı</a>; <a href=\"https://cypruscomiccon.org/meet-john-cleese-nicosia-november-2026/\">Cyprus Comic Con, 6 Kasım 2026</a>; <a href=\"https://cyprus-mail.com/2026/11/08/john-cleese-brings-his-comedy-career-to-nicosia\">Cyprus Mail, 8 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; John Cleese'i veya gerçek etkinlik mekânını göstermez.</p>"
}),
  editorial({
    "slug": "spilia-mantar-festivali-2026",
    "title": "Spilia’da Mantar Zamanı: Trodos’ta İki Günlük Lezzet Festivali",
    "excerpt": "Spilia’nın 8. Mantar Festivali 21–22 Kasım’da düzenlenecek. Mantar lezzetleri, yerel pazar ve canlı müzikle dağ köyüne sonbahar kaçamağı.",
    "category": "Yaşam",
    "published_at": "2026-11-09T09:47:08+02:00",
    "cover_image": "/editorial/2026-11-09/spilia-mantar-festivali-2026.webp",
    "original_source_url": "https://www.statos-agiosphotios.org/prosklisi-symmetochis-stin-8i-pagkypria-giorti-manitariou-sta-spilia/",
    "content": "<p>Kasım gezisini bu kez deniz kenarından dağ köyüne çevirmek isteyenlere iştah açıcı bir seçenek var. Spilia'nın 8. Mantar Festivali, 21 ve 22 Kasım 2026 tarihlerinde düzenlenecek. Cyprus Mail'in 8 Kasım tarihli etkinlik seçkisinde yeniden gündeme gelen buluşmada mantarlı lezzetler, yerel pazar, canlı müzik ve eğlence bir araya gelecek.</p>\n<h2>Dağ köyünün başrolünde mantar var</h2>\n<p>Spilia, Trodos'un Solia bölgesinde bulunuyor. Topluluk konseyinin, Statos–Agios Photios'un resmî sitesinde 13 Ekim'de yayımlanan katılım çağrısı da festivalin 21–22 Kasım tarihlerini doğruluyor. Yani söz konusu olan yeni açıklanmış bir festival tarihi değil; yaklaşan etkinliği kasım planına almak için güncel bir hatırlatma.</p>\n<p>Bu çağrıda üreticiler, işletmeler ve sergiciler festivale katılmaya davet ediliyor. Organizasyon, yerel ürünleri ve Kıbrıs gastronomisini dağ köylerinin kültürüyle birlikte tanıtmayı amaçlıyor. Tezgâh veya başka bir faaliyetle katılmak isteyenlerin koşullar ve alan uygunluğu için Spilia Topluluk Konseyi'yle iletişime geçmesi isteniyor.</p>\n<h2>Lezzet, pazar ve müzik aynı rotada</h2>\n<p>Cyprus Mail'in güncel programında iki gün için de 11.00–19.00 saat aralığı veriliyor. Haberde mantar tarifleri ve atıştırmalıkların yanı sıra yerel pazar ile canlı eğlence öne çıkarılıyor. Bu çerçeve, gezisini yalnızca yemek üzerine kurmak istemeyenler için de birkaç farklı durak sunuyor. Ancak ayrıntılı sanatçı listesi veya belirli bir yemek menüsü açıklanmış gibi düşünmemek gerekiyor.</p>\n<p>Bir ürünün etrafında kurulan festivalin keyfi, aynı malzemeye farklı mutfaklardan bakabilmekte. Tezgâhlarda dolaşırken yalnız tabağı seçmek yerine, hazırlayan kişiye hangi malzemeleri kullandığını sormayı deneyebilirsiniz. Sevdiğiniz bir lezzetin arkasındaki küçük ayrıntıyı öğrenmek, eve döndükten sonra da hatırlanacak bir sohbet bırakabilir.</p>\n<h2>Hafta sonunu aceleye getirmeden</h2>\n<p>Arkadaşlarla gidilecekse herkesin aynı anda aynı şeyi yapmak zorunda olmadığı rahat bir plan iyi çalışabilir. Biri pazara bakarken diğeri müziği dinleyebilir; sonra ortak bir buluşma noktasında yeniden bir araya gelirsiniz. Alışveriş için küçük bir çanta taşımak ve ilk turda bütün seçenekleri görmek de günü daha keyifli hâle getirebilir.</p>\n<p>İlk kez böyle bir etkinliğe katılacaklar için <a href=\"/haber/koy-panayirina-ilk-kez-gidecekler-icin-rehber\">köy panayırı rehberimiz</a> pratik bir başlangıç sunuyor. Yola çıkmadan önce organizatörün son duyurularını kontrol etmek, özellikle ulaşım ve günlük programı netleştirmek açısından yararlı. Spilia buluşması, kasım takvimine yerel lezzetlerle dolu sakin bir dağ gezisi eklemek isteyenlerin not alabileceği seçeneklerden biri.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.statos-agiosphotios.org/prosklisi-symmetochis-stin-8i-pagkypria-giorti-manitariou-sta-spilia/\">Spilia Konseyi'nin resmî sitede yayımlanan çağrısı, 13 Ekim 2026</a>; <a href=\"https://cyprus-mail.com/2026/11/08/from-zivania-to-mushrooms-november-festivals-in-cyprus\">Cyprus Mail, 8 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek köyü veya festival alanını göstermez.</p>"
}),
  editorial({
    "slug": "maria-papageorgiou-rialto-konseri",
    "title": "Maria Papageorgiou Limasol’a Dönüyor: Rialto’da Gitarlarla Bir Kasım Gecesi",
    "excerpt": "Maria Papageorgiou, 20 Kasım’da Rialto’da sahne alacak. Limasol konserinin repertuvarı, saati ve bilet bilgileri belli oldu.",
    "category": "Eğlence",
    "published_at": "2026-11-08T11:31:17+02:00",
    "cover_image": "/editorial/2026-11-08/maria-papageorgiou-rialto-konseri.webp",
    "original_source_url": "https://rialto.interticket.com/program/4-in-groop-maria-papageorgiou-3522",
    "content": "<p>Limasol'un kasım akşamlarından biri gitar, şiir ve tanıdık Yunan bestecilerin şarkılarıyla dolacak. Maria Papageorgiou, 20 Kasım 2026 Cuma günü saat 20.30'da Rialto Theatre'da sahneye çıkıyor. Cyprus Mail'in 7 Kasım tarihli haberine göre sanatçı, üç yıllık aranın ardından Limasol dinleyicisiyle yeniden buluşacak.</p>\n<h2>Bir ses, birkaç müzikal durak</h2>\n<p>Rialto'nun “4 in Groop” adıyla duyurduğu programda sanatçının kendi albümlerinden parçalar, Mikis Theodorakis'in “Correspondence” çalışmasından şarkılar ve Thanos Mikroutsikos'un bestelediği şiirler bulunuyor. Yeni albümünden şarkılar da repertuvarda. Papageorgiou elektrik ve akustik gitar çalarken Thanos Michailidis davulda, Giorgos Theodorakopoulos klavye ve basta, Evripidis Zemenidis ise gitarlarda yer alacak.</p>\n<p>Resmî program yaklaşık 120 dakika sürecek konser için 22 ve 18 avroluk bilet seçenekleri listeliyor. Mekân, Limasol'da Andrea Drousioti 19 adresindeki Rialto. İndirimli biletin koşullarını ve seçilecek koltuğun fiyatını satış ekranında kontrol etmek gerekiyor.</p>\n<h2>Şarkıları ezbere bilmeden de gidilir</h2>\n<p>Bu akşamı takvime eklemek için bütün albümleri dinlemiş olmak gerekmiyor. Konser öncesinde sanatçının birkaç kaydına kulak vermek, sesine ve yorumuna alışmak için yeterli bir başlangıç olabilir. Dinlerken yalnız nakarata odaklanmayın; bir gitarın sesi nerede öne çıkıyor, ritim hangi anda geri çekiliyor, şarkının havası nasıl değişiyor? Sahnedeki küçük ayrıntıları yakalamak, tanımadığınız bir parçayla bağ kurmanın da yolu.</p>\n<p>Arkadaş grubuyla gidiyorsanız herkesin önceden bir şarkı seçmesini deneyin. Konserden sonra aynı parçanın sahnedeki hâli üzerine konuşmak, geceyi yalnızca fotoğraflardan ibaret bırakmaz. Yunanca sözleri takip etmekte zorlananlar ise vokalin ritmine ve çalgılar arasındaki geçişlere kulak verebilir. Müzikle kurulan ilişki, her kelimeyi anlamaktan çok daha geniş bir alan açabilir.</p>\n<h2>Kasım planına bir konser molası</h2>\n<p>Buluşma saatini gösterinin başlangıcına sıkıştırmak yerine, salona yerleşmek için kendinize pay bırakın. Bilet alırken birlikte oturmak istediğiniz kişileri ve dönüş planınızı da düşünün. Böylece akşamın odağı telaş değil müzik olur. Ada genelindeki seslere merakınız varsa <a href=\"/haber/kibris-muzik-kulturu\">Kıbrıs'ın müzik kültürü</a> yazımız da bu konser planına eşlik edebilir. Farklı konserleri karşılaştırırken yalnız sanatçı adına değil, sahnedeki çalgılara ve programın süresine de bakmak kendi zevkinize uygun bir gece seçmenizi kolaylaştırır.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://rialto.interticket.com/program/4-in-groop-maria-papageorgiou-3522\">Rialto resmî programı</a>; <a href=\"https://cyprus-mail.com/2026/11/07/singer-maria-papageorgiou-steps-onto-rialto-stage\">Cyprus Mail, 7 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; sanatçıyı veya gerçek konser mekânını göstermez.</p>"
}),
  editorial({
    "slug": "cvar-besparmak-cocuk-atolyesi",
    "title": "Beşparmak Dağları Boya Kutusuna Giriyor: Lefkoşa’da Çocuklara Müze Atölyesi",
    "excerpt": "CVAR’ın 28 Kasım atölyesinde çocuklar Beşparmak Dağları’nı resimlerle keşfedecek. Yaş aralığı, etkinlik dili ve kayıt bilgileri burada.",
    "category": "Yaşam",
    "published_at": "2026-11-08T11:31:17+02:00",
    "cover_image": "/editorial/2026-11-08/cvar-besparmak-cocuk-atolyesi.webp",
    "original_source_url": "https://cvar.severis.org/en/education/families/family-workshops/saturday-at-the-museum-the-secrets-of-pentadaktylos/",
    "content": "<p>Bir dağ manzarasına bakıp kendi resmini yapmak: Lefkoşa'daki CVAR–Severis Foundation, çocukları Beşparmak Dağları'nı bu kez müzenin içinden keşfetmeye çağırıyor. “The Secrets of Pentadaktylos” adlı atölye, 28 Kasım 2026 Cumartesi günü düzenlenecek. Cyprus Mail'in 7 Kasım'da gündeme taşıdığı etkinliğin ayrıntıları müzenin resmî programında da yer alıyor.</p>\n<h2>Manzaradan hikâyeye, hikâyeden resme</h2>\n<p>Programda Costas ve Rita Severis Koleksiyonu'ndaki tablolar, gravürler ve resimli yayınlar kullanılacak. Çocuklar dağların zirvelerini, yamaçlardaki Orta Çağ kalelerini ve Kıbrıs tarihine ilişkin anlatıları inceleyecek. Müze eğitimcisi Kyriakos Theocharous'un hazırlayıp yürüttüğü buluşma, katılımcıların kendi Beşparmak yorumlarını resmettiği yaratıcı çalışmayla tamamlanacak.</p>\n<p>Atölye 6–12 yaş grubuna yönelik; saat 11.00'de başlayıp 12.30'da bitecek. Çocuk başına katılım ücreti 10 avro. Etkinlik Yunanca yürütülecek. Bilgi ve rezervasyon için duyurulan telefon 22 300991; müzenin adresi Lefkoşa'da 285 Ermou Caddesi. Dil ve yaş bilgisi, ailelerin plan yaparken özellikle dikkate alabileceği iki ayrıntı.</p>\n<h2>Bir manzaraya çocuk gözüyle bakmak</h2>\n<p>Böyle bir müze ziyaretini evde küçük bir sohbetle başlatabilirsiniz. Çocuğunuza “Bir dağ çizseydin ilk hangi rengi seçerdin?” diye sorun. Doğru cevabı bulmaya çalışmak yerine seçiminin nedenini dinleyin. Aynı manzaranın bir kişiye heybetli, diğerine sakin görünmesi, resim üzerine konuşmayı ilginç kılan şeylerden biri. Çizimdeki bir ayrıntının gerçek görüntüden farklı olması da tek başına düzeltilmesi gereken bir hata sayılmak zorunda değil.</p>\n<p>Ziyaret sonrasında en güzel resmi seçmeye çalışmak yerine, akılda kalan bir ayrıntıyı konuşabilirsiniz. Bir kalenin biçimi, bir rengin tonu veya anlatılan bir hikâye eve taşınan küçük bir keşfe dönüşebilir. Evde tekrar çizim yapmak isteyen çocuk için basit bir kâğıt ve birkaç kalemle başlamak yeterli olabilir; pahalı bir malzeme listesi hazırlamak şart değil.</p>\n<h2>Aile takvimine eklemeden önce</h2>\n<p>Rezervasyon görüşmesinde boş yer durumunu ve çocuğunuza eşlik etme düzenini sorun. Özellikle Yunanca etkinliklere aşina olmayan bir çocuk için beklentiyi önceden konuşmak yararlı olur. Atölyeyi bir yarışma veya performans sınavı gibi sunmak yerine, bakmak ve denemek için ayrılmış bir zaman olarak anlatabilirsiniz. Ada kültürünü başka bir sanat dalından keşfetmek için <a href=\"/haber/kibris-muzik-kulturu\">Kıbrıs'ın müzik kültürü</a> yazımıza da birlikte göz atabilirsiniz.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://cvar.severis.org/en/education/families/family-workshops/saturday-at-the-museum-the-secrets-of-pentadaktylos/\">CVAR resmî atölye programı</a>; <a href=\"https://cyprus-mail.com/2026/11/07/childrens-workshop-reveals-the-secrets-of-pentadaktylos\">Cyprus Mail, 7 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek müzeyi, koleksiyon eserlerini veya atölyeyi göstermez.</p>"
}),
  editorial({
    "slug": "limasol-pretty-things-seramik-sergisi",
    "title": "Çanta ve Parfüm Şişesi Geleceğin Kalıntısına Dönüşürse: Limasol’da Pretty Things",
    "excerpt": "Anastasia Fainberg’in Pretty Things sergisi 19–22 Kasım’da Limasol’da. Seramikten gündelik nesneler, alışılmış eşyalara başka gözle baktırıyor.",
    "category": "Kültür",
    "published_at": "2026-11-08T11:31:17+02:00",
    "cover_image": "/editorial/2026-11-08/limasol-pretty-things-seramik-sergisi.webp",
    "original_source_url": "https://cyprus-mail.com/2026/11/06/pretty-things-solo-ceramic-exhibition",
    "content": "<p>Bir çanta, bir ayakkabı veya parfüm şişesi gelecekte nasıl görünürdü? Limasol'da açılacak “Pretty Things”, tanıdık eşyaları seramik üzerinden yeniden düşündüren bir sergi. Cyprus Mail'in 6 Kasım tarihli haberine göre Anastasia Fainberg'in yeni çalışmaları, 19–22 Kasım 2026 tarihlerinde eski kentteki Myrianthe Sozou Studio'da görülebilecek.</p>\n<h2>Gündelik eşyanın tuhaf ikinci hayatı</h2>\n<p>Pauline Dobrogaeva tarafından sunulan sergide gündelik nesneler elle biçimlendirilmiş kil formlarına dönüşüyor. Mineral benzeri yüzeyler ve organik oluşumları çağrıştıran eklemeler, eşyalara hayal edilmiş bir geleceğin kalıntısı görünümünü veriyor. Buluşma, tadilat nedeniyle bir süre kapalı kalan stüdyonun sanat etkinliklerine dönüşüne de eşlik ediyor.</p>\n<p>Mekânın adresi Limasol'da 65.1 Ellados Caddesi. Haberde açılış akşamının 18.00–22.00 arasında yapılacağı, cuma, cumartesi ve pazar günleri ise 11.00–13.00 ile 16.00–21.00 saatlerinde ziyaret edilebileceği belirtiliyor. Bilgi telefonu 99 744412. Ziyaret planını yaparken özellikle öğle arasına dikkat edin; iki ayrı saat dilimi bulunuyor.</p>\n<h2>Bir vitrinden beklediğimiz şey değişince</h2>\n<p>Bu fikre yaklaşmanın eğlenceli bir yolu, kendi evinizdeki sıradan bir nesneyi düşünmek. Her gün kullandığınız eşyanın ne işe yaradığını bir an unutsanız, elinizdeki biçimi nasıl tarif ederdiniz? Sapı bir kemer, kapağı küçük bir kule, yüzeyi ise bir harita gibi görünebilir. Tanıdık bir şeyi yeniden adlandırmaya çalışmak, bakışımızın alışkanlıklarla ne kadar hızlı hareket ettiğini fark ettirir.</p>\n<p>Sergi gezerken de önce eserin adını okumadan biçimine bakmayı deneyebilirsiniz. Ardından açıklamayı okuyup ilk izleniminizin değişip değişmediğini düşünün. Yanınızdaki kişi bambaşka bir şey görmüş olabilir. Bu farklılık, kimin haklı olduğunu tartışmaktan daha güzel bir sohbet başlatabilir. Sanatla ilişki kurmak için teknik terimlere hâkim olmak gerekmez; neyi fark ettiğinizi açıkça söylemek iyi bir başlangıçtır.</p>\n<h2>Limasol gezisine küçük bir sanat molası</h2>\n<p>Ziyaretinizi birkaç fotoğraf çekip çıkmaya sıkıştırmak yerine, bir eserin karşısında biraz daha kalmayı deneyin. Renk, doku ve gölgeyi ayrı ayrı izlemek, ilk bakışta kaçan ayrıntıları görünür kılabilir. Fotoğraf çekmek istiyorsanız mekânın kuralını sorun; esere yaklaşma ve dokunma sınırlarını da görevlilerden öğrenin. Kasım ayında şehirde başka bir sanat durağı arayanlar, <a href=\"/haber/limasol-flash-festival-2026\">Rialto'nun Flash Festival programına</a> da bakabilir. İki farklı etkinlik türünü aynı ay içinde denemek, kendi sanat rotanızı oluşturmanın keyifli bir yolu olabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://cyprus-mail.com/2026/11/06/pretty-things-solo-ceramic-exhibition\">Cyprus Mail, 6 Kasım 2026</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; Fainberg'in gerçek eserlerini veya sergi mekânını göstermez.</p>"
}),
  editorial({
    "slug": "girne-besder-koro-gunleri-2026",
    "title": "Girne’de Koro Buluşması: Kanun Ustaları ve Ücretsiz Cumhuriyet Konseri",
    "excerpt": "BESDER’in 12–16 Kasım buluşması Girne’ye koroları ve konuk sanatçıları getiriyor. 15 Kasım’daki ücretsiz konserin saati ve programın öne çıkanları.",
    "category": "Kültür",
    "published_at": "2026-11-06T12:11:34+02:00",
    "cover_image": "/editorial/2026-11-06/girne-besder-koro-gunleri-2026.webp",
    "original_source_url": "https://voicekibrishaber.com/haber/besder-2-uluslararasi-turk-muzigi-calistayi-ve-koro-gunleri-basliyor",
    "content": "<p>Girne'de kasım takvimine bu kez korolar, kanun ve birlikte söylenen şarkılar giriyor. Bahar Esintileri Sanat Derneği'nin (BESDER) ikinci Uluslararası Türk Müziği Çalıştayı ve Koro Günleri, 12–16 Kasım 2026 tarihlerinde düzenlenecek. Derneğin 6 Kasım'da yerel basına yansıyan açıklaması, müzikseverlere konserlerle dolu bir buluşma vadediyor.</p>\n<h2>Konser için takvime 15 Kasım'ı yazın</h2>\n<p>Programda 13 Kasım Cuma saat 10.00'da Acapulco Resort Hotel'de çalıştay, 14 Kasım'da Maraş kültür gezisi var. 15 Kasım'da ise Girne Kordonboyu'nda kortej ve ardından konser planlanıyor. Akşamki “Cumhuriyetin Işığında” konseri, Acapulco Hotel Premier Salonu'nda 19.30'da başlayacak. Açıklamaya göre konserler halka açık ve ücretsiz.</p>\n<p>Konuklar arasında Çiğdem Gürdal, Göksel Baktagir, Çiğdem Yarkın ve Ferruh Yarkın bulunuyor. Azerbaycan'dan Nargiz Aliyeva ile Revan Gachayev, Londra'dan besteci ve kanun sanatçısı Naci Göçen de listede. BESDER ve Girne Üniversitesi 60+ Tazelenme korolarına, Türkiye'den konuk korolar eşlik edecek.</p>\n<h2>Sahneden okul kütüphanesine</h2>\n<p>Buluşmanın bir başka ayrıntısı, Elif Hanoğlu yönetimindeki “Bir Kitap Biletin Olsun” topluluğunun çalışması. Açıklamada, konser bağışlarıyla Girne Esentepe İlkokulu'nda kütüphane kurulmasının hedeflendiği belirtiliyor. Bu, tamamlanmış bir kütüphane projesi olarak değil, organizasyonun amacı olarak duyuruluyor.</p>\n<p>Müzik akşamı seçerken büyük isimlerin yanında korolara da kulak vermek güzel bir başlangıç olabilir. Bir eserin farklı sesler arasında nasıl dolaştığını, topluluğun nerede birlikte nefes aldığını ve çalgıların insan sesiyle kurduğu ilişkiyi izlemek, konser deneyimine başka bir katman ekler. Repertuvarı önceden bilmek zorunda değilsiniz; bazen tanımadığınız bir ezgi gecenin en kalıcı hatırası olur.</p>\n<h2>Tek akşam mı, birkaç durak mı?</h2>\n<p>Programı arkadaşlarla paylaşırken seçtiğiniz etkinliğin mekânını da yazın. Kordonboyu buluşması ile oteldeki akşam konseri farklı duraklar; yalnızca “Girne'de konser var” demek buluşmayı karıştırabilir. Gününüzü tek bir konser çevresinde kurmak istiyorsanız açıklanan akşam saati, plan yapmayı kolaylaştırıyor.</p>\n<p>Ada müziğiyle daha yakından tanışmak isteyenler, gitmeden önce <a href=\"/haber/kibris-muzik-kulturu\">Kıbrıs'ın müzik kültürü</a> yazımıza da göz atabilir. Konser sonrasında arkadaşlarınızla en çok hangi çalgıyı veya ses bölümünü fark ettiğinizi konuşmak, dinlediklerinizi birlikte yeniden keşfetmenin keyifli bir yolu. Etkinlik öncesinde son program duyurusunu kontrol ederek yola çıkın.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://voicekibrishaber.com/haber/besder-2-uluslararasi-turk-muzigi-calistayi-ve-koro-gunleri-basliyor\">Voice Kıbrıs / TAK, 6 Kasım</a> ve <a href=\"https://www.havadiskibris.com/uluslararasi-turk-muzigi-calistayi-ve-koro-gunleri-duzenleniyor/\">Havadis'te aynı BESDER açıklaması</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek sanatçıları veya mekânı göstermez.</p>"
}),
  editorial({
    "slug": "lefkosa-jungle-book-aile-konseri",
    "title": "Lefkoşa’da Orman Macerası Orkestrayla Canlanıyor: Ailece Konser Molası",
    "excerpt": "The Jungle Book, 7 Kasım’da Lefkoşa Pallas’ta anlatıcı ve orkestra için bir süitle sahnede. İki seanslı aile konserinin programı ve bilet bilgisi.",
    "category": "Kültür",
    "published_at": "2026-11-06T12:11:34+02:00",
    "cover_image": "/editorial/2026-11-06/lefkosa-jungle-book-aile-konseri.webp",
    "original_source_url": "https://www.cyso.org.cy/?p=14542",
    "content": "<p>Bir orman macerasını bu kez gözlerinizi ekrana çevirmeden takip etmeye ne dersiniz? Kıbrıs Senfoni Orkestrası, The Jungle Book'un müziğini canlı anlatımla buluşturan aile konserini 7 Kasım 2026 Cumartesi günü Lefkoşa'ya taşıyor. Baf Kapısı'ndaki Pallas Theatre'da saat 16.00 ve 17.30'da iki ayrı seans var.</p>\n<p>Cyprus Mail'in 5 Kasım tarihli hafta sonu seçkisinde de yer verdiği etkinliğin ayrıntıları, orkestranın resmî programında bulunuyor. Takvimdeki Larnaka konseri 5 Kasım'daydı; sıradaki Lefkoşa buluşmasını planlarken şehir ve tarih satırını birlikte kontrol etmek gerekiyor.</p>\n<h2>Bir hikâye, farklı çalgı sesleri</h2>\n<p>Program, Miklós Rózsa'nın 1942 tarihli The Jungle Book müziğinden anlatıcı ve orkestra için hazırlanan süite dayanıyor. Şef kürsüsünde Kyriaki Kountouri, anlatıcı olarak Petros Georkadjis yer alacak. Orkestranın tanıtımına göre müzik, hikâyenin başlıca karakterleri için yazılmış on sekiz ayrı tema içeriyor.</p>\n<p>Buradaki çekicilik, tanıdık bir macerayı sesler üzerinden yeniden düşünmekte. Bir karakterin yaklaşmasını güçlü bir ritimle, merak duygusunu farklı bir çalgının rengiyle hayal etmek mümkün. Çocuklarla giderken konseri “hangi sesi en çok seveceğiz?” sorusuyla başlatmak, salona küçük bir keşif oyunu taşımak için yeterli olabilir.</p>\n<p>Dinleme sırasında her ayrıntıyı açıklamaya çalışmak yerine, çıkışta izlenimleri paylaşmak daha rahat bir deneyim yaratabilir. Aynı bölüm bir kişiye heyecanlı, diğerine komik gelebilir. Canlı müziğin güzel taraflarından biri de herkesin kendi zihninde farklı bir sahne kurabilmesidir; bunun tek bir doğru cevabı yok.</p>\n<h2>İki seans arasından seçin</h2>\n<p>Resmî sayfada genel bilet fiyatı 12 avro olarak belirtiliyor. Her seans için ayrı satış bağlantısı bulunuyor; gişenin konserden bir buçuk saat önce açılması planlanıyor. Satın alma sırasında seçtiğiniz saati yeniden kontrol edin. Anlatım diliyle ilgili ihtiyacınız varsa orkestradan bilgi almanız yerinde olur.</p>\n<p>Öğleden sonranın tamamını doldurmadan kısa bir kültür planı yapmak isteyen aileler için iki başlangıç saati seçenek sunuyor. Yolculuk, yemek ve salona giriş için kendi temponuza uygun bir aralık bırakın. Konserden sonra herkesin aklında kalan çalgıyı seçmesi, eve dönüş sohbetini de renklendirebilir.</p>\n<p>Kasım ayında müziğin farklı yüzlerini keşfetmek isteyenler, <a href=\"/haber/limasol-flash-festival-2026\">Limasol Flash Festival'in sahne programına</a> da bakabilir. Bu kez odağımız ise bir cumartesi öğleden sonrasında aynı hikâyeyi birlikte dinlemek ve orkestranın hangi seslerle anlattığını fark etmek.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.cyso.org.cy/?p=14542\">Kıbrıs Senfoni Orkestrası resmî programı</a> ve <a href=\"https://www.cyprus-mail.com/2026/11/05/whats-on-this-weekend-156\">Cyprus Mail, 5 Kasım</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek sahne düzenini veya sanatçıları göstermez.</p>"
}),
  editorial({
    "slug": "sia-chilli-fest-7-kasim",
    "title": "Sia’da Acı Biberli Cumartesi: Sokak Lezzetleri ve DJ’li Köy Festivali",
    "excerpt": "Sia Chilli Fest, 7 Kasım’da Lefkoşa bölgesindeki Sia köyünde düzenleniyor. Pizza, burger, yerel dondurma ve müzikle dolu gündüz programı.",
    "category": "Yemek",
    "published_at": "2026-11-06T12:11:34+02:00",
    "cover_image": "/editorial/2026-11-06/sia-chilli-fest-7-kasim.webp",
    "original_source_url": "https://www.cyprus-mail.com/2026/11/05/whats-on-this-weekend-156",
    "content": "<p>Hafta sonu gezisine biraz farklı tat katmak isteyenler için Sia'da renkli bir durak var. Lefkoşa bölgesindeki köy, 7 Kasım 2026 Cumartesi günü Sia Chilli Fest'e ev sahipliği yapacak. Saat 10.00–16.30 arasındaki etkinlik, sokak lezzetlerini ve DJ müziğini aynı gündüz programında buluşturuyor.</p>\n<p>Festival, Cyprus Mail'in 5 Kasım'da yayımladığı güncel hafta sonu seçkisinde yer alıyor. Organizasyonun ayrıntıları ise gazetenin 27 Ekim tarihli tanıtımında açıklanmıştı. Dolayısıyla yeni duyurulmuş bir festivalden değil, tarihi yaklaşan ve güncel etkinlik takviminde yeniden öne çıkan bir buluşmadan söz ediyoruz.</p>\n<h2>Biber tezgâhından pizza molasına</h2>\n<p>Organizatör Johnny Pep, küçük çiftliğinden gelen acı biberler ve üretim hikâyeleriyle etkinlikte olacak. İlan edilen yiyecekler arasında taş ateşinde pizza, smash burger, bol malzemeli hot dog, biftekli sandviç ve Kıbrıs dondurması bulunuyor. DJ setleri günün müzik tarafını üstlenirken, programda bir acı biber yeme yarışması da yer alıyor.</p>\n<p>Yunanca kültür ve etkinlik yayını Check In Cyprus'un daha önceki duyurusu, hafif baharatlı seçeneklerden daha acı tatlara uzanan bir yelpazeden söz ediyor. Bu ayrıntı, farklı damak zevklerine sahip arkadaşların aynı geziyi planlamasını kolaylaştırabilir. Her tabağın acılık düzeyini siparişten önce satıcıya sormak ise en pratik yöntem.</p>\n<h2>Yemek kadar sohbet de planın parçası</h2>\n<p>Bir yemek festivalinde bütün tezgâhları tek seferde denemeye çalışmak yerine, önce kısa bir tur atıp sonra seçim yapmak güzel bir yöntem. Arkadaşlarınızla hangi tatları merak ettiğinizi konuşabilir, öğle yemeği ile tatlı molasını ayrı duraklara bölebilirsiniz. Böylece gezi, sıradaki siparişi düşünerek geçirilen bir koşturmaya dönüşmez.</p>\n<p>Üreticinin anlattıkları da tabağın kendisi kadar ilginç olabilir. Bir sosun hangi biberle yapıldığını veya hangi yemekle eşleştirilmesini önerdiğini sormak, eve döndükten sonra hatırlayacağınız küçük ayrıntılar bırakır. Burada amaç en acıyı bulmak olmak zorunda değil; sevdiğiniz tadı keşfetmek de başlı başına yeterli bir neden.</p>\n<h2>Gündüz rotası olarak düşünün</h2>\n<p>Kapanışın 16.30 olarak duyurulması, bu buluşmayı akşam çıkışı yerine gündüz gezisi olarak planlamak gerektiğini gösteriyor. Yola çıkmadan son duyuruya, konuma ve varsa giriş koşullarına bakın; haber kaynaklarında doğrulanmış bir giriş ücreti belirtilmiyor.</p>\n<p>Hafta sonunun diğer gününe de ada lezzetleriyle devam etmek isterseniz, pazar günkü <a href=\"/haber/lefke-hurma-festivali-8-kasim\">Lefke Hurma Festivali'nin programı</a> farklı bir seçenek. İki ayrı köy ve kent deneyimini aynı güne sıkıştırmadan, kendi zamanınıza göre seçebilirsiniz.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.cyprus-mail.com/2026/11/05/whats-on-this-weekend-156\">Cyprus Mail, 5 Kasım</a>; <a href=\"https://cyprus-mail.com/2026/10/27/sia-chilli-fest-cranks-up-the-heat\">27 Ekim ayrıntıları</a>; <a href=\"https://www.checkincyprus.com/article/89175/to-sia-chilli-fest-epistrephei-e-emeromenia-gia-to-pio-kauto-phestibal-tes-kuprou/\">Check In Cyprus'un önceki duyurusu</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek festival fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "lefke-hurma-festivali-8-kasim",
    "title": "Lefke’de Hurmalı Pazar: Festival 8 Kasım’da Çarşıya Dönüyor",
    "excerpt": "Lefke Hurma Festivali 8 Kasım’da çarşı merkezinde: konserler, yerel lezzetler, halk dansları ve rehberli turla dolu programın öne çıkanları.",
    "category": "Yaşam",
    "published_at": "2026-11-05T12:02:12+02:00",
    "cover_image": "/editorial/2026-11-05/lefke-hurma-festivali-8-kasim.webp",
    "original_source_url": "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/15442",
    "content": "<p>Bir pazar gününe hem yerel lezzet hem konser hem de küçük bir keşif sığdırmak isteyenlerin rotasında bu kez Lefke var. 17. Geleneksel Lefke Hurma Festivali, 8 Kasım 2026 Pazar günü çarşı merkezinde düzenleniyor. Radyo Güven'in 4 Kasım tarihli TAK kaynaklı haberine göre etkinlik, 09.30–17.30 arasında ziyaretçileri ağırlayacak.</p>\n<p>Festivalin odağında bölgenin simgelerinden hurma bulunuyor. Ürünün tanıtılması ve üretimin desteklenmesiyle birlikte, Lefke'nin kültürel mirasının yeni kuşaklara aktarılması hedefleniyor. Yerel yiyecekler ve el sanatları için kurulacak tezgâhlar, sahne programıyla aynı günün parçası olacak. Böylece çarşıyı dolaşmak ile bir konser izlemek arasında seçim yapmak gerekmeyecek.</p>\n<h2>Sabah halk dansları, öğleden sonra konser</h2>\n<p>Kıbrıs Etkinlikleri'nde yayımlanan ayrıntılı programa göre giriş ücretsiz. Gün, 09.30'daki kortej ve açılışla başlayacak; konuşmaların ardından halk dansları ekipleri ve okul gösterileri sahne alacak. Öğleye doğru Grup İmkansız, Port Medikal ve Latin Trio programda yer alıyor.</p>\n<p>Öğleden sonra iki toplumlu halk dansları gösterisi 13.30'da başlayacak. Ardından 14.15'te Grup Argastı ve Arif Edizer, 15.00'te Havva Özdemirağ ve grubu sahnede olacak. Saat 16.00'da ise Lefke Belediyesi Gençlik Orkestrası'nın Ersan Karaç ve Nevra Ceylangüden ile konseri planlanıyor. Kapanış saati 17.30.</p>\n<h2>Sahne dışındaki duraklar</h2>\n<p>Programın merak uyandıran ayrıntılarından biri, 14.30'da rehber eşliğinde yapılacak Lefke tanıtım turu. Sadece sahne çevresinde kalmak istemeyenler için bu yürüyüş, günü kentle tanışma fırsatına çevirebilir. Aynı listede Kıbrıs Kültür Sokağı, anı köşesi ve Lefke Turizm Derneği binasındaki “Ayrılmaz İkili: Lefke ve Hurma” sergisi de bulunuyor.</p>\n<p>Tur ile konserlerin saatleri kısmen çakışıyor. Bu yüzden gitmeden önce sizin için öncelikli olan durakları seçmek iyi fikir: müzik ağırlıklı bir öğleden sonra mı, sergi ve yürüyüşle geçen bir çarşı gezisi mi? Özellikle farklı ilgi alanları olan arkadaş grupları, buluşma saatlerini programın bu ayrıntısına göre ayarlayabilir.</p>\n<h2>Pazar planına küçük bir not</h2>\n<p>Takvime yazılması gereken tarih 8 Kasım; 4 Kasım ise güncel haberin yayımlandığı tarih. Yola çıkmadan organizasyonun son duyurularına bakmak, program değişikliklerini kaçırmamak açısından yararlı. Ada mutfağını keşfetme iştahınız açıldıysa, festival gezisini <a href=\"/haber/hellim-rehberi\">Kıbrıs'ın hellim rehberi</a> ile de tamamlayabilirsiniz.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/15442\">Radyo Güven / TAK, 4 Kasım 2026</a> ve <a href=\"https://www.kibrisetkinlikleri.com/etkinlik/42-17-geleneksel-lefke-hurma-festivali-pxkdfl69\">Kıbrıs Etkinlikleri festival programı</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek festival fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "limasol-flash-festival-2026",
    "title": "Limasol’da Seyirci de Sahneye Çıkıyor: Flash Festival’in Kasım Programı",
    "excerpt": "Rialto’daki Flash Festival, 27–29 Kasım’da seyirciyi sanatçılarla aynı sahneye alıyor. Trodos’tan ilham alan müzik ve kısa filmler programda.",
    "category": "Kültür",
    "published_at": "2026-11-05T12:02:12+02:00",
    "cover_image": "/editorial/2026-11-05/limasol-flash-festival-2026.webp",
    "original_source_url": "https://knews.kathimerini.com.cy/en/news/flash-festival",
    "content": "<p>Tiyatroya gidip sahneye uzaktan bakmaya alışkın olanlar için Limasol'da farklı bir buluşma hazırlanıyor. Rialto Theatre'ın Flash Festival'i, 27–29 Kasım 2026 tarihlerinde izleyicilerin oturma düzenini de sahne üzerine taşıyacak. Sanatçılarla seyirci arasındaki mesafeyi kısaltan bu düzen, üç günlük programın en dikkat çekici ayrıntılarından biri.</p>\n<p>Kathimerini'nin KNEWS sitesinde 4 Kasım'da yayımlanan basın bültenine göre etkinlik, festival formatında ikinci kez düzenleniyor. Kökeni 2020'de başlayan FlashArt programına uzanan buluşmada dans, müzik, performans ve sinema aynı çatı altında yer alacak. Kıbrıs'ın çağdaş sanat üretimine merak duyanlar için takvimde işaretlenebilecek bir hafta sonu.</p>\n<h2>Trodos'un ormanları bir şarkıya dönüşürse</h2>\n<p>Programın ada ile bağı en belirgin işlerinden biri Androula Kafa'nın “Songs from Troodos and other forests” performansı. Rialto'nun resmî etkinlik sayfası, çalışmanın son bir yılda özellikle Trodos'un dağları ve ormanlarıyla kurulan karşılaşmalardan doğduğunu anlatıyor. Ses, elektronik müzik ve beden bu şarkı dizisinde birlikte kullanılıyor.</p>\n<p>Sanatçının çalışma alanları koro müziğinden çağdaş klasiğe, ambient'ten deneysel elektroniğe uzanıyor. Sahne dünyası Elena Savvidou ile oluşturulmuş; kostüm ve stil çalışması Christos Kyriakides'e ait. Tanıtımdaki ağaçlar, kuşlar ve doğa öğeleri, burada bir gezi anlatısının dekoru değil, müziğin çıkış noktaları olarak sunuluyor.</p>\n<p>Bu performans 27 Kasım Cuma saat 21.00'de başlayacak ve 40 dakika sürecek. Bilet 8 avro, festival kartı ise 30 avro olarak listeleniyor. Mekân, Limasol'daki Kahramanlar Meydanı'nda bulunan Rialto'nun sahnesi. Tek etkinlik ile festival kartı arasında karar verirken görmek istediğiniz diğer işleri de listelemek işinizi kolaylaştırabilir.</p>\n<h2>Dans ve kısa film molası</h2>\n<p>Açılış gününde Benjamin Kahn'ın “The Blue Hour” çalışması da var. Cumartesi akşamı ise Queer Wave'in hazırladığı “Acts We Perform” seçkisinde beş kısa film gösterilecek; duyuruda filmlerin İngilizce altyazılı olduğu belirtiliyor. Farklı disiplinleri aynı akşamda denemek isteyenler için programın bu çeşitliliği özellikle cazip.</p>\n<p>Bir gösteriyi seçerken yalnız başlığa değil, başlangıç saatine, süresine ve dil bilgisine de bakın. Yakın oturma düzeni, performansla kurulan ilişkiyi değiştirebilir; bu nedenle festivalin merak duygusuyla gezilecek bir sanat buluşması olarak düşünülmesi yerinde. Ada seslerinin geçmişine de uğramak isterseniz <a href=\"/haber/kibris-muzik-kulturu\">Kıbrıs'ın müzik kültürü</a> yazımız iyi bir eşlikçi.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://knews.kathimerini.com.cy/en/news/flash-festival\">KNEWS'teki 4 Kasım festival duyurusu</a> ve <a href=\"https://rialto.interticket.com/program/songs-from-troodos-and-other-forests-3533?lang=en\">Rialto'nun resmî performans sayfası</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek sanatçıyı veya etkinliği göstermez.</p>"
}),
  editorial({
    "slug": "selanik-film-festivali-kibris-2026",
    "title": "Selanik’te Sinema Buluşması: Kıbrıslı Yönetmenler, Emin Alper ve Fatih Akın",
    "excerpt": "5–15 Kasım’daki 67. Selanik Film Festivali, Kıbrıs bağlantılı yapımları ve Türkiye’den tanıdık yönetmenleri buluşturuyor. Seçkiden dikkat çeken duraklar.",
    "category": "Kültür",
    "published_at": "2026-11-05T12:02:12+02:00",
    "cover_image": "/editorial/2026-11-05/selanik-film-festivali-kibris-2026.webp",
    "original_source_url": "https://filmfestival.gr/en/newsroom/news/67o-fk8-anakalypste-to-plhres-programma/",
    "content": "<p>Kasım ayının sinema rotalarından Selanik, bu yıl Kıbrıs'tan bakınca daha da ilgi çekici. 5–15 Kasım 2026 tarihlerindeki 67. Selanik Uluslararası Film Festivali'nde ada bağlantılı yapımlar yarışma programında yer alıyor. Konuklar arasında ise Türkiye seyircisinin yakından tanıdığı Emin Alper ve Fatih Akın bulunuyor.</p>\n<p>Festivalin 29 Ekim'de açıkladığı programa göre toplam 258 film izleyiciyle buluşacak. Olympion ve liman bölgesindeki salonlar gösterim noktaları arasında. Çevrimiçi seçkide 58 film bulunması da duyurunun bir başka ayrıntısı; ancak bu sayı, her yapımın her ülkeden izlenebileceği anlamına gelmiyor. Çevrimiçi erişim koşullarını film sayfasından kontrol etmek gerekiyor.</p>\n<h2>Komşu sinemalar arasında Kıbrıs</h2>\n<p>Cineuropa'nın 3 Kasım tarihli program haberinde, Güneydoğu Avrupa sinemasına ayrılan Meet the Neighbors+ yarışmasında iki Kıbrıslı yönetmenin yapımı öne çıkıyor. Myrsini Aristidou'nun “Hold Onto Me” filmi Kıbrıs, Yunanistan ve Danimarka ortak yapımı olarak listeleniyor. Tonia Mishiali'nin “The Lion at My Back” filminde ise Kıbrıs, Lüksemburg ve Yunanistan ortaklığı var.</p>\n<p>Ada bağlantısı bu iki başlıkla sınırlı değil. Aynı yarışmada Theo Papadoulakis'in “Recrucified” filmi de Kıbrıs'ın ortak yapımcı ülkeler arasında bulunduğu eserlerden. Daha deneysel yaklaşımlara ayrılan Film Forward bölümündeki “Under the Judas Tree” ise Yunanistan ve Kıbrıs ortak yapımı olarak programda yer alıyor.</p>\n<p>Bu dağılım, Kıbrıs sinemasını tek bir özel gösterim üzerinden değil, farklı yarışma başlıkları boyunca takip etme fırsatı sunuyor. İzleme listesi hazırlarken yönetmen adına ve ortak yapım bilgisine birlikte bakmak, ada ile bağı olan filmleri bulmayı kolaylaştırabilir. Haberimizde anılan yapımların tamamı için ayrı seans ve bilet bilgisi kontrol edilmeli.</p>\n<h2>Türkiye'den tanıdık isimler de programda</h2>\n<p>Resmî konuk listesinde Emin Alper bulunurken, Fatih Akın'ın yeni filmini sunmak üzere Selanik'e geleceği açıklanıyor. Cineuropa ayrıca Alper'e ayrılan bir seçkiyi ve bölgenin folkloruyla sinemasını buluşturan “Balkan Horror” programını aktarıyor. Festivalde yalnız kırmızı halıya değil, farklı sinema dillerinin yan yana gelişine de bakmak için neden çok.</p>\n<p>Bu kadar geniş bir seçkide bütün filmlere yetişmeye çalışmak yerine birkaç yönetmen veya tema seçmek daha keyifli bir rota yaratabilir. Seanslar arasına zaman bırakmak da farklı salonlara dağılmış programı izlemeyi kolaylaştırır. Kasımın kültür takvimini ada içinde sürdürmek isteyenler için <a href=\"/haber/limasol-flash-festival-2026\">Limasol Flash Festival'in müzik ve kısa film programı</a> da bir diğer durak.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://filmfestival.gr/en/newsroom/news/67o-fk8-anakalypste-to-plhres-programma/\">Festivalin 29 Ekim resmî açıklaması</a> ve <a href=\"https://cineuropa.org/newsdetail/496934/\">Cineuropa'nın 3 Kasım program haberi</a>. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek festival veya mekân fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "chiricahua-kaya-sutunlari-landsat",
    "title": "Chiricahua’nın Kaya Sütunlarına Uzaydan Bakış",
    "excerpt": "NASA’nın 28 Ekim değerlendirmesi, Chiricahua’nın volkanik geçmişini Landsat görüntüsüyle anlatıyor. Görüntü temmuzda, kaya oluşumları milyonlarca yılda oluştu.",
    "category": "Yaşam",
    "published_at": "2026-10-30T09:08:47+02:00",
    "cover_image": "/editorial/2026-10-30/chiricahua-kaya-sutunlari.webp",
    "original_source_url": "https://science.nasa.gov/earth/earth-observatory/the-land-of-the-standing-up-rocks/",
    "content": "<p>Arizona'nın güneydoğusundaki Chiricahua, dar tabanlar üzerinde yükselen kaya sütunlarıyla tanınıyor. NASA'nın 28 Ekim 2026 tarihli değerlendirmesi, bu manzarayı hem uzaydan görünen biçimiyle hem de uzun jeolojik geçmişiyle ele alıyor. Yazıda kullanılan Landsat 9 görüntüsü 2 Temmuz 2026'da çekildi; yeni yayımlanması, görüntünün bu hafta alındığı anlamına gelmiyor.</p>\n<h2>Uydunun gösterdiği ölçek</h2>\n<p>NASA'ya göre tek tek kaya sütunları bu görüntüde seçilemeyecek kadar küçük. Buna karşılık aşınmış volkanik kaya yüzeylerinin gri tonları ile bitki örtüsünün yoğunlaştığı vadiler ayırt ediliyor. Rhyolite ve Bonita kanyonları, çevrelerindeki daha açık renkli arazinin içinde kıvrılan yeşil hatlar olarak izlenebiliyor.</p>\n<p>Bu fark, uydu görüntüsü ile yerdeki gözlemin birbirini nasıl tamamladığını gösteriyor. Bir yürüyüşçü tek bir kayanın dengesini ve yüzeyindeki çatlakları inceleyebilirken, geniş görüntü vadilerin ve bitki örtüsünün bölgesel düzenini ortaya koyuyor. Aynı yere farklı uzaklıklardan bakmak, farklı sorulara yanıt veriyor.</p>\n<h2>Volkanik malzemeden kaya sütunlarına</h2>\n<p>ABD Ulusal Park Servisi'nin jeoloji açıklaması, oluşumun başlangıcını yaklaşık 27 milyon yıl önceki büyük patlamaya bağlıyor. Kül ve erimiş malzeme çevreye yayıldı; yaklaşık 19 kilometre genişliğindeki Turkey Creek kalderası oluştu. Yere çöken malzemenin sıkışması, riyolit tüfü denen kalın bir kaya tabakası meydana getirdi.</p>\n<p>Ardından gelen çatlama ve aşınma süreçleri bu tabakayı sütunlara dönüştürdü. Parkın jeolojisi yalnız bu dikkat çekici yapılardan oluşmuyor: Sığ mağaralar, faylar, eski lav akıntıları ve dağ oluşumları da aynı geçmişin farklı izlerini taşıyor. Bazı kaya biçimlerine bugün kullanılan adlar, 1930'larda bölgede çalışan Civilian Conservation Corps ekiplerince verildi.</p>\n<h2>Kayaların arasındaki yaşam</h2>\n<p>Park Servisi, suyun yüzeyde sürekli akmamasına rağmen kaynakların ve sızıntıların hayvan yaşamı açısından önemini vurguluyor. Alan, kuzey Chiricahua Dağları'ndaki beş büyük su toplama havzasının tamamını veya bir bölümünü içeriyor. Çayırlar, çalılıklar, çöller ve farklı orman toplulukları birbirine karışarak çeşitli yaşam ortamları oluşturuyor.</p>\n<p>NASA'nın anlatımında, çevredeki kurak düzlüklerden yükselen bu dağlar birer gökyüzü adası olarak tarif ediliyor. Dolayısıyla kaya sütunlarını anlamak için yalnız taşların biçimine değil, yükselti ve bitki örtüsünün birlikteliğine de bakmak gerekiyor.</p>\n<p>Uydu verilerinin yeryüzündeki jeolojik izleri okumakta nasıl kullanıldığına ilişkin başka bir örnek için <a href=\"/haber/avustralya-orumcek-krateri-landsat-9\">Landsat 9'un Avustralya'daki Örümcek Krateri görüntüsünü</a> inceleyebilirsiniz. İki manzara farklı kökenlere sahip; ortak nokta, uzaktan bakışın yerde fark edilmesi güç büyük biçimleri görünür kılması.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/earth/earth-observatory/the-land-of-the-standing-up-rocks/\">NASA'nın 28 Ekim yazısı</a> ve <a href=\"https://www.nps.gov/chir/learn/nature/geologicformations.htm\">Ulusal Park Servisi'nin jeoloji açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek fotoğraf veya uydu görüntüsü değildir.</p>"
}),
  editorial({
    "slug": "rocsar-balondan-radar-goruntuleme",
    "title": "ROCSAR: Dönen Balondan Sabit Hedefe Radar Bakışı",
    "excerpt": "Porto Üniversitesi öğrencileri, balonun dönüşünü telafi eden antenlerle radar görüntülemeyi araştırıyor. ESA’nın yeni tanıtımı deneyin tasarımını açıklıyor.",
    "category": "Teknoloji",
    "published_at": "2026-10-30T09:08:47+02:00",
    "cover_image": "/editorial/2026-10-30/rocsar-balon-radar.webp",
    "original_source_url": "https://education.esa.int/meet-the-bexus-team-rocsar/",
    "content": "<p>Yerden kilometrelerce yukarıdaki bir balondan aynı arazi parçasına bakmak, göründüğü kadar basit değil. Balonun taşıdığı platform döndükçe antenin baktığı yön de değişiyor. Avrupa Uzay Ajansı'nın 28 Ekim 2026'da tanıttığı ROCSAR öğrenci deneyi, radar görüntülemesinde bu hareketin etkisini azaltmayı hedefliyor.</p>\n<h2>İki anten, hareketli bir platform</h2>\n<p>Porto Üniversitesi Mühendislik Fakültesi'nden sekiz öğrencinin geliştirdiği sistem, sentetik açıklıklı radar yöntemini kullanıyor. Bu yöntemde antenin hedef üzerindeki hareketinden yararlanılarak ayrıntılı yer görüntüleri oluşturuluyor. Uçak ve uydularda kullanılan yaklaşımın balona uyarlanmasında, yük platformunun kendi çevresindeki dönüşü önemli bir güçlük.</p>\n<p>ROCSAR'da biri sinyal gönderen, diğeri geri dönen yankıları alan iki C bandı anten bulunuyor. Ayrı eksenlere ve motorlara yerleştirilen antenler, platformun hareketini gerçek zamanlı olarak telafi edecek biçimde döndürülüyor. Amaç, ölçüm boyunca yerde belirlenen bölgeyi görüşte tutmak.</p>\n<p>ESA'nın teknik tanıtımı yaklaşık 25 saniyelik veri toplama oturumlarından söz ediyor. Radar yankıları kaydediliyor ve daha sonra görüntü oluşturmak üzere işleniyor. Bu, tanıtımda açıklanan çalışma düzeni; yayımlanmış bir nihai çözünürlük sonucu veya her koşulda başarı garantisi değil.</p>\n<h2>Tanıtım yeni, uçuş daha önceydi</h2>\n<p>Uçuşun zaman çizelgesi ESA'nın 20 Ekim tarihli ayrı kampanya raporunda yer alıyor. ROCSAR'ı taşıyan BEXUS 39 balonu, 14 Ekim'de İsveç'teki Esrange Uzay Merkezi'nden havalandı. Yaklaşık 26,8 kilometreye çıktı, iki saatlik seyir süresinin ardından 16 Ekim'de geri alındı. Bu nedenle 28 Ekim'deki yazıyı yeni bir fırlatma haberi gibi okumamak gerekiyor.</p>\n<p>9–19 Ekim kampanyasına Avrupa'dan 79 üniversite öğrencisi katıldı. İki balonda toplam 11 öğrenci deneyi taşındı. Diğer balon BEXUS 38, 17 Ekim'de havalanarak 33,4 kilometreye ulaştı. Bu yükseklikler ayrı uçuşlara ait; ROCSAR'ın irtifası olarak birbirinin yerine kullanılamaz.</p>\n<h2>Uçuş sonrasında ne kaldı?</h2>\n<p>Kampanya raporuna göre iki balon da geri alındı ve ekipler örnekleriyle verilerine ulaştı. Son toplantıda ilk değerlendirmeler paylaşıldı; üniversitelere dönen ekiplerin veri çözümlemelerini izleyen haftalarda tamamlaması bekleniyordu. Uçuşun gerçekleşmiş olması ile radar yönteminin nicel performansının ortaya konması ayrı aşamalar.</p>\n<p>Program öğrencilere seçim, eğitim, tasarım incelemeleri, sistem kontrolleri ve uçuş operasyonlarını içeren bir çalışma süreci sunuyor. ROCSAR örneğinin öğretici yanı, tek bir cihazdan çok bu bütünün kurulması. Radarın başka bir kullanım alanını <a href=\"/haber/cristal-buz-uydusu-yer-testleri\">CRISTAL buz uydusunun yer testleri</a> yazımızda ele aldık; iki proje farklı hedef ve platformlara sahip.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://education.esa.int/meet-the-bexus-team-rocsar/\">ESA'nın ROCSAR tanıtımı</a> ve <a href=\"https://education.esa.int/student-experiments-fly-to-the-stratosphere-with-bexus-38-and-39-balloons/\">BEXUS uçuş raporu</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek uçuş fotoğrafı veya cihazın teknik çizimi değildir.</p>"
}),
  editorial({
    "slug": "belize-yemek-mirasi-topluluk-kaydi",
    "title": "Belize’de Yemek Mirası Toplulukların Katılımıyla Kayda Geçiyor",
    "excerpt": "UNESCO’nun 29 Ekim duyurusu, Belize’de yemek kültürünü belgelemeye yönelik son yerel eğitimi aktarıyor. Çalışma tariflerin ötesindeki bilgiyi de korumayı amaçlıyor.",
    "category": "Kültür",
    "published_at": "2026-10-30T09:08:47+02:00",
    "cover_image": "/editorial/2026-10-30/belize-yemek-mirasi.webp",
    "original_source_url": "https://www.unesco.org/en/articles/belize-strengthens-food-heritage-safeguarding-through-unesco-supported-community-training",
    "content": "<p>Bir yemeği gelecek kuşaklara aktarmak, yalnız malzeme listesini yazmakla tamamlanmıyor. Hazırlama bilgisi, gündelik alışkanlıklar ve yemeğin çevresinde anlatılan hikâyeler de kültürün parçası. UNESCO'nun 29 Ekim 2026 tarihli duyurusu, Belize'de bu geniş mirası toplulukların katılımıyla belgelemeye yönelik çalışmanın yeni aşamasını aktarıyor.</p>\n<h2>San Pedro'da son yerel eğitim</h2>\n<p>Belize Yemek Mirası Projesi'nin San Pedro kasabasındaki çalıştayı 22 Ekim'de açıldı. Etkinlik, projenin bölge düzeyindeki yedinci ve son eğitimiydi. Duyurunun tarihi ile buluşmanın tarihi farklı: Yeni haber, bir hafta önce başlayan eğitimin değerlendirmesini içeriyor.</p>\n<p>Ulusal Kültür ve Tarih Enstitüsü bünyesindeki Sosyal ve Kültürel Araştırmalar Enstitüsü'nün düzenlediği oturuma 15'ten fazla kişi katıldı. Katılımcılar, adanın yaşayan mirasının nasıl belgelenebileceğini ve envanter çalışmalarına nasıl katkı sunabileceklerini ele aldı.</p>\n<p>İki yıllık proje UNESCO'nun Somut Olmayan Kültürel Miras Fonu tarafından destekleniyor. Hedef, ülkenin farklı topluluklarının yemek kültürüne ilişkin kapsamlı bir envanter oluşturmak. Duyuruda küreselleşme, kentleşme ve iklim değişikliği, bu mirasın karşı karşıya olduğu baskılar arasında sayılıyor. Metin, tamamlanmış bir ulusal listenin ilanını yapmıyor.</p>\n<h2>Envanter bir bitiş çizgisi değil</h2>\n<p>UNESCO'nun envanter hazırlamaya ilişkin genel açıklaması, bu tür kayıtların amacını koruma çalışmasına temel sağlamak olarak tanımlıyor. Bir uygulamanın kendi bağlamı içinde tarif edilmesi ve başka uygulamalardan ayrılan yönlerinin belirlenmesi, sürecin başlangıcını oluşturuyor. Dolayısıyla yalnız adları sıralamak, belgelemenin bütününü karşılamıyor.</p>\n<p>Aynı çerçeve, toplulukların, grupların ve ilgili sivil toplum kuruluşlarının tanımlama sürecine katılmasını öngörüyor. Envanterlerin düzenli olarak güncellenmesi de gerekiyor. Kültür gündelik yaşamda sürdüğü ve değiştiği için ilk kayıt, ileride yeniden ele alınacak bir çalışma zemini olarak düşünülüyor.</p>\n<p>Ülkelerin koşulları farklı olduğundan tek bir uygulama biçimi dayatılmıyor. İlgili kurumlar, araştırmacılar ve topluluk temsilcileri arasında eşgüdüm kurulması, bilgiyi taşıyan kişilerle belgeleyenler arasındaki iletişimi kolaylaştırabilecek yollardan biri. Belize'deki eğitimleri bu genel yaklaşımın içinde değerlendirmek mümkün.</p>\n<h2>Tariften daha geniş bir kayıt</h2>\n<p>Bu çerçeveden hareketle bir yemek mirası kaydına bakarken şu sorular sorulabilir: Bilgiyi kim taşıyor, hangi ortamda öğreniliyor, kimlere aktarılıyor ve devamını hangi güçlükler etkiliyor? Bunlar San Pedro çalıştayının açıklanmış sonuçları değil; belgeleme yaklaşımını anlamaya yardımcı olan okuma soruları.</p>\n<p>Benzer bir bilgi aktarımı meselesini <a href=\"/haber/suzhou-tarihi-bahceler-yasayan-miras\">Suzhou bahçelerinde yaşayan miras</a> yazımızda ele aldık. Orada bakım ve zanaat, burada yemek kültürü öne çıkıyor. Her iki örnekte de korumayı anlamak için nesnenin veya ürünün yanında onu yaşatan insanlara bakmak gerekiyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.unesco.org/en/articles/belize-strengthens-food-heritage-safeguarding-through-unesco-supported-community-training\">UNESCO'nun Belize duyurusu</a> ve <a href=\"https://ich.unesco.org/en/inventorying-intangible-heritage-00080\">envanter hazırlama açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek katılımcıları veya belirli bir yerel yemeği belgelemiyor.</p>"
}),
  editorial({
    "slug": "a81-buzdagi-guney-georgia",
    "title": "A-81 Buzdağı Güney Georgia’ya Ulaştı",
    "excerpt": "NASA’nın 20 Ekim uydu gözlemi, A-81’in Güney Georgia yakınında yavaşladığını gösteriyor. Buzdağının yolculuğu Antarktika’da Ocak 2023’te başladı.",
    "category": "Yaşam",
    "published_at": "2026-10-28T11:37:31+02:00",
    "cover_image": "/editorial/2026-10-28/a81-guney-georgia.webp",
    "original_source_url": "https://science.nasa.gov/earth/earth-observatory/a-81-reaches-south-georgia/",
    "content": "<p>Antarktika'dan kopan büyük bir buz parçasının yolculuğu, yıllar sonra uzak bir adanın yakınında yeni bir aşamaya geldi. NASA'nın 27 Ekim 2026'da yayımladığı değerlendirmeye göre A-81 buzdağı, Güney Atlantik'teki Güney Georgia'ya ulaştı. Habere temel olan Terra uydusu görüntüsü ise 20 Ekim'de alındı.</p>\n<h2>Üç yılı aşan deniz yolculuğu</h2>\n<p>A-81, Ocak 2023'te Brunt Buz Sahanlığı'ndan ayrıldığında yaklaşık 1.550 kilometrekare büyüklüğündeydi. Üç yıldan uzun süre Weddell Denizi'nde kaldı; saat yönünde dönen akıntı sistemi onu kıyı boyunca taşıdı. Mayıs 2026'da Antarktika Yarımadası'nın ucuna ulaşmasının ardından Scotia Denizi'ne yöneldi.</p>\n<p>NASA, ekim sonundaki konumunu Brunt'ın yaklaşık 2.300 kilometre kuzeybatı-kuzeyinde tarif ediyor. Görüntüden önceki günlerde hareketi belirgin biçimde yavaşladı. Değerlendirmeye katkı veren araştırmacılar, buzdağının adanın su altındaki sığ sahanlığının kenarına temas ediyor göründüğünü belirtiyor. Bu gözlem, kalıcı olarak karaya oturduğunun kesinleştiği anlamına gelmiyor.</p>\n<h2>Kopuşun kaydı ne söylüyor?</h2>\n<p>British Antarctic Survey'in 23 Ocak 2023 tarihli açıklaması, başlangıç anını ayrıntılandırıyor: Kopuş 22 Ocak'ta, Chasm-1 adlı çatlağın buz sahanlığını tamamen kesmesiyle gerçekleşti. Bu eski açıklama, yeni konum haberinin arka planını oluşturuyor; buzdağı bu hafta oluşmadı.</p>\n<p>Kurum o dönemde kopuşu Brunt'ın doğal davranışının bir parçası olarak değerlendirmiş ve iklim değişikliğiyle ilişkilendirmemişti. Aynı açıklamada, çatlağın genişlemesi üzerine Halley Araştırma İstasyonu'nun 2016'da 23 kilometre içeri taşındığı anlatılıyor. İstasyon çevresindeki hassas GPS cihazları, buzun hareketi ve biçim değişimini ölçmek için kullanılıyor.</p>\n<p>Yer ölçümleri uydu görüntüleriyle karşılaştırılarak Cambridge'de inceleniyor. Böylece yalnız tek bir görüntüye bakılmıyor; birbirini tamamlayan ölçümlerden bir hareket kaydı oluşturuluyor. BAS'ın raporu, radar ve diğer gözlem araçlarının da çatlakların değerlendirilmesinde rol oynadığını gösteriyor.</p>\n<h2>Bir görüntüyü zaman çizelgesine yerleştirmek</h2>\n<p>A-81 haberini okurken üç tarihi ayrı tutmak yararlı: 2023'teki kopuş, 20 Ekim'deki gözlem ve 27 Ekim'deki yayın. İlk büyüklük ölçüsünü de bugünkü yüzölçümü gibi aktarmamak gerekiyor. Bu ayrım, eski bir olayı yeniymiş gibi okumadan güncel hareketi anlamayı sağlıyor.</p>\n<p>Buzları uzaktan incelemenin başka bir yönü için <a href=\"/haber/cristal-buz-uydusu-yer-testleri\">CRISTAL buz uydusunun yer testleri</a> yazımıza bakabilirsiniz. Oradaki hazırlık çalışması ile burada kullanılan mevcut uydu gözlemi, aynı geniş araştırma alanının farklı aşamalarını temsil ediyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/earth/earth-observatory/a-81-reaches-south-georgia/\">NASA'nın 27 Ekim değerlendirmesi</a> ve <a href=\"https://www.bas.ac.uk/news/brunt-ice-shelf-in-antarctica-calves-giant-iceberg/\">BAS'ın 2023 kopuş kaydı</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek olay fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "beyaz-cuce-iki-enkaz-halkasi",
    "title": "Bir Beyaz Cücenin Çevresinde İki Enkaz Halkası Bulundu",
    "excerpt": "ESO, J1328−1450 adlı beyaz cücenin çevresinde aralarında boşluk bulunan iki gaz halkası açıkladı. Halkaları biçimlendiren cisimler henüz olası bir açıklama.",
    "category": "Bilim & Uzay",
    "published_at": "2026-10-28T11:37:31+02:00",
    "cover_image": "/editorial/2026-10-28/beyaz-cuce-iki-halka.webp",
    "original_source_url": "https://www.eso.org/public/news/eso2613/",
    "content": "<p>Bir yıldızın yaşamının son evresine ulaşması, çevresindeki bütün yapının sadeleştiği anlamına gelmiyor. Avrupa Güney Gözlemevi'nin (ESO) 27 Ekim 2026'da duyurduğu araştırmada, J1328−1450 adlı beyaz cücenin çevresinde iki ayrı gaz halkası belirlendi. Aralarında belirgin bir boşluk bulunan bu yapı, benzer sistemlerde bilinen tek halkalı düzenlerden ayrılıyor.</p>\n<h2>Görülen yapı ve olası açıklaması</h2>\n<p>Nature Astronomy'de yayımlanan çalışma, Şili'deki Çok Büyük Teleskop'un X-shooter aygıtıyla yapılan gözlemlere dayanıyor. Halkalardaki kalsiyum, oksijen, magnezyum ve demir, kayalık gezegen maddesiyle uyumlu bir bileşime işaret ediyor. İç halka magnezyum bakımından zenginken dış halkada bu element daha az bulunuyor.</p>\n<p>Araştırmacılar, düzeni ayrı yörüngelerde kalan iki gezegenciğin koruyor olabileceğini düşünüyor. İçteki cismin birkaç kilometre çapında, dıştakinin ise Plüton veya Ay büyüklüğüne ulaşabilecek ölçekte olması olası görülüyor. Bunlar doğrudan görüntülenmiş iki gezegen değil; gözlemlenen yapıyı açıklamaya yönelik çıkarımlar.</p>\n<p>Bileşim farkı, farklı gezegenlerden gelen kalıntılarla açıklanabilir. Ancak aynı gökcisminin kabuk ve çekirdek gibi farklı bölümlerinin parçalanması da alternatifler arasında. Bu nedenle veriler, sistemin geçmişi için tek bir kesin senaryo sunmuyor.</p>\n<h2>Fotoğraf yerine ışığın ayrıntıları</h2>\n<p>ESO'nun aygıt açıklaması, bu sonuca nasıl yaklaşıldığını anlamaya yardımcı oluyor. X-shooter, gelen ışığı dalga boylarına ayıran bir tayfölçer. Üç ayrı kolu, morötesinden görünür ışığa ve yakın kızılötesine uzanan aralığı birlikte inceliyor. Böylece tek bir hedefin ışığı farklı bölümleriyle kayda geçirilebiliyor.</p>\n<p>Aygıtta her kol, ışığı çok sayıda ayrı dalga boyuna dağıtıyor. Ortaya çıkan uzun tayf, algılayıcıya sığabilmesi için daha küçük parçalara bölünüyor ve bu parçalar üst üste düzenleniyor. Araştırmacıların değerlendirdiği veri, bu nedenle gündelik anlamda bir gökyüzü fotoğrafından farklı bir kayıt.</p>\n<p>Teknik açıklamada 300–2.500 nanometre dalga boyu kapsamı belirtiliyor. Aygıtın araştırma alanları arasında kahverengi cüceler, süpernova öncüleri ve gama ışını patlamaları da bulunuyor. Geniş kapsamı, tek bir gökcismi türüne bağlı kalmadan farklı astronomi sorularında kullanılmasına olanak sağlıyor.</p>\n<h2>Halkalar neden ilgi çekiyor?</h2>\n<p>Bu bulguyu değerlendirirken ölçüm ile yorumun ayrılması özellikle önemli: İki halkalı yapı araştırmanın gözlemsel sonucu; onları sürdüren cisimlerin özellikleri ise önerilen açıklamanın parçası. Gelecekteki çalışmalar bu açıklamaları sınayabilir. Gökyüzünü farklı araçlarla izleme konusunu <a href=\"/haber/swift-gozlemevi-bilim-gorevi-sona-erdi\">Swift Gözlemevi'nin bilim mirası</a> yazımızda da ele aldık.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.eso.org/public/news/eso2613/\">ESO'nun araştırma duyurusu</a> ve <a href=\"https://www.eso.org/public/teles-instr/paranal-observatory/vlt/vlt-instr/x-shooter/\">X-shooter aygıt açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; teleskop görüntüsü veya ölçekli bilimsel model değildir.</p>"
}),
  editorial({
    "slug": "suzhou-tarihi-bahceler-yasayan-miras",
    "title": "Suzhou’da Tarihî Bahçeler İçin Yaşayan Miras Yaklaşımı",
    "excerpt": "UNESCO’nun 27 Ekim değerlendirmesi, Suzhou’daki genç koruma uzmanları buluşmasını aktarıyor. Gündemde bahçelerin bakımı, zanaat bilgisi ve topluluk katılımı var.",
    "category": "Kültür",
    "published_at": "2026-10-28T11:37:31+02:00",
    "cover_image": "/editorial/2026-10-28/suzhou-bahce-zanaat.webp",
    "original_source_url": "https://www.unesco.org/en/articles/young-heritage-professionals-suzhou-explore-how-sustain-living-landscapes-and-traditional-knowledge",
    "content": "<p>Tarihî bir bahçeyi korumak, yalnız duvarları ve köşkleri onarmakla sınırlı mı? UNESCO'nun 27 Ekim 2026 tarihli değerlendirmesi, Çin'in Suzhou kentindeki genç miras uzmanları buluşmasını bu soruyla okumaya imkân veriyor. Etkinlik 11–13 Ekim'de yapıldı; yeni yayımlanan metin, buluşmanın tartışmalarını ve saha örneklerini aktarıyor.</p>\n<h2>Bakımı sürdürecek bilgiyi korumak</h2>\n<p>Klasik bahçelerde yaşayan koruma ve halkın katılımı temasına odaklanan sempozyumda, 27 ülkeden gelen 68 başvuru arasından seçilmiş 10 ülkeden 19 örnek ele alındı. Vaka tartışmaları, sergi ve alan ziyaretleri uluslararası deneyimi yerel uygulamalarla buluşturdu.</p>\n<p>Suzhou'daki Lingering Garden'da geleneksel lake işçiliği üzerinden somut bir mesele gösterildi: Onarımda malzeme seçimi, ahşabın durumuna, neme ve ustaların deneyimine bağlı. Ustaların karar süreçlerine katılması ve gözetimli öğrenme olanakları, yapının korunmasıyla meslek bilgisinin aktarılmasını birbirine bağlayan unsurlar olarak tartışıldı.</p>\n<p>Baoshan'daki Qinglong Caddesi örneğinde ise bir sakinin diktiği ağacı koruma isteği, onarım tasarımını etkiledi. Bu küçük ölçekli örnek, katılımın yalnız görüş toplamaktan ibaret olmadığını; insanların bir yerle kurduğu bağın uygulama kararına da yansıyabildiğini gösteriyor.</p>\n<h2>Suzhou bahçelerini özel yapan ne?</h2>\n<p>UNESCO Dünya Mirası Merkezi'nin kayıtlarında Suzhou'nun dokuz klasik bahçesi birlikte yer alıyor. Bu bahçeler, doğadaki geniş manzaraları sınırlı bir alanda yeniden kurma düşüncesini yansıtıyor. Su, taş, bitkiler ve yapılar, bir konutun sınırları içinde küçük bir doğal dünya oluşturacak biçimde düzenlenmiş.</p>\n<p>Kayıtta öne çıkan örnekler 11. yüzyıldan 19. yüzyıla uzanıyor. Bahçe tasarımında geleneksel Çin manzara resminin etkisi; mimaride, taş düzenlemelerinde ve süslemelerde ise farklı zanaatların birlikteliği görülüyor. Dolayısıyla korunan şey tek bir yapı türünden çok, parçaların bir araya geliş biçimi.</p>\n<p>Merkezin özgünlük değerlendirmesi, yerel bahçecilik bilgisinin kuşaktan kuşağa aktarılmasına da yer veriyor. Geleneksel malzeme ve tekniklerin bakımda kullanılması, tarihî tasarımın devamlılığıyla ilişkilendiriliyor. Şehrin koruma yaklaşımında en az müdahale ilkesi ve çevredeki kentleşmenin etkisinin denetlenmesi de belirtiliyor.</p>\n<h2>Ziyaretçinin görebileceği ikinci katman</h2>\n<p>Bu iki kaynağı birlikte okuyunca bahçe gezisine farklı sorular eklenebilir: Bir ahşap parçayı kim onarıyor, bir ağacın korunmasına kim karar veriyor ve kullanılan beceri bir sonraki kuşağa nasıl geçiyor? Bunlar, manzaranın arkasındaki emeği fark etmek için kullanılabilecek okuma soruları.</p>\n<p>Benzer bir insan ve mekân ilişkisini <a href=\"/haber/kuching-bildirgesi-yasayan-miras\">Kuching Bildirgesi'nin yaşayan miras yaklaşımı</a> yazımızda ele aldık. Suzhou örneği, bu ilişkiyi bahçelerin gündelik bakımı ve onarım kararları üzerinden somutlaştırıyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.unesco.org/en/articles/young-heritage-professionals-suzhou-explore-how-sustain-living-landscapes-and-traditional-knowledge\">UNESCO'nun sempozyum değerlendirmesi</a> ve <a href=\"https://whc.unesco.org/en/list/813/\">Suzhou Dünya Mirası kaydı</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; etkinlik veya belirli bir bahçenin gerçek fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "pace-uydusu-sonbahar-yaprak-renkleri",
    "title": "PACE Uydusu Sonbaharın Renk Değişimini İzliyor",
    "excerpt": "NASA, PACE verileriyle yaprakların renk değişimini haritaladı. Eylül sonu ve ekim başı gözlemleri, sonbaharın bölgeden bölgeye nasıl ilerlediğini gösteriyor.",
    "category": "Yaşam",
    "published_at": "2026-10-27T17:39:36+02:00",
    "cover_image": "/editorial/2026-10-27/pace-sonbahar-renkleri.webp",
    "original_source_url": "https://science.nasa.gov/earth/earth-observatory/hunting-red-leaves-with-satellites/",
    "content": "<p>Sonbaharda bir ormanın yeşilden sarıya ve kırmızıya dönmesini artık yalnız yürüyüş yollarından izlemiyoruz. NASA'nın 26 Ekim 2026'da yayımladığı değerlendirme, PACE uydusunun bitki renklerindeki değişimi geniş alanlarda takip edebildiğini gösteriyor. Paylaşılan haritalar, duyuru gününe değil, 29 Eylül–4 Ekim ve 5–11 Ekim gözlem dönemlerine ait.</p>\n<h2>Bir manzaradan daha fazlası</h2>\n<p>Uydudaki Ocean Color Instrument, ışığı 286 farklı tayf bandında gözlüyor. Bu ölçümler, yapraklardaki kırmızı, sarı ve turuncu tonların yeşile göre nasıl değiştiğini incelemeye olanak veriyor. Ardışık haritalar, renklenmenin tek bir fotoğrafını göstermek yerine zaman içindeki hareketini ortaya koyuyor.</p>\n<p>NASA'nın örneğinde, ekimin ilk yarısında Kuzey Amerika'nın bazı kuzey bölgelerinde kırmızılık azalırken daha güneydeki alanlarda yayılıyor. Ancak haritadaki her kırmızı alan sonbahar ormanı anlamına gelmiyor: Yaşlanan veya hasat edilen tarım bitkileri de benzer izler bırakabiliyor. Bulutlar ise gözlemlerde boşluk oluşturabiliyor.</p>\n<h2>Yaprakların içindeki renkler</h2>\n<p>Penn State Üniversitesi'nin açıklaması, bu görüntünün biyolojik tarafını anlamayı kolaylaştırıyor. Yeşil rengi veren klorofil, fotosentez sırasında güneş enerjisinin kullanılmasında görev alıyor. Günler kısalıp hava serinlediğinde klorofilin parçalanması üretimini aşıyor; böylece yaprakta bulunan sarı ve turuncu karotenoidler daha görünür oluyor.</p>\n<p>Kırmızı ve mor tonlarda ise antosiyaninler etkili. Farklı ağaç türlerinde farklı pigment bileşimleri bulunduğu için aynı orman içindeki ağaçlar farklı tonlara bürünebiliyor. Kurum, renklerin yıldan yıla değişmesinde hava koşullarının da önemli olduğunu belirtiyor. Güneşli günler ve serin geceler canlı tonları destekleyebilirken, şiddetli kuraklık renkleri soldurabiliyor.</p>\n<p>Bu nedenle bir ağacın geçen yılki görünümü, bu yıl için kesin bir takvim vermiyor. Sert donlar, su yetersizliği veya yaprakların erken dökülmesi manzarayı değiştirebiliyor. Uydu ölçümünü yerel hava koşulları ve bitki türleriyle birlikte okumak, renk değişimine tek bir neden atfetmekten daha anlamlı.</p>\n<h2>Haritayı doğru soruyla okumak</h2>\n<p>Bu haritalara bakarken önce gözlem tarihini, ardından ölçülen göstergenin ne olduğunu kontrol etmek gerekiyor. Kırmızılık oranı, tek başına ağaç sağlığına konmuş bir teşhis veya gezilecek yerler için güncel renk garantisi değil. Uydu görüntülerinin başka bir kullanımını <a href=\"/haber/yeni-gine-yanginlari-uydu-gozlemi\">Yeni Gine yangınlarının uzaydan izlenmesi</a> yazımızda inceleyebilirsiniz.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/earth/earth-observatory/hunting-red-leaves-with-satellites/\">NASA'nın 26 Ekim değerlendirmesi</a> ve <a href=\"https://extension.psu.edu/the-science-behind-autumn-leaf-color\">Penn State Extension'ın yaprak renklerine ilişkin açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek uydu görüntüsü değildir.</p>"
}),
  editorial({
    "slug": "neo-surveyor-gunes-kalkani-hazir",
    "title": "NEO Surveyor’ın Güneş Kalkanı Hazır",
    "excerpt": "NASA, asteroid arayacak NEO Surveyor’ın güneş kalkanı ve bütünleşik güneş hücrelerindeki hazırlıkları açıkladı. Teleskop henüz fırlatılmadı.",
    "category": "Bilim & Uzay",
    "published_at": "2026-10-27T17:39:36+02:00",
    "cover_image": "/editorial/2026-10-27/neo-surveyor-gunes-kalkani.webp",
    "original_source_url": "https://science.nasa.gov/blogs/neo-surveyor/2026/10/26/sunshade-for-nasas-neo-surveyor-mission-ready-for-its-day-in-sun/",
    "content": "<p>NASA'nın Dünya yakınındaki asteroid ve kuyruklu yıldızları araştırmak için geliştirdiği NEO Surveyor'da büyük bir bileşenin hazırlığı tamamlandı. Kurumun 26 Ekim 2026 tarihli görev günlüğü, güneş kalkanının bütünleşik güneş hücreleriyle birlikte hazır olduğunu bildiriyor. Bu duyuru bir fırlatma veya yeni asteroid keşfi değil, uzay aracının yapım sürecindeki bir aşama.</p>\n<h2>Işığı keserken enerji üretiyor</h2>\n<p>Yaklaşık altı metre yüksekliğindeki kalkanın taban genişliği 2,4 metre. Üzerindeki 864 bağlantılı güneş hücresi, iki kilovata kadar elektrik sağlayabilecek şekilde tasarlandı. Yapı böylece teleskobu Güneş'in ısı ve parıltısından korurken uzay aracının enerji ihtiyacına da katkı verecek.</p>\n<p>Duyuruda anlatılan çalışmalar yılın farklı aylarına yayılıyor. Güneş hücrelerinin yerleştirilmesi ocakta, ısıl vakum testi martta yapıldı; bileşen mayısta BAE Systems'in Boulder tesisine ulaştırıldı. Sonraki hazırlıklar sensörleri ve işlev testlerini kapsadı. Dolayısıyla 26 Ekim, bütün bu işlemlerin aynı gün yapıldığı tarih olarak okunmamalı.</p>\n<p>Korunan teleskobun açıklığı 50 santimetre. İki kızılötesi bantta yapılacak ölçümler, hedeflerin sıcaklıklarından hareketle büyüklüklerinin değerlendirilmesine yardımcı olacak. Kalkanın rolü, bu hassas gözlem için uygun çalışma koşullarını sağlamaya dayanıyor.</p>\n<h2>Neden kızılötesi gözlem?</h2>\n<p>NASA'nın görev açıklamasına göre koyu renkli asteroidler görünür ışığın küçük bir bölümünü yansıttıkları için bulunmaları zor olabiliyor. Güneş tarafından ısıtıldıklarında ise kızılötesi dalga boylarında belirginleşiyorlar. NEO Surveyor'ın yaklaşımı, bu ısıl izi kullanarak arama kapasitesini genişletmek.</p>\n<p>Görev ayrıca Güneş yönünden yaklaşan veya Dünya'nın yörüngesinde önümüzde ve arkamızda bulunan cisimleri aramayı hedefliyor. Güneş parıltısı bu bölgelerin yerden incelenmesini zorlaştırabiliyor. Uzay teleskobu, mevcut gözlem çalışmalarının bıraktığı boşlukları azaltmak üzere hazırlanıyor; bütün cisimlerin otomatik olarak tehlikeli olduğu anlamına gelmiyor.</p>\n<p>Resmî görev sayfasında fırlatma için en erken Eylül 2027 belirtiliyor. Araç henüz çalışmaya başlamadığı için keşif sayısı ya da risk azaltımı konusunda gerçekleşmiş bir sonuçtan söz edilemez. Bilim insanlarının gelecekteki verileri Güneş Sistemi'nin evrimini araştırmak için de kullanması amaçlanıyor.</p>\n<h2>Hazırlık ile görev sonucu arasındaki fark</h2>\n<p>Bir bileşenin tamamlanması, uzay görevinin tümünün hazır olduğu anlamına gelmez. Bu haberdeki somut ilerleme kalkan ve enerji üretim yüzeyleriyle ilgili. Başka bir uydu hazırlığının örneği olan <a href=\"/haber/cristal-buz-uydusu-yer-testleri\">CRISTAL'in yer testleri</a> de mühendislik aşamalarıyla bilimsel ölçümlerin ayrı değerlendirilmesi gerektiğini gösteriyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/blogs/neo-surveyor/2026/10/26/sunshade-for-nasas-neo-surveyor-mission-ready-for-its-day-in-sun/\">NASA'nın 26 Ekim görev günlüğü</a> ve <a href=\"https://science.nasa.gov/mission/neo-surveyor/\">NEO Surveyor görev sayfası</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek test fotoğrafı veya teknik çizim değildir.</p>"
}),
  editorial({
    "slug": "unesco-mangrov-cizgi-roman",
    "title": "UNESCO Mangrovları Çizgi Romanla Anlatıyor",
    "excerpt": "UNESCO’nun yeni İspanyolca çizgi romanı, mangrov ormanlarını yerel topluluklarla birlikte ele alıyor. Yayın, MangRes doğa koruma projesiyle bağlantılı.",
    "category": "Kültür",
    "published_at": "2026-10-27T17:39:36+02:00",
    "cover_image": "/editorial/2026-10-27/mangrov-hikaye-kitabi.webp",
    "original_source_url": "https://www.unesco.org/en/articles/unesco-launches-new-comic-book-mangroves-latin-america-and-caribbean",
    "content": "<p>Kıyıdaki köklerin arasında geçen bir hikâye, doğa korumayı nasıl anlatabilir? UNESCO'nun 27 Ekim 2026'da duyurduğu Las Visiones del Manglar adlı çizgi roman, bu soruya Latin Amerika ve Karayipler'deki mangrov ekosistemlerinden hareketle yanıt arıyor. İspanyolca yayımlanan eser, Valentina adlı karakterin yolculuğunu bilimsel bilgi ve yerel toplulukların deneyimleriyle buluşturuyor.</p>\n<h2>Tohumlardan insanlara uzanan anlatı</h2>\n<p>Üç bölümlü kitabın akışı, mangrovların yalnız ağaçlardan oluşan bir manzara olmadığını gösterecek şekilde kurulmuş. İlk bölüm biyolojik çeşitliliğe, ikincisi insanların geçim kaynakları ve geleneksel bilgilerine odaklanıyor. Son bölüm ise ekosistem onarımını ve koruma sorumluluğunu ele alıyor.</p>\n<p>UNESCO, eserin çevre eğitimcileri ve koruma alanında çalışanlar için de kullanılabilecek bir kaynak olduğunu belirtiyor. Çizgi roman, karmaşık ekolojik ilişkileri bir karakterin deneyimi üzerinden konuşmaya açıyor. Ancak bu bir eğitim aracının tanıtımı; duyuru, kitabın okurlar üzerindeki etkisine ilişkin ölçülmüş sonuçlar sunmuyor.</p>\n<h2>Hikâyenin arkasındaki saha çalışması</h2>\n<p>Yayın, UNESCO'nun İnsan ve Biyosfer Programı kapsamında yürütülen MangRes girişimiyle bağlantılı. Projenin resmî sayfası, Latin Amerika ve Karayipler'deki yedi biyosfer rezervinde toplulukların katılımına dayanan, bilimsel yöntemlerle desteklenen mangrov onarımını anlatıyor.</p>\n<p>Çalışma alanları Kolombiya, Küba, Ekvador, El Salvador, Meksika, Panama ve Peru'ya uzanıyor. UNESCO'ya göre mangrovlar karbon depolama, kıyıları koruma ve biyolojik çeşitliliği destekleme gibi işlevler taşıyor. Bölgedeki parçalanmış yaşam alanları ve doğal kaynakların aşırı kullanımı ise koruma çalışmalarının ele aldığı baskılar arasında.</p>\n<p>Proje, ekolojik onarımın yanında yerel bilgi üretimini, eğitimi ve sürdürülebilir gelir faaliyetlerini desteklemeyi amaçlıyor. 2022'de başlayan girişimin 2025'te yeni bir üç yıllık döneme geçtiği belirtiliyor. Dolayısıyla yeni olan çizgi roman duyurusu; sahadaki programın başlangıcı daha eskiye dayanıyor.</p>\n<h2>Birlikte okumak için üç soru</h2>\n<p>Kitabı bir eğitim ortamında ele alırken şu sorular tartışmayı açabilir: Bir kıyı ormanından kimler yararlanıyor, koruma kararlarında kimin bilgisi kullanılıyor ve bir alanın iyileştiği nasıl anlaşılabilir? Bunlar bizim okuma önerilerimiz; kitabın başarısı hakkında verilmiş bir hüküm değil.</p>\n<p>Doğayla kurulan ilişkinin kültürel tarafını da düşünmek isteyenler, <a href=\"/haber/kuching-bildirgesi-yasayan-miras\">Kuching Bildirgesi'nin yaşayan miras yaklaşımına</a> bakabilir. Her iki başlık, yerleri korurken o yerlerle yaşayan insanları da hesaba katma fikrini tartışmaya açıyor. Çizgi roman formatının katkısı ise bu geniş konuyu bir hikâye üzerinden erişilebilir kılmayı denemesi.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.unesco.org/en/articles/unesco-launches-new-comic-book-mangroves-latin-america-and-caribbean\">UNESCO'nun 27 Ekim duyurusu</a> ve <a href=\"https://www.unesco.org/en/mab/mangres?hub=200805\">MangRes proje açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; yayımlanan kitabın kapağı veya iç sayfası değildir.</p>"
}),
  editorial({
    "slug": "cristal-buz-uydusu-yer-testleri",
    "title": "CRISTAL Buz Uydusu Güneş Panellerini Yer Testinde Açtı",
    "excerpt": "ESA, CRISTAL’in güneş paneli ve fırlatma adaptörü testlerini duyurdu. Kutup buzlarını izleyecek uydu için çevresel testler sıradaki aşama.",
    "category": "Teknoloji",
    "published_at": "2026-10-26T15:04:32+02:00",
    "cover_image": "/editorial/2026-10-26/cristal-yer-testleri.webp",
    "original_source_url": "https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Ice_mission_CRISTAL_opens_its_wings",
    "content": "<p>Kutup buzlarını ve üzerlerindeki karı ölçmek üzere geliştirilen CRISTAL, yörüngeye çıkmadan önce önemli bir yer testini tamamladı. Avrupa Uzay Ajansı'nın 26 Ekim 2026 tarihli açıklamasına göre uydu, güneş panellerini ilk kez açtı. Test, açılma mekanizmalarıyla onları yöneten yazılımın birlikte çalışmasını sınadı.</p>\n<h2>Fırlatmaya hazırlık yerde başlıyor</h2>\n<p>Eylülde Almanya'nın Friedrichshafen kentindeki Airbus tesisinde birleştirilen araç, fırlatma adaptörüyle de denendi. Fırlatma hizmetini sağlayacak AVIO ile yapılan çalışmada uyum ve ayrılma mekanizması kontrol edildi. Böylece yalnız uydunun kendi parçaları değil, taşıyıcıyla kuracağı bağlantı da hazırlık programına girdi.</p>\n<p>ESA'nın açıkladığı sıradaki aşama, Hollanda'da gerçekleştirilecek çevresel testler. Uydu burada fırlatma ve uzay koşullarına karşı sınanacak. Güncel hedef, fırlatmanın 2027 sonu ile 2028 başı arasında yapılması; araç henüz bilimsel ölçüm yapan bir yörünge uydusu değil.</p>\n<p>Copernicus programındaki CRISTAL'in çift frekanslı radar altimetresi ve mikrodalga radyometresi, deniz buzu kalınlığı, kar derinliği ve buz örtülerinin yükseltisi hakkında veri sağlayacak. Amaç, kutuplardaki değişimin uzun dönemli takibini sürdürmek.</p>\n<h2>Ölçüm hazırlığı gökyüzünde de sürüyor</h2>\n<p>Uyduya hazırlanmak yalnız temiz odadaki mühendislikten oluşmuyor. California Üniversitesi San Diego'daki Air-Sea Interaction Lab, Nisan 2026'da NASA Jet İtki Laboratuvarı'nın liderlik ettiği bir ön uçuş kampanyasına katıldığını bildiriyor. Bu çalışma, ekimde duyurulan panel testinden ayrı bir hazırlık faaliyeti.</p>\n<p>Ekip, MASS adlı havadan ölçüm sistemiyle Kanada Arktiği'nde veri topladı. Kansas Üniversitesi ve Colorado Eyalet Üniversitesi'nin cihazları da uçak kampanyasında yer aldı. Inuvik ve Cambridge Bay çevresinden yürütülen uçuşlar, Beaufort Denizi ile Arktik'in çevre denizlerini kapsadı.</p>\n<p>Laboratuvarın açıklamasında, uçak ölçümlerinin uydu geçişleri ve yerinde gözlemlerle eşleştirilmesinin CRISTAL dahil farklı görevlerin verilerini doğrulamaya yardımcı olacağı belirtiliyor. Başka bir deyişle ölçüm cihazı üretmek kadar, ürettiği verinin ne anlattığını karşılaştırmalı biçimde değerlendirmek de hazırlığın parçası.</p>\n<h2>Buz haberlerini nasıl okumalı?</h2>\n<p>Bir uzay aracının panel açma testiyle bir iklim göstergesini aynı sonuç gibi okumamak gerekiyor. İlki mühendislik hazırlığını, ikincisi gözlemlenen çevresel durumu anlatır. Kutup izlemesinin diğer bir boyutu için <a href=\"/haber/arktik-deniz-buzu-2026-minimumu\">Arktik deniz buzunun 2026 minimumuna</a> ilişkin yazımıza bakılabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Ice_mission_CRISTAL_opens_its_wings\">ESA'nın 26 Ekim duyurusu</a> ve <a href=\"https://airsea.ucsd.edu/fieldwork/cristal/\">UC San Diego'nun saha çalışması açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek test fotoğrafı veya teknik çizim değildir.</p>"
}),
  editorial({
    "slug": "swift-gozlemevi-bilim-gorevi-sona-erdi",
    "title": "Swift Gözlemevinin Bilim Görevi Sona Erdi",
    "excerpt": "NASA, Swift’in son gözlemini 20 Ekim’de yaptığını açıkladı. Yaklaşık 22 yıllık görev, kozmik patlamalara ilişkin geniş bir veri arşivi bıraktı.",
    "category": "Bilim & Uzay",
    "published_at": "2026-10-26T15:04:32+02:00",
    "cover_image": "/editorial/2026-10-26/swift-bilim-mirasi.webp",
    "original_source_url": "https://science.nasa.gov/missions/swift/nasas-swift-mission-ends/",
    "content": "<p>NASA'nın Neil Gehrels Swift Gözlemevi, yaklaşık 22 yıl süren bilimsel çalışmalarını tamamladı. Kurumun 23 Ekim 2026 tarihli duyurusuna göre son gözlem 20 Ekim'de yapıldı. Uzay aracının görevi sona ererken, topladığı veriler araştırmacıların inceleyebileceği geniş bir arşiv olarak kalıyor.</p>\n<h2>Gözlemleri bitiren koşullar</h2>\n<p>NASA'nın görev günlüğü, son dönemdeki Güneş etkinliğinin atmosferik sürüklenmeyi artırdığını ve Swift'in yörüngesindeki alçalmayı hızlandırdığını aktarıyor. Araç, irtifa kaybı ilerledikçe teleskoplarını hedefler üzerinde kararlı biçimde tutmakta zorlandı. 20 Ekim'de yaklaşık 275 kilometre yüksekliğe indiğinde sürüklenmeyi telafi edemedi ve güvenli moda geçti.</p>\n<p>Daha önce bilim gözlemleri, sürüklenmeyi azaltmak ve yörünge yükseltme girişimi için zaman kazanmak amacıyla durdurulmuştu. NASA'ya göre hızlı hazırlanan bu girişim, ağustosta yükseltme denemesi yapılmadan sona erdi. Sonraki dönemde yeniden başlayan gözlemler, yıldız kalıntılarından kuyruklu yıldızlara uzanan yüzlerce hedefi kapsadı.</p>\n<p>Görev günlüğü, gözlem faaliyetlerinin sürüklenmeyi artırmasıyla alçalmanın yeniden hızlandığını da belirtiyor. Penn State'teki operasyon ekibinin gönderdiği komutlar, bilimsel operasyonların kapanışını tamamladı. Bu gelişme, eylüldeki <a href=\"/haber/swift-gozlemevi-gama-isini-takibine-dondu\">Swift'in gözlemlere dönüşü haberinden</a> sonraki yeni aşamayı oluşturuyor.</p>\n<h2>Geçici olaylara hızlı bakış</h2>\n<p>20 Kasım 2004'te fırlatılan Swift'in başlangıçtaki ana görev süresi iki yıldı. Gözlemevi, gama ışını patlamalarının yerini belirledikten sonra teleskoplarını genellikle yaklaşık bir dakika içinde olayın ardından kalan ışımaya çevirebiliyordu. Bu hızlı tepki, başka gözlemevlerinin de aynı hedefi takip etmesine yardımcı oldu.</p>\n<p>NASA'nın bilimsel değerlendirmesi, görev boyunca 2 binden fazla gama ışını patlaması ile 1.400'den fazla süpernovanın gözlendiğini bildiriyor. Swift verileri yaklaşık 7 bin bilimsel makalede kullanıldı. Bunlar tek bir keşfin sayıları değil, farklı araştırmaların birikimini gösteren görev toplamları.</p>\n<h2>Arşivin devam eden değeri</h2>\n<p>Görev, 1,5 milyondan fazla morötesi ve görünür ışık görüntüsünün yanı sıra parlaklık ölçümleri ve tayf verileri bıraktı. NASA, kamuya açık arşivin yaklaşık 12 terabayta ulaştığını belirtiyor. Yeni gözlem üretimi durmuş olsa da kayıtlar, gelecekte sorulacak araştırma soruları için kullanılabilir durumda.</p>\n<p>Bu ayrım, bir uzay görevinin sonunu değerlendirirken önemli: Aracın çalışması ile verisinin bilimsel ömrü aynı takvimde bitmek zorunda değil. Swift'in kapanışı, daha önce toplanan gözlemlerin bundan sonra nasıl değerlendirileceği sorusunu da öne çıkarıyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/missions/swift/nasas-swift-mission-ends/\">NASA'nın bilimsel değerlendirmesi</a> ve <a href=\"https://science.nasa.gov/blogs/swift/2026/10/23/nasas-swift-mission-ends-ahead-of-re-entry/\">23 Ekim görev günlüğü</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek uzay fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "kuching-bildirgesi-yasayan-miras",
    "title": "Kuching Bildirgesi Yaşayan Miras İçin Ortaklık Çağrısı Yapıyor",
    "excerpt": "ICOMOS’un 23 Ekim’de yayımladığı Kuching Bildirgesi, yaşayan mirasın korunmasında yerel toplulukların katılımını ve ölçülebilir ortaklıkları öne çıkarıyor.",
    "category": "Kültür",
    "published_at": "2026-10-26T15:04:32+02:00",
    "cover_image": "/editorial/2026-10-26/kuching-yasayan-miras.webp",
    "original_source_url": "https://www.icomos.org/news/kuching-declaration-a-shared-commitment-to-safeguarding-living-heritage-respect-enhance-accept-partnership/",
    "content": "<p>Bir yapıyı korurken onu kullanan insanların bilgisi, hafızası ve gündelik yaşamı nasıl hesaba katılır? Uluslararası Anıtlar ve Sitler Konseyi ICOMOS'un 23 Ekim 2026'da yayımladığı Kuching Bildirgesi, yaşayan mirası koruma tartışmasının merkezine bu ilişkiyi yerleştiriyor. Metin, Malezya'nın Kuching kentindeki genel kurulun ardından ortak çalışma çağrısı yapıyor.</p>\n<h2>Miras, yerle insan arasındaki ilişki</h2>\n<p>Bildirge, yaşayan mirası yalnız fiziksel yapılardan ibaret görmüyor. Bilgi, uygulamalar, doğal çevre, kimlik ve kuşaklar arasında aktarılan hafıza da aynı bütünün parçaları. Afetler ve çatışmalar karşısında hazırlık, müdahale ve iyileştirme süreçlerinin bu bağlantıları dikkate alması isteniyor.</p>\n<p>Öneriler arasında araştırmaların yerel koşullara uygun kamu politikalarına ve uygulama araçlarına dönüştürülmesi bulunuyor. Yerli halkların, yerel toplulukların, gençlerin ve mirası yaşatan kişilerin karar süreçlerine resmen katılması da vurgulanıyor. Böylece koruma, yalnız uzman raporlarının konusu olarak ele alınmıyor.</p>\n<p>Metin ayrıca geleneksel bilgiyle bilimsel yaklaşımlar arasında alışveriş, eğitim ve iletişim kapasitesinin güçlendirilmesi, finansman ve şeffaf ortaklıklar üzerinde duruyor. İlerlemenin ölçülebilir göstergelerle izlenmesini öneriyor. Bunlar bir eylem çağrısının öncelikleri; açıklama, her yerde uygulanmış projeler veya yürürlüğe girmiş yeni bir yasa anlamına gelmiyor.</p>\n<h2>Kuching buluşmasının çerçevesi</h2>\n<p>ICOMOS'un etkinlik sayfasına göre 2026 buluşması, kurumun genel kurulunu ilk kez Güneydoğu Asya'ya taşıdı. Sarawak'ta düzenlenen program, mesleki toplantıların yanında müzeler, el sanatları, tarihî yerler ve yerel topluluklarla bağlantılı deneyimleri de içeriyordu. Bu yaklaşım, yaşayan miras tartışmasını toplantı salonunun dışındaki çevreyle buluşturmayı amaçlıyordu.</p>\n<p>19–22 Ekim tarihleri için duyurulan miras sergisi de yaşayan miras ile yağmur ormanlarının korunmasını bir arada ele aldı. Genel kurulun bu program çerçevesi, bildirgedeki doğa, kültür ve toplum ilişkisini anlamaya yardımcı oluyor. Etkinliğin tasarımı ile bildirgenin gelecekteki uygulama sonuçları ise ayrı değerlendirilmesi gereken konular.</p>\n<h2>Yerel ölçekte hangi sorular sorulabilir?</h2>\n<p>Bildirgeden hareketle bir koruma çalışmasına bakarken üç soru yararlı olabilir: Kararı kimler veriyor, yerel bilgi nasıl kayda geçiyor ve ilerleme hangi ölçütle izleniyor? Bunlar belirli bir projenin başarılı olduğunu varsaymadan katılımın somut karşılığını aramaya yardımcı olur.</p>\n<p>Yaşayan mirasın müzikteki bir örneği için <a href=\"/haber/zanzibar-taarab-muzigi-yasayan-miras\">Zanzibar'ın taarab geleneğine</a> ilişkin yazımıza bakılabilir. Bir geleneğin hikâyesi ile onu sürdüren insanların deneyimini birlikte okumak, koruma tartışmasına daha yakından bakmayı sağlar.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.icomos.org/news/kuching-declaration-a-shared-commitment-to-safeguarding-living-heritage-respect-enhance-accept-partnership/\">ICOMOS Kuching Bildirgesi</a> ve <a href=\"https://www.icomos.org/event/icomos-general-assembly-2026/\">2026 genel kurul programı</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek toplantının veya katılımcılarının fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "x59-mike-lippert-ilk-test-ucusu",
    "title": "X-59, Yeni Test Pilotuyla Süpersonik Uçuşunu Tamamladı",
    "excerpt": "Mike Lippert, X-59 ile ilk uçuşunda Mach 1,4’e ulaştı. NASA’nın Quesst programı, daha sessiz süpersonik uçuş için veri toplamayı hedefliyor.",
    "category": "Teknoloji",
    "published_at": "2026-10-25T10:27:04+02:00",
    "cover_image": "/editorial/2026-10-25/x59-test-ucusu.webp",
    "original_source_url": "https://www.nasa.gov/blogs/quesst/2026/10/22/nasas-mike-lippert-takes-controls-of-x-59-for-first-time/",
    "content": "<p>NASA'nın deneysel X-59 uçağı, test programına yeni bir pilotun ilk uçuşunu ekledi. Kurumun 22 Ekim 2026 tarihli açıklamasına göre Mike Lippert, 21 Ekim'de Kaliforniya'daki Armstrong Uçuş Araştırma Merkezi'nden havalandı ve yaklaşık bir saat sonra iniş yaptı. Uçuşta ulaşılan en yüksek hız Mach 1,4, en yüksek irtifa ise 55 bin feet olarak bildirildi.</p>\n<h2>Simülatörden gerçek uçuşa</h2>\n<p>Bu, X-59'un ilk uçuşu değildi; Lippert'in bu deneysel uçağın kumandalarını havada ilk kez kullanmasıydı. Pilot, aylar süren simülatör çalışmaları ve yer hazırlığının ardından görevi gerçekleştirdi. Ağustostaki ilk motor çalıştırması da kokpite ve görev kontrol ekibiyle işbirliğine alışmasının parçasıydı.</p>\n<p>Uçuş, planlı bakım ve sistem incelemesini izledi. Lippert farklı manevralarla uçağın kumandalara tepkisini değerlendirirken ekip de sistemlerin çalışmasını izledi. NASA, uçağın eylülde üç günde altı uçuş gerçekleştirdiğini belirtiyor. Böylece son gelişme, tek başına bir hız gösterisinden çok devam eden test dizisinin yeni bir adımını oluşturuyor.</p>\n<h2>Amaç yalnız hız kazanmak değil</h2>\n<p>X-59, NASA'nın Quesst görevinin merkezindeki araştırma uçağı. Program, ses hızının üzerindeki uçuşlarda güçlü sonik patlama yerine daha hafif bir ses oluşturabilecek teknolojiyi göstermeyi hedefliyor. Buradaki “sessiz” ifadesi, yerde hiçbir ses duyulmayacağı şeklinde anlaşılmamalı; NASA daha düşük şiddetli sonik vuruşlardan söz ediyor.</p>\n<p>Görevin planlanan sonraki çalışmalarında, uçak yerleşimlerin üzerinden geçtiğinde insanların bu sese nasıl tepki verdiği araştırılacak. Elde edilen bulguların ulusal ve uluslararası düzenleyicilerle paylaşılması amaçlanıyor. Böylece kara üzerindeki ticari süpersonik uçuşlar için kabul edilebilir gürültü sınırlarının veriye dayanarak değerlendirilmesine katkı sağlanabilecek.</p>\n<h2>Bir testin gösterdiği ve açık bıraktığı</h2>\n<p>Uçuş haberi okunurken üç ayrı soruyu ayırmak yararlı: Uçak hangi koşullarda uçtu, bu uçuşta hangi sistemler değerlendirildi ve programın daha geniş hedefi ne? Mach değeri ilk sorunun parçası; toplumun sese tepkisi ise ayrıca araştırılacak başka bir konu. Açıklanan uçuş rakamları, o ikinci sorunun yanıtı olarak kullanılamaz.</p>\n<p>Benzer şekilde bir araştırma hedefini, tamamlanmış bir hizmetin duyurusu gibi okumamak gerekiyor. Mühendislik testlerinin belirli koşulları nasıl sınadığını görmek için <a href=\"/haber/nasa-rs25-motoru-500-saniye-test\">NASA'nın 500 saniyelik RS-25 motor deneyi</a> de okunabilir. İki çalışma farklı araçlara ait olsa da ölçülen sonuçla gelecekteki kullanım hedefini ayırmayı gerektiriyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.nasa.gov/blogs/quesst/2026/10/22/nasas-mike-lippert-takes-controls-of-x-59-for-first-time/\">NASA'nın 22 Ekim uçuş duyurusu</a> ve <a href=\"https://www.nasa.gov/mission/quesst/\">Quesst görev açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek uçuş fotoğrafı veya teknik çizim değildir.</p>"
}),
  editorial({
    "slug": "yeni-gine-yanginlari-uydu-gozlemi",
    "title": "Yeni Gine Yangınlarının Dumanı Uydu Gözlemlerine Yansıdı",
    "excerpt": "NASA’nın 22 Ekim değerlendirmesi, Yeni Gine’de kuraklıkla ağırlaşan yangınları inceliyor. Uydu görüntüsü, emisyon tahmini ve yerdeki etkiler farklı veriler sunuyor.",
    "category": "Yaşam",
    "published_at": "2026-10-25T10:27:04+02:00",
    "cover_image": "/editorial/2026-10-25/yeni-gine-yanginlari.webp",
    "original_source_url": "https://science.nasa.gov/earth/earth-observatory/fires-char-new-guinea/",
    "content": "<p>Yeni Gine'deki yangınların oluşturduğu geniş duman örtüsü, NASA'nın 22 Ekim 2026 tarihli değerlendirmesinde yeniden gündeme geldi. Yazıda kullanılan NOAA-20 uydusunun VIIRS görüntüsü 11 Ekim'de kaydedildi. Dolayısıyla yeni olan değerlendirme; fotoğraftaki koşulların haberin yayımlandığı gün veya şu anda aynen sürdüğü sonucuna yalnız bu görüntüyle varılamaz.</p>\n<h2>Kuraklık yangınların yayılmasını kolaylaştırıyor</h2>\n<p>NASA, eylül ve ekimde güçlü El Niño koşullarıyla bağlantılı kuraklığın adadaki bitki örtüsünü yanmaya elverişli hâle getirdiğini aktarıyor. Tarla ve otlak bakımı, arazi açma veya avcılık amacıyla yakılan ateşler, kuru koşullarda kontrol dışına çıkabiliyor. Böylece hava koşulları ile arazideki insan faaliyetleri aynı tabloda birleşiyor.</p>\n<p>Değerlendirmede Küresel Yangın Emisyonları Veritabanı'nın tahminleri de yer alıyor. Papua Yeni Gine tarafında 19 Ekim'e kadar yaklaşık 32 megaton karbon salımı hesaplanmış. Bu sayı, aynı tarih itibarıyla veri kaydındaki diğer yılların üzerinde. Ancak karbon miktarını doğrudan karbondioksit miktarı olarak yazmak veya yıl tamamlanmadan kesin yıllık sonuç ilan etmek doğru olmaz.</p>\n<h2>Yerdeki etki ayrı kaynaklarla görülüyor</h2>\n<p>RNZ'nin 16 Ekim tarihli ve Scoop'ta da yayımlanan haberi, Papua'daki dumanın uçuşlarda gecikme, iptal ve yönlendirmelere yol açtığını bildiriyor. Haberde, uzayan kurak koşulların yangınları ağırlaştırdığı da belirtiliyor. Bu saha aktarımı, NASA'nın daha sonra yayımladığı geniş bölgesel incelemeyi tamamlıyor; iki kaynak farklı tarihlere ait.</p>\n<h2>Dumanın içindeki küçük parçacıklar</h2>\n<p>NASA'nın aerosol açıklamasına göre havada asılı duran küçük katı parçacıklar ve sıvı damlacıklar, aerosol olarak adlandırılıyor. Duman, kül, mineral tozları ve deniz tuzu bu geniş grubun farklı örnekleri. Bu yüzden puslu bir görüntü, parçacıkların tümünün aynı kaynaktan geldiğini veya aynı bileşime sahip olduğunu söylemiyor.</p>\n<p>Parçacıkların ışıkla etkileşimi de değişiyor: Bazıları ışığı daha fazla saçarken bazıları soğurabiliyor. Bileşim, büyüklük ve renk gibi özellikler bu farkta rol oynuyor. NASA'nın bu genel açıklaması 2010 tarihli bir bilgi kaynağı; Yeni Gine'ye ait yeni bir ölçüm olarak sunulmuyor.</p>\n<p>Bir çevre haberini değerlendirirken görüntünün tarihi, kullanılan ölçüm ve sonucun kapsamı birlikte okunmalı. Yangınların atmosferdeki başka bir görünümü için <a href=\"/haber/montana-yangin-bulutunda-nadir-pileus-gozlemi\">Montana'daki yangın bulutu gözlemini</a> anlatan yazımıza bakılabilir. Görsel benzerliklerden yola çıkıp farklı olaylar için aynı sonuçları çıkarmamak gerekir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/earth/earth-observatory/fires-char-new-guinea/\">NASA'nın Yeni Gine incelemesi</a>, <a href=\"https://www.scoop.co.nz/stories/WO2610/S00120/haze-over-papua-from-forest-fires-causes-mass-disruptions-health-issues.htm\">RNZ'nin Scoop'taki haberi</a> ve <a href=\"https://science.nasa.gov/earth/earth-observatory/aerosols/\">NASA aerosol açıklaması</a> kullanıldı. Kapak temsili yapay zekâ illüstrasyonudur; gerçek olay fotoğrafı veya uydu verisi değildir.</p>"
}),
  editorial({
    "slug": "ufp-medya-okuryazarligi-haftasi",
    "title": "Medya Okuryazarlığı Haftasında Kaynak Kontrolü Atölyeleri",
    "excerpt": "Fernando Pessoa Üniversitesi, 26–30 Ekim için medya okuryazarlığı programı duyurdu. Atölyeler bilgi, reklam, para ve bağlam kontrolünü bir araya getiriyor.",
    "category": "Kültür",
    "published_at": "2026-10-25T10:27:04+02:00",
    "cover_image": "/editorial/2026-10-25/medya-okuryazarligi.webp",
    "original_source_url": "https://www.ufp.pt/en/ufp-associates-itself-with-the-unesco-global-week-of-media-and-information-literacy/",
    "content": "<p>Bir bilginin doğru olması, her bağlamda doğru kullanıldığı anlamına gelir mi? Portekiz'deki Fernando Pessoa Üniversitesi'nin 22 Ekim 2026'da duyurduğu medya okuryazarlığı programı, benzer soruları atölye ve tartışmalara taşıyor. Üniversitenin 26–30 Ekim için planladığı etkinlikler, UNESCO'nun Küresel Medya ve Bilgi Okuryazarlığı Haftası kapsamındaki yerel girişimlerden biri.</p>\n<h2>Üniversiteyle okullar aynı programda</h2>\n<p>Program, farklı fakültelerden öğretim üyelerini, araştırmacıları ve öğrencileri okul topluluklarıyla buluşturmayı amaçlıyor. Kampüste ve katılan okullarda yüz yüze etkinliklerin yanında dijital içerikler, internet seminerleri ve yayınlar da planlanıyor. Böylece medya, dijital ve finansal okuryazarlık ayrı odalara kapatılmadan ortak bir eğitim gündeminde ele alınıyor.</p>\n<p>27 Ekim'in teması bilgi, tüketim, reklam ve para. Programda ortaöğretim öğrencileri için bir atölye ve finansal yanlış bilginin bedelini tartışan bir podcast bulunuyor. 28 Ekim'de ise “doğru, yanlış veya bağlamından koparılmış” ayrımına odaklanan doğrulama laboratuvarları yer alıyor. Bunlar duyurulan etkinlikler; henüz tamamlanmış uygulamaların başarı sonuçları değil.</p>\n<h2>Bir haftanın farklı yerel karşılıkları</h2>\n<p>UNESCO'nun ana etkinlik sayfası, küresel haftayı 24–31 Ekim olarak tanımlıyor. Üniversitenin beş günlük programı bu daha geniş takvimin içinde. İki tarih aralığı farklı etkinlik kapsamlarını anlattığından birbirinin yerine kullanılmamalı.</p>\n<p>2026 teması, herkesin medya ve bilgi okuryazarlığında bir payı olduğu düşüncesini öne çıkarıyor. UNESCO bu yıl bölgesel ve tematik buluşmaların farklı ortaklarca düzenlendiği katılımcı bir yaklaşım benimsiyor. Eğitimciler, gazeteciler, gençler, ebeveynler, araştırmacılar ve dijital içerik üreticileri bu çerçevenin muhatapları arasında. Bilgiyle sağlıklı ilişki kurma sorumluluğu yalnız haber odalarına bırakılmıyor.</p>\n<h2>Okur için küçük bir kontrol alışkanlığı</h2>\n<p>Bu programdan hareketle günlük okuma için basit bir deneme yapılabilir: Karşılaşılan bir haberin tarihini, ilk kaynağını ve aktardığı asıl iddiayı ayrı ayrı not etmek. Ardından başlığın, metinde sunulan kanıtla aynı şeyi söyleyip söylemediğine bakmak. Bu, burada önerilen bir okuma alıştırması; üniversitenin etkinliğine katılımın yerine geçmez veya programın ölçülmüş sonucu değildir.</p>\n<p>Örneğin eski bir duyurunun güncelmiş gibi paylaşılması, metnin içindeki her bilginin yanlış olmasını gerektirmez. Sorun, zamanın ve bağlamın kaybolması olabilir. Konunun daha geniş çerçevesi için <a href=\"/haber/dijital-cagda-bilgiye-erisim-ve-bilgi-butunlugu\">bilgiye erişim ile bilgi bütünlüğü arasındaki ilişkiyi</a> anlatan yazımıza bakılabilir. Kaynağa ulaşmak, değerlendirme sürecinin başlangıcıdır.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.ufp.pt/en/ufp-associates-itself-with-the-unesco-global-week-of-media-and-information-literacy/\">Üniversitenin 22 Ekim program duyurusu</a> ve <a href=\"https://www.unesco.org/en/articles/global-media-and-information-literacy-week-2026\">UNESCO'nun küresel hafta sayfası</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek üniversite etkinliğinin fotoğrafı değildir.</p>"
}),
  editorial({
    "slug": "psyche-elektrikli-itki-yolculugu",
    "title": "Psyche, Elektrikli İtkiyle Asteroit Kuşağına İlerliyor",
    "excerpt": "NASA’nın 22 Ekim güncellemesi, Psyche’nin uzun süreli elektrikli itki aşamasını anlatıyor. Küçük ama sürekli kuvvet, 2029 buluşmasına hazırlık sağlıyor.",
    "category": "Bilim & Uzay",
    "published_at": "2026-10-24T12:56:59+03:00",
    "cover_image": "/editorial/2026-10-24/psyche-elektrikli-itki.webp",
    "original_source_url": "https://science.nasa.gov/blogs/psyche/2026/10/22/pedal-to-the-metal-nasas-psyche-heads-toward-asteroid-belt/",
    "content": "<p>Uzay yolculuğunda hız kazanmak her zaman kısa ve güçlü bir ateşleme anlamına gelmiyor. NASA'nın 22 Ekim 2026 tarihli güncellemesine göre Psyche uzay aracı, aynı adlı metal bakımından zengin asteroide giderken elektrikli itki sistemini neredeyse sürekli çalıştırdığı aşamaya geçti. Yeni çalışma düzeni 28 Eylül'de başladı; açıklamanın yayımlanması ile manevranın başlangıcı farklı tarihler.</p>\n<h2>Uzun yolun küçük kuvveti</h2>\n<p>NASA, sistemin hedefe ulaşana kadar zamanın yaklaşık yüzde 90'ında çalışmasının planlandığını belirtiyor. Haftalık iletişim ve gerekli mühendislik işlemleri için aralar veriliyor. Asteroitle buluşma 2029 yazı için öngörülüyor; araç henüz hedefin çevresinde bilimsel gözlem yapmaya başlamış değil.</p>\n<p>Görevin dört iticisinden aynı anda yalnız biri kullanılıyor. Güneş'ten uzaklaştıkça panellerin üretebildiği elektrik azalacağından, önümüzdeki aylarda itki gücünün de düşürülmesi planlanıyor. Bu, yolculuk tasarımında enerji üretimi ile hareketin birlikte hesaplandığını gösteriyor.</p>\n<h2>Güneş ışığı nasıl harekete dönüşüyor?</h2>\n<p>NASA'nın uzay aracına ilişkin teknik açıklamasında süreç iki ayrı aşamada anlatılıyor. Güneş panelleri ışığı elektrik enerjisine dönüştürüyor. Bu elektrik, ksenon gazından iyonlar oluşturulmasını ve onların iticiden hızlandırılarak çıkarılmasını sağlıyor. Dışarı atılan parçacıklar aracı hareket ettiren itkiyi meydana getiriyor; çalışan sistemde görülen mavi parıltı da ksenon plazmasıyla ilişkili.</p>\n<p>Burada güneş ışığı ile ksenonun görevleri aynı değil: Paneller enerji sağlarken gaz, araçtan dışarı atılan maddeyi oluşturuyor. Bu ayrımı korumak, “Güneş enerjili motor” ifadesini yakıtsız veya sınırsız bir yolculuk gibi yorumlamayı önlüyor. NASA'nın araç sayfası, iki çapraz biçimli güneş paneli dizisinin yalnız motorları değil, bilimsel aletler dâhil bütün araç sistemlerini beslediğini açıklıyor. Ksenon ise araçtaki yedi tankta taşınıyor.</p>\n<h2>Haberde asıl değişen ne?</h2>\n<p>22 Ekim duyurusunun odağı yeni bir motorun icadı değil, mevcut aracın yolculuk boyunca motorlarını kullanma biçimi. Bu nedenle gelişmeyi değerlendirirken “hangi teknoloji?”, “hangi çalışma aşaması?” ve “hangi hedef tarih?” sorularını ayrı sormak yararlı. Bir sistemin nasıl çalıştığını bilmek, görev takvimindeki her adımın tamamlandığı anlamına gelmiyor.</p>\n<p>Uzay mühendisliğinde enerji koşullarının tasarımı nasıl etkilediğine başka bir örnek için <a href=\"/haber/nasa-spears-ay-bataryalari\">NASA'nın Ay sıcaklıklarına yönelik batarya çalışması</a> okunabilir. İki proje farklı ortamları hedeflese de enerji kaynağıyla çalışma koşullarını birlikte düşünmenin önemini gösteriyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://science.nasa.gov/blogs/psyche/2026/10/22/pedal-to-the-metal-nasas-psyche-heads-toward-asteroid-belt/\">NASA'nın 22 Ekim görev güncellemesi</a> ve <a href=\"https://science.nasa.gov/mission/psyche/spacecraft/\">NASA'nın Psyche araç bilgileri</a> kullanıldı. Kapak, yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek karşılaşma görüntüsü veya teknik çizim değildir.</p>"
}),
  editorial({
    "slug": "crozet-deniz-suyu-dna-izleme",
    "title": "Crozet Adaları’nda Deniz Yaşamı DNA İzleriyle İzleniyor",
    "excerpt": "UNESCO, Crozet Adaları’nda yeni eDNA örneklemesini duyurdu. Deniz suyundaki genetik izler, uzak ekosistemlerdeki değişimi izlemeye yardımcı olacak.",
    "category": "Yaşam",
    "published_at": "2026-10-24T12:56:59+03:00",
    "cover_image": "/editorial/2026-10-24/crozet-edna.webp",
    "original_source_url": "https://www.unesco.org/en/articles/tracing-marine-life-water-sample-edna-sampling-begins-crozet-archipelago",
    "content": "<p>Bir şişe deniz suyu, gözle görülmeyen canlı izlerini taşıyabiliyor. UNESCO'nun 23 Ekim 2026 tarihli açıklaması, Crozet Adaları'nda bu izleri araştırmak için yeni örneklerin toplandığını duyurdu. Çalışma, Fransız Güney ve Antarktika Toprakları'ndaki deniz yaşamını çevresel DNA, kısaca eDNA yöntemiyle izleyen ikinci aşamanın parçası.</p>\n<h2>Canlıyı yakalamadan izini bulmak</h2>\n<p>Deniz canlılarının suya bıraktığı hücreler, mukus ve atıklar DNA içeriyor. Analizler, bu genetik izlerden bölgede hangi canlı gruplarının bulunduğunu araştırabiliyor. UNESCO, yöntemin geleneksel araştırmaları tamamladığını ve doğrudan canlılardan örnek alma ihtiyacını azalttığını belirtiyor.</p>\n<p>Bölgedeki 2022 çalışması dört alanda 181 tür ve toplam 418 takson saptamıştı. Takson, canlıların sınıflandırılmasında kullanılan grup adıdır; her iz tür düzeyinde tanımlanamadığı için bu iki sayı aynı şeyi ölçmüyor. Yeni aşama, önceki dört alanı da içeren yedi alanı kapsıyor. Aynı yerlere dönülmesi, zaman içindeki farklılıkların incelenmesini sağlayacak.</p>\n<h2>Şişeden bilgiye uzanan süreç</h2>\n<p>eDNA Expeditions'ın 2026–2028 programı, dünya genelindeki 25 deniz alanını desteklemeyi hedefliyor. Programın açıklamasına göre yerel ekipler üç ayda bir ortak bir protokolle su örnekleri topluyor. Araştırmacılar, koruma görevlileri, öğrenciler ve topluluk üyeleri bu sürece katılabiliyor. Örnekleme sonrasında uzmanlaşmış biyomoleküler analizler yapılıyor.</p>\n<p>Elde edilen bilgi yalnız merkezî bir arşive gönderilmiyor. Katılımcı alanlarla birlikte tasarlanan gösterge panoları ve görselleştirmelerle yerel ekiplere geri sunuluyor. Veriler ayrıca UNESCO'nun Hükümetlerarası Oşinografi Komisyonuna bağlı Okyanus Biyoçeşitlilik Bilgi Sistemi OBIS üzerinden açık olarak paylaşılıyor. Program, istilacı türlerin saptanması ve ekosistem değişimlerinin izlenmesini olası kullanım alanları arasında sayıyor.</p>\n<h2>Yeni örnek, henüz yeni sonuç demek değil</h2>\n<p>Crozet duyurusunda haber olan gelişme örneklemenin başlaması. Bu nedenle 2022'deki sayıları 2026'nın yeni bulguları gibi okumamak gerekiyor. Yeni aşamada hangi değişimlerin ortaya çıktığı, örneklerin analiz edilmesi ve sonuçların değerlendirilmesiyle anlaşılacak. Bir alanın yeniden örneklenmesi tek başına oradaki yaşamın arttığını veya azaldığını göstermiyor.</p>\n<p>Okur için yararlı bir ayrım da yöntem ile sonuç arasında: eDNA araştırmanın aracı, belirli bir türün veya değişimin saptanması ise ayrıca gösterilmesi gereken bulgu. Deniz yaşamını düzenli izlemenin başka bir yaklaşımı için <a href=\"/haber/satseabio-deniz-biyocesitlilik-izleme\">SatSeaBio projesini anlatan yazımıza</a> bakılabilir. Her iki haberde de tek bir görüntüden çok zaman içinde bilgi toplama amacı öne çıkıyor.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.unesco.org/en/articles/tracing-marine-life-water-sample-edna-sampling-begins-crozet-archipelago\">UNESCO'nun 23 Ekim duyurusu</a> ve <a href=\"https://ednaexpeditions.org/\">eDNA Expeditions program açıklaması</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek arazi fotoğrafı veya saptanan türlerin görsel kaydı değildir.</p>"
}),
  editorial({
    "slug": "unesco-2026-yasayan-miras-adaylari",
    "title": "UNESCO, 64 Yaşayan Miras Adayını Değerlendirecek",
    "excerpt": "30 Kasım–5 Aralık toplantısında 82 ülkenin sunduğu adaylıklar incelenecek. Türkiye’nin de katıldığı geleneksel keçe yapımı ortak dosyalar arasında.",
    "category": "Kültür",
    "published_at": "2026-10-24T12:56:59+03:00",
    "cover_image": "/editorial/2026-10-24/yasayan-miras-kece.webp",
    "original_source_url": "https://www.unesco.org/en/articles/unesco-intangible-cultural-heritage-64-practices-be-examined-countries-join-forces-safeguard-living",
    "content": "<p>UNESCO, 21 Ekim 2026 tarihli duyurusunda yaşayan kültürel mirasa ilişkin 64 adaylığın yaklaşan komite toplantısında inceleneceğini açıkladı. Çin'in Xiamen kentinde 30 Kasım–5 Aralık tarihlerinde yapılması planlanan oturum, 82 ülkenin sunduğu dosyaları kapsıyor. Duyuru bir değerlendirme gündemi; adaylıkların şimdiden kabul edildiği anlamına gelmiyor.</p>\n<h2>Ortak gelenekler, ortak başvurular</h2>\n<p>Dosyaların 18'i birden fazla ülkenin ortak adaylığı. UNESCO, genişletme taleplerini de içeren bu sayının geçen yılın iki katı olduğunu belirtiyor. Türkiye'nin de yer aldığı geleneksel keçe yapımı, açıklamada verilen örneklerden biri. Azerbaycan, İran, Kazakistan, Kırgızistan, Moğolistan, Tacikistan ve Özbekistan da bu ortak dosyada bulunuyor.</p>\n<p>Geçici programa göre Temsili Liste için 59 adaylık, Acil Koruma Gerektiren Liste için dört adaylık ve listeler arasında bir geçiş talebi ele alınacak. Bu başlıkların farklı olması, bütün dosyaları tek bir “ödül” sıralaması gibi okumamayı gerektiriyor. İnceleme yapılacak tarih ile kararın açıklanacağı aşama ayrıca takip edilmeli.</p>\n<h2>Korunan şey yalnız bir eşya değil</h2>\n<p>UNESCO'nun kavram açıklaması, somut olmayan kültürel mirası toplulukların kendi miraslarının parçası olarak gördüğü uygulamalar, anlatımlar, bilgiler ve beceriler üzerinden tanımlıyor. Bunlarla ilişkili araçlar, nesneler ve kültürel mekânlar da tanımın içinde. Miras, kuşaklar arasında aktarılırken insanların çevresiyle ve tarihiyle kurduğu ilişkiye göre yeniden biçimlenebiliyor.</p>\n<p>Bu yaklaşımda bir zanaat ürününe bakmak, onu ortaya çıkaran bilgiyi anlamak için başlangıç olabilir. Ürünün nasıl yapıldığı, becerinin kimden öğrenildiği ve topluluk için ne ifade ettiği de önem taşır. Dolayısıyla bir nesnenin sergilenmesiyle o nesneyi üretme bilgisinin yaşamaya devam etmesi ayrı sorulardır.</p>\n<h2>Aktarım neden merkezde?</h2>\n<p>2003 Sözleşmesi'nin koruma tanımı; belirleme, belgeleme, araştırma ve tanıtmanın yanında örgün ve yaygın eğitim yoluyla aktarımı da içeriyor. Geleneksel el sanatları, gösteri sanatları, sözlü anlatımlar ve toplumsal uygulamalar metinde sayılan alanlar arasında. Çerçeve, mirasın yalnız kayda geçirilmesini değil, sürdürülebilirliğini destekleyecek önlemleri de kapsıyor.</p>\n<p>Bu nedenle yaklaşan toplantıyı izlerken yalnız listeye hangi adların ekleneceğine bakmak eksik kalabilir. Bir dosyanın hangi bilgi ve beceriyi anlattığı, onu kimlerin yaşattığı ve aktarımın nasıl destekleneceği de sorulabilir. Toplulukların katılımına dayanan güncel bir örnek için <a href=\"/haber/zanzibar-taarab-muzigi-yasayan-miras\">Zanzibar'daki Taarab müziğinin kayıt altına alınmasını</a> anlatan yazımıza bakılabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.unesco.org/en/articles/unesco-intangible-cultural-heritage-64-practices-be-examined-countries-join-forces-safeguard-living\">21 Ekim UNESCO duyurusu</a>, <a href=\"https://whc.unesco.org/en/faq/40\">kültürel miras tanımı</a> ve <a href=\"https://www.unesco.org/en/legal-affairs/convention-safeguarding-intangible-cultural-heritage?hub=66535\">2003 Sözleşmesi</a> kullanıldı. Kapak temsili yapay zekâ illüstrasyonudur; gerçek başvuru dosyasını, topluluğu veya toplantıyı göstermez.</p>"
}),
  editorial({
    "slug": "nasa-rs25-motoru-500-saniye-test",
    "title": "NASA RS-25 Motorunu 500 Saniye Boyunca Test Etti",
    "excerpt": "21 Ekimdeki yer testi, gelecek Artemis görevlerinin motor parçaları ve yeni ısı koruması için veri topladı. Denenen geliştirme motoru uçuşta kullanılmayacak.",
    "category": "Bilim & Uzay",
    "published_at": "2026-10-23T09:55:04+03:00",
    "cover_image": "/editorial/2026-10-23/rs25-motor-testi.webp",
    "original_source_url": "https://www.nasa.gov/image-article/rs-25-engine-test-in-support-of-future-artemis-missions/",
    "content": "<p>NASA, gelecekteki Artemis görevlerine hazırlık kapsamında RS-25 geliştirme motorunu 21 Ekim 2026 tarihinde ateşledi. Mississippi'deki Stennis Uzay Merkezi'nin Fred Haise test standında yapılan deneme 500 saniye sürdü. Bu süre, yaklaşık sekiz dakika yirmi saniyeye karşılık geliyor ve SLS roketinin kalkışında motorların çalıştığı zaman aralığını temsil ediyor.</p>\n<h2>Uçacak motor değil, uçuş için veri</h2>\n<p>10001 numaralı motor bu testte yüzde 111 güç seviyesine kadar çıkarıldı. NASA'nın aynı gün yayımladığı açıklamaya göre çalışma, uçuşta kullanılacak parçaların kabul testlerini ve motor nozülünü çevresindeki sıcak ortamdan koruyan yeni sistemin doğrulanmasını hedefledi. Denenen geliştirme motorunun kendisi uzaya gönderilmeyecek.</p>\n<p>Bu ayrım, bir ateşleme görüntüsünün neyi gösterdiğini anlamak açısından önemli. Yer testinin tamamlanması, belirli bir Artemis uçuşunun gerçekleştiği veya bütün hazırlıkların bittiği anlamına gelmiyor. Açıklama, mühendislerin motor performansı ve güvenilirliği üzerinde çalışırken kullanacağı verinin toplanmasına odaklanıyor; yeni bir fırlatma tarihi ilan etmiyor.</p>\n<h2>Yüzde 111 ne anlama geliyor?</h2>\n<p>NASA'nın RS-25 teknik başvuru sayfası, güç yüzdelerinin motorun başlangıçtaki nominal itki değerine göre ifade edildiğini açıklıyor. Uzay mekiği döneminde de motorlar bu eski referansın üzerinde çalıştırılıyordu. Dolayısıyla yüzde 111, enerjinin yüzde 111 verimle dönüştürüldüğü anlamına gelmez; yıllar içinde geliştirilen motorun tarihsel referansa göre çalışma seviyesidir.</p>\n<p>RS-25 ailesi sıvı hidrojen ve sıvı oksijen kullanıyor. SLS'nin ana kademesinde dört motor birlikte görev yapıyor. Mekikten aktarılan tasarımın yeni roket ortamına uyarlanması sırasında kontrol birimleri ve yalıtım da değiştirildi. NASA'nın teknik anlatımında, motorların katı yakıtlı güçlendiricilere daha yakın bulunmasının daha sıcak bir çevre yarattığı belirtiliyor.</p>\n<h2>Testi okurken hangi ayrıntıya bakmalı?</h2>\n<p>Okur açısından ana soru yalnız alevin büyüklüğü değil, hangi parçanın hangi koşullarda sınandığıdır. Bu haberde süre, güç seviyesi ve ısı koruması birlikte anlam taşıyor. Yerdeki geliştirme çalışmalarıyla görevde kullanılacak donanımın durumunu ayrı değerlendirmek, uzay haberlerindeki ilerleme iddialarını daha doğru okumayı sağlar. Benzer bir mühendislik konusu için <a href=\"/haber/nasa-spears-ay-bataryalari\">NASA'nın Ay sıcaklıklarına yönelik batarya çalışmasına</a> bakılabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.nasa.gov/image-article/rs-25-engine-test-in-support-of-future-artemis-missions/\">NASA'nın 21 Ekim test açıklaması</a> ve <a href=\"https://www.nasa.gov/reference/space-launch-system-rs-25-core-stage-engine/\">RS-25 teknik başvuru sayfası</a> kullanıldı. Kapak yapay zekâyla üretilmiş temsili illüstrasyondur; gerçek test fotoğrafı veya teknik çizim değildir.</p>"
}),
  editorial({
    "slug": "galileo-yeni-sinyal-ureteci-test",
    "title": "Galileo’nun Yeni Sinyal Üreteci Testleri Geçti",
    "excerpt": "İkinci nesil Galileo için geliştirilen ilk sinyal üretim modülü yer testlerini geçti. Yeniden programlanabilir tasarımın entegrasyon ve sistem testleri sürecek.",
    "category": "Teknoloji",
    "published_at": "2026-10-23T09:55:04+03:00",
    "cover_image": "/editorial/2026-10-23/galileo-sinyal-ureteci.webp",
    "original_source_url": "https://www.esa.int/Applications/Satellite_navigation/Galileo/New_brain_for_Galileo",
    "content": "<p>Avrupa Uzay Ajansı, ikinci nesil Galileo uyduları için geliştirilen ilk sinyal üretim modülünün Toulouse'daki testlerini geçtiğini 20 Ekim 2026 tarihinde duyurdu. Modül, sonraki hazırlıklar için Almanya'nın Friedrichshafen kentindeki tesise döndü. Gelişme, tamamlanmış bir uydunun fırlatılması değil, navigasyon sisteminin önemli bir bileşeninde kaydedilen ilerleme.</p>\n<h2>Uyduya yeni bir sinyal yeteneği</h2>\n<p>ESA'nın açıklamasına göre modül farklı navigasyon sinyallerini gerçek zamanlı üretebilecek ve uydu yörüngedeyken yeniden programlanabilecek. Böylece gelecekteki ihtiyaçlara yanıt vermek için her değişiklikte yeni bir uydu göndermek gerekmeyebilir. Kurum, daha dayanıklı sinyaller, daha hızlı sinyal yakalama ve daha yüksek konum doğruluğunu tasarımın hedefleri arasında sayıyor.</p>\n<p>Bir sonraki aşamada modül, radyo frekansı çıkış birimiyle birleştirilecek. Oluşan faydalı yükün testleri 2027 için planlanıyor; ardından uydu platformuna entegrasyon gelecek. Duyuruda bu özelliklerin telefon kullanıcılarına ulaşmış olduğu söylenmiyor. Beklenen kazanımların tamamını göstermek için bileşen testlerinden sonra sistemin birlikte çalışmasının da değerlendirilmesi gerekiyor.</p>\n<h2>Konum bulmanın temeli hassas zaman</h2>\n<p>AB Uzay Destek Ofisi'nin zaman ölçümüne ilişkin açıklaması, bu teknolojinin gündelik bir haritayla bağlantısını anlatıyor. Uydu, sinyalin gönderildiği zamanı yayınlıyor. Yerdeki alıcı, sinyalin geliş süresinden uyduya uzaklığını hesaplıyor; birden fazla uydudan gelen ölçümleri birleştirerek kendi konumunu ve saatindeki farkı belirliyor.</p>\n<p>Bu nedenle bir navigasyon sisteminde yalnız antenin güçlü olması yeterli değil. Zaman referansının da son derece kararlı olması gerekiyor. Aynı AB kaynağı, ikinci nesil uyduların altı geliştirilmiş atomik saat taşıyacağını, uydular arası bağlantıların ek zaman eşitleme ve mesafe ölçümleri sağlayacağını belirtiyor. Tamamen dijital faydalı yükler de yörüngede yeniden yapılandırma olanağını destekliyor.</p>\n<h2>Bir telefon güncellemesinden daha uzun süreç</h2>\n<p>Yörüngede güncelleme fikri tanıdık görünse de burada değişen şey telefon uygulaması değil, uzay altyapısının ürettiği sinyaller. Okur için izlenecek aşamalar bu yüzden açık: modül testi, birleştirilmiş yük testi ve uydu entegrasyonu. Bir aşamadaki başarıyı bütün hizmetin kullanıma açılmasıyla karıştırmamak gerekir. Uzay araçlarının bakım ve inceleme boyutu için <a href=\"/haber/nasa-sspicy-otonom-uydu-inceleme\">otonom uydu inceleme çalışmasını</a> da okuyabilirsiniz.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p>Güncel gelişme <a href=\"https://www.esa.int/Applications/Satellite_navigation/Galileo/New_brain_for_Galileo\">ESA'nın 20 Ekim duyurusuna</a>, teknik arka plan <a href=\"https://eu-space.europa.eu/news/observer-precise-timekeeping-galileo\">AB'nin Galileo zaman ölçümü açıklamasına</a> dayanıyor. Kapak temsili yapay zekâ illüstrasyonudur; gerçek uydu fotoğrafı, donanım şeması veya yörünge ölçeklemesi değildir.</p>"
}),
  editorial({
    "slug": "egitimde-seffaflik-acik-okul-verisi",
    "title": "Eğitimde Şeffaflık: Veriyi Açmak Kadar Anlaşılır Kılmak da Önemli",
    "excerpt": "IIEP-UNESCO, Strasbourg’daki eğitim forumunun ardından açık verinin güvene dönüşmesi için anlaşılabilirlik, katılım ve mahremiyetin birlikte ele alınmasını vurguladı.",
    "category": "Yaşam",
    "published_at": "2026-10-23T09:55:04+03:00",
    "cover_image": "/editorial/2026-10-23/egitimde-seffaflik.webp",
    "original_source_url": "https://www.iiep.unesco.org/en/articles/how-international-collaboration-builds-trust-education",
    "content": "<p>Bir okulun veya üniversitenin verilerini internete koyması, insanların kararları anlayabildiği anlamına gelir mi? IIEP-UNESCO'nun 22 Ekim 2026 tarihinde yayımladığı değerlendirme bu soruyu gündeme taşıyor. Yazı, Strasbourg'da 14–16 Ekim tarihlerinde yapılan ETINED toplantıları ve yükseköğretim yönetiminde şeffaflık forumundaki tartışmaları aktarıyor; etkinlik ile haberin yayın tarihi farklı.</p>\n<h2>Bilgiye erişmek, karara katılmak</h2>\n<p>Avrupa Konseyi'nin eğitimde etik, şeffaflık ve dürüstlük platformu ETINED'in onuncu yılındaki buluşmalarda, kurumların kaynaklarını nasıl kullandığı ve kararlarını nasıl aldığı üzerinde duruldu. IIEP değerlendirmesinde öğrenciler, veliler ve öğretmenlerin bilgiye ulaşmasının yanında onu yorumlayabilmesinin de gerekli olduğu vurgulanıyor. Veri okuryazarlığı, bu nedenle teknik bir ek konu olmaktan çıkıp katılımın parçası hâline geliyor.</p>\n<p>Aynı tartışma mahremiyet sınırını da içeriyor. Kurumların hesap verebilir olması, öğrencilerle çalışanlara ait hassas bilgilerin sınırsız paylaşılmasını gerektirmiyor. Dijital araçlar ve yapay zekâ, usulsüzlüklerin biçimini değiştirebilirken insan değerlendirmesiyle birlikte denetimi de destekleyebiliyor. Değerlendirme, teknoloji kullanımını tek başına güvenin garantisi olarak sunmuyor.</p>\n<h2>Açık okul verisi nasıl işe yarar?</h2>\n<p>IIEP'nin ayrı araştırma programı, okul bilgi kartlarının ülkeler arasında farklı biçimlerde düzenlendiğini gösteriyor. Veriyi kimin topladığı, hangi göstergelerin seçildiği, sonuçların kimlere ve nasıl ulaştırıldığı değişebiliyor. Bu yüzden iki kurumun aynı başlıklı tablosu, aynı soruyu yanıtlıyor olmayabilir.</p>\n<p>Programın açık veri rehberi; içerik ve biçim seçimini, toplumun veriyi kullanmasını, hesap verebilirlikle bağlantıyı ve olası riskleri birlikte ele alıyor. Çalışma, elli ülkeden örneklerle okul düzeyindeki aktörlerle yapılan yüzlerce görüşmeden yararlanıyor. Politika ilkeleri de mevcut bilgi sistemlerine dayanmayı, olumlu değişimi destekleyebilecek veriye öncelik vermeyi ve etik riskleri baştan düşünmeyi öne çıkarıyor.</p>\n<h2>Okur için üç basit soru</h2>\n<p>Bu çerçeveden hareketle bir eğitim tablosunu okurken üç soru yararlı olabilir: Gösterge tam olarak neyi ölçüyor, hangi dönemi kapsıyor ve kimlerin deneyimini dışarıda bırakıyor? Bunlar bir kuruma ilişkin suçlama değil, veriyi bağlamıyla okuma önerileridir. Örneğin tek bir sayı değişimin nedenini açıklamaz; tanım, tarih ve açıklama birlikte görülmelidir.</p>\n<p>Bilginin erişilebilir olmasıyla güvenilir biçimde yorumlanması arasındaki ilişki yalnız eğitimle sınırlı değil. Konunun daha geniş çerçevesi için <a href=\"/haber/dijital-cagda-bilgiye-erisim-ve-bilgi-butunlugu\">dijital çağda bilgiye erişim yazısına</a> bakılabilir.</p>\n<h2>Kaynaklar ve görsel notu</h2>\n<p><a href=\"https://www.iiep.unesco.org/en/articles/how-international-collaboration-builds-trust-education\">22 Ekim tarihli IIEP-UNESCO değerlendirmesi</a> ve <a href=\"https://www.iiep.unesco.org/en/projects/open-school-data\">açık okul verisi araştırma sayfası</a> kullanıldı. Kapak temsili yapay zekâ illüstrasyonudur; gerçek forumu, kurumu veya katılımcıları göstermez.</p>"
}),
  editorial({
    slug: "euclid-ilk-yeni-kuyruklu-yildiz-kesfi",
    title: "Euclid Teleskobu İlk Kez Yeni Bir Kuyruklu Yıldız Keşfetti",
    excerpt: "Uzak galaksileri haritalamak için tasarlanan Euclid, C/2026 S1 adlı daha önce bilinmeyen bir kuyruklu yıldızı 1,3 milyar kilometre uzakta yakaladı.",
    category: "Bilim & Uzay",
    published_at: "2026-10-20T09:07:00+03:00",
    cover_image: "/editorial/2026-10-20/euclid-yeni-kuyruklu-yildiz.webp",
    original_source_url: "https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_discovers_new_comet",
    content: `
<p>Avrupa Uzay Ajansı, Euclid uzay teleskobunun daha önce bilinmeyen bir kuyruklu yıldız keşfettiğini 19 Ekim'de açıkladı. C/2026 S1 (Euclid) adı verilen gök cismi, 16-24 Eylül arasında çekilen görüntülerde belirdi. Euclid'in ana görevi karanlık evreni araştırmak için uzak galaksileri haritalamak; bu nedenle hareketli ve görece yakın bir Güneş Sistemi cismini bulması, görev için beklenmedik bir yan kazanım.</p>

<h2>Bir “iz” nasıl keşfe dönüştü?</h2>

<p>Helsinki Üniversitesinden Mikko Pöntinen'in geliştirdiği hareketli cisim yazılımı, Euclid görüntülerinde yıldızların arasında uzanan bir iz işaretledi. Araştırmacılar cismin olası konumlarını hesaplayarak onu beş ayrı görüntü dizisinde buldu. Çevresindeki bulanık koma, cismin gaz ve toz salan etkin bir kuyruklu yıldız olabileceğini gösterdi.</p>

<p>Bilinen küçük cisim kataloglarında eşleşme bulunmayınca gözlemler Uluslararası Astronomi Birliği'nin Küçük Gezegen Merkezine bildirildi. Yerdeki teleskoplarla yapılan takip gözlemleri de sürece katıldı ve merkez keşfi 8 Ekim'de doğruladı. Böylece cisim C/2026 S1 (Euclid) olarak kayda geçti.</p>

<h2>Neden bulunması zordu?</h2>

<p>Kuyruklu yıldız şu anda Dünya'dan yaklaşık 1,3 milyar kilometre uzakta; bu, Güneş ile Jüpiter ve Satürn yörüngeleri arasındaki mesafe ölçeğine denk geliyor. Yörüngesi gezegenlerin ortak düzleminin oldukça dışında ve Güneş Sistemi çevresindeki turunun binlerce yıl sürmesi bekleniyor.</p>

<p>Euclid, hassas galaksi ölçümlerini bozabilecek toz parıltısından kaçınmak için göğün asteroid ve kuyruklu yıldız açısından zengin ana düzleminden uzak bölgelerini tarıyor. Üstelik “adım at ve bak” stratejisiyle bir alanı genellikle yalnız bir kez ziyaret ediyor. Bu koşullarda aynı cismin birden fazla görüntüde yakalanması, yörünge ile tarama programının nadir bir kesişimi oldu.</p>

<p>ESA, bu kuyruklu yıldızın Comet Interceptor görevi için uygun hedef olmadığını belirtiyor. Yine de keşfin hızlı biçimde doğrulanması, Euclid'in gelecekte bulabileceği hareketli cisimlerin başka görev ve gözlemevlerine aktarılması için gerçek bir prova sağladı. Başka bir güncel uzay gözlemi için <a href="/haber/hubble-ngc-1827-galaksi-kenari">Hubble'ın NGC 1827 görüntüsüne</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA'nın 19 Ekim 2026 tarihli <a href="https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_discovers_new_comet" target="_blank" rel="noopener noreferrer">Euclid keşif duyurusundan</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek Euclid görüntüsü, kuyruklu yıldız fotoğrafı veya bilimsel veri ürünü değildir.</p>
    `,
  }),
  editorial({
    slug: "zanzibar-taarab-muzigi-yasayan-miras",
    title: "Zanzibar'ın Taarab Müziği Topluluklarla Birlikte Kayıt Altına Alınıyor",
    excerpt: "UNESCO destekli çalışma, Taarab geleneğini yalnız ezgileriyle değil, onu kuşaktan kuşağa taşıyan icracıların bilgisi ve deneyimiyle belgelemeyi amaçlıyor.",
    category: "Kültür",
    published_at: "2026-10-20T09:06:00+03:00",
    cover_image: "/editorial/2026-10-20/zanzibar-taarab-muzigi.webp",
    original_source_url: "https://www.unesco.org/en/articles/unesco-and-tui-care-foundation-support-safeguarding-taarab-music-tanzania",
    content: `
<p>Zanzibar'ın kültürel kimliğinde önemli bir yere sahip Taarab müziği, topluluk temelli bir envanter çalışmasıyla belgeleniyor. UNESCO ile TUI Care Foundation'ın desteklediği çalışma 12-19 Ekim arasında kamu kurumlarını, kültür uzmanlarını, icracıları ve geleneği taşıyan topluluk üyelerini bir araya getirdi. Amaç, yaşayan mirası yalnız eser listelerine indirgemeden, onu sürdüren kişilerin bilgi ve deneyimini kayda geçirmek.</p>

<h2>Taarab neden yaşayan miras sayılıyor?</h2>

<p>Taarab; müzik bestelerini, şiirsel sözleri ve kendine özgü icra biçimlerini bir araya getiriyor. Geleneğin yapısında Zanzibar ve Svahili kıyısının yüzyıllar boyunca farklı toplumlarla kurduğu temasların izleri bulunuyor. Müzik, eğlencenin yanında hikâye anlatma, toplumsal yorum yapma ve ortak değerleri yeni kuşaklara aktarma işlevi de görüyor.</p>

<p>Bu nedenle envanter, yalnız enstrümanların veya şarkı adlarının sıralandığı teknik bir dosya olarak tasarlanmıyor. Saha görüşmeleri ve topluluk buluşmalarıyla, icracıların geleneği nasıl öğrendiği, hangi ortamlarda yaşattığı ve geleceğe aktarım için neye ihtiyaç duyduğu anlaşılmaya çalışılıyor. UNESCO'nun yaklaşımında miras taşıyıcılarının kendi gelenekleriyle ilgili kararlarda merkezde olması özellikle vurgulanıyor.</p>

<h2>Kültür ile turizm arasındaki hassas denge</h2>

<p>Çalışma, “Sounds & Stories of Stone Town” adlı 24 aylık girişimin bir parçası. Program; kültürel etkinlikler, beceri geliştirme, gençlerin katılımı ve mirasa dayalı turizm deneyimleri üzerinden yerel toplulukların daha fazla pay almasını hedefliyor. Kadınlar ve gençler için yeni fırsatlar yaratılması da hedefler arasında.</p>

<p>Ancak yaşayan bir geleneği turizm ürünü hâline getirmek, bağlamın kaybolması veya toplulukların karar sürecinden dışlanması riskini taşıyabilir. Projenin “sorumlu kültürel deneyim” vurgusu bu yüzden önemli. Başarının ölçüsü yalnız ziyaretçi sayısı değil; icracıların haklarının tanınması, aktarımın sürmesi ve ekonomik yararın yerel topluluklara ulaşması olacak.</p>

<p>Envanterin tamamlanması Taarab'ın korunmasını tek başına garanti etmiyor. Sürekli icra, kuşaklar arası öğrenme ve toplulukların kendi koşullarıyla paylaşım yapabilmesi gerekiyor. Görsel arşivlerin kültürel hafızadaki başka bir rolü için <a href="/haber/fotografik-hafiza-50-yillik-portre-koleksiyonu">50 yıllık portre koleksiyonu yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO'nun 19 Ekim 2026 tarihli <a href="https://www.unesco.org/en/articles/unesco-and-tui-care-foundation-support-safeguarding-taarab-music-tanzania" target="_blank" rel="noopener noreferrer">Taarab envanteri duyurusundan</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal illüstrasyondur; gerçek bir etkinliği, icracıyı veya Stone Town mekânını göstermez.</p>
    `,
  }),
  editorial({
    slug: "meme-kanseri-erken-bakim-egitim-rehberi",
    title: "DSÖ Meme Kanseri Programları İçin Uygulamalı Eğitim Rehberi Yayımladı",
    excerpt: "Yeni eğitim paketi, ülkelerin erken tespit, zamanında tanı ve kapsamlı tedavi hizmetlerini program düzeyinde güçlendirmesine yardımcı olmayı amaçlıyor.",
    category: "Yaşam",
    published_at: "2026-10-20T09:05:00+03:00",
    cover_image: "/editorial/2026-10-20/meme-kanseri-egitim-rehberi.webp",
    original_source_url: "https://www.who.int/news/item/19-10-2026-who-releases-training-manual-to-expand-access-to-early-breast-cancer-care",
    content: `
<p>Dünya Sağlık Örgütü, ülkelerin meme kanseri hizmetlerini kurmasına veya güçlendirmesine yardımcı olacak yeni bir eğitim kılavuzunu 19 Ekim'de yayımladı. Küresel Meme Kanseri Girişimi kapsamındaki paket, genel önerileri ulusal, bölgesel ve sağlık tesisi düzeyinde uygulanabilecek adımlara çevirmeyi amaçlıyor. Hedef kitlesi bireysel hastalar değil; program yöneticileri, sağlık çalışanları ve uygulama ortakları.</p>

<h2>Bakım zincirinin tamamını ele alıyor</h2>

<p>Kılavuz; korunma, erken tespit, tanı, tedavi yönetimi, sağlık ürünleri ve teknolojileri, çok disiplinli ekip çalışması ile hasta yönlendirmesini ayrı teknik modüllerde ele alıyor. Böylece yalnız bir tarama testi veya tek bir tedavi aşamasına odaklanmak yerine, şüpheli bulgunun değerlendirilmesinden uygun tedaviye ve izleme kadar hizmet zincirindeki kopuklukları belirlemeyi hedefliyor.</p>

<p>DSÖ, yeni meme kanseri vakalarının en az yüzde 60'ının erken evrede tanı almasını ülkeler için öncelik olarak gösteriyor. Kuruma göre erken evrede uygulanan tedavi genellikle daha etkili, daha iyi tolere edilen ve daha düşük maliyetli olabiliyor. Bu oran bir kişinin bireysel riskini veya hangi tarama yöntemini ne zaman kullanması gerektiğini açıklamıyor; sağlık sistemlerinin program düzeyindeki performans hedefini ifade ediyor.</p>

<h2>Yerel koşullara uyarlama neden önemli?</h2>

<p>Aynı model her ülkede doğrudan uygulanamıyor. Personel sayısı, laboratuvar kapasitesi, ilaç ve cihaz erişimi, sevk süreleri ve coğrafi koşullar farklılık gösteriyor. Kılavuzun adım adım yapısı, ülkelerin mevcut kapasitesini değerlendirip öncelikleri kendi koşullarına göre sıralamasına yardımcı olmak için hazırlandı.</p>

<p>DSÖ, Etiyopya, Esvatini ve Filipinler'deki ortakların materyalleri ulusal eğitim programlarına uyarlamak üzere çalışmaya başladığını belirtiyor. Bu aşamadaki duyuru, kılavuzun sonuçları iyileştirdiğini kanıtlayan bir değerlendirme sunmuyor. Etki; sağlık çalışanlarının eğitimi, tanı gecikmeleri, tedaviye erişim ve hasta sonuçları gibi ölçütler zaman içinde izlendiğinde görülebilecek.</p>

<p>Kılavuz kişisel tıbbi tavsiye yerine sağlık programlarının planlanmasına yönelik. Belirti, tarama veya tedavi kararları kişinin yaşı, öyküsü ve yerel sağlık rehberleri dikkate alınarak bir sağlık profesyoneliyle değerlendirilmelidir. Kadın sağlığında araştırma ve rehber ihtiyacına başka bir örnek için <a href="/haber/erken-menopoz-arastirma-rehber-acigi">erken menopoz dosyasına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 19 Ekim 2026 tarihli <a href="https://www.who.int/news/item/19-10-2026-who-releases-training-manual-to-expand-access-to-early-breast-cancer-care" target="_blank" rel="noopener noreferrer">eğitim kılavuzu duyurusu</a> ile kurumun <a href="https://www.who.int/initiatives/global-breast-cancer-initiative" target="_blank" rel="noopener noreferrer">Küresel Meme Kanseri Girişimi sayfası</a> karşılaştırılarak derlenmiştir. Kapak temsili editoryal illüstrasyondur; gerçek hasta, hekim, tarama sonucu veya sağlık kuruluşunu göstermez.</p>
    `,
  }),
  editorial({
    slug: "peru-ormanlari-ektomikorizal-mantarlar",
    title: "Peru Ormanlarının Gizli Yaşamı Mantarlarla Araştırılacak",
    excerpt: "Perulu araştırmacı Sheena Sangay, Amazon ve Yungas ekosistemlerinde insan faaliyetlerinin köklerle ortak yaşayan mantar topluluklarını nasıl etkilediğini inceleyecek.",
    category: "Bilim & Uzay",
    published_at: "2026-10-18T09:07:00+03:00",
    cover_image: "/editorial/2026-10-18/peru-orman-mantarlari.webp",
    original_source_url: "https://www.unesco.org/es/articles/hongos-que-revelan-los-secretos-de-los-bosques-sheena-sangay-cientifica-peruana-reconocida-por?hub=66909",
    content: `
<p>Perulu araştırmacı Sheena Sangay, Amazon ve Yungas ormanlarında ağaç kökleriyle ortaklık kuran ektomikorizal mantarların insan faaliyetlerine nasıl tepki verdiğini araştıracak. UNESCO'nun 15 Ekim'de duyurduğu proje, tropikal ormanların çoğu zaman gözden kaçan yer altı biyolojik çeşitliliğini toprak özellikleriyle birlikte incelemeyi hedefliyor.</p>

<h2>Köklerle mantarlar arasındaki ortaklık</h2>

<p>Ektomikorizal mantarlar bitki köklerinin çevresinde ağlar oluşturuyor. Bu ilişki bitkinin suya ve bazı besinlere erişimini desteklerken mantara da bitkinin ürettiği karbon bileşiklerinden yararlanma olanağı veriyor. Proje, bu mantar topluluklarının insan müdahalesi görülen alanlarla daha az bozulmuş alanlarda nasıl değiştiğini karşılaştıracak.</p>

<p>Araştırma üç bölgede yürütülecek: Loreto'daki Allpahuayo-Mishana Ulusal Koruma Alanı ile Pasco'daki Yanachaga-Chemillén Ulusal Parkı ve Posholl Özel Koruma Alanı. Sahalardan alınan örneklerde mantar çeşitliliği ve topluluk yapısı incelenecek; sonuçlar toprak koşullarıyla birlikte değerlendirilecek. Böylece yüzeyde benzer görünen orman parçalarının yer altında farklı ekolojik ilişkilere sahip olup olmadığı araştırılabilecek.</p>

<p>Farklı koruma statülerine ve insan baskısı düzeylerine sahip üç alanın birlikte incelenmesi, tek bir sahaya özgü örüntülerle daha geniş çevresel işaretleri ayırmayı kolaylaştırabilir. Toprak kimyası, nem ve bitki örtüsü gibi değişkenlerin mantar topluluklarıyla aynı çerçevede değerlendirilmesi planlanıyor.</p>

<h2>Henüz bir sonuç değil, araştırma planı</h2>

<p>UNESCO duyurusu tamamlanmış bir saha çalışmasının sonuçlarını açıklamıyor. Sangay'ın projesi 2026 L'Oréal-UNESCO Bilimde Kadınlar bölgesel programında seçildi ve araştırmayı ilerletmek için 10 bin dolar destek alacak. Programda Peru, Kolombiya ve Ekvador'dan üç proje, 92 başvuru arasından uzmanlar ve büyük jüri değerlendirmesiyle belirlendi.</p>

<p>Çalışmanın beklenen değeri, mantar topluluklarını insan baskısına karşı erken bir ekolojik gösterge olarak sınamasında yatıyor. Toprak altındaki değişimler, ağaçlarda veya orman örtüsünde belirgin kayıp görülmeden önce ortaya çıkabilir. Ancak hangi türlerin güvenilir gösterge olacağı ve bulguların farklı tropikal bölgelere ne ölçüde aktarılabileceği saha verileri tamamlanmadan söylenemez.</p>

<p>Araştırma, koruma ve restorasyon planlarında yalnız ağaç sayısının değil toprağın ve türler arası ilişkilerin de izlenmesi gerektiğini hatırlatıyor. Başka bir ekosistemde tür düzeyindeki risk değerlendirmesi için <a href="/haber/mercan-turleri-yok-olma-riski">resif oluşturan mercanların durumuna</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO Peru'nun 15 Ekim 2026 tarihli <a href="https://www.unesco.org/es/articles/hongos-que-revelan-los-secretos-de-los-bosques-sheena-sangay-cientifica-peruana-reconocida-por?hub=66909" target="_blank" rel="noopener noreferrer">proje ve ödül duyurusundan</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek araştırma sahasını, mantar türlerini veya araştırmacıyı göstermez.</p>
    `,
  }),
  editorial({
    slug: "erken-menopoz-arastirma-rehber-acigi",
    title: "Erken Menopozda Araştırma ve Küresel Rehber Açığı",
    excerpt: "DSÖ'nün yeni dosyası, erken yaşta menopoz yaşayan kişilerin tanı, uzun dönem izlem ve tedavi kararlarında neden daha güçlü kanıta ihtiyaç duyduğunu anlatıyor.",
    category: "Yaşam",
    published_at: "2026-10-18T09:06:00+03:00",
    cover_image: "/editorial/2026-10-18/erken-menopoz-rehber.webp",
    original_source_url: "https://www.who.int/singapore/news/detail-global/16-10-2026-early-menopause--why-better-research-and-global-guidance-matter-for-women-s-health",
    content: `
<p>Dünya Sağlık Örgütü, erken menopoz konusunda araştırma ve klinik rehber eksikliğini 16 Ekim'de yayımladığı yeni bir dosyayla gündeme taşıdı. Dosya, ilk belirtilerini 26 yaşında yaşayan hekim ve bilim insanı Priya Satalkar-Götz'ün deneyimini merkeze alıyor; kişisel öyküyü genel bir tedavi önerisi olarak değil, tanı gecikmesi ve tutarsız bakım sorunlarını görünür kılmak için kullanıyor.</p>

<h2>Erken menopoz neden ayrı değerlendiriliyor?</h2>

<p>DSÖ bilgi notuna göre doğal menopoz çoğu kişide 45 ile 55 yaş arasında görülüyor. Menopozun 40 yaşından önce gerçekleşmesi “prematür menopoz” olarak tanımlanıyor; kromozomal farklılıklar, otoimmün hastalıklar veya bilinmeyen nedenlerle ilişkili olabiliyor. Cerrahi işlemler, radyoterapi ve kemoterapi de yumurtalık işlevini durdurarak menopoza yol açabiliyor.</p>

<p>Belirtiler kişiden kişiye değişiyor. Ateş basması, gece terlemesi, uyku bozukluğu, döngü değişiklikleri, vajinal kuruluk ve ruh hâli değişimleri görülebiliyor. Daha genç yaşta östrojen düzeyinin uzun süre düşük kalması kemik sağlığı ve doğurganlık gibi alanlarda ek değerlendirme gerektirebiliyor. Belirtilerin strese veya yaşam tarzına bağlanması ise tanıyı geciktirebiliyor.</p>

<h2>Yeni dosyanın asıl çağrısı</h2>

<p>Satalkar-Götz, erken menopoz yaşayan grupları yıllarca izleyen, farklı müdahalelerin güvenlik ve etkisini karşılaştıran araştırmaların yetersizliğine dikkat çekiyor. Kanıt az olduğunda klinisyenler aynı durumda farklı yaklaşımlar benimseyebiliyor; hastalar da seçeneklerin yarar ve risklerini karşılaştırmakta zorlanıyor. Küresel bir rehber, mevcut kanıtın kalitesini açıkça gösterebilir, güçlü ve koşullu önerileri ayırabilir, araştırılması gereken soruları belirginleştirebilir.</p>

<p>Dosya ayrıca desteğin klinik randevuyla sınırlı kalmadığını vurguluyor. Aile ve akran desteği, iş yerinde randevu veya belirtiler için esneklik ve güvenilir bilgiye erişim, kişinin sağlık kararlarına katılımını güçlendirebilir. Araştırmaların farklı nüfusları kapsaması da eşitsizliklerin nedenlerini anlamak için gerekli.</p>

<p>Bu çağrı, herkes için tek bir tedavi şeması anlamına gelmiyor. Hormon tedavisi dahil seçenekler kişinin yaşı, belirtileri, tıbbi geçmişi, tercihleri ve riskleriyle birlikte sağlık profesyoneli tarafından değerlendirilir. DSÖ de sağlığı etkileyen belirtilerin bir sağlık hizmeti sağlayıcısıyla görüşülmesini öneriyor.</p>

<p>Kadın sağlığı araştırmalarında ortak ölçüt ve uzun dönem izlem ihtiyacının başka bir örneği için <a href="/haber/gebelikte-yuksek-tansiyon-2035-yol-haritasi">gebelikte yüksek tansiyon yol haritasına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 16 Ekim 2026 tarihli <a href="https://www.who.int/singapore/news/detail-global/16-10-2026-early-menopause--why-better-research-and-global-guidance-matter-for-women-s-health" target="_blank" rel="noopener noreferrer">erken menopoz dosyası</a> ile kurumun <a href="https://www.who.int/news-room/fact-sheets/detail/menopause/" target="_blank" rel="noopener noreferrer">menopoz bilgi notu</a> karşılaştırılarak derlenmiştir. Kapak temsili editoryal görseldir; gerçek bir hasta, hekim veya tanı sürecini göstermez.</p>
    `,
  }),
  editorial({
    slug: "2026-el-nino-uydu-gozlemleri",
    title: "2026 El Niño'su Uydu Verilerinde Nasıl Görünüyor?",
    excerpt: "NASA ve NOAA verileri, Pasifik'te deniz yüzeyi yüksekliği, sıcaklık ve okyanus rengindeki değişimlerle güçlenen 2026 El Niño'sunu izliyor.",
    category: "Dünya",
    published_at: "2026-10-18T09:05:00+03:00",
    cover_image: "/editorial/2026-10-18/2026-el-nino-uydu.webp",
    original_source_url: "https://science.nasa.gov/earth/nasa-satellites-observe-historic-2026-el-nino/",
    content: `
<p>NASA'nın 15 Ekim'de yayımladığı uydu değerlendirmesi, güçlenen 2026 El Niño'sunu üç farklı işaret üzerinden gösteriyor: deniz yüzeyi yüksekliği, deniz sıcaklığı ve okyanus rengi. NOAA'nın 8 Ekim görünümüne göre olayın Ekim-Aralık döneminde 1950'den bu yana ölçülen en güçlü El Niño eşiğini aşma olasılığı yüzde 83. Bu bir kesinlik değil; olasılığa dayalı mevsimsel tahmin.</p>

<h2>Sıcak su Pasifik boyunca nasıl ilerledi?</h2>

<p>İlk güçlü işaretlerden biri, Ocak 2026'da batı Pasifik'te görülen Kelvin dalgasıydı. Binlerce kilometre uzanabilen bu sıcak su hareketi doğuya ilerledi ve nisan başında doğu Pasifik'e ulaştı. Isınan su genleştiği için bazı bölgelerde deniz yüzeyi normalin 30 ila 40 santimetre üzerine çıktı. Endonezya ve kuzey Avustralya çevresinde ise 15 ila 20 santimetre daha düşük seviyeler gözlendi.</p>

<p>NASA, Sentinel-6 uydularının yükseklik ölçümlerini uydu radyometreleri, şamandıralar ve gemi sensörlerinden gelen sıcaklık verileriyle birleştiriyor. Doğu Pasifik'teki deniz yüzeyi sıcaklığı uzun dönem ortalamasının yaklaşık 1,7 derece üzerinde. NOAA'nın aylık değerlendirmesinde atmosfer ve okyanusun birlikte El Niño yönünde güçlendiği, yağışın orta ve doğu Pasifik'te arttığı belirtiliyor.</p>

<p>El Niño doğal olarak yaklaşık iki ila yedi yılda bir gelişiyor. Bilim insanları deniz yüzeyi yüksekliğini 1993'ten beri kesintisiz uydu altimetrisiyle izliyor. Farklı sensörlerin aynı dönemi ölçmesi, yalnız sıcaklığa bakmak yerine okyanustaki ısı hareketini, rüzgârlarla bağlantısını ve biyolojik yanıtı birlikte değerlendirmeyi sağlıyor.</p>

<h2>Okyanusun rengi neden değişti?</h2>

<p>2024'te fırlatılan PACE uydusu ilk kez bir El Niño'yu hiperspektral okyanus rengiyle izliyor. Ekvator çevresindeki bazı sular son aylarda daha mavi göründü. Bunun nedeni, zayıflayan alize rüzgârlarının besince zengin derin suyun yüzeye çıkışını azaltması ve fitoplankton yoğunluğunun düşmesi. Fitoplankton deniz besin ağının tabanında bulunduğu için değişim, daha üst basamaklardaki canlıların beslenme alanlarını da etkileyebilir.</p>

<p>El Niño küresel hava örüntülerini değiştirebilir, ancak belirli bir yerde sel, kuraklık veya yangın olacağını tek başına garanti etmez. Yerel etkiler için güncel bölgesel tahminler ve risk uyarıları izlenmeli. Deniz ekosistemlerindeki başka bir güncel baskı için <a href="/haber/mercan-turleri-yok-olma-riski">resif oluşturan mercanların küresel risk değerlendirmesine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 15 Ekim 2026 tarihli <a href="https://science.nasa.gov/earth/nasa-satellites-observe-historic-2026-el-nino/" target="_blank" rel="noopener noreferrer">uydu değerlendirmesi</a> ve NOAA İklim Tahmin Merkezi'nin 8 Ekim tarihli <a href="https://cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml" target="_blank" rel="noopener noreferrer">ENSO tanı tartışması</a> karşılaştırılarak derlenmiştir. Kapak temsili editoryal görselleştirmedir; gerçek uydu haritası veya bilimsel veri ürünü değildir.</p>
    `,
  }),
  editorial({
    slug: "hubble-ngc-1827-galaksi-kenari",
    title: "Hubble, NGC 1827 Galaksisini Kenarından Görüntüledi",
    excerpt: "Hubble'ın yeni görüntüsü, 37 milyon ışık yılı uzaktaki NGC 1827'nin toz şeritlerini ve yıldız oluşum bölgelerini görünür kılıyor.",
    category: "Bilim & Uzay",
    published_at: "2026-10-17T09:07:00+03:00",
    cover_image: "/editorial/2026-10-17/hubble-ngc-1827.webp",
    original_source_url: "https://science.nasa.gov/missions/hubble/nasas-hubble-spies-spirals-edge/",
    content: `
<p>NASA, Hubble Uzay Teleskobu'nun NGC 1827 adlı sarmal galaksiyi neredeyse tam kenarından gösteren yeni görüntüsünü 16 Ekim'de yayımladı. Güvercin takımyıldızı yönünde, Dünya'dan yaklaşık 37 milyon ışık yılı uzakta bulunan galaksi; ince diski boyunca uzanan pas kahverengisi toz şeritleri ve mavi yıldız oluşum bölgeleriyle görülüyor.</p>

<h2>Görüntüde hangi ayrıntılar var?</h2>

<p>Bir sarmal galaksiye karşıdan bakıldığında kolların kıvrımları daha kolay seçilir. NGC 1827'de ise görüş açısı diski yandan gösteriyor. Bu açı, yıldızlararası tozun galaksinin parlak merkezini ve diskini nasıl böldüğünü belirginleştiriyor. Disk üzerindeki parlak mavi bölgeler, görece genç ve sıcak yıldızların bulunduğu alanlara işaret ediyor.</p>

<p>Galaksinin merkezinin hemen solundaki parlak yıldız NGC 1827'nin parçası değil; Dünya ile galaksi arasında yer alan bir ön plan yıldızı. Görüntüdeki dört sivri ışık izi de yıldızın gerçek biçimini göstermiyor. Bunlar, ışığın Hubble'ın ikincil aynasını tutan iç desteklerin çevresinde kırılmasıyla oluşan optik bir etki.</p>

<h2>Tek bir güzel görüntüden daha fazlası</h2>

<p>NGC 1827, Hubble'ın Samanyolu'na benzeyen 22 ana galaksinin çevresindeki 260 uydu galaksiyi inceleyen programının parçası. NASA'ya göre teleskop bu örneklerin 111'ini gözlemledi. Kalan 149 galaksi için her birine bir Hubble yörüngesi ayrılması planlanıyor.</p>

<p>Düşük kütleli uydu galaksiler, kozmoloji modellerini küçük ölçeklerde sınamak için değerli. Büyük ölçekli evreni açıklayan modeller, küçük galaksilerin sayısı, dağılımı ve özellikleri söz konusu olduğunda gözlemlerle her zaman tam örtüşmüyor. Aynı yöntemle hazırlanmış geniş bir örnek, araştırmacıların hangi farkların gerçek, hangilerinin gözlem sınırlarından kaynaklandığını ayırmasına yardım edebilir.</p>

<p>Yeni paylaşım tek başına yeni bir kozmoloji sonucu açıklamıyor; programın veri toplama aşamasındaki hedeflerden birini ve görüntü kalitesini gösteriyor. Kahverengi cücelerin atmosferlerini inceleyen farklı bir gökyüzü taraması için <a href="/haber/spherex-kahverengi-cuce-atmosferleri">SPHEREx gözlemleri yazısına</a> da bakılabilir.</p>

<p>Galaksinin kenardan görünmesi aynı zamanda toz tabakasının kalınlığını, yıldız oluşumunun disk boyunca dağılımını ve merkezdeki yıldız yoğunluğunu karşılaştırmayı kolaylaştırıyor. Araştırmacılar tek bir görüntüye bakarak sonuç çıkarmak yerine, aynı programla ve benzer ölçüm koşullarıyla toplanan bütün örneği birlikte değerlendirecek.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 16 Ekim 2026 tarihli <a href="https://science.nasa.gov/missions/hubble/nasas-hubble-spies-spirals-edge/" target="_blank" rel="noopener noreferrer">Hubble duyurusundan</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek Hubble görüntüsü veya bilimsel veri ürünü değildir.</p>
    `,
  }),
  editorial({
    slug: "satseabio-deniz-biyocesitlilik-izleme",
    title: "SatSeaBio Deniz Yaşamını Aylar Boyunca İzlemeyi Hedefliyor",
    excerpt: "ESA destekli SatSeaBio, açık deniz rüzgâr çiftliklerindeki canlıları su altı kameraları ve uydu bağlantısıyla uzun süre izlemeye hazırlanıyor.",
    category: "Teknoloji",
    published_at: "2026-10-17T09:06:00+03:00",
    cover_image: "/editorial/2026-10-17/satseabio-deniz-izleme.webp",
    original_source_url: "https://business.esa.int/projects/satseabio",
    content: `
<p>Avrupa Uzay Ajansı destekli SatSeaBio projesi, açık denizdeki rüzgâr türbinleri ve diğer yapıların çevresinde deniz yaşamının nasıl değiştiğini uzun süreli olarak izlemek için otonom bir sistem tasarladı. Güncellenen proje kaydı, su altı stereo kameralarıyla toplanan görüntülerin denizde işlenip yalnız ilgili bölümlerinin kıyıya gönderilmesini öngörüyor.</p>

<h2>Kısa saha ziyaretlerinin açığını kapatmak</h2>

<p>Mevcut deniz araştırmaları çoğu zaman tekneye, hava koşullarına ve kısa ölçüm kampanyalarına bağlı. Bu yöntemler mevsimsel değişimleri, gece-gündüz farkını, yavru balıkların alanı kullanımını veya türbin temellerini çevreleyen taş dolgunun habitat değerini eksik yakalayabiliyor. SatSeaBio, bir şamandıraya ya da uygun başka bir açık deniz platformuna yerleştirilen kamera paketiyle aynı noktayı daha uzun süre gözlemlemeyi amaçlıyor.</p>

<p>Stereo kamera iki farklı açıdan kayıt alarak balıkların boyutu ve mesafesi hakkında tek kameradan daha fazla bilgi sağlayabilir. Kayıtlar yerel olarak saklanıyor; yerleşik yazılım ilgili canlıları veya olayları saptadığında seçilmiş video parçaları, üstveriler ve sistem durumu kıyıya gönderiliyor. Tam çözünürlüklü kayıtlar ise ayrıntılı inceleme için cihazda tutulabiliyor.</p>

<h2>Uydu bağlantısı ne sağlıyor?</h2>

<p>Mobil veya sabit iletişimin bulunmadığı alanlarda uydu bağlantısı seçilmiş gözlemlerin iletilmesini sağlıyor. Dünya gözlem verileri deniz yüzeyi sıcaklığı ve klorofil gibi çevresel bağlam sunarken GNSS konum ve zaman bilgisini destekliyor. ESA sayfasına göre iki veri azaltma testinde, tüm ham video yerine saptamaya dayalı kısa parçaların gönderilmesi uzaktan aktarılacak veri hacmini yüzde 99,8'den fazla azalttı.</p>

<p>Proje ayrıca temsili bir istasyon için 12 aylık enerji modeli hazırladı. Aday bir platform denizde çalışıp bir su altı kamerasına güç verdi; Alman Kuzey Denizi'ndeki faal bir rüzgâr çiftliğinde üç istasyonlu gösterim fikri de oluşturuldu. Ancak tüm sistemin uzun süreli saha entegrasyonu henüz tamamlanmış değil. Bir sonraki aşama, donanımı ve veri hizmetini genişletilmiş açık deniz konuşlandırmasında birlikte doğrulamak.</p>

<p>Teknoloji, türbinlerin çevreye yararlı olduğunu kendiliğinden kanıtlamıyor. Üreteceği zaman serileri, inşaat, işletme ve söküm kararlarında daha ayrıntılı ekolojik değerlendirme yapılmasına yardımcı olabilir. Deniz ekosistemlerindeki daha geniş risk için <a href="/haber/mercan-turleri-yok-olma-riski">mercan türlerinin küresel durumuna</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler 16 Ekim 2026'da güncellenen <a href="https://business.esa.int/projects/satseabio" target="_blank" rel="noopener noreferrer">ESA Space Solutions proje sayfasından</a> derlenmiştir. Kapak temsili editoryal görseldir; gerçek SatSeaBio donanımı, rüzgâr çiftliği veya saha fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "who-interpol-saglik-guvenlik-anlasmasi",
    title: "DSÖ ile INTERPOL Sağlık ve Güvenlik İçin İşbirliği Anlaşması İmzaladı",
    excerpt: "Yeni çerçeve; sahte ilaçlardan sıra dışı biyolojik olaylara kadar sağlık ve kolluk kurumlarının birlikte çalışmasını güçlendirmeyi amaçlıyor.",
    category: "Dünya",
    published_at: "2026-10-17T09:05:00+03:00",
    cover_image: "/editorial/2026-10-17/who-interpol-saglik-guvenlik.webp",
    original_source_url: "https://www.who.int/news/item/16-10-2026-interpol-and-who-sign-agreement-to-strengthen-global-health-and-security-protection",
    content: `
<p>Dünya Sağlık Örgütü ile INTERPOL, halk sağlığını etkileyen sınır ötesi suçlar ve olağan dışı olaylarda kurumlar arası koordinasyonu güçlendirmek için 16 Ekim'de bir işbirliği anlaşması imzaladı. Çerçeve, DSÖ'nün sağlık uzmanlığını INTERPOL'ün 196 üye ülkedeki kolluk işbirliği kapasitesiyle bir araya getirmeyi amaçlıyor.</p>

<h2>Hangi durumlar kapsama giriyor?</h2>

<p>Anlaşma, kimyasal veya radyoaktif maddelerin şüpheli biçimde kullanıldığı olaylar ile doğal, kazara ya da kasıtlı gelişebilecek olağan dışı biyolojik vakalarda ortak hazırlık ve müdahaleye odaklanıyor. Büyük uluslararası etkinlikler ve kitlesel buluşmalarda sağlık tehditlerinin önceden değerlendirilmesi de çalışma alanlarından biri.</p>

<p>İkinci önemli başlık, insan ticaretinin organ çıkarma amacıyla yapılması ve insan organları, dokuları ile hücrelerin yasa dışı ticareti. Kurumlar ayrıca sahte veya standart altı ilaç, aşı ve tıbbi cihazlar; taklit kişisel koruyucu donanım; güvenli olmayan ya da yanlış etiketlenmiş yiyecek ve içecekler ile yasa dışı üretilen alkole karşı koordinasyonu geliştirmeyi planlıyor. DSÖ Tütün Kontrolü Çerçeve Sözleşmesi'nin uygulanmasına destek de anlaşmada yer alıyor.</p>

<h2>Anlaşma neyi hemen değiştirmiyor?</h2>

<p>İmzalanan metin, doğrudan yeni bir küresel polis gücü veya tek bir sağlık denetim sistemi kurmuyor. Ülkelerdeki yetkiler, veri paylaşımı kuralları, sağlık mevzuatı ve kolluk süreçleri kendi çerçeveleri içinde işlemeye devam edecek. Sonucun ölçülebilmesi için ortak eğitimler, uyarı mekanizmaları, vaka sevk süreçleri ve ülke düzeyindeki uygulamaların ayrıca geliştirilmesi gerekecek.</p>

<p>İşbirliğinin kurumsal zemini yeni değil. INTERPOL Genel Kurulu, DSÖ ile taslak işbirliği anlaşmasının sonuçlandırılmasını Kasım 2024'te kabul etmişti. Bu haftaki imza, daha önce onaylanan yaklaşımı resmî bir çalışma çerçevesine dönüştürüyor. Duyurular herhangi bir operasyon sonucu, ele geçirme miktarı veya tutuklama sayısı bildirmiyor.</p>

<p>Tüketiciler açısından sahte sağlık ürünleri konusunda yetkili sağlık kurumlarının uyarılarını izlemek, reçeteli ürünleri denetlenmeyen çevrim içi satıcılardan almamak ve şüpheli ürünü ilgili makama bildirmek önemini koruyor. Ürün güvenliğinin başka bir yönü için <a href="/haber/dso-kursun-zehirlenmesini-onleme">kurşun maruziyetine karşı küresel eylem yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün <a href="https://www.who.int/news/item/16-10-2026-interpol-and-who-sign-agreement-to-strengthen-global-health-and-security-protection" target="_blank" rel="noopener noreferrer">ortak basın duyurusu</a> ve 2024 tarihli <a href="https://www.interpol.int/content/download/22200/file/GA-2024-92-RES-06-%2520Agreement%2520WHO.pdf" target="_blank" rel="noopener noreferrer">INTERPOL Genel Kurul kararı</a> karşılaştırılarak derlenmiştir. Kapak temsili editoryal görseldir; gerçek bir operasyon, laboratuvar veya kurum toplantısını göstermez.</p>
    `,
  }),
  editorial({
    slug: "beyin-organoidleri-braille-sinyalleri",
    title: "Mini Beyin Organoidleri Braille Sinyallerini Ayırt Etti",
    excerpt: "Bristol Üniversitesi araştırmacıları, dokunsal sensör verilerini laboratuvarda yetiştirilen üç beyin organoidinden geçirerek Braille harflerini yüzde 83 doğrulukla sınıflandırdı.",
    category: "Teknoloji",
    published_at: "2026-10-16T09:07:00+03:00",
    cover_image: "/editorial/2026-10-16/beyin-organoidleri-braille.webp",
    original_source_url: "https://www.bristol.ac.uk/news/2026/october/mini-brain-organoids-reading-braille-marks-step-towards-biohybrid-computin.html",
    content: `
<p>Bristol Üniversitesi'ndeki araştırmacılar, bir dokunma sensöründen gelen Braille harfi örüntülerini laboratuvarda yetiştirilen beyin organoidlerine elektrik sinyali olarak iletti. Organoidlerin ürettiği sinirsel yanıtlar bilgisayarda çözümlendiğinde tek örnekle harflerin yaklaşık yüzde 61'i, üç organoidin yanıtı birleştirildiğinde ise yüzde 83'ü doğru sınıflandırıldı.</p>

<h2>Deney nasıl çalıştı?</h2>

<p>Araştırma ekibi önce dokunsal bir sensörle 26 harfin kabartma nokta düzenini kaydetti. Bu veriler elektriksel uyarım örüntülerine dönüştürüldü ve çok elektrotlu diziler üzerinde tutulan organoidlere verildi. Ardından destek vektör makinesi adı verilen görece basit bir sınıflandırma yöntemi, organoidlerin elektrik etkinliğinden hangi harfin gönderildiğini çıkarmaya çalıştı.</p>

<p>Her organoid bir milimetreden küçük, yaklaşık 10 bin nöron ile destek hücreleri içeren üç boyutlu bir doku modeli. İnsan beyninin yapısını, duyularını veya bilişini taşımıyor. Çalışmada üç örneğin birlikte daha iyi sonuç vermesinin nedeni kesinleşmedi; araştırmacılar, gelişim ve bağlantı farklılıklarının birbirini tamamlayan sinyaller üretmiş olabileceğini düşünüyor.</p>

<h2>Gürültülü sinyallerde ne oldu?</h2>

<p>Ekip, Braille verilerine yapay gürültü ekleyerek sistemi yeniden sınadı. Organoid yanıtlarından yapılan sınıflandırma, gürültülü veriyi doğrudan çözen aynı makine öğrenmesi yönteminden daha dayanıklı çıktı. Bu bulgu, yaşayan sinir ağlarının bazı sinyal işleme görevlerinde elektronik sistemlerle birlikte kullanılabileceği fikrine deneysel destek veriyor.</p>

<p>Ancak sonuç, organoidlerin Braille “okuduğunu”, öğrendiğini veya zaman içinde uyum sağladığını göstermiyor. Uyarılar sabit bir kodlama düzeniyle verildi ve yalnız basit bir elektrik etkinliği ölçüldü. Bu ayrım, deneyin sınırlarını doğru yorumlamak açısından önemli. Sonraki çalışmaların doku, kenar ve farklı dokunma biçimlerini; ardından geri bildirimli kapalı döngü görevlerini sınaması planlanıyor.</p>

<p>Biohibrit hesaplama henüz laboratuvar ölçeğinde. Tekrarlanabilir organoid üretimi, uzun süreli bakım, standartlaştırma, etik denetim ve klasik donanımla enerji karşılaştırması yapılmadan pratik bir bilgisayar teknolojisinden söz edilemez. Organoidlerin başka bir araştırma bağlamı için <a href="/haber/iss-crs35-saglik-arastirmalari">ISS'ye gönderilen beyin modeli deneylerine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler Bristol Üniversitesi'nin 16 Ekim 2026 tarihli <a href="https://www.bristol.ac.uk/news/2026/october/mini-brain-organoids-reading-braille-marks-step-towards-biohybrid-computin.html" target="_blank" rel="noopener noreferrer">araştırma duyurusu</a> ve <em>Frontiers in Artificial Intelligence</em> dergisindeki <a href="https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1800219/full" target="_blank" rel="noopener noreferrer">açık erişimli makale</a> temel alınarak derlenmiştir. Kapak temsili bilimsel görselleştirmedir; gerçek organoid, cihaz veya deney fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "gronland-buzulalti-golu-erime-suyu",
    title: "Grönland Altındaki Gizli Göl Erime Suyunu Aylarca Tutuyor",
    excerpt: "Uydu ölçümleri, Flade Isblink Buz Örtüsü'nün altındaki daha önce belgelenmemiş gölün erime suyunun büyük bölümünü depolayıp çıkışını geciktirdiğini gösterdi.",
    category: "Bilim & Uzay",
    published_at: "2026-10-16T09:06:00+03:00",
    cover_image: "/editorial/2026-10-16/gronland-buzulalti-golu.webp",
    original_source_url: "https://eo4society.esa.int/2026/10/15/reshaping-greenlands-meltwater-pathways/",
    content: `
<p>Kuzeydoğu Grönland'daki Flade Isblink Buz Örtüsü'nün altında daha önce belgelenmemiş, düzenli dolup boşalan bir göl saptandı. ESA'nın ARCTEX projesi kapsamında yürütülen çalışma, “Lake B” adı verilen rezervuarın yüzeyde oluşan erime suyunun önemli bölümünü birkaç ay boyunca buz altında tutabildiğini gösteriyor.</p>

<h2>Görünmeyen göl nasıl bulundu?</h2>

<p>Araştırmacılar gölü uzaydan doğrudan görmedi. ICESat-2 lazer yükseklik ölçümleri, Sentinel-1 radar interferometrisi, ArcticDEM yükseklik modelleri ve bölgesel iklim modelini birlikte kullandılar. Ekim 2018 ile Aralık 2024 arasındaki kayıtlarda buz yüzeyinin erime mevsiminde yükseldiği, göl boşalırken sonbahar başında hızla alçaldığı tekrar eden bir örüntü görüldü.</p>

<p>Göl, Flade Isblink'in batısında deniz seviyesinin yaklaşık 600 metre altına inen bir ana kaya çukurunda bulunuyor. En dolu dönemde üzerindeki buz yüzeyi yaklaşık 10 metre yükseldi. Boşalma sırasında yüzeyin günde 34 santimetreye varan hızla alçaldığı hesaplandı. En düşük yüzey erimesinin yaşandığı 2022'de aynı boşalma görülmedi; bu da süreci başlatmak için belirli bir su girişi eşiği olabileceğini düşündürüyor.</p>

<h2>Ne kadar su depoluyor?</h2>

<p>Çalışmaya göre göl 0,37 artı veya eksi 0,11 milyar metreküp su tutabiliyor. Bu miktar, beslenme havzasında bir yılda oluşan akışın yaklaşık yüzde 63'üne karşılık geliyor; belirsizlik aralığı yüzde 23. Su çoğu yıl eylül ve ekimde boşalıyor. Böylece en yoğun yüzey erimesi ile aşağı havzadaki tatlı su artışı arasında iki ila üç aylık gecikme oluşuyor.</p>

<p>Yakındaki Romer Sø gölünün hacmindeki artışın da bu boşalma dönemlerini izlemesi, buz altından çıkan suyun aşağı havzayı etkilediğine işaret ediyor. Bulgular, bütün yüzey erime suyunun hızla okyanusa ulaştığını varsayan modellerin bazı bölgelerde bu geçici depolamayı hesaba katması gerektiğini gösteriyor. Çalışma tek başına yeni bir deniz seviyesi tahmini üretmiyor.</p>

<p>Grönland'ın buz altı coğrafyasına ilişkin tamamlayıcı bir çalışma için <a href="/haber/gronland-buzunun-altindaki-vadi-agi">1.943 vadilik yeni harita yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA'nın 15 Ekim 2026 tarihli <a href="https://eo4society.esa.int/2026/10/15/reshaping-greenlands-meltwater-pathways/" target="_blank" rel="noopener noreferrer">ARCTEX araştırma özeti</a> ve <em>Scientific Reports</em> dergisindeki <a href="https://www.nature.com/articles/s41598-026-60541-7" target="_blank" rel="noopener noreferrer">hakemli çalışma</a> karşılaştırılarak derlenmiştir. Kapak temsili bir kesit görseldir; gerçek uydu ölçümü, harita veya arazi fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "mercan-turleri-yok-olma-riski",
    title: "Resif Oluşturan Mercan Türlerinin Yüzde 44'ü Tehdit Altında",
    excerpt: "IUCN'nin 892 resif mercanı türünü kapsayan küresel güncellemesi, yeterli veri bulunan türlerin yüzde 44'ünü tehdit altındaki kategorilerde sınıflandırdı.",
    category: "Dünya",
    published_at: "2026-10-16T09:05:00+03:00",
    cover_image: "/editorial/2026-10-16/mercan-turleri-risk.webp",
    original_source_url: "https://iucn.org/press-release/202610/nearly-half-reef-building-coral-species-face-elevated-relative-risk-extinction",
    content: `
<p>Resif oluşturan mercanlara ilişkin yeni küresel değerlendirme, yeterli veri bulunan türlerin yüzde 44'ünün yok olma tehdidi altındaki kategorilerde yer aldığını gösteriyor. Uluslararası Doğayı Koruma Birliği uzmanları 892 türü gözden geçirdi; 118'i veri yetersiz sayıldığı için oran 774 değerlendirilebilir tür üzerinden hesaplandı.</p>

<h2>Hangi türler en yüksek riskte?</h2>

<p>Değerlendirilen 774 türün 340'ı tehdit altında sınıflandırıldı. Bunların 33'ü Kritik Tehlikede, 251'i Tehlikede ve 56'sı Hassas kategorisinde. Bölgesel oranlar aynı değil: Hint-Pasifik'te değerlendirilen türlerin yüzde 43'ü, Atlantik'te ise yüzde 50'si tehdit altında bulundu. Resiflerin üç boyutlu yapısına büyük katkı veren bazı dallanan ve tabakalı mercan gruplarında risk daha da yüksek.</p>

<p>IUCN Kırmızı Liste kategorileri bir türün göreli yok olma riskini ortak ölçütlerle karşılaştırıyor. Çalışma, her türün bütün dünyadaki bireylerini doğrudan saymadı. Mercan örtüsündeki uzun dönemli değişimler, gelecekteki şiddetli ağarma olasılığı, yayılış alanı ve türe özgü hassasiyet özellikleri birlikte modellendi. Bu nedenle yüzde 44, hassasiyet ve mevcut verilerle oluşturulmuş küresel bir risk değerlendirmesi.</p>

<h2>Isınma neden başlıca etken?</h2>

<p>En yüksek risk grubundaki türlerin büyük çoğunluğunun durumunu belirleyen ana baskı, deniz sıcaklıklarının yükselmesi ve tekrarlanan ağarma olayları. Uzun süreli ısı stresi, mercanın dokularında yaşayan ve enerji sağlayan alglerle ilişkinin bozulmasına yol açıyor. Kirlilik, hastalık, aşırı avlanma ve kıyı gelişimi de resiflerin toparlanma kapasitesini azaltabiliyor.</p>

<p>Değerlendirmede kullanılan veriler 2020'ye kadar uzanıyor. Bu nedenle 2023–2025 küresel ağarma olayı ve 2026'da güçlenen El Niño dönemi son sınıflandırmalara tam olarak yansımıyor. Uzmanlar güncel riskin daha yüksek olabileceğini belirtiyor; ancak yeni saha verileri olmadan kesin bir oran vermiyor.</p>

<p>Sonuç bütün mercan resiflerinin kaybedildiği anlamına gelmiyor. Sera gazı salımlarını azaltmak, dayanıklı resifleri korumak, yerel kirliliği sınırlamak ve tür düzeyinde düzenli izleme yapmak kaybı yavaşlatabilir. Bölgesel deniz koruma kararlarının başka bir örneği için <a href="/haber/nairobi-sozlesmesi-cop12-okyanus-kararlari">Nairobi Sözleşmesi COP12 yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler IUCN'nin 15 Ekim 2026 tarihli <a href="https://iucn.org/press-release/202610/nearly-half-reef-building-coral-species-face-elevated-relative-risk-extinction" target="_blank" rel="noopener noreferrer">küresel değerlendirme duyurusu</a> ve <em>Nature</em> dergisindeki <a href="https://www.nature.com/articles/s41586-026-11263-3" target="_blank" rel="noopener noreferrer">hakemli makale</a> temel alınarak derlenmiştir. Kapak temsili editoryal görseldir; belirli bir resifin gerçek durumu veya bilimsel veri ürünü değildir.</p>
    `,
  }),
  editorial({
    slug: "nasa-spears-ay-bataryalari",
    title: "NASA Ay'ın Aşırı Sıcaklıkları İçin Katı Hâl Bataryası Geliştiriyor",
    excerpt: "NASA'nın SPEARS projesi, Ay'ın sert sıcaklık değişimlerinde daha az ısıtma ve yalıtım desteğiyle çalışabilecek katı hâl bataryalarını sınamaya başladı.",
    category: "Bilim & Uzay",
    published_at: "2026-10-15T09:07:00+03:00",
    cover_image: "/editorial/2026-10-15/nasa-spears-ay-bataryalari.webp",
    original_source_url: "https://www.nasa.gov/centers-and-facilities/langley/nasa-develops-batteries-to-power-humanitys-return-to-moon/",
    content: `
<p>NASA, Ay'ın güney kutbundaki aşırı sıcaklık değişimlerine dayanabilecek katı hâl bataryaları geliştirmek için SPEARS adlı erken aşama bir araştırma yürütüyor. Ay gecesinde sıcaklık yaklaşık eksi 200 dereceye inerken güneş alan yüzeylerde artı 100 dereceye yaklaşabiliyor. Bugünkü uzay bataryaları bu koşullarda kalın yalıtım ve ayrı ısıtma sistemlerine ihtiyaç duyuyor; bunlar da görev aracının kütlesini ve enerji tüketimini artırıyor.</p>

<h2>Katı elektrolit neyi değiştiriyor?</h2>

<p>Geleneksel lityum iyon bataryalarda iyonları taşıyan sıvı bir elektrolit bulunuyor. “Solid Power for Extreme Environment Adaptability and Resilience in Space” adının kısaltması olan SPEARS ise seramik veya polimer tabanlı katı elektrolitleri inceliyor. Katı yapı; sızıntı ve yanıcı sıvı riskini azaltırken hücrenin daha geniş bir sıcaklık aralığına dayanmasını sağlayabilir. NASA'nın amacı, bataryayı çevreleyen ısıtıcı ve koruma donanımını küçülterek araçlar ve bilimsel aygıtlar için daha fazla kütle payı açmak.</p>

<p>İlk prototipler artı 80 ile eksi 60 derece arasında iyi çalıştı; eksi 80 dereceye kadar ise performans düşerek devam etti. Hücreler ayrıca artı 100 ile eksi 170 derece arasındaki çevresel sıcaklıklara maruz bırakıldı ve fiziksel hasar görmeden dayandı. Bu sonuç, bataryaların eksi 170 derecede enerji ürettiği anlamına gelmiyor. NASA, hücrelerin soğukta zarar görmeden bekleyip yeniden ısıtıldıktan sonra kullanılabilmesini hedefliyor.</p>

<h2>Ay görevlerinde nerede kullanılabilir?</h2>

<p>Teknoloji olgunlaşırsa yüzey araçlarında, astronotların el aletlerinde, acil durum güç paketlerinde ve uzun süreli bilim istasyonlarında değerlendirilebilir. Ancak proje 2026'da başladı ve henüz uçuşa hazır bir ürün değil. Sonraki aşamalarda daha büyük hücrelerin, tekrarlanan sıcaklık döngülerinin, vakumun ve görev yüklerinin sınanması gerekiyor. NASA Ames ekibinin ileride uçuş donanımı geliştirmesi ve ticari ortaklarla çalışması öngörülüyor.</p>

<p>Ay bataryalarının başarısı yalnız enerji yoğunluğuna bağlı olmayacak; güvenlik, şarj ömrü, radyasyon dayanımı ve görev boyunca sıcaklık yönetimi birlikte ölçülecek. Uzayda farklı bir donanım sınaması için <a href="/haber/iss-crs35-saglik-arastirmalari">ISS'ye taşınacak sağlık araştırmalarına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 14 Ekim 2026 tarihli <a href="https://www.nasa.gov/centers-and-facilities/langley/nasa-develops-batteries-to-power-humanitys-return-to-moon/" target="_blank" rel="noopener noreferrer">SPEARS proje duyurusu</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir NASA görevi, Ay aracı veya batarya prototipini göstermez.</p>
    `,
  }),
  editorial({
    slug: "dso-kursun-zehirlenmesini-onleme",
    title: "DSÖ Kurşun Zehirlenmesine Karşı Küresel Eylemi Hızlandırıyor",
    excerpt: "DSÖ, güvenli maruziyet düzeyi bulunmayan kurşuna karşı boya, tüketici ürünleri, geri dönüşüm ve çevresel kirlenme alanlarında daha güçlü önlem çağrısı yaptı.",
    category: "Yaşam",
    published_at: "2026-10-15T09:06:00+03:00",
    cover_image: "/editorial/2026-10-15/dso-kursun-zehirlenmesi.webp",
    original_source_url: "https://www.who.int/news/item/15-10-2026-countries-move-to-accelerate-action-against-lead-poisoning",
    content: `
<p>Dünya Sağlık Örgütü, kurşun zehirlenmesini önlemek için ülkelerin bağlayıcı kuralları, ürün denetimini ve sağlık izlemini hızlandırması çağrısında bulundu. DSÖ'nün 15 Ekim'de paylaştığı değerlendirmeye göre kurşun maruziyeti 2023'te dünya genelinde 3,5 milyondan fazla ölümle ilişkilendirildi; yükün büyük bölümü kalp ve damar hastalıklarından kaynaklanıyor. Yüz milyonlarca çocuk da gelişimlerini etkileyebilecek düzeyde kurşuna maruz kalıyor.</p>

<h2>Kurşun günlük yaşama nasıl giriyor?</h2>

<p>Risk yalnız eski endüstri bölgeleriyle sınırlı değil. Kurşun içeren boya ve toz, bazı seramik kaplar, kozmetik ürünler, baharatlar, su tesisatı, kayıt dışı akü geri dönüşümü ve kirlenmiş toprak başlıca kaynaklar arasında. Maruziyet solunumla veya ağız yoluyla gerçekleşebiliyor. Küçük çocukların elini ve oyuncaklarını ağzına götürmesi, kirli tozun etkisini artırabiliyor.</p>

<p>DSÖ, sağlık üzerinde etkisi olmadığı bilinen güvenli bir kurşun düzeyi bulunmadığını vurguluyor. Çocuklarda beyin ve sinir sistemi gelişimi özellikle hassas; maruziyet öğrenme, dikkat ve davranış sorunlarıyla ilişkilendiriliyor. Yetişkinlerde böbrekler ve kalp-damar sistemi etkilenebiliyor, gebelikte anne ve bebek için ek riskler oluşabiliyor. Belirti görülmemesi maruziyet olmadığı anlamına gelmiyor; kişisel değerlendirme ve kan testi kararı sağlık uzmanı tarafından verilmeli.</p>

<h2>Ülkelerden hangi adımlar bekleniyor?</h2>

<p>DSÖ'nün son değerlendirmesinde ülkelerin yarısından azının kurşunlu boyayı sınırlayan doğrulanmış ve yasal olarak bağlayıcı kontrollere sahip olduğu belirtiliyor. Üye devletler, 2027 Dünya Sağlık Asamblesi'ne sunulmak üzere küresel bir kurşun azaltma eylem planı hazırlanmasını istedi. DSÖ ayrıca politika, izleme, sağlık hizmeti ve risk iletişimini bir araya getiren PREVENT adlı teknik paketi 2027'de yayımlamayı planlıyor.</p>

<p>Evlerde güvenli tadilat, çocukların boya döküntülerinden uzak tutulması ve geri dönüşümün denetimli tesislerde yapılması yararlı olsa da sorunun yükü yalnız bireylere bırakılamaz. Ürün standartları, ithalat denetimi, işyeri güvenliği, çevre temizliği ve erişilebilir test hizmetleri birlikte gerekiyor. Ağır metal kirliliğine ilişkin başka bir küresel çerçeve için <a href="/haber/minamata-sozlesmesi-civa-kirliligi">Minamata Sözleşmesi ve cıva kirliliği yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 15 Ekim 2026 tarihli <a href="https://www.who.int/news/item/15-10-2026-countries-move-to-accelerate-action-against-lead-poisoning" target="_blank" rel="noopener noreferrer">küresel eylem duyurusu</a> ile 10 Haziran 2026'da güncellenen <a href="https://www.who.int/news-room/fact-sheets/detail/lead-poisoning-and-health" target="_blank" rel="noopener noreferrer">kurşun zehirlenmesi bilgi notu</a> karşılaştırılarak derlenmiştir. Yazı tıbbi tavsiye değildir. Kapak temsili görseldir; gerçek bir aile, ev veya test işlemini göstermez.</p>
    `,
  }),
  editorial({
    slug: "banglades-yapay-zeka-hazirlik-raporu",
    title: "Bangladeş'in Yapay Zekâ Hazırlığı Beş Boyutta Değerlendirildi",
    excerpt: "UNESCO'nun Bangladeş için hazırladığı değerlendirme, yapay zekâ yönetişiminden dijital eşitsizliklere kadar beş alanda 15 uygulanabilir öneri sunuyor.",
    category: "Dünya",
    published_at: "2026-10-15T09:05:00+03:00",
    cover_image: "/editorial/2026-10-15/banglades-yapay-zeka.webp",
    original_source_url: "https://www.unesco.org/en/articles/bangladesh-artificial-intelligence-readiness-assessment-report",
    content: `
<p>UNESCO, Bangladeş'in yapay zekâyı toplumsal yarar ve insan haklarıyla uyumlu biçimde kullanabilmesi için hazırlanan ülke değerlendirmesini 14 Ekim'de tanıttı. Çalışma, bir sıralama veya başarı puanı vermek yerine mevcut kurumları, düzenlemeleri, insan kaynağını ve teknik altyapıyı birlikte inceliyor. Sonuç bölümünde politika yapıcılar için 15 uygulanabilir öneri bulunuyor.</p>

<h2>Hazırlık hangi alanlarda ölçülüyor?</h2>

<p>UNESCO'nun Hazırlık Değerlendirme Metodolojisi beş boyuttan oluşuyor: hukuk ve düzenleme, sosyal ve kültürel etkiler, bilim ve eğitim, ekonomi, teknik altyapı. Masa başı araştırması; kamu kurumları, üniversiteler, sivil toplum ve özel sektörle yapılan görüşmelerle tamamlandı. Böylece yalnız veri merkezi veya yazılım yatırımı değil, ayrımcılık riski, hesap verebilirlik, eğitim fırsatları ve toplumun karar süreçlerine katılımı da değerlendirildi.</p>

<p>Rapor belgesi 2025 tarihini taşıyor; UNESCO'nun güncel tanıtım sayfası ise 14 Ekim 2026'da yayımlandı. Bu tarih farkı, değerlendirmedeki bulguların veri toplandığı dönemi yansıttığını gösteriyor. Yeni yatırımlar veya mevzuat değişiklikleri, uygulama izleme çalışmalarında ayrıca ele alınmak zorunda.</p>

<h2>15 öneri neye odaklanıyor?</h2>

<p>Öneriler arasında yapay zekâ yönetişimi için kurumlar arası koordinasyon, açık sorumluluk kuralları, kişisel verilerin korunması, kamu kapasitesinin güçlendirilmesi ve bağımsız denetim mekanizmaları yer alıyor. Eğitim ve işgücü alanında temel dijital becerilerin yaygınlaştırılması, araştırma kapasitesinin geliştirilmesi ve kadınlar ile dezavantajlı grupların fırsatlara erişiminin artırılması isteniyor. Veri kalitesi, güvenilir altyapı ve ülke içindeki bağlantı farkları da ayrı çalışma alanları olarak belirleniyor.</p>

<p>Değerlendirme UNESCO ile Bangladeş Bilgi ve İletişim Teknolojileri Bölümü, a2i programı ve Birleşmiş Milletler Kalkınma Programı işbirliğiyle yürütüldü; Avrupa Birliği de destek sağladı. Önerilerin yayımlanması, bunların otomatik olarak uygulandığı veya ülkenin yapay zekâya tamamen hazır olduğu anlamına gelmiyor. İlerleme; bütçe, takvim, sorumlu kurumlar ve kamuya açık göstergelerle izlenmeli.</p>

<p>Teknolojinin araştırma kültürüne etkisini tamamlayan bir bakış için <a href="/haber/yapay-zeka-bilim-kulturunun-yerini-alabilir-mi">yapay zekâ ve bilim kültürü yazısına</a> da göz atılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO'nun 14 Ekim 2026 tarihli <a href="https://www.unesco.org/en/articles/bangladesh-artificial-intelligence-readiness-assessment-report" target="_blank" rel="noopener noreferrer">Bangladeş yapay zekâ hazırlık değerlendirmesi tanıtımı</a> ve sayfada sunulan 2025 tarihli rapor temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir kamu sistemi, toplantı veya veri merkezi değildir.</p>
    `,
  }),
  editorial({
    slug: "avustralya-orumcek-krateri-landsat-9",
    title: "Avustralya'daki Örümcek Krateri Uzaydan Yeniden Görüntülendi",
    excerpt: "Landsat 9'un görüntülediği 13'e 11 kilometrelik Örümcek Krateri, yüz milyonlarca yıllık aşınmaya rağmen meteor çarpmasının izlerini koruyor.",
    category: "Bilim & Uzay",
    published_at: "2026-10-14T09:07:00+03:00",
    cover_image: "/editorial/2026-10-14/avustralya-orumcek-krateri.webp",
    original_source_url: "https://science.nasa.gov/earth/earth-observatory/an-impact-structure-with-legs/",
    content: `
<p>Batı Avustralya'nın Kimberley bölgesindeki Örümcek Krateri, NASA ve ABD Jeolojik Araştırmalar Kurumu'nun Landsat 9 uydusuyla yeniden görüntülendi. Operational Land Imager aygıtının 20 Eylül 2026'da kaydettiği görüntü, 13 Ekim'de NASA Earth Observatory tarafından yayımlandı. Yukarıdan bakıldığında açık renkli kaya sırtlarının merkezden bacaklar gibi yayılması, yapıya İngilizce “Spider” adını veriyor.</p>

<h2>Kraterin ölçüsü ne?</h2>

<p>Tam çarpma yapısı yaklaşık 13 kilometreye 11 kilometre boyutunda oval bir alan kaplıyor. Örümceği andıran orta bölümün çapı ise yaklaşık 4 kilometre. Bu şekil ilk bakışta yüzeyde yeni açılmış bir çukuru düşündürse de bugün görülen manzara, meteor çarpmasının ardından yüz milyonlarca yıl süren aşınmanın sonucu.</p>

<p>Jeologlar merkezdeki kabarık bölümün, çarpma anındaki aşırı basıncın ardından krater tabanının geri sıçramasıyla oluşan “merkezî yükselim” kalıntısı olduğunu düşünüyor. Açık renkli kollar, çevredeki daha dayanıksız kaya katmanları aşınırken ayakta kalan kumtaşı sırtları. Yapının yaşı kesin değil; bölgedeki kayalara dayanan tahminler çarpmanın yaklaşık 900 milyon ile 600 milyon yıl önce, Prekambriyen'in sonlarına doğru gerçekleştiğini gösteriyor.</p>

<h2>Meteor kökeni nasıl doğrulandı?</h2>

<p>Yapı keşfedildikten sonra bir süre volkanik köken ihtimali de tartışıldı. Sahada bulunan “şok konileri” bu yorumu değiştirdi. Yelpaze biçimli bu kırıklar, kayaların çok güçlü şok dalgalarına maruz kaldığını gösteriyor. Kumtaşındaki şoklanmış kuvars ve zirkon kristalleri üzerinde yapılan laboratuvar çalışmaları da çarpmanın yönünü ve deformasyonu anlamaya yardımcı oluyor.</p>

<p>Landsat görüntüsü yaş tayini yapan bir ölçüm değil; yüzey biçimini güncel ve geniş ölçekli olarak belgeliyor. Kesin tarih için kaya örnekleri, jeolojik haritalama ve laboratuvar analizleri birlikte değerlendiriliyor. Uydu gözlemi, ulaşılması güç ve çok geniş jeolojik alanların aynı ölçüm yöntemiyle zaman içinde karşılaştırılmasını da kolaylaştırıyor. Böylece sahada ayrıntılı incelenecek kaya sırtları ve aşınma izleri daha hedefli biçimde seçilebiliyor. Dünya gözleminin başka bir güncel örneği için <a href="/haber/antarktika-deniz-buzu-2026-maksimumu">Antarktika deniz buzunun 2026 maksimumu yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA Earth Observatory'nin 13 Ekim 2026 tarihli <a href="https://science.nasa.gov/earth/earth-observatory/an-impact-structure-with-legs/" target="_blank" rel="noopener noreferrer">Örümcek Krateri incelemesi</a> ve sayfada özetlenen bilimsel çalışmalar temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek Landsat görüntüsü, bilimsel harita veya ölçekli arazi modeli değildir.</p>
    `,
  }),
  editorial({
    slug: "gebelikte-tuberkuloz-arastirma-arac-seti",
    title: "DSÖ Gebelikte Tüberküloz Araştırmaları İçin Yeni Araç Seti Yayımladı",
    excerpt: "Yeni DSÖ araç seti, gebe ve emziren kadınların tüberküloz ilaç ve aşı çalışmalarına daha erken, güvenli ve sistemli biçimde katılmasını destekliyor.",
    category: "Yaşam",
    published_at: "2026-10-14T09:06:00+03:00",
    cover_image: "/editorial/2026-10-14/gebelikte-tuberkuloz-arastirma.webp",
    original_source_url: "https://www.who.int/news/item/13-10-2026-who-launches-tb-in-pregnancy-and-lactation-research-toolkit",
    content: `
<p>Dünya Sağlık Örgütü, gebe ve emziren kadınların tüberküloz ilaç ve aşı araştırmalarına daha erken ve güvenli biçimde katılmasını destekleyen çevrim içi bir araç setini 13 Ekim'de kullanıma açtı. Kaynak; araştırmacılar, çalışma sponsorları, etik kurullar ve düzenleyici kurumlar için klinik araştırmanın tasarımından izlemine kadar ortak bir çerçeve sunuyor.</p>

<h2>Neden ayrı bir araç seti gerekiyor?</h2>

<p>Gebe ve emziren kadınlar geçmişte tüberküloz araştırmalarının dışında bırakıldı. Bunun sonucu olarak ilaçların gebelikteki güvenliği, uygun dozu, vücutta nasıl işlendiği ve anne sütüne ne ölçüde geçtiği konusunda önemli veri açıkları oluştu. DSÖ'nün bilgi portalı, her yıl yaklaşık 336 bin 900 gebe ve doğum sonrası dönemdeki kadının tüberkülozdan etkilendiğini belirtiyor. Doğuştan tüberküloz nadir olsa da annede hastalık; anne ve bebek ölümü, erken doğum ve düşük doğum ağırlığı gibi olumsuz sonuçlarla ilişkilendiriliyor.</p>

<p>Bu rakamlar her gebelikte aynı riskin bulunduğu anlamına gelmiyor. Erken ve etkili tedavi sonuçları iyileştirebiliyor; kişisel tanı veya ilaç kararı ise sağlık profesyoneli tarafından verilmek zorunda. Yeni araç seti bir tedavi rehberi değil, daha güvenilir kanıt üretmek için araştırma planlama kaynağı.</p>

<h2>Araç setinde neler var?</h2>

<p>İçerik; etik konular ve toplum katılımı, klinik öncesi çalışmalar, gebelik ve doğum sonrası dönemde farmakokinetik, araştırma tasarımı, örneklem büyüklüğü, katılımcı bulma ve izleme, düzenleyici süreçler, aşı çalışmaları, sürveyans ve kayıt sistemlerini kapsıyor. Tamamlanmış ve süren çalışmalardan vaka örnekleri de araştırma ekiplerine uygulama modeli sağlıyor.</p>

<p>Araç seti, 2024 ve 2025 boyunca bütün DSÖ bölgelerinden uzmanların katıldığı çalışma gruplarıyla yürütülen uzlaşma sürecinin devamı. Ağustos 2025'te yayımlanan uzlaşma bildirisi, bu grupların araştırmalara uygun koşullarda daha erken dâhil edilmesini öncelik olarak belirlemişti. Hedef, katılımı otomatikleştirmek değil; bilimsel gereklilik, bilgilendirilmiş onam ve güvenlik izlemi birlikte sağlandığında dışlamayı varsayılan yaklaşım olmaktan çıkarmak. Gebelik sağlığı araştırmalarındaki başka bir güncel çerçeve için <a href="/haber/gebelikte-yuksek-tansiyon-2035-yol-haritasi">gebelikte yüksek tansiyon yol haritası yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 13 Ekim 2026 tarihli <a href="https://www.who.int/news/item/13-10-2026-who-launches-tb-in-pregnancy-and-lactation-research-toolkit" target="_blank" rel="noopener noreferrer">duyurusu</a> ve aynı gün açılan <a href="https://www.who.int/tools/knowledge-portal-for-inclusion-of-pregnant-and-lactating-women-in-clinical-trials/tuberculosis/introduction" target="_blank" rel="noopener noreferrer">tüberküloz araştırma portalı</a> karşılaştırılarak derlenmiştir. Yazı tıbbi tavsiye değildir. Kapak temsili editoryal görseldir; gerçek bir hasta, klinik çalışma veya sağlık kuruluşunu göstermez.</p>
    `,
  }),
  editorial({
    slug: "afetlerde-konut-kaybi-228-milyar-dolar",
    title: "Afetlerde Konut Kayıplarının Yıllık Maliyeti 228 Milyar Dolar",
    excerpt: "UNDRR'nin güncel verileri, siklon, sel, tsunami ve depremler nedeniyle konutlarda beklenen yıllık ortalama kaybın 228 milyar dolara ulaştığını gösteriyor.",
    category: "Dünya",
    published_at: "2026-10-14T09:05:00+03:00",
    cover_image: "/editorial/2026-10-14/afetlere-direncli-konutlar.webp",
    original_source_url: "https://transcripts.un.org/en/briefing/geneva/2026-10-13",
    content: `
<p>Birleşmiş Milletler Afet Riskini Azaltma Ofisi'nin 13 Ekim'de açıkladığı verilere göre konutlar, ülkelerin Sendai Çerçevesi İzleme Sistemi'ne bildirdiği doğrudan ekonomik afet kayıplarının yüzde 43'ünü oluşturuyor. Küresel risk modellemesi ise siklon, sel, tsunami ve depremler nedeniyle konutlarda beklenen yıllık ortalama kaybı yaklaşık 228 milyar dolar olarak hesaplıyor.</p>

<h2>228 milyar dolar neyi ölçüyor?</h2>

<p>Bu tutar tek bir yılda kayda geçen fatura değil. Afete Dayanıklı Altyapı Koalisyonu'nun Küresel Altyapı Risk Modeli ve Dayanıklılık Endeksi, mevcut iklim koşullarında dört tehlike türünün binalarda yol açabileceği uzun dönemli ortalama yıllık kaybı modelliyor. Bütün bina stokunda hesaplanan yaklaşık 426 milyar dolarlık yıllık kaybın yüzde 53'ü, yani 228 milyar doları konutlarla ilişkili.</p>

<p>Ülkelerin bildirdiği geçmiş kayıplar ile modelin geleceğe dönük ortalama tahmini aynı veri değil. Birincisi gerçekleşmiş olay kayıtlarına, ikincisi tehlike, maruziyet ve kırılganlık varsayımlarına dayanıyor. İki gösterge de evlerin afet ekonomisindeki ağırlığını farklı açılardan görünür kılıyor.</p>

<h2>Dayanıklılık evde nasıl başlıyor?</h2>

<p>UNDRR, riskin yalnız acil durum çantası hazırlamakla azaltılamayacağını vurguluyor. Konutun nerede inşa edildiği, yapı standardı, drenaj ve altyapı, erken uyarının anlaşılır biçimde ulaşması, sigorta ve sosyal koruma seçenekleri ile afet sonrası onarım finansmanı birlikte ele alınmalı. Ülke verilerinde afetlerden etkilendiği bildirilen insanların yaklaşık yarısının evinin hasar gördüğü veya yıkıldığı belirtiliyor.</p>

<p>2015'te kabul edilen Sendai Çerçevesi'nden bu yana afet kaynaklı ölüm oranlarını azaltmada ilerleme kaydedildi; ancak etkilenen kişi sayısı ve ekonomik maliyet aynı ölçüde düşmedi. Bu nedenle kamu yatırımlarının yalnız afet sonrası yeniden yapım yerine riskli yapı stokunun önceden güçlendirilmesine yönelmesi isteniyor.</p>

<p>228 milyar dolarlık tahmin her ülkenin payını ya da tek tek hanelerin karşılaşacağı zararı göstermiyor. Yerel tehlike haritaları, bina yaşı, gelir ve kamu hizmetlerine erişim gerçek riski değiştiriyor. İklim gözlemlerinin risk değerlendirmesine nasıl veri sağladığına ilişkin başka bir örnek için <a href="/haber/antarktika-deniz-buzu-2026-maksimumu">Antarktika deniz buzu değerlendirmesine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler, UNDRR temsilcisinin 13 Ekim 2026 tarihli <a href="https://transcripts.un.org/en/briefing/geneva/2026-10-13" target="_blank" rel="noopener noreferrer">Birleşmiş Milletler Cenevre basın bilgilendirmesinde</a> paylaştığı ülke kayıtları ve küresel risk modellemesi temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir afet bölgesi, konut projesi veya mühendislik planını göstermez.</p>
    `,
  }),
  editorial({
    slug: "dso-pandemi-24-saat-hedefi",
    title: "DSÖ Yeni Salgınları 24 Saat İçinde Saptama Hedefi Koydu",
    excerpt: "DSÖ Pandemi Merkezi'nin 2030 stratejisi, ülkelerin yeni sağlık tehditlerini ortaya çıktıktan sonra 24 saat içinde saptayıp anlamasını ortak hedef olarak belirliyor.",
    category: "Dünya",
    published_at: "2026-10-13T09:07:00+03:00",
    cover_image: "/editorial/2026-10-13/dso-pandemi-24-saat-hedefi.webp",
    original_source_url: "https://www.who.int/news/item/12-10-2026-who-pandemic-hub-sets-ambitious-goal-to-detect-new-outbreaks-within-24-hours",
    content: `
<p>Dünya Sağlık Örgütü, Pandemi ve Salgın İstihbaratı Merkezi için 2026–2030 stratejisini 12 Ekim'de Berlin'de açıkladı. Planın en dikkat çekici hedefi, her ülkenin yeni ortaya çıkan sağlık tehditlerini 2030'a kadar ilk 24 saat içinde saptayıp anlamlandırabilecek kapasiteye ulaşması. Buradaki 24 saat, bir salgının tamamen kontrol altına alınacağı süre değil; ilk sinyalin güvenilir biçimde tanınması ve karar verecek kurumlara aktarılması için belirlenen ortak bir yön.</p>

<h2>Sinyal nasıl bulunacak?</h2>

<p>Strateji, açık kaynaklardan salgın istihbaratı, genom dizileme, veri modelleme ve ülkeler arası gözetim ağlarını birlikte ele alıyor. EIOS adlı sistem her gün kamuya açık binlerce kaynağı tarıyor; DSÖ'ye göre bu ağ 125'ten fazla üye devlet ve 30 bölgesel ya da uluslararası kuruluş tarafından kullanılıyor. Uluslararası Patojen Gözetim Ağı ise yeni etkenleri tanımlamak için genomik ve biyoinformatik kapasitesini güçlendirmeyi amaçlıyor.</p>

<p>Merkezin 2021'den bu yana 160 üye devlet ve 190 ortak kuruluşla çalıştığı belirtiliyor. Yeni dönemde yalnız daha fazla veri toplamak hedeflenmiyor. Verinin güvenli biçimde paylaşılması, farklı kaynakların aynı tablo içinde değerlendirilmesi ve analizlerin sahadaki karara dönüşmesi de stratejinin parçası. Modellemede çalışan iki binden fazla uzmanın gerektiğinde hızla bir araya getirilebildiği Collaboratory ağı bu bağlantıyı destekliyor.</p>

<h2>Hız tek başına neden yetmez?</h2>

<p>Erken uyarı, test kapasitesi, yerel laboratuvar, eğitimli insan kaynağı ve açık iletişim olmadan etkili bir müdahaleye dönüşemez. Yapay zekâ çok sayıda sinyali ayıklamaya yardımcı olabilir; fakat yanlış alarm, veri kalitesi, mahremiyet ve ülkeler arasındaki kapasite farkları insan denetimini zorunlu kılıyor. DSÖ de hedefin sürdürülebilir yatırım, güvenilir ortaklıklar ve sektörler arası işbirliği gerektirdiğini vurguluyor.</p>

<p>Bu strateji yeni bir hastalık duyurusu ya da kişisel sağlık uyarısı değil; kamu sağlığı kurumlarının hazırlık kapasitesi için beş yıllık çalışma çerçevesi. Benzer küresel hazırlık kararlarının siyasi boyutu için <a href="/haber/dunya-yeni-pandemilere-hazirlik-taahhudunu-yeniledi">pandemi hazırlık taahhüdü yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 12 Ekim 2026 tarihli <a href="https://www.who.int/news/item/12-10-2026-who-pandemic-hub-sets-ambitious-goal-to-detect-new-outbreaks-within-24-hours" target="_blank" rel="noopener noreferrer">duyurusu</a> ve 10 Ekim tarihli <a href="https://www.who.int/publications/i/item/B09930" target="_blank" rel="noopener noreferrer">2026–2030 strateji belgesi</a> karşılaştırılarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir salgın merkezi, vaka haritası veya erken uyarı ekranını göstermez.</p>
    `,
  }),
  editorial({
    slug: "antarktika-deniz-buzu-2026-maksimumu",
    title: "Antarktika Deniz Buzu 2026'da Üçüncü En Düşük Maksimuma Ulaştı",
    excerpt: "NASA ve NSIDC ölçümleri, Antarktika çevresindeki deniz buzunun 14 Eylül'de 17,59 milyon kilometrekareyle uydu kayıtlarının üçüncü en düşük kış maksimumuna ulaştığını gösteriyor.",
    category: "Dünya",
    published_at: "2026-10-13T09:06:00+03:00",
    cover_image: "/editorial/2026-10-13/antarktika-deniz-buzu-maksimumu.webp",
    original_source_url: "https://science.nasa.gov/earth/earth-observatory/antarctic-sea-ice-grows-to-its-2026-maximum/",
    content: `
<p>Antarktika çevresindeki deniz buzu, 2026 kışındaki en geniş alanına 14 Eylül'de ulaştı. NASA Earth Observatory'nin 12 Ekim'de yayımladığı değerlendirmeye göre buzun kapladığı alan 17,59 milyon kilometrekare olarak ölçüldü. Bu değer, 1978 sonunda başlayan kesintisiz uydu kaydındaki üçüncü en düşük yıllık maksimum.</p>

<h2>Maksimum neyi anlatıyor?</h2>

<p>Güney Yarımküre'de deniz buzu genellikle kış sonunda, eylül çevresinde en geniş alanına ulaşıyor; şubat yakınlarında ise yıllık minimumuna çekiliyor. Antarktika bir okyanusla çevrili kıta olduğu için buz kuzeye doğru geniş bir alana yayılabiliyor. Buna karşılık daha sıcak enlemlere uzanan ince dış kesimler rüzgâr ve hava koşullarına hızla tepki veriyor.</p>

<p>Bilim insanları “deniz buzu alanı” hesabında buz yoğunluğunun en az yüzde 15 olduğu bölgeleri sayıyor. Pasif mikrodalga sensörleri, Dünya'nın doğal olarak yaydığı mikrodalga enerjisini ölçüyor; deniz buzu açık sudan farklı bir sinyal verdiği için bulutların arasından da düzenli izleme yapılabiliyor. 2025'ten beri bu kayıt dizisinde Japonya'nın GCOM-W uydusundaki AMSR2 aygıtının verileri kullanılıyor.</p>

<h2>Tek bir yıl uzun dönemli sonucu belirler mi?</h2>

<p>Hayır. Antarktika deniz buzu yıldan yıla güçlü dalgalanmalar gösterebiliyor. 1979–2014 arasında toplam kapsam yaklaşık on yılda yüzde 1 arttı; 2012–2014 döneminde art arda rekor yüksek kış maksimumları görüldü. 2016'dan sonra belirgin düşüşler başladı ve son yıllarda bazı küçük toparlanmalar olsa da buz kapsamı genel olarak normalin altında kaldı. Hem en düşük minimum hem de en düşük maksimum 2023'te kaydedildi.</p>

<p>Bu nedenle 2026 sonucu tek başına kalıcı bir eğilimin kanıtı sayılmıyor. Ancak üçüncü en düşük maksimum olması, ölçüm dizisinin ve bölgesel rüzgâr, sıcaklık ve okyanus koşullarının yakından izlenmesini gerektiriyor. Kuzey kutbundaki aynı yıllık döngünün diğer ucu için <a href="/haber/arktik-deniz-buzu-2026-minimumu">2026 Arktik deniz buzu minimumu yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA Earth Observatory'nin 12 Ekim 2026 tarihli <a href="https://science.nasa.gov/earth/earth-observatory/antarctic-sea-ice-grows-to-its-2026-maximum/" target="_blank" rel="noopener noreferrer">güncel değerlendirmesi</a> ve Ulusal Kar ve Buz Veri Merkezi'nin <a href="https://nsidc.org/news-analyses/news-stories/arctic-sea-ice-has-reached-minimum-extent-2026-antarctic-sea-ice-maximum-most-likely-reached-well" target="_blank" rel="noopener noreferrer">17,59 milyon kilometrekarelik ölçüm duyurusu</a> karşılaştırılarak derlenmiştir. Kapak temsili bir editoryal görseldir; gerçek uydu ölçümü, harita veya bilimsel veri ürünü değildir.</p>
    `,
  }),
  editorial({
    slug: "iss-crs35-saglik-arastirmalari",
    title: "ISS'ye Beyin Modelleri, Bitkiler ve Dirençli Bakteri Deneyleri Gidiyor",
    excerpt: "NASA'nın SpaceX CRS-35 kargo görevi, insan beyni modellerinden hastalıklı bitkilere ve antibiyotik dirençli bakterilere uzanan dört biyoloji araştırmasını uzay istasyonuna taşıyacak.",
    category: "Bilim & Uzay",
    published_at: "2026-10-13T09:05:00+03:00",
    cover_image: "/editorial/2026-10-13/iss-crs35-saglik-arastirmalari.webp",
    original_source_url: "https://science.nasa.gov/missions/station/nasas-spacex-crs-35-mission-to-launch-health-research/",
    content: `
<p>SpaceX'in NASA için düzenlediği 35'inci ticari ikmal görevi, Uluslararası Uzay İstasyonu'na dört yeni biyoloji araştırması taşıyacak. NASA'nın 12 Ekim'de açıkladığı paket; laboratuvarda yetiştirilen küçük insan beyni modellerini, hastalık bulaştırılmış bitkileri, hızlı biyobelirteç ölçüm cihazını ve antibiyotik dirençli bakterileri inceleyen deneyleri bir araya getiriyor.</p>

<h2>Küçük beyin modelleri neyi sınayacak?</h2>

<p>Laboratuvarda hücrelerden geliştirilen üç boyutlu beyin dokusu modelleri istasyonda beş hafta kalacak. Araştırmacılar uzaya giden örnekleri Dünya'da tutulan eş örneklerle karşılaştırarak kısa süreli mikro yerçekiminin hücresel düzeyde hangi değişikliklerle ilişkili olduğunu inceleyecek. Bunlar tam bir insan beynini taklit etmiyor ve deney henüz bir tedavi sonucu sunmuyor; amaç, uzun görevlerde beyin sağlığına yönelik riskleri daha iyi tanımlayacak veri üretmek.</p>

<h2>Bitkiler ve hızlı analiz cihazı</h2>

<p>Başka bir deney, hastalık yapan bir mantarın bitkilerde mikro yerçekimi altında daha hızlı veya daha ağır ilerleyip ilerlemediğini araştıracak. Uzayda ve Dünya'da yetiştirilen örneklerin moleküler ve yapısal değişimleri karşılaştırılacak. Elde edilecek sonuçlar hem gelecekteki uzay tarımı hem de Dünya'da hastalığa daha dayanıklı ürünlerin geliştirilmesi için yeni sorular oluşturabilir.</p>

<p>Paket ayrıca kompakt bir mikroplaka okuyucusunun ilk istasyon testini içeriyor. Cihaz antikor, antijen ve protein gibi biyobelirteçleri yörüngede ölçebilirse numunelerin Dünya'ya dönmesini beklemeden hızlı analiz yapılabilecek. Bu, ikmalin daha zor olduğu uzak görevlerde enfeksiyon ve başka sağlık sorunlarına erken yanıt için teknik bir adım olabilir.</p>

<h2>Dirençli bakteriler neden izleniyor?</h2>

<p>GEARS araştırması istasyon yüzeylerinden düzenli örnek alarak antibiyotik dirençli mikroorganizmaların mikro yerçekiminde nasıl hayatta kaldığını ve değiştiğini izliyor. Dördüncü ve planlanan son istasyon dönemi, önceki örneklerle daha uzun karşılaştırma yapmayı hedefliyor. Bulguların astronot güvenliğine katkı sunması ve Dünya'daki direnç araştırmalarına ipucu vermesi bekleniyor; ancak sonuç çıkmadan sağlık etkisi ilan edilemez.</p>

<p>Uzayda tanı araçlarının başka bir örneği için <a href="/haber/iss-yapay-zeka-destekli-ultrason-deneyi">yapay zekâ destekli ultrason deneyine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 12 Ekim 2026 tarihli <a href="https://science.nasa.gov/missions/station/nasas-spacex-crs-35-mission-to-launch-health-research/" target="_blank" rel="noopener noreferrer">CRS-35 araştırma özeti</a>, kurumun <a href="https://science.nasa.gov/biological-physical/precision-health/" target="_blank" rel="noopener noreferrer">Precision Health programı</a> ve <a href="https://science.nasa.gov/biological-physical/investigations/gears-genomic-enumeration-of-antibiotic-resistance-in-space/" target="_blank" rel="noopener noreferrer">GEARS deney sayfası</a> karşılaştırılarak derlenmiştir. Kapak temsili bilimsel görselleştirmedir; gerçek istasyon içi, deney donanımı veya görev fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "dso-toplum-temelli-ruh-sagligi",
    title: "DSÖ Ruh Sağlığı Bakımında Toplum Temelli Modele Geçiş İstiyor",
    excerpt: "DSÖ'nün yeni rehberi, uzun süreli psikiyatri hastanesi yatışlarına dayanan modelden; barınma, sosyal destek ve süreklilik içeren toplum temelli bakıma geçiş için somut adımlar sunuyor.",
    category: "Yaşam",
    published_at: "2026-10-10T09:07:00+03:00",
    cover_image: "/editorial/2026-10-10/toplum-temelli-ruh-sagligi.webp",
    original_source_url: "https://www.who.int/news/item/09-10-2026-who-urges-shift-from-institutional-to-community-based-mental-health-care",
    content: `
<p>Dünya Sağlık Örgütü, 9 Ekim'de yayımladığı yeni rehberle ruh sağlığı bakımının uzun süreli kurum yatışlarından toplum içinde, kişinin haklarını ve tercihlerini koruyan hizmetlere kaydırılmasını istedi. Rehber özellikle psikiyatri hastanelerinde altı ay veya daha uzun kalan yetişkinlerin güvenli biçimde topluma dönmesini ele alıyor.</p>

<h2>Neden yalnız hastane yatağını azaltmak yetmiyor?</h2>

<p>DSÖ'ye göre bildirilen ülkelerin yalnız yüzde 9'u toplum temelli ruh sağlığı bakımına tam geçiş yapmış durumda; yüzde 53'ü reformun erken aşamasında. Psikiyatri hastanelerine kabul edilen kişilerin yüzde 28'inden fazlası altı aydan uzun kalıyor. Kurumdan çıkarma süreci yalnız yatak sayısını azaltır, fakat barınma, sağlık hizmeti, gelir desteği ve sosyal bağlar kurulmazsa kişi başka bir güvensizlik döngüsüne girebilir.</p>

<p>Yeni çerçeve bu nedenle politikayı, finansmanı ve hizmet tasarımını birlikte ele alıyor. Hastane başvurularını ve uzun yatışları azaltmak; kurum içindeki uygulamaları hak temelli hale getirmek; taburculuk sonrası bakımın kesilmemesini sağlamak üç ana çalışma alanı. Uygulama ise planlama, hazırlık ve hizmet sunumu aşamalarına ayrılıyor.</p>

<h2>Toplum temelli bakım neyi kapsıyor?</h2>

<p>Model, kişinin yalnız klinik randevuya ulaşmasını değil; uygun barınma, genel sağlık hizmeti, eğitim ve istihdam fırsatları, aile desteği ve günlük yaşama katılımı da kapsıyor. Hastaneler, yerel yönetimler, sosyal hizmetler, çalışanlar, aileler ve ruh sağlığı hizmetini bizzat deneyimlemiş kişiler arasında koordinasyon gerekiyor. DSÖ, bu kişilerin hizmet tasarımında danışılan değil karar süreçlerine katılan ortaklar olması gerektiğini vurguluyor.</p>

<p>Rehber, her ülkede aynı takvimin uygulanacağını söylemiyor. Mevzuat, bütçe, insan kaynağı ve yerel destek ağı farklı olduğu için geçişin kademeli, izlenebilir ve kişi güvenliğini koruyacak biçimde yürütülmesi gerekiyor. Başarı yalnız taburcu edilen kişi sayısıyla değil; yeniden yatış, barınma sürekliliği, hizmete erişim ve kişinin toplumsal yaşama katılımıyla birlikte ölçülmeli. Okul ortamında erken destek ve rol sınırlarını ele alan tamamlayıcı bir örnek için <a href="/haber/okullarda-ruh-sagligi-icin-ogretmen-rehberi">öğretmenler için ruh sağlığı rehberi yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 9 Ekim 2026 tarihli <a href="https://www.who.int/news/item/09-10-2026-who-urges-shift-from-institutional-to-community-based-mental-health-care" target="_blank" rel="noopener noreferrer">duyurusu</a> ve aynı gün yayımlanan <a href="https://www.who.int/publications/i/item/9789240124134" target="_blank" rel="noopener noreferrer">146 sayfalık uygulama rehberi</a> karşılaştırılarak derlenmiştir. Bu yazı kişisel tıbbi tavsiye değildir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir hasta, bakım ekibi veya sağlık kuruluşunu göstermez.</p>
    `,
  }),
  editorial({
    slug: "nairobi-sozlesmesi-cop12-okyanus-kararlari",
    title: "Nairobi Sözleşmesi COP12'de Okyanuslar İçin 15 Karar Aldı",
    excerpt: "Batı Hint Okyanusu'na kıyısı olan taraflar, COP12'de plastik kirliliği, kritik habitatlar, deniz planlaması ve mavi finansman için 15 bölgesel karar üzerinde uzlaştı.",
    category: "Dünya",
    published_at: "2026-10-10T09:06:00+03:00",
    cover_image: "/editorial/2026-10-10/nairobi-sozlesmesi-cop12.webp",
    original_source_url: "https://www.unep.org/news-and-stories/press-release/nairobi-convention-marks-40-years-cop12-charts-future-ocean",
    content: `
<p>Batı Hint Okyanusu'nun korunmasına yönelik Nairobi Sözleşmesi'nin 12. Taraflar Konferansı, 9 Ekim'de Darüsselam'da 15 kararla sona erdi. Birleşmiş Milletler Çevre Programı'nın duyurusuna göre toplantı, sözleşmenin 40. yılında deniz biyolojik çeşitliliği, kirlilik, okyanus yönetimi ve mavi ekonomi başlıklarını aynı bölgesel çerçevede topladı.</p>

<h2>Masada hangi ülkeler vardı?</h2>

<p>Sözleşmenin on tarafı Komorlar, Fransa, Kenya, Madagaskar, Mauritius, Mozambik, Seyşeller, Somali, Güney Afrika ve Tanzanya. Konferansa kamu kurumlarının yanında araştırmacılar, sivil toplum, yerel topluluklar, gençler ve özel sektör temsilcileri de katıldı. UNEP, 2024'teki önceki konferansta yaklaşık 200 olan katılımcı sayısının bu kez 1.600'ü aştığını bildiriyor.</p>

<p>Taraflar 2025–2035 Entegre Çalışma Programı'nı ilerletme; ekosistem izlemesini, bilim-politika bağını ve bilgi sistemlerini güçlendirme kararı aldı. Deniz mekânsal planlaması, ülkelerin balıkçılık, ulaşım, enerji ve koruma alanları gibi farklı kullanımları aynı harita ve kurallar içinde değerlendirmesine yardım ediyor.</p>

<h2>15 kararın somut başlıkları neler?</h2>

<p>Paket, plastik kirliliğine karşı bölgesel strateji; mangrov, deniz çayırı ve mercan resiflerinin korunması; büyük deniz kirliliği olayları için ortak acil durum planı ve karadan denize taşınan kirliliğin azaltılması gibi alanları kapsıyor. Taraflar ayrıca ulusal yetki alanlarının dışındaki biyolojik çeşitliliği düzenleyen BBNJ Anlaşması'nın uygulanmasına bölgesel hazırlık çağrısı yaptı.</p>

<p>Ekonomik tarafta okyanus muhasebesi, mavi finansman ve kadınlar ile gençleri kapsayan yatırımlar öne çıkıyor. Okyanus muhasebesi, deniz ve kıyı ekosistemlerinin ekonomik faaliyetlerle ilişkisini ortak göstergelerle izlemeyi amaçlıyor. Mavi finansman ise koruma, iklim direnci ve sürdürülebilir geçim projelerine kaynak sağlamaya odaklanıyor.</p>

<p>Karar sayısı tek başına deniz sağlığındaki iyileşmeyi göstermiyor. Uygulama bütçesi, ortak ölçüm yöntemleri, düzenli veri paylaşımı ve kıyı topluluklarının kazancı izlenmeden sonuç değerlendirmesi yapılamaz. Bölgesel anlaşmanın gücü, ülkeler arasında dolaşan kirlilik ve paylaşılan ekosistemler için aynı hedefleri kurabilmesinde; zorluğu ise kararları ulusal uygulamaya dönüştürmesinde. Denizlerdeki uzun dönemli değişimi uydu verileriyle ele alan başka bir örnek için <a href="/haber/arktik-deniz-buzu-2026-minimumu">2026 Arktik deniz buzu yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNEP'in 9 Ekim 2026 tarihli <a href="https://www.unep.org/news-and-stories/press-release/nairobi-convention-marks-40-years-cop12-charts-future-ocean" target="_blank" rel="noopener noreferrer">COP12 sonuç duyurusu</a> ve <a href="https://www.unep.org/events/conference/twelfth-conference-parties-nairobi-convention-cop-12" target="_blank" rel="noopener noreferrer">konferans belgeleri</a> karşılaştırılarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek toplantı fotoğrafı veya bilimsel harita değildir.</p>
    `,
  }),
  editorial({
    slug: "nasa-sspicy-otonom-uydu-inceleme",
    title: "NASA'nın SSPICY Görevi Çalışmayan Uyduları Yakından İnceleyecek",
    excerpt: "Çamaşır makinesi büyüklüğündeki Otter aracı, 2027 başında dört kullanım dışı uzay nesnesine otonom yaklaşarak gelecekteki yörünge onarım ve enkaz azaltma görevleri için teknoloji sınayacak.",
    category: "Teknoloji",
    published_at: "2026-10-10T09:05:00+03:00",
    cover_image: "/editorial/2026-10-10/sspicy-uydu-inceleme.webp",
    original_source_url: "https://www.nasa.gov/centers-and-facilities/ames/nasas-sspicy-mission-to-demonstrate-in-space-inspection-technologies/",
    content: `
<p>NASA destekli SSPICY teknoloji gösterimi, kullanım dışı uydulara ve roket gövdelerine otonom biçimde yaklaşarak gelecekteki yörünge bakım görevleri için veri toplayacak. Görevin Otter adlı uzay aracı 1 Ekim'de Kaliforniya'daki Vandenberg Uzay Kuvvetleri Üssü'nden fırlatıldı; yakın incelemelerin 2027'nin başında başlaması planlanıyor.</p>

<h2>Otter neyi sınayacak?</h2>

<p>Açılımı Küçük Uzay Aracı İtki ve İnceleme Yeteneği olan SSPICY, alçak Dünya yörüngesindeki ABD kökenli dört kullanım dışı nesneye kadar yaklaşacak. Yaklaşma sırasında yer kontrolünden sınırlı komut alacak; bilgisayarlı görü, sensörler ve otonom yönlendirme yazılımı aracın hedefe göre gerçek zamanlı rota kararları vermesini sağlayacak.</p>

<p>Çamaşır makinesi büyüklüğündeki araç, her hedefin dönüş hızını, yönelimini ve yüzey durumunu gözlemleyecek. Elektrikli itki sistemi farklı yörüngeler arasında ilerlemeye yardım edecek. Eklemli robotik kol ise iticilerin hassas manevra için farklı yönlere çevrilmesini sınayacak. NASA, bu bileşenlerin ilk kez aynı entegre sistem içinde deneneceğini belirtiyor.</p>

<h2>Bu bir enkaz toplama görevi mi?</h2>

<p>Hayır. Otter bu gösterimde uydulara dokunmayacak veya kenetlenmeyecek. Amaç, ileride arızalı bir uzay aracını incelemek, onarmak ya da güvenli biçimde atmosfere yönlendirmek için gereken yaklaşma teknolojilerini doğrulamak. Yörüngedeki roket gövdeleri ve hizmet dışı uydular çarpışabilir veya parçalanabilir; oluşan yeni parçalar başka görevler için riski büyütebilir.</p>

<p>Tek bir teknoloji gösterimi uzay enkazı sorununu çözmez. Yeni enkaz oluşumunu önleyen tasarım ve işletme kuralları, çarpışmadan kaçınma manevraları, güvenilir yörünge takibi ve görev sonunda bertaraf planları da gerekli. Yakın uçuşta hedefin dönüşünün doğru ölçülmesi özellikle önemli; kontrolsüz dönen bir nesneye güvenli yaklaşmak, çalışan ve yönelimini koruyan bir uyduya yaklaşmaktan daha karmaşık.</p>

<p>SSPICY'nin katkısı, hedefin durumunu yakından ve az yer müdahalesiyle ölçmenin mümkün olup olmadığını göstermesi. Deneme başarılı olursa elde edilen yöntemler gelecekte farklı üreticilerin servis araçlarına aktarılabilir; ancak NASA duyurusu bu aşamada onarım veya enkaz kaldırma hizmetinin hazır olduğunu söylemiyor. Uydu sinyallerinin sahada nasıl sınandığına ilişkin başka bir teknoloji örneği için <a href="/haber/jammertest-gps-spoofing-ve-sinyal-dogrulama">Jammertest ve Galileo yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 8 Ekim'de yayımlayıp 9 Ekim 2026'da güncellediği <a href="https://www.nasa.gov/centers-and-facilities/ames/nasas-sspicy-mission-to-demonstrate-in-space-inspection-technologies/" target="_blank" rel="noopener noreferrer">SSPICY görev açıklaması</a> ve NASA'nın <a href="https://orbitaldebris.jsc.nasa.gov/mitigation/" target="_blank" rel="noopener noreferrer">yörünge enkazını azaltma bilgi sayfası</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bilimsel görselleştirmedir; gerçek uzay aracı, hedef uydu veya görev fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "gebelikte-yuksek-tansiyon-2035-yol-haritasi",
    title: "Gebelikte Yüksek Tansiyona Karşı 2035 Yol Haritası Ne Değiştiriyor?",
    excerpt: "DSÖ'nün yeni küresel yol haritası, gebelikte hipertansiyon ve preeklampsi kaynaklı önlenebilir kayıpları azaltmak için tanı, ilaç erişimi, sevk ve araştırmayı aynı planda topluyor.",
    category: "Yaşam",
    published_at: "2026-10-09T09:07:00+03:00",
    cover_image: "/editorial/2026-10-09/gebelikte-yuksek-tansiyon-yol-haritasi.webp",
    original_source_url: "https://www.who.int/news/item/08-10-2026-new-global-roadmap-launched-to-tackle-hypertension-in-pregnancy-a-leading-cause-of-maternal-and-newborn-deaths",
    content: `
<p>Dünya Sağlık Örgütü ve ortakları, gebelikte hipertansif bozuklukların yol açtığı önlenebilir anne ve yenidoğan kayıplarını azaltmak için 2026–2035 dönemini kapsayan küresel bir yol haritası başlattı. 8 Ekim'de duyurulan plan, yalnız yeni tedavi araştırmalarına değil; erken tanı, temel ilaçlara erişim, eğitimli sağlık çalışanı ve zamanında sevk zincirine birlikte odaklanıyor.</p>

<h2>Sorunun ölçeği ne?</h2>

<p>DSÖ'ye göre hipertansif bozukluklar dünya genelindeki gebeliklerin yaklaşık yüzde 10–15'ini etkiliyor. Küresel anne ölümlerinin yaklaşık yüzde 16'sıyla ilişkilendiriliyor; yılda tahminen 42 bin anne ölümü ile 500 binden fazla ölü doğum ve yenidoğan ölümüne katkıda bulunuyor. Preeklampsi genellikle gebeliğin 20. haftasından sonra ortaya çıkan yüksek tansiyon ve başka organ etkileriyle seyrediyor; eklampsiye ilerlediğinde nöbetlere ve yaşamı tehdit eden komplikasyonlara yol açabiliyor.</p>

<p>Risk her ülkede eşit değil. Kan basıncı ölçümü, idrarda protein testi, gerekli ilaçlar, uzman değerlendirmesi ve acil doğum hizmetlerine erişim zayıf olduğunda sonuçlar ağırlaşabiliyor. Yoksulluk, insani krizler ve coğrafi uzaklık da bakım gecikmesini artırıyor.</p>

<h2>Yol haritası hangi alanları birleştiriyor?</h2>

<p>Plan beş çalışma alanı tanımlıyor: araştırma ve yenilik, klinik standartlar, sağlık ürünlerine erişim, uygulama ile savunuculuk ve hesap verebilirlik. Mayıs 2026'daki küresel zirvede 140'tan fazla ortak, tanı ve tedaviyi geliştirmek için 20 öncelikli araştırma sorusu belirledi. DSÖ, tanı araçlarında ilerleme görülürken preeklampsiyi önlemek veya tedavi etmek üzere özel olarak geliştirilip onaylanmış ilaç sayısının sınırlı kaldığını vurguluyor.</p>

<p>Bu yol haritası kişisel tedavi talimatı değil; ülkeler, araştırmacılar ve sağlık sistemleri için ortak yatırım ve uygulama çerçevesi. Gebelikte şiddetli baş ağrısı, görme değişikliği, üst karın ağrısı, ani şişlik veya yüksek tansiyon gibi belirtiler tıbbi değerlendirme gerektirir. Küresel sağlık politikalarının veriye nasıl çevrildiğine ilişkin başka bir örnek için <a href="/haber/dso-kuresel-saglik-tahminleri-2023">DSÖ sağlık tahminleri yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 8 Ekim 2026 tarihli <a href="https://www.who.int/news/item/08-10-2026-new-global-roadmap-launched-to-tackle-hypertension-in-pregnancy-a-leading-cause-of-maternal-and-newborn-deaths" target="_blank" rel="noopener noreferrer">yol haritası duyurusu</a>, 7 Ekim tarihli <a href="https://www.who.int/publications/i/item/9789240125483" target="_blank" rel="noopener noreferrer">küresel rapor</a> ve güncel <a href="https://www.who.int/news-room/fact-sheets/detail/pre-eclampsia" target="_blank" rel="noopener noreferrer">preeklampsi bilgi notu</a> karşılaştırılarak derlenmiştir. Bu yazı tıbbi tavsiye değildir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir hasta veya klinik görüşmesini göstermez.</p>
    `,
  }),
  editorial({
    slug: "minamata-sozlesmesi-civa-kirliligi",
    title: "Cıva Kirliliğine Karşı Minamata Sözleşmesi 13 Yılda Ne Sağladı?",
    excerpt: "UNEP'in güncel değerlendirmesi, Minamata Sözleşmesi ile cıva ticareti ve kullanımındaki sınırlamaların ilerlediğini; madencilik ve ürünlerdeki risklerin ise sürdüğünü gösteriyor.",
    category: "Dünya",
    published_at: "2026-10-09T09:06:00+03:00",
    cover_image: "/editorial/2026-10-09/minamata-civa-kirliligi.webp",
    original_source_url: "https://www.unep.org/news-and-stories/story/mercury-has-long-sickened-and-killed-could-tide-finally-be-turning",
    content: `
<p>Cıva doğal olarak bulunan bir element olsa da sinir sistemi için güçlü bir toksin. Birleşmiş Milletler Çevre Programı'nın 8 Ekim'de yayımladığı değerlendirme, 10 Ekim 2013'te kabul edilen Minamata Sözleşmesi'nin küresel cıva ticareti ve kullanımını sınırlamada ilerleme sağladığını, ancak riskin ortadan kalkmadığını anlatıyor.</p>

<h2>Minamata neden bir dönüm noktası oldu?</h2>

<p>1950'lerde Japonya'nın Minamata kentindeki bir kimya tesisinden denize bırakılan cıva, balıklarda birikti ve bu balıkları tüketen binlerce kişinin ciddi biçimde hastalanmasına yol açtı. Hareket kaybı, görme alanında daralma ve başka nörolojik etkilerle anılan Minamata hastalığı, endüstriyel kirliliğin gıda zinciri boyunca nasıl büyüyebildiğini gösteren en ağır örneklerden biri oldu.</p>

<p>UNEP'in 2002 tarihli Küresel Cıva Değerlendirmesi, sanayi devriminden bu yana seviyelerin yükseldiğini ve elementin hava, su ve canlılar arasında dolaştığını ortaya koydu. Bu çalışma, hükümetler ve sivil toplumun katıldığı bir ortaklığa; ardından 2010'da başlayan bağlayıcı sözleşme görüşmelerine zemin hazırladı. Sözleşme 2017'de yürürlüğe girdi ve bugün 153'ten fazla ülke taraf.</p>

<h2>İlerleme nerede, açık nerede?</h2>

<p>UNEP'e göre cıva ticareti yavaşladı, cıva içeren bazı kozmetiklere yönelik yasak yürürlüğe girdi ve cıvalı floresan lambalar aşamalı olarak kullanımdan kaldırılıyor. Bazı küçük ölçekli altın madenleri de altını cevherden ayırmak için daha az toksik yöntemlere geçiyor. Bu adımlar, ürün standardı, ticaret kuralı ve yerel uygulama birlikte çalıştığında maruziyet kaynaklarının azaltılabileceğini gösteriyor.</p>

<p>Buna karşılık cıva hâlâ küçük ölçekli altın madenciliğinde, bazı ürünlerde ve çevredeki eski kirlilik birikimlerinde bulunuyor. Bir yasağın kabul edilmesi, denetim, güvenli atık yönetimi ve çalışanların korunması olmadan maruziyetin bittiğini kanıtlamıyor. Cıvanın çevrede uzun süre dolaşabilmesi, kaynağı azaltmanın yanında kirlenmiş alanların izlenmesini ve balık tüketimine ilişkin yerel sağlık uyarılarının sürdürülmesini de gerekli kılıyor. Su ve sağlık altyapısının başka bir küresel boyutu için <a href="/haber/dso-2025-su-sanitasyon-hijyen-raporu">temiz su ve sanitasyon açığı yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNEP'in 8 Ekim 2026 tarihli <a href="https://www.unep.org/news-and-stories/story/mercury-has-long-sickened-and-killed-could-tide-finally-be-turning" target="_blank" rel="noopener noreferrer">Minamata Sözleşmesi değerlendirmesinden</a> derlenmiştir. Tarihsel olay ile güncel sözleşme ilerlemesi ayrı bağlamlarda aktarılmıştır. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek bir maden, ürün, kirlilik vakası veya laboratuvar fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "spherex-kahverengi-cuce-atmosferleri",
    title: "SPHEREx Kahverengi Cücelerin Atmosferlerinde Dört Molekülü İzledi",
    excerpt: "NASA'nın SPHEREx teleskobu, 37 yakın kahverengi cücenin tayfında su, karbondioksit, karbonmonoksit ve metan izlerini karşılaştırarak bulutlu atmosferlerin çeşitliliğini gösterdi.",
    category: "Bilim & Uzay",
    published_at: "2026-10-09T09:05:00+03:00",
    cover_image: "/editorial/2026-10-09/spherex-kahverengi-cuceler.webp",
    original_source_url: "https://www.nasa.gov/missions/spherex/nasas-spherex-telescope-sees-menagerie-of-brown-dwarfs/",
    content: `
<p>Yıldız gibi oluşup yıldız kadar ağır olmayan kahverengi cüceler, gökbilimcilere dev gezegenlerle yıldızlar arasındaki sınırı inceleme fırsatı veriyor. NASA'nın 8 Ekim'de duyurduğu çalışma, SPHEREx uzay teleskobunun 37 yakın kahverengi cüceyi geniş bir sıcaklık aralığında inceleyerek atmosferlerindeki dört temel molekülün izini çıkardığını gösteriyor.</p>

<h2>Kahverengi cüce nedir?</h2>

<p>Bu cisimler yıldızlar gibi çöken gaz bulutlarından oluşuyor, ancak çekirdeklerinde sürekli hidrojen füzyonunu başlatacak kütleye ulaşamıyor. Çoğu bir yıldızın çevresinde dönmek yerine uzayda tek başına hareket ediyor ve içeriden kalan ısıyla parlıyor. Bu özellikleri onları hem yıldız oluşumunu hem de Jüpiter benzeri gaz dünyalarının atmosferlerini anlamak için değerli kılıyor.</p>

<p>Araştırma ekibi, yaklaşık 2.200 dereceden eksi 20 santigrat dereceye uzanan sıcaklıklardaki 37 cismi karşılaştırdı. SPHEREx görünür kırmızının en uç bölümünden kızılötesine kadar 102 farklı renk bandında parlaklık ölçüyor. Oluşan tayflarda su, karbondioksit, karbonmonoksit ve metan moleküllerinin ışığı emdiği karakteristik desenler görüldü.</p>

<h2>Neden uzaydan bakmak gerekiyor?</h2>

<p>Dünya atmosferindeki su buharı, araştırmacıların ihtiyaç duyduğu bazı kızılötesi dalga boylarını yer teleskopları için kapatıyor. SPHEREx yörüngeden bu aralığı görebildiği için çok sayıda kahverengi cüceyi aynı ölçüm sistemiyle tarayabiliyor. İncelenen ilk 37 cisim, görevin çözümlemekte olduğu binlerce adayın küçük bir bölümü.</p>

<p>Veriler genel kimyasal eğilimlerle modellerin uyuştuğunu, ancak bulutların inceldiği ve atmosferlerin metan ağırlıklı hâle geçtiği geçişlerde açıklamanın zorlaştığını gösteriyor. Aynı sıcaklıktaki iki kahverengi cücenin tayfı bile belirgin biçimde farklı olabiliyor. Bu nedenle çalışma tek bir “standart atmosfer” ilan etmiyor; çeşitliliğin daha büyük örneklemle sınanmasını istiyor.</p>

<p>SPHEREx her gün yaklaşık 3.600 görüntü üreterek tüm gökyüzü haritalarını oluşturuyor; kahverengi cüceler görevin geniş veri setinden çıkan yan araştırmalardan biri. Ölen yıldızların çevresindeki sıra dışı sistemleri merak edenler <a href="/haber/hubble-beyaz-cuce-ikinci-nesil-gezegen-adayi">Hubble'ın ikinci nesil gezegen adayı yazısına</a> da bakabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 8 Ekim 2026 tarihli <a href="https://www.nasa.gov/missions/spherex/nasas-spherex-telescope-sees-menagerie-of-brown-dwarfs/" target="_blank" rel="noopener noreferrer">SPHEREx bilim açıklaması</a> ve bağlantılı The Astrophysical Journal çalışması temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bilimsel görselleştirmedir; gerçek teleskop görüntüsü veya kahverengi cücelerin ölçekli karşılaştırması değildir.</p>
    `,
  }),
  editorial({
    slug: "dso-cocuk-ergen-obezite-rehberi",
    title: "DSÖ'den Çocuk ve Ergen Obezitesinde İlk Küresel Bakım Rehberi",
    excerpt: "DSÖ'nün ilk küresel çocuk ve ergen obezitesi rehberi, aileyi sürece katan uzun vadeli yaşam tarzı desteğini merkeze alıyor; ilaç ve cerrahi için sıkı sınırlar çiziyor.",
    category: "Yaşam",
    published_at: "2026-10-08T09:07:00+03:00",
    cover_image: "/editorial/2026-10-08/dso-cocuk-ergen-obezite-rehberi.webp",
    original_source_url: "https://www.who.int/news/item/07-10-2026-who-issues-first-global-guidelines-on-child-and-adolescent-obesity",
    content: `
<p>Dünya Sağlık Örgütü, çocuk ve ergenlerde obezitenin bakımına ilişkin ilk küresel rehberini 7 Ekim'de yayımladı. Kurumun tahminine göre 2024'te 5–19 yaş grubunda 170 milyon çocuk ve ergen obeziteyle yaşıyordu; bu yaş grubundaki yaygınlık 1990'dan bu yana yüzde 2'den yüzde 8'e çıktı.</p>

<h2>Bakımın merkezinde ne var?</h2>

<p>Rehber, beslenme, fiziksel hareket ve davranış desteğini bir araya getiren yapılandırılmış programları güçlü biçimde öneriyor. Müdahalenin tek bir alana odaklanması da mümkün; ancak yaklaşımın yaşa uygun, kişi merkezli ve mümkün olduğunda aile veya bakım verenin katıldığı bir planla yürütülmesi isteniyor. Ruh sağlığının değerlendirilmesi, damgalayıcı dilden kaçınılması ve uzun vadeli izlem de bakımın parçası.</p>

<p>Dijital araçlarla yürütülen programlar, bakım veren gözetimi olduğunda koşullu olarak öneriliyor. Bu, bir uygulamanın tek başına tedavi olduğu anlamına gelmiyor. DSÖ, bakım planının çocuk ve ailesinin koşullarına göre sağlık profesyonellerince kurulmasını; güvenilir büyüme ölçümleri ile düzenli takibin birlikte yürütülmesini vurguluyor.</p>

<h2>İlaç ve cerrahi için hangi sınırlar çizildi?</h2>

<p>Rehber, 0–9 yaş grubunda kilo kaybı amacıyla ilaç, obezite cerrahisi veya cihaz kullanımını önermiyor. 10–19 yaş grubunda onaylı bir ilacın değerlendirilmesi ise ancak sağlık profesyonelinin gözetimindeki kapsamlı yaşam tarzı programı yeterli sonuç vermediğinde gündeme gelebiliyor. Cerrahi seçenek yalnız ağır obezite için, sıkı ölçütler ve uzman ekip değerlendirmesi altında ele alınıyor.</p>

<p>Bu çerçeve her çocuk için aynı reçeteyi sunmuyor. Büyüme dönemi, eşlik eden sağlık sorunları, psikolojik iyilik hâli ve aile koşulları kararın parçası. Rehber ayrıca bakımın yalnız kilo ölçümüne indirgenmemesini; çocuğun günlük yaşamı, katılımı ve genel sağlığındaki gelişmelerin de izlenmesini istiyor. Küresel sağlık verilerinin nasıl karşılaştırıldığına ilişkin başka bir örnek için <a href="/haber/dso-kuresel-saglik-tahminleri-2023">DSÖ'nün küresel sağlık tahminleri yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 7 Ekim 2026 tarihli <a href="https://www.who.int/news/item/07-10-2026-who-issues-first-global-guidelines-on-child-and-adolescent-obesity" target="_blank" rel="noopener noreferrer">rehber duyurusu</a>, <a href="https://www.who.int/publications/i/item/9789240123397" target="_blank" rel="noopener noreferrer">çocuklar</a> ve <a href="https://www.who.int/publications/i/item/9789240123878" target="_blank" rel="noopener noreferrer">ergenler için yayımlanan rehber sayfaları</a> temel alınarak derlenmiştir. Bu yazı tıbbi tavsiye değildir; kişisel değerlendirme için yetkili sağlık profesyoneline başvurulmalıdır. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek bir hasta, aile veya klinik görüşmesini göstermez.</p>
    `,
  }),
  editorial({
    slug: "unep-dusuk-enerjili-bina-serinletme",
    title: "Binaları Daha Az Enerjiyle Serinletmenin Beş Yolu",
    excerpt: "UNEP, serin çatıdan dış gölgelendirmeye kadar beş düşük enerjili yöntemin iklime göre bir arada kullanıldığında iç mekân sıcaklığını önemli ölçüde düşürebileceğini belirtiyor.",
    category: "Dünya",
    published_at: "2026-10-08T09:06:00+03:00",
    cover_image: "/editorial/2026-10-08/dusuk-enerjili-bina-serinletme.webp",
    original_source_url: "https://www.unep.org/news-and-stories/story/air-conditioning-may-cool-room-it-also-heats-world-here-are-five-more",
    content: `
<p>Kentler çevredeki kırsal alanlardan 10 dereceye kadar daha sıcak olabiliyor. Birleşmiş Milletler Çevre Programı'nın 7 Ekim'de yayımladığı değerlendirme, soğutma talebinin 2050'ye kadar üç katına çıkma yolunda olduğunu ve standart klima kullanımından kaynaklanan emisyonların neredeyse ikiye katlanabileceğini belirtiyor.</p>

<h2>Serin çatı ve dış gölgelendirme</h2>

<p>UNEP'in ilk önerisi güneş ışığını yansıtan açık renkli çatı ve duvar yüzeyleri. Serin çatılar yüzey sıcaklığını 20 dereceye kadar düşürebiliyor; Delhi'deki bir otobüs terminalinde iç mekânda 2–3 derecelik azalma ölçüldü. İkinci yöntem, güneş camdan içeri girmeden önce tente, panjur, saçak veya bitkiyle gölge oluşturmak. Dış gölgeleme, içerideki perdeye göre ısıyı daha erken kesiyor.</p>

<p>Üçüncü yol doğal havalandırma. Karşılıklı açıklıklar, avlular ve sıcak havayı yukarı taşıyan bacalar doğru iklimde klima kullanımını yüzde 55'e kadar azaltabiliyor. Ancak dışarıdaki hava sıcak, nemli ya da kirliyse pencereleri açmak uygun olmayabilir; tasarım yerel hava koşullarına göre yapılmalı.</p>

<h2>Yeşil alan, fan ve buharlaşmalı soğutma</h2>

<p>Ağaçlar, yeşil çatılar ve su yüzeyleri gölge ile buharlaşmayı birleştirerek çevreyi serinletiyor. Beşinci başlıkta ise fanlar ve sıcak-kuru bölgelerde buharlaşmalı soğutucular yer alıyor. Fanlar hissedilen sıcaklığı 4 dereceye kadar azaltabilir. Buharlaşmalı sistemler uygun koşullarda standart klimaya göre yüzde 80–90 daha az elektrik kullanabilir; yüksek nemli bölgelerde aynı etkiyi sağlamaz.</p>

<p>UNEP'e göre bu pasif ve düşük enerjili çözümler iklime bağlı olarak birlikte kullanıldığında binaları 6–9 derece serinletebilir. Yine de aşırı sıcak dalgalarında klima hayat kurtarıcı olabilir. Amaç onu her koşulda kaldırmak değil; binaya giren ısıyı azaltıp gereken mekanik soğutmayı daha verimli hale getirmek. Mevcut bir binada en uygun adım; yön, yalıtım, nem, hava kalitesi ve kullanıcıların sağlık ihtiyaçları birlikte incelendikten sonra seçilmeli. Kalabalık alanlarda sıcak riskini yönetmeye ilişkin tamamlayıcı bilgiler için <a href="/haber/kalabalik-etkinliklerde-asiri-sicak-rehberi">aşırı sıcak rehberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNEP'in 7 Ekim 2026 tarihli <a href="https://www.unep.org/news-and-stories/story/air-conditioning-may-cool-room-it-also-heats-world-here-are-five-more" target="_blank" rel="noopener noreferrer">düşük enerjili soğutma değerlendirmesinden</a> derlenmiştir. Verilen aralıklar iklim, bina ve uygulama kalitesine göre değişebilir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; belirli bir bina veya projeyi göstermez.</p>
    `,
  }),
  editorial({
    slug: "mars-arsia-mons-uzun-bulut-buzlanma",
    title: "Mars'ın 1.800 Kilometrelik Bulutu Nadir Bir Buzlanma Sürecini Gösteriyor",
    excerpt: "ESA'nın yeni modellemesi, Arsia Mons yakınında her yıl oluşan dev su buzu bulutunun toz tanecikleri olmadan başlayan sıra dışı bir buzlanma süreciyle büyüyebileceğini gösteriyor.",
    category: "Bilim & Uzay",
    published_at: "2026-10-08T09:05:00+03:00",
    cover_image: "/editorial/2026-10-08/mars-arsia-mons-uzun-bulut.webp",
    original_source_url: "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Mars_s_oddest_cloud_may_be_even_odder_than_we_thought",
    content: `
<p>Mars'ın Arsia Mons yanardağının çevresinde beliren uzun beyaz bulut, gezegenin en sıra dışı mevsimlik olaylarından biri. Avrupa Uzay Ajansı'nın 7 Ekim'de aktardığı yeni çalışma, 1.800 kilometreye kadar uzayabilen bu su buzu bulutunun toz parçacıklarına ihtiyaç duymadan başlayan nadir bir buzlanma süreciyle oluşabileceğini gösteriyor.</p>

<h2>Bulut neden her sabah yeniden oluşuyor?</h2>

<p>Arsia Mons Elongated Cloud adı verilen yapı, Mars'ın güney yarımküresinde ilkbahar ve yaz aylarında, gezegenin tozlu döneminde ortaya çıkıyor. Yaklaşık 20 kilometre yüksekliğindeki yanardağın rüzgâr altı tarafında oluşuyor; sabah saatlerinde büyüyüp uzuyor ve gün içinde kayboluyor. Mars Express'in sabah gözlemi yapabilen VMC, HRSC ve OMEGA aygıtları bu günlük döngüyü yıllardır izliyor.</p>

<p>Yeni atmosfer modeli, hava kütlelerinin yanardağın yamacında birkaç dakika içinde birkaç kilometre yükseldiğini; sıcaklığın 10 dakikada yaklaşık 30 derece düştüğünü gösteriyor. Böylece su buharı kısa süreliğine aşırı doygun hale geliyor. Araştırmacıların modelinde buhar, olağan biçimde bir toz taneciği üzerinde yoğunlaşmak yerine doğrudan buz parçacıklarına dönüşüyor. Buna homojen çekirdeklenme deniyor.</p>

<h2>Dünya'dakinden neden bu kadar farklı?</h2>

<p>Model, bağıl nemin günlük Dünya koşullarının 100 bin katından fazla olabildiğini öne sürüyor. Bu aşırı değer, Mars atmosferinin çok ince olması, Arsia Mons'un yüksekliği ve hızlı sıcaklık düşüşünün birleşiminden kaynaklanıyor. Dünya atmosferindeki bulutlarda buz kristalleri genellikle toz veya başka parçacıkların üzerinde başlıyor; modelin önerdiği süreç bu nedenle ender.</p>

<p>Sonuç doğrudan ölçülmüş kesin bir mekanizma değil. ESA, modelin gözlemlerin bazı ayrıntılarını tam olarak yeniden üretemediğini de belirtiyor. Çalışma güçlü bir açıklama sunuyor ve gelecekteki gözlemlerin hangi sıcaklık, nem ve parçacık koşullarını araması gerektiğini gösteriyor. Bulutun günlük ritmi, Mars'ın su döngüsünü ve dağların ince atmosferi nasıl yönlendirdiğini anlamak için doğal bir laboratuvar sağlıyor. Arsia Mons'a ilişkin bu bulgu, <a href="/haber/esa-mars-gezgini-tabernas-colu-testi">Avrupa'nın Mars gezgini için yaptığı çöl provasının</a> ardından gezegen araştırmalarındaki ikinci güncel ESA başlığı.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA'nın 7 Ekim 2026 tarihli <a href="https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Mars_s_oddest_cloud_may_be_even_odder_than_we_thought" target="_blank" rel="noopener noreferrer">Mars Express bilim açıklaması</a> ve bağlantılı Nature Geoscience araştırması temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bilimsel görselleştirmedir; Mars Express fotoğrafı veya gerçek renkli yüzey görüntüsü değildir.</p>
    `,
  }),
  editorial({
    slug: "dag-yolu-30-kasima-kadar-kucuk-araclara-kapali",
    title: "Dağ Yolu 30 Kasım'a Kadar Küçük Araçlara Kapalı",
    excerpt: "Karayolları Dairesi, Lefkoşa-Gazimağusa ile Değirmenlik-Girne-Esentepe dağ yolu güzergâhının yol çalışmaları nedeniyle otomobil ve motosikletlere 30 Kasım'a kadar kapatıldığını duyurdu.",
    category: "Gündem",
    published_at: "2026-10-07T09:07:00+03:00",
    cover_image: "/editorial/2026-10-07/dag-yolu-kapanisi.webp",
    original_source_url: "https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14990",
    content: `
<p>Karayolları Dairesi, Lefkoşa-Gazimağusa ile Değirmenlik-Girne-Esentepe dağ yolu güzergâhındaki devam eden çalışmalar nedeniyle yolu otomobil ve motosiklet türü küçük araçlara kapattı. 6 Ekim'de yayımlanan duyuruya göre kapanış 30 Kasım 2026'ya kadar sürecek.</p>

<h2>Kapanış hangi araçları ve güzergâhı kapsıyor?</h2>

<p>Resmî açıklama, özellikle otomobil ve motosikletleri kapsıyor. Duyuruda “dağ yolu” ifadesi Lefkoşa-Gazimağusa, Değirmenlik-Girne-Esentepe güzergâhıyla birlikte veriliyor. Çalışmanın hangi kilometreleri kapsadığı, ağır araçlar için ayrıntılı geçiş düzeni ve sabit bir alternatif rota paylaşılmadı. Bu yüzden sürücülerin yalnız harita uygulamasının önerisine güvenmek yerine yola çıkmadan hemen önce güncel resmî duyuruyu kontrol etmesi gerekiyor.</p>

<p>Karayolları Dairesi, çalışma bölgesini kullanacak sürücülerden ikinci bir duyuruya kadar dikkatli ve yavaş seyretmelerini, trafik işaretleri ile sahadaki görevlilerin yönlendirmelerine uymalarını istedi. Bir yolun haritada açık görünmesi, sahadaki geçici bariyer veya araç sınıfı kısıtlamasının kalktığı anlamına gelmeyebilir.</p>

<p>Kapanış duyurusu bir yol güvenliği önlemi; güzergâhın bütünüyle bütün araç trafiğine kapatıldığı biçiminde yorumlanmamalı. Açıklamada sayılan araç sınıfları otomobil ve motosikletler. Kamyon, otobüs veya servis araçlarıyla ilgili özel düzenlemeyi öğrenmek isteyen sürücü ve işletmelerin Karayolları Dairesi'nin güncel yönlendirmesine başvurması gerekiyor. Sahadaki levhalar, yayımlanmış metinden daha yeni bir durumu gösterebilir.</p>

<h2>Yola çıkmadan önce kısa kontrol</h2>

<p>Girne, Esentepe, Değirmenlik veya Lefkoşa yönünde bu bağlantıyı kullanmayı planlayanların hareket saatine pay bırakması; yakıt durumunu, hava koşullarını ve seçilecek güzergâhın araçlarına uygunluğunu kontrol etmesi yararlı olur. Navigasyon uygulamalarında görünen kestirmeler dar, bakımsız veya geçişe uygun olmayan yollar olabilir. İşaretlenmemiş tali yollara girmek yerine görevli yönlendirmesi izlenmeli.</p>

<p>Kapanış için belirtilen 30 Kasım tarihi mevcut planı gösteriyor; yolun daha erken açılması ya da çalışmanın uzaması yeni bir açıklamaya bağlı. Karpaz ve doğu yönündeki uzun sürüşler için genel hazırlık notlarını <a href="/haber/karpaz-yolculugu-yola-cikmadan-bilmeniz-gerekenler">Karpaz yolculuğu rehberinde</a> bulabilirsiniz.</p>

<p>Toplu taşıma, okul servisi veya ticari teslimat planlayanların da hareket saatini tek bir güzergâha göre sabitlememesi önemli. Yolculuk öncesinde sürücüyle rotayı teyit etmek, özellikle yoğun saatlerde gecikme riskini azaltabilir. Duyuruda alternatif yol adı verilmediği için bu yazı belirli bir sapak önermiyor.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler Karayolları Dairesi'nin duyurusunu aktaran Radyo Güven'in 6 Ekim 2026 tarihli <a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14990" target="_blank" rel="noopener noreferrer">yol kapanışı haberinden</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek çalışma noktasını veya güncel trafik durumunu göstermez.</p>
    `,
  }),
  editorial({
    slug: "dso-agiz-sagligi-izleme-modulu",
    title: "Ağız Sağlığı Verileri Ülkeler İçin Nasıl Karşılaştırılabilir Olacak?",
    excerpt: "DSÖ'nün güncellediği STEPS ağız sağlığı modülü, kısa bir anket ile basitleştirilmiş klinik değerlendirmeyi birleştirerek ülkelerin karşılaştırılabilir nüfus verisi üretmesini hedefliyor.",
    category: "Yaşam",
    published_at: "2026-10-07T09:06:00+03:00",
    cover_image: "/editorial/2026-10-07/dso-agiz-sagligi-izleme.webp",
    original_source_url: "https://www.who.int/news/item/06-10-2026-who-reinforces-oral-disease-surveillance-with-an-updated-ncd-steps-module",
    content: `
<p>Diş çürüğü, diş eti hastalıkları ve bakıma erişim gibi sorunları karşılaştırmak için yalnız tedavi kayıtları yeterli değil. Dünya Sağlık Örgütü'nün 6 Ekim'de tanıttığı güncellenmiş STEPS ağız sağlığı modülü, ülkelerin temsili nüfus örneklerinden daha düzenli ve politika açısından kullanılabilir veri toplamasını amaçlıyor.</p>

<h2>STEPS yaklaşımı neyi değiştiriyor?</h2>

<p>STEPS, bulaşıcı olmayan hastalıkların davranışsal ve biyolojik risk etkenlerini standart biçimde izlemek için kullanılan bir DSÖ çerçevesi. Ağız sağlığı bölümü 2024'te yenilendi; yeni bilimsel makale ise bu sürümün nasıl uygulanabileceğini ayrıntılandırıyor. Temel fikir, ağız hastalıklarını ayrı ve pahalı bir araştırma olarak ele almak yerine mevcut nüfus taramalarına eklemek.</p>

<p>Güncellenen modül iki veri türünü bir araya getiriyor: kişilerin ağız sağlığı ve hizmete erişim deneyimlerini bildirdiği kısa bir anket ile eğitilmiş saha personelinin yapabildiği basitleştirilmiş klinik değerlendirme. DSÖ, değerlendirmenin yalnız ağız sağlığı uzmanları tarafından yapılmak zorunda olmamasını uygulanabilirliği artıran başlıca özelliklerden biri olarak gösteriyor.</p>

<h2>Toplanan veri ne işe yarayabilir?</h2>

<p>Ortak sorular ve ölçüm adımları, bölgeler ile yıllar arasındaki değişimi izlemeyi kolaylaştırabilir. Böylece hangi grupların bakıma ulaşamadığı, önleme programlarının nerede güçlendirilmesi gerektiği ve ulusal politikaların sonuç üretip üretmediği daha görünür hale gelebilir. Modül ayrıca DSÖ'nün 2023–2030 Küresel Ağız Sağlığı Eylem Planı göstergeleriyle uyumlu olacak biçimde tasarlandı.</p>

<p>Güncellenmiş anket, politika kararlarıyla bağlantılı ağız sağlığı ve bakıma erişim göstergelerine odaklanıyor. Kısa klinik bölüm ise uzman olsun veya olmasın uygun biçimde eğitilmiş sağlık personelinin uygulayabileceği şekilde sadeleştirildi. Bu tasarım, ölçüm standardını korurken saha ekiplerinin ve bütçenin sınırlı olduğu ülkelerde veri toplama eşiğini düşürmeyi hedefliyor.</p>

<p>Öz bildirim ile gözlemin birlikte kullanılması da önemli. Bir kişinin ağrı veya hizmete erişim deneyimi, klinik bulguyla aynı şeyi ölçmüyor; iki kaynak yan yana geldiğinde hastalık yükü ile karşılanmayan bakım ihtiyacı daha ayrıntılı incelenebiliyor. Temsili örneklem kurulmadığında ise sonuçlar bütün nüfusa genellenemez.</p>

<p>Bu araç tek başına tedavi sağlamıyor ve bir kişinin diş muayenesinin yerini tutmuyor. Değeri, anonim nüfus verisini karar süreçlerine taşımasında. Halk sağlığı altyapısında standart verinin başka bir örneği için <a href="/haber/dso-2025-su-sanitasyon-hijyen-raporu">su, sanitasyon ve hijyen raporu yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 6 Ekim 2026 tarihli <a href="https://www.who.int/news/item/06-10-2026-who-reinforces-oral-disease-surveillance-with-an-updated-ncd-steps-module" target="_blank" rel="noopener noreferrer">STEPS ağız sağlığı modülü açıklaması</a> ve bağlantılı Bulletin makalesi temel alınarak derlenmiştir. Bu yazı tıbbi tavsiye değildir. Kapak temsili bir editoryal görseldir; gerçek bir araştırmayı veya hastayı göstermez.</p>
    `,
  }),
  editorial({
    slug: "esa-mars-gezgini-tabernas-colu-testi",
    title: "Avrupa'nın Mars Gezgini İspanya Çölünde 220 Metrelik Prova Yaptı",
    excerpt: "Rosalind Franklin görevi için kullanılan Charlie prototipi, Tabernas Çölü'nde sekiz günde 220 metre ilerledi; ekip uzaktan bilim planlaması ve otonom sürüş süreçlerini sınadı.",
    category: "Bilim & Uzay",
    published_at: "2026-10-07T09:05:00+03:00",
    cover_image: "/editorial/2026-10-07/esa-mars-gezgini-col-testi.webp",
    original_source_url: "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/European_rover_trains_for_Mars_in_the_desert",
    content: `
<p>Avrupa Uzay Ajansı'nın Mars çalışmaları, Kızıl Gezegen'e gitmeden önce İspanya'da zorlu bir saha provasından geçti. Charlie adlı gezgin prototipi, Tabernas Çölü'nde sekiz gün boyunca toplam 220 metre ilerlerken yaklaşık 100 bilim insanı ve mühendis aracı 1.200 kilometre uzaktaki merkezden yönetti.</p>

<h2>Neden bir Dünya çölü kullanıldı?</h2>

<p>Güneydoğu İspanya'daki kurak ve kayalık alan, jeolojisi ile engebeli yüzeyi nedeniyle Mars'ta karşılaşılabilecek karar sorunlarını canlandırmaya elverişli. Deneme, 2030'da Mars'a inmesi planlanan ExoMars Rosalind Franklin gezgininin günlük bilim operasyonlarına hazırlık niteliği taşıyor. Prototip, hedefe giderken tehlikelerden kaçınmasını sağlayacak gerçek görev yazılımıyla çalıştı.</p>

<p>Torino'daki Gezgin Operasyonları Kontrol Merkezi ekibi, yalnız aracın gönderdiği görüntüler, yeraltı radarı ve tayf ölçümlerini kullanarak araştırılacak noktaları seçti. Bir eğimin verilerde gerçekte olduğundan daha dik görünmesi, uzak ekiplerin temkinli bir rota belirlemesine yol açtı. Sayısal yükseklik haritası incelendiğinde eğimin güvenli olduğu anlaşıldı. Yağmurun çalışmayı kesmesi ise planın beklenmedik koşullara göre yeniden kurulmasını gerektirdi.</p>

<p>Testte geniş ve dar açılı kameraların yanında yakın plan görüntüleme sistemi, tayfölçer ve yeraltına nüfuz eden radarın prototipleri kullanıldı. Bu araçların birlikte değerlendirilmesi, yüzeyde ilginç görünen bir hedefin altında veya mineral yapısında araştırmaya değer bir işaret bulunup bulunmadığını anlamaya yardım ediyor. Bilim ekibi her günün verisini işleyip ertesi gün gönderilecek komutları ortak bir plana dönüştürdü.</p>

<h2>Otonom sürüş denemesi ne gösterdi?</h2>

<p>ESA'ya göre Charlie altıncı gün operatör direksiyonda olmadan 60 metreden fazla yol aldı ve konumlama hatası yüzde 1'in altında kaldı. Bu sonuç, Mars ile Dünya arasındaki iletişim gecikmesi nedeniyle her hareketin gerçek zamanlı kullanılamadığı görevlerde önemli. Yine de saha testi, 2030 görev başarısının garantisi değil; ekiplerin yazılımı, araçları ve karar zincirini geliştirmesi için kontrollü bir prova.</p>

<p>2027 yazındaki sonraki testte Mars yörüngesindeki Trace Gas Orbiter'ın da canlandırmaya katılması planlanıyor. Mars kayaçlarından geçmiş su izlerinin nasıl okunduğunu görmek için <a href="/haber/perseverance-marsta-uc-ayri-su-etkilesimi">Perseverance bulguları yazısına</a> da göz atılabilir.</p>

<p>Rosalind Franklin'in ana bilim hedefi, Mars'taki eski mikrobiyal etkinliğe ilişkin izleri araştırmak. Bunun için yalnız aracın sağlam çalışması değil, sınırlı görev süresi içinde doğru hedeflerin seçilmesi de gerekiyor. Çöl provası bu nedenle bir sürüş gösterisinden çok, araç ile uzaktaki bilim ekibinin aynı karar zincirinde çalışmasını sınayan operasyon denemesi niteliği taşıyor.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA'nın 6 Ekim 2026 tarihli <a href="https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/European_rover_trains_for_Mars_in_the_desert" target="_blank" rel="noopener noreferrer">Avrupa gezgini saha testi açıklamasından</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; ESA fotoğrafı, Mars yüzeyi veya gerçek test anı değildir.</p>
    `,
  }),
  editorial({
    slug: "unesco-2030-ogretmen-acigi-50-milyon",
    title: "Dünyanın 2030'a Kadar 50 Milyon Yeni Öğretmene İhtiyacı Var",
    excerpt: "UNESCO'nun yeni verileri, evrensel okul öncesi, ilkokul ve ortaöğretim için 2030'a kadar 50 milyon ek öğretmen gerektiğini; ihtiyacın büyük bölümünün meslekten ayrılanların yerini dolduracağını gösteriyor.",
    category: "Dünya",
    published_at: "2026-10-06T09:07:00+03:00",
    cover_image: "/editorial/2026-10-06/unesco-ogretmen-acigi.webp",
    original_source_url: "https://www.unesco.org/en/articles/new-unesco-data-every-two-teachers-world-needs-one-more",
    content: `
<p>Dünyada bugün yaklaşık 107 milyon öğretmen görev yapıyor; ancak okul öncesinden ortaöğretimin sonuna kadar evrensel erişim için 2030'a dek 50 milyon öğretmene daha ihtiyaç var. UNESCO'nun 5 Ekim Dünya Öğretmenler Günü'nde açıkladığı yeni veri, mevcut her iki öğretmene karşılık yaklaşık bir yeni öğretmen gerektiği anlamına geliyor.</p>

<h2>Açığın çoğu yeni sınıflardan değil, meslekten ayrılmalardan geliyor</h2>

<p>İhtiyacın tamamı öğrenci sayısındaki artıştan kaynaklanmıyor. UNESCO'ya göre 2030'a kadar gereken öğretmenlerin yüzde 58'i, meslekten ayrılanların yerini doldurmak için işe alınacak. Yıllık ayrılma oranı okul öncesinde yüzde 7,2; ortaöğretimde yüzde 5,4 ve ilkokulda yüzde 4,7 olarak veriliyor. Bu nedenle yalnız daha fazla aday yetiştirmek, çalışma koşulları ve meslekte kalma sorunu çözülmeden kalıcı sonuç üretmeyebilir.</p>

<p>Mesleğin toplumdaki değeri de ayrılma niyetini etkiliyor. OECD'nin TALIS 2024 araştırmasına katılan ülkelerin dörtte üçünde öğretmenlerin yüzde 40'ından azı mesleklerinin toplum tarafından değerli görüldüğünü düşünüyor. Değer gördüğünü hisseden öğretmenlerin, beş yıl içinde mesleği bırakmayı düşünme olasılığı yüzde 10'dan fazla daha düşük.</p>

<h2>Maaş ile görünmeyen iş yükü birlikte ele alınmalı</h2>

<p>UNESCO'nun derlediği verilere göre incelenen 68 ülkenin beşte ikisinde öğretmen maaşları, tüm eğitim düzeylerinde benzer nitelik isteyen mesleklerin altında kalıyor. Haftada ortalama 19 saat sınıfta ders verilmesine karşılık toplam çalışma süresi hazırlık, değerlendirme ve idari görevlerle yaklaşık 60 saate ulaşıyor. İlkokulda eğitimli öğretmen başına düşen öğrenci sayısı küresel ölçekte 28.</p>

<p>Öneriler; öğretmenleri politika tasarımına katmayı, açık meslek standartları ve kariyer yolları kurmayı, ücretleri rekabetçi hale getirmeyi, personel bulmanın zor olduğu okullara hedefli teşvikler vermeyi ve gereksiz iş yükünü azaltmayı içeriyor. Sayısal hedef, eğitim niteliği ve öğretmenin meslekte kalmasıyla birlikte izlenmeli. Teknolojinin öğretmen ihtiyacını nasıl destekleyebileceğine dair ayrı bir bakış için <a href="/haber/kirsal-okullarda-yapay-zeka-ogretmen-yetkinligi">kırsal okullarda yapay zekâ ve öğretmen yetkinliği yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO'nun 5 Ekim 2026 tarihli <a href="https://www.unesco.org/en/articles/new-unesco-data-every-two-teachers-world-needs-one-more" target="_blank" rel="noopener noreferrer">yeni öğretmen verileri açıklaması</a> ve <a href="https://www.unesco.org/en/days/teachers" target="_blank" rel="noopener noreferrer">Dünya Öğretmenler Günü sayfası</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek bir sınıfı, öğretmeni veya öğrenciyi göstermez.</p>
    `,
  }),
  editorial({
    slug: "dso-2025-su-sanitasyon-hijyen-raporu",
    title: "Temiz Su ve Sanitasyon Açığı Neden Bir Sağlık Krizi?",
    excerpt: "DSÖ'nün 2025 WASH raporu, milyarlarca insanın güvenli su, sanitasyon ve hijyen hizmetlerinden yoksun kaldığını; sağlık tesislerindeki temel su eksikliğinin de sürdüğünü gösteriyor.",
    category: "Yaşam",
    published_at: "2026-10-06T09:06:00+03:00",
    cover_image: "/editorial/2026-10-06/dso-wash-su-sanitasyon.webp",
    original_source_url: "https://www.who.int/publications/i/item/B09880",
    content: `
<p>Temiz su, güvenli tuvalet ve el yıkama olanağı yalnız konfor değil, hastalıkları önleyen temel sağlık altyapısı. Dünya Sağlık Örgütü'nün 5 Ekim'de yayımladığı 2025 su, sanitasyon ve hijyen raporu, 2015'ten bu yana ilerleme kaydedilmesine rağmen dünyanın Sürdürülebilir Kalkınma Amacı 6 rotasının hâlâ gerisinde olduğunu belirtiyor.</p>

<h2>Sağlık tesislerinde bile temel su eksikliği var</h2>

<p>Rapora göre milyarlarca insan güvenli biçimde yönetilen içme suyu, sanitasyon veya hijyen hizmetlerinden yoksun. Bir milyardan fazla kişi, temel su hizmeti dahi bulunmayan sağlık tesislerinde bakım alıyor. DSÖ, yetersiz su, sanitasyon ve hijyen koşullarının her yıl tahmini 1,4 milyon ölüme katkıda bulunduğunu; kolera, çatışma ve iklim kaynaklı şokların kırılganlığı artırdığını bildiriyor.</p>

<p>Kurumun 2026–2035 stratejisindeki küresel tahminler açığın boyutunu ayrıntılandırıyor: 2,1 milyar kişi güvenli yönetilen içme suyuna, 3,4 milyar kişi güvenli yönetilen sanitasyona erişemiyor. Yaklaşık 106 milyon kişi doğrudan arıtılmamış yüzey suyunu kullanırken 354 milyon kişi açık alanda dışkılama yapmak zorunda kalıyor. Bu sayılar tek bir ülkenin altyapı durumunu anlatmıyor; dünya ölçeğindeki hizmet basamaklarını karşılaştıran tahminler.</p>

<h2>DSÖ'nün rolü altyapı inşa etmekten farklı</h2>

<p>DSÖ doğrudan su hattı veya arıtma tesisi kurmuyor. Sağlık risklerini standartlara, izleme araçlarına, düzenleyici çerçevelere ve ülkelerin kullanabileceği teknik rehberlere dönüştürüyor. Yeni strateji, hizmet sayısını artırmanın yanında güvenlik, eşitlik, iklim dayanıklılığı ve sürdürülebilirliği birlikte ölçmeyi hedefliyor. Çünkü bir su bağlantısının bulunması, kaynağın her zaman temiz, erişilebilir veya kesintilere dayanıklı olduğunu tek başına kanıtlamıyor. Düzenli kalite kontrolü ve bakım da erişimin parçası sayılıyor.</p>

<p>Yerel altyapı kararlarının nasıl parçalı projelere dönüştüğünü görmek için <a href="/haber/girnede-yagmur-suyu-altyapisi-icin-uc-noktali-plan">Girne'deki yağmur suyu altyapısı planına</a> da göz atılabilir. Yağmur suyu yönetimi ile içme suyu güvenliği farklı sistemler olsa da iklim baskısına dayanıklı kent altyapısı ihtiyacında buluşuyor.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ'nün 5 Ekim 2026 tarihli <a href="https://www.who.int/publications/i/item/B09880" target="_blank" rel="noopener noreferrer">2025 WASH yıllık raporu</a> ile kurumun <a href="https://www.who.int/publications/i/item/B09661" target="_blank" rel="noopener noreferrer">2026–2035 su, sanitasyon, hijyen ve atık stratejisi</a> karşılaştırılarak derlenmiştir. Bu yazı tıbbi tavsiye değildir. Kapak temsili bir editoryal görseldir; gerçek bir sağlık tesisi veya topluluğu göstermez.</p>
    `,
  }),
  editorial({
    slug: "hubble-beyaz-cuce-ikinci-nesil-gezegen-adayi",
    title: "Ölen Bir Yıldızın Çevresinde Yeni Gezegen Oluşmuş Olabilir",
    excerpt: "Hubble arşivindeki niyobyum izleri ile TESS ışık değişimleri, HS 0209+0832 adlı beyaz cücenin çevresinde yıldızın attığı maddeden oluşmuş ikinci nesil bir gezegen adayı bulunabileceğine işaret ediyor.",
    category: "Bilim & Uzay",
    published_at: "2026-10-06T09:05:00+03:00",
    cover_image: "/editorial/2026-10-06/hubble-ikinci-nesil-gezegen.webp",
    original_source_url: "https://science.nasa.gov/missions/hubble/suspected-second-generation-planet-solves-nasa-hubble-cold-case/",
    content: `
<p>Bir yıldızın ölümü, çevresindeki gezegen öyküsünün de sonu olmayabilir. NASA'nın 5 Ekim'de duyurduğu çalışma, HS 0209+0832 adlı beyaz cücenin çevresinde “ikinci nesil” bir gezegen adayı bulunabileceğini gösteriyor. Buradaki gezegen doğrudan görüntülenmiş değil; kimyasal izler ve düzenli parlaklık değişimleri, en olası açıklamalardan birini oluşturuyor.</p>

<h2>1999 verisindeki çözülemeyen çizgiler yeniden okundu</h2>

<p>Beyaz cüce, yakıtını tüketip dış katmanlarını uzaya bırakan düşük kütleli bir yıldızın sıcak çekirdeği. Hubble 1999'da bu yıldızı gözlediğinde tayfta yaklaşık 100 kimyasal özellik tanımlanamamıştı. Araştırmacılar güncellenmiş atom verileriyle arşivi yeniden inceledi ve gizemli çizgilerin çoğunu niyobyumla eşleştirdi. Demirden ağır bu element, ölmekte olan yıldızların kısa süreli ve aşırı koşullarında üretilebiliyor.</p>

<p>Ekip, yıldızın attığı niyobyum bakımından zengin maddenin bir bölümünün birleşerek gaz devi oluşturmuş olabileceğini düşünüyor. NASA'nın emekliye ayrılan FUSE teleskobunun verileri de güçlü niyobyum işaretini doğruladı. TESS ise beyaz cüceyi dört ay izledi ve yaklaşık 6 milyon kilometre uzaklıkta dolanan bir cisme işaret eden periyodik parlaklık değişimleri kaydetti.</p>

<h2>Aday gezegen neden maddesini kaybediyor?</h2>

<p>Tahmine göre cisim Jüpiter büyüklüğünde bir gaz devi. Genç ve çok sıcak beyaz cücenin yoğun enerjisi gezegenin atmosferini aşındırıyor olabilir. Kopan gaz, kuyruk benzeri bir yapı ve yıldız çevresinde disk oluşturup yeniden beyaz cücenin yüzeyine düşerse Hubble'ın ölçtüğü niyobyumu açıklayabilir.</p>

<p>Bu senaryo henüz kesin bir gezegen doğrulaması değil. Oluşum mekanizmasının ne kadar yaygın olduğu, cismin kütlesi ve uzun vadeli yörüngesi için daha fazla gözlem gerekiyor. Araştırma ekibi önümüzdeki yıllarda benzer beyaz cüce sistemlerini Hubble ile karşılaştırmayı planlıyor. Sonuç, eski uzay verilerinin yeni atom veritabanları ve başka teleskoplarla birleştirildiğinde yıllar sonra yeni sorular açabildiğini gösteriyor. Gezegen sistemlerindeki yıkıcı süreçlerin başka bir örneği için <a href="/haber/webb-gezegen-carpismalarinin-toz-izlerini-okudu">Webb'in çarpışma tozlarını izlediği çalışmaya</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA'nın 5 Ekim 2026 tarihli <a href="https://science.nasa.gov/missions/hubble/suspected-second-generation-planet-solves-nasa-hubble-cold-case/" target="_blank" rel="noopener noreferrer">Hubble bilim duyurusu</a> ve bağlantılı <a href="https://www.nature.com/articles/s41550-026-02983-7" target="_blank" rel="noopener noreferrer">Nature Astronomy çalışması</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek teleskop görüntüsü veya doğrulanmış gezegen fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "saturn-karsi-konum-4-ekim-2026-gozlem-rehberi",
    title: "Satürn Karşı Konumda: 4 Ekim Gecesi Nasıl İzlenir?",
    excerpt: "Satürn 4 Ekim'de karşı konuma geliyor; gün batımına yakın doğup gecenin büyük bölümünde gökyüzünde kalacağı için yılın en elverişli gözlem dönemlerinden biri başlıyor.",
    category: "Bilim & Uzay",
    published_at: "2026-10-04T09:07:00+03:00",
    cover_image: "/editorial/2026-10-04/saturn-karsi-konum.webp",
    original_source_url: "https://www.jpl.nasa.gov/videos/whats-up-october-2026-skywatching-tips-from-nasa/",
    content: `
<p>Satürn, 4 Ekim 2026'da “karşı konum”a geliyor. Bu ifade gezegenin Dünya'dan bakıldığında Güneş'in karşı tarafında görünmesini anlatıyor: Dünya, Güneş ile Satürn'ün arasından geçiyor. NASA'nın Jet Propulsion Laboratory birimi, bu hizalanma sayesinde halkalı gezegenin gün batımına yakın doğacağını ve gecenin büyük bölümünde gökyüzünde kalacağını belirtiyor.</p>

<h2>Gözlem için ne yapmak gerekiyor?</h2>

<p>Satürn çıplak gözle parlak, sarımsı bir nokta gibi seçilebilir; halkaları görmek içinse sabitlenmiş küçük bir teleskop gerekir. Karanlık bir yerde gözlerin çevreye alışması için en az 20 dakika beklemek, telefon ekranının parlaklığını azaltmak ve açık bir ufuk seçmek gözlemi kolaylaştırır. Dürbün gezegeni bulmaya yardımcı olabilir, ancak halkaları belirgin biçimde ayırmak için genellikle yeterli büyütme sağlamaz.</p>

<p>“Karşı konum” tek gecelik dar bir pencere değildir. Bulut, ışık kirliliği veya başka bir engel varsa Satürn sonraki haftalarda da akşam göğünde uzun süre görülebilir. Açık alanda gözlem yaparken araç trafiğinden uzak, güvenli ve izinli bir nokta seçmek; gece dönüşü için aydınlatma bulundurmak gerekir. Gözlem saatini ve yönünü bulunduğunuz konuma göre bir gökyüzü uygulamasıyla kontrol etmek en sağlıklı yöntemdir. Teleskopla bakarken yüksek büyütmeye hemen geçmek yerine düşük büyütmeyle gezegeni bulup görüntüyü ortalamak daha pratiktir.</p>

<h2>Ekim göğünde başka neler var?</h2>

<p>JPL'nin 1 Ekim'de yayımladığı aylık gökyüzü rehberine göre ince hilal 6 Ekim sabahı Jüpiter'e yakın görünecek. Orionid meteor yağmuru 21–22 Ekim gecesi zirve yapacak; parlak Ay sönük meteorları bastırabileceği için en iyi fırsat Ay battıktan sonraki şafak öncesi saatlerde olabilir. 27–28 Ekim gecesinde ise Ay, Ülker yıldız kümesinin yakınından geçecek.</p>

<p>Satürn gözlemi, bir uzay aracının çektiği yakın plan görüntüyle aynı ayrıntıyı sunmaz; amaç, gezegeni gerçek zamanlı gökyüzünde bulmaktır. Venüs'e gönderilecek bir aracın zorlu koşullara nasıl hazırlandığını merak edenler <a href="/haber/davinci-venus-sicaklik-testi">DAVINCI ısı testi yazısına</a> da göz atabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA JPL'nin 1 Ekim 2026 tarihli <a href="https://www.jpl.nasa.gov/videos/whats-up-october-2026-skywatching-tips-from-nasa/" target="_blank" rel="noopener noreferrer">Ekim gökyüzü rehberi</a> ve NASA'nın <a href="https://science.nasa.gov/saturn/" target="_blank" rel="noopener noreferrer">Satürn bilgi sayfası</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; teleskop fotoğrafı veya gerçek bir uzay görüntüsü değildir.</p>
    `,
  }),
  editorial({
    slug: "nairobi-elektrikli-motosiklet-ve-otobus-donusumu",
    title: "Nairobi'de Elektrikli Ulaşımı Ne Hızlandırıyor?",
    excerpt: "Elektrikli motosikletler ve otobüsler Nairobi'de işletme maliyetini ve hava kirliliğini azaltma potansiyeli taşıyor; batarya değişimi ile kiralama modelleri ilk yatırım engelini aşmaya çalışıyor.",
    category: "Dünya",
    published_at: "2026-10-04T09:06:00+03:00",
    cover_image: "/editorial/2026-10-04/nairobi-elektrikli-ulasim.webp",
    original_source_url: "https://www.unep.org/news-and-stories/story/could-electric-vehicles-help-african-capital-clean-its-air-and-fight-climate",
    content: `
<p>Nairobi'de elektrikli ulaşımın en görünür yüzü özel otomobiller değil, her gün yolcu ve yük taşıyan motosiklet taksiler. Birleşmiş Milletler Çevre Programı'nın 2 Ekim'de yayımladığı saha anlatısı, elektrikli motosiklete geçen sürücülerin enerji giderinin benzin maliyetinin yarısından az olabildiğini aktarıyor. Bu fark, günde 100–150 kilometre yol yapan ve aracını gelir aracı olarak kullanan sürücüler için doğrudan kazanca dönüşebiliyor.</p>

<h2>Hava kalitesi ve elektrik karışımı neden önemli?</h2>

<p>UNEP'in aktardığı verilere göre karayolu taşımacılığı, Nairobi'deki ince parçacık kirliliğinin yaklaşık yüzde 40'ını oluşturuyor. Kenya elektrik şebekesinin yaklaşık yüzde 90'ının yenilenebilir kaynaklara dayanması, egzozdan kaynaklanan yerel kirliliğin yanında toplam sera gazı etkisini azaltma ihtimalini de güçlendiriyor. Ancak bu sonuç her ülkede aynı olmaz; elektrik üretim karışımı ve araçların kullanım yoğunluğu birlikte değerlendirilmeli.</p>

<p>Yeni kaydedilen motosikletlerin yaklaşık yüzde 15'inin elektrikli olduğu belirtiliyor. Yüksek satın alma bedeli hâlâ temel engellerden biri. Bazı şirketler bu sorunu bataryayı araçtan ayıran modelle çözmeye çalışıyor: sürücü daha düşük bedelle motosikleti alıyor, boş bataryayı istasyonda dolusuyla değiştiriyor ve kullanım için ücret ödüyor. Hızlı değişim, taksi ve teslimat işinde şarj bekleme süresini de azaltıyor.</p>

<h2>Otobüslerde model nasıl çalışıyor?</h2>

<p>Nairobi'de toplu ulaşımın büyük bölümü otobüslere dayanıyor. UNEP'e göre kentte yaklaşık 20 bin dizel otobüs bulunuyor. Yerel üreticilerden biri elektrikli otobüsleri operatörlere şarj ve bakım dahil kullanım başına ödeme modeliyle kiralıyor. Böylece ilk yatırım yükü azalırken yakıt gideri daha öngörülebilir hale geliyor. Kenya ve Ruanda'daki mevcut filo büyüyor, fakat ek elektrik üretimi, şarj altyapısı, finansman ve istikrarlı kamu politikası olmadan ölçeklenme sınırlı kalabilir.</p>

<p>Nairobi örneği, elektrikli ulaşımın yalnız araç teknolojisiyle değil; batarya, finansman, şebeke ve iş modeliyle birlikte ilerlediğini gösteriyor. Kentsel çevre baskısının başka bir boyutu için <a href="/haber/arktik-deniz-buzu-2026-minimumu">2026 Arktik deniz buzu değerlendirmesine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNEP'in 2 Ekim 2026 tarihli <a href="https://www.unep.org/news-and-stories/story/could-electric-vehicles-help-african-capital-clean-its-air-and-fight-climate" target="_blank" rel="noopener noreferrer">Nairobi elektrikli ulaşım dosyası</a> ile bağlantılı resmî kurum verileri temel alınarak derlenmiştir. Kapak temsili bir editoryal görseldir; belirli bir sürücüyü, şirketi veya gerçek trafik sahnesini göstermez.</p>
    `,
  }),
  editorial({
    slug: "larnaka-aqtivate-yuksek-basarimli-hesaplama-kuantum",
    title: "Larnaka'da AQTIVATE: Süper Bilgisayar, Yapay Zekâ ve Kuantum Aynı Masada",
    excerpt: "AQTIVATE konferansı, yüksek başarımlı hesaplama, makine öğrenmesi ve kuantum algoritmalarını fizik, mühendislik ve biyoloji problemleri çevresinde Larnaka'da buluşturdu.",
    category: "Teknoloji",
    published_at: "2026-10-04T09:05:00+03:00",
    cover_image: "/editorial/2026-10-04/larnaka-aqtivate-hesaplama.webp",
    original_source_url: "https://aqtivate.ucy.ac.cy/news/aqtivate-conference-held-in-cyprus/",
    content: `
<p>Larnaka, 28 Eylül–2 Ekim 2026 arasında yüksek başarımlı hesaplama, makine öğrenmesi ve kuantum algoritmalarını aynı programda buluşturan AQTIVATE konferansına ev sahipliği yaptı. Kıbrıs Üniversitesi bağlantılı projenin 2 Ekim tarihli duyurusuna göre doktora araştırmacıları, danışmanlar ve uzmanlar fizik, mühendislik ve biyolojideki hesaplama problemlerini birlikte ele aldı.</p>

<h2>“Exascale” ve kuantum başlıkları ne anlama geliyor?</h2>

<p>Programda çok büyük hesaplama sistemleri için modelleme ve ölçeklenebilir algoritmalar, makine öğrenmesi yöntemleri, kuantum algoritmaları ve tensör ağları öne çıktı. Uygulama alanları arasında kafes kuantum kromodinamiği, hesaplamalı akışkanlar dinamiği ve hesaplamalı biyoloji bulunuyor. Bu başlıkların ortak noktası, geleneksel yöntemlerle çözümü çok uzun sürebilen veya çok fazla bellek isteyen problemlere daha verimli yaklaşım araması.</p>

<p>Konferans duyurusu belirli bir bilimsel atılım ilan etmiyor; tamamlanan araştırmaların ve yöntemlerin paylaşıldığı bir buluşmayı kayda geçiriyor. Bu ayrım önemli çünkü kuantum hesaplama oturumunun varlığı, bugün kullanılan süper bilgisayarların yerini hemen kuantum makinelerin alacağı anlamına gelmiyor. AQTIVATE'ın yaklaşımı, yüksek başarımlı hesaplama, veri odaklı yöntemler ve kuantum araştırmasını birbirini tamamlayan araçlar olarak ele alıyor.</p>

<h2>Projenin eğitim boyutu</h2>

<p>AQTIVATE, Avrupa Birliği'nin Marie Skłodowska-Curie Doktora Ağları kapsamında desteklenen ortak bir eğitim ve araştırma programı. Proje özetine göre 15 doktora araştırmacısını kapsıyor; dokuz derece veren kurum, dört büyük araştırma merkezi ve Kıbrıs, Almanya, İtalya ile İsveç'teki dört ulusal süper bilgisayar merkezi ağda yer alıyor. Araştırmacıların sanayi veya süper bilgisayar merkezinde çalışma dönemi geçirmesi ve birden fazla kurumun ortak derece vermesi hedefleniyor.</p>

<p>Larnaka toplantısı bu ağın farklı alanlardan gelen çalışmalarını yüz yüze karşılaştırdığı bir ara durak oldu. Yerel ölçekte Kıbrıs'ın yalnız etkinliğe ev sahipliği yapmasını değil, hesaplama altyapısı ve araştırmacı eğitimi üzerinden Avrupa araştırma ağına katılımını da görünür kılıyor. Eğitimde yapay zekânın başka bir boyutu için <a href="/haber/kirsal-okullarda-yapay-zeka-ogretmen-yetkinligi">öğretmen yetkinliği yazısına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler AQTIVATE'ın 2 Ekim 2026 tarihli <a href="https://aqtivate.ucy.ac.cy/news/aqtivate-conference-held-in-cyprus/" target="_blank" rel="noopener noreferrer">konferans duyurusu</a> ve kurumun <a href="https://aqtivate.ucy.ac.cy/research-summary/" target="_blank" rel="noopener noreferrer">araştırma özeti</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek konferans salonu veya bilimsel veri görselleştirmesi değildir.</p>
    `,
  }),
  editorial({
    slug: "dso-kuresel-saglik-tahminleri-2023",
    title: "DSÖ Verileri: Dünya Daha Uzun Yaşıyor, Sağlıklı Yıllar Aynı Hızda Artmıyor",
    excerpt: "DSÖ’nün 2000–2023 dönemini kapsayan yeni tahminleri, yaşam beklentisinin pandemi öncesine yaklaştığını; kronik hastalıklar ve ruh sağlığı yükünün büyüdüğünü gösteriyor.",
    category: "Yaşam",
    published_at: "2026-10-03T11:08:00+03:00",
    cover_image: "/editorial/2026-10-03/dso-kuresel-saglik-tahminleri.webp",
    original_source_url: "https://www.who.int/naoero/news/detail-global/02-10-2026-new-who-estimates-show-changing-global-health-landscape",
    content: `
<p>Dünya Sağlık Örgütü’nün 2 Ekim’de yayımladığı Küresel Sağlık Tahminleri, yaşam süresinin COVID-19 dönemindeki düşüşten sonra toparlandığını, ancak sağlıklı geçirilen yılların aynı hızda geri dönmediğini gösteriyor. 2000–2023 dönemini kapsayan veri seti; ölüm nedenlerini, hastalık yükünü ve yaşam beklentisini ülke, bölge, yaş ve cinsiyet kırılımlarında karşılaştırıyor.</p>

<h2>Yaşam beklentisi toparlandı, sağlıklı süre geride kaldı</h2>

<p>Küresel yaşam beklentisi 2023’te 73,3 yıla ulaştı; bu değer 2019’daki 73,4 yıla çok yakın. Sağlıklı yaşam beklentisi ise 62,8 yılda kaldı ve pandemi öncesi düzeyin 0,4 yıl altında ölçüldü. İki gösterge arasındaki fark, yalnız ne kadar yaşandığını değil, bu sürenin ne kadarının hastalık veya engellilikle geçirildiğini de izlemek gerektiğini ortaya koyuyor. Bölgesel ve gelir düzeyine göre ayrılmış sonuçlar, küresel ortalamanın gerisindeki eşitsizlikleri de görünür kılıyor.</p>

<p>Bulaşıcı olmayan hastalıklar 2023’te dünya genelindeki ölümlerin yüzde 74’ünü oluşturdu; 2000’de bu oran yüzde 58’di. En sık on ölüm nedeninin sekizi bu grupta yer aldı. İskemik kalp hastalığı yaklaşık 9,5 milyon ölüm ve 210 milyon sağlıklı yaşam yılı kaybıyla başlıca yük olmaya devam etti.</p>

<h2>Diyabet, demans ve ruh sağlığı verileri ne söylüyor?</h2>

<p>Diyabete bağlı ölüm riski özellikle Güneydoğu Asya’da yükseldi. Alzheimer hastalığı ve diğer demanslar 2000’de 19’uncu sıradayken 2023’te küresel ölüm nedenleri arasında beşinci sıraya çıktı; demansa bağlı ölümler bu dönemde üç katına ulaştı. 2019–2023 arasında yaşa göre standartlaştırılmış sağlıklı yaşam yılı kaybı oranı depresyonda yaklaşık yüzde 20, kaygı bozukluklarında ise yaklaşık yüzde 45 arttı.</p>

<p>Bunlar doğrudan sayımlardan ibaret değil; ulusal ölüm kayıtları, DSÖ programları, BM ortakları ve bilimsel çalışmalardan üretilen karşılaştırılabilir tahminler. Bu nedenle ülke verilerinin kalitesi ve belirsizlik aralıkları sonuçları yorumlarken önem taşıyor. Yaşlanan nüfusa yönelik politika görünümü için <a href="/haber/saglikli-yaslanma-raporu-bakim-ve-veri-acigi">Sağlıklı Yaşlanma On Yılı ara raporuna</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ’nün 2 Ekim 2026 tarihli <a href="https://www.who.int/naoero/news/detail-global/02-10-2026-new-who-estimates-show-changing-global-health-landscape" target="_blank" rel="noopener noreferrer">küresel sağlık güncellemesi</a> ile kurumun <a href="https://www.who.int/data/global-health-estimates" target="_blank" rel="noopener noreferrer">Küresel Sağlık Tahminleri veri ve yöntem sayfası</a> karşılaştırılarak derlenmiştir. Bu yazı tıbbi tavsiye değildir. Kapak temsili bir editoryal görseldir; gerçek hasta veya veri ekranı göstermez.</p>
    `,
  }),
  editorial({
    slug: "jammertest-gps-spoofing-ve-sinyal-dogrulama",
    title: "GPS Noktası Neden Yanlış Yere Sıçrayabilir? Jammertest Ne Gösterdi?",
    excerpt: "Norveç’teki Jammertest, uydu navigasyon alıcılarını kontrollü karıştırma ve sahte sinyallerle sınadı; Galileo’nun yeni doğrulama hizmeti gerçek koşullarda denendi.",
    category: "Teknoloji",
    published_at: "2026-10-03T11:07:00+03:00",
    cover_image: "/editorial/2026-10-03/jammertest-uydu-navigasyonu.webp",
    original_source_url: "https://www.esa.int/Applications/Satellite_navigation/Jammertest_pumps_up_the_jam_in_Norway",
    content: `
<p>Telefondaki mavi nokta kaybolduğunda sorun her zaman harita uygulamasında olmayabilir. Norveç’in Andøya adasında yapılan Jammertest, uydu navigasyon alıcılarını kontrollü karıştırma ve sahte sinyal senaryolarına sokarak hangi sistemlerin konumunu koruyabildiğini sınadı. ESA’nın 2 Ekim’de yayımladığı değerlendirme, günlük cihazlardan kritik altyapıya kadar geniş bir alanda aynı temel riskin bulunduğunu gösteriyor.</p>

<h2>Karıştırma ile sahte konum aynı şey değil</h2>

<p>“Jamming” güçlü bir yayınla gerçek uydu sinyalini bastırıyor; alıcı konum hesaplayamadığı için nokta kaybolabiliyor. “Spoofing” ise alıcıya sahte sinyal vererek var görünen konumu yanlış yere taşıyor. “Meaconing” adı verilen yöntemde gerçek uydu sinyali yakalanıp başka yerde yeniden yayımlanıyor; cihazın saat veya konum hesabı böylece sapabiliyor.</p>

<p>Bu etkiler yalnız rota tarifini bozmuyor. Uydu navigasyonu havacılıkta, elektrik şebekelerinde, finansal zaman damgalarında ve acil yardım hizmetlerinde konumla birlikte hassas zaman bilgisi sağlıyor. Bu nedenle testte basit telefon ve spor saatlerinin yanı sıra özel antenler, izleme istasyonları, telekom altyapısı ve yeni uydu sinyalleri değerlendirildi. Kontrollü saha, geliştiricilerin laboratuvarda üretmesi zor olan farklı sinyal güçlerini, hareketli hedefleri ve değişen arazi koşullarını aynı hafta içinde karşılaştırmasına olanak sağladı.</p>

<h2>Galileo’nun yeni hizmeti neyi sınadı?</h2>

<p>16 Eylül’de beş Galileo uydusu iki saat boyunca yeni şifreli test sinyali yayımladı. Andøya’daki ve Hollanda’daki ESA laboratuvarındaki alıcılar, parazitli koşullarda bu sinyallerle konum hesapladı. ESA bunu yaklaşan Signal Authentication Service’in gerçek ortamda kurduğu ilk sivil doğrulanmış konum olarak tanımlıyor. Hizmet, mevcut navigasyon mesajı doğrulamasıyla birlikte alıcının sinyalin kaynağını kontrol etmesine yardım etmeyi amaçlıyor.</p>

<p>Bir saha başarısı, bütün cihazların her saldırıya karşı hazır olduğu anlamına gelmiyor. ESA onlarca terabayt verinin hâlâ işleneceğini ve farklı alıcıların sonuçlarının programlara aktarılacağını belirtiyor. Uydu verisinin güvenlikte başka bir kullanımı için <a href="/haber/earthcare-volkanik-kulu-ucus-guvenligi-icin-izledi">EarthCARE’nin uçuş güvenliği gözlemine</a> de göz atılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA’nın 2 Ekim 2026 tarihli <a href="https://www.esa.int/Applications/Satellite_navigation/Jammertest_pumps_up_the_jam_in_Norway" target="_blank" rel="noopener noreferrer">Jammertest değerlendirmesi</a> ve 17 Eylül tarihli <a href="https://www.esa.int/Applications/Satellite_navigation/Galileo/Galileo_s_first_civil_authenticated_position_fix_under_spoofing_conditions" target="_blank" rel="noopener noreferrer">Galileo sinyal doğrulama açıklaması</a> temel alınarak derlenmiştir. Kapak temsili bir editoryal görseldir; gerçek test sahası veya sinyal haritası değildir.</p>
    `,
  }),
  editorial({
    slug: "davinci-venus-sicaklik-testi",
    title: "DAVINCI, Venüs Sıcaklığına Karşı Altı Tur Testi Geçti",
    excerpt: "NASA’nın DAVINCI iniş sondasının mühendislik modeli, yaklaşık 465 dereceye çıkan altı ısı döngüsünde iç donanımı koruyabildiğini gösterdi.",
    category: "Bilim & Uzay",
    published_at: "2026-10-03T11:06:00+03:00",
    cover_image: "/editorial/2026-10-03/davinci-venus-isi-testi.webp",
    original_source_url: "https://www.nasa.gov/image-article/nasas-davinci-probe-can-stand-the-heat/",
    content: `
<p>NASA’nın DAVINCI görevi için geliştirilen iniş sondasının mühendislik modeli, Venüs yüzeyine yaklaşırken karşılaşacağı hızlı ısınmayı taklit eden testlerden geçti. NASA 2 Ekim’de sonucu yeniden öne çıkardı; deneylerin kendisi 28 Ağustos–10 Eylül arasında yapıldı. Bu tarih ayrımı önemli: yeni duyuru, yeni bir Venüs inişi veya yüzey ölçümü anlamına gelmiyor.</p>

<h2>Fırın testi nasıl kuruldu?</h2>

<p>Yaklaşık bir pilates topu büyüklüğündeki model, seramik kaplı bir test odasına yerleştirildi. Sıcaklık yaklaşık bir saat içinde 465 santigrat dereceye çıkarıldı; bu hız, sondanın Venüs atmosferinden yüzeye doğru 55–60 dakikalık inişinde beklenen ısınmayı taklit etti. Ekip aynı döngüyü toplam altı kez tekrarladı.</p>

<p>Modelin içine gerçek bilim araçları yerine onları temsil eden donanım yerleştirildi ve 100’den fazla termal sensörle izlendi. Her döngüde dış kabuk çok yüksek sıcaklığa maruz kalırken iç bölümün hassas sistemleri koruyup koruyamadığı ölçüldü. NASA, modelin altı çevrimi de hasarsız tamamladığını belirtiyor. Deney, yalnız dış kabuğun ayakta kalmasını değil; bağlantı noktaları, yalıtım ve iç sıcaklık dağılımının iniş süresince birlikte çalışmasını sınadı. Bu ölçümler, uçuş tasarımındaki güvenlik paylarının gözden geçirilmesine de veri sağlayacak.</p>

<h2>Sonda Venüs’te neyi araştıracak?</h2>

<p>DAVINCI’nin titanyum gövdesi hem güçlü ve hafif olmalı hem de aşındırıcı atmosfer koşullarına dayanmalı. Özel giriş portları, sıcak gazların ölçüm aygıtlarına kontrollü biçimde ulaşmasını sağlayacak. Araç atmosferdeki asal gazları ve başka molekülleri inceleyerek Venüs’ün kökeni, evrimi ve geçmişte su barındırıp barındırmadığı sorularına veri toplayacak.</p>

<p>Kameralar iniş sırasında yüzeyin yüksek çözünürlüklü görüntülerini elde etmeyi, radyo sistemi ise verileri yaklaşık 9 bin kilometre yukarıdaki taşıyıcı uzay aracına göndermeyi hedefliyor. Isı testi önemli bir mühendislik doğrulaması olsa da uçuş donanımının tamamlandığı veya görevin nihai onayı aldığı anlamına gelmiyor. Başka bir gezegen sistemi çalışması için <a href="/haber/webb-gezegen-carpismalarinin-toz-izlerini-okudu">Webb’in gezegen çarpışmaları araştırmasına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 2 Ekim 2026 tarihli <a href="https://www.nasa.gov/image-article/nasas-davinci-probe-can-stand-the-heat/" target="_blank" rel="noopener noreferrer">güncel görsel duyurusu</a> ile 24 Eylül tarihli <a href="https://science.nasa.gov/blogs/davinci/2026/09/24/nasas-davinci-beats-heat-in-preparation-for-blistering-venus-descent/" target="_blank" rel="noopener noreferrer">ayrıntılı test raporu</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek test fotoğrafı veya Venüs görüntüsü değildir.</p>
    `,
  }),
  editorial({
    slug: "webb-gezegen-carpismalarinin-toz-izlerini-okudu",
    title: "Webb, Gezegen Çarpışmalarının Toz İzlerini Nasıl Okudu?",
    excerpt: "James Webb Uzay Teleskobu, 21 aşırı enkaz diskindeki mineralleri inceleyerek Mars ve Ay büyüklüğündeki cisimlerin çarpışmalarını birbirinden ayıran izler buldu.",
    category: "Bilim & Uzay",
    published_at: "2026-10-02T09:07:00+03:00",
    cover_image: "/editorial/2026-10-02/webb-gezegen-carpismalari.webp",
    original_source_url: "https://science.nasa.gov/missions/webb/nasas-webb-provides-crash-course-on-planet-shattering-collisions/",
    content: `
<p>Genç yıldızların çevresindeki sıcak toz halkaları, gözle görülmeyen gezegen oluşum süreçlerinin enkazını taşıyor. NASA’nın 1 Ekim’de duyurduğu çalışmada James Webb Uzay Teleskobu ve arşivdeki Spitzer verileri kullanılarak 21 “aşırı enkaz diski” incelendi. Bulgular, tozun mineral bileşiminin çarpışmanın ölçeği hakkında ipucu verebildiğini gösteriyor; ancak araştırmacılar uzaktaki tek tek gezegenleri doğrudan görüntülemedi.</p>

<h2>Aşırı enkaz diski ne anlatıyor?</h2>

<p>Bir yıldız sistemi gençken gaz ve tozla dolu gezegen oluşum diskiyle çevrili oluyor. Gaz azaldıkça geride çarpışan küçük cisimlerin ürettiği daha seyrek enkaz kalıyor. Aşırı enkaz diskleri ise kayalık gezegenlerin bulunduğu bölgelere benzer uzaklıklarda alışılmadık miktarda sıcak toz içeriyor. NASA’ya göre eldeki gözlemler, genç yıldızların yaklaşık yüzde 1’inde bu evrenin görünür izlerine rastlandığını düşündürüyor.</p>

<p>Ekip, Webb’in orta kızılötesi tayflarıyla toz tanelerinin boyutunu ve mineral yapısını karşılaştırdı. Orta kızılötesi gözlemler, görünür ışıkta seçilemeyen mineral izlerini ayırarak doğrudan görüntülenemeyecek kadar küçük gezegen embriyolarının geçmişini dolaylı biçimde okumaya imkân veriyor. Örneklemin yaklaşık üçte biri silika bakımından zengindi. Araştırmacılar bunu, Mars büyüklüğündeki cisimlerin yüksek enerjili çarpışmalarında kayanın önemli bölümünün buharlaşmasıyla ilişkilendiriyor. Silikası daha düşük diskler ise Ay büyüklüğündeki cisimlerin daha düşük enerjili veya sıyıran çarpışmalarından doğmuş olabilir.</p>

<h2>Bizim Güneş Sistemimizle bağlantı nerede?</h2>

<p>Silika zengini disklerin 300 milyon yıldan genç yıldızlarda görülmesi, kayalık gezegenlerin ilk birkaç yüz milyon yılda şekillenebileceğini öngören modellerle uyumlu. Dünya ile Mars büyüklüğündeki varsayımsal Theia’nın çarpışmasının Ay’ı oluşturduğu düşüncesi de benzer bir döneme yerleşiyor. Bu benzerlik, incelenen sistemlerin Güneş Sistemimizin geçmişine bire bir kopya olduğu anlamına gelmiyor.</p>

<p>Örneklem sınırlı: yaşlı yıldız ölçütlerine uyan yalnız üç disk bulunuyor. Bu nedenle silika ile yaş arasındaki bağın yeni gözlemlerle sınanması gerekiyor. Roman teleskobunun başka bir doğrudan görüntüleme adımı için <a href="/haber/roman-ilk-koronagraf-isigi-ve-hassas-yonelim">ilk koronagraf ışığı haberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 1 Ekim 2026 tarihli <a href="https://science.nasa.gov/missions/webb/nasas-webb-provides-crash-course-on-planet-shattering-collisions/" target="_blank" rel="noopener noreferrer">Webb bilim duyurusu</a> ile <a href="https://doi.org/10.3847/1538-4357/ae88fe" target="_blank" rel="noopener noreferrer">The Astrophysical Journal makalesi</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek bir çarpışma veya teleskop fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "earthcare-volkanik-kulu-ucus-guvenligi-icin-izledi",
    title: "EarthCARE, Volkanik Külün Uçuş Seviyesindeki Katmanlarını Ölçtü",
    excerpt: "ESA’nın EarthCARE uydusu, Anak Krakatau püskürmesindeki kül, sülfat ve bulut katmanlarını dikey olarak ayırarak havacılık tahminlerinin doğrulanmasına katkı sağladı.",
    category: "Bilim & Uzay",
    published_at: "2026-10-02T09:06:00+03:00",
    cover_image: "/editorial/2026-10-02/earthcare-volkanik-kul.webp",
    original_source_url: "https://www.esa.int/Applications/Observing_the_Earth/FutureEO/EarthCARE/EarthCARE_s_view_of_volcanic_plume_boosts_air_safety",
    content: `
<p>Volkanik bir bulutun uydu görüntüsünde nerede olduğu kadar, hangi yükseklikte bulunduğu da uçuş güvenliği için önemli. Avrupa Uzay Ajansı’nın 1 Ekim tarihli açıklamasına göre EarthCARE uydusu, eylülde faaliyeti artan Endonezya’daki Anak Krakatau’nun bulutunu dikey katmanlarıyla ölçtü. Veriler, Darwin Volkanik Kül Danışma Merkezi’nin üst atmosferde batıya ilerleyen bileşenin yüksekliğini sınamasına yardımcı oldu.</p>

<h2>Lidar ve radar aynı buluta farklı bakıyor</h2>

<p>EarthCARE dört aygıt taşıyor. ATLID adlı atmosferik lidar, morötesi lazer darbelerinin parçacıklardan geri saçılmasını ölçerek aerosol katmanlarının yüksekliği ve yoğunluğu hakkında profil çıkarıyor. Bulut profilleme radarı ise daha uzun dalga boyu nedeniyle daha büyük parçacıklara duyarlı. Çok tayflı görüntüleyici ve geniş bant radyometre de bulutların, aerosollerin ve Dünya’nın enerji dengesinin birlikte incelenmesini sağlıyor.</p>

<p>5 Eylül tarihli geçişte araçlar; ince ve kalın sülfat katmanları, ince kül ve daha iri kül olabileceği düşünülen ayrı bir yapı saptadı. Dikey profil, yalnız üstten çekilmiş bir görüntünün ayıramadığı katmanların yolcu uçaklarının kullandığı irtifalarla nerede kesiştiğini görmeyi kolaylaştırıyor. Radar, kaynaktan yaklaşık 200 kilometre uzakta yüzeyden 6 kilometre yüksekliğe kadar uzanan büyük parçacık işareti gördü. Araştırmacılar bunun iri kül kümeleri olduğu yorumunun henüz doğrulanması gerektiğini özellikle belirtiyor.</p>

<h2>Uçuş tahminine katkısı ne oldu?</h2>

<p>Volkanik kül motorlara zarar verebilir, kokpit camını aşındırarak görüşü azaltabilir; kükürt dioksit gibi gazlar da kabin havası açısından risk oluşturabilir. Bu nedenle dünyadaki dokuz Volkanik Kül Danışma Merkezi, uçuş ekiplerine bölgesel uyarılar hazırlıyor. EarthCARE’nin lidar verisi, bulutun yaklaşık 15 kilometredeki üst bileşeninin tahmin edilen yönde ilerlediğini doğrulamaya destek verdi.</p>

<p>Tek bir uydu geçişi bulutun bütün zaman içindeki davranışını göstermiyor ve güvenli rota kararının tek kaynağı değil. Meteorolojik modeller, başka uydular ve saha gözlemleri birlikte kullanılıyor. Farklı bir volkanı radar görüntüleriyle izleyen çalışma için <a href="/haber/nisar-kamcatka-volkanini-uzaydan-adim-adim-izledi">NISAR’ın Kamçatka gözlemine</a> de göz atılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA’nın 1 Ekim 2026 tarihli <a href="https://www.esa.int/Applications/Observing_the_Earth/FutureEO/EarthCARE/EarthCARE_s_view_of_volcanic_plume_boosts_air_safety" target="_blank" rel="noopener noreferrer">volkanik bulut incelemesi</a> ve kurumun <a href="https://www.esa.int/Applications/Observing_the_Earth/FutureEO/EarthCARE" target="_blank" rel="noopener noreferrer">EarthCARE görev sayfası</a> temel alınarak derlenmiştir. Kapak temsili bir editoryal görseldir; gerçek Anak Krakatau görüntüsü veya uçuş rotası değildir.</p>
    `,
  }),
  editorial({
    slug: "saglikli-yaslanma-raporu-bakim-ve-veri-acigi",
    title: "Sağlıklı Yaşlanmada İlerleme Var; Bakım, Finansman ve Veri Açığı Sürüyor",
    excerpt: "BM Sağlıklı Yaşlanma On Yılı ara raporu, yaş ayrımcılığı yasaları ve uzun süreli bakım politikalarında ilerleme saptarken finansman ve izleme açıklarına dikkat çekiyor.",
    category: "Yaşam",
    published_at: "2026-10-02T09:05:00+03:00",
    cover_image: "/editorial/2026-10-02/saglikli-yaslanma-raporu.webp",
    original_source_url: "https://www.who.int/philippines/news/detail-global/01-10-2026-un-decade-of-healthy-ageing-midpoint-report-finds-progress--calls-for-greater-investment",
    content: `
<p>Dünya Sağlık Örgütü’nün koordinasyonuyla hazırlanan BM Sağlıklı Yaşlanma On Yılı ara raporu, ülkelerin yaş ayrımcılığı, uzun süreli bakım ve yaş dostu çevrelerde ilerlediğini; buna karşılık kaynak ve veri açıklarının 2030 hedeflerini yavaşlattığını gösteriyor. Rapor 28 Eylül’de BM Genel Kuruluna iletildi, DSÖ ise temel bulguları 1 Ekim’de yayımladı.</p>

<h2>Hangi alanlarda ilerleme ölçüldü?</h2>

<p>Yaşa dayalı ayrımcılığa karşı mevzuatı bulunan ülkelerin oranı 2018’de yüzde 44,5 iken son değerlendirmede yüzde 57,7’ye çıktı. Ulusal uzun süreli bakım politikası bildirenlerin oranı da 2023’teki yüzde 49’dan yüzde 56,7’ye yükseldi. Ülkelerin yüzde 54,6’sı yaş dostu çevre programları ve aynı oranda ülke yaşlılara yönelik kapsamlı sağlık ve sosyal değerlendirmeler bildirdi.</p>

<p>Bu göstergeler, bir yasanın veya politikanın her bölgede aynı kalitede uygulandığını kanıtlamıyor. Rapora göre yaşlanma konusunda aktif çok paydaşlı platform bildiren ülkelerin oranı 2020’de yüzde 53,1 iken yüzde 43,3’e geriledi. Üçte birden fazla ülke, uzun süreli bakım geliştirmek için çok az ya da hiç özel kaynak ayırmadığını belirtti.</p>

<h2>Veri açığı neden günlük hayatı etkiliyor?</h2>

<p>Ülkelerin yalnız yüzde 22,7’si yaşlıların sağlık durumunu zaman içinde izleyebiliyor. İşitme cihazı, gözlük veya yürüteç gibi yardımcı ürünlere erişimi güvence altına alan mevzuatın bulunduğu ülkelerin oranı ise yüzde 45,4. Sağlık, gelir, barınma ve bakım ihtiyacı düzenli ölçülmediğinde aynı yaştaki herkesin aynı gereksinime sahip olduğu varsayımıyla plan yapılabiliyor.</p>

<p>Dünya genelinde 60 yaş ve üzerindeki nüfus 2020’de 1 milyarı geçti; 2050’de 2,1 milyara ulaşması bekleniyor. Daha uzun yaşam, tek başına sağlıklı ve bağımsız geçirilen yılların arttığı anlamına gelmiyor. Bu nedenle rapor, hizmetlerin yaşlıların kendi deneyimleriyle birlikte tasarlanmasını, ulusal bütçe ve izleme sistemlerinin güçlendirilmesini istiyor. Entegre sağlık hizmetlerinin başka bir örneği için <a href="/haber/tuberkuloz-ve-hiv-bakiminda-entegre-model-cagrisi">tüberküloz ve HIV bakım modeli haberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ’nün 1 Ekim 2026 tarihli <a href="https://www.who.int/philippines/news/detail-global/01-10-2026-un-decade-of-healthy-ageing-midpoint-report-finds-progress--calls-for-greater-investment" target="_blank" rel="noopener noreferrer">ara rapor özeti</a> ve kurumun <a href="https://www.who.int/initiatives/decade-of-healthy-ageing" target="_blank" rel="noopener noreferrer">Sağlıklı Yaşlanma On Yılı sayfası</a> temel alınarak derlenmiştir. Bu yazı tıbbi tavsiye değildir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek rapor katılımcılarını göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "kalabalik-etkinliklerde-asiri-sicak-rehberi",
    title: "Kalabalık Etkinliklerde Aşırı Sıcağa Karşı Yeni DSÖ Rehberi Ne Öneriyor?",
    excerpt: "DSÖ’nün yeni rehberi, spor karşılaşmaları, festivaller ve kitlesel buluşmalarda sıcak riskinin su, gölge, program ve sağlık hizmetleri birlikte planlanarak azaltılabileceğini vurguluyor.",
    category: "Yaşam",
    published_at: "2026-10-01T09:05:00+03:00",
    cover_image: "/editorial/2026-10-01/kalabalik-etkinlik-asiri-sicak.webp",
    original_source_url: "https://www.who.int/hongkongchina/news/detail-global/30-09-2026-who-releases-new-guidance-to-prevent-heat-related-illness-at-mass-gatherings",
    content: `
<p>Açık hava konseri, spor karşılaşması, hac yolculuğu veya büyük bir kültür festivali; sıcak hava ile yoğun kalabalık birleştiğinde yalnız katılımcıları değil çalışanları, gönüllüleri ve yerel sağlık sistemini de zorlayabiliyor. Dünya Sağlık Örgütü’nün 30 Eylül’de yayımladığı yeni paket, sıcak riskini etkinlik planının yan başlığı değil, temel güvenlik ve operasyon konusu olarak ele alıyor.</p>

<h2>Tek çözüm “daha çok su içmek” değil</h2>

<p>DSÖ’nün 1980–2025 arasındaki çalışmaları inceleyen kanıt derlemesi, kitlesel etkinliklerde yaklaşık yarım milyon tıbbi başvuru ve 22 binden fazla sıcakla ilişkili hastalık kaydı saptadı. Buna karşılık iyi örgütlenmiş saha sağlık sistemi bulunan etkinliklerde hastaların yüzde 90’dan fazlası mekânda tedavi edilebildi. Bu oran, hazırlığın ambulans ve hastane yükünü de azaltabileceğine işaret ediyor.</p>

<p>Rehber tek bir önleme dayanmıyor. Güvenli içme suyu ve tuvaletlere kolay erişim, gölgeli veya serinleme alanları, günün en sıcak saatlerine göre program değişikliği, kalabalık akışının düzenlenmesi, çalışanlar için dinlenme planı, açık risk iletişimi ve gerçek zamanlı sağlık izlemi birlikte ele alınıyor. Mekân tasarımı, ulaşım ve güvenlik ekipleri de sağlık planının parçası sayılıyor.</p>

<p>Yaşlılar, çocuklar, hamileler, kronik hastalığı bulunanlar ve sıcak ortamda uzun süre çalışan görevliler için ek koruma gerekebiliyor. Bu grupların serin alanlara ve sağlık desteğine erişimi önceden planlanmalı.</p>

<h2>Risk etkinlik başlamadan ölçülmeli</h2>

<p>Yeni paket; uygulama rehberi, sistematik incelemeler, iletişim kaynakları ve ayrı bir risk değerlendirme aracı içeriyor. Değerlendirmenin yalnız hava sıcaklığına bakmaması gerekiyor. Nem, güneş altında kalma süresi, fiziksel efor, kalabalık yoğunluğu, suya erişim ve yerel sağlık kapasitesi birlikte değerlendiriliyor. Hazırlık, etkileri azaltma ve etkinlik sonrası değerlendirme aşamalarının tamamında aynı yaklaşımın sürdürülmesi öneriliyor.</p>

<p>Rehber, belirli bir etkinliğin otomatik olarak güvenli olduğu anlamına gelmiyor ve ulusal kuralların yerine geçmiyor. Organizatörlerin yerel hava uyarıları, iş sağlığı yükümlülükleri ve acil durum planlarıyla birlikte kullanacağı bir çerçeve sunuyor. Dünya çapındaki daha geniş sağlık hazırlığı yaklaşımı için <a href="/haber/dunya-yeni-pandemilere-hazirlik-taahhudunu-yeniledi">küresel pandemi hazırlığı taahhüdü</a> de incelenebilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ’nün 30 Eylül 2026 tarihli <a href="https://www.who.int/hongkongchina/news/detail-global/30-09-2026-who-releases-new-guidance-to-prevent-heat-related-illness-at-mass-gatherings" target="_blank" rel="noopener noreferrer">haber duyurusu</a> ile kurumun 120 sayfalık <a href="https://www.who.int/publications/i/item/9789240124332" target="_blank" rel="noopener noreferrer">uygulama rehberi</a> karşılaştırılarak derlenmiştir. Bu yazı tıbbi tavsiye değildir. Kapak temsili bir editoryal görseldir; gerçek bir etkinliği göstermez.</p>
    `,
  }),
  editorial({
    slug: "roman-ilk-koronagraf-isigi-ve-hassas-yonelim",
    title: "Roman Uzay Teleskobu İlk Koronagraf Işığını Aldı: Test Ne Kanıtladı?",
    excerpt: "NASA’nın Roman teleskobu hassas yönelim testlerini geçti; koronagrafı da ilk kez kozmik ışık alarak odaklanmış görüntü üretebildiğini gösterdi.",
    category: "Bilim & Uzay",
    published_at: "2026-10-01T09:04:00+03:00",
    cover_image: "/editorial/2026-10-01/roman-koronagraf-ilk-isik.webp",
    original_source_url: "https://science.nasa.gov/blogs/roman/2026/09/30/nasa-checks-roman-guidance-system-takes-first-coronagraph-observation/",
    content: `
<p>NASA’nın Nancy Grace Roman Uzay Teleskobu, bilim gözlemlerine hazırlanırken iki önemli devreye alma adımını tamamladı. Teleskobun hassas yönelim sistemi 15–21 Eylül arasında yapılan testleri geçti; Koronagraf Aygıtı ise 22 Eylül’de ilk kez uzaydan gelen ışığı aldı. Sonuç, sistemlerin çalıştığını gösteren erken bir mühendislik kilometre taşı olsa da henüz yeni bir ötegezegen keşfi anlamına gelmiyor.</p>

<h2>Teleskop hedefte nasıl sabit kalıyor?</h2>

<p>Roman’ın ana kamerası Geniş Alan Aygıtı’ndaki 18 dedektörün küçük bir bölümü, konumu iyi bilinen ayrı kılavuz yıldızları hızla izlemek için kullanılıyor. Yönelim kontrol sistemi teleskobu hedefe çevirdikten sonra hassas kılavuz sistemi yıldızların konumunu saniyede yaklaşık dört kez bildiriyor. Uzay aracı da olası kaymayı çok küçük hareketlerle düzeltiyor.</p>

<p>NASA’ya göre testler, teleskobun Geniş Alan Aygıtı gözlemlerinde yarım saat; daha uzun süren koronagraf gözlemlerinde sekiz saat boyunca derecenin yüz binde birinden daha iyi kararlılıkla hedefte kalabildiğini gösterdi. Bu hassasiyet, dakikalar veya saatler boyunca toplanan ışığın bulanıklaşmaması için gerekli.</p>

<h2>İlk koronagraf görüntüsü ne anlattı?</h2>

<p>İlk adımda aygıt, Büyük Macellan Bulutu’ndaki sönük bir yıldızı görüntüledi. Dedektörler kirleticilerin yüzeye yapışmasını önlemek için nihai çalışma sıcaklığından daha sıcak tutulduğundan görüntüde beklenen gürültü vardı. Daha sonra dedektörler soğutuldu ve ekip, gökyüzünün seçilen başka bir bölümünde beklediği çok sayıda yıldızı gördü. NASA bu aşamayı, ışığın sistemden geçtiğini ve aygıtın odaklanmış görüntü üretebildiğini doğrulayan sınırlı test olarak tanımlıyor.</p>

<p>Koronagrafın asıl amacı, parlak yıldız ışığını maskeler ve biçimi değiştirilebilen aynalarla bastırarak yanındaki çok daha sönük gezegenleri ve toz disklerini doğrudan görüntülemeyi denemek. Bunun için giderek karmaşıklaşan kalibrasyonlar tamamlanacak. Evreni farklı dalga boylarında inceleyecek başka bir görev için <a href="/haber/prima-uzay-teleskobu-evrenin-soguk-yuzunu-arayacak">PRIMA uzay teleskobu haberine</a> de bakılabilir.</p>

<p>Önümüzdeki testler, yıldız ışığını bastıran optik bileşenlerin uzay ortamında birlikte ne kadar kararlı çalıştığını sınayacak. Bilimsel performans ancak bu kalibrasyonların ardından değerlendirilebilecek.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 30 Eylül 2026 tarihli <a href="https://science.nasa.gov/blogs/roman/2026/09/30/nasa-checks-roman-guidance-system-takes-first-coronagraph-observation/" target="_blank" rel="noopener noreferrer">devreye alma güncellemesi</a> ve kurumun <a href="https://science.nasa.gov/mission/roman-space-telescope/coronagraph/" target="_blank" rel="noopener noreferrer">Roman Koronagrafı tanıtımı</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek teleskop fotoğrafı veya bilimsel görüntü değildir.</p>
    `,
  }),
  editorial({
    slug: "kirsal-okullarda-yapay-zeka-ogretmen-yetkinligi",
    title: "Kırsal Okullarda Yapay Zekâ: Donanımdan Önce Öğretmen Yetkinliği",
    excerpt: "UNESCO’nun Çin ve Güneydoğu Asya’dan eğitimcileri buluşturan programı, kırsal okullarda yapay zekâ ve STEM dönüşümünün öğretmen eğitimiyle birlikte ilerlemesi gerektiğini vurguluyor.",
    category: "Teknoloji",
    published_at: "2026-10-01T09:03:00+03:00",
    cover_image: "/editorial/2026-10-01/kirsal-okul-ai-ogretmen.webp",
    original_source_url: "https://www.unesco.org/en/articles/china-southeast-asia-programme-strengthens-teacher-capacity-ai-and-stem-education-rural-communities",
    content: `
<p>Kırsal bir okula bilgisayar veya yapay zekâ aracı götürmek, tek başına eğitimde dijital dönüşüm sağlamıyor. UNESCO’nun 30 Eylül’de duyurduğu Çin–Güneydoğu Asya kapasite programı, altyapı yatırımı ile öğretmenlerin teknoloji, etik ve pedagojik kullanım becerilerinin birlikte geliştirilmesi gerektiğini öne çıkarıyor.</p>

<p>17–23 Ağustos’ta Pekin’de düzenlenen programa Çin ve Güneydoğu Asya’dan 100’den fazla eğitim politikacısı, okul yöneticisi, öğretmen ve uzman katıldı. Çalışmalar; yapay zekâ okuryazarlığı, STEM eğitimi, dijital eşitlik ve kırsal ya da yeterince hizmet alamayan topluluklarda teknolojinin kullanımı üzerine deneyim paylaşımına odaklandı. Katılımcılar okulları, eğitim kurumlarını ve teknoloji paydaşlarını da ziyaret etti.</p>

<h2>Öğretmenin rolü neden merkezde?</h2>

<p>Bir aracın sınıfta bulunması, öğrencinin ne öğrendiğini veya bilginin güvenilir biçimde kullanıldığını garanti etmiyor. Öğretmen; aracın ders hedefiyle ilişkisini kuruyor, hatalı çıktıları sorgulatıyor, öğrencilerin kişisel verilerini koruyor ve erişim farklılıklarının yeni bir eşitsizliğe dönüşmesini önlemeye çalışıyor. Programın ortak mesajı da teknolojinin eğitime katkı sağlayabileceği, ancak anlamlı ve kapsayıcı öğrenmeyi öğretmenin mümkün kıldığı yönünde.</p>

<h2>Yapay zekâ yetkinliği hangi becerileri içeriyor?</h2>

<p>UNESCO’nun öğretmenler için yapay zekâ yetkinlik çerçevesi 15 beceriyi beş alanda topluyor: insan merkezli yaklaşım, yapay zekâ etiği, temel bilgiler ve uygulamalar, yapay zekâ pedagojisi ve mesleki öğrenme. “Edinme, derinleştirme ve üretme” aşamaları, tek seferlik bir araç tanıtımı yerine sürekli mesleki gelişim öngörüyor.</p>

<p>Programın düzenlenmiş olması, katılımcı ülkelerde kırsal okulların altyapı veya öğretmen açığının çözüldüğünü kanıtlamıyor. Sınıf sonuçlarını değerlendirmek için eğitimin yerel müfredata nasıl aktarıldığı, öğretmenlere uzun vadeli destek verilip verilmediği ve öğrenciler arasındaki erişim farklarının ölçülmesi gerekiyor. Yapay zekânın bilgi üretimindeki daha geniş etkisi için <a href="/haber/yapay-zeka-bilim-kulturunun-yerini-alabilir-mi">bilim kültürü ve yapay zekâ haberine</a> de göz atılabilir.</p>

<p>İnternet bağlantısı, cihaz bakımı, yerel dilde içerik ve teknik destek sürekliliği de öğretmenin öğrendiğini sınıfta uygulayabilmesini doğrudan etkiliyor. Bu nedenle başarı yalnız dağıtılan cihaz sayısıyla ölçülemez.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO’nun 30 Eylül 2026 tarihli <a href="https://www.unesco.org/en/articles/china-southeast-asia-programme-strengthens-teacher-capacity-ai-and-stem-education-rural-communities" target="_blank" rel="noopener noreferrer">program duyurusu</a> ve kurumun <a href="https://www.unesco.org/en/articles/ai-competency-framework-teachers" target="_blank" rel="noopener noreferrer">öğretmenler için yapay zekâ yetkinlik çerçevesi</a> temel alınarak derlenmiştir. Kapak temsili bir editoryal görseldir; gerçek bir okul veya program katılımcısını göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "montana-yangin-bulutunda-nadir-pileus-gozlemi",
    title: "Montana’daki Yangın Bulutunun Üzerinde Nadir Bir “Şapka” Görüldü",
    excerpt: "NASA’nın araştırma uçağı, Sand Creek yangınının oluşturduğu pirokümülüsün üzerinde yalnızca birkaç dakika yaşayan pileus bulutunu 50 tayfsal bantta görüntüledi.",
    category: "Bilim & Uzay",
    published_at: "2026-09-30T09:13:00+03:00",
    cover_image: "/editorial/2026-09-30/montana-yangin-bulutu-pileus.webp",
    original_source_url: "https://science.nasa.gov/earth/earth-observatory/fire-cloud-with-a-pileus-on-top/",
    content: `
<p>Montana’daki Sand Creek orman yangınının üzerinde yükselen dumanlı pirokümülüs bulutu, 11 Ağustos’ta çok kısa ömürlü başka bir bulutla örtüldü. NASA’nın ER-2 araştırma uçağındaki MASTER aygıtı, pirokümülüsün tepesinde ince ve düzgün bir tabaka gibi duran pileus bulutunu görüntüledi. “Şapka” anlamına gelen Latince kökten adını alan bu bulut türü biliniyor; ancak bir yangın bulutuyla etkileşiminin bu ayrıntıda kaydedilmesi nadir.</p>

<h2>Bulutun üzerinde bulut nasıl oluştu?</h2>

<p>Yangının ısıttığı hava çok hızlı yükselerek üstündeki daha nemli yatay hava katmanını yukarı itti. Yükselen hava soğuyunca içerdiği su buharı yoğunlaştı ve pirokümülüsün üzerinde pürüzsüz pileus tabakası oluştu. Süreç, nemli havanın bir dağın üzerinden geçerken yükselip bulut oluşturmasına benziyor; burada geçici “dağ” görevini büyüyen yangın bulutu üstlendi.</p>

<p>Pileus bulutları çoğu zaman birkaç dakika içinde alttaki güçlü konveksiyon tarafından yutuluyor. Araştırmacılar uçuş sırasında duman sütununu yaklaşık 30 dakikada bir görüntüledi; pileus yalnızca tek sahnede açıkça seçilebildi. Bu kısa pencere, yangın dumanı içindeki son derece güçlü yukarı hava hareketlerinin doğrudan işareti sayılıyor.</p>

<h2>Tek kare neden 50 farklı ölçüm içeriyor?</h2>

<p>MASTER görünür ışıktan kızılötesine uzanan 50 tayfsal bantta veri topluyor. Doğal renkli görüntü duman, su ve bulut biçimini gösterirken kısa dalga kızılötesi bantlar yanmış alanı ve çevredeki etkin yangın noktalarını ayırabiliyor. Aynı anda uçağın aşağı bakan radarları da bulutun iç yapısını inceledi. Böylece ekip, yüzeydeki yangının davranışını yükselen duman sütunu ve bulut süreçleriyle birlikte haritalayabildi.</p>

<p>Gözlem 17.40’ta, yangın Mount Comet’in batı yamacında rüzgâr ve arazi kanallarıyla hızlanırken yapıldı. Tek başına pileus görüntüsü yangının gelecekte nasıl ilerleyeceğini göstermiyor; fakat NASA’nın INSPYRE kampanyası için yüzey yangını ile üst atmosferdeki süreçleri aynı anda ölçmenin neden değerli olduğunu ortaya koyuyor. Farklı bir doğal olayı uzaydan izleyen çalışma için <a href="/haber/nisar-kamcatka-volkanini-uzaydan-adim-adim-izledi">NISAR’ın Kamçatka volkanı gözlemi</a> de okunabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA Earth Observatory’nin 29 Eylül 2026 tarihli <a href="https://science.nasa.gov/earth/earth-observatory/fire-cloud-with-a-pileus-on-top/" target="_blank" rel="noopener noreferrer">gözlem yazısı</a> ve NASA’nın <a href="https://espo.nasa.gov/inspyre" target="_blank" rel="noopener noreferrer">INSPYRE görev sayfası</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek yangın veya uçuş fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "tuberkuloz-ve-hiv-bakiminda-entegre-model-cagrisi",
    title: "Tüberküloz ve HIV Bakımında Aynı Kapıya Çıkan Sistem Neden Gerekli?",
    excerpt: "DSÖ Avrupa ve Sınır Tanımayan Doktorlar, Doğu Avrupa ile Orta Asya’da tüberküloz ve HIV hizmetlerini tek bakım zincirinde buluşturmak için işbirliği başlattı.",
    category: "Dünya",
    published_at: "2026-09-30T09:12:00+03:00",
    cover_image: "/editorial/2026-09-30/tb-hiv-entegre-bakim.webp",
    original_source_url: "https://www.who.int/belarus/news/item/29-09-2026-who-europe-and-msf-join-forces-to-improve-tb-and-hiv-care-across-eastern-europe-and-central-asia",
    content: `
<p>Doğu Avrupa ve Orta Asya’da tüberküloz, ilaca dirençli tüberküloz ve HIV aynı kişileri ve toplulukları sıkça etkiliyor. Dünya Sağlık Örgütü Avrupa Bölge Ofisi ile Sınır Tanımayan Doktorlar (MSF), hastaların ayrı kurumlar arasında kaybolmasını azaltmak için tanı, tedavi ve sosyal desteği tek bakım zincirinde birleştiren modeller üzerinde çalışacaklarını açıkladı.</p>

<h2>Rakamlar hangi boşluğu gösteriyor?</h2>

<p>DSÖ’nün tahminine göre Avrupa Bölgesi’nde 2024’te yaklaşık 204 bin kişi tüberküloza yakalandı; 161 bin 569 yeni veya tekrarlayan vaka bildirildi. Bu fark, hastalanan yaklaşık her beş kişiden birinin teşhis edilmediğini ya da kayıtlara girmediğini gösteriyor. Ortak DSÖ-ECDC gözetim raporu ayrıca yeni vakaların yüzde 23’ünde çok ilaca direnç bulunduğunu; küresel oranın yüzde 3,2 olduğunu belirtiyor.</p>

<p>Bölge 2015–2024 arasında tüberküloz görülme sıklığını yüzde 39 azaltarak önemli ilerleme kaydetti. Yine de 2025 için belirlenen yüzde 50 azalma hedefinin gerisinde kaldı. HIV bağışıklık sistemini zayıflattığı için tüberküloza yakalanma ve hastalığın ağır seyretme riskini artırıyor; tüberküloz da HIV ile yaşayan kişilerde önde gelen ölüm nedenlerinden biri olmayı sürdürüyor.</p>

<h2>Entegre bakım neyi değiştirebilir?</h2>

<p>Ayrı hizmetler hastanın farklı günlerde farklı merkezlere gitmesine, test sonuçlarının parçalanmasına ve tedavi takibinin kesilmesine yol açabiliyor. Entegre model; tüberküloz ve HIV testlerini, ilaç tedavilerini, ruh sağlığı ve sosyal desteği aynı ekip içinde koordine etmeyi amaçlıyor. Hızlı tanı ve ilaç duyarlılık testleri uygun tedaviyi erkenden seçmeye, daha kısa ve ağızdan alınan rejimler ise takibi kolaylaştırmaya yardımcı olabilir.</p>

<p>Taşkent’te 29–30 Eylül’de yapılan buluşma, DSÖ, MSF ve Özbekistan Sağlık Bakanlığını bölgedeki uygulayıcılarla bir araya getiriyor. Duyuru tek başına hizmetlerin bütün ülkelerde hemen değiştiği anlamına gelmiyor; etkisi, geliştirilen modelin yerel sağlık sistemlerine aktarılması ve tanı ile tedavi sonuçlarının şeffaf biçimde izlenmesiyle ölçülebilecek. Sağlık sistemlerinin daha geniş hazırlık gündemi için <a href="/haber/dunya-yeni-pandemilere-hazirlik-taahhudunu-yeniledi">küresel pandemi hazırlığı taahhüdü</a> de incelenebilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ Avrupa’nın 29 Eylül 2026 tarihli <a href="https://www.who.int/belarus/news/item/29-09-2026-who-europe-and-msf-join-forces-to-improve-tb-and-hiv-care-across-eastern-europe-and-central-asia" target="_blank" rel="noopener noreferrer">işbirliği açıklaması</a> ile ECDC ve DSÖ’nün <a href="https://www.ecdc.europa.eu/en/publications-data/tuberculosis-surveillance-and-monitoring-europe-2026-2024-data" target="_blank" rel="noopener noreferrer">2026 gözetim raporu</a> karşılaştırılarak derlenmiştir. Bu bir tıbbi tavsiye değildir. Kapak temsili bir editoryal görseldir; gerçek hasta veya klinik göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "dil-haklari-ve-ceviri-teknolojilerinde-kimin-sesi-var",
    title: "Çeviri Teknolojilerinde Kimin Sesi Var? Dil Hakkı Neden Veriyle Başlıyor?",
    excerpt: "UNESCO’nun Uluslararası Çeviri Günü buluşması, düşük kaynaklı ve Yerli dillerin dijital araçlarda görünmesi için teknoloji kadar topluluk onayı ve veri yönetimini de öne çıkarıyor.",
    category: "Kültür",
    published_at: "2026-09-30T09:11:00+03:00",
    cover_image: "/editorial/2026-09-30/dil-haklari-ceviri-teknolojileri.webp",
    original_source_url: "https://www.unesco.org/en/articles/linguistic-diversity-and-language-rights-power-being-understood",
    content: `
<p>Bir dili konuşabilmek, kişinin kamu hizmetinde, eğitimde veya internette anlaşılacağı anlamına gelmiyor. UNESCO ve Translation Commons’ın 30 Eylül Uluslararası Çeviri Günü kapsamında düzenlediği 2026 buluşması, dil çeşitliliğini kültürel bir zenginliğin ötesinde bilgiye erişim ve katılım hakkı olarak ele alıyor. Gündemin merkezinde Yerli diller, çeviri teknolojileri ve dil verisinin kim tarafından yönetildiği bulunuyor.</p>

<h2>Dijital araçlar neden her dili eşit görmüyor?</h2>

<p>Otomatik çeviri, konuşma tanıma ve metin üretme sistemleri çok miktarda dijital örneğe dayanıyor. İnternette az temsil edilen bir dil için yazılı ve sesli veri sınırlıysa sistem daha fazla hata yapabiliyor veya o dili hiç desteklemeyebiliyor. Yazı sistemi, lehçe farklılıkları ve yerel anlamlar da yalnızca kelime eşleştirmeyle çözülemiyor. Bu durum eğitim materyalinden acil durum duyurusuna kadar birçok alanda eşitsizlik yaratabiliyor.</p>

<p>Daha çok veri toplamak tek başına çözüm değil. Dil kayıtlarının kimden alındığı, topluluğun kullanım için onay verip vermediği, veriye kimin eriştiği ve ticari ürünlerde nasıl kullanıldığı açık olmalı. Özellikle Yerli dillerde arşivleme ile açık erişim hedefleri, toplulukların kültürel bilgi üzerindeki hakları ve bazı ifadelerin bağlama özel kalması gereğiyle birlikte düşünülüyor.</p>

<h2>İnsan çevirmenin rolü küçülüyor mu?</h2>

<p>Yapay zekâ araçları taslak üretimini hızlandırabilir; fakat hukuk, sağlık, diplomasi ve kültürel miras gibi alanlarda anlam kayması ciddi sonuçlar doğurabilir. İnsan çevirmen yalnızca cümleyi dönüştürmez; bağlamı, hedef kitleyi, terminolojiyi ve olası yanlış anlamayı değerlendirir. UNESCO’nun yaklaşımı, teknoloji geliştirenlerle dil uzmanlarını ve toplulukları aynı karar masasına çağırıyor.</p>

<p>Birleşmiş Milletler Genel Kurulu 2017’de 30 Eylül’ü Uluslararası Çeviri Günü ilan etti. Gün, dil uzmanlarının uluslararası diyalog ve işbirliğindeki rolünü hatırlatıyor. 2026 tartışması ise bu görevin dijital çağda veri yönetişimi, erişilebilir tasarım ve dil haklarıyla genişlediğini gösteriyor. Görsel dillerde erişimin farklı boyutu için <a href="/haber/isaret-dilleri-gunu-ulusal-isaret-dilleri-erisim">ulusal işaret dilleri haberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO’nun 30 Eylül 2026 tarihli <a href="https://www.unesco.org/en/articles/linguistic-diversity-and-language-rights-power-being-understood" target="_blank" rel="noopener noreferrer">dil çeşitliliği buluşması</a>, kurumun <a href="https://www.unesco.org/en/articles/unesco-shapes-inclusive-multilingual-and-human-centered-digital-futures-wsis-forum-2026" target="_blank" rel="noopener noreferrer">dijital çok dillilik çalışması</a> ve BM’nin <a href="https://www.un.org/en/observances/international-translation-day" target="_blank" rel="noopener noreferrer">Uluslararası Çeviri Günü sayfası</a> temel alınarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir illüstrasyondur; gerçek kişileri veya belirli bir dil sistemini göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "juice-dunya-yercekimiyle-jupiter-yolunda-hiz-kazandi",
    title: "JUICE, Dünya’nın Yerçekimiyle Jüpiter Yolunda Hız Kazandı",
    excerpt: "ESA’nın JUICE uzay aracı, Dünya’ya yakın geçişte rotasını 20 derece değiştirdi ve hızını saniyede 3,5 kilometre artırarak Jüpiter yolculuğunda kritik bir adımı tamamladı.",
    category: "Bilim & Uzay",
    published_at: "2026-09-29T09:18:00+03:00",
    cover_image: "/editorial/2026-09-29/juice-dunya-yercekimi-manevrasi.webp",
    original_source_url: "https://www.esa.int/Science_Exploration/Space_Science/Juice/Successful_Earth_flyby_improves_Juice_s_course_to_Jupiter",
    content: `
<p>Avrupa Uzay Ajansı’nın (ESA) Jüpiter Buzlu Uydular Kâşifi JUICE, 28 Eylül’de Dünya’nın çok yakınından geçerek Jüpiter yolculuğundaki kritik manevralardan birini tamamladı. Uzay aracı, Dünya’nın çekiminden yararlanarak uçuş yönünü önceki rotasına göre 20 derece değiştirdi ve hızına saniyede 3,5 kilometre ekledi. Böylece aynı değişim için motorlarını uzun süre çalıştırmak yerine gezegenin yerçekimini kullandı.</p>

<h2>Yakın geçiş ne kadar hassastı?</h2>

<p>JUICE, 28 Eylül saat 11.45 UTC’de Hint Okyanusu’nun yaklaşık 8.640 kilometre üzerinden geçti. ESA ekipleri manevra öncesindeki dört haftada altı olası düzeltme penceresi ayırmıştı; hesaplanan yaklaşma koridoruna girmek için yalnızca bir küçük itki gerekti. Araç 17 Ağustos’tan beri daha sık izleniyor ve yakın geçiş sonrası yörünge ölçümleri 10 Ekim’e kadar sürecek.</p>

<p>Yerçekimi desteği uzay aracına bedelsiz enerji vermiyor. JUICE, Dünya’nın Güneş çevresindeki hareketinden çok küçük bir pay alarak hızını ve yönünü değiştiriyor; Dünya üzerindeki etkisi ise ölçülemeyecek kadar küçük kalıyor. Kazanılan yakıt, Jüpiter sisteminde yapılacak bilimsel gözlemler ve yörünge düzenlemeleri için korunabiliyor.</p>

<h2>Dünya aynı zamanda bir test alanı oldu</h2>

<p>Yakın geçiş yalnızca rota düzeltmesi değildi. JUICE’ın 10 bilim aracından bazıları, özellikleri iyi bilinen Dünya ve Ay üzerinde yeniden sınandı. Araç ayrıca günler boyunca Dünya’nın Güneş’in ters yönüne uzanan manyetik kuyruğundan geçti. ESA-Çin ortak yapımı SMILE görevi kutup ışıkları ile Dünya’ya yakın parçacıkları izlerken JUICE daha uzaktaki manyetik alanı ölçtü. İki gözlem, manyetik kuyruğun kutuplardaki etkilerle ilişkilendirilmesi için birlikte değerlendirilecek.</p>

<p>Bilimsel kamera JANUS’un yüksek çözünürlüklü Dünya ve Ay görüntüleri, veri aktarımı ve ekip incelemesinin ardından yayımlanacak. Bu nedenle ESA’nın ilk duyurusu, henüz bütün bilim sonuçlarının hazır olduğu anlamına gelmiyor.</p>

<p>JUICE Ocak 2029’da Dünya’ya son kez yaklaşacak, 2031’de Jüpiter’e ulaşacak ve Europa, Callisto ile Ganymede çevresinde toplam 35 yakın geçiş yapacak. Uzak evreni farklı dalga boylarında inceleyecek başka bir görev için <a href="/haber/prima-uzay-teleskobu-evrenin-soguk-yuzunu-arayacak">PRIMA uzay teleskobu haberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler ESA’nın 28 Eylül 2026 tarihli <a href="https://www.esa.int/Science_Exploration/Space_Science/Juice/Successful_Earth_flyby_improves_Juice_s_course_to_Jupiter" target="_blank" rel="noopener noreferrer">yakın geçiş açıklaması</a> ve kurumun <a href="https://www.esa.int/Science_Exploration/Space_Science/Juice" target="_blank" rel="noopener noreferrer">JUICE görev sayfası</a> karşılaştırılarak derlenmiştir. Kapak Ugavole için üretilmiş temsili editoryal görseldir; gerçek görev fotoğrafı veya rota haritası değildir.</p>
    `,
  }),
  editorial({
    slug: "letonya-alkol-satis-kisitlamalari-ilk-sonuclar",
    title: "Letonya’nın Alkol Satış Kısıtlamalarında İlk Beş Ayda Ne Değişti?",
    excerpt: "DSÖ Avrupa’nın erken değerlendirmesine göre Letonya’da satış saatleri, hızlı teslimat ve promosyonlara getirilen sınırların ardından tamamen alkole bağlı ölümler ilk beş ayda yüzde 27 azaldı.",
    category: "Yaşam",
    published_at: "2026-09-29T09:17:00+03:00",
    cover_image: "/editorial/2026-09-29/letonya-alkol-politikasi.webp",
    original_source_url: "https://www.who.int/europe/news/item/28-09-2026-new-alcohol-policy-measures-in-latvia-produce-rapid-public-health-gains",
    content: `
<p>Letonya’da alkollü içeceklere erişimi azaltan yeni kuralların ardından, tamamen alkole bağlanan nedenlerden ölümler ilk beş ayda yüzde 27 düştü. Dünya Sağlık Örgütü Avrupa Bölgesi’nin Letonya Sağlık Bakanlığının talebiyle yaptığı erken değerlendirme, 1 Ağustos–31 Aralık 2025 döneminde 60’tan fazla ölümün önlenmiş olabileceğini hesaplıyor.</p>

<h2>Hangi kurallar değişti?</h2>

<p>Parlamentonun Ocak 2025’te kabul ettiği düzenlemelerin temel bölümü 1 Ağustos’ta yürürlüğe girdi. Perakende satış saatleri kısaltıldı; internetten veya uygulamadan alınan içeceklerin anında teslim edilmesi engellendi. Kumar mekânlarındaki satışlara, küçük ambalajlara, fiyat ve indirim reklamlarına ve promosyon kampanyalarına da sınırlar getirildi. Amaç, özellikle gece saatlerindeki ve plansız satın almaları azaltmaktı.</p>

<p>DSÖ değerlendirmesi; alkol zehirlenmesi, alkole bağlı karaciğer hastalığı ve alkolün yol açtığı akut pankreatit gibi ölüm nedenlerine odaklandı. Bunlar “tamamen alkole atfedilebilir” başlığı altında izleniyor. Dış nedenler, kalp-damar hastalıkları ve kendine zarar verme gibi alkolün payının daha karmaşık olduğu göstergeler için daha uzun takip gerektiği belirtiliyor.</p>

<h2>Yüzde 27 ne kadar kesin bir sonuç?</h2>

<p>Sonuç dikkat çekici olsa da henüz son söz değil. İnceleme yalnızca beş aylık reform sonrası veriye dayanıyor ve bulgular bağımsız hakem değerlendirmesine sunuldu. Mevsimsel değişimler, kayıt biçimi ve başka sağlık politikaları gibi etkenlerin ayrıştırılması için daha uzun zaman dizileri gerekiyor. Bu nedenle sayı, kuralların bütün etkisini kanıtlayan kesin bir neden-sonuç hesabı olarak değil, izlenmesi gereken güçlü bir erken işaret olarak okunmalı.</p>

<p>Letonya’nın yetişkin başına yıllık toplam alkol tüketimi 14,2 litreyle dünya çapında yüksek seviyelerde. DSÖ Avrupa Bölgesi genelinde ise alkol kullanımının yılda yaklaşık 800 bin ölümle bağlantılı olduğu tahmin ediliyor. Kurum, fiziksel erişimi azaltmayı, vergileri kullanmayı ve pazarlamayı sınırlamayı bulaşıcı olmayan hastalıkları önlemede maliyet etkili araçlar arasında sayıyor.</p>

<p>Kalite standartlarının sağlık politikasındaki başka bir örneği için <a href="/haber/dso-tibbi-cihaz-on-yeterlilik-programi-genisledi">DSÖ’nün tıbbi cihaz ön yeterlilik programı haberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ Avrupa’nın 28 Eylül 2026 tarihli <a href="https://www.who.int/europe/news/item/28-09-2026-new-alcohol-policy-measures-in-latvia-produce-rapid-public-health-gains" target="_blank" rel="noopener noreferrer">Letonya değerlendirmesi</a> ve kurumun <a href="https://www.who.int/europe/health-topics/alcohol" target="_blank" rel="noopener noreferrer">alkol kullanımı konu sayfası</a> temel alınarak derlenmiştir. Kapak temsili bir editoryal görseldir; belirli bir mağazayı veya gerçek istatistik grafiğini göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "dijital-cagda-bilgiye-erisim-ve-bilgi-butunlugu",
    title: "Bilgi Kirliliği Çağında “Bilgiye Erişim” Neden Tek Başına Yetmiyor?",
    excerpt: "UNESCO’nun 2026 gündemi, kamunun bilgiye erişim hakkını; doğrulanabilir resmî veri, şeffaflık, medya okuryazarlığı ve yapay zekâ kaynaklı içeriklerle mücadeleyle birlikte ele alıyor.",
    category: "Teknoloji",
    published_at: "2026-09-29T09:16:00+03:00",
    cover_image: "/editorial/2026-09-29/bilgi-butunlugu-dijital-cag.webp",
    original_source_url: "https://www.unesco.org/en/articles/integrity-dividend-value-knowing",
    content: `
<p>Dijital ortamda bilgiye ulaşmak hiç olmadığı kadar kolay; fakat erişilen içeriğin doğru, güncel ve hangi kuruma dayandığının anlaşılması aynı hızda kolaylaşmadı. UNESCO’nun 2026 Uluslararası Bilgiye Evrensel Erişim Günü için seçtiği tema bu farkı merkeze alıyor: bilgiye erişim hakkı, dijital çağda “bilgi bütünlüğünü” korumaya nasıl yardımcı olabilir?</p>

<h2>Erişim ile güvenilirlik arasındaki fark</h2>

<p>Bir belgenin internette bulunması tek başına şeffaflık sağlamıyor. Dosyanın güncel sürümünün yayımlanması, kararın kim tarafından ve hangi verilerle alındığının açıklanması, arşivlerin aranabilir olması ve bilgilerin farklı dil ve erişilebilirlik ihtiyaçlarına uygun sunulması gerekiyor. Proaktif açıklama, vatandaşın yalnızca talepte bulunmasını beklemek yerine kamu yararı taşıyan verilerin düzenli biçimde yayımlanması anlamına geliyor.</p>

<p>UNESCO’nun 2025 izleme çalışmasına göre 141 ülkede bilgiye erişim için yasal güvenceler bulunuyor. Buna rağmen parçalanmış izleyici grupları, platformlara bağımlılık, kurumlara duyulan güvenin azalması ve yapay zekâyla üretilen ikna edici sahte içerikler yasal hakkın uygulamadaki etkisini zayıflatabiliyor. Bu nedenle açık veri, bağımsız medya, denetim kurumları ve medya okuryazarlığı birbirinin yerine geçen çözümler değil; aynı güven zincirinin farklı halkaları.</p>

<h2>2026 toplantılarında hangi sorular öne çıkıyor?</h2>

<p>Sierra Leone’de 28–30 Eylül’de düzenlenen küresel konferans, bilgi komiserlerini, kamu kurumlarını ve sivil toplumu bir araya getiriyor. Bangkok’ta 29 Eylül’de yapılan Güneydoğu Asya paneli ise yanlış bilgi, dezenformasyon ve nefret söylemi karşısında kamu kayıtlarına erişimin nasıl güçlendirilebileceğini tartışıyor. UNESCO, 2000’den bu yana 100’den fazla ülkenin anayasal, yasal veya politika düzeyinde erişim güvencesi benimsediğini belirtiyor.</p>

<p>Buradaki amaç, resmî kaynağı otomatik olarak hatasız kabul etmek değil. Tarih, yöntem, veri kaynağı ve düzeltme geçmişi görünür olduğunda gazeteciler, araştırmacılar ve vatandaşlar iddiaları karşılaştırabilir. Kurumların yanlış bilgiyi yalnızca kaldırmaya odaklanması da yeterli değil; zamanında ve doğrulanabilir bilgi boşluğu doldurulmazsa söylentiler daha hızlı yayılabiliyor.</p>

<p>Yapay zekânın bilgi üretimindeki rolünü farklı bir açıdan incelemek için <a href="/haber/yapay-zeka-bilim-kulturunun-yerini-alabilir-mi">bilim kültürü ve yapay zekâ haberine</a> de göz atılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO’nun 28 Eylül 2026 tarihli <a href="https://www.unesco.org/en/articles/integrity-dividend-value-knowing" target="_blank" rel="noopener noreferrer">bilgi bütünlüğü değerlendirmesi</a>, 29 Eylül tarihli <a href="https://www.unesco.org/en/articles/access-information-and-information-integrity-digital-age-lessons-and-challenges-south-east-asia" target="_blank" rel="noopener noreferrer">bölgesel etkinlik sayfası</a> ve <a href="https://www.unesco.org/en/days/universal-access-information" target="_blank" rel="noopener noreferrer">uluslararası gün kaydı</a> karşılaştırılarak derlenmiştir. Kapak temsili bir editoryal görseldir.</p>
    `,
  }),
  editorial({
    slug: "gronland-buzunun-altindaki-vadi-agi",
    title: "Grönland Buzunun Altında 1.943 Vadilik Ağ Haritalandı",
    excerpt: "NASA öncülüğündeki çalışma, buz yüzeyindeki küçük dalgalardan yararlanarak Grönland buz tabakasının altındaki 1.943 vadiyi birbirine bağlayan yeni bir harita oluşturdu.",
    category: "Bilim & Uzay",
    published_at: "2026-09-28T09:12:00+03:00",
    cover_image: "/editorial/2026-09-28/gronland-buz-alti-vadileri.webp",
    original_source_url: "https://science.nasa.gov/earth/earth-observatory/uncovering-the-valleys-hidden-below-greenlands-ice/",
    content: `
<p>Grönland’ın 1,7 milyon kilometrekarelik buz tabakasının altında, insan gözünün doğrudan görmediği geniş bir vadi ağı bulunuyor. NASA öncülüğündeki yeni haritalama çalışması, 1.943 buzulaltı vadisini bir araya getirdi. Vadilerin yaklaşık üçte biri önceki yaygın haritada görünmüyordu; bilinenlerin yaklaşık yarısının ise iç kesimlere daha uzun uzandığı anlaşıldı. Sonuç, kıtanın buz öncesi coğrafyasını daha bütünlüklü biçimde okumaya yardım ediyor.</p>

<h2>Buzun altı yüzeyden nasıl okunuyor?</h2>

<p>Araştırmacılar “Buz Akışı Bozulma Analizi” adlı yöntemi kullandı. Buz, alttaki bir sırtın veya vadinin üzerinden ilerlerken yüzeyde çok küçük yükselti ve akış değişimleri bırakıyor. ICESat-2 gibi uydu gözlemleri ve yüzey hız haritaları bu ince işaretleri kaydediyor; yöntem de görünmeyen ana kayanın olası biçimini hesaplıyor.</p>

<p>Çalışmanın yazarları yeni sonucu radar ölçümlerinin yerine geçen doğrudan bir görüntü olarak sunmuyor. Mevcut BedMachine Greenland verisiyle yeni hesapları birleştiriyor ve radar bulunan bölgelerde doğrulama yapıyorlar. Araştırma makalesine göre mevcut 150 metre çözünürlüklü haritanın buzla kaplı hücrelerinin yalnız yüzde 4,4’ünde radar gözlemi bulunuyor. Bu nedenle yüzey izlerinden çıkarım, özellikle yavaş akan ve seyrek ölçülmüş iç bölgelerdeki boşlukları azaltabiliyor.</p>

<h2>Vadiler neden önemli?</h2>

<p>Alt yüzeyin şekli buzun hangi yöne ve ne hızla akabileceğini, buz altındaki suyun nerelerde toplanıp ilerleyebileceğini etkiliyor. Yeni harita, büyük çıkış buzullarının çoğuna bağlı vadilerin iç kesimlere önceki tahminlerden daha fazla uzandığını gösteriyor. Bu bilgi, buz tabakasının geçmişini açıklamanın yanında gelecekteki değişim modellerini de iyileştirebilir; ancak tek başına yeni bir deniz seviyesi tahmini üretmiyor.</p>

<p>Güney ve doğudaki yüksek arazilerden başlayan bazı vadi desenleri, buz tabakasının oluşum tarihine dair mevcut görüşle uyumlu. Batı-orta bölgede güneybatı-kuzeydoğu doğrultusunda uzanan düz vadiler ise olası tektonik etkiler konusunda yeni sorular doğuruyor. Arktik değişimini üst yüzeyden izleyen başka bir ölçüm için <a href="/haber/arktik-deniz-buzu-2026-minimumu">2026 Arktik deniz buzu minimumu haberine</a> de bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA Earth Observatory’nin 28 Eylül 2026 tarihli <a href="https://science.nasa.gov/earth/earth-observatory/uncovering-the-valleys-hidden-below-greenlands-ice/" target="_blank" rel="noopener noreferrer">değerlendirmesi</a> ve Geophysical Research Letters’ta yayımlanan <a href="https://doi.org/10.1029/2026GL122028" target="_blank" rel="noopener noreferrer">hakemli araştırma</a> karşılaştırılarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir kesit görselidir; gerçek radar görüntüsü veya ölçüm haritası değildir.</p>
    `,
  }),
  editorial({
    slug: "2027-guney-yarimkure-grip-asisi-bilesimi",
    title: "2027 Güney Yarımküre Grip Aşısının İçeriği Nasıl Belirlendi?",
    excerpt: "DSÖ, 2027 Güney Yarımküre grip sezonu için önerilen virüs bileşimini açıkladı; karar küresel laboratuvar gözetimi ve dolaşımdaki türlerin karşılaştırılmasına dayanıyor.",
    category: "Yaşam",
    published_at: "2026-09-28T09:11:00+03:00",
    cover_image: "/editorial/2026-09-28/grip-asisi-kuresel-gozetim.webp",
    original_source_url: "https://www.who.int/news/item/25-09-2026-recommendations-announced-for-influenza-vaccine-composition-for-the-2027-southern-hemisphere-influenza-season",
    content: `
<p>Dünya Sağlık Örgütü, 2027 Güney Yarımküre grip sezonunda kullanılacak aşılar için önerdiği virüs bileşimini açıkladı. Bu duyuru, aşının bir ülkeye ulaştığı veya herkes için aynı tarihte uygulanacağı anlamına gelmiyor. Öneri; üreticilerin, ulusal düzenleyici kurumların ve aşılama programlarının aylar süren hazırlığına bilimsel bir başlangıç sağlıyor.</p>

<h2>Neden bileşim her yıl yeniden değerlendiriliyor?</h2>

<p>Grip virüsleri zaman içinde değişiyor. DSÖ, Küresel Grip Gözetim ve Müdahale Sistemi aracılığıyla farklı ülkelerdeki laboratuvarların paylaştığı örnekleri, genetik verileri ve dolaşım örüntülerini yılda iki kez inceliyor. Şubat-ağustos 2026 döneminde A(H1N1)pdm09, A(H3N2) ve B virüsleri bütün bölgelerde farklı oranlarda görüldü. Çoğu bölgede influenza A baskınken Kuzey ve Batı Afrika, Kuzey Amerika ve Doğu Asya’da influenza B daha yaygındı.</p>

<p>2027 Güney Yarımküre sezonu için yumurtada üretilen üç bileşenli aşılarda A/Missouri/11/2025 benzeri H1N1, A/Darwin/1454/2025 benzeri H3N2 ve B/Tokyo/EIS13-175/2025 benzeri Victoria soyu öneriliyor. Hücre kültürü, rekombinant protein veya nükleik asit temelli üretimde ise H1N1 aynı kalırken H3N2 için A/Darwin/1415/2025, B için B/Pennsylvania/14/2025 benzeri virüsler seçildi.</p>

<h2>Farklı üretim yöntemleri neden farklı adaylar kullanıyor?</h2>

<p>Bir referans virüsün üretim ortamındaki davranışı, yumurta ve hücre temelli süreçlerde aynı olmayabilir. Bu nedenle uzmanlar dolaşımdaki virüslere mümkün olduğunca yakın bağışıklık yanıtı hedeflerken her üretim platformu için uygun adayları ayrı değerlendirebiliyor. Öneri listesi bir tedavi reçetesi değil; belirli bir kişinin aşı zamanı ve uygunluğu kendi ülkesinin sağlık otoritesi ile sağlık uzmanlarının güncel yönlendirmesine bağlı.</p>

<p>Uzmanlar toplantıda hayvanlardan insanlara geçen grip virüslerini de gözden geçirdi ve olası pandemi durumunda üretimi hızlandırabilecek aday aşı virüslerini değerlendirdi. Küresel salgın hazırlığının daha geniş çerçevesi için <a href="/haber/dunya-yeni-pandemilere-hazirlik-taahhudunu-yeniledi">ülkelerin pandemi hazırlığı taahhüdü haberine</a> de göz atılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ’nün 25 Eylül 2026 tarihli <a href="https://www.who.int/news/item/25-09-2026-recommendations-announced-for-influenza-vaccine-composition-for-the-2027-southern-hemisphere-influenza-season" target="_blank" rel="noopener noreferrer">aşı bileşimi açıklaması</a> ve <a href="https://www.who.int/teams/global-influenza-programme/influenza-seasonal" target="_blank" rel="noopener noreferrer">Küresel Grip Programı sayfası</a> karşılaştırılarak derlenmiştir. Kapak temsili bir editoryal görseldir; gerçek virüs görüntüsü veya belirli bir aşı ürünü değildir.</p>
    `,
  }),
  editorial({
    slug: "dso-tibbi-cihaz-on-yeterlilik-programi-genisledi",
    title: "DSÖ, Tıbbi Cihaz Kalite Programını Yapay Zekâya Kadar Genişletti",
    excerpt: "DSÖ’nün genişleyen ön yeterlilik programı, doğum kontrol araçlarının yanında tüberküloz taramasında kullanılan bilgisayar destekli görüntüleme yazılımlarını da kapsayacak.",
    category: "Teknoloji",
    published_at: "2026-09-28T09:10:00+03:00",
    cover_image: "/editorial/2026-09-28/tibbi-cihaz-kalite-programi.webp",
    original_source_url: "https://www.who.int/news/item/25-09-2026-who-announces-expansion-of-prequalification-programme-for-medical-devices",
    content: `
<p>Dünya Sağlık Örgütü, temel tıbbi cihazlar için yürüttüğü ön yeterlilik programının kapsamını genişletti. Yeni çerçeve; kadın ve erkek kondomları, rahim içi araçlar, tıbbi erkek sünnet cihazları ve tüberküloz taramasında kullanılan bilgisayar destekli saptama yazılımlarını ortak bir kalite değerlendirme yapısına taşıyor. Değişim, dijital araçların küresel sağlık alımlarındaki yerini daha görünür kılıyor.</p>

<h2>“Ön yeterlilik” ne işe yarıyor?</h2>

<p>DSÖ’nün süreci, bir ürünün kalite, güvenlik ve performans belgelerini bağımsız ve standart bir yöntemle inceliyor. Şartları karşılayan ürünler ön yeterlilik listesine ekleniyor. Birleşmiş Milletler kuruluşları, bağışçılar, satın alma kurumları ve ulusal yetkililer bu listeyi özellikle düzenleme kapasitesinin sınırlı olduğu yerlerde güvenilir bir başvuru noktası olarak kullanabiliyor.</p>

<p>Bu liste, bütün ülkelerde otomatik satış izni anlamına gelmiyor. Ulusal ruhsat, tedarik kararı, yerel kullanım kılavuzu ve sağlık programlarının kapsamı ayrı süreçlerle belirleniyor. DSÖ açıklamasına göre ülkelerin yaklaşık yüzde 70’i ilaçlar ve aşılar için yetersiz veya zayıf düzenleyici sistem bildirmiş durumda; diğer sağlık ürünlerinde güçlük daha da büyük olabiliyor. Genişlemenin hedefi, ortak bir teknik eşik sağlayarak satın alma kararındaki belirsizliği azaltmak.</p>

<h2>Yapay zekâ programda nerede duruyor?</h2>

<p>Kapsama alınan CAD-TB yazılımları, dijital akciğer röntgenlerini analiz ederek tüberküloz ihtimali bulunan kişileri daha ileri test için işaretliyor. Yazılımın çıktısı kesin tanı değil; doğrulayıcı test ve klinik değerlendirme gerekiyor. Yüksek tüberküloz yüküne sahip bölgelerde güvenilir tarama, daha fazla kişiyi tanı sürecine erken yönlendirebilir. Programın yazılımı da fiziksel cihazlar gibi kalite ve performans incelemesine alması, sağlık teknolojisi değerlendirmesinin artık yalnız donanımla sınırlı olmadığını gösteriyor.</p>

<p>Kondom ve rahim içi araçların değerlendirmesi Birleşmiş Milletler Nüfus Fonu’ndan DSÖ’ye aktarılıyor. Erkek sünnet cihazları da daha önceki ayrı kanaldan geniş tıbbi cihaz çerçevesine geçiyor. Uzak ortamda görüntülemeyi kolaylaştıran farklı bir sağlık teknolojisi örneği için <a href="/haber/iss-yapay-zeka-destekli-ultrason-deneyi">ISS’de yapay zekâ destekli ultrason çalışmasına</a> da bakılabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ’nün 25 Eylül 2026 tarihli <a href="https://www.who.int/news/item/25-09-2026-who-announces-expansion-of-prequalification-programme-for-medical-devices" target="_blank" rel="noopener noreferrer">program genişletme açıklaması</a>, kurumun <a href="https://extranet.who.int/prequal/news/who-announces-expansion-prequalification-programme-medical-devices" target="_blank" rel="noopener noreferrer">ön yeterlilik duyurusu</a> ve <a href="https://www.who.int/health-topics/medical-devices" target="_blank" rel="noopener noreferrer">tıbbi cihazlar sayfasıyla</a> karşılaştırılarak derlenmiştir. Kapak temsili bir editoryal görseldir; gerçek değerlendirme tesisi veya ürün markalarını göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "arktik-deniz-buzu-2026-minimumu",
    title: "Arktik Deniz Buzu 2026 Minimumuna İndi: Son 20 Yılın Ortak İşareti",
    excerpt: "NASA ve NSIDC ölçümlerine göre Arktik deniz buzu 12 Eylül’de 4,60 milyon kilometrekareye gerileyerek uydu kayıtlarının en düşük onuncu seviyesini paylaştı.",
    category: "Bilim & Uzay",
    published_at: "2026-09-27T09:12:00+03:00",
    cover_image: "/editorial/2026-09-27/arktik-deniz-buzu-minimumu.webp",
    original_source_url: "https://science.nasa.gov/science-research/earth-science/climate-science/sea-ice/arctic-sea-ice-2026-min/",
    content: `
<p>Arktik Okyanusu’ndaki deniz buzu, yaz erime döneminin sonunda 12 Eylül 2026’da yaklaşık 4,60 milyon kilometrekareye geriledi. NASA ile Colorado Boulder Üniversitesi bünyesindeki Ulusal Kar ve Buz Veri Merkezi’nin (NSIDC) ölçümü, 2026’yı uydu kayıtlarında 2008, 2010 ve 2025 ile birlikte en düşük onuncu minimum seviyeye yerleştiriyor.</p>

<h2>“Onuncu en düşük” neden rahatlatıcı değil?</h2>

<p>Tek bir yılın sıralaması, uzun dönemli değişimi tek başına anlatmıyor. Sürekli uydu gözlemlerinin başladığı 1978 sonundan bu yana en düşük 20 Arktik minimumunun tamamı 2007–2026 döneminde görüldü. NSIDC, 2026 değerinin 1980’ler, 1990’lar ve 2000’lerin başındaki seviyelerden belirgin biçimde daha düşük olduğunu vurguluyor.</p>

<p>Deniz buzu sonbahar ve kışın büyüyor, ilkbahar ile yaz boyunca eriyor ve genellikle eylülde yıllık en küçük alanına ulaşıyor. Rüzgâr, bulutluluk ve yaz sıcaklıkları her yılın sonucunu etkileyebiliyor. NASA’ya göre son on yıldaki artan bulut örtüsü bazı yazlarda güneş ışınımının erimeyi daha fazla hızlandırmasını sınırladı. Bu durum eylül alanında görece bir plato oluşturdu; ancak plato tarihsel olarak düşük bir düzeyde.</p>

<h2>Ölçüm alanı neyi ifade ediyor?</h2>

<p>“Deniz buzu alanı”, buzun tamamen kapladığı yüzeyi saymakla aynı şey değil. Uydu verilerinde belirli oranda buz içeren okyanus hücreleri birlikte değerlendirilerek buzun yayıldığı alan hesaplanıyor. Bu nedenle buzun kalınlığı, yaşı ve parçalı yapısı aynı büyüklükteki iki yılda farklı olabilir. NSIDC ayrıca rüzgârın buzları sıkıştırmasının minimum değeri küçük ölçüde değiştirebileceğini, sayının henüz ön değerlendirme olduğunu belirtiyor.</p>

<p>Antarktika’da ise deniz buzu yıllık maksimumuna yaklaşırken ağustosta kısa süreli ve sıra dışı bir gerileme görüldü. Güney kutbundaki buz, kara tarafından çevrelenmediği için rüzgâr ve hava koşullarına daha serbest yanıt veriyor; bilim insanları bu nedenle tek yıllık dalgalanmaları uzun dönemli eğilim olarak yorumlarken temkinli davranıyor.</p>

<p>Uyduların buz değişimini nasıl izlediğine başka bir örnek için <a href="/haber/nasa-aqua-uydusu-a81-d33b-buzdaglari">Aqua uydusunun iki büyük buzdağını aynı karede görüntülediği haberi</a> de okunabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 23 Eylül 2026 tarihli <a href="https://science.nasa.gov/science-research/earth-science/climate-science/sea-ice/arctic-sea-ice-2026-min/" target="_blank" rel="noopener noreferrer">Arktik deniz buzu değerlendirmesi</a> ile NSIDC’nin aynı tarihli <a href="https://nsidc.org/news-analyses/news-stories/arctic-sea-ice-has-reached-minimum-extent-2026-antarctic-sea-ice-maximum-most-likely-reached-well" target="_blank" rel="noopener noreferrer">bağımsız ölçüm açıklaması</a> karşılaştırılarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek uydu görüntüsü veya 2026 ölçüm haritası değildir.</p>
    `,
  }),
  editorial({
    slug: "swift-gozlemevi-gama-isini-takibine-dondu",
    title: "Swift Gözlemevi Gama Işını Takibine Döndü, Ancak Zamanı Daralıyor",
    excerpt: "NASA’nın Swift gözlemevi üçüncü bilim aracını yeniden çalıştırdı ve ani gama ışını patlamalarına otomatik yönelme yeteneğini geri kazandı.",
    category: "Bilim & Uzay",
    published_at: "2026-09-27T09:11:00+03:00",
    cover_image: "/editorial/2026-09-27/swift-gama-isini-takibi.webp",
    original_source_url: "https://science.nasa.gov/blogs/swift/2026/09/25/nasas-swift-powers-on-third-instrument-restarts-automated-slewing/",
    content: `
<p>NASA’nın Neil Gehrels Swift Gözlemevi, yüksek enerjili gökyüzünü izleyen üçüncü bilim aracını yeniden devreye aldı. Burst Alert Telescope adı verilen teleskop, 18 Eylül’de kalibrasyonun tamamlanmasının ardından gama ışınlarını yeniden algılamaya başladı. Görev ekibi 21 Eylül’de, uydunun ani parlamalara otomatik olarak yönelme yeteneğini de yeniden açtı.</p>

<h2>Swift neden hızla dönmek zorunda?</h2>

<p>Gama ışını patlamaları, evrendeki en güçlü ve en kısa süreli olaylar arasında. Burst Alert Telescope tek seferde gökyüzünün yaklaşık yüzde 16’sını izliyor. Yeni bir parlama algıladığında günlük gözlem planını keserek uydunun morötesi/optik ve X-ışını teleskoplarını aynı bölgeye yönlendiriyor. Böylece patlamanın farklı dalga boylarındaki hızla değişen izi, olay solmadan kaydedilebiliyor.</p>

<p>Bu otomatik yönelme şubat ayında durdurulmuştu. Swift’in alçalan yörüngesinde atmosferik sürüklenmeyi azaltmak için bilim hedefleri, güneş panellerinin daha elverişli konumda kalacağı gökyüzü noktalarıyla değiştirilmişti. Burst Alert Telescope da enerji tüketimini azaltmak amacıyla nisanda kapatıldı. Plan, ticari bir uzay aracıyla Swift’i daha yüksek yörüngeye taşımaktı; ancak bu görev küçültülünce gözlemevi ağustosta yeniden bilim verisi toplamaya başladı.</p>

<h2>Bilim dönüşü ile yörünge riski aynı anda ilerliyor</h2>

<p>Swift şu anda Dünya’nın yaklaşık 325 kilometre üzerinde bulunuyor. NASA, yükseklik 300 kilometrenin altına indiğinde uzay aracı operasyonlarının zorlaşacağını ve bilim gözlemlerinin büyük olasılıkla sona ereceğini belirtiyor. Mevcut tahmin, bu eşiğin ekimin ilk yarısında ya da ortasında aşılabileceği yönünde. Bu bir kesin kapanış tarihi değil; yörünge koşulları ve görev ekibinin sonraki kararları sonucu değiştirebilir.</p>

<p>2004’te fırlatılan Swift, gama ışını patlamalarını görünür, morötesi, X-ışını ve gama ışını bantlarında birlikte incelemek için tasarlandı. Yeniden çalışan üçlü sistem, kalan sürede yeni patlamalara hızlı yanıt verme fırsatını artırıyor. Uzak evreni farklı dalga boylarında araştıracak bir başka görev için <a href="/haber/prima-uzay-teleskobu-evrenin-soguk-yuzunu-arayacak">PRIMA uzak kızılötesi teleskobu haberine</a> de göz atabilirsin.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 25 Eylül 2026 tarihli <a href="https://science.nasa.gov/blogs/swift/2026/09/25/nasas-swift-powers-on-third-instrument-restarts-automated-slewing/" target="_blank" rel="noopener noreferrer">Swift görev güncellemesinden</a> ve NASA’nın <a href="https://science.nasa.gov/mission/swift/" target="_blank" rel="noopener noreferrer">görev sayfasından</a> derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek Swift görüntüsü veya gerçek bir gama ışını patlaması fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "okullarda-ruh-sagligi-icin-ogretmen-rehberi",
    title: "Okullarda Ruh Sağlığı İçin Öğretmenin Rolü Nerede Başlayıp Bitiyor?",
    excerpt: "UNESCO, UNICEF ve DSÖ’nün yeni rehberi; güvenli sınıf ortamı, erken sıkıntı belirtileri, yönlendirme ve öğretmenlerin kendi iyilik hâli için uygulanabilir adımlar sunuyor.",
    category: "Yaşam",
    published_at: "2026-09-27T09:10:00+03:00",
    cover_image: "/editorial/2026-09-27/okul-ruh-sagligi-ogretmen-rehberi.webp",
    original_source_url: "https://www.unesco.org/en/articles/teaching-care-practical-guide-teachers-support-mental-health-and-well-being-schools",
    content: `
<p>Bir öğrencinin zorlandığını ilk fark eden yetişkinlerden biri öğretmeni olabilir. Ancak fark etmek, tanı koymak veya terapi uygulamak anlamına gelmiyor. UNESCO, UNICEF ve Dünya Sağlık Örgütü’nün ortak hazırladığı “Teaching with Care” rehberi, öğretmenin sınıftaki destekleyici rolünü somutlaştırırken bu sınırı özellikle koruyor.</p>

<h2>Güvenli sınıf ortamı günlük davranışlarla kuruluyor</h2>

<p>25 Eylül’de UNESCO tarafından duyurulan rehber; öğrencilerin kendini güvende, dahil ve saygı görmüş hissettiği bir sınıf ortamı kurmayı başlangıç noktası olarak ele alıyor. Olumlu ilişkiler, açık sınıf kuralları, akranlar arasında yardım davranışı ve sosyal-duygusal beceriler ayrı bir uzmanlık seansı yerine günlük ders akışına dahil edilebilecek alanlar olarak sunuluyor.</p>

<p>Kuruluşlara göre dünyada yaklaşık her yedi ergenden biri bir ruh sağlığı sorunu yaşıyor. Stres, dışlanma ve güç yaşam koşulları da öğrencinin derse katılımını ve öğrenmesini etkileyebiliyor. Bu oran, tek tek öğrenciler için tanı anlamına gelmiyor; okulun önleyici ve kapsayıcı bir ortam kurmasının neden önemli olduğunu gösteren küresel bir çerçeve sağlıyor.</p>

<h2>Öğretmen uzman desteğinin yerini almıyor</h2>

<p>Rehberin en kritik mesajı rol sınırı. Öğretmenden ruh sağlığı durumunu teşhis etmesi veya özel tedavi vermesi beklenmiyor. Beklenen; davranıştaki kalıcı değişimleri, belirgin geri çekilmeyi ya da sıkıntı işaretlerini gözlemlemek, öğrenciyi damgalamadan dinlemek ve okulun belirlenmiş destek sistemine yönlendirmek. Acil risk veya güvenlik kaygısı bulunduğunda kurumun koruma prosedürleri ile sağlık ve sosyal hizmet kanalları devreye girmeli.</p>

<p>Aileler, okul yönetimi, psikolojik danışmanlar ve yerel hizmetler arasındaki bağlantı da bu yaklaşımın parçası. Destek yalnız bir öğretmenin omzuna bırakıldığında hem öğrenci hem eğitimci için sürdürülebilir olmuyor. Rehber bu nedenle öğretmenlerin kendi iyilik hâlini, meslektaş desteğini ve gerektiğinde yardım istemesini de sınıf sağlığının bileşeni sayıyor.</p>

<h2>Rehber nasıl okunmalı?</h2>

<p>Belge küresel kullanım için hazırlandığından, her okulun mevzuatı, sevk zinciri ve mevcut uzman kapasitesi farklı olabilir. Uygulama yerel kurumların politikalarıyla uyarlanmalı; metin kişisel tıbbi öneri yerine eğitim ortamları için genel bir çerçeve sunuyor. Öğrenci yaşamına daha geniş bir açıdan bakmak için <a href="/haber/adada-ogrenci-olmanin-12-kisa-yolu">adada öğrenci olmanın kısa yolları rehberini</a> de okuyabilirsin.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UNESCO’nun 25 Eylül 2026 tarihli <a href="https://www.unesco.org/en/articles/teaching-care-practical-guide-teachers-support-mental-health-and-well-being-schools" target="_blank" rel="noopener noreferrer">“Teaching with Care” duyurusu</a> ve DSÖ’nün <a href="https://www.who.int/publications/i/item/9789240124912" target="_blank" rel="noopener noreferrer">resmî yayın sayfasıyla</a> karşılaştırılarak derlenmiştir. Kapak Ugavole için üretilmiş temsili bir editoryal illüstrasyondur; gerçek öğrenci, öğretmen veya okul ortamını belgelememektedir.</p>
    `,
  }),
  editorial({
    slug: "dunya-yeni-pandemilere-hazirlik-taahhudunu-yeniledi",
    title: "Dünya Yeni Pandemilere Nasıl Hazırlanacak? Liderlerden Ortak Taahhüt",
    excerpt: "BM ve DSÖ, gelecekteki salgınlara hazırlık için erken uyarı, adil aşı erişimi, dayanıklı sağlık sistemleri ve sürdürülebilir finansman başlıklarını öne çıkardı.",
    category: "Dünya",
    published_at: "2026-09-26T09:12:00+03:00",
    cover_image: "/editorial/2026-09-26/pandemi-hazirlik-taahhudu.webp",
    original_source_url: "https://www.who.int/news/item/25-09-2026-world-leaders-renew-commitment-to-protect-the-world-from-future-pandemics",
    content: `
<p>COVID-19’un sağlık sistemlerinde ve toplumlarda bıraktığı açıklar, beş yıl sonra dünya gündeminde kalmaya devam ediyor. Devlet ve hükümet liderleri, 25 Eylül’de Birleşmiş Milletler Genel Kurulu kapsamında düzenlenen ikinci üst düzey pandemi hazırlığı toplantısında gelecekteki salgınlara karşı ortak hareket etme taahhüdünü yeniledi. Dünya Sağlık Örgütü’nün açıklamasına göre odak; önleme, erken tespit, hızlı müdahale ve tıbbi ürünlere adil erişim.</p>

<h2>Siyasi taahhüt hangi alanları kapsıyor?</h2>

<p>Toplantıda görüşülen çerçeve, salgın başlamadan önce daha güçlü gözetim ve erken uyarı sistemleri kurulmasını; sağlık çalışanları ile temel hizmetlerin kriz sırasında ayakta tutulmasını amaçlıyor. Aşı, tanı testi ve tedavilerin yalnız yüksek gelirli ülkelere ulaşmaması da temel başlıklardan biri. Sürdürülebilir finansman, yerel ve bölgesel üretim kapasitesi ile insan, hayvan ve çevre sağlığını birlikte ele alan “Tek Sağlık” yaklaşımı da gündemde.</p>

<p>BM’nin toplantı sayfası, bu buluşmanın 2023’teki ilk üst düzey toplantıdan sonra ilerlemeyi değerlendirmek için yapıldığını doğruluyor. DSÖ ise aradan geçen dönemde Pandemi Anlaşması’nın kabulü, Uluslararası Sağlık Tüzüğü’nün güçlendirilmesi ve Pandemi Fonu gibi adımları sıralıyor. Buna rağmen son Ebola, mpox ve kolera salgınları, hazırlığın tamamlanmış bir iş olmadığını gösteriyor.</p>

<h2>Karar ile uygulama arasındaki fark</h2>

<p>Bu toplantı, her ülkede aynı gün yürürlüğe giren bağlayıcı bir sağlık programı anlamına gelmiyor. Siyasi bildiriler ortak yönü belirliyor; bütçe ayrılması, ulusal planların güncellenmesi, veri paylaşımı ve tedarik kapasitesi gibi somut sonuçlar ise ülkelerin sonraki uygulamalarına bağlı. DSÖ de finansman boşlukları ve tıbbi ürünlere eşitsiz erişim gibi sorunların sürdüğünü vurguluyor.</p>

<p>Gündelik yaşam açısından önemli soru, yeni bir salgında hastanelerin ne kadar hızlı bilgi ve kaynak paylaşabileceği. Erken uyarı verilerinin güvenilir olması, laboratuvar ağlarının işlemesi ve risk iletişiminin açık yürütülmesi, paniği azaltırken müdahale süresini kısaltabilir. Sağlık teknolojilerinin nasıl kullanılacağına dair başka bir örnek için <a href="/haber/iss-yapay-zeka-destekli-ultrason-deneyi">ISS’de yapay zekâ destekli ultrason çalışmasını</a> da okuyabilirsin.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler DSÖ’nün 25 Eylül 2026 tarihli <a href="https://www.who.int/news/item/25-09-2026-world-leaders-renew-commitment-to-protect-the-world-from-future-pandemics" target="_blank" rel="noopener noreferrer">toplantı açıklaması</a>, <a href="https://www.who.int/news-room/events/detail/2026/09/18/default-calendar/who-at-the-united-nations-general-assembly-2026" target="_blank" rel="noopener noreferrer">UNGA81 programı</a> ve <a href="https://www.un.org/pga/81/event/high-level-meeting-on-pandemic-prevention-preparedness-and-response/" target="_blank" rel="noopener noreferrer">BM Genel Kurulu toplantı sayfasıyla</a> karşılaştırılarak derlenmiştir. Kapak, Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek toplantı salonunu veya katılımcıları göstermez.</p>
    `,
  }),
  editorial({
    slug: "prima-uzay-teleskobu-evrenin-soguk-yuzunu-arayacak",
    title: "PRIMA Uzay Teleskobu Evrenin Soğuk ve Tozlu Yüzünü Arayacak",
    excerpt: "NASA’nın geliştirme aşamasına aldığı PRIMA, uzak kızılötesi gözlemlerle gezegenlerin, galaksilerin ve kara deliklerin oluşum tarihini araştırmayı hedefliyor.",
    category: "Bilim & Uzay",
    published_at: "2026-09-26T09:11:00+03:00",
    cover_image: "/editorial/2026-09-26/prima-uzay-teleskobu.webp",
    original_source_url: "https://www.nasa.gov/news-release/nasa-selects-far-infrared-telescope-as-first-in-new-mission-class/",
    content: `
<p>Evrenin bazı önemli bölgeleri görünür ışıkta parlak değil, yoğun tozun arkasında saklı. NASA, bu soğuk ve karanlık alanları uzak kızılötesi dalga boylarında incelemesi planlanan PRIMA uzay teleskobunu geliştirmede bir sonraki aşamaya taşıdı. “PRobe far-Infrared Mission for Astrophysics” adının kısaltması olan PRIMA, NASA’nın yeni Probe Explorers sınıfındaki ilk astrofizik görevi olacak.</p>

<h2>PRIMA neyi farklı görecek?</h2>

<p>Yaklaşık 1,8 metre çapındaki teleskop, James Webb Uzay Teleskobu’nun kızılötesi gözlemleri ile radyo teleskoplarının kapsadığı alan arasında kalan uzak kızılötesi bölgeyi tarayacak. Bu ışık, yıldız oluşum bölgelerindeki soğuk tozu, genç gezegen sistemlerini ve galaksilerin merkezindeki kara deliklerin çevresini incelemek için değerli. Bilim ekibi; ağır elementlerin zaman içinde nasıl biriktiğini, galaksiler ile kara deliklerin birlikte nasıl büyüdüğünü ve suyun gezegen sistemlerine hangi yollarla taşındığını araştırmayı hedefliyor.</p>

<p>NASA, görevi Phase B adı verilen ön tasarım ve teknoloji geliştirme aşamasına seçti. Bu karar, teleskobun kesin olarak üretime ve fırlatmaya hazır olduğu anlamına gelmiyor. Teknik, mali ve takvim performansı daha sonra yapılacak onay incelemesinde değerlendirilecek. Görev onaylanırsa proje maliyeti fırlatma dışındaki kalemler için 1,2 milyar dolarla sınırlandırılacak.</p>

<h2>2033 hedefi ve uluslararası ortaklık</h2>

<p>Planlanan fırlatma yılı 2033, temel görev süresi ise beş yıl. Proje NASA Jet Propulsion Laboratory tarafından yönetilecek. Fransa, İtalya, Almanya, Kanada, Güney Kore, Japonya ve Birleşik Krallık uzay kurumları da katkı sağlayacak. Bu ortaklık, teleskobun donanım ve bilim programının tek bir merkeze bağlı kalmadan geliştirilmesini amaçlıyor.</p>

<p>PRIMA’nın değeri yalnız daha keskin görüntüler üretmesinde değil, farklı gözlemevlerinin verilerini tamamlamasında yatıyor. Aynı gök cismini yakın kızılötesi, uzak kızılötesi ve radyo dalgalarında incelemek, yıldızlar ile gezegenlerin oluşum hikâyesini daha bütünlüklü kurabilir. Yakın gelecekteki başka bir görev için <a href="/haber/nasa-roman-uzay-teleskobu-firlatmaya-hazir">Nancy Grace Roman Uzay Teleskobu dosyasına</a> da göz atabilirsin.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 23 Eylül’de yayımlayıp 24 Eylül 2026’da güncellediği <a href="https://www.nasa.gov/news-release/nasa-selects-far-infrared-telescope-as-first-in-new-mission-class/" target="_blank" rel="noopener noreferrer">PRIMA görev duyurusundan</a> derlenmiştir. Kapak, Ugavole için üretilmiş temsili bir editoryal görseldir; teleskobun kesinleşmiş teknik görünümünü veya gerçek bir uzay fotoğrafını göstermez.</p>
    `,
  }),
  editorial({
    slug: "nisar-kamcatka-volkanini-uzaydan-adim-adim-izledi",
    title: "NISAR, Kamçatka’daki Volkanın Lav Akışını Uzaydan Adım Adım İzledi",
    excerpt: "NASA ile ISRO’nun NISAR uydusu, yaklaşık beş yüzyıl sonra yeniden faaliyete geçen Krasheninnikov volkanındaki değişimi radar görüntüleriyle kaydetti.",
    category: "Bilim & Uzay",
    published_at: "2026-09-26T09:10:00+03:00",
    cover_image: "/editorial/2026-09-26/nisar-kamcatka-volkani.webp",
    original_source_url: "https://www.jpl.nasa.gov/news/us-india-satellite-captures-time-lapse-video-of-volcanic-eruption/",
    content: `
<p>Rusya’nın Kamçatka Yarımadası’ndaki Krasheninnikov volkanı, yaklaşık beş yüzyıllık sessizliğin ardından 2025 yazında yeniden faaliyete geçti. NASA ile Hindistan Uzay Araştırma Örgütü’nün ortak NISAR uydusu, volkanın kuzey kraterinden yayılan lav alanını aylar boyunca aynı yörünge noktalarından izledi. NASA Jet Propulsion Laboratory, 17 radar karesinin birleştirilmesiyle oluşan zaman dizisini 24 Eylül’de yayımladı.</p>

<h2>Bulutların arkasındaki değişim nasıl görüldü?</h2>

<p>NISAR, optik bir fotoğraf makinesi gibi yalnız görünür ışığa bağlı değil. Sentetik açıklıklı radar sistemi, yeryüzüne mikrodalga darbeleri gönderip yüzeyden dönen sinyalleri ölçüyor. Bu sayede gece veya bulutlu hava gibi koşullarda da yüzey değişimleri izlenebiliyor. Görüntülerde yeni ve pürüzlü lav alanı, çevredeki kar ya da çıplak zeminden daha parlak görünüyor.</p>

<p>Uydu ilk görüntüyü 25 Aralık 2025’te, yörünge sonrası kontrollerini tamamlarken aldı. Ardından her 12 günde iki kez, farklı geçiş yönlerinde aynı bölgeyi taradı. Ağustos ortasına kadar seçilen 17 kare; lavın önce küçük iç kalderayı doldurmasını, daha geniş kratere taşmasını ve doğuya doğru yelpaze biçiminde yayılmasını gösteriyor.</p>

<h2>On metrelik karelerle tehlike takibi</h2>

<p>Bu zaman dizisindeki her piksel, yüzeyde yaklaşık 10’a 10 metrelik bir alanı temsil ediyor. Düzenli tekrar ve yüksek çözünürlük, uzak bölgelerdeki volkan, heyelan, deprem kaynaklı deformasyon veya buz hareketi gibi olayların gelişimini karşılaştırmalı olarak incelemeyi kolaylaştırıyor. JPL, NISAR’ın deniz seviyesinin üzerindeki yaklaşık 1.300 aktif volkan için geniş kapsamlı veri üretebileceğini belirtiyor.</p>

<p>Görüntüler doğrudan bir tahliye kararı ya da tek başına erken uyarı sistemi değildir. Yer sensörleri, sismik ölçümler ve yerel kurumların değerlendirmeleriyle birlikte kullanıldığında bilimsel izleme ve olası acil durum müdahalesine destek sağlayabilir. Dünya gözlem uydularının başka bir kullanımını görmek için <a href="/haber/nasa-aqua-uydusu-a81-d33b-buzdaglari">A81 ve D33B buzdağlarının izlenmesine</a> de bakabilirsin.</p>

<h2>İki radarın tamamlayıcı gücü</h2>

<p>NISAR, serbest uçan bir uzay görevinde iki farklı radar dalga boyunu birlikte taşıyan ilk uydu. NASA’nın sağladığı L-band radar, uzun dalga boyu sayesinde bitki örtüsünün altındaki zemini gözlemleyebilir. ISRO’nun sağladığı S-band ise bitki örtüsü ve yüzey yapısı hakkında tamamlayıcı veri topluyor. On iki metre genişliğindeki ağ reflektör, NASA’nın uzaya gönderdiği en büyük radar anteni olma özelliğini taşıyor.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA JPL’nin 24 Eylül 2026 tarihli <a href="https://www.jpl.nasa.gov/news/us-india-satellite-captures-time-lapse-video-of-volcanic-eruption/" target="_blank" rel="noopener noreferrer">NISAR volkan gözlemi açıklamasından</a> derlenmiştir. Kapak, Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek NISAR görüntüsünü, uydunun birebir tasarımını veya güncel saha koşullarını göstermez.</p>
    `,
  }),
  editorial({
    slug: "iss-yapay-zeka-destekli-ultrason-deneyi",
    title: "ISS’de Yapay Zekâ Destekli Ultrason: Doktor Uzakken Muayene Nasıl Yapılacak?",
    excerpt: "NASA’nın EchoFinder-2 çalışması, artırılmış gerçeklik ve yapay zekâ yardımıyla astronotların uzayda ultrason taraması yapabilmesini araştırıyor.",
    category: "Bilim & Uzay",
    published_at: "2026-09-25T09:12:00+03:00",
    cover_image: "/editorial/2026-09-25/iss-ai-ultrason.webp",
    original_source_url: "https://www.nasa.gov/blogs/spacestation/2026/09/24/advanced-health-tech-research-continues-to-protect-astronaut-health/",
    content: `
<p>Uluslararası Uzay İstasyonu’nda bir ultrason muayenesi yapmak, Dünya’daki hastanede aynı işlemi uygulamaktan daha zor. Uzay aracında her an bir uzman bulunmuyor; iletişim gecikmeleri ise Ay’ın ötesindeki görevlerde uzaktan yönlendirmeyi daha da sınırlayabilir. NASA’nın 24 Eylül tarihli istasyon günlüğü, bu soruna odaklanan EchoFinder-2 çalışmasının yeni uygulamasını aktarıyor.</p>

<h2>Tablet, artırılmış gerçeklik ve yapay zekâ birlikte çalışıyor</h2>

<p>NASA astronotları Jessica Meir ile Jack Hathaway, Columbus laboratuvarında sırayla birbirlerinin organlarını ultrasonla taradı. Yerdeki bir teknisyen süreci gerçek zamanlı izledi. Sistemde bir tablet, artırılmış gerçeklik ve yapay zekâ kullanılarak probun doğru noktaya ve açıya getirilmesi hedefleniyor. Yazılım daha sonra organların bulunmasına ve görüntülenmesine yardımcı oluyor.</p>

<p>Çalışmanın amacı bir doktorun tanısını otomatik olarak vermek değil. Araştırmacılar, gelecekte mürettebatın Dünya’dan sürekli uzman yönlendirmesi alamadığı koşullarda tıbbi görüntüleme aracını daha bağımsız kullanıp kullanamayacağını test ediyor. NASA sonuçların, daha uzak görevlere giden ekiplerin sağlık takibine katkı sağlayabileceğini belirtiyor; çalışma henüz günlük klinik kullanım için kesinleşmiş bir ürün anlamına gelmiyor.</p>

<h2>Uzayda sağlık takibi tek bir cihazla sınırlı değil</h2>

<p>Aynı gün mürettebat bağışıklık sistemi araştırması için kan örneklerini işledi. Örnekler santrifüjde bileşenlerine ayrıldı ve daha sonra incelenmek üzere bilim dondurucusuna yerleştirildi. ESA astronotu Sophie Adenot ise egzersiz sırasında tansiyon, kalp atışı ve solunumu izleyen sensörlü Bio-Monitor yeleği ile başlığını kullandı.</p>

<p>Bu üç çalışma aynı sorunun farklı parçalarına bakıyor: İnsan bedeni mikro yerçekimine nasıl uyum sağlıyor ve değişimler sınırlı ekipmanla nasıl izlenebilir? Ultrason görüntüsü iç organları, kan örnekleri bağışıklık yanıtını, giyilebilir sensörler ise egzersiz sırasındaki fizyolojiyi takip ediyor.</p>

<p>Uzay sağlığı araştırmaları Dünya’daki tıbbi kararların yerine geçmez ve bu haber kişisel sağlık önerisi değildir. Yaşamın sıra dışı koşullara uyumuna başka bir açıdan bakmak için <a href="/haber/63-derecede-cogalabilen-ates-amibi-yasamin-sinirlari">63°C’de çoğalabilen ateş amibi araştırmasını</a> da okuyabilirsin.</p>

<p>Deneyin bir sonraki aşamasında sistemin farklı kullanıcılar ve görev koşullarında ne kadar tutarlı çalıştığı, NASA’nın paylaşacağı sonuçlarla daha net anlaşılacak.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler NASA’nın 24 Eylül 2026 tarihli <a href="https://www.nasa.gov/blogs/spacestation/2026/09/24/advanced-health-tech-research-continues-to-protect-astronaut-health/" target="_blank" rel="noopener noreferrer">ISS görev günlüğünden</a> derlenmiştir. Kapak, Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek mürettebatı, gerçek muayeneyi veya NASA fotoğrafını göstermez.</p>
    `,
  }),
  editorial({
    slug: "yapay-zeka-bilim-kulturunun-yerini-alabilir-mi",
    title: "Yapay Zekâ Bilim Kültürünün Yerini Alabilir mi? UCL’den Denge Çağrısı",
    excerpt: "UCL ve Goethe Üniversitesi araştırmacıları, yapay zekânın bilim insanlarının merakı, deneyimi ve beklenmedik bulguları değerlendirme gücüyle birlikte kullanılmasını savunuyor.",
    category: "Teknoloji",
    published_at: "2026-09-25T09:11:00+03:00",
    cover_image: "/editorial/2026-09-25/yapay-zeka-bilim-kulturu.webp",
    original_source_url: "https://www.ucl.ac.uk/news/2026/sep/ai-must-be-integrated-scientific-research-culture",
    content: `
<p>Yapay zekâ büyük veri kümelerinde örüntü bulabilir, olası hipotezleri sıralayabilir ve araştırmacıların dikkatini umut verici sonuçlara yöneltebilir. Peki bu hız, laboratuvarda yıllar içinde oluşan sezgi ve merakın yerini tutar mı? University College London’dan Henning Walczak ile Goethe Üniversitesi’nden Ivan Dikic, 24 Eylül’de duyurulan yorum yazılarında asıl hedefin insan araştırmacıyı değiştirmek değil, iki yeteneği aynı bilim kültüründe buluşturmak olması gerektiğini savunuyor.</p>

<h2>Beklenmedik bulgular neden önemli?</h2>

<p>Yazarların temel itirazı yapay zekânın kullanımına değil, araştırma ekiplerinin yalnız tahmin ve verimlilik mantığıyla yeniden kurulmasına. Bilimsel atılımların bir bölümü, önceden planlanan sonucun dışında kalan gözlemlerden doğuyor. Deneyimli bilim insanları başarısız deneyleri, yayımlanmamış gözlemleri ve biyolojik olarak neyin makul olduğuna dair yıllar içinde oluşan yargıyı da kararlarına katıyor.</p>

<p>Bu tür bilgi her zaman düzenli bir veri tabanına girmiyor. Dolayısıyla modelin göremediği bir deney geçmişi, laboratuvarın en değerli kaynaklarından biri olabilir. Yazarlar buna insanın merak, yaratıcılık, deneysel içgörü ve bilimsel yargı kapasitesini vurgulayan “doğal zekâ” çerçevesiyle yaklaşıyor.</p>

<h2>AlphaFold örneği ne anlatıyor?</h2>

<p>UCL’nin açıklamasında AlphaFold önemli bir örnek olarak veriliyor. Yapay zekâ, protein yapılarını tahmin etme alanında büyük bir sıçrama sağladı. Ancak bu başarı, Protein Data Bank’te onlarca yıl boyunca biriktirilen deneysel yapı verileri olmadan mümkün olmayacaktı. Başka bir ifadeyle güçlü model ile sabırlı laboratuvar emeği birbirinin alternatifi değil; aynı keşif zincirinin parçaları.</p>

<p>Bu metin yeni bir deney sonucu değil, iki bilim insanının <em>Nature Cell Biology</em> için kaleme aldığı görüş yazısına dayanıyor. Bu nedenle “yapay zekâ bilimi zayıflatır” şeklinde kesin bir kanıt olarak okunmamalı. Önerilen yaklaşım, kurumların araç yatırımı yaparken deneysel uzmanlığı, disiplinler arası karşılaşmaları ve merak odaklı temel araştırmayı da koruması.</p>

<p>Bilimin farklı alanlarla temas ettiği bir örnek için <a href="/haber/lefkosada-european-researchers-night-2026-bilim-rotasi">Lefkoşa’daki European Researchers’ Night bilim rotasına</a> da göz atabilirsin.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler UCL’nin 24 Eylül 2026 tarihli <a href="https://www.ucl.ac.uk/news/2026/sep/ai-must-be-integrated-scientific-research-culture" target="_blank" rel="noopener noreferrer">“AI must be integrated into scientific research culture”</a> açıklamasından derlenmiştir. Kapak, Ugavole için üretilmiş temsili bir editoryal görseldir; gerçek bir laboratuvarı, kişileri veya araştırma sonucunu belgelememektedir.</p>
    `,
  }),
  editorial({
    slug: "fotografik-hafiza-50-yillik-portre-koleksiyonu",
    title: "Fotoğrafik Hafıza: 50 Yıllık Portre Koleksiyonu Bir Tarihi Nasıl Anlatıyor?",
    excerpt: "Smithsonian Ulusal Portre Galerisi, fotoğraf koleksiyonunun 50. yılını 120’den fazla eserle kutlayan yeni sergisini duyurdu.",
    category: "Kültür",
    published_at: "2026-09-25T09:10:00+03:00",
    cover_image: "/editorial/2026-09-25/fotografik-hafiza-sergisi.webp",
    original_source_url: "https://www.si.edu/newsdesk/releases/national-portrait-gallery-announces-photographic-memory-fifty-years-collecting",
    content: `
<p>Bir müzenin portre koleksiyonu yalnız yüzleri değil, kimin tarihte görünür kaldığını da anlatır. Smithsonian Ulusal Portre Galerisi, fotoğraf koleksiyonunun 50. yılını “Photographic Memory: Fifty Years of Collecting” sergisiyle kutlayacağını 24 Eylül’de duyurdu. Washington’daki sergide 120’den fazla fotoğrafik portre yer alacak.</p>

<h2>Dagereotipten dijital çağa</h2>

<p>Sergi 14 Kasım 2026’da açılacak ve 7 Kasım 2027’ye kadar görülebilecek. Eserler 1843’ten günümüze uzanan kronolojik bir düzende sunulacak. Girişteki zaman çizelgesi, dagereotip gibi erken tekniklerden çağdaş dijital üretime kadar fotoğraf süreçlerinin nasıl değiştiğini gösterecek.</p>

<p>Galerinin fotoğraf toplamaya resmen başladığı 1976’dan önce, tarihsel kişiliklerin bir bölümünü koleksiyona katmak zordu; çünkü herkes için yapılmış bir resim ya da heykel bulunmuyordu. Fotoğraf, farklı mesleklerden ve topluluklardan kişilerin portre koleksiyonunda temsil edilme alanını genişletti. Kuruma göre fotoğraflar artık müzenin toplam varlığının yaklaşık yarısını oluşturuyor.</p>

<h2>Kamera önündeki ve arkasındaki kişi</h2>

<p>Duyuruda 1846 civarına tarihlenen Dolley Madison dagereotipi, Abraham Lincoln’ün “çatlak plaka” portresi ve Ida B. Wells-Barnett’in nadir kabine kartları gibi örnekler anılıyor. Yirminci ve yirmi birinci yüzyıl bölümünde ise sanatçı, yazar, müzisyen, aktivist ve sporcuların portreleri bulunuyor.</p>

<p>Bu seçkiyi yalnız “ünlü yüzler” listesi olarak okumamak gerekiyor. Serginin vurgularından biri, fotoğrafı çeken kişinin de görüntünün anlamını kurması. Işık, kadraj, poz ve baskı tekniği; portredeki kişinin nasıl hatırlanacağını etkiliyor. Sergi bu nedenle hem kamera önündeki kişileri hem de fotoğrafçıların görsel dilini ele alıyor.</p>

<p>Sergi, Amerikan tarihine odaklanan bir kurumun koleksiyonundan hazırlanıyor; dolayısıyla bütün dünya fotoğraf tarihini kapsadığı iddiasını taşımıyor. Açılış tarihi de henüz gelmediği için bu yazı bir sergi eleştirisi değil, kurumun açıkladığı programın ön izlemesi. Dijital sergi deneyimlerine ilgi duyanlar <a href="/haber/dusler-zamani-japonya-sergisi-27-eylul-2026">Düşler Zamanı: Japonya sergisi rehberini</a> de okuyabilir.</p>

<p>Ziyaret etmeyi planlayanların açılış yaklaşırken eser listesi, günlük saatler ve erişim koşulları için müzenin güncel sayfasını yeniden kontrol etmesi gerekiyor.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bilgiler Smithsonian’ın 24 Eylül 2026 tarihli <a href="https://www.si.edu/newsdesk/releases/national-portrait-gallery-announces-photographic-memory-fifty-years-collecting" target="_blank" rel="noopener noreferrer">sergi duyurusu</a> ile Ulusal Portre Galerisi’nin <a href="https://npg.si.edu/exhibition/photographic-memory-fifty-years-collecting" target="_blank" rel="noopener noreferrer">sergi sayfasından</a> derlenmiştir. Kapak, Ugavole için üretilmiş temsili bir editoryal görseldir; sergideki gerçek portreleri veya galeri salonunu göstermemektedir.</p>
    `,
  }),
  editorial({
    slug: "girnede-yagmur-suyu-altyapisi-icin-uc-noktali-plan",
    title: "Girne’de Yağmur Suyu Altyapısı İçin Üç Noktalı Plan Açıklandı",
    excerpt: "Girne Belediyesi, Prestij ve Lemon Park çevresindeki su baskınlarını azaltmak için kutu menfez, yağmur suyu hattı ve menfez yenilemesini kapsayan bir plan açıkladı.",
    category: "Gündem",
    published_at: "2026-09-24T09:16:00+03:00",
    cover_image: "/editorial/2026-09-24/girne-yagmur-suyu-altyapisi.webp",
    original_source_url: "https://www.girnebelediyesi.com/girnede-su-baskinlarina-karsi-altyapi-calismalari-suruyor/",
    content: `
<p>Girne Belediyesi, Prestij ve Lemon Park sitelerinin bulunduğu çevrede yıllardır yaşanan su baskınlarını azaltmayı hedefleyen altyapı çalışmaları için yeni bir yol haritası açıkladı. Belediyenin 23 Eylül 2026 tarihli duyurusunda, tek bir noktaya odaklanan geçici bir müdahale yerine birbirini tamamlayan üç iş kalemi yer alıyor: mevcut kutu menfezin devamı, yağmur suyu hattının deniz tarafına ulaştırılması ve Sanayi Bölgesi çıkışındaki menfezin yenilenmesi.</p>

<p>Açıklama, bölgede işlerin tamamlandığını değil, çalışmaların başladığını ve bazı adımların planlandığını gösteriyor. Bu ayrım önemli: Yağmur suyu altyapısında etki, ancak kanal, hat ve menfezler birlikte işlediğinde görülebilir. Belediyenin verdiği bilgiler, mahalle sakinleri için hangi alanda neyin hedeflendiğini daha anlaşılır kılıyor.</p>

<h2>Prestij ve Lemon Park çevresinde kutu menfez devam edecek</h2>

<p>Belediyeye göre bölgede daha önce belirli bir noktaya kadar yapılmış, fakat devamı getirilmemiş kutu menfez kanalının çalışmasına yeniden başlandı. Amaç, iki site çevresindeki yağmur suyunun daha düzenli taşınması. Belediye Başkanı Murat Şenkul, kanalın yaklaşık bir ay içinde bitirilmesini hedeflediklerini açıkladı. Bu, açıklanan hedef süredir; kesin bir tamamlanma tarihi ya da çalışmanın ardından taşkın riskinin tamamen ortadan kalkacağı yönünde bir garanti paylaşılmadı.</p>

<h2>GAÜ Kavşağı’nda hattın denize uzatılması planlanıyor</h2>

<p>İkinci başlık, Girne Amerikan Üniversitesi Kavşağı çevresindeki 1000’lik yağmur suyu hattı. Duyuruya göre hat kavşağın güneyine kadar geliyor, ancak yolun kuzeyine geçip deniz tarafına ulaşmıyor. Belediye, yolun kesilerek hattın denize bağlanmasını planlıyor. Bu adımın hedefi, yağış sularının güvenli biçimde denize yönlendirilmesi. Kaynakta yol kapanışı, çalışma günleri veya geçici trafik düzeniyle ilgili ayrıntı bulunmadığı için bu konularda belediyenin yeni duyurularını izlemek gerekiyor.</p>

<h2>Sanayi Bölgesi çıkışındaki menfez yeniden yapılacak</h2>

<p>Üçüncü çalışma, Sanayi Bölgesi çıkışındaki mevcut yağmur suyu menfezi. Belediye, yol yenilemesi sırasında kapasitesi artırılmayan bu yapının ana yolda yağmur suyu birikmesine yol açtığını belirtiyor. Menfezin yeniden yapılması planlanıyor. Altyapı işlerinin ardından ilgili bölgelerde asfalt yenilemesi de gündemde. Ayrıca GAÜ Kavşağı’nda trafik ve yaya güvenliği için kameralı trafik ışıkları kurulması planlanıyor; bu da henüz tamamlanmış bir uygulama değil.</p>

<h2>Bu üç çalışma neden birlikte okunmalı?</h2>

<p>Kutu menfez kanalı, yağmur suyu hattı ve yol altındaki menfez aynı yağışın farklı noktalardaki akışını ilgilendiriyor. Belediye bunları kapsamlı bir altyapı düzenlemesinin parçaları olarak duyurdu; ancak kapasite hesabı, proje bütçesi, yüklenici, şantiye programı ya da denetim takvimi paylaşmadı. Bu nedenle açıklamayı, uygulanmış bir sonuç raporu değil, hedefleri ve çalışma alanlarını gösteren güncel bir durum notu olarak okumak daha doğru.</p>

<h2>Mahalle ölçeğinde takip edilecek notlar</h2>

<p>Yağışlı günlerde bu üç bölgeyi kullananlar için en sağlıklı yaklaşım, çalışma hedefini anlık yol durumu gibi okumamak. Resmî açıklama; çalışmaların kapsamını anlatıyor, fakat alternatif güzergâh, günlük şantiye programı ya da trafik akışı hakkında bilgi vermiyor. Güncel saha bilgisi gerektiğinde belediyenin sonraki bildirimleri esas alınmalı. Girne’nin gündelik temposuna başka bir açıdan bakmak isteyenler, <a href="https://ugavole.com/haber/girnede-kalabaliktan-uzak-bir-gun">Girne’de Kalabalıktan Uzak Bir Gün</a> rehberine de göz atabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Bu yazı, <a href="https://www.girnebelediyesi.com/girnede-su-baskinlarina-karsi-altyapi-calismalari-suruyor/">Girne Belediyesi’nin 23 Eylül 2026 tarihli açıklamasına</a> dayanır. Duyuruda yer almayan yol kapanışı, günlük çalışma takvimi, kesin bitiş tarihi veya taşkın sorununun tamamen çözüleceği iddiası eklenmemiştir. Kapak görseli Ugavole için hazırlanacak temsili bir editoryal görseldir; şantiyenin güncel durumunu ya da belediyenin resmî fotoğrafını göstermez.</p>
    `,
  }),
  editorial({
    slug: "lefkosada-european-researchers-night-2026-bilim-rotasi",
    title: "Lefkoşa’da European Researchers’ Night 2026: Bilim ve Keşif Rotası",
    excerpt: "European Researchers’ Night 2026, 25 Eylül’de Lefkoşa’daki Kıbrıs Devlet Fuarı A ve B salonlarında 80’den fazla etkileşimli bilim etkinliğiyle düzenlenecek.",
    category: "Bilim & Uzay",
    published_at: "2026-09-24T09:15:00+03:00",
    cover_image: "/editorial/2026-09-24/lefkosada-researchers-night.webp",
    original_source_url: "https://erncyprus.com/",
    content: `
<p>European Researchers’ Night 2026, 25 Eylül 2026 Cuma günü Lefkoşa’daki Kıbrıs Devlet Fuarı’nın A ve B salonlarında yapılacak. Kıbrıs Araştırma ve İnovasyon Vakfı tarafından düzenlenen etkinlik, araştırmayı laboratuvar diliyle sınırlamak yerine ziyaretçilerin deney, oyun, gösterim ve kısa atölyelerle temas edebileceği bir buluşma olarak kurgulanıyor.</p>

<p>Bu yılın teması “CELEBRATE 2.0 – Two Decades of STEAM-Powered Inspiration”. STEAM; bilim, teknoloji, mühendislik, sanat ve matematiği aynı öğrenme alanında buluşturan yaklaşımı ifade ediyor. Etkinliğin resmî sayfası, 80’den fazla etkileşimli faaliyetten söz ediyor; bunlar arasında deneyler, canlı gösterimler, atölyeler, sunumlar ve yarışmalar bulunuyor.</p>

<h2>Bir akşamda tek konuya sıkışmayan bilim rotası</h2>

<p>Etkinliğin gücü, ziyaretçiye yalnızca hazır bilgiyi sunmak yerine farklı alanlar arasında dolaşma imkânı vermesinde. Araştırma ve inovasyon sergisinde biyoteknolojiden kültürel mirasa, iklim ve biyolojik çeşitlilikten yapay zekâya uzanan çok sayıda başlık yer alıyor. Örneğin sergi programında çocuklar için bilim hazine avı, mikroskop ve örneklerle biyolojik çeşitlilik çalışmaları, üç boyutlu kültür mirası modellemeleri ve DNA’yı anlatan uygulamalar bulunuyor.</p>

<p>Çocuklar için duyurulan bilim hazine avı, 15 yaşa kadar olan katılımcılara yönelik. Resmî sergi sayfasında başlangıç noktası Avrupa Köşesi ile A ve B salonlarının dış alanı olarak belirtiliyor; iki etkinlik saati de 10.00 ve 17.30. Bu saatler hazine avına ait. Etkinliğin genel açılış veya kapanış saati olarak yorumlanmamalı.</p>

<h2>KIOS standında enerji, su, ulaşım ve siber güvenlik</h2>

<p>Kıbrıs Üniversitesi KIOS Araştırma ve İnovasyon Mükemmeliyet Merkezi, A Salonu Mühendislik Bölgesi’ndeki 37 numaralı stantta yer alacak. KIOS’un duyurusuna göre burada yenilenebilir enerji teknolojileri ve güç sistemleri, akıllı su sistemleri, akıllı ulaşım sistemleri ve siber güvenlik üzerine etkileşimli etkinlikler ile oyunlar sunulacak.</p>

<p>Standın iki somut deneyimi de özellikle dikkat çekiyor. HEPHAESTUS, ziyaretçiyi kritik altyapıları etkileyen bir orman yangınında karar verici rolüne yerleştiren etkileşimli bir deneyim. GuardAI ise yapay zekâ sistemlerinin bazen beklenmedik biçimlerde yanıltılabildiğini gösteren ayrı bir demo. Bu iki örnek, bilimsel çalışmanın yalnızca gelecekteki teknolojiyle değil; enerji, su, ulaşım ve dijital güvenlik gibi gündelik başlıklarla da ilişkili olduğunu görünür kılıyor.</p>

<h2>Kısa bir ziyaret için rota nasıl kurulabilir?</h2>

<p>Etkinliğin resmî sergi listesi çok farklı temaları aynı çatı altında topluyor. Bu yüzden herkesi tek bir programa yönlendirmek yerine, ilgi alanından başlamak daha anlamlı: doğa ve miras meraklıları biyolojik çeşitlilik ile üç boyutlu belgeleme çalışmalarına; teknoloji meraklıları enerji, akıllı su, ulaşım ve siber güvenlik stantlarına; küçük ziyaretçiler ise kendi yaş grubuna duyurulan hazine avına bakabilir. Stantlardaki yoğunluk, tüm içeriğin aynı anda açık olup olmayacağı veya etkinliklerin süresi kaynakta garanti edilmiyor.</p>

<h2>Gitmeden önce neyi kontrol etmek gerekir?</h2>

<p>Resmî program, Araştırma ve İnovasyon Sergisi’nin halka 15.00–22.00 arasında açık olduğunu belirtiyor. Aynı programdaki 08.00–13.00 aralığı planlı okul ziyaretlerine ayrılmış; bu nedenle sabah saatini genel ziyaretçi açılışı gibi okumamak gerekiyor. Avrupa Köşesi ise 08.00–22.00 arasında programlanmış. Avrupa Komisyonu’nun European Researchers’ Night bilgi sayfası, etkinliklerin ücretsiz ve halka açık olduğunu ifade ediyor. Buna karşın Kıbrıs organizatörünün sayfasında özel kayıt, istisna ya da erişim koşulları ayrıntılandırılmadığı için, hareket etmeden önce <a href="https://erncyprus.com/">organizasyonun güncel sayfasını</a> ve <a href="https://erncyprus.com/wp-content/uploads/2026/09/ERN-2026_-Πρόγραμμα.pdf">resmî programı</a> kontrol etmek en güvenli yol. Bilim gündemini ekranda sürdürmek isteyenler için, Ugavole’nin <a href="https://ugavole.com/haber/perseverance-marsta-uc-ayri-su-etkilesimi">Perseverance’ın Mars’taki su izleri</a> dosyası da iyi bir devam okuması olabilir.</p>

<h2>Kaynak ve görsel notu</h2>

<p>Etkinliğin tarih, yer, tema ve 80’den fazla faaliyet bilgisi <a href="https://erncyprus.com/">European Researchers’ Night Cyprus resmî sayfasından</a>; halka açık 15.00–22.00 sergi aralığı <a href="https://erncyprus.com/wp-content/uploads/2026/09/ERN-2026_-Πρόγραμμα.pdf">resmî programdan</a>; ücretsiz ve halka açık olma bilgisi ise <a href="https://marie-sklodowska-curie-actions.ec.europa.eu/european-researchers-night/general-public-information">Avrupa Komisyonu’nun ERN bilgi sayfasından</a> doğrulandı. KIOS’un 37 numaralı standı ve içerikleri <a href="https://www.kios.ucy.ac.cy/kios-invites-the-public-to-explore-play-and-discover-at-researchers-night-2026/">KIOS’un 18 Eylül 2026 tarihli duyurusuna</a> dayanır. Kapak görseli Ugavole için hazırlanacak temsili bir editoryal görseldir; fuar alanını, katılımcıları veya resmî etkinlik fotoğrafını göstermez.</p>
    `,
  }),
  editorial({
    slug: "yassitepe-bes-bin-yillik-zeytin-cekirdekleri-2026",
    title: "Yassıtepe’de 5 Bin Yıllık Zeytin Çekirdekleri: Ege’nin Üretim Geçmişinden Yeni İzler",
    excerpt: "2026 kazılarında bulunan zeytin çekirdekleri ve iki silindir mühür, Bornova’daki tarih öncesi yerleşimin tarım ve ticaret hayatına yeni sorular ekliyor.",
    category: "Kültür",
    published_at: "2026-09-24T09:14:00+03:00",
    cover_image: "/editorial/2026-09-24/yassitepe-zeytin-cekirdekleri.webp",
    original_source_url: "https://izmir.bel.tr/tr/Haberler/%E2%80%8Bizmir-in-troya-si-yassitepe-den-zenginligin-izleri-cikti/59444/156",
    content: `
<p>İzmir’in Bornova ilçesindeki Yassıtepe Höyüğü’nde, 2026 kazı sezonunda yaklaşık 5 bin yıl öncesine tarihlenen zeytin çekirdekleri bulundu. İzmir Büyükşehir Belediyesinin 22 Eylül 2026 tarihli açıklaması, gündelik bir yiyeceğin kalıntısından hareketle Ege’de üretim, saklama ve ticaretin geçmişine bakma fırsatı sunuyor.</p>
<h2>Yeni sezondan iki buluntu</h2>
<p>Kazı başkanı Doç. Dr. Zafer Derin’in değerlendirmelerinin aktarıldığı açıklamaya göre yerleşimde daha önce üzüm ve incir izlerine de ulaşılmıştı. Zeytin çekirdekleri bu tarımsal tabloya ekleniyor. Aynı sezon bir mezarda bulunan iki silindir mühür ise yerleşimin ticari ve sosyal ilişkilerini araştırmak için başka bir ipucu oluşturuyor.</p>
<p>Açıklamada büyük depolama kapları, üretim alanları ve bronz işçiliği de anlatılıyor. Bunlar, Derin’in Yassıtepe’yi planlı bir kent olarak değerlendirmesinin parçaları. Ancak haberin yayımlandığı gün, buluntuların topraktan çıkarıldığı gün değil; kurum kesin keşif tarihlerini vermiyor. Zeytinlerin nerede yetiştirildiği ve hangi işlemlerden geçirildiği konusunda da bu duyurudan kesin sonuç çıkarmak mümkün değil.</p>
<h2>Bornova’nın altında biriken zaman</h2>
<p>Kazı projesinin Ege Üniversitesi bünyesindeki genel bilgi sayfası, Yassıtepe’yi Ege Üniversitesi Hastanesinin güneyinde, Manda Deresi’nin kuzeyindeki bir höyük olarak tanımlıyor. Çevresinde biriken alüvyonlar, yerleşimin arazide olduğundan daha alçak görünmesine yol açmış. Bu yüzden bir höyüğün bugünkü dış görünüşü, içerdiği geçmişin büyüklüğünü tek başına anlatmıyor.</p>
<p>Aynı proje kaydına göre Yassıtepe’deki erken kazılar, Yeşilova programı kapsamında 2010’da başladı. Roma, Tunç Çağı, Kalkolitik ve Neolitik dönemlerle ilişkilendirilen katmanlar, alanın tek bir zamanda oluşmadığını gösteriyor. Erken Tunç Çağı tabakalarından alınan radyokarbon sonuçları da MÖ üçüncü binyılın başlangıcına uzanıyor. Buradaki kronolojik arka planı, 2026’da duyurulan her nesnenin ayrı ayrı tarihlendirmesiyle karıştırmamak gerekiyor.</p>
<h2>Yeşilova ile Yassıtepe neden birlikte anılıyor?</h2>
<p>Zafer Derin’in 2023’te Höyük dergisinde yayımlanan çalışması, Yeşilova, Yassıtepe ve İpeklikuyu’yu İzmir’in tarih öncesi yerleşim alanındaki üç merkez olarak ele alıyor. Çalışmanın odağı özellikle Yeşilova’nın Geç Neolitik mimarisi. Bu araştırma, komşu alanları aynı haritada görmeyi sağlıyor; farklı dönemlerin buluntularını tek bir yerleşimin kesintisiz hikâyesiymiş gibi okumamak için de yararlı bir çerçeve sunuyor.</p>
<p>Makalede kıyı çizgisindeki değişimler ve akarsuların taşıdığı birikintiler, bölgedeki eski yerleşimlerin neden toprak altında kaldığını açıklayan etkenler arasında. Yeşilova’da yapılardan alınan yanmış ağaç örneklerinin tarihlendirilmesi, mimari kalıntılarla birlikte değerlendiriliyor. Dolayısıyla arkeolojik zaman çizelgesi yalnız bir nesnenin görünüşünden değil, bulunduğu tabaka ve başka kanıtlardan da kuruluyor.</p>
<p>Komşu Yeşilova’daki gündelik hayatın izleri arasında evler kadar ortak avlular da yer tutuyor. Kazı projesinin kayıtlarında öğütme taşları, küçük ocaklar ve üretim alanları anlatılıyor. Böyle ayrıntılar, geçmişi yalnız büyük yapılarla tanımamıza gerek olmadığını hatırlatıyor: bir ailenin besin hazırladığı yer de yerleşimin düzenini anlamak için değerli olabilir.</p>
<h2>Sofradaki tanıdık ürüne başka gözle bakmak</h2>
<p>Kıbrıs okuru için zeytin uzak bir ayrıntı değil. <a href="https://ugavole.com/haber/kibris-kahvaltisi-sofrasinda-ne-var">Kıbrıs kahvaltısının zeytin ve çakıstes etrafında kurulan sofrası</a>, bu haberi gündelik hayatla ilişkilendiren bir başlangıç olabilir. Yine de tanıdık bir ürün görmek, iki yer arasında doğrudan tarihsel bağlantı bulunduğu anlamına gelmez. Yassıtepe bulguları kendi kazı bağlamında değerlendirilmelidir.</p>
<p>Bir çekirdeğe bakarken yalnız ne yenildiğini değil, ürünün nasıl saklandığını ve nasıl paylaşıldığını da merak edebiliriz. Bu soruların her birinin yanıtı farklı kanıt ister. Yeni açıklamanın değeri, bütün soruları kapatmasından çok, geçmişin gündelik hayatını daha dikkatli okumaya davet etmesinde.</p>
<h2>Kaynaklar ve görsel notu</h2>
<p><a href="https://izmir.bel.tr/tr/Haberler/%E2%80%8Bizmir-in-troya-si-yassitepe-den-zenginligin-izleri-cikti/59444/156" target="_blank" rel="noopener noreferrer">İzmir Büyükşehir Belediyesi, 22 Eylül 2026</a>; <a href="https://yesilova.ege.edu.tr/genel-bilgi.html" target="_blank" rel="noopener noreferrer">Ege Üniversitesi kazı projesi: genel bilgi</a>; <a href="https://hoyuk.gov.tr/tam-metin/90/tur" target="_blank" rel="noopener noreferrer">Zafer Derin, Höyük, 2023</a>. Kaynaklar 24 Eylül 2026’da kontrol edildi. Kapak görseli temsili bir illüstrasyondur; kazı alanının veya bulunan çekirdeklerin belgesel fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "dusler-zamani-japonya-sergisi-27-eylul-2026",
    title: "Düşler Zamanı: Japonya Sergisi 27 Eylül 2026’ya Uzatıldı",
    excerpt: "İstanbul Dijital Deneyim Merkezi’ndeki sergi, Japon sanatını hareketli görüntüler ve etkileşimli alanlarla buluşturuyor. Son ziyaret tarihi 27 Eylül; VR deneyimi ayrı ücretli.",
    category: "Kültür",
    published_at: "2026-09-24T09:13:00+03:00",
    cover_image: "/editorial/2026-09-24/dusler-zamani-japonya.webp",
    original_source_url: "https://kultur.istanbul/dusler-zamani-japonya-sergisi-27-eylule-kadar-dijital-deneyim-merkezinde/",
    content: `
<p>İstanbul’daki Dijital Deneyim Merkezi’nde yer alan “Düşler Zamanı: Japonya” sergisinin süresi 27 Eylül 2026’ya uzatıldı. İBB Kültür AŞ’nin 21 Eylül tarihli duyurusuna göre sergi, Japon kültürünün doğa, mitoloji ve zanaatla kurduğu ilişkiyi dijital uygulamalar aracılığıyla ele alıyor. İstanbul’a kısa bir ziyaret planlayanlar için takvime eklenebilecek, bitiş tarihi belli bir kültür durağı.</p>
<h2>Japon sanatına ekranın içinden bakmak</h2>
<p>Burada amaç yalnızca bir görüntünün karşısında durmak değil. Kurumun sergi anlatımında hareketli sahneler, dokunmaya dayalı arayüzler ve fiziksel mekânla birleşen dijital çalışmalar öne çıkıyor. Hokusai’nin Büyük Dalga’sından Kabuki yüzlerine uzanan imgeler, ölçek, ses ve hareket değiştikçe farklı bir seyir deneyimine dönüşüyor.</p>
<p>Serginin kendi sayfası, kiraz çiçekli manzaralarla düşsel Yōkai varlıklarını aynı anlatı içinde buluşturuyor. Müzik seçkisinde Japon davulları ve çağdaş bestecilerin yanında Debussy’nin La Mer’i de anılıyor. Bu birliktelik, ziyaretçiye tek bir eserin tarihini öğretmekten çok çeşitli dönem ve ifade biçimleri arasında dolaşma imkânı veren bir kurgu olarak okunabilir.</p>
<p>Programda Barış Kabalak, Çağatay Güçlü, Danny Rose Studio, DECOL, Fuat Genç, Hakan Yılmaz, Özde Karadağ, Süleyman Yılmaz ve Umur Burak’ın çalışmaları yer alıyor. Ziyaret sırasında ekranlarda gördüğümüz tarihsel referanslarla bu çağdaş üreticilerin katkılarını ayırt etmek, sergiyi yalnız bir fotoğraf fonu olarak görmenin ötesine geçmek için iyi bir başlangıç.</p>
<h2>Dijital Oda’da ziyaretçi ne yapıyor?</h2>
<p>Merkezin Dijital Oda açıklaması, ilk bölümün etkileşimli ekranlar, sensörler ve projeksiyonlarla kurulduğunu belirtiyor. Sergi kapsamında Japon estetiğine ilişkin içerikler bir zaman akışı içinde sunuluyor. Dokunmatik uygulamalar ve oyunlar, ziyaretçilerin parçaları bir araya getirmesine veya bir görüntünün değişimine katılmasına alan açıyor.</p>
<p>Resmî listede Özde Karadağ’ın “Japon Estetiği” ve “Japon Sanatında Zaman” çalışmaları; Barış Kabalak ile Süleyman Yılmaz’ın “Boyalı Yaralar” adlı holografik video enstalasyonu bulunuyor. Hakan Yılmaz ve Umur Burak’ın “1000 Yıllık Bulmaca”sı ise etkileşimli arayüzü olan dijital bir oyun olarak tanımlanıyor. Bu ayrıntılar, serginin aynı teknolojiye dayanan tek bir odadan oluşmadığını anlamaya yardımcı oluyor.</p>
<h2>Gitmeden önce bilet ve ziyaret ayrıntıları</h2>
<p>Merkez, Örnektepe Mahallesi İmrahor Caddesi No:7, Sütlüce/Beyoğlu adresinde. Resmî ziyaret sayfasında pazartesi kapalı olduğu; salı, çarşamba, perşembe ve pazar günleri 10.00–18.00 arasında açık olduğu belirtiliyor. Cuma ve cumartesi için 10.00–22.00 saatleri “yaz dönemi boyunca” kaydıyla veriliyor. Bu nedenle akşam ziyareti düşünenlerin çıkmadan önce güncel saatleri kontrol etmesi yerinde olur.</p>
<p>Biletler gişeden veya Passo üzerinden alınabiliyor; Müze Kart geçmiyor. Sanal gerçeklik deneyimi giriş biletine dahil değil ve ayrıca satın alınıyor. İndirimli bilet koşulları vatandaşlık ve ziyaretçi grubuna göre tanımlandığından, KKTC’den gelen herkesin aynı tarifeye tabi olduğu varsayılmamalı. İndirim ve ücretsiz girişlerde kimlik isteniyor.</p>
<p>Kurum rezervasyon sistemi bulunmadığını, yoğunluk halinde girişlerin kontrollü yapılabileceğini de belirtiyor. Büyük bavullarla girişe izin verilmemesi ve emanet dolabı bulunmaması, havaalanından doğrudan gelmeyi düşünenler için özellikle yararlı bir ayrıntı. Deneyim alanlarının yaş ve sağlık uyarıları da ziyaret sayfasında ayrıca yer alıyor.</p>
<h2>Gelenekle kurulan bağı takip etmek</h2>
<p>Ziyaret için küçük bir öneri: İlginizi çeken tek bir desen veya nesne seçip onun farklı bölümlerde nasıl değiştiğine bakın. Dijital yorum ile dayandığı üretim geleneğini birlikte düşünmek, gördüklerinizi hatırlamayı kolaylaştırabilir. Bu merakı adaya taşımak isteyenler için <a href="https://ugavole.com/haber/kibris-el-isleri-lefkara-sepet-ve-oruculuk">Kıbrıs el işlerini tanıma rehberimiz</a> de malzeme, desen ve emeğe odaklanan bir devam okuması sunuyor.</p>
<h2>Kaynaklar ve görsel notu</h2>
<p><a href="https://kultur.istanbul/dusler-zamani-japonya-sergisi-27-eylule-kadar-dijital-deneyim-merkezinde/" target="_blank" rel="noopener noreferrer">Kültür AŞ’nin 21 Eylül 2026 duyurusu</a>; DDM’nin <a href="https://www.dijitaldeneyimmerkezi.com/Home/ExhibitionJapan" target="_blank" rel="noopener noreferrer">sergi</a>, <a href="https://www.dijitaldeneyimmerkezi.com/Home/DigitalRoom" target="_blank" rel="noopener noreferrer">Dijital Oda</a> ve <a href="https://www.dijitaldeneyimmerkezi.com/Home/Tickets" target="_blank" rel="noopener noreferrer">bilet ve ziyaret</a> sayfaları. Bilgiler 24 Eylül 2026’da kontrol edildi. Kapak görseli temsili bir illüstrasyondur; sergi salonunun gerçek fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "63-derecede-cogalabilen-ates-amibi-yasamin-sinirlari",
    title: "63°C’de Çoğalabilen Ateş Amibi, Yaşamın Sınırlarını Yeniden Düşündürüyor",
    excerpt: "Kaliforniya’daki sıcak sularda bulunan Incendiamoeba cascadensis, 63°C’de çoğalabilen bilinen en dayanıklı ökaryotlardan biri oldu.",
    category: "Bilim & Uzay",
    published_at: "2026-09-24T09:12:00+03:00",
    cover_image: "/editorial/2026-09-24/ates-amibi-63c.webp",
    original_source_url: "https://science.nasa.gov/science-research/planetary-science/nasa-funded-research-finds-complex-life-defying-record-heat/",
    content: `
<p>Bir hücrenin içinde çekirdek, zarla çevrili küçük yapılar ve korunması gereken genetik bilgi varsa, aşırı sıcaklar onun için ciddi bir sınır oluşturur. Bu yüzden araştırmacılar, karmaşık hücre yapısına sahip canlıların yüksek sıcaklıklara dayanma eşiğini uzun zamandır daha düşük kabul ediyordu. NASA destekli yeni bir çalışma, Kaliforniya’daki Lassen Volkanik Milli Parkı’nın sıcak sularında bulunan <em>Incendiamoeba cascadensis</em> adlı amibin bu varsayımı zorladığını gösteriyor.</p>

<p>Araştırma ekibi, “ateş amibi” olarak da anılan bu tek hücreli canlının 63°C’de bölünerek çoğalabildiğini gözlemledi. NASA’nın 22 Eylül 2026’da yayımladığı açıklamaya göre bu, bilinen tüm ökaryotlar için kaydedilmiş en yüksek çoğalma sıcaklığı. Canlı 63°C’nin üzerinde çoğalmayı bırakıyor; ancak 64°C’ye kadar besin aramak için hareket etmeyi sürdürebiliyor. Laboratuvar sınır testlerinde 66°C’de kısmen etkin kaldığı, 70°C’de beş dakikalık maruziyetten sonra yeniden toparlanabildiği; 80°C’den sonra ise geri dönemediği bildirildi.</p>

<h2>Ökaryot olmak neden fark yaratıyor?</h2>

<p>Ökaryotlar, hücrelerinde çekirdek ve mitokondri gibi zarla çevrili organeller taşıyan canlılar. Tek hücreli alglerden bitkilere ve insanlara uzanan geniş bir grubu kapsıyorlar. Bakteriler ve arkeler gibi daha yalın hücre yapısına sahip canlıların çok sıcak ortamlarda yaşaması yeni bir bilgi değil. Fakat ökaryotlarda proteinlerin bozulması ve hücre zarlarının zarar görmesi, yüksek sıcaklıkta yaşamı daha zorlaştırıyor.</p>

<p>Bu nedenle önceki üst sınır, bazı mantar ve kırmızı alg türlerinde görülen 60°C civarındaydı. <em>I. cascadensis</em> için saptanan 63°C, küçük görünse de bu sınırın nasıl belirlendiği açısından önemli bir fark yaratıyor. Bu, insanların ya da diğer karmaşık canlıların aynı sıcaklığa dayanabildiği anlamına gelmiyor. Tek bir amibin olağanüstü dayanıklılığı, tüm ökaryotların ortak özelliği olarak okunamaz.</p>

<p>Ölçümlerin laboratuvar ve belirli doğal koşullar altında yapıldığını da unutmamak gerekir. Sıcaklık sabit değildir; suyun kimyası, besin kaynakları ve birlikte yaşayan canlılar da dayanıklılığı etkileyebilir.</p>

<h2>Bu amip sıcağa nasıl dayanıyor?</h2>

<p>Ekip, canlının genomunu ve farklı sıcaklıklardaki gen etkinliğini inceledi. DNA’nın zarar görmesini sınırlayan ve proteinlerin doğru biçimde katlanmasına yardımcı olan bazı genlerin yüksek sıcaklıklarda daha etkin çalıştığı görüldü. Araştırmacılar ayrıca bu amipteki bazı proteinlerin yüzey yüklerinin, sıcak ortamda yaşayan bakteri ve arkelerdeki proteinlere benzediğini belirtiyor. Bu sonuçlar, dayanıklılığın tek bir “ısı kalkanından” değil, birden fazla hücresel mekanizmanın birlikte çalışmasından kaynaklanabileceğine işaret ediyor.</p>

<p>Çalışmanın astrobiyoloji açısından değeri de burada: Yaşamın sınırlarını Dünya’daki örneklerle tanımak, başka dünyalarda hangi koşulların araştırmaya değer olduğunu daha iyi anlamaya yardımcı oluyor. Ancak sıcaklık tek başına yeterli değil. NASA’nın aktardığı gibi su, besin, basınç, oksijen ve ortamın asitliği de yaşam için belirleyici. Bu bulgu Mars’ta ya da başka bir gökcisminde yaşam bulunduğunu göstermiyor.</p>

<p>Uzayda yaşanabilirlik arayışının başka bir örneği için, <a href="/haber/perseverance-marsta-uc-ayri-su-etkilesimi">Perseverance’ın Mars kayaçlarında bulduğu su etkileşimi izlerine</a> de göz atabilirsin. İki araştırma da kesin bir yaşam kanıtı sunmuyor; fakat bilim insanlarının nerelere ve hangi sorularla bakacağını genişletiyor.</p>

<h2>Kaynak</h2>

<p>Bilgiler, NASA’nın 22 Eylül 2026 tarihli <a href="https://science.nasa.gov/science-research/planetary-science/nasa-funded-research-finds-complex-life-defying-record-heat/" target="_blank" rel="noopener noreferrer">NASA-Funded Research Finds Complex Life Defying Record Heat</a> açıklamasından derlenmiştir. Araştırma sonuçları <em>Cell</em> dergisinde yayımlanmıştır. Kapak görseli Ugavole için hazırlanmış temsili bir bilim illüstrasyonudur; mikroskop altında çekilmiş gerçek örneğin ya da NASA kaynak görselinin kopyası değildir.</p>
    `,
  }),
  editorial({
    slug: "isaret-dilleri-gunu-ulusal-isaret-dilleri-erisim",
    title: "İşaret Dilleri Günü: Erişim Neden Ulusal İşaret Dilleriyle Başlar?",
    excerpt: "Uluslararası İşaret Dilleri Günü, işaret dillerinin jestlerden ibaret olmadığını; eğitim, kamusal bilgi ve katılım için temel bir hak olduğunu hatırlatıyor.",
    category: "Yaşam",
    published_at: "2026-09-24T09:11:00+03:00",
    cover_image: "/editorial/2026-09-24/isaret-dilleri-gunu.webp",
    original_source_url: "https://www.un.org/en/node/97859",
    content: `
<p>İşaret dilleri bazen konuşulan bir dilin el hareketleriyle bire bir aktarımı gibi düşünülüyor. Oysa işaret dilleri; kendine ait dilbilgisi, sözdizimi, anlatım biçimleri ve kültürel bağlamı bulunan doğal dillerdir. Bu nedenle erişilebilirlik yalnızca altyazı eklemekten ya da bir etkinliğe işaret dili tercümanı çağırmaktan ibaret değildir. Bilgiye, eğitime, kamu hizmetlerine ve kültürel hayata kişinin kullandığı işaret diliyle erişebilmesi de gerekir.</p>

<p>Birleşmiş Milletler, 23 Eylül’ü Uluslararası İşaret Dilleri Günü olarak tanıyor. 2026 temasının adı “Sağır bireylerin insan haklarını ilan etmek.” Tema, İşitme Engelliler Dünya Federasyonu’nun 75. yılına ve Engelli Hakları Sözleşmesi’nin kabulünün 20. yılına denk geliyor. Bu iki dönüm noktası, işaret dillerinin tanınmasının yalnız sembolik bir jest olmadığını; hakların günlük hayatta uygulanmasıyla ilgili olduğunu vurguluyor.</p>

<h2>Tek bir işaret dili yok</h2>

<p>Dünya genelinde yüzlerce farklı işaret dili kullanılıyor. Bir işaret dili, çevresindeki konuşulan dilin görsel kopyası değildir; kendi yapısı, tarihsel gelişimi ve topluluğu vardır. Uluslararası toplantılarda kullanılan International Sign da ulusal işaret dillerinin yerine geçen tek bir evrensel dil değildir. Bu ayrımı bilmek, “birkaç işaret öğrenmek” ile erişilebilir iletişim kurmak arasındaki farkı görmek için önemli.</p>

<p>Bu yüzden bir kurumun, okulun ya da içerik üreticisinin erişilebilirlik iddiası, tek seferlik farkındalık paylaşımıyla sınırlı kalmamalı. Etkinlik duyuruları, acil durum bilgileri, eğitim içerikleri ve kamuya açık videoların nasıl erişilebilir hâle getirildiği; doğrudan katılımı belirler. Sağır topluluk üyelerinin planlama ve üretim sürecine dahil edilmesi de, “bizim hakkımızda hiçbir şey biz olmadan” ilkesinin pratik karşılığıdır.</p>

<p>İyi bir başlangıç, duyurunun hangi dilde ve hangi biçimde ulaşılabilir olduğunu tasarım aşamasında sormaktır. Canlı yayınlarda profesyonel tercüman, kayıtlarda nitelikli altyazı ve metin dökümü, görsel paylaşımlarda ise açıklayıcı alternatif metin planlanabilir. Bu uygulamalar birbirinin rakibi değil, farklı erişim ihtiyaçlarına yanıt veren tamamlayıcı yöntemlerdir.</p>

<h2>İçerik üretirken nelere dikkat edilmeli?</h2>

<p>İşaret dili içeren bir video hazırlanacaksa doğru dilin, yetkin bir işaret dili kullanıcısı veya profesyonel tercümanla sunulması gerekir. Rastgele el hareketleriyle oluşturulmuş görseller, yapay zekâyla üretilmiş işaretler ya da doğrulanmamış “işaret öğretme” kartları yanlış bilgi verebilir. Altyazı ve metin dökümü de değerli araçlardır; ancak bunlar işaret dilinde erişimin her koşulda yerine geçmez.</p>

<p>Bu konu, dili yalnız kelime listesi olarak görmemeyi de hatırlatıyor. Ugavole’deki <a href="/haber/kibris-agzinda-gunluk-hayati-kurtaran-15-ifade">Kıbrıs ağzında günlük ifadeler</a> yazısı, dilin aidiyet ve bağlam taşıdığını anlatıyor. İşaret dilleriyle Kıbrıs ağzı aynı olgu değildir; yine de her ikisi de dilin kimlik, topluluk ve katılım üzerindeki rolünü görünür kılıyor.</p>

<p>İşaret Dilleri Günü’nün ana mesajı basit: Erişim sonradan eklenen bir süs değil, kamusal hayatın başlangıç koşullarından biri. Bu yaklaşım, Sağır bireylerin eğitimde, çalışma hayatında, kültürde ve demokratik süreçlerde kendi dilleriyle tam katılımını mümkün kılmayı hedefliyor. Bu yükümlülük, yalnız kampanya günleriyle sınırlı değildir.</p>

<h2>Kaynak</h2>

<p>Bilgiler, Birleşmiş Milletler’in <a href="https://www.un.org/en/node/97859" target="_blank" rel="noopener noreferrer">International Day of Sign Languages</a> sayfası ile <a href="https://wfdeaf.org/international-week-of-deaf-people-2026/" target="_blank" rel="noopener noreferrer">İşitme Engelliler Dünya Federasyonu’nun 2026 Uluslararası Sağırlar Haftası</a> duyurusundan derlenmiştir. Kapak görseli Ugavole için hazırlanmış temsili bir editoryal illüstrasyondur; herhangi bir işaret dilini öğretme veya gerçek bir işareti temsil etme iddiası taşımaz.</p>
    `,
  }),
  editorial({
    slug: "lefkosa-anadolunun-izleri-sergisi-tel-kirma-tel-sarma-atolyesi",
    title: "Lefkoşa'da Anadolu'nun İzleri Bugün Açılıyor: Sergi ve El Sanatları Atölyesi",
    excerpt: "Lefkoşa'daki Anadolu'nun İzleri Sergisi 22 Eylül'de açılıyor. 23 Eylül'de tel kırma ve tel sarma atölyesi programda.",
    category: "Kültür",
    published_at: "2026-09-22T16:49:00+03:00",
    cover_image: "/editorial/2026-09-22/lefkosa-anadolunun-izleri.webp",
    original_source_url: "https://www.3eylul.com/haber/anadolunun-izleri-sergisi-lefkosada-sanatseverlerle-bulusacak-086d",
    content: `
<p><strong>Program notu:</strong> Anadolu'nun İzleri Sergisi bugün saat 18.00'de açılıyor. Kapak, Ugavole için hazırlanmış temsili bir editoryal illüstrasyondur; gerçek etkinlik fotoğrafı değildir.</p>

<p>Lefkoşa'da geleneksel el sanatlarına odaklanan <strong>Anadolu'nun İzleri Sergisi</strong>, 22 Eylül Salı günü saat 18.00'de açılacak. Programda ertesi gün tel kırma ve tel sarma atölyesi de yer alıyor.</p>

<p>3Eylül'ün Lefkoşa Yunus Emre Enstitüsü açıklamasına dayandırdığı habere göre etkinlik üç gün sürecek. Amaç, Anadolu'nun geleneksel el sanatlarından örnekleri Kuzey Kıbrıs'ta farklı kuşaklarla buluşturmak.</p>

<h2>Programda neler var?</h2>
<ul>
  <li><strong>Sergi açılışı:</strong> 22 Eylül Salı, 18.00</li>
  <li><strong>Etkinlik süresi:</strong> Üç gün</li>
  <li><strong>Atölye:</strong> 23 Eylül Çarşamba, 11.00–13.00</li>
  <li><strong>Atölye başlıkları:</strong> Tel kırma ve tel sarma</li>
</ul>

<p>Tel kırma ve tel sarma, ince metal telin kumaşla buluştuğu geleneksel işleme teknikleri arasında yer alıyor. Atölye, bu üretim biçimlerinin yapım aşamalarını yakından görmek isteyenler için programın uygulamalı bölümü olacak.</p>

<p>Etkinlik duyurusunda ziyaret saatleri, kayıt yöntemi, kontenjan ya da ücret bilgisi belirtilmiyor. Bu nedenle yola çıkmadan önce organizatörün güncel kanallarını kontrol etmek iyi olur.</p>

<p>Kıbrıs'taki geleneksel üretim hikâyelerine meraklıysan, <a href="/haber/kibris-el-isleri-lefkara-sepet-ve-oruculuk">ada el işlerine dair rehberimize</a> de göz atabilirsin.</p>

<h2>Kaynak</h2>
<p>Bilgiler, 3Eylül'ün 19 Eylül 2026 tarihli ve Lefkoşa Yunus Emre Enstitüsü açıklamasına dayandırdığı <a href="https://www.3eylul.com/haber/anadolunun-izleri-sergisi-lefkosada-sanatseverlerle-bulusacak-086d" target="_blank" rel="noopener noreferrer">haberinden</a> derlenmiştir.</p>
    `,
  }),
  editorial({
    slug: "tatlisu-plaj-guresleri-harnup-festivali-2026",
    title: "Tatlısu'da Plaj Güreşleri, İptal Edilen Festivalin Ardından Sembolik Olarak Yapıldı",
    excerpt: "Tatlısu'daki plaj güreşlerinde 130 sporcu mücadele etti. Harnup Festivali iptal edilirken geleneksel spor etkinliği sembolik olarak sürdü.",
    category: "Spor",
    published_at: "2026-09-22T16:48:00+03:00",
    cover_image: "/editorial/2026-09-22/tatlisu-plaj-guresleri.webp",
    original_source_url: "https://brtk.net/tatlisu-belediyesi-ile-gures-federasyonu-is-birliginde-plaj-guresleri-duzenlendi/",
    content: `
<p>Tatlısu Belediyesi ile Güreş Federasyonunun Zambak Tatil Köyü'nde düzenlediği plaj güreşlerinde <strong>130 kız ve erkek sporcu</strong> mücadele etti. Organizasyon, bu yıl Harnup Festivali'nin iptal edilmesinin ardından sembolik olarak yapıldı.</p>

<p>Belediye bilgisini aktaran yerel haberlerde, deniz faciası nedeniyle festivalin planlanan programının iptal edildiği belirtiliyor. Festival kapsamındaki geleneksel plaj güreşleri ise sembolik olarak gerçekleştirildi.</p>

<h2>Etkinlikten kısa notlar</h2>
<ul>
  <li>Etkinlik yeri olarak <strong>Zambak Tatil Köyü</strong> belirtildi.</li>
  <li>130 sporcu karşılaşmalara katıldı.</li>
  <li>Dereceye giren sporculara kupa ve madalya verildi.</li>
  <li>Kaynaklarda sıkletler, sonuç tabloları ve kazananların tam listesi paylaşılmadı.</li>
</ul>

<p>Bu nedenle burada bir sonuç sıralaması vermiyoruz. Haberin öne çıkan tarafı, yerel spor geleneğinin festival takvimindeki değişikliğe rağmen kısa bir buluşmayla sürdürülmesi.</p>

<p>KKTC'deki diğer spor gündemlerini <a href="/spor">Spor sayfamızdan</a> takip edebilirsin.</p>

<h2>Kaynaklar</h2>
<p>Bilgiler, belediye açıklamasını aktaran <a href="https://haberkibris.com/tatlisu-belediyesi-ile-gures-federasyonu-is-birliginde-plaj-guresleri-duzenlendi-1001-2026-09-21.html" target="_blank" rel="noopener noreferrer">Haber Kıbrıs</a> ve <a href="https://brtk.net/tatlisu-belediyesi-ile-gures-federasyonu-is-birliginde-plaj-guresleri-duzenlendi/" target="_blank" rel="noopener noreferrer">BRTK</a> haberlerinden derlenmiştir. Kapak görseli Ugavole için hazırlanmış temsili bir editoryal illüstrasyondur.</p>
    `,
  }),
  editorial({
    slug: "muze-gazhane-sesli-karsilasmalar-atolyesi-22-eylul-2026",
    title: "Müze Gazhane'de Ücretsiz Sesli Karşılaşmalar Atölyesi Bu Akşam",
    excerpt: "Sesli Karşılaşmalar atölyesi 22 Eylül saat 19.00'da Müze Gazhane'de ücretsiz gerçekleşecek.",
    category: "Kültür",
    published_at: "2026-09-22T16:47:00+03:00",
    cover_image: "/editorial/2026-09-22/muze-gazhane-sesli-karsilasmalar.webp",
    original_source_url: "https://kultur.istanbul/etkinlik/sesli-karsilasmalar/",
    content: `
<p>Kültür.İstanbul'un etkinlik sayfasına göre <strong>Sesli Karşılaşmalar</strong>, 22 Eylül Salı günü saat 19.00'da Müze Gazhane'de yapılacak. Klinik Psikolog Nazlı Özkan eşliğindeki etkinlik, atölye ve eğitim kategorisinde yer alıyor ve ücretsiz olarak duyuruluyor.</p>

<p>Resmî sayfada atölyenin içerik akışı, süresi, kontenjanı ya da kayıt yöntemi yer almıyor. Katılım koşullarını organizatörün güncel duyurusundan kontrol etmek gerekiyor.</p>

<h2>Etkinlik bilgileri</h2>
<ul>
  <li><strong>Tarih:</strong> 22 Eylül 2026, Salı</li>
  <li><strong>Saat:</strong> 19.00</li>
  <li><strong>Yer:</strong> Müze Gazhane, İstanbul</li>
  <li><strong>Tür:</strong> Atölye ve eğitim</li>
  <li><strong>Ücret:</strong> Ücretsiz</li>
</ul>

<p>Müze Gazhane'nin kültür programına aynı gün kısa bir not eklemek isteyenler için bu, akşam ajandasında yer alabilecek bir seçenek. Etkinlik başladıktan sonra güncel bilgi için organizatörün duyurusuna bakmak en sağlıklısı.</p>

<p>Kültür rotaları ve etkinlik seçkileri için <a href="/kategori/kultur">Kültür sayfamıza</a> da uğrayabilirsin.</p>

<h2>Kaynak</h2>
<p>Bilgiler, 15 Eylül 2026'da yayımlanan <a href="https://kultur.istanbul/etkinlik/sesli-karsilasmalar/" target="_blank" rel="noopener noreferrer">Kültür.İstanbul resmî etkinlik sayfasından</a> alınmıştır. Kapak görseli Ugavole için hazırlanmış temsili bir editoryal illüstrasyondur; etkinlik fotoğrafı veya sağlık hizmeti görseli değildir.</p>
    `,
  }),
  editorial({
    slug: "koltuk-senin-radar-turkiye-dijital-sira-rehberi",
    title: "Koltuk Senin: Harbiye'de Dijital Sıraya Nasıl Katılınır?",
    excerpt: "Koltuk Senin uygulamasında dijital sıra nasıl alınır? Yaş sınırı, konum doğrulaması, SMS süreci ve katılım koşulları.",
    category: "Kültür",
    published_at: "2026-09-22T16:46:00+03:00",
    cover_image: "/editorial/2026-09-22/koltuk-senin.webp",
    original_source_url: "https://kultur.istanbul/etkinlik/koltuk-senin/",
    content: `
<p>İstanbul'da düzenlenen bazı açık hava konserlerinde boş kalan koltuklar, <strong>Koltuk Senin</strong> uygulamasıyla gençlere dijital sıra üzerinden sunuluyor. Süreç, Radar Türkiye uygulaması üzerinden işliyor ve boş koltuk oluşması durumunda katılımcıya SMS ile haber veriliyor.</p>

<p>Kültür.İstanbul'un açıklamasına göre programdan <strong>18–24 yaş</strong> arasındaki kullanıcılar yararlanabiliyor. Uygulama, Harbiye Cemil Topuzlu Açık Hava Tiyatrosu'ndaki uygun konserlerde kullanılmak üzere tasarlanmış.</p>

<h2>Nasıl işliyor?</h2>
<ol>
  <li>Konser günü etkinlik alanının yaklaşık <strong>1 kilometre</strong> yakınında ol.</li>
  <li>Saat <strong>20.00'de</strong> Radar Türkiye uygulamasındaki Koltuk Senin bölümünden sıra al.</li>
  <li>Konum doğrulamasından sonra dijital sıraya eklen.</li>
  <li>Boş koltuk oluşur ve sıran gelirse SMS ile bilgilendiril.</li>
  <li>Uygulamadaki Biletlerim bölümündeki QR kodla giriş yap.</li>
</ol>

<p>Fiziksel sıra oluşturulmuyor. Her kullanıcı ayda en fazla dört etkinlik için başvurabiliyor. En önemli nokta şu: Kontenjan sınırlı ve boş koltuk durumu değişken olduğu için katılım garantisi bulunmuyor.</p>

<p>Güncel konser takvimi sık değişebileceğinden, belirli bir etkinlik adı veya tarihi için uygulama içindeki güncel bilgiyi yeniden kontrol etmek gerekir. Bu yazı, programın koşullarını açıklayan kalıcı bir rehberdir.</p>

<p>Kültür gündemindeki başka içerikler için <a href="/kategori/kultur">Kültür sayfamıza</a> göz atabilirsin.</p>

<h2>Kaynak</h2>
<p>Koşullar, 22 Eylül 2026'da kontrol edilen <a href="https://kultur.istanbul/etkinlik/koltuk-senin/" target="_blank" rel="noopener noreferrer">Kültür.İstanbul resmî program sayfasından</a> derlenmiştir. Kapak görseli Ugavole için hazırlanmış temsili bir editoryal illüstrasyondur; gerçek bir bilet, uygulama ekranı veya etkinlik fotoğrafı değildir.</p>
    `,
  }),
  editorial({
    slug: "perseverance-marsta-uc-ayri-su-etkilesimi",
    title: "Perseverance, Mars'ta En Az Üç Ayrı Su Etkileşiminin İzini Buldu",
    excerpt: "NASA'nın Perseverance aracı, Jezero Krateri kayaçlarında Mars'ın erken dönemine ait en az üç ayrı su etkileşiminin izini buldu.",
    category: "Bilim & Uzay",
    published_at: "2026-09-22T16:45:00+03:00",
    cover_image: "/editorial/2026-09-22/perseverance-mars-su.webp",
    original_source_url: "https://www.nasa.gov/solar-system/planets/mars/nasa-discovery-reveals-complex-water-systems-on-early-mars/",
    content: `
<p>NASA'nın 21 Eylül tarihli açıklamasına göre Perseverance gezgini, Jezero Krateri'nin iç kenarındaki kayaçlarda Mars'ın erken dönemine ait <strong>en az üç ayrı su etkileşiminin</strong> kimyasal izini belirledi.</p>

<p>Bulgular, kraterin eski göl kıyısını takip eden ve Margin Unit olarak adlandırılan jeolojik alandan geliyor. Araştırmacılar burada tortul kayaçlarla karşılaşmayı beklerken, büyük ölçüde magmatik kayaçlar buldu. Bu kayaçların mineral kristalleri, oluşum ve sonrasındaki değişimlere dair ayrıntılı izler tutabiliyor.</p>

<h2>Kayaçlar ne anlatıyor?</h2>
<p>NASA'nın aktardığı çalışmada, kayaçların suyla en az üç kez etkileşime girdiği görülüyor. Bu etkileşimler kayaların kimyasını ve görünümünü zaman içinde değiştirmiş.</p>

<p>Perseverance'ın direğindeki <strong>SuperCam</strong> cihazı, ışığın kayaçlardan yansımasını inceleyerek mineral yapıyı araştırıyor. Bilim ekibi bu yolla bölgede 185'ten fazla ana kaya hedefini analiz etti.</p>

<p>Karbonat ve silis gibi mineraller, geçmişte yaşanabilir koşulların araştırılması açısından önemli. Yine de bu bulgu, Mars'ta yaşam bulunduğu anlamına gelmiyor; bilim insanlarına suyun kayaçlarla hangi sırayla ve nasıl etkileştiğine dair daha ayrıntılı bir kayıt sunuyor.</p>

<p>Uzay bilimlerindeki diğer haberler için <a href="/haber/nasa-roman-uzay-teleskobu-firlatmaya-hazir">NASA'nın Roman Uzay Teleskobu içeriğimize</a> de bakabilirsin.</p>

<h2>Kaynak</h2>
<p>Bilgiler, NASA/JPL'nin 21 Eylül 2026 tarihli <a href="https://www.nasa.gov/solar-system/planets/mars/nasa-discovery-reveals-complex-water-systems-on-early-mars/" target="_blank" rel="noopener noreferrer">Complex Water Systems on Early Mars</a> açıklamasından derlenmiştir. Kapak görseli Ugavole için hazırlanmış temsili bir bilim illüstrasyonudur; NASA görüntüsü değildir.</p>
    `,
  }),
  editorial({
    slug: "nasa-aqua-uydusu-a81-d33b-buzdaglari",
    title: "NASA'nın Aqua Uydusu İki Büyük Buzdağını Aynı Karede Görüntüledi",
    excerpt: "NASA'nın Aqua uydusu, Scotia Denizi'nde sürüklenen A81 ve D33B adlı iki büyük buzdağını gerçek renkli görüntüyle kaydetti.",
    category: "Dünya",
    published_at: "2026-09-22T16:44:00+03:00",
    cover_image: "/editorial/2026-09-22/a81-d33b-buzdaglari.webp",
    original_source_url: "https://modis.gsfc.nasa.gov/gallery/individual.php?db_date=2026-09-21",
    content: `
<p>NASA'nın Aqua uydusundaki MODIS cihazı, Scotia Denizi'nde sürüklenen <strong>A81</strong> ve <strong>D33B</strong> adlı iki büyük buzdağını 12 Eylül'de gerçek renkli görüntüyle kaydetti. NASA, görüntüyü 21 Eylül'de yayımladı.</p>

<p>Öndeki A81, ABD Ulusal Buz Merkezi verisinde <strong>391,2 kare deniz mili</strong> alanla en büyük buzdağı olarak yer alıyor. Onu izleyen D33B'nin tahmini alanı ise <strong>93,49 kare deniz mili</strong>.</p>

<h2>İki buzdağının kısa geçmişi</h2>
<ul>
  <li>A81, Ocak 2023'te Brunt Buz Sahanlığı'ndan koptu.</li>
  <li>D33B, Ağustos 2023'te Borchgrevink Buz Sahanlığı'ndan kopan daha büyük D33 buzdağının bir parçası.</li>
  <li>NASA, A81'in ölçülerinin 18 Eylül itibarıyla üç yılı aşkın sürüklenmeye rağmen büyük ölçüde korunduğunu bildiriyor.</li>
</ul>

<p>Uydu görüntüleri, uzak denizlerdeki buz kütlelerinin konumunu ve ölçeğini anlamak için etkili bir araç. Ancak tek bir görüntü, iklim değişikliği ya da kıyılara yönelik riskler hakkında tek başına kesin bir sonuç vermez. Bu kare, iki buzdağının belirli bir tarihteki görünümünü gösteriyor.</p>

<p>Bilim ve çevre gündemini <a href="/haberler">Haberler sayfamızdan</a> takip edebilirsin.</p>

<h2>Kaynak</h2>
<p>Bilgiler, <a href="https://modis.gsfc.nasa.gov/gallery/individual.php?db_date=2026-09-21" target="_blank" rel="noopener noreferrer">NASA MODIS — Icebergs A81 and D33B</a> kaydından derlenmiştir (yayın: 21 Eylül 2026; görüntü tarihi: 12 Eylül 2026). Kapak görseli Ugavole için hazırlanmış temsili bir bilim illüstrasyonudur; NASA/MODIS uydu görüntüsünün kopyası değildir.</p>
    `,
  }),
  editorial({
    slug: "filo-jet-faciasi-girne-aciklarinda-ne-oldu",
    title: "Filo Jet Faciası: Girne Açıklarında Ne Oldu?",
    excerpt: "Girne–Taşucu seferindeki Filo Jet, 267 kişiyle yola çıktıktan kısa süre sonra alabora oldu. 2 Eylül 19.10 itibarıyla 239 kişiye sağ ulaşıldı, 9 kişi hayatını kaybetti, 19 kişi aranıyor; kesin neden hâlâ araştırılıyor.",
    category: "Gündem",
    published_at: "2026-09-02T19:38:00+03:00",
    cover_image: "/editorial/girne-filo-jet-faciasi/arama-kurtarma-temsili.webp",
    original_source_url: "https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14612",
    content: `
<p><strong>Editör notu:</strong> Bu dosyadaki bilanço ve arama bilgileri 2 Eylül 2026 saat 19.10, sağlık bilgileri 19.27 itibarıyladır. Soruşturma ve derin deniz incelemesi sürdüğü için yeni teyitlerle değişebilir. Kapak, Ugavole için hazırlanmış temsili bir editoryal illüstrasyondur; olay anını gösteren haber fotoğrafı değildir.</p>

<h2>Giriş: Girne'den başlayan yolculuk</h2>
<p>30 Ağustos 2026 Pazar günü Girne Limanı'ndan Mersin'in Taşucu Limanı'na doğru yola çıkan Filo Jet'te 259 yolcu ve sekiz mürettebat, toplam 267 kişi vardı. Yüksek hızlı katamaran tipi yolcu gemisi, kıyıdan uzaklaştıktan kısa süre sonra su almaya başladı; geri dönme girişiminin ardından alabora oldu ve battı.</p>

<p>Olayın ilk dakikalarına ilişkin kamuya açık kayıtlarda bazı saat ve mesafe farklılıkları bulunuyor. En somut resmî kayıtlardan biri, Larnaka Arama Kurtarma Koordinasyon Merkezi'nin tehlike sinyalini saat 12.13'te, Girne'nin yaklaşık beş deniz mili kuzeyindeki gemiden aldığını belirten açıklaması. Türkiye İçişleri Bakanlığı ise su almanın Girne Limanı'nın yaklaşık dört mil açığında başladığını bildirdi. Bu nedenle olay alanını tek ve kesin bir koordinat yerine <strong>Girne'nin yaklaşık 4–5 deniz mili kuzeyi</strong> olarak tarif etmek daha doğru.</p>

<figure>
  <img src="/editorial/girne-filo-jet-faciasi/bilanco.svg" alt="Filo Jet'teki 267 kişiden 239 kişiye sağ ulaşıldığını, 9 kişinin hayatını kaybettiğini ve 19 kişinin arandığını gösteren infografik" width="1200" height="675" loading="lazy">
  <figcaption>2 Eylül 2026 saat 19.10 itibarıyla resmî bilanço. Kaynak: KKTC Başbakanlığı ve TAK/Radyo Güven. Grafik: Ugavole.</figcaption>
</figure>

<h3>Rakamlar neden değişti?</h3>
<p>İlk saatlerde kurtarılan ve kayıp kişilere ilişkin farklı sayılar açıklandı. Başlangıçta 241 kişinin kurtarıldığı, 18 kişinin kayıp olduğu bildirilmişti. Yolcu manifestosu, kıyıya çıkarılanların kimlikleri, hastane kayıtları ve aile bildirimleri karşılaştırıldığında, kurtarılanlar arasında sayılan iki kişinin aslında kayıp listesinde olduğu anlaşıldı. Tablo önce 239 sağ ulaşılan, sekiz hayatını kaybeden ve 20 kayıp olarak düzeltildi. 2 Eylül akşamı batıktaki çalışmada bir kişinin naaşına ulaşılmasıyla bilanço 239 sağ ulaşılan, dokuz hayatını kaybeden ve 19 kayıp olarak güncellendi; bulunan kişinin kimlik tespiti sürüyor.</p>

<p>Kurtarılanlar arasında hastanelere sevk edilen 19 yaralı da bulunuyor. 1 Eylül saat 16.17'de bunlardan 13'ünün taburcu edildiği açıklandı. Sağlık Bakanlığı, 2 Eylül saat 19.27'de tüm hastanelerde yatarak tedavi gören kazazede sayısının üçe düştüğünü bildirdi. Kurtarılan sekiz aylık hamile bir yolcu ise aynı gün ailesinin talebiyle ambulans uçakla Kocaeli'ye nakledildi.</p>

<h2>Gelişme: Arama hem yüzeyde hem 500 metrenin altında</h2>
<p>Kaza ihbarının ardından KKTC Sahil Güvenlik unsurları, sağlık ekipleri, Türkiye'den gelen hava ve deniz araçları ile bölgede bulunan sivil tekneler arama-kurtarma çalışmalarına katıldı. İlk saatlerde deniz yüzeyinden çok sayıda yolcu çıkarılırken, takip eden günlerde operasyon derin sudaki gemiye ve kayıplara ulaşma hedefiyle genişledi. 2 Eylül saat 19.10 itibarıyla 19 kişi için arama sürüyor.</p>

<figure>
  <img src="/editorial/girne-filo-jet-faciasi/rota-ve-derinlik.svg" alt="Girne-Taşucu rotasını, Girne'nin 4 ila 5 deniz mili kuzeyindeki olay alanını ve 550 metre derinlikteki arama çalışmalarını gösteren şematik infografik" width="1200" height="780" loading="lazy">
  <figcaption>Rota ve derin su araması şematik olarak gösterilmiştir; harita ölçekli değildir. 2 Eylül'de gemiye ulaşıldığı, görüntüleme ve aramanın sürdüğü açıklandı. Grafik: Ugavole.</figcaption>
</figure>

<h3>550 metredeki gemiye ulaşıldı; inceleme sürüyor</h3>
<p>Türk Deniz Kuvvetleri'ne ait TCG Işın, sonar ve uzaktan kumandalı sualtı aracıyla bölgede çalışmaya başladı. 1 Eylül akşamı yaklaşık 550 metre derinlikte gemi olduğu değerlendirilen bir cisim tespit edildi; o aşamada cismin Filo Jet olduğu henüz teyit edilmemişti. Cumhurbaşkanı Tufan Erhürman, 2 Eylül saat 12.14'te gemiye ulaşıldığını ve görüntüleme ile arama çalışmalarının 24 saat esasıyla sürdüğünü açıkladı.</p>

<p>Bu derinlik, klasik insanlı dalışın çok ötesinde. Görüntüleme ve olası fiziksel inceleme; sonar, ROV ve özel kurtarma gemilerinin hassas biçimde aynı noktada çalışmasını gerektiriyor. TCG Işın'ın ardından TCG Alemdar da 2 Eylül'de operasyona katıldı. Yüzey, kıyı hattı ve deniz tabanı aramaları bu yüzden eş zamanlı yürütülüyor.</p>

<figure>
  <img src="/editorial/girne-filo-jet-faciasi/zaman-cizelgesi.svg" alt="Filo Jet faciasının 30 Ağustos'tan 2 Eylül'e kadar doğrulanmış gelişmelerini gösteren zaman çizelgesi" width="1200" height="760" loading="lazy">
  <figcaption>İlk dört günün doğrulanmış gelişmeleri. Tutukluluk kararı mahkûmiyet anlamına gelmez; teknik neden henüz açıklanmadı. Grafik: Ugavole.</figcaption>
</figure>

<h3>Kesin neden belli mi?</h3>
<p>Hayır. Mahkemedeki ilk duruşmada polis, gemi kıyıdan yaklaşık dört mil uzaklaştıktan sonra sol ön kızak uç kısmının kırıldığını ve su almanın ardından alabora olduğunu aktardı. Bu anlatım soruşturmanın ön bulgusu; batık üzerinde tamamlanmış bir adli mühendislik incelemesine dayanan nihai kaza raporu değil. Savunma da bu tespitin teknik dayanağına itiraz etti.</p>

<p>Hava koşulları konusunda dahi ilk açıklamalar aynı yönde değil. Başbakan Ünal Üstel ilk değerlendirmesinde dalgalardan söz ederken, Cumhurbaşkanı Erhürman havanın genel olarak kötü olmadığını belirtti ve spekülasyon yapılmamasını istedi. Mahkemede ise Meteoroloji Dairesi'nin sefer öncesinde uygunluk raporu verdiği aktarıldı. Dolayısıyla “gemiyi fırtına batırdı”, “tek neden yapısal kırılmaydı” ya da başka bir kesin neden yazmak için henüz yeterli kanıt yok.</p>

<p>Teknik incelemenin; gövdenin su geçirmez bütünlüğünü, stabilite ve balast durumunu, bakım ve klas kayıtlarını, yük dağılımını, makine ve alarm verilerini, AIS/GPS seyrini, VHF konuşmalarını, gemi içi görüntüleri, deniz koşullarını ve insan faktörünü birlikte değerlendirmesi gerekiyor. Fiziksel batık bulguları bu zincirin en kritik parçası olabilir.</p>

<h3>Adli süreç hangi aşamada?</h3>
<p>31 Ağustos'ta Girne Kaza Mahkemesi'ne 14 kişi çıkarıldı. Kaptan, yedi mürettebat ve bir şirket yetkilisi olmak üzere dokuz zanlı hakkında “tedbirsizlik ve dikkatsizlik sonucu ölüme sebebiyet verme” soruşturması kapsamında üçer günlük tutukluluk kararı verildi. Aralarında şirket ve liman görevlilerinin bulunduğu beş kişi hakkında da tahkikat yürütülmesine karar verildi.</p>

<p>Bu kararlar bir mahkûmiyet hükmü değil. Sefer sırasında geminin altından su geldiğinin mürettebata bildirildiğine, tahliye ve can yeleği dağıtımında sorun yaşandığına ilişkin tanık anlatımları soruşturma dosyasına girerken; savunma tarafı yeterli can salı ve ekipman bulunduğunu, mürettebatın yolculara yardım ettiğini ve sefer izinlerinin mevcut olduğunu ileri sürüyor. Hangi beyanın teknik kayıtlarla doğrulanacağı yargı ve uzman incelemesi sonunda ortaya çıkacak.</p>

<p>Yetkililer geminin seferine izin veren ilgili liman görevlilerinin görevden uzaklaştırıldığını açıkladı. Türkiye Ulaştırma ve Altyapı Bakanlığı Deniz Kazaları İnceleme Dairesi heyeti de 2 Eylül'de adaya gelerek teknik araştırma ve ön rapor çalışmasına başladı; geminin onarım ve tersane geçmişinin Türkiye'de ayrıca incelenmesi planlanıyor.</p>

<p>Başbakan Ünal Üstel, aynı gün saat 18.54'te soruşturmanın selameti gerekçesiyle Bayındırlık ve Ulaştırma Bakanı Erhan Arıklı'yı görevden aldığını duyurdu. Bu idari karar tek başına kişisel ceza sorumluluğuna ilişkin bir hüküm değil. Kamuoyunun beklediği, bütün bu çalışmaların sorumluluğu belirlemekle kalmayıp aynı hattaki deniz ulaşımının güvenlik açıklarını da somut biçimde kapatması.</p>

<h3>Adanın ortak yası</h3>
<p>Facianın ardından 31 Ağustos'tan 2 Eylül günü gün batımına kadar üç günlük ulusal yas ilan edildi. Girne Limanı'nda yakınlarından haber bekleyen ailelerin bekleyişi sürerken, olayın bilançosu bir sayı tablosundan çok daha fazlasını anlatıyor: Her rakam, bir aileye ve yarım kalan bir yolculuğa karşılık geliyor.</p>

<h2>Sonuç: Arama bitmeden, rapor çıkmadan hüküm kurulamaz</h2>
<p>Girne açıklarında bugün iki sorumluluk aynı anda taşınıyor. İlki, kayıp 19 kişiye ulaşmak ve ailelere doğrulanmış bilgi vermek. İkincisi, 267 kişilik bir yolculuğun neden kısa süre içinde ölümcül bir deniz kazasına dönüştüğünü bütün teknik ve idari boyutlarıyla ortaya çıkarmak.</p>

<p>Şu an kesin olan tablo ağır: 239 kişiye sağ ulaşıldı, dokuz kişi hayatını kaybetti ve 19 kişi aranıyor. Gemiye ulaşılmış olsa da kazanın kök nedeni ve olası ihmal zincirinin hangi halkalardan oluştuğu henüz kesin değil. Hızlı yargılar yerine açık kayıtlar, bağımsız teknik değerlendirme ve şeffaf bir nihai rapor gerekiyor. Bu yalnızca hayatını kaybedenler ve yakınları için değil, Girne–Taşucu hattını gelecekte kullanacak her yolcu için kamusal bir güvenlik meselesi.</p>

<h2>Kaynaklar ve yayın notu</h2>
<p>Bu metin özgün olarak hazırlandı; resmî ve kurumsal açıklamalar ile teknik değerlendirmeler birlikte kullanıldı. Bilanço, sağlık ve soruşturma bilgileri yayından hemen önce yeniden kontrol edilmiştir.</p>
<ul>
  <li><a href="https://basbakanlik.gov.ct.tr/BASIN-VE-HALKLA-%C4%B0L%C4%B0%C5%9EK%C4%B0LER/BASIN-A%C3%87IKLAMALARI/uunaluustelbbac%C4%B1klama" target="_blank" rel="noopener noreferrer">KKTC Başbakanlığı: Manifesto eşleştirmesi ve sayı düzeltmesi</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14595" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Arama çalışmalarının dördüncü günü</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14599" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Gemiye ulaşılması ve TCG Alemdar'ın katılımı</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14603" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: 2 Eylül öğleden sonra arama ve ailelerin bekleyişi</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14612" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Batıkta bir kişinin naaşına ulaşılması ve güncel bilanço</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14610" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Deniz Kazaları İnceleme Dairesi heyetinin çalışması</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14611" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Bayındırlık ve Ulaştırma Bakanı'nın görevden alınması</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14608" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Hamile kazazedenin Türkiye'ye nakli</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14613" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: Hastanelerde yatarak tedavi gören üç kazazede</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14590" target="_blank" rel="noopener noreferrer">TAK/Radyo Güven: 550 metredeki temas ve doğrulama uyarısı</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14562" target="_blank" rel="noopener noreferrer">Mahkeme ve polis tarafından aktarılan ön bulgular</a></li>
  <li><a href="https://radyoguven.gov.ct.tr/Sayfa/HaberDetay/14586" target="_blank" rel="noopener noreferrer">Yaralıların sağlık durumuna ilişkin 1 Eylül toplu güncellemesi</a></li>
  <li><a href="https://www.gov.cy/amyna/anakoinosi-tou-kentrou-syntonismou-erevnas-kai-diasosis-larnakas-anaforika-me-to-epivatigo-ploio-filio-jet/" target="_blank" rel="noopener noreferrer">Larnaka Arama Kurtarma Koordinasyon Merkezi: Tehlike sinyali kaydı</a></li>
  <li><a href="https://www.trthaber.com/haber/gundem/turkiyeden-kktcye-arama-kurtarma-destegi-955372.html" target="_blank" rel="noopener noreferrer">TRT Haber: Türkiye İçişleri Bakanlığı'nın olay yeri ve arama desteği açıklaması</a></li>
  <li><a href="https://www.mfa.gov.tr/no_-169_-kktc-nin-girne-limani-aciklarinda-meydana-gelen-gemi-kazasi-hk.tr.mfa" target="_blank" rel="noopener noreferrer">T.C. Dışişleri Bakanlığı: Arama-kurtarma desteği</a></li>
  <li><a href="https://tmmob.org.tr/icerik/gmo-girne-aciklarinda-meydana-gelen-filo-jet-deniz-kazasi-hakkinda" target="_blank" rel="noopener noreferrer">TMMOB Gemi Mühendisleri Odası: Teknik inceleme başlıkları</a></li>
</ul>
    `,
  }),
  editorial({
    slug: "nasa-roman-uzay-teleskobu-firlatmaya-hazir",
    title: "NASA'nın Roman Uzay Teleskobu Fırlatma İçin Son Onayı Aldı",
    excerpt: "Karanlık enerji, karanlık madde ve ötegezegenleri araştıracak Nancy Grace Roman Uzay Teleskobu için geri sayım başladı; hedef tarih 30 Ağustos.",
    category: "Bilim & Uzay",
    published_at: "2026-08-28T22:05:00+03:00",
    cover_image: "https://assets.science.nasa.gov/dynamicimage/assets/science/astro/universe/2023/09/Roman-1.png",
    original_source_url: "https://science.nasa.gov/blogs/roman/2026/08/28/nasas-roman-space-telescope-go-for-launch/",
    content: `
<p>NASA, Nancy Grace Roman Uzay Teleskobu'nun fırlatma hazırlık incelemesini tamamladığını ve görevin geri sayıma geçmeye hazır olduğunu 28 Ağustos'ta açıkladı. Son değerlendirmede teleskop, SpaceX Falcon Heavy roketi, hava koşulları ve görev ekiplerinin durumu birlikte incelendi.</p>

<h2>Hedef 30 Ağustos</h2>
<p>Fırlatma, Florida'daki Kennedy Uzay Merkezi'nin 39A rampasından 30 Ağustos Pazar günü ABD doğu saatiyle 07.26'da planlanıyor. Bu saat Kıbrıs'ta 14.26'ya denk geliyor. ABD Uzay Kuvvetleri meteorologları, şu an için uygun hava ihtimalini yüzde 60 olarak hesaplıyor; program hava ve teknik koşullara bağlı olarak değişebilir.</p>

<h2>Roman neyi araştıracak?</h2>
<p>Roman'ın geniş ve derin gökyüzü taramaları; karanlık enerji ile karanlık maddenin doğasını araştırmaya, milyarlarca galaksiyi haritalamaya ve Güneş Sistemi dışındaki gezegenleri bulup incelemeye yardımcı olacak. Teleskobun Geniş Alan Aracı, Hubble'ın kızılötesi kamerasından en az 100 kat daha geniş bir görüş alanına sahip olacak.</p>

<p>Görev aynı zamanda yıldız ışığını bastırarak ötegezegenleri doğrudan görüntülemeyi hedefleyen koronagraf teknolojisini de sınayacak. İşlenen Roman verilerinin bilim insanları ve kamuoyu için açık biçimde paylaşılması planlanıyor.</p>

<p>Fırlatma hazırlığının ardından gelen aşama için <a href="/haber/roman-ilk-koronagraf-isigi-ve-hassas-yonelim">Roman’ın koronagrafla elde ettiği ilk ışık hakkındaki haberimizi</a> okuyabilirsiniz.</p>
<h2>Kaynaklar</h2>
<p><a href="https://science.nasa.gov/blogs/roman/2026/08/28/nasas-roman-space-telescope-go-for-launch/">NASA, Roman görevinde fırlatma öncesi son kontrol, 28 Ağustos 2026</a>. Kapak görseli NASA'ya aittir.</p>
    `,
  }),
  editorial({
    slug: "google-site-itibari-politikasi-avrupa-degisiklik",
    title: "Google, Avrupa'da 'Site İtibarı' Yaptırımını Değiştiriyor",
    excerpt: "30 Ağustos'tan itibaren AEA'daki arama sonuçlarında manuel cezaların etkisi değişecek; üçüncü taraf bölümler ana siteden bağımsız değerlendirilebilecek.",
    category: "Teknoloji",
    published_at: "2026-08-28T22:04:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    original_source_url: "https://developers.google.com/search/blog/2026/08/update-site-reputation-policy",
    content: `
<p>Google, güvenilir bir alan adının sıralama gücünden yararlanmak amacıyla o sitede yayımlanan üçüncü taraf içeriklere karşı uyguladığı “site itibarı kötüye kullanımı” politikasını Avrupa Ekonomik Alanı'nda farklı biçimde uygulayacağını duyurdu. Değişiklik 30 Ağustos'ta başlayacak.</p>

<h2>AEA içinde ve dışında farklı sonuç</h2>
<p>Avrupa Ekonomik Alanı dışındaki kullanıcılarda, bu politika kapsamında verilen manuel işlem ilgili site bölümünün arama sonuçlarını doğrudan etkilemeye devam edecek. AEA içindeki aramalarda ise manuel işlemin bu doğrudan etkisi uygulanmayacak.</p>

<p>Bu, politikanın Avrupa'da kaldırıldığı anlamına gelmiyor. Google, sorunlu görülen bölümün zaman içinde ana sitenin sıralama sinyallerinden ayrılarak kendi itibarıyla değerlendirilmesini sağlayabileceğini söylüyor. Böylece güçlü bir yayıncı alan adı altında yer alan bağımsız kupon, inceleme veya ortaklık içeriği otomatik olarak ana sitenin otoritesinden yararlanamayabilir.</p>

<h2>Yayıncılar için ne değişiyor?</h2>
<p>Site sahipleri manuel işlemler hakkında Search Console üzerinden bildirim almaya devam edecek. Hatalı karar verildiğini düşünenler yeniden değerlendirme isteyebilecek; uygun siteler için arabuluculuk yolu da açık olacak.</p>

<p>Google, değişikliğin Avrupa Komisyonu ile yapılan görüşmelerin ardından hazırlandığını belirtiyor. Yayıncılar açısından en güvenli yaklaşım ise üçüncü taraf içeriğin kim tarafından üretildiğini, neden aynı alan adında bulunduğunu ve kullanıcıya gerçek bir editoryal değer sunup sunmadığını açık tutmak.</p>

<p>İçeriğin üreticisini, kaynağını ve amacını ayırt etmek için <a href="/haber/dijital-cagda-bilgiye-erisim-ve-bilgi-butunlugu">dijital bilgiye erişim ve bilgi bütünlüğü dosyamıza</a> da bakabilirsiniz.</p>
<h2>Kaynaklar</h2>
<p><a href="https://developers.google.com/search/blog/2026/08/update-site-reputation-policy">Google Search Central, Avrupa Ekonomik Alanı’nda site itibarı politikası, 28 Ağustos 2026</a>. Kapak görseli temsilidir.</p>
    `,
  }),
  editorial({
    slug: "fed-warsh-enflasyon-faiz-mesaji-jackson-hole",
    title: "Fed Başkanı Warsh Enflasyonda Temkinli: 'Bir Karara Değil, Disipline Bağlıyım'",
    excerpt: "Jackson Hole'daki ilk başkanlık konuşmasında yüzde 2 hedefini yineleyen Warsh, enflasyon yeterince hızlı gerilemezse Fed'in harekete geçmesi gerektiğini söyledi.",
    category: "Ekonomi",
    published_at: "2026-08-28T22:03:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
    original_source_url: "https://www.federalreserve.gov/newsevents/speech/warsh20260828a.htm",
    content: `
<p>ABD Merkez Bankası Başkanı Kevin Warsh, göreve gelişinin 100. gününde yaptığı Jackson Hole konuşmasında enflasyon konusunda gevşemeye hazır olmadığı mesajını verdi. Warsh, Fed'in yüzde 2'lik kişisel tüketim harcamaları enflasyonu hedefinin “sabit ve kesin” olduğunu vurguladı.</p>

<h2>Faiz kararı için kapı açık</h2>
<p>Warsh belirli bir faiz kararına söz vermedi. Ancak temel enflasyonun hedefe açık biçimde ve yeterli hızda ilerlediğinden emin olunamaması hâlinde Fed'in “yapacak işi” bulunduğunu söyledi. Kısa vadeli faizleri çift hedefe ulaşmak için temel araç olarak tanımlaması, piyasalarda gelecek toplantılarda faiz artışı ihtimalinin yeniden değerlendirilmesine yol açtı.</p>

<p>Başkan aynı zamanda sürekli ileri yönlendirmenin normal dönemlerde sınırlı kullanılması gerektiğini savundu. Ona göre merkez bankasının gelecekteki kararlara fazla erken bağlanması hem piyasalara yanlış güven verebilir hem de yeni veriler geldiğinde Fed'in hareket alanını daraltabilir.</p>

<h2>Ekonomi güçlü, fiyat baskısı sürüyor</h2>
<p>Warsh, ABD ekonomisinin şoklara karşı dirençli kaldığını ve şirket yatırımlarının hızlandığını söyledi. Yapay zekâ altyapısının bu yılki sermaye harcaması büyümesinin yarıdan fazlasını oluşturabileceğini belirtti. Buna karşın güçlü büyümenin enflasyon riskini kendiliğinden ortadan kaldırmadığına dikkat çekti.</p>

<p>Konuşmanın ana mesajı kesin bir faiz tahmini değil, veriye göre hareket etme sözüydü: Warsh'ın ifadesiyle Fed “bir karara değil, bir disipline” bağlı kalacak.</p>

<p>Doların TL karşılığı için <a href="/guncel/doviz">KKTC Merkez Bankası döviz alış ve satış kurlarına</a> bakabilirsiniz.</p>
<h2>Kaynaklar</h2>
<p><a href="https://www.federalreserve.gov/newsevents/speech/warsh20260828a.htm">ABD Merkez Bankası, Kevin Warsh’ın Jackson Hole konuşması, 28 Ağustos 2026</a>. Kapak görseli temsilidir.</p>
    `,
  }),
  editorial({
    slug: "nepal-cin-sinir-seli-arama-kurtarma-suruyor",
    title: "Nepal-Çin Sınırındaki Selde Bilanço Ağırlaşıyor, Binlerce Kişi Aranıyor",
    excerpt: "Buzul çökmesinin tetiklediği düşünülen sel ve enkaz akışının ardından kurtarma ekipleri çamur içinde çalışıyor; yeni taşkın riski de izleniyor.",
    category: "Dünya",
    published_at: "2026-08-28T22:02:00+03:00",
    cover_image: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/images/nepal5.png",
    original_source_url: "https://apnews.com/article/1f3d0ccf432eed879020e18efcab3146",
    content: `
<p>Nepal ile Çin'in Tibet bölgesi arasındaki Himalaya sınırında meydana gelen yıkıcı selin ardından arama kurtarma çalışmaları 28 Ağustos 2026’da da sürdü. Ekipler, yerleşimlerin ve yolların çamur ile moloz altında kaldığı bölgelerde kayıplara ulaşmaya çalışıyor.</p>

<h2>28 Ağustos’ta hangi sayılar açıklanmıştı?</h2>
<p>Associated Press'in 28 Ağustos güncellemesinde Nepal Ulusal Afet Riskini Azaltma ve Yönetim Kurumu, ülkedeki can kaybını 579; kayıp sayısını 1.924 olarak bildirdi. Nepal'de 3.700'den fazla kişi kurtarıldı. Çin devlet yayıncısı CCTV ise Tibet tarafında beş kişinin öldüğünü, 558 kişinin kayıp olduğunu aktardı.</p>

<p>Bu rakamlar 28 Ağustos’taki arama çalışmalarına ait. Nihai bilanço daha sonra değişebilir. Kayıplar arasında farklı ülkelerden ziyaretçiler ve bölge sakinleri bulunuyor.</p>

<h2>Yaklaşık 100 kilometrelik yıkım hattı</h2>
<p>ABD Jeoloji Araştırmaları Kurumu'nun ön incelemesine göre felaket, Langtang Ulusal Parkı yakınındaki buzullu bir dağ yamacında meydana gelen büyük çöküşle başladı. Eriyen buz, su, kaya ve toprak nehir yataklarında hız kazanarak yaklaşık 100 kilometre ilerledi. İlk olayın ürettiği sismik enerji 5,2 büyüklüğünde bir depreme eşdeğer ölçüldü.</p>

<p>Yetkililer, yukarı havzada oluşan doğal set gölünü ve yeni taşkın ihtimalini izliyor. Çin makamları göl seviyesinin zirveden yaklaşık 10 metre gerilediğini bildirse de riskli bölgelerdeki halka daha güvenli alanlara geçme çağrısı yapıldı.</p>

<h2>Kaynaklar</h2>
<p><a href="https://apnews.com/article/1f3d0ccf432eed879020e18efcab3146">Associated Press, Nepal’de 28 Ağustos tarihli durum bilgisi</a>. <a href="https://www.aol.com/articles/latest-rescuers-search-hundreds-still-072858000.html">AP haberinin AOL arşivindeki tam metni</a> ve <a href="https://www.usgs.gov/programs/landslide-hazards/science/2026-nepal-debris-avalanche-and-flash-flood">USGS’nin 27 Ağustos tarihli ön incelemesi</a>. Kapak haritası USGS tarafından kamu malı olarak yayımlanmıştır.</p>
    `,
  }),
  editorial({
    slug: "norvec-krali-harald-v-hayatini-kaybetti",
    title: "Norveç Kralı Harald V Hayatını Kaybetti, Haakon VIII Dönemi Başladı",
    excerpt: "35 yıldır tahtta bulunan Harald V, Oslo'da 89 yaşında yaşamını yitirdi; oğlu Haakon anayasa gereği otomatik olarak kral oldu.",
    category: "Dünya",
    published_at: "2026-08-28T22:01:00+03:00",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/King_Harald_V_may_2026_%28cropped%29.jpg",
    original_source_url: "https://www.kongehuset.no/nyheter/kong-harald-v-er-dod",
    content: `
<p>Norveç Kraliyet Sarayı, Kral Harald V'in 28 Ağustos 2026 Cuma sabahı Oslo'daki Rikshospitalet'te 06.35'te hayatını kaybettiğini açıkladı. Avrupa'nın en yaşlı hükümdarı olan Harald 89 yaşındaydı.</p>

<h2>Taht otomatik olarak Haakon'a geçti</h2>
<p>Norveç anayasası uyarınca veliaht prens Haakon, babasının ölümüyle birlikte Haakon VIII adıyla kral oldu. Norveç'te monarşi büyük ölçüde sembolik bir role sahip; siyasi yetki seçilmiş parlamento ve hükümet tarafından kullanılıyor.</p>

<p>Harald V, babası Olav V'in ölümünün ardından Ocak 1991'de tahta çıkmış ve 35 yıl boyunca ülkenin devlet başkanı olarak görev yapmıştı. Başbakan Jonas Gahr Støre, Norveç'in yas içinde olduğunu belirterek kralın ülkeye uzun yıllar hizmet ettiğini söyledi.</p>

<h2>Savaş yıllarından modern monarşiye</h2>
<p>1937'de doğan Harald, Nazi işgali sırasında henüz üç yaşındayken annesi ve kız kardeşleriyle önce İsveç'e, ardından Amerika Birleşik Devletleri'ne götürüldü. Aile 1945'te Norveç'e döndü. Harald daha sonra askerî eğitim aldı, Oxford Üniversitesi'nde okudu ve ülkesini yelkende üç Olimpiyat Oyunları'nda temsil etti.</p>

<p>1968'de, uzun süren bekleyişin ardından Sonja Haraldsen ile evlenmesi Norveç monarşisinin daha modern ve halka yakın bir çizgiye yönelmesinin önemli simgelerinden biri oldu.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.kongehuset.no/nyheter/kong-harald-v-er-dod">Norveç Kraliyet Sarayı, Kral Harald’ın vefat duyurusu</a>. <a href="https://www.kongehuset.no/nyheter/meddelelse-i-ekstraordinaert-statsrad">Kral Haakon’un 28 Ağustos 2026 açıklaması</a> ve <a href="https://www.regjeringen.no/en/whats-new/his-majesty-king-harald-v-has-died-the-prime-ministers-speech/id3171481/">Başbakan Støre’nin konuşması</a>. Tarihsel bilgiler Associated Press'in 28 Ağustos 2026 tarihli haberinden doğrulandı. Görsel: Prime Minister's Office, Government of India / GODL-India.</p>
    `,
  }),
  editorial({
    "slug": "larnaka-tuz-golu-flamingo-tekke-rehberi",
    "title": "Larnaka Tuz Gölü’nde flamingolar: Tekke ve Kamares yürüyüşü",
    "seo_title": "Larnaka Tuz Gölü: Flamingo Sezonu, Tekke ve Yürüyüş",
    "excerpt": "Larnaka Tuz Gölü’nde flamingolar ne zaman görülür? Hala Sultan Tekkesi, kuş gözlem noktası ve 4 km’lik Kamares patikasını ayrı ayrı planlayın.",
    "category": "Gezi",
    "published_at": "2026-12-02T20:20:00Z",
    "cover_alt": "Larnaka Tuz Gölü’nün karşı kıyısında Hala Sultan Tekkesi ve ağaçlar",
    "cover_image": "/editorial/2026-12-02/larnaka-tuz-golu-flamingo-tekke-rehberi.webp",
    "original_source_url": "https://www.visitcyprus.com/discover-cyprus/nature/excursions/larnaka-larnaca-salt-lake/",
    "content": "<p>Larnaka Tuz Gölü’nde flamingo görmek için en iyi dönem genelde kasım–mart arası. Kuşları gölün kenarındaki gözlem noktasından izle; sonra vaktine göre batı kıyısındaki Hala Sultan Tekkesi’ne uğra ya da Kamares’e uzanan işaretli patikayı yürü.</p>\n<h2>Flamingolar hangi ayda, gölün neresinde?</h2>\n<p>Göl, kış yağmurlarıyla dolduğunda flamingolarla birlikte yaban ördeklerini ve başka su kuşlarını da ağırlıyor. Kuşlar sığ suda besleniyor. Gölün besin zincirinde tuzlu suda yaşayan küçük <em>Artemia</em> karideslerinin payı var. Her ziyaret aynı manzarayı vermiyor: Kuşların yeri ve sayısı suya, besine ve hava koşullarına göre değişir.</p>\n<p>Haritada <strong>Larnaka Salt Lake Birdwatching Hide</strong> diye arat. Uzun lensin yoksa dürbün daha işe yarar. BirdLife Cyprus, kuşlara yaklaşmamayı, göle girmemeyi ve sürünün üzerinde dron uçurmamayı istiyor. Yazın gölün susuz veya beyaz görünmesi olağan; flamingo görmediğinde bu, yanlış göle gittiğin anlamına gelmez.</p>\n<h2>Hala Sultan Tekkesi ücretsiz mi?</h2>\n<p>Evet. <a href=\"https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/hala-sultan-tekke/\">Visit Cyprus’un ziyaret bilgisine</a> göre giriş ücretsiz. Gölün batı kıyısındaki tekke bir müze dekoru değil, ibadet için de kullanılan bir yer. Yanında omuzları ve dizleri örtecek bir giysi bulundur; girişteki yönlendirmelere uy.</p>\n<p>Resmî sayfa 16 Eylül–15 Nisan arasında 08.30–17.00, 16 Nisan–15 Eylül arasında 08.30–19.30 saatlerini veriyor. Noel günü, yılbaşı ve Ortodoks Paskalya Pazarı kapalı. Bu saatleri yürüyüş parkuruyla karıştırma: Bunlar tekke için yayımlanan saatler. Özel bir güne geliyorsan yola çıkmadan bağlantıdan tekrar bak.</p>\n<h2>Kamares’e giden parkur 4 km: Dönüşü de planla</h2>\n<p>Resmî turizm rehberindeki doğa yürüyüşü <strong>tek yönlü dört kilometrelik</strong> bir güzergâh ve Kamares Su Kemeri’ne kadar uzanıyor. Döngü değil. Aynı güzergâhı yürüyerek geri döneceksen yalnız patika için yaklaşık sekiz kilometreyi hesaba kat. Tekkeye ve gözlem noktasına ayrı uğranacaksa bu mesafeyi otomatik olarak bütün gezinin toplamı sayma.</p>\n<ul><li><strong>Kısa ziyaret:</strong> Gözlem noktasına ve tekkeye ayrı duraklar olarak git; kuş gözlemi için zaman bırak.</li><li><strong>Yürüyüş günü:</strong> İşaretli patikayı öncelik yap. Yağış sonrası kaygan zemin için kapalı ayakkabı, açık zeminde güneş ve rüzgâr için su ve uygun giysi götür.</li></ul>\n<p>Haritada Larnaka Tuz Gölü ile Limasol tarafındaki Akrotiri Tuz Gölü iki ayrı yer. Siyah flamingoyla ilgili habere bakıyorsan <a href=\"/haber/akrotiri-siyah-flamingo-melani\">Akrotiri’deki Melani yazısındaki</a> adrese gitmelisin. Buradaki rota Larnaka için.</p>\n<h2>Kaynaklar ve kapak</h2>\n<p><a href=\"https://www.visitcyprus.com/discover-cyprus/nature/excursions/larnaka-larnaca-salt-lake/\">Visit Cyprus: Larnaka Tuz Gölü, kuşlar ve patika</a>; <a href=\"https://birdlifecyprus.org/do-not-disturb-the-flamingos/\">BirdLife Cyprus: flamingoları rahatsız etmeden gözlem</a>. Ziyaret bilgisi 2 Aralık 2026’da kontrol edildi. Kapak: <a href=\"https://commons.wikimedia.org/wiki/File:Larnaca_Salt_Lake,_Cyprus,_view_to_Hala_Sultan_Tekke.jpg\">Gerda Arendt / Wikimedia Commons</a>, <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\">CC0</a>; kırpıldı.</p>"
  }),
  editorial({
    "slug": "baf-arkeoloji-parki-kral-mezarlari-rehberi",
    "title": "Baf Arkeoloji Parkı ve Kral Mezarları: Hangisine önce gidilir?",
    "seo_title": "Baf Arkeoloji Parkı ve Kral Mezarları: Bilet, Saat ve Rota",
    "excerpt": "Baf’ta mozaikler ve Kral Mezarları ayrı duraklar. 2026’da kontrol edilen giriş ücretleri, saatler, ziyaret sırası ve erişim notları.",
    "category": "Gezi",
    "published_at": "2026-12-02T20:20:00Z",
    "cover_alt": "Kato Baf’taki Dionysos Evi’nde yer alan desenli Roma dönemi mozaiği",
    "cover_image": "/editorial/2026-12-02/baf-arkeoloji-parki-kral-mezarlari-rehberi.webp",
    "original_source_url": "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/archaeological-park-of-kato-pafos-paphos/",
    "content": "<p>Baf’ta mozaik görmek istiyorsan Kato Baf limanındaki Arkeoloji Parkı’na, kayaya oyulmuş mezarları görmek istiyorsan Kral Mezarları’na git. İkisi aynı antik kentin parçası ama iki ayrı ziyaret noktası: Resmî turizm rehberinde park 4,50 €, mezarlar 2,50 € olarak ayrı fiyatlandırılıyor.</p>\n<h2>Önce liman tarafındaki mozaikler</h2>\n<p>Haritada <strong>Kato Pafos Archaeological Park</strong> yazıp liman tarafına yönel. İlk ziyaret için Dionysos Evi’ni başlangıç noktası seç: Binayı değil, Roma döneminden kalan mozaik tabanları geziyorsun. Parkın diğer mozaikli yapıları Theseus, Aion ve Orpheus adlarını taşıyor. Açık havada daha çok zaman geçirmek istersen parkın Odeon ve Saranta Kolones kalıntıları da aynı gezinin parçası olabilir.</p>\n<p>Bir mozaiğin tamamını tek karede çekmeye çalışmadan önce kenarındaki açıklamaya bak. Figürün kim olduğuna dair küçük bir bilgi, iki farklı evde aynı anlatıyı değil, farklı mitolojik sahneleri gördüğünü anlamaya yardım eder. <a href=\"https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/pafos-paphos-mosaics/\">Resmî mozaik rehberini</a> telefona önceden kaydedebilirsin.</p>\n<h2>Kral Mezarları: Adı kral, gömülenler başka</h2>\n<p><strong>Tombs of the Kings</strong> için haritada yeni durak aç. Adına rağmen resmî açıklamaya göre burada krallar değil, üst düzey görevliler ve varlıklı kişiler gömüldü. Helenistik ve Roma dönemlerine tarihlenen mezarlardan bazılarında kayaya oyulmuş odalar, sütunlu bir avluya bakıyor. Aşağı inmeyi gerektiren bölümlere herkes erişemiyor; resmî erişim notunda tekerlekli sandalyeyle bazı mezarların üstten görülebildiği belirtiliyor.</p>\n<h2>Bilet ve saat: İki durak için ne ayırmalı?</h2>\n<ul><li><strong>Arkeoloji Parkı:</strong> 4,50 €; tekerlekli sandalye erişimi kısmi.</li><li><strong>Kral Mezarları:</strong> 2,50 €; erişilebilir görüş bazı bölümlerde üstten.</li><li><strong>Yetişkin için iki giriş:</strong> Genel tarifeye göre 7 €. Ücret ve varsa indirimleri seyahatten önce iki resmî sayfadan yeniden kontrol et.</li><li><strong>Ortak ilan edilen saatler:</strong> 16 Eylül–15 Nisan 08.30–17.00; 16 Nisan–15 Eylül 08.30–19.30. Noel günü, yılbaşı ve Ortodoks Paskalya Pazarı kapalı.</li></ul>\n<p>Tek bir yer seçeceksen: Mitolojik sahneler ve mozaik için limandaki park; kayaya oyulmuş mimari için Kral Mezarları. İkisini de göreceksen açık arazideki mezarları sıcak yaz günlerinde erken saate almak daha rahat olabilir. Liman çevresinde başka bir etkinlik arıyorsan <a href=\"/etkinlikler\">Ugavole Kıbrıs etkinlik takviminde</a> tarihe ve şehre göre bakabilirsin.</p>\n<h2>Kaynaklar ve kapak</h2>\n<p><a href=\"https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/archaeological-park-of-kato-pafos-paphos/\">Visit Cyprus: Kato Baf Arkeoloji Parkı</a>; <a href=\"https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/tombs-of-the-kings/\">Visit Cyprus: Kral Mezarları</a>; <a href=\"https://whc.unesco.org/en/list/79/\">UNESCO Dünya Mirası: Paphos</a>. Ziyaret bilgisi 2 Aralık 2026’da kontrol edildi. Kapak: <a href=\"https://commons.wikimedia.org/wiki/File:Mosaic-House_of_Dionysos-Paphos.jpg\">Wikimedia Commons’taki Dionysos Evi mozaiği</a>, kamu malı; kırpıldı.</p>"
  }),
  editorial({
    slug: "lefkosada-bir-gun-surlarici-rotasi",
    title: "Lefkoşa Surlariçi’nde bir gün nasıl geçirilir?",
    excerpt: "Büyük Han’dan Arasta ve Bandabuliya’ya, ardından Arabahmet’e yürüyün. Hanın avlusunda, çarşıda ve Derviş Paşa Konağı’nda bakılacak ayrıntılar.",
    category: "Gezi",
    published_at: "2026-08-25T09:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1684438269027-52d616164157",
    original_source_url: "https://www.visitncy.com/discover/the-great-inn/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Lefkoşa’da Büyük Han’ın avlusuna girince ortadaki küçük mescide bakın. Ayaklarının altında bir şadırvan var. Surlariçi’ni yürüyerek tanımak için buradan başlayıp Arasta üzerinden Bandabuliya’ya geçebilir, günün ikinci yarısını Arabahmet’e ayırabilirsiniz.</p>

<h2>Büyük Han’ın iki katı ne işe yarıyordu?</h2>
<p>1572’de yapılan hanın alt katında tüccarlar malını depolayıp alışveriş yapıyor, yolcular üst katta konaklıyordu. Avluyu dolaşırken aşağıdaki kemerli kapılardan birini seçin. Sonra tam üstündeki odaya ve avluya nereden bakabildiğine dikkat edin. Aynı binanın hem otel hem pazar gibi nasıl çalıştığını bu iki kapı anlatıyor.</p>
<p>El işi bakacaksanız dükkânları gezmeden önce <a href="/haber/kibris-el-isleri-lefkara-sepet-ve-oruculuk">Lefkara ve Lapta işini ayıran dikişlere</a> göz atın. Çarşıya doğru yürümek isteyenler için bir sonraki işaret Arasta.</p>

<h2>Öğle molası için hangi Bandabuliya?</h2>
<p>Haritada <strong>Bandabulya Nicosia</strong> ya da Lefkoşa Belediye Pazarı adıyla arayın. Mağusa’daki adaşıyla karışmasın. 1930–1932 arasında yapılan kapalı pazar, onarımın ardından Haziran 2012’de yeniden açıldı. Binanın içinde kitapçıya veya kafeye denk gelirseniz yanlış adrese gelmediniz. Yenileme programında tezgâhlara bunlar da eşlik ediyordu.</p>

<h2>Arabahmet’e vakit kalırsa neye bakmalı?</h2>
<p>Derviş Paşa Konağı’nı son durak yapın. Taş alt katın üstüne kerpiçle bir kat daha çıkılmış. Giriş kapısının üstündeki tarihin Miladi karşılığı 1801. Büyük Han’da iki katın işlevini karşılaştırdıktan sonra burada malzemenin nasıl değiştiğini görebilirsiniz.</p>
<p>Az vaktiniz varsa han ile pazarı birlikte gezin. Konağın içine de girmek istiyorsanız ziyaret saatini aynı gün teyit edip gerektiğinde yürüyüşü Arabahmet’ten başlatın.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/the-great-inn/">Visit North Cyprus, Büyük Han</a> · <a href="https://www.visitncy.com/discover/bandabulya-nicosia/">Lefkoşa Belediye Pazarı</a> · <a href="https://www.visitncy.com/discover/dervis-pasha-mansion/">Derviş Paşa Konağı</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    "slug": "kibris-agzinda-gunluk-hayati-kurtaran-15-ifade",
    "title": "Kıbrıs Türkçesinde 15 kelime ve deyim: Bullim’den pirilliye",
    "seo_title": "Kıbrıs Türkçesinde 15 Kelime, Deyim ve Örnek Cümle",
    "excerpt": "Bullim ne demek? Pirilli, pirohu, gancelli ve falya atmak nasıl kullanılır? Kıbrıs Türkçesinden 15 kelime ve deyimi örneklerle öğren.",
    "category": "Kültür",
    "published_at": "2026-08-24T11:30:00+03:00",
    "updated_at": "2026-12-02T20:20:00Z",
    "cover_alt": "Sokakta, sofrada, muhabbette yazısı ve bullim, pirilli, pirohu kelimeleri",
    "cover_image": "/editorial/2026-12-02/kibris-agzinda-gunluk-hayati-kurtaran-15-ifade.webp",
    "original_source_url": "https://www.kibristkd.org.tr/kibris-agzindan-ornekler/",
    "content": "<p>“Bullim, sofraya gel” diyen biri seni sevgiyle çağırıyor. “Bulli kaldı mı?” sorusundaysa konu tavuk. Kıbrıs Türkçesinde duyduğun 15 kelimeyi, anlamını ele veren cümlelerle ayıralım. Örnekler bir konuşmadan alıntı değil; kullanımı göstermek için yazıldı.</p>\n<h2>Sofrada ne duydun?</h2>\n<ol>\n<li><strong><a href=\"/sozluk#kelime-bullim\">Bullim</a>:</strong> “Canım” gibi sıcak bir hitap. “Hadi bullim, kahven soğudu.” Sohbetin başında veya sonunda söylenebilir.</li>\n<li><strong><a href=\"/sozluk#kelime-bulli\">Bulli</a>:</strong> Tavuk. “Fırındaki bulli pişti mi?” Bir menüde gördüğünde hitap değil, yemek tarifi okunur.</li>\n<li><strong><a href=\"/sozluk#kelime-magarina-bulli\">Magarına bulli</a>:</strong> Makarna ve tavuk yemeği. “Öğleye magarına bulli var.” Adındaki ikinci kelime yemeğin tavuğunu anlatır.</li>\n<li><strong><a href=\"/sozluk#kelime-nor\">Nor</a>:</strong> Hellimden kalan peynir altı suyuyla yapılan lor türü peynir. “Hamurun içi için nor ayırdım.”</li>\n<li><strong><a href=\"/sozluk#kelime-pirohu\">Pirohu</a>:</strong> Norla doldurulup suda haşlanan mantı. “Pirohuya sosu ayrı getirir misin?”</li>\n<li><strong><a href=\"/sozluk#kelime-macun\">Macun</a>:</strong> Ceviz veya turunç gibi malzemelerin şurupta pişirildiği tatlı ikramlık. “Bir ceviz macunu da al.” Kahvenin yanında geçiyorsa başka bir macun arama.</li>\n</ol>\n<h2>Avluda oyun, evde el işi</h2>\n<ol start=\"7\">\n<li><strong><a href=\"/sozluk#kelime-gancelli\">Gancelli</a>:</strong> Bahçe kapısı. “Çıkarken gancelliyi kapat.” Evin iç kapısından söz edilmiyor.</li>\n<li><strong><a href=\"/sozluk#kelime-pirilli\">Pirilli</a>:</strong> Misket ve misketle oynanan oyun. “Cebimde üç pirilli var” deyince nesneyi, “pirilli oynayalım” deyince oyunu anlarsın.</li>\n<li><strong><a href=\"/sozluk#kelime-lingiri\">Lingiri</a>:</strong> Biri kısa, biri uzun iki değnekle oynanan çelik çomak. “Lingiri için bir de uzun değnek lazım.”</li>\n<li><strong><a href=\"/sozluk#kelime-andrez\">Andrez</a>:</strong> Yere çizilen bir kare üzerinde taş dizilen üçtaş oyunu. “Andrez için kareyi çiz de taşları toplayalım.”</li>\n<li><strong><a href=\"/sozluk#kelime-sesta\">Sesta</a>:</strong> Buğday veya arpa sapından örülen yayvan sele. “Ekmeği masaya sestayla getir.”</li>\n<li><strong><a href=\"/sozluk#kelime-lapta-isi\">Lapta işi</a>:</strong> Kumaşın iplikleri sayılarak yapılan nakış. “Bu örtü Lapta işi.” Burada “iş”, bir meslek veya adres değil, işleme tekniği.</li>\n</ol>\n<h2>Sohbette anlamı değişen üç ifade</h2>\n<ol start=\"13\">\n<li><strong><a href=\"/sozluk#kelime-falya-atmak\">Falya atmak</a>:</strong> Büyük bir yalan söylemek. “Bir saatte bütün işi bitirmiş; yine falya attı.” Samimi ortamda takılmak için de duyabilirsin.</li>\n<li><strong><a href=\"/sozluk#kelime-fandi-gibi-cikmak\">Fandi gibi çıkmak</a>:</strong> Hiç beklenmedik anda ortaya çıkmak. “Tam adını andık, fandi gibi çıktın.”</li>\n<li><strong><a href=\"/sozluk#kelime-golifa-zannetding-galiba\">Golifa zannetding galiba</a>:</strong> “Kolay sandın galiba.” Örneğin bir usta, çırağı işi ilk denemede bitireceğini söyleyince böyle takılabilir.</li>\n</ol>\n<p>Bir kelimeyi cümlede çekimli duyduğunda önce kökünü ara: “gancelliyi” yerine “gancelli”, “falya attı” yerine “falya atmak”. Yazımı değişen biçimler de olabilir; <a href=\"/sozluk\">Kıbrıslıca Sözlük’teki arama</a> bu yüzden iyi bir başlangıç, tek bir doğru söyleyiş listesi değil.</p>\n<h2>Kaynaklar</h2>\n<p><a href=\"https://www.kibristkd.org.tr/kibris-agzindan-ornekler/\">Kıbrıs Türk Kültür Derneği: Kıbrıs ağzından örnekler</a>; <a href=\"https://dergipark.org.tr/tr/download/article-file/542394\">Fatih Balcı, Kıbrıs Türk çocuk oyunları (PDF)</a>; <a href=\"https://turkoloji.cu.edu.tr/pdf/sirvan_kalsin_kibris_agzinda_argo.pdf\">Şirvan Kalsın ve Ahmet Pehlivan, Kıbrıs ağzında argo (PDF)</a>; <a href=\"https://www.joghat.org/uploads/2023-vol-6-issue-4-full-text-356.pdf#page=14\">Yılmabaşar ve Durlu Özkaya, Kıbrıs mutfağı (PDF)</a>; <a href=\"https://akmb.gov.tr/wp-content/uploads/2024/02/1-Prof.-Aysen-SOYSALDI-Kibris-El-Sanatlari-ve-Etnografyasi.pdf\">Aysen Soysaldı, Kıbrıs el sanatları (PDF)</a>.</p>"
  }),
  editorial({
    slug: "kibris-kahvaltisi-sofrasinda-ne-var",
    title: "Kıbrıs kahvaltısında çakıstes ve ceviz macunu nasıl yenir?",
    excerpt: "Köy ekmeğiyle hellimin yanına kırma zeytin, tatlı olarak da ceviz macunu. Sofrayı evde kurmak için küçük bir hazırlık sırası.",
    category: "Yemek",
    published_at: "2026-08-23T09:15:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666",
    original_source_url: "https://www.visitcyprus.com/discover-cyprus/food-drink/local-produce/olive-oil-olives/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Çakıstes tabağındaki zeytinin bir yanı çatlaksa nedeni hazırlanışında. Yeşil zeytin kırılarak hazırlanıyor, çekirdeği içinde kalabiliyor. Kahvaltıda köy ekmeği ve hellimin yanına küçük bir kâseyle koyun.</p>
<h2>Elinizde sade kırma zeytin varsa ne eklenir?</h2>
<p>Visit Cyprus’un anlattığı serviste kişniş tohumu, sarımsak, zeytinyağı ve limon var. Hazır aldığınız zeytini önce tadın. Çeşniliyse hepsini yeniden eklemeniz gerekmeyebilir. Hafifçe ezdiğiniz kişnişi ayrı tutup yarısına serperseniz iki farklı tabak hazırlayabilirsiniz.</p>
<h2>Hellimi ne zaman tavaya koymalı?</h2>
<p>Ekmeği dilimleyip domatesi, salatalığı ve zeytini masaya taşıdıktan sonra. Aynı kalıptan birkaç dilimi olduğu gibi sofraya koyun, kalanını <a href="/haber/hellim-rehberi">hellim pişirme rehberindeki</a> gibi iki yüzü renk alana kadar kızartın. Masaya sıcak getirdiğiniz dilimle soğuk olanı karşılaştırın. Peynirin hem dokusu hem ağzınızda bıraktığı tuz hissi farklı gelebilir.</p>
<h2>Macundaki ceviz neden bütün?</h2>
<p>Ceviz macunu için meyve, iç kabuğu henüz sertleşmeden yeşilken toplanıyor. Bu yüzden kavanozdaki koyu renkli cevizi, kırıp içini çıkardığınız kuru ceviz gibi düşünmeyin. Ufak bir tabağa bir tane alıp küçük çatalla tadın.</p>
<p>Sofranın ardından cezveyi ocağa koyacaksanız şekeri önceden sorun. <a href="/haber/kibris-kahvesi-kulturu">Kıbrıs kahvesi rehberinde</a> bir fincan için başlangıç ölçüsü de var.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-produce/olive-oil-olives/">Visit Cyprus, kırma zeytin ve kahvaltı</a> · <a href="https://www.visitncy.com/discover/ceviz-macun/">Visit North Cyprus, ceviz macunu</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "girnede-kalabaliktan-uzak-bir-gun",
    title: "Girne’de sakin bir gün için limandan nereye yürünür?",
    excerpt: "Eski Liman’ın harnup depolarını, Girne Kalesi’ni ve Batık Gemi Müzesi’ni aynı rotada görün. Vaktinize göre iki farklı devam seçeneği var.",
    category: "Gezi",
    published_at: "2026-08-22T10:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1677023484291-005b9840132f",
    original_source_url: "https://www.visitncy.com/discover/kyrenia-harbour/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Girne’nin Eski Limanı’nda yarım ay gibi kıvrılan kıyıdan kaleye doğru yürüyün. Gününüzü yolda geçirmek istemiyorsanız sabahı burada geçirin, ardından deniz ya da köy gezisinden birini seçin.</p>
<h2>Limanın üst katlarında kim yaşardı?</h2>
<p>Bugün masaların sıralandığı cephede bir zamanlar mal depolanıyordu. Visit North Cyprus’un liman tarihçesine göre kayıklarla zeytin ve buğday taşınır, sonbaharın sonuyla kışın başında daha büyük gemiler harnup yüklemeye gelirdi. Liman çevresine dikilen iki katlı binalarda alt kat depo, üst kat ev olarak kullanılırdı.</p>
<p>Kıyı boyunca bir gidiş, bir dönüş yapın. İlkinde teknelere, ikincisinde aynı teknelerin arkasındaki binaların üst katlarına bakın. Kısa bir molada limanın hangi tarafına oturduğunuz, hangisini göreceğinizi değiştirir.</p>
<h2>Kalede neden badem aranır?</h2>
<p>Liman girişindeki Girne Kalesi’nin Batık Gemi Müzesi’nde anlatılan ticaret gemisinin yükü arasında badem de vardı. Ahşap gövdeyle birlikte taşınan gündelik yükü düşününce müzedeki yolculukla limandaki eski depolar arasında bir bağ kuruluyor. İçeri girmek istiyorsanız kalenin ve serginin o günkü ziyaret durumunu önce kontrol edin.</p>
<h2>Öğleden sonra köy mü, deniz mi?</h2>
<p>Yamaç sokaklarını görmek istiyorsanız <a href="/haber/girne-sakli-koyleri">Zeytinlik ve Karaman rotasına</a> geçin. Yüzmeye gidecekseniz <a href="/haber/kktc-plajlari-rehberi">Kervansaray ve Alagadi’nin tesis farklarına</a> bakın. Sakinlik arıyorsanız özellikle akşam için yer ayırtırken canlı müzik olup olmadığını ve masanın sahneye uzaklığını sorun.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/kyrenia-harbour/">Visit North Cyprus, Girne Limanı’nın ticaret geçmişi</a> · <a href="https://www.visitncy.com/discover/kyrenia-castle-shipwreck-museum/">Girne Kalesi ve Batık Gemi Müzesi</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "magusa-surlaricini-yuruyerek-kesfetme-rehberi",
    title: "Mağusa Surlariçi yürüyüşü için dört durak",
    excerpt: "Kara Kapısı’ndan Namık Kemal Meydanı’na, Deniz Kapısı’ndan Othello Kalesi’ne yürürken yönünüzü bulmanızı sağlayacak yapı ve işaretler.",
    category: "Gezi",
    published_at: "2026-08-21T12:00:00+03:00",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Fortress_of_Famagusta_%28Cyprus%29.jpg/1920px-Fortress_of_Famagusta_%28Cyprus%29.jpg",
    original_source_url: "https://www.visitncy.com/discover/rivettina-bastion/",
    cover_alt: "Mağusa surlarını ve burçlarını gösteren boyalı tarihî maket",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Mağusa Surlariçi’ne Kara Kapısı’ndan girip Namık Kemal Meydanı’na yürüyün. Oradan Deniz Kapısı ve Othello Kalesi’ne geçin. Bu sıra, eski kentin karadan ve limandan gelenleri nasıl karşıladığını aynı yürüyüşte görmenizi sağlar.</p>
<h2>İlk iki durağı haritada nasıl bulursunuz?</h2>
<p><strong>Kara Kapısı.</strong> Eski kentin iki ana girişinden karaya açılanı. Haritada <em>Ravelin</em> ya da <em>Rivettina</em> adıyla da karşılaşabilirsiniz. Bunlar girişin önünü koruyan tahkimatın adları. Surlara uzaktan bakıp ardından geçide yaklaştığınızda kapıyla önündeki savunma yapısının farkını görmek daha kolay.</p>
<p><strong>Namık Kemal Meydanı.</strong> Meydanın doğu yakasındaki Lala Mustafa Paşa Camisi’nin ana cephesi batıya bakıyor. Yapı tarihî kayıtlarda Aziz Nikola Katedrali adıyla da geçiyor. Farklı adlarla karşılaştığınızda iki ayrı durak işaretlemenize gerek yok.</p>
<h2>Deniz Kapısı’ndaki iki kanat neden farklı?</h2>
<p><strong>Deniz Kapısı</strong> haritalarda <em>Porta del Mare</em> olarak da yer alıyor. Deniz tarafındaki demir parmaklık Venedik, kara tarafındaki demir kaplı ahşap kapı Osmanlı döneminden. Yapının iki yüzünü görmek için limanın kısıtlı alanlarına girmeyin.</p>
<p><strong>Othello Kalesi</strong> limanı korumak için yapılmıştı. Ziyarete açıksa buradan Deniz Kapısı’nın limana bakan yüzüne de bakabilirsiniz. Dönüşte aynı yolu izlemeyi düşünüyorsanız, başladığınız Kara Kapısı’nı haritanıza kaydedin.</p>
<p>Eski bir ulaşım hattını da incelemek isterseniz <a href="/haber/kibris-demiryolu-duraklari-haritasi">Kıbrıs demiryolu haritasında</a> Mağusa durağını bulun. İstasyon, Surlariçi’ndeki bu dört duraktan ayrı bir gezi noktası.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/rivettina-bastion/">Visit North Cyprus, Kara Kapısı ve Ravelin</a> · <a href="https://www.visitncy.com/discover/lala-mustafa-pasha-mosque/">Lala Mustafa Paşa Camisi</a> · <a href="https://www.visitncy.com/discover/porta-del-mare/">Deniz Kapısı</a> · <a href="https://www.visitncy.com/discover/othellos-castle/">Othello Kalesi</a></p>
<p><em>Kapaktaki 17. yüzyıl maketinin fotoğrafı <a href="https://commons.wikimedia.org/wiki/File:Fortress_of_Famagusta_(Cyprus).jpg">Didier Descouens / Wikimedia Commons</a> imzasını taşıyor. <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> lisansıyla, sayfa oranına göre kırpılmış olarak gösteriliyor.</em></p>
    `,
  }),
  editorial({
    slug: "karpaz-yolculugu-yola-cikmadan-bilmeniz-gerekenler",
    title: "Karpaz yolculuğu için 12 hazırlık ve dönüş saati hesabı",
    excerpt: "Altınkum’da deniz molası mı, Apostolos Andreas ziyareti mi? Karpaz’a çıkmadan dönüş saatini, mola yerini ve yanınıza alacaklarınızı belirleyin.",
    category: "Gezi",
    published_at: "2026-08-20T08:30:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1643856555536-2b66caa1de1f",
    original_source_url: "https://www.visitncy.com/discover/karpaz/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Altınkum’da uzun uzun yüzmek mi istiyorsunuz, Apostolos Andreas Manastırı’na kadar gitmek mi? İki noktayı haritaya ayrı ayrı girin. Birini günün ana durağı, diğerini dönüş saatinize göre vazgeçebileceğiniz ikinci durak yapın.</p>
<h2>Yola çıkmadan hangi hazırlıkları yapmalı?</h2>
<ol><li><strong>Depoyu erkenden doldurun.</strong> Yakıt istasyonları seyrekleşebilir.</li><li><strong>Çevrimdışı harita indirin.</strong> Bazı kesimlerde bağlantı zayıflayabilir.</li><li><strong>Su ve hafif yiyecek taşıyın.</strong> Her durakta açık işletme bulacağınızı varsaymayın.</li><li><strong>Gün ışığını hesaplayın.</strong> Dönüşü karanlığa bırakmamak sürüşü kolaylaştırır.</li><li><strong>Yol üstü hayvanlara dikkat edin.</strong> Hızı düşürün; araç içinden beslemeyin.</li><li><strong>Kumsala araçla girmeyin.</strong> Aracın ve sigortanın koşullarını bilin.</li></ol>
<h2>Altınkum ve manastırda neye dikkat etmeli?</h2>
<p>Visit North Cyprus, Altınkum’u tesis bulunmayan bir plaj olarak tarif ediyor. Gününüzün çoğunu burada geçirecekseniz gölge ve içme suyunu önceden düşünün. Manastıra gidecekseniz de ziyaret koşullarını kontrol edip yüzme molasını ona göre planlayın.</p>
<ol start="7"><li><strong>İşaretli yollarda kalın.</strong> Bitki örtüsünü ve yuvalama alanlarını ezmeyin.</li><li><strong>Çöpünüzü geri götürün.</strong> Küçük kutuların dolu olabileceğini hesaba katın.</li><li><strong>Yüksek sesli müziği bırakın.</strong> Yaban hayvanlarını uzaktan izleyin.</li><li><strong>İbadethanelerde kuralları sorun.</strong> Kıyafet ve fotoğraf konusunda yerel yönlendirmeyi izleyin.</li></ol>
<h2>Dönüş için ne kadar zaman bırakmalı?</h2>
<ol start="11"><li><strong>Köy molalarına zaman ayırın.</strong> Dipkarpaz’da yemek için duracaksanız bu zamanı sürüş süresine ekleyin.</li><li><strong>Hava ve yol koşullarını aynı gün kontrol edin.</strong> Rüzgâr, yağış ve bakım çalışmaları rotayı etkileyebilir.</li></ol>
<p>Örneğin ışık varken dönmek istiyor ve haritada yolun iki saat sürdüğünü görüyorsanız, <a href="/gun-batimi">gün batımı saatinden</a> iki saati ve mola süresini çıkarın. Bu sizin en geç yola çıkış saatiniz. Yol çalışması ve beklenmedik duraklar için ek pay bırakın.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/karpaz/">Visit North Cyprus, Karpaz Yarımadası</a> · <a href="https://www.visitncy.com/discover/beaches/">Altınkum’daki koşullar</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kibris-mezesi-nasil-yenir",
    title: "Kıbrıs’ta meze siparişi verirken ne sormalı?",
    excerpt: "Menüdeki rakam kaç kişilik? Şeftali kebabı, balık ve tatlı fiyata dahil mi? İlk tabaktan önce hesabı ve siparişi netleştirmenin yolu.",
    category: "Yemek",
    published_at: "2026-08-19T19:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1547592180-85f173990554",
    original_source_url: "https://www.visitcyprus.com/discover-cyprus/food-drink/local-produce/mezedes/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Menüde “iki kişilik meze” yazıyor. Altındaki rakam masanın tamamı mı, iki kişi için ayrı ayrı mı alınacak? Siparişi vermeden önce bunu sorun. Ardından soğukların peşine hangi sıcakların geleceğini öğrenin. Ana yemek seçiminiz bu iki cevaba göre değişebilir.</p>
<h2>Bir porsiyon meze kaç tabak eder?</h2>
<p>Visit Cyprus’un tarif ettiği sofrada ekmek ve soslar dahil 15–20 çeşit görülebiliyor. Bu bir restoran standardı değil. Bir kâse tahin ile paylaşmalık bir balık aynı listede birer çeşit sayılabiliyor. Sayıdan çok hangi tabağın kime yeteceğini sorun.</p>
<h2>Et ve balık mezesi nerede ayrılıyor?</h2>
<p>Zeytin, salata, ekmek ve yoğurtlu mezeler iki menüde de karşınıza çıkabilir. Balık mezesi seçerseniz ızgaranın yanında neyin kızartılarak geleceğini ve balığın ayrıca tartılıp tartılmadığını sorun. Etli menüde <a href="/haber/seftali-kebabi-adi-nereden-geliyor">şeftali kebabını</a> ayrıca isteyecekseniz önce sıcaklar arasında olup olmadığını kontrol edin.</p>
<h2>Et yemeyen biri varsa sipariş nasıl verilir?</h2>
<p>Yalnız ızgaraya bakmayın. Örneğin tarama balık yumurtasıyla hazırlanır. Yumurta, süt ürünü veya balık tüketmeyenler için mutfaktan ayrı tabak istemek, ortak servis geldikten sonra içindekileri ayırmaya çalışmaktan daha kolay.</p>
<p>Hesabı bölüşecekseniz baştan üç kalem yazın. Kişi başı meze fiyatını, masaya ayrıca söylenenleri ve içecekleri ayrı tutun. Tatlının menüye dahil olup olmadığını da siparişten önce öğrenin.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-produce/mezedes/">Visit Cyprus, meze çeşitleri ve servis sırası</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "molohiya-yemegi-ve-adanin-hafizasi",
    title: "Molohiya nedir, Kıbrıs’ta nasıl pişirilir?",
    excerpt: "Yazın kurutulan yaprak kuzu eti, tavuk veya sebzeyle tencereye giriyor. Kuru molohiya alırken ve ev yemeği sipariş ederken sorulacaklar.",
    category: "Yemek",
    published_at: "2026-08-18T13:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1574484284002-952d92456975",
    original_source_url: "https://www.visitncy.com/discover/molohiya/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Tezgâhtaki kuru molohiya yaprağıyla lokantanın günün yemekleri listesinde gördüğünüz molohiya aynı adı taşıyor. İlki bitki, ikincisi o yaprakla pişirilen tencere yemeği. Kıbrıs’ta yazın toplanan yapraklar kurutulup saklanıyor.</p>
<h2>Tencereye ne giriyor?</h2>
<p>Visit North Cyprus’un anlattığı tarifte domates, soğan, sarımsak ve limon suyu var. Sıra ete geldiğinde tek bir cevap yok. Kuzu eti ya da tavukla yapılabiliyor. Kıbrıs Türk mutfağı kitapçığında dana etli seçenek de geçiyor. Etsiz pişirenler de var.</p>
<p>İlk kez sipariş veriyorsanız menüde tek başına “molohiya” yazdığında tencerede hangi etin olduğunu sorun. Etsiz yemek arıyorsanız pişirme suyunu da sormakta fayda var. Etin tabaktan çıkarılmasıyla baştan etsiz pişirilmesi farklı şeyler.</p>
<h2>Kuru yaprak satın alırken hangi ölçü işe yarar?</h2>
<p>Bir aile tarifini denerken “bir bağ” ya da “bir avuç” ölçüsünü yazmadan önce yaprağın taze mi kuru mu olduğunu öğrenin. Ardından bu ölçüyle kaç porsiyon çıktığını sorun. Paketi ilk kez açtığınızda tartıp ayırdığınız miktarı not edin. Bir sonraki tencerede suyu ya da limonu değiştirseniz bile yaprak miktarını aynı tutabilirsiniz.</p>
<p><a href="/haber/kibrista-pazar-alisverisinin-yazilmamis-kurallari">Pazardan alışveriş yaparken</a> yaprağın hangi yaz toplandığını, ayıklanıp ayıklanmadığını ve kalanını nasıl saklayacağınızı da sorun.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/molohiya/">Visit North Cyprus, molohiya</a> · <a href="https://www.visitncy.com/wp-content/uploads/2020/04/north-cyprus-cuisine.pdf">Kıbrıs Türk mutfağı kitapçığı, et ve sebze yemekleri (PDF)</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "seftali-kebabi-adi-nereden-geliyor",
    title: "Şeftali kebabında meyve var mı? Adı nereden geliyor?",
    excerpt: "Şef Ali anlatısı ile renk benzetmesi ne kadar kesin? Kıbrıs’ta şeftali kebabı ve sheftalies siparişi verirken kıymayla gömlek yağını ayrı ayrı sorun.",
    category: "Yemek",
    published_at: "2026-08-17T18:15:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd",
    original_source_url: "https://www.visitncy.com/discover/seftali-kabab/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Şeftali kebabında meyve yok. Kıbrıs’ta bu adı taşıyan kebap, kıymalı harcın ince bir gömlek yağına sarılıp ızgarada pişirilmesiyle hazırlanıyor. İsmi içinse iki farklı hikâye anlatılıyor.</p>
<h2>Gerçekten Şef Ali mi buldu?</h2>
<p>Visit North Cyprus’un aktardığı bir söylenceye göre Ali adlı bir sokak satıcısına müşterileri “Şef Ali” demiş. Kebap da zamanla şeftali adını almış. Diğer anlatı yemeğin rengi ya da dokusuyla meyve arasındaki benzerliğe dayanıyor. Rehber ikisini de olası açıklama olarak aktarıyor. Şef Ali’yi yemeğin belgelenmiş mucidi saymaya yetecek bir kayıt vermiyor.</p>
<h2>İki menüde aynı isim, aynı et mi?</h2>
<p>Adanın iki turizm rehberindeki tarifler bu soruya iyi bir örnek. Kuzeydeki tarifte kuzu eti, ince kıyılmış soğan ve maydanoz kuzu gömleğine sarılıyor. Visit Cyprus’un <em>sheftalies</em> tarifindeyse domuz kıyması kullanılıyor. Sarılan yağ için kuzu veya domuz seçeneği var. Tarifte tavuk kıymasına da yer veriliyor.</p>
<p>Bu nedenle hangi eti yediğinizi bilmek istiyorsanız iki soru sorun. Kıyma hangi etten yapıldı? Dışındaki gömlek yağı hangi hayvandan?</p>
<h2>Porsiyon mu, pide arası mı?</h2>
<p>Salatayla pide arasına girebiliyor, tabağa başka kebapların yanına da gelebiliyor. <a href="/haber/kibris-mezesi-nasil-yenir">Meze siparişi</a> vermişseniz önce sıcakların içinde kaç adet geleceğini öğrenin. Yanına yeniden porsiyon söylemeniz gerekmeyebilir.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/seftali-kabab/">Visit North Cyprus, kuzu etli tarif ve iki ad anlatısı</a> · <a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-recipes/sheftalies-2/">Visit Cyprus, Sheftalies tarifi</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kibrista-pazar-alisverisinin-yazilmamis-kurallari",
    title: "Kıbrıs’ta pazardan çakıstes, molohiya ve macun alırken",
    excerpt: "Lefkoşa Bandabuliya’da adını yeni duyduğunuz ürünü nasıl seçersiniz? Zeytinde çeşniyi, kuru yaprakta ağırlığı, ceviz macununda adedi sorun.",
    category: "Yaşam",
    published_at: "2026-08-16T10:30:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9",
    original_source_url: "https://www.visitncy.com/discover/bandabulya-nicosia/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Bir tezgâhta molohiya bağla, diğerinde kuru yaprak paketle satılıyorsa etiket fiyatını karşılaştırmak yetmez. Önce hangi hâliyle pişireceğinizi, sonra o miktardan kaç tabak çıkacağını sorun. Zeytinde çeşni, macunda ise kavanozdaki adet önemli.</p>
<h2>Lefkoşa’da hangi pazarı arayacaksınız?</h2>
<p>Kapalı belediye pazarını arıyorsanız haritaya <strong>Bandabulya Nicosia</strong> yazın. Burası Lefkoşa Surlariçi’nde. Belirli bir ürün için gidecekseniz o gün açık olan tezgâhları önceden sorun. <a href="/haber/lefkosada-bir-gun-surlarici-rotasi">Büyük Han’dan yürüyerek gelirseniz</a> ağır alışverişi gezinin sonuna bırakın.</p>
<h2>Tezgâh başında üç küçük fark</h2>
<ul>
<li><strong>Çakıstes.</strong> Sade kırma zeytin mi, kişniş ve limon eklenmiş mi? <a href="/haber/kibris-kahvaltisi-sofrasinda-ne-var">Kahvaltı sofrasında</a> kendi karışımınızı yapacaksanız sadesini seçin.</li>
<li><strong>Molohiya.</strong> Kurutulmuş ve ayıklanmış yaprak alıyorsanız paket ağırlığını sorun. İki farklı boy paketin fiyatlarını karşılaştırmak için fiyatı gramaja bölüp 100 ile çarpın.</li>
<li><strong>Ceviz macunu.</strong> Kavanozda şurup da bulunur. Misafire birer tane ikram edecekseniz yalnız kavanoz ağırlığını değil, yaklaşık kaç ceviz olduğunu da sorun.</li>
</ul>
<h2>Paketi açtıktan sonra ne yapacaksınız?</h2>
<p>Ev yapımı üründe hazırlanma tarihini, nasıl saklanacağını ve açıldıktan sonra ne kadar sürede tüketileceğini öğrenin. Birden çok üreticiden alıyorsanız her pakete kendi notunuzu yazın. Pazara döndüğünüzde sevdiğiniz çeşidi hangi tezgâhtan aldığınızı da hatırlarsınız.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/bandabulya-nicosia/">Visit North Cyprus, Lefkoşa Bandabuliya</a> · <a href="https://www.visitcyprus.com/discover-cyprus/food-drink/local-produce/olive-oil-olives/">Visit Cyprus, çakıstes</a> · <a href="https://www.visitncy.com/discover/ceviz-macun/">Ceviz macunu</a> · <a href="https://www.visitncy.com/discover/molohiya/">Molohiya</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "adada-ogrenci-olmanin-12-kisa-yolu",
    title: "Kuzey Kıbrıs’ta öğrenci için ilk ayın 12 işi",
    excerpt: "Mağusa’da son dersiniz bittiğinde eve hangi servisle dönersiniz? Taşınma masrafları, aylık bütçe ve ev arkadaşlığı için ilk ay kontrol listesi.",
    category: "Yaşam",
    published_at: "2026-08-15T15:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644",
    original_source_url: "https://www.emu.edu.tr/transportation",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Mağusa’da ilk dersinizin kaçta başladığını biliyorsunuz. Peki son ders bittiğinde eve hangi servisle döneceksiniz? Ev ararken iki saati yan yana yazın. Dersin çıkışıyla son servisin kalkışı arasındaki süre, durakla kapı arasındaki mesafeden daha önemli olabilir.</p>
<h2>İlk haftada hangi güzergâhı denemeli?</h2>
<p>Doğu Akdeniz Üniversitesi, kampüs ve şehir arasındaki otobüsleri kendi ulaşım sayfasında yayımlıyor. Kendi döneminizin çizelgesini açın. Ercan’a gitmeniz gerekirse <a href="/haber/ercan-havalimani-otobus-saatleri-kibhas">Mağusa’dan havalimanına giden otobüsün</a> kalkış noktasını ayrıca kontrol edin.</p>
<ol><li><strong>İlk gün yerel telefon hattını araştırın.</strong> Kampüs ve ev çevresindeki kapsama durumunu arkadaşlarınıza sorun.</li><li><strong>Ulaşım saatlerini ekran görüntüsü olarak saklayın.</strong> Son seferler günün planını belirler.</li><li><strong>Ev-kampüs mesafesini yürüyerek test edin.</strong> Haritadaki kısa rota sıcak, yokuş veya kaldırım eksikliği nedeniyle zor olabilir.</li><li><strong>İlk ay bütçesini haftalara bölün.</strong> Depozito ve ilk alışverişi ayrı yazın. Kalan tutardan kira, fatura ve ulaşımı çıkarıp yalnız harcayabileceğiniz miktarı haftalara bölün.</li><li><strong>Marketleri tek fiyatla değerlendirmeyin.</strong> Temel ürün, taze ürün ve kampanya dengesi mağazaya göre değişir.</li><li><strong>Ev arkadaşlığı kurallarını yazın.</strong> Fatura, temizlik, misafir ve ortak alışverişi baştan konuşun.</li></ol>
<h2>İlk ay bitmeden neleri tamamlamalı?</h2>
<ol start="7"><li><strong>Yeniden doldurulabilir su şişesi taşıyın.</strong></li><li><strong>Resmî işlemler için belge kopyası hazırlayın.</strong> Güncel gereklilikleri üniversitenizden teyit edin.</li><li><strong>Kampüs kulüplerine ilk ay bakın.</strong> Sosyal çevreyi yalnız sınıfa bırakmayın.</li><li><strong>Acil numaraları ve en yakın sağlık noktasını kaydedin.</strong></li><li><strong>İkinci el gruplarında ürünü görmeden ödeme yapmayın.</strong></li><li><strong>Adayı yavaş keşfedin.</strong> Her hafta tek bir yeni mahalle veya rota seçmek bütçeyi de enerjiyi de korur.</li></ol>
<p>Bir ev tuttuysanız teslim aldığınız eşyaları listeleyin. <a href="/haber/kuzey-kibrista-ev-kiralarken-kontrol-listesi">Ev tesliminde 18 kontrol maddesini</a> ev arkadaşınızla birlikte gözden geçirin.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.emu.edu.tr/transportation">DAÜ, kampüs servis güzergâhları ve saatleri</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kuzey-kibrista-ev-kiralarken-kontrol-listesi",
    title: "Kuzey Kıbrıs’ta ev kiralarken 18 maddelik kontrol listesi",
    excerpt: "Depozito, elektrik devri ve eşya teslimi nasıl kayda geçer? Ev gezisinden anahtar teslimine kadar yanınıza alabileceğiniz bir liste ve örnek not.",
    category: "Yaşam",
    published_at: "2026-08-14T12:30:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    original_source_url: "https://www.kibtek.com/dairemi-kiraladim-elektrigi-kiracima-nasil-devredebilirim/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Anahtarı aldığınız gün elektrik sayacının numarasıyla endeksini aynı kareye alın. Kiralama dosyanıza teslim tarihini, önceki faturayı ve aboneliğin kimin adına olduğunu ekleyin. Ev sahibine bıraktığınız depozitoyla elektrik aboneliği için istenebilecek güvence bedelini bütçede ayrı tutun.</p>
<h2>Binaya ve çevreye bakın</h2>
<ol><li>Akşam ulaşımı ve sokak aydınlatmasını kontrol edin.</li><li>Telefon çekimi ve internet seçeneklerini sorun.</li><li>Otoparkın daireye tahsisli olup olmadığını öğrenin.</li><li>Ortak alan aidatının neleri kapsadığını yazılı görün.</li><li>Çöp toplama, jeneratör ve su deposu düzenini sorun.</li></ol>
<h2>Dairenin içinde deneyin</h2>
<ol start="6"><li>Tüm muslukları açıp su basıncına bakın.</li><li>Tavan, dolap arkası ve pencere çevresinde rutubet izi arayın.</li><li>Klimaları hem soğuk hem sıcak modda çalıştırın.</li><li>Priz, ocak, fırın ve sıcak su sistemini deneyin.</li><li>Pencerelerin kapanmasını ve sineklikleri kontrol edin.</li><li>Mobilyalı evde her parçanın fotoğraflı envanterini çıkarın.</li></ol>
<h2>İmzadan önce neyi netleştirmeli?</h2>
<ol start="12"><li>Kira para birimi ve ödeme gününü netleştirin.</li><li>Depozitonun iade koşullarını yazdırın.</li><li>Bakım ve arıza sorumluluğunu maddeler hâlinde görün.</li><li>Erken çıkış, yenileme ve artış koşullarını okuyun.</li><li>Aboneliklerin kimin adına olduğunu kontrol edin.</li><li>Ödeme karşılığında belge veya makbuz alın.</li><li>Anlamadığınız maddeler için bağımsız uzman görüşü alın.</li></ol>
<h2>Teslim notuna ne yazılır?</h2>
<p>Her sorun için oda, eşya, gözlenen durum, fotoğraf numarası, kimin ilgileneceği ve kararlaştırılan tarihi yazın. Örneğin <em>Salon, klima, kumanda eksik, fotoğraf 3, teslim edecek kişi …, tarih …</em>. Bir kopyasını iki tarafın da saklamasını isteyin.</p>
<p>KIB-TEK’in 2015 tarihli devir açıklamasında kira sözleşmesi ile kurumun depozit dekontu ayrı belgeler olarak geçiyor. Güncel evrak ve tutarları başvuru öncesinde ilgili bölge müdürlüğünden teyit edin. Taşındıktan sonra gerekebilecek <a href="/haber/kib-tek-elektrik-ariza-telefonlari">elektrik arıza numaralarını</a> ayrıca kaydedin. Bu liste görüşmeye hazırlık içindir. Sözleşme konusunda bağımsız uzman görüşü alın.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.kibtek.com/dairemi-kiraladim-elektrigi-kiracima-nasil-devredebilirim/">KIB-TEK, kiracıya elektrik devri hakkında arşiv açıklaması (23 Ekim 2015)</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kibrista-araba-kullanmanin-yazilmamis-kurallari",
    title: "Kıbrıs’ta trafik hangi taraftan akar? İlk sürüşe hazırlık",
    excerpt: "Kıbrıs’ta trafik soldan akıyor. Kiralık araçla ilk yolculuktan önce park yerinde denenecekler ve sözleşmede kontrol edilecek ayrıntılar.",
    category: "Yaşam",
    published_at: "2026-08-13T08:45:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d",
    original_source_url: "https://www.visitncy.com/transportation/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Kıbrıs’ta trafik soldan akar. Ercan’da kiralık aracın anahtarını aldıysanız bu bilgiyi ilk kez otoparkın çıkışında uygulayacaksınız. Navigasyonu, aynaları ve kumandaları araç daha park yerindeyken ayarlayın.</p>
<h2>Aracı teslim alırken neleri kaydetmeli?</h2>
<p>Aracın dört köşesini, jantlarını, yakıt göstergesini ve kilometre sayacını görüntüleyin. Çizikleri teslim formunda işaretletin. Arıza hâlinde aranacak numarayla aracın dönüşte bırakılacağı noktayı telefonunuza kaydedin.</p>
<p><a href="/haber/karpaz-yolculugu-yola-cikmadan-bilmeniz-gerekenler">Karpaz yolculuğu</a> planlıyorsanız sözleşmenin asfalt dışındaki yolları kapsayıp kapsamadığını sorun. Geçiş noktalarını kullanacağınız bir gezi planında da şirketin yazılı iznini ve sigortanın hangi bölgelerde geçerli olduğunu önceden teyit edin.</p>
<h2>İlk denemeyi neden park yerinde yapmalı?</h2>
<p>Sinyal ve silecek kollarının yerini, vitesin ve el freninin nasıl çalıştığını dururken kontrol edin. Kiralık aracın düzeni alıştığınız otomobilden farklı olabilir. Hareket etmeden önce ilk dönüşte hangi yöne gideceğinizi haritadan belirleyin. Yol üzerindeki okları, levhaları ve görevli yönlendirmelerini izleyin.</p>
<h2>İlk gece araç kullanmak istemezseniz?</h2>
<p>Uçuşunuz geç saatlere kalıyorsa <a href="/haber/ercan-havalimani-otobus-saatleri-kibhas">Ercan’dan KIBHAS seferlerine</a> bakın. Valizleri alacağınız saati ve otobüsün son durağından konaklayacağınız yere nasıl gideceğinizi de hesaba katın.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/transportation/">Visit North Cyprus, ulaşım ve trafik yönü</a> · <a href="https://www.visitcyprus.com/useful-info/transportation/">Visit Cyprus, araç kiralama ve trafik bilgileri</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kibrista-gun-batimi-izlemek-icin-7-sakin-nokta",
    title: "Kıbrıs’ta gün batımı için yedi farklı manzara",
    excerpt: "Baf’ta Faros, Girne’de liman, Mağusa’da surlar. Güneşi ufukta yakalamakla akşam ışığını fotoğraflamak için seçilecek yerler neden farklı?",
    category: "Gezi",
    published_at: "2026-08-12T17:30:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    original_source_url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/faros-beach-pafos-paphos-blue-flag/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Güneşin denize değdiği anı görmek istiyorsanız önce batı yönündeki ufka bakın. Amacınız son ışığın taş duvarlara ya da teknelere vurduğu bir fotoğrafsa güneşi arkanıza almak da işe yarar. Ada çevresinde aynı saat, yedi ayrı kadraj demek.</p>
<h2>Deniz mi, akşam ışığı mı?</h2>
<ol>
<li><strong>Baf, Faros Plajı.</strong> Kentin batı ucundaki kıyıda önce batış yönünün açık olduğu bir yer arayın. Dalgalar için kıyıdan pay bırakın.</li>
<li><strong>Girne, Eski Liman.</strong> Teknelerin direkleri arasındaki boşluğu seçin. Güneş kadraja girmese de suya düşen rengi izleyebilirsiniz.</li>
<li><strong>Mağusa, Namık Kemal Meydanı.</strong> Batıya bakan cami cephesinin üzerindeki ışığı takip edin.</li>
<li><strong>Mağusa, Kara Kapısı.</strong> Surun dibinden ve gerisinden iki kare çekip gölgeleri karşılaştırın.</li>
<li><strong>Lefkoşa, Büyük Han.</strong> Ziyarete açıkken kemerlerin avluya düşen gölgesine bakın. Burada ufku göremezsiniz.</li>
<li><strong>Karaman.</strong> Yamaç sokaklarında çatılar arasındaki gökyüzünü çerçeveleyin.</li>
<li><strong>Lapta.</strong> Köy merkezinde dağ silüetini, kıyıda denizin rengini öne alın.</li>
</ol>
<h2>Ne zaman yola çıkmalı?</h2>
<p><a href="/gun-batimi">Kuzey Kıbrıs’ta şehir bazında gün batımı saatine</a> bakın. Dağın, bir binanın ya da surların arkasında ışık daha erken kesilebilir. Seyir noktanıza yarım saat önce varmayı hedefleyin. <a href="/haber/girne-sakli-koyleri">Karaman ve Lapta gezisinde</a> dönüş yolunu da aydınlıkken belirleyin.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/faros-beach-pafos-paphos-blue-flag/">Visit Cyprus, Baf Faros Plajı</a> · <a href="https://www.visitncy.com/discover/lala-mustafa-pasha-mosque/">Visit North Cyprus, Lala Mustafa Paşa Camisi</a> · <a href="https://www.visitncy.com/discover/kyrenia-harbour/">Girne Limanı</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kibris-kedileri-adanin-gorunmez-ev-sahipleri",
    title: "Kıbrıs’ta sokakta yavru kedi bulunca ne yapmalı?",
    excerpt: "Yavru kedinin annesini beklerken nelere dikkat edilir? Girne’de belediyeye bildirim için adres, konum ve iletişim bilgileri.",
    category: "Kültür",
    published_at: "2026-08-11T14:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
    original_source_url: "https://www.aspca.org/helping-people-pets/i-found-kittens-what-do-i-do",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Bir apartman girişinde tek başına duran yavru kedinin annesi yiyecek arıyor ya da siz yakındayken saklanıyor olabilir. Yavru güvenli bir yerdeyse uzaktan gözlemleyin. Yaralanma veya acil tehlike varsa beklemeden veterinerden yardım isteyin.</p>
<h2>Mahallede ilk kime sormalı?</h2>
<p>Önce yakındaki esnafa veya apartmanda düzenli olarak mama bırakan birine aynı yerde başka yavru görüp görmediğini sorun. Yavruyu ilk fark ettiğiniz saati yazın. Sonraki gözlemi başkası yapacaksa bu bilgiyi paylaşın. Annenin döneceği noktada kalabalık oluşturmayın.</p>
<h2>Girne’de belediyeye ne bildirilir?</h2>
<p>Girne Belediyesi genel iletişim için <strong>0392 650 01 00</strong> ve Alo 185’i yayımlıyor. Bunlar belediyenin genel hatları. Veteriner acil hattı veya her ihbara taşıma hizmeti sözü olarak düşünmeyin.</p>
<ul><li>Mahalle ve sokakla birlikte en yakın kapı numarasını verin.</li><li>Konumun hangi tarafında olduğunu söyleyin. Bir otoparkın iki kapısı olabilir.</li><li>Kaç yavru gördüğünüzü, saatini ve yakınındaki somut tehlikeyi aktarın.</li><li>Başka biri de yardım istediyse aynı olay için daha önce kiminle konuşulduğunu ekleyin.</li></ul>
<h2>Düzenli su bırakanlar için</h2>
<p>Kabı araçların geçtiği yerden uzağa koyun. Suyu kimin yenileyeceğini ve çevreyi kimin temizleyeceğini komşularla kararlaştırın. <a href="/guncel/hava-durumu">Hava tahmininde</a> sıcaklık artıyorsa gün içinde bir kontrol daha planlayın.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.aspca.org/helping-people-pets/i-found-kittens-what-do-i-do">ASPCA, dışarıda bulunan yavru kediler için karar rehberi</a> · <a href="https://www.girnebelediyesi.com/iletisim/">Girne Belediyesi, resmî iletişim bilgileri</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "yagmurlu-bir-kibris-gununde-yapilacak-9-sey",
    title: "Kıbrıs’ta yağmurlu bir gün için evde ve dışarıda 9 fikir",
    excerpt: "Lefkoşa’da iki kapalı durak, Girne’de bir müze ve evden çıkmadan yapılacak altı şey. Yağışa göre plan değiştirmek isteyenler için öneriler.",
    category: "Eğlence",
    published_at: "2026-08-10T10:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0",
    original_source_url: "https://www.visitncy.com/discover/dervis-pasha-mansion/",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Lefkoşa’da çarşıya çıktıysanız Bandabuliya’ya, Arabahmet tarafındaysanız Derviş Paşa Konağı’na bakın. Sağanak yüzünden evden çıkmayı ertelediyseniz aynı günü kahve denemesine, aile oyununa ya da bir sonraki geziyi hazırlamaya ayırabilirsiniz.</p>
<h2>Yol açıksa hangi kapalı durak seçilir?</h2>
<ol><li><strong>Bandabuliya.</strong> Kapalı pazarda bir ürün seçip hangi yemekte kullanıldığını ve nasıl saklandığını sorun.</li>
<li><strong>Derviş Paşa Konağı.</strong> Arabahmet’teki etnografya müzesinin odalarında kendi evinizde hâlâ kullanılan bir eşyanın eski hâlini arayın.</li>
<li><strong>Girne Kalesi.</strong> Batık Gemi Müzesi’nde ahşap gövde kadar geminin taşıdığı yüke de bakın.</li></ol>
<p>Duraklar arasındaki yürüyüşler açık havada. <a href="/guncel/hava-durumu">Bulunduğunuz ilçenin hava tahminine</a>, yerel uyarılara ve ziyaret saatlerine bakıp tek bir durak seçin.</p>
<h2>Evden çıkmadan ne yapılır?</h2>
<ol start="4"><li>Aynı fincan ölçüsüyle iki farklı kavrumda <a href="/haber/kibris-kahvesi-kulturu">Kıbrıs kahvesi</a> deneyin.</li>
<li>Bir dilim hellimi soğuk, bir dilimini kızarmış tadın.</li>
<li><a href="/quiz/kibrislica">Kıbrıs kelime oyununda</a> sırayla aynı soruya cevap verin.</li>
<li>Ailece aynı nesneye verilen farklı isimleri küçük bir sözlüğe yazın.</li>
<li><a href="/haber/kibris-demiryolu-duraklari-haritasi">Eski demiryolu haritasından</a> yaşadığınız yere en yakın istasyonu bulun.</li>
<li>Bir tavla turnuvası kurun. Herkese birer rövanş hakkı verin.</li></ol>

<h2>Kaynaklar</h2>
<p><a href="https://www.visitncy.com/discover/dervis-pasha-mansion/">Visit North Cyprus, Derviş Paşa Konağı</a> · <a href="https://www.visitncy.com/discover/bandabulya-nicosia/">Bandabuliya</a> · <a href="https://www.visitncy.com/discover/kyrenia-castle-shipwreck-museum/">Girne Kalesi ve Batık Gemi Müzesi</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "ada-zamanina-alistiginizi-gosteren-11-isaret",
    title: "Ada zamanına alıştığınızı gösteren 11 işaret",
    excerpt: "Kahve için çıktığınız evden elinizde bir torba limonla dönüyor musunuz? Kıbrıs’ta saate bakmadan günü ölçmenin 11 eğlenceli yolu.",
    category: "Eğlence",
    published_at: "2026-08-09T16:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1501139083538-0139583c060f",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Çarşıya bir kahve içmeye çıkıp eve bir torba limonla döndüyseniz ilk puan sizin. Kalan on işareti de sayın. Bu küçük mizah listesinin tek kuralı var. Kendinize değil de yanınızdakine gülerseniz puan ona yazılır.</p>
<h2>Evden çıkış hesabı</h2>
<ol>
<li>Kahveye gidip limonla dönersiniz. Torbayı kimin verdiğini evdekiler sormadan bilir.</li>
<li>Randevuya kaç dakika kaldığını hesaplarken çarşıda karşınıza çıkacak tanıdıklara da pay bırakırsınız.</li>
<li>Arabanızı kapıya kadar götürmektense iki sokak gerideki gölgeye bırakırsınız.</li>
<li>Adresi tarif ederken dükkânın şimdiki adını bulamaz, eski adını bir çırpıda söylersiniz.</li>
<li>Girne’ye ne zaman varacağınız sorulur. Cevabınızda saat geçmez, hangi yoldan gittiğiniz geçer.</li>
</ol>
<h2>Sofrada saat kaç?</h2>
<ol start="6">
<li>Karpuzu kestikten sonra ilk aradığınız şey hellimdir.</li>
<li>Kahveyi kaç şekerli içtiğinizi unutan arkadaşınızı, doğum gününüzü unutandan daha zor affedersiniz.</li>
<li>Bir kahve daha içmeye vaktiniz yoktur. Cezve ocağa konunca bulunur.</li>
<li>Masada hesabı kimin ödeyeceği belli olana kadar karşı masayla da tanışırsınız.</li>
<li>İlk “hade” masada söylenir. Sonuncusu arabanın camından.</li>
<li>On bir maddeyi bitirince puanınızı unutup limonları kimin verdiğini düşünmeye başlarsınız.</li>
</ol>
<p>Bu kez cevabı belli bir oyun isterseniz <a href="/quiz/kibrislica">Kıbrıslıca kelime sınavına</a> geçin. Kahve molasında denemek için <a href="/haber/kibris-agzinda-gunluk-hayati-kurtaran-15-ifade">15 kelime ve deyim</a> de hazır.</p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "koy-panayirina-ilk-kez-gidecekler-icin-rehber",
    title: "Kıbrıs’ta panayıra giderken program nasıl okunur?",
    excerpt: "Çarşının açılışıyla rehberli turun buluşması ayrı saatlerde olabilir. Lefke Hurma Festivali örneğiyle tezgâh, gezi ve sahne planı.",
    category: "Kültür",
    published_at: "2026-08-08T12:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1506157786151-b8491531f063",
    original_source_url: "https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/15442",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Panayır afişinde sabah dokuz buçuk yazması, rehberli yürüyüşün de o saatte başlayacağı anlamına gelmiyor. Kıbrıs’ta bir festivale özellikle tur, çocuk atölyesi veya konser için gidecekseniz ilk bakacağınız satır o etkinliğin buluşma yeri ve saati olsun.</p>
<h2>Lefke örneğinde hangi saat neyi anlatıyor?</h2>
<p>8 Kasım 2026 için duyurulan 17. Lefke Hurma Festivali’nin çarşı programı 09.30–17.30 arasındaydı. Tezgâhlar, halk dansları ve konserlere ek olarak rehberli bir şehir turu da duyurulmuştu. <a href="/haber/lefke-hurma-festivali-8-kasim">Arşivdeki Lefke programı</a> geçmiş bir etkinliğe ait. Yeni bir tarih arıyorsanız <a href="/etkinlikler">güncel takvimdeki</a> yılı ve organizatörün son açıklamasını kontrol edin.</p>
<h2>Yanınıza ne almalı?</h2>
<p>Yürüyüşe katılacaksanız ağır kavanozları turun sonuna bırakın. Küçük banknot, su ve bez çanta iş görür. Çocukla gidiyorsanız kalabalıkta kolay tarif edilecek sabit bir buluşma noktası seçin. Sahne kalabalıklaştığında bir tezgâhı yeniden bulmak zorlaşabilir.</p>
<h2>Üreticiye ne sormalı?</h2>
<p>Hurmada hangi türün hemen yenmeye, hangisinin beklemeye uygun olduğunu sorun. Macun alıyorsanız kavanozu açtıktan sonra nerede saklayacağınızı öğrenin. Bir el işini hediye edecekseniz ustanın adını, kullandığı tekniği ve bakım önerisini bir karta yazıp pakete ekleyin.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.radyoguven.gov.ct.tr/Sayfa/HaberDetay/15442">Radyo Güven, 4 Kasım 2026 tarihli Lefke Hurma Festivali duyurusu</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "kibris-el-isleri-lefkara-sepet-ve-oruculuk",
    title: "Lefkara işiyle Lapta işi nasıl ayırt edilir?",
    excerpt: "Kumaştaki açıklıklara, renkli ipliğe ve kenar dikişine bakın. Lefkara danteli, Lapta hesap işi ve bitki örücülüğünü ayırt etmek için ipuçları.",
    category: "Kültür",
    published_at: "2026-08-07T11:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b",
    original_source_url: "https://ich.unesco.org/en/RL/lefkara-laces-or-lefkaritika-00255",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>İki işlemeli örtüyü yan yana koyun. Birinde kumaşın içinden küçük parçalar çıkarılmış, öbüründe renkli ipliklerle sayılarak işlenmiş bir desen var. İlki Lefkara işini, ikincisi Lapta’nın hesap işini tanımak için birer ipucu. Kesin bilgi için işlemeyi yapan kişiye hangi tekniği kullandığını sorun.</p>
<h2>Lefkara işinin neresine bakmalı?</h2>
<p>UNESCO’nun 2009’da listeye aldığı Lefkara geleneğinde kumaştan iplik çekilerek yapılan dikişler, kesilerek açılmış alanlar, dolgu ve iğneyle işlenen kenarlar bir araya geliyor. Desenin ortasındaki boşluğu izleyin. Kenarını saran ipliğin nerede dolguya, nerede başka bir açık bölüme geçtiğine bakın.</p>
<h2>Lapta’da neyin hesabı tutuluyor?</h2>
<p>Hesap işinde kasnağa gerilen ketenin iplikleri tek tek sayılıyor. Visit North Cyprus’un tarifinde motifin dış çizgisi koyu renkli ipekle işleniyor. Yakından bakarken önce aynı motifin kaç kere tekrarlandığını, sonra iki tekrar arasındaki aralığı inceleyin.</p>
<h2>Sepet alırken ne sorulur?</h2>
<p>Bitki örücülüğünde sap, yaprak veya ince dal kullanılabiliyor. Bazen malzeme olduğu gibi, bazen ince şeritlere ayrılarak örülüyor. Tabanın düz durup durmadığına, taşıma sapının gövdeye bağlandığı yere ve uçların nasıl kapatıldığına bakın. Temizlik için hangi yöntemin uygun olduğunu ustadan öğrenin.</p>
<p>Lefkoşa’da örnekleri görmek için <a href="/haber/lefkosada-bir-gun-surlarici-rotasi">Büyük Han’ı yürüyüşünüze ekleyin</a>. Ürünün satıldığı yer ile işlendiği köy aynı olmayabilir.</p>

<h2>Kaynaklar</h2>
<p><a href="https://ich.unesco.org/en/RL/lefkara-laces-or-lefkaritika-00255">UNESCO, Lefkara danteli ve uygulama videosu</a> · <a href="https://www.visitncy.com/discover/traditional-handicrafts/">Visit North Cyprus, hesap işi ve bitki örücülüğü</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
  editorial({
    slug: "adada-suyu-korumak-icin-10-pratik-aliskanlik",
    title: "Evde su tüketimi nasıl ölçülür? 10 pratik adım",
    excerpt: "Su deposu dolarken sayaç hareketini nasıl yorumlamalı? İki saatlik kaçak kontrolü ve faturadan günlük litre hesabı için örnekler.",
    category: "Yaşam",
    published_at: "2026-08-06T09:00:00+03:00",
    cover_image: "https://images.unsplash.com/photo-1538300342682-cf57afb97285",
    original_source_url: "https://www.epa.gov/watersense/fix-leak-week",
    updated_at: "2026-12-19T15:53:23Z",
    content: `
<p>Musluklar kapalı ama sayaç dönüyor. Evinizin su deposu o sırada doluyorsa bu hareketi hemen kaçak saymayın. Önce otomatik su alan sistemlerin işini bitirmesini bekleyin. Ardından su kullanılmayacak iki saat seçin.</p>
<h2>Sayaçtan başlayıp bahçeye kadar nereye bakmalı?</h2>
<ol><li><strong>Kaçağı görünür kılın.</strong> İki saatin başında ve sonunda endeksi fotoğraflayın. Hiç su kullanılmadığı hâlde değişiyorsa tesisatçıya danışın.</li><li><strong>Duş süresini ölçün.</strong> Bir sonraki duşta aynı süreyi bir dakika kısaltmayı deneyin.</li><li><strong>Musluğu sürekli açık bırakmayın.</strong> Diş fırçalama ve tıraş sırasında kapatın.</li><li><strong>Makineyi tam dolu çalıştırın.</strong> Bulaşık ve çamaşırda uygun ekonomi programını seçin.</li><li><strong>Sebze yıkama suyunu değerlendirin.</strong> Tuz veya deterjan içermiyorsa bitkilere kullanın.</li><li><strong>Sabah erken sulayın.</strong> Buharlaşmayı azaltır; bitkinin ihtiyacını toprağı kontrol ederek belirleyin.</li><li><strong>Yerel ve dayanıklı bitki seçin.</strong> Sürekli yoğun sulama isteyen peyzajdan kaçının.</li><li><strong>Aracı hortumla uzun süre yıkamayın.</strong> Kova veya kontrollü basınç kullanın.</li><li><strong>Rezervuar ve perlatörleri kontrol edin.</strong> Küçük ekipman değişiklikleri sürekli tüketimi azaltabilir.</li><li><strong>Aylık tüketimi kaydedin.</strong> Tasarruf ancak ölçüldüğünde kalıcı alışkanlığa dönüşür.</li></ol>
<h2>Faturadaki metreküpü nasıl karşılaştırmalı?</h2>
<p>Faturadaki tüketimi litreye çevirmek için metreküpü binle çarpın. Örneğin 30 günde 9 metreküp harcayan bir ev günde ortalama 300 litre kullanmış olur. Sonraki okuma 35 gün sonra yapılır ve 10,5 metreküp görünürse günlük tüketim yine 300 litredir.</p>
<p>Ortak sayaç varsa bu hesap tek dairenin tüketimini vermez. Bahçenin, apartman deposunun ve dairelerin hangi sayaçtan beslendiğini yönetime sorun. Yeni taşınıyorsanız <a href="/haber/kuzey-kibrista-ev-kiralarken-kontrol-listesi">ev teslimi listenize</a> su sayacının ilk değerini de ekleyin.</p>

<h2>Kaynaklar</h2>
<p><a href="https://www.epa.gov/watersense/fix-leak-week">ABD Çevre Koruma Ajansı WaterSense, iki saatlik sayaç kontrolü</a></p>
<p><em>Kapak fotoğrafı temsilidir (Unsplash).</em></p>
    `,
  }),
];
