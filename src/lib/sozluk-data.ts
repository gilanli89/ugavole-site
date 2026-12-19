import { dictionarySources as source } from "./sozluk-sources";

export type SozlukEntry = {
  id: number | string;
  kibrisca: string;
  aliases?: string[];
  anlam: string;
  cumle: string;
  kategori: "günlük" | "argo" | "deyim" | "anlam farkı" | "ünlem" | "yemek" | "kültür" | "sevgi" | "doğa" | "alet" | "araç" | "mekan";
  emoji: string;
  zorluk: "kolay" | "orta" | "zor";
  source?: "curated" | "community";
  references?: { label: string; url: string }[];
};

export const sozlukData: SozlukEntry[] = [
  // ── Mevcut kelimeler ──────────────────────────────────────────
  { id: 1, kibrisca: "Aya", anlam: "Şaşkınlık ya da hayıflanma bildiren ünlem", cumle: "Aya, sen bunu ne zaman öğrendin?", kategori: "ünlem", emoji: "😲", zorluk: "kolay" },
  { id: 2, kibrisca: "Marafoncu", anlam: "Uzun uzun konuşan, sözü uzatan kişi", cumle: "Otobüs geldi geçti, bizim marafoncu hâlâ ilk gününü anlatıyor.", kategori: "günlük", emoji: "🗣️", zorluk: "kolay" },
  { id: 3, kibrisca: "Palabre", anlam: "Boş laf, sonuçsuz konuşma", cumle: "Palabreyi bırak da işe nereden başlayalım, onu söyle.", kategori: "günlük", emoji: "💬", zorluk: "kolay" },
  { id: 4, kibrisca: "Zımbırdak", anlam: "Yaramaz, haylaz çocuk", cumle: "Bizim zımbırdak yine ayakkabıları saklamış.", kategori: "günlük", emoji: "👦", zorluk: "orta" },
  { id: 5, kibrisca: "Şallambur", anlam: "Sarkık, sarkan, düzensiz şey", cumle: "Çantanın sapı kopunca bir yanı şallambur kaldı.", kategori: "günlük", emoji: "👜", zorluk: "orta" },
  { id: 6, kibrisca: "Gıtır", anlam: "Git (kaba/argo)", cumle: "Bana ‘gıtır’ deyip kapıyı kapattı.", kategori: "argo", emoji: "👋", zorluk: "kolay" },
  { id: 7, kibrisca: "Yüksek", anlam: "Sarhoş", cumle: "Düğünden dönerken biraz yüksekti, taksi çağırdık.", kategori: "argo", emoji: "🍺", zorluk: "orta" },
  { id: 8, kibrisca: "Pişman olmak", anlam: "Bir şeyden bıkmak, usanmak", cumle: "Her sabah aynı sırada beklemekten pişman oldum.", kategori: "anlam farkı",emoji: "😤", zorluk: "zor" },
  { id: 9, kibrisca: "Maşallah", anlam: "Bir durumun derecesini vurgulamak için de söylenir", cumle: "Maşallah yorulduk, bütün avluyu bir günde temizledik.", kategori: "anlam farkı",emoji: "🤲", zorluk: "zor" },
  { id: 10, kibrisca: "Gavur", anlam: "Gayrimüslimler için kullanılan, Kıbrıslı Rumlara yöneltildiğinde aşağılayıcı olabilen söz", cumle: "Eski metindeki ‘gavur’ sözü kimin için kullanılmış?", kategori: "argo", emoji: "💬", zorluk: "orta" },
  { id: 11, kibrisca: "Hışt", anlam: "Birinin dikkatini çekmek için çıkarılan ses", cumle: "Hışt, buradayım, bu tarafa bak!", kategori: "ünlem", emoji: "🤫", zorluk: "kolay" },
  { id: 12, kibrisca: "Zart", anlam: "Doğrudan, birdenbire", cumle: "Meseleyi zart diye yüzüne söyledi.", kategori: "günlük", emoji: "💥", zorluk: "kolay" },
  { id: 13, kibrisca: "Kömbeli", anlam: "Kıbrıs usulü içli hamur işi", cumle: "Nene kömbeli yaptı bugün.", kategori: "yemek", emoji: "🥟", zorluk: "orta" },
  { id: 14, kibrisca: "Hellim", aliases: ["Halloumi"], anlam: "Dilimlenip ızgarada da pişirilebilen geleneksel Kıbrıs peyniri", cumle: "Hellimi dilimle, yarısını ızgaraya ayıralım.", kategori: "yemek", emoji: "🧀", zorluk: "kolay", references: [source.food(12)] },
  { id: 15, kibrisca: "Molehiya", aliases: ["Molohiya"], anlam: "Yaprakları taze veya kurutulmuş olarak pişirilen bitki ve bu yapraklarla yapılan etli yemek", cumle: "Yazdan kuruttuğumuz molehiyayla akşama yemek yaptık.", kategori: "yemek", emoji: "🥬", zorluk: "orta", references: [source.food(12)] },
  { id: 16, kibrisca: "Şeker Bayramı", anlam: "Ramazan Bayramı", cumle: "Şeker Bayramı’nda önce ninemi ziyaret ettik.", kategori: "kültür", emoji: "🎉", zorluk: "kolay" },
  { id: 17, kibrisca: "Muhtarlık", anlam: "Mahalle ya da köy muhtarının görev yaptığı yer", cumle: "Muhtarlığın önündeki bankta buluşalım.", kategori: "kültür", emoji: "🏛️", zorluk: "orta" },
  { id: 18, kibrisca: "Tamam mı tamam", anlam: "Anlaşmaya varıldığını belirten söz", cumle: "Yarın sekizde kapıdayım. Tamam mı tamam!", kategori: "günlük", emoji: "👍", zorluk: "kolay" },
  { id: 19, kibrisca: "Paşa", anlam: "Çocuğa sevgiyle seslenirken kullanılan söz", cumle: "Paşam, ayakkabılarını kendin mi bağladın?", kategori: "sevgi", emoji: "👑", zorluk: "kolay" },
  { id: 20, kibrisca: "Bezirganlık", anlam: "Cimrilik, pintilik", cumle: "O kadar bezirganlık yapma, bir kahve ısmarla.", kategori: "günlük", emoji: "💰", zorluk: "zor" },

  // ── A ────────────────────────────────────────────────────────
  { id: 21, kibrisca: "Agsona", anlam: "Dingil", cumle: "Usta, arabanın arka agsonasına baktı.", kategori: "araç", emoji: "⚙️", zorluk: "zor" },
  { id: 22, kibrisca: "Alina", aliases: ["Galina"], anlam: "Dişi hindi", cumle: "Alina avluda yavrularıyla dolaşıyor.", kategori: "doğa", emoji: "🦃", zorluk: "orta", references: [source.animals(7)] },
  { id: 23, kibrisca: "Alizavra", anlam: "Kertenkele", cumle: "Taşı kaldırınca bir alizavra duvarın arkasına kaçtı.", kategori: "doğa", emoji: "🦎", zorluk: "zor", references: [source.animals(13)] },
  { id: 24, kibrisca: "Argaci",          anlam: "Küçük su yolu, dere",                          cumle: "Argacinin yanında otururduk yazın.",                  kategori: "doğa",       emoji: "💧", zorluk: "zor"   },
  { id: 25, kibrisca: "Ariya", anlam: "Matkap", cumle: "Ariyayı getir de raf için iki delik açalım.", kategori: "alet", emoji: "🔩", zorluk: "orta" },
  { id: 26, kibrisca: "Arsanafiligo", aliases: ["Arsenofiligo"], anlam: "Eski ağız derlemelerinde interseks bireyler için kaydedilmiş, bugün incitici olabilen söz", cumle: "Derlemede ‘arsanafiligo’ sözüne rastladım.", kategori: "günlük", emoji: "💬", zorluk: "zor" },
  { id: 27, kibrisca: "Asvalya", aliases: ["Asfalya"], anlam: "Sigorta", cumle: "Arabayı almadan önce asvalyanın ne zaman bittiğine baktım.", kategori: "günlük", emoji: "🔒", zorluk: "orta", references: [source.press(123)] },
  { id: 28, kibrisca: "Avlu", anlam: "Bahçe, açık alan", cumle: "Yaz akşamları sofrayı avluya kurardık.", kategori: "mekan", emoji: "🌿", zorluk: "kolay", references: [source.culture] },
  { id: 29, kibrisca: "Ayrelli", aliases: ["Airelli"], anlam: "Kıbrıs’ta yetişen yabani kuşkonmaz", cumle: "Ayrelliyi tavada çevirdik, üstüne iki yumurta kırdık.", kategori: "yemek", emoji: "🌱", zorluk: "zor", references: [source.food(5)] },

  // ── B ────────────────────────────────────────────────────────
  { id: 30, kibrisca: "Babavura", anlam: "Uğur böceği", cumle: "Babavura parmağımdan uçup gülün yaprağına kondu.", kategori: "doğa", emoji: "🐞", zorluk: "kolay", references: [source.animals(16)] },
  { id: 31, kibrisca: "Babuç", aliases: ["Babiç"], anlam: "Pabuç, ayakkabı", cumle: "Çamurlu babuçları kapının önüne bıraktım.", kategori: "günlük", emoji: "👟", zorluk: "kolay", references: [source.culture] },
  { id: 32, kibrisca: "Babutsa", anlam: "Dikenli incir kaktüsünün yenilen meyvesi", cumle: "Babutsaları soyup soğusun diye dolaba koyduk.", kategori: "yemek", emoji: "🌵", zorluk: "orta", references: [source.food(11)] },
  { id: 33, kibrisca: "Bango", anlam: "Dükkânda veya pazarda kullanılan tezgâh", cumle: "Pazarcı son iki limonu da bangonun üstüne koydu.", kategori: "mekan", emoji: "🪧", zorluk: "orta" },
  { id: 34, kibrisca: "Bandofla", anlam: "Terlik", cumle: "Bandoflalarımı kim sedirin altına itti?", kategori: "günlük", emoji: "🩴", zorluk: "kolay", references: [source.words(19)] },
  { id: 35, kibrisca: "Badadez", anlam: "Patates", cumle: "Fırındaki badadezlerin kenarı kızarmaya başladı.", kategori: "yemek", emoji: "🥔", zorluk: "kolay", references: [source.culture] },
  { id: 36, kibrisca: "Barra", anlam: "Birini başından savarken söylenen, çekip gitmesini isteyen kaba söz", cumle: "‘Hade barra’ deyince oturmamızı istemediğini anladık.", kategori: "argo", emoji: "🪵", zorluk: "orta", references: [source.press(125)] },
  { id: 37, kibrisca: "Basadembo", aliases: ["Pasedembo"], anlam: "Kavrulmuş kabak çekirdeği", cumle: "Filmi açmadan basademboyu iki kâseye paylaştırdık.", kategori: "yemek", emoji: "🌰", zorluk: "orta", references: [source.press(125)] },
  { id: 38, kibrisca: "Bandabulya", aliases: ["Bandabuliya"], anlam: "Lefkoşa ve Mağusa’daki belediye çarşılarına verilen ad", cumle: "Sabah Bandabulya’dan domadez aldık, öğlene salata hazır.", kategori: "mekan", emoji: "🏪", zorluk: "orta", references: [source.culture, source.press(124)] },
  { id: 39, kibrisca: "Basbalya", anlam: "Tokat, şaplak", cumle: "Perde arkasında iki tahta birbirine vurulunca basbalya sesi çıktı.", kategori: "günlük", emoji: "👊", zorluk: "kolay", references: [source.slang(3)] },
  { id: 40, kibrisca: "Basdiş", aliases: ["Bastiş"], anlam: "Düğünlerde de ikram edilen, yumurta akıyla yapılan bademli, fındıklı ya da Hindistan cevizli kurabiye", cumle: "Nikâh çıkışında bademli basdiş ikram ettiler.", kategori: "yemek", emoji: "🍪", zorluk: "zor", references: [source.food(11)] },
  { id: 41, kibrisca: "Batsali", anlam: "Benekli yılan için kullanılan yöresel ad", cumle: "Masalda bahçenin taş duvarında bir batsali görünüyor.", kategori: "doğa", emoji: "🐍", zorluk: "zor", references: [source.animals(11)] },
  { id: 42, kibrisca: "Bavuri", anlam: "Matara, küçük bidon", cumle: "Yürüyüşe çıkmadan bavuriyi suyla doldurdum.", kategori: "alet", emoji: "🫙", zorluk: "orta" },
  { id: 43, kibrisca: "Bas", anlam: "Otobüs", cumle: "İlk bası kaçırınca durakta yarım saat bekledim.", kategori: "araç", emoji: "🚌", zorluk: "kolay", references: [source.culture] },
  { id: 44, kibrisca: "Bariya", aliases: ["Bareya"], anlam: "Arkadaş grubu, takım", cumle: "Bütün bariya bir masaya nasıl sığacak?", kategori: "günlük", emoji: "👥", zorluk: "orta", references: [source.slang(3)] },
  { id: 45, kibrisca: "Belesbit", anlam: "Bisiklet", cumle: "Belesbitin lastiği inmiş, pompayı gördün mü?", kategori: "araç", emoji: "🚲", zorluk: "kolay", references: [source.culture] },
  { id: 46, kibrisca: "Belo", anlam: "Köpek", cumle: "Belo kapıda kuyruğunu sallayıp durdu.", kategori: "doğa", emoji: "🐕", zorluk: "kolay", references: [source.culture] },
  { id: 47, kibrisca: "Beytambal galsın",anlam: "Kızgınlıkla söylenen “eksik kalsın” sözü", cumle: "İki saat daha bekleyeceksek beytambal galsın o indirim!", kategori: "deyim", emoji: "😤", zorluk: "zor", references: [source.culture] },
  { id: 48, kibrisca: "Betsi", anlam: "Yassı sünger veya emici bez", cumle: "Tezgâha dökülen suyu betsiyle aldım.", kategori: "alet", emoji: "🧽", zorluk: "zor" },
  { id: 49, kibrisca: "Bitda", anlam: "Börek", cumle: "Bitda fırından yeni çıktı, kesmeden biraz bekleyelim.", kategori: "yemek", emoji: "🥟", zorluk: "kolay", references: [source.culture] },
  { id: 50, kibrisca: "Birceğez", anlam: "Bir tane, sadece bir", cumle: "Sepette birceğez limon kalmış, onu da salataya ayırdım.", kategori: "günlük", emoji: "1️⃣", zorluk: "orta", references: [source.culture] },
  { id: 51, kibrisca: "Biddaga", aliases: ["Bittaga"], anlam: "Yayvan, geniş ve yassı", cumle: "Börek için kenarı alçak, biddaga bir tepsi arıyorum.", kategori: "günlük", emoji: "📐", zorluk: "zor", references: [source.press(126)] },
  { id: 52, kibrisca: "Boru", anlam: "Korna", cumle: "Kapının önünde boruya basacağına beni ara.", kategori: "araç", emoji: "📯", zorluk: "kolay", references: [source.culture] },
  { id: 53, kibrisca: "Bodiri", anlam: "Küçük içki bardağı, ayrıca kısa boylu kimse için kullanılan argo söz", cumle: "Tepside iki bodiri, bir de sürahi vardı.", kategori: "günlük", emoji: "🥃", zorluk: "orta", references: [source.slang(4), source.press(127)] },
  { id: 54, kibrisca: "Bondoboksi", anlam: "Kısa boylu birini anlatan, küçümseyici olabilen argo söz", cumle: "Fotoğraftakine ‘bondoboksi’ deyince boyundan söz ettiğini anladım.", kategori: "argo", emoji: "👤", zorluk: "orta", references: [source.slang(4)] },
  { id: 55, kibrisca: "Bögün", anlam: "Bugün", cumle: "Pazara bögün mü gidelim, yarın mı?", kategori: "günlük", emoji: "📅", zorluk: "kolay" },
  { id: 56, kibrisca: "Bögüce", anlam: "Bu gece", cumle: "Bögüce misafir gelecek, iki sandalye daha getirelim.", kategori: "günlük", emoji: "🌙", zorluk: "kolay" },
  { id: 57, kibrisca: "Buncaçcık", anlam: "Minicik, çok küçük", cumle: "Buncaçcık bir saksıdan koca bir fesleğen çıktı.", kategori: "günlük", emoji: "🤏", zorluk: "orta", references: [source.culture] },
  { id: 58, kibrisca: "Bullez", anlam: "Kolokasın ana yumrusunun çevresinde gelişen, pişirilerek yenen küçük yumrular", cumle: "Bullezleri küçük patateslerle birlikte kızarttık.", kategori: "yemek", emoji: "🥔", zorluk: "zor", references: [source.food(11)] },
  { id: 59, kibrisca: "Bulli", anlam: "Piliç, tavuk", cumle: "Bulli pişince suyunu makarna için ayır.", kategori: "yemek", emoji: "🍗", zorluk: "kolay", references: [source.press(128)] },
  { id: 60, kibrisca: "Bullim", anlam: "Yakın birine “canım” diye seslenirken kullanılan söz", cumle: "Bullim, sen de otur, kahven soğuyacak.", kategori: "sevgi", emoji: "💛", zorluk: "kolay", references: [source.slang(4)] },
  { id: 61, kibrisca: "Bullo",           anlam: "Kuş (genel)",                                  cumle: "Sabah bullo sesleriyle uyandım.",                     kategori: "doğa",       emoji: "🐦", zorluk: "kolay" },
  { id: 62, kibrisca: "Buraşda",         anlam: "Burada",                                       cumle: "Buraşda dur, ben geliyorum.",                         kategori: "günlük",     emoji: "📍", zorluk: "kolay" },

  // ── C ────────────────────────────────────────────────────────
  { id: 63, kibrisca: "Cira", anlam: "Rum Kıbrıslı kadın", cumle: "Öyküdeki komşuya neden ‘cira’ diyorlar?", kategori: "kültür", emoji: "👩", zorluk: "orta" },
  { id: 64, kibrisca: "Cirilenmek", anlam: "Yuvarlanmak", cumle: "Portakal elimden kayıp yokuş aşağı cirilendi.", kategori: "günlük", emoji: "🔄", zorluk: "orta", references: [source.culture] },
  { id: 65, kibrisca: "Cigla", aliases: ["Cikla"], anlam: "Ardıçkuşu", cumle: "Bahçedeki zeytin ağacına bir cigla kondu.", kategori: "doğa", emoji: "🐦", zorluk: "zor", references: [source.animals(10)] },
  { id: 66, kibrisca: "Cizro", aliases: ["Zirziro"], anlam: "Ağustos böceği",                   cumle: "Yazın cizrolar hiç susmaz.",                          kategori: "doğa",       emoji: "🦗", zorluk: "orta"  },

  // ── Ç ────────────────────────────────────────────────────────
  { id: 67, kibrisca: "Çakizdez", aliases: ["Çakistes"], anlam: "Kırma yeşil zeytin", cumle: "Kahvaltı için çakizdezleri sarımsak ve limonla hazırladım.", kategori: "yemek", emoji: "🫒", zorluk: "orta", references: [source.food(11)] },

  // ── D ────────────────────────────────────────────────────────
  { id: 68, kibrisca: "Darı", anlam: "Mısır", cumle: "Pazardan aldığımız darı tencerede kaynıyor.", kategori: "yemek", emoji: "🌽", zorluk: "kolay", references: [source.culture] },
  { id: 69, kibrisca: "Deplek", anlam: "Darbuka", cumle: "Deplek çalmayı nereden öğrendin?", kategori: "kültür", emoji: "🥁", zorluk: "orta", references: [source.culture] },
  { id: 70, kibrisca: "Della", anlam: "Koli kapatmak için kullanılan geniş yapışkan bant", cumle: "Kolinin altını iki kat dellayla kapattım.", kategori: "alet", emoji: "🎁", zorluk: "zor" },
  { id: 71, kibrisca: "Dirifil", aliases: ["Tirifil"], anlam: "Yabani yonca", cumle: "Yağmurdan sonra yol kenarında dirifil bitti.", kategori: "doğa", emoji: "🌿", zorluk: "zor", references: [source.press(130)] },
  { id: 72, kibrisca: "Ditsiro", anlam: "Çıplak, bir başka kullanımda çok yoksul", cumle: "Bütün parasını borçlarına verince ditsiro kaldı.", kategori: "argo", emoji: "💬", zorluk: "orta", references: [source.press(131)] },
  { id: 73, kibrisca: "Domadez", aliases: ["Domularga"], anlam: "Domates", cumle: "İki domadez, biraz hellim, bir somun ekmek yeter.", kategori: "yemek", emoji: "🍅", zorluk: "kolay", references: [source.culture] },
  { id: 74, kibrisca: "Dümen", anlam: "Otomobilin direksiyonu", cumle: "Arabanın dümenine güneş vurmuş, elimi değdiremedim.", kategori: "araç", emoji: "🚗", zorluk: "kolay", references: [source.press(131)] },

  // ── E ────────────────────────────────────────────────────────
  { id: 75, kibrisca: "Ekşi", anlam: "Limon, özellikle yemeğe sıkılan limon", cumle: "Salataya yarım ekşi sıkıp kabuğunu kenara koydum.", kategori: "yemek", emoji: "🍋", zorluk: "kolay", references: [source.food(12)] },

  // ── F ────────────────────────────────────────────────────────
  { id: 76, kibrisca: "Fanella", anlam: "Fanila, atlet", cumle: "İpe astığım beyaz fanella rüzgârda uçmuş.", kategori: "günlük", emoji: "👕", zorluk: "kolay", references: [source.culture] },
  { id: 77, kibrisca: "Fago", anlam: "Kalın cam, argoda görme güçlüğü yaşayan kişilere yönelik incitici söz", cumle: "Birine ‘fago’ diye seslenmek onu incitebilir.", kategori: "argo", emoji: "👓", zorluk: "orta", references: [source.slang(5)] },
  { id: 78, kibrisca: "Fasariya", aliases: ["Fasarya"], anlam: "Gereksiz uğraş, zahmetli iş ya da sıkıntı", cumle: "İki imza için üç kere gidip gelmek ne fasariya!", kategori: "günlük", emoji: "🙅", zorluk: "orta", references: [source.slang(5), source.press(132)] },
  { id: 79, kibrisca: "Fica", anlam: "Yosun, deniz yosunu", cumle: "Deniz çekilince taşların üzerindeki fica göründü.", kategori: "doğa", emoji: "🌿", zorluk: "zor", references: [source.culture] },
  { id: 80, kibrisca: "Fortigo", anlam: "Kamyon", cumle: "Fortigo dar sokağa sığmayınca kasaları köşede indirdiler.", kategori: "araç", emoji: "🚛", zorluk: "kolay", references: [source.press(132)] },

  // ── G ────────────────────────────────────────────────────────
  { id: 81, kibrisca: "Gargara yapmak", anlam: "Ağızda su çalkalamak", cumle: "Suyu içmedim, gargara yaptım.", kategori: "günlük", emoji: "💧", zorluk: "kolay" },
  { id: 82, kibrisca: "Garyola",         anlam: "Yatak",                                        cumle: "Garyolaya uzanıp dinlendi biraz.",                    kategori: "günlük",     emoji: "🛏️", zorluk: "kolay" },
  { id: 83, kibrisca: "Galles", anlam: "Kalleş, sözünde durmayan", cumle: "Sözünde durmadı diye ona ‘galles’ dediler.", kategori: "argo", emoji: "😈", zorluk: "kolay" },
  { id: 84, kibrisca: "Galif", anlam: "Dam üstüne kurulan baraka veya sundurma", cumle: "Yağmur başlayınca damdaki galife sığındık.", kategori: "mekan", emoji: "🏚️", zorluk: "zor" },
  { id: 85, kibrisca: "Gabbar", anlam: "Kapari", cumle: "Sandviçin yanına biraz gabbar turşusu koydum.", kategori: "yemek", emoji: "🌿", zorluk: "orta", references: [source.food(12)] },
  { id: 86, kibrisca: "Gancelli", anlam: "Bahçeye açılan, genellikle demirden kapı", cumle: "Köpek dışarı çıkmasın diye gancelliyi kapattım.", kategori: "mekan", emoji: "🚪", zorluk: "orta", references: [source.press(134)] },
  { id: 87, kibrisca: "Gakgalli", anlam: "Sümük", cumle: "Mendili al, burnundaki gakgalliyi sil.", kategori: "argo", emoji: "🤧", zorluk: "kolay", references: [source.culture] },
  { id: 88, kibrisca: "Garacocco", anlam: "Hamur işlerinde de kullanılan çörek otu", cumle: "Ekmeği fırına vermeden üzerine biraz garacocco serptik.", kategori: "yemek", emoji: "🌱", zorluk: "zor", references: [source.food(12), source.golifa(10)] },
  { id: 89, kibrisca: "Gavvolem", anlam: "Öfke veya bıkkınlıkla söylenen beddua", cumle: "Gavvolem, anahtarı yine içeride unuttum!", kategori: "deyim", emoji: "😡", zorluk: "kolay" },
  { id: 90, kibrisca: "Gabira", anlam: "Kızarmış ekmek, tost", cumle: "Kahvaltıda gabiranın üstüne sıcak hellim koydum.", kategori: "yemek", emoji: "🍞", zorluk: "kolay", references: [source.food(12)] },
  { id: 91, kibrisca: "Gadef", anlam: "Kadeh", cumle: "Sofrayı topladık, son gadef de rafta.", kategori: "günlük", emoji: "🥂", zorluk: "kolay", references: [source.culture] },
  { id: 92, kibrisca: "Gave", anlam: "Kahve", cumle: "Gaveyi nasıl içersin, sade mi, orta mı?", kategori: "yemek", emoji: "☕", zorluk: "kolay", references: [source.culture] },
  { id: 93, kibrisca: "Gavro", anlam: "Yengeç, alet adında ise kıskaç biçimli bir anahtar", cumle: "Usta, boruyu sıkmak için takım çantasından gavroyu çıkardı.", kategori: "alet", emoji: "🔧", zorluk: "zor", references: [source.animals(15)] },
  { id: 94, kibrisca: "Gabal", aliases: ["Gabbal"], anlam: "Durmaksızın, sürekli", cumle: "Üst kattaki telefon sabahtan beri gabal çalıyor.", kategori: "günlük", emoji: "⏩", zorluk: "orta", references: [source.culture] },
  { id: 95, kibrisca: "Garavulli", aliases: ["Garavolli"], anlam: "Salyangoz", cumle: "Yağmurdan sonra avludaki taşlara garavulliler çıkmış.", kategori: "doğa", emoji: "🐌", zorluk: "kolay", references: [source.food(12)] },
  { id: 96, kibrisca: "Gatsavida", anlam: "Tornavida", cumle: "Bu vidaya daha küçük bir gatsavida lazım.", kategori: "alet", emoji: "🪛", zorluk: "kolay", references: [source.culture] },
  { id: 97, kibrisca: "Gapbella", anlam: "Bere, takke", cumle: "Rüzgârda uçmasın diye gapbellamı tuttum.", kategori: "günlük", emoji: "🧢", zorluk: "kolay", references: [source.culture] },
  { id: 98, kibrisca: "Gatsot", anlam: "Cimri, pinti", cumle: "Kahveyi ben ısmarlayayım da bana gatsot deme!", kategori: "argo", emoji: "💰", zorluk: "kolay", references: [source.slang(6)] },
  { id: 99, kibrisca: "Glaç", anlam: "Debriyaj", cumle: "Arabanın glaçı ağırlaşınca ustaya gösterdim.", kategori: "araç", emoji: "🚗", zorluk: "orta" },
  { id: 100, kibrisca: "Gorniz", anlam: "Korniş, kenar süs", cumle: "Perdeyi asmadan önce gornizin vidalarını sıktım.", kategori: "mekan", emoji: "🏙️", zorluk: "zor" },
  { id: 101, kibrisca: "Goncoloz", anlam: "Canavar, korkunç şey veya kişi", cumle: "Masalın sonunda goncoloz bile korkup kaçtı.", kategori: "günlük", emoji: "👹", zorluk: "kolay" },
  { id: 102, kibrisca: "Golo", anlam: "Kıç, popo (kaba)", cumle: "Taşa oturunca golom üşüdü.", kategori: "argo", emoji: "🍑", zorluk: "kolay" },
  { id: 103, kibrisca: "Gologas", aliases: ["Kolokas", "Kolakas"], anlam: "Yumrusu pişirilerek yenen gölevez bitkisi", cumle: "Gologası kuzu etiyle pişirdik.", kategori: "yemek", emoji: "🌿", zorluk: "zor" },
  { id: 104, kibrisca: "Golla", anlam: "Tutkal, yapıştırıcı", cumle: "Kırılan oyuncağın tekerleğini gollayla yapıştırdık.", kategori: "alet", emoji: "🔧", zorluk: "kolay" },
  { id: 105, kibrisca: "Gollifa", aliases: ["Golifa"], anlam: "Haşlanmış buğdaya badem, nar, kuru üzüm ve susam katılarak hazırlanan ikramlık", cumle: "Yılbaşı için yaptığımız gollifaya narı en son ekledik.", kategori: "yemek", emoji: "🌾", zorluk: "zor", references: [source.press(137), source.food(12)] },
  { id: 106, kibrisca: "Golyandro", aliases: ["Gollandiro"], anlam: "Kişniş, özellikle salatalara konan taze yaprakları", cumle: "Patates salatasına bir avuç golyandro doğradım.", kategori: "doğa", emoji: "🌿", zorluk: "zor", references: [source.food(6)] },
  { id: 107,kibrisca: "Gonga",           anlam: "Konken (kâğıt oyunu)",                         cumle: "Akşam gonga oynayacağız, sen de gel.",                kategori: "kültür",     emoji: "🃏", zorluk: "zor"   },
  { id: 108, kibrisca: "Govcalamak", anlam: "Kovalamak, peşinden koşmak", cumle: "Köpek topu bahçenin sonuna kadar govcaladı.", kategori: "günlük", emoji: "🏃", zorluk: "orta" },
  { id: 109, kibrisca: "Golifa zannetding galiba", anlam: "Kolay sandın galiba", cumle: "Bir tepsi baklava açmak iki dakika sürer mi? Golifa zannetding galiba!", kategori: "deyim", emoji: "😏", zorluk: "orta", references: [source.culture, source.slang(7)] },
  { id: 110, kibrisca: "Göyver", aliases: ["Göver"], anlam: "Koy ver, bırak", cumle: "İpi göyver, uçurgan biraz daha yükselsin.", kategori: "günlük", emoji: "🤲", zorluk: "kolay", references: [source.culture] },
  { id: 111, kibrisca: "Gocagari", anlam: "Yaşlı kadın için kullanılan, kırıcı olabilen söz", cumle: "‘Gocagari’ diye seslenince komşumuz gücendi.", kategori: "günlük", emoji: "👵", zorluk: "orta" },
  { id: 112, kibrisca: "Gındırık", anlam: "Kapı ya da pencere için hafif aralık", cumle: "Kapıyı gındırık bırak da içerisi hava alsın.", kategori: "günlük", emoji: "🚪", zorluk: "zor", references: [source.press(136)] },
  { id: 113, kibrisca: "Gırmızılık", anlam: "Ruj, dudak boyası", cumle: "Çantada gırmızılığın kapağı açılmış.", kategori: "günlük", emoji: "💄", zorluk: "kolay", references: [source.culture] },
  { id: 114, kibrisca: "Gilli", anlam: "Erkek eşek", cumle: "Gilli zeytin ağacının gölgesinde durdu.", kategori: "doğa", emoji: "🫏", zorluk: "orta", references: [source.animals(8)] },
  { id: 115, kibrisca: "Giksi", anlam: "Atmaca, yırtıcı kuş", cumle: "Tavuklar giksiyi görüp kümese kaçtı.", kategori: "doğa", emoji: "🦅", zorluk: "zor" },
  { id: 116, kibrisca: "Gıccatcık", anlam: "Kızcağız, küçük kız", cumle: "O gıccatcık ne güzel büyümüş.", kategori: "günlük", emoji: "👧", zorluk: "orta", references: [source.culture] },
  { id: 117, kibrisca: "Gel be bura", anlam: "Hemen buraya gel", cumle: "Gel be bura, sana bir şey göstereceğim.", kategori: "deyim", emoji: "👉", zorluk: "kolay", references: [source.culture] },
  { id: 118, kibrisca: "Gusbo", aliases: ["Guspo"], anlam: "Sert toprağı kırmaya yarayan kazma", cumle: "Toprak öyle sertti ki gusboyla gevşetip kürekle aldık.", kategori: "alet", emoji: "⛏️", zorluk: "kolay", references: [source.culture, source.press(139)] },
  { id: 119, kibrisca: "Guli", anlam: "Yavru köpek", cumle: "Guli terliğimi kapıp avluya kaçtı.", kategori: "doğa", emoji: "🐶", zorluk: "kolay", references: [source.animals(16)] },
  { id: 120, kibrisca: "Gurgura", anlam: "Boğaz, gırtlak", cumle: "Maçta o kadar bağırdım ki gurguram ağrıyor.", kategori: "günlük", emoji: "🗣️", zorluk: "orta", references: [source.press(139)] },
  { id: 121, kibrisca: "Gulumbra", aliases: ["Gulumra", "Cehennem topuzu"], anlam: "Soyulup dilimlenerek de yenen bir sebze, alabaş", cumle: "Gulumbrayı ince ince kesip üstüne limon sıktım.", kategori: "yemek", emoji: "🥬", zorluk: "zor", references: [source.food(11)] },
  { id: 122, kibrisca: "Genne", anlam: "Kendine, kendin için", cumle: "Herkesi düşündün, genne de bir dilim ayırdın mı?", kategori: "günlük", emoji: "👤", zorluk: "orta", references: [source.culture] },
  { id: 123, kibrisca: "Guduru", anlam: "Tahmine dayanarak, gelişigüzel", cumle: "Yolu bilmiyorsan guduru tarif etme, birine soralım.", kategori: "günlük", emoji: "🎲", zorluk: "orta", references: [source.slang(7)] },
  { id: 124, kibrisca: "Guello", anlam: "Budala, ahmak anlamında, kişiye söylendiğinde kırıcı olabilen argo söz", cumle: "‘Guello’ deyince şaka yaptığını sandı ama arkadaşı gücendi.", kategori: "argo", emoji: "🤦", zorluk: "orta", references: [source.slang(7), source.press(138)] },
  { id: 125, kibrisca: "Gulliri", anlam: "Yuvarlak çörek veya halka şeklindeki şeyler", cumle: "Sıcak gulliriyi ikiye bölüp içine hellim koydum.", kategori: "yemek", emoji: "🍩", zorluk: "orta" },
  { id: 126, kibrisca: "Guno", anlam: "Tembel, uyuşuk kimse veya başıboş köpek", cumle: "Masaldaki guno bütün gün uyumuş, iş yine komşulara kalmış.", kategori: "argo", emoji: "🧠", zorluk: "kolay", references: [source.slang(7)] },
  { id: 127, kibrisca: "Gurkuda", anlam: "Dikenli keler denilen kertenkele", cumle: "Gurkuda taş duvarda güneşleniyordu.", kategori: "doğa", emoji: "🦎", zorluk: "zor", references: [source.animals(13)] },

  // ── H ────────────────────────────────────────────────────────
  { id: 128, kibrisca: "Hasba çıkar", anlam: "Karşısındakine susmasını söyleyen sert ifade", cumle: "‘Hasba çıkar’ diye bağırınca bir anda herkes sustu.", kategori: "deyim", emoji: "🤐", zorluk: "kolay", references: [source.slang(7)] },
  { id: 129, kibrisca: "Harnıp", anlam: "Keçiboynuzu", cumle: "Ağacın altına dökülen harnıpları topladık.", kategori: "yemek", emoji: "🌿", zorluk: "orta", references: [source.culture] },
  { id: 130, kibrisca: "Hade", anlam: "Hadi, haydi", cumle: "Hade, bası kaçıracağız!", kategori: "ünlem", emoji: "➡️", zorluk: "kolay", references: [source.culture] },
  { id: 131, kibrisca: "Haçan da", anlam: "Ne kadar çabuk, bak ne kadar hızlı", cumle: "Haçan da bitirdin, daha ben başlayamadım!", kategori: "deyim", emoji: "⚡", zorluk: "orta", references: [source.culture] },
  { id: 132, kibrisca: "Haçana beş?", anlam: "Kaç kere, daha kaç kez?", cumle: "Haçana beş söyledim, anahtar saksının altında!", kategori: "deyim", emoji: "❓", zorluk: "orta", references: [source.culture] },
  { id: 133, kibrisca: "Haksilo", anlam: "Kes sesini, kapa çeneni", cumle: "‘Haksilo’ deyince masadaki sohbet yarım kaldı.", kategori: "deyim", emoji: "🤐", zorluk: "kolay", references: [source.culture] },
  { id: 134, kibrisca: "Hacina", anlam: "Araç, vasıta", cumle: "Hacinayı köşeye bıraktım, buradan yürürüz.", kategori: "araç", emoji: "🚗", zorluk: "zor" },
  { id: 135, kibrisca: "Hollo", anlam: "Hayalet veya ahmak biri", cumle: "Masalda her gece merdivenlerden bir hollo inermiş.", kategori: "günlük", emoji: "👻", zorluk: "orta", references: [source.slang(7), source.press(141)] },

  // ── I ────────────────────────────────────────────────────────
  { id: 136, kibrisca: "Ispaho", anlam: "İnce ip, sicim", cumle: "Gazeteleri ispahoyla bağlayıp kapının yanına bıraktım.", kategori: "alet", emoji: "🧵", zorluk: "orta", references: [source.culture] },
  { id: 137, kibrisca: "Isbano", anlam: "Sakalı çıkmayan kişi, köse", cumle: "Romanda dedeyi gençliğinde ısbano diye tarif ediyor.", kategori: "günlük", emoji: "🧔", zorluk: "orta", references: [source.culture] },
  { id: 138, kibrisca: "Isbasdra", anlam: "İskambil kâğıdı veya kâğıt oyunu", cumle: "Kahvede iki masa ısbasdra oynuyordu.", kategori: "kültür", emoji: "🃏", zorluk: "orta" },
  { id: 139, kibrisca: "Isgonto", anlam: "Ucuzluk, indirim", cumle: "Paltoyu ısgontoda yarı fiyatına aldım.", kategori: "günlük", emoji: "💸", zorluk: "orta" },
  { id: 140, kibrisca: "Isbirto", anlam: "Kibrit veya saf alkol", cumle: "Çekmecede bir kutu ısbirto var mı?", kategori: "alet", emoji: "🔥", zorluk: "kolay" },
  { id: 141, kibrisca: "Isdavroz", anlam: "Haç, haç biçimindeki işaret", cumle: "Eski kolyenin ucunda küçük bir isdavroz vardı.", kategori: "kültür", emoji: "✝️", zorluk: "orta" },

  // ── K ────────────────────────────────────────────────────────
  { id: 142, kibrisca: "Kakdırmak", anlam: "Birini ya da bir şeyi itmek", cumle: "Kapıyı biraz kakdır, bazen sıkışıyor.", kategori: "günlük", emoji: "👉", zorluk: "kolay", references: [source.culture] },
  { id: 143, kibrisca: "Kakma", anlam: "Tekme, çifte", cumle: "Eşek bir kakma atınca kova devrildi.", kategori: "günlük", emoji: "🦵", zorluk: "kolay", references: [source.culture] },
  { id: 144, kibrisca: "Kerata", anlam: "Yaramaz çocuk için söylenen söz", cumle: "Kerata yine bahçeye girip meyve aldı.", kategori: "günlük", emoji: "😈", zorluk: "kolay" },
  { id: 145, kibrisca: "Küllüm", anlam: "Topluca, hep beraber", cumle: "Küllüm geldik, salonda boş yer kalmadı.", kategori: "günlük", emoji: "👥", zorluk: "orta" },

  // ── L ────────────────────────────────────────────────────────
  { id: 146, kibrisca: "Lapsana", anlam: "Yemeği yapılan yabani ot", cumle: "Pazarda demet demet lapsana vardı.", kategori: "doğa", emoji: "🌼", zorluk: "zor" },
  { id: 147, kibrisca: "Laşga", anlam: "Gevşek, sarkık, sıkı olmayan", cumle: "İpi laşga bağlamışsın, düğüm çözülecek.", kategori: "günlük", emoji: "😴", zorluk: "orta", references: [source.culture] },
  { id: 148, kibrisca: "Lamarina", anlam: "Sac, metal levha", cumle: "Yağmur damlaları çatıdaki lamarinaya vuruyordu.", kategori: "alet", emoji: "🔩", zorluk: "kolay", references: [source.culture] },
  { id: 149, kibrisca: "Lamicana", anlam: "Su şişesi, matara", cumle: "Lamicana boş kalmış, yola çıkmadan su dolduralım.", kategori: "alet", emoji: "🍶", zorluk: "kolay", references: [source.culture] },
  { id: 150, kibrisca: "Lera", anlam: "Pis, kirli", cumle: "Ayakkabılarım çamurdan lera oldu.", kategori: "argo", emoji: "🤢", zorluk: "kolay", references: [source.culture] },
  { id: 151, kibrisca: "Lenger", aliases: ["Lengger"], anlam: "Kova", cumle: "Musluğun altına bir lenger koydum, damlayan su boşa gitmesin.", kategori: "alet", emoji: "🪣", zorluk: "kolay", references: [source.culture] },
  { id: 152, kibrisca: "Leymonatda", anlam: "Limonata", cumle: "Sürahideki leymonadtaya iki dal nane koydum.", kategori: "yemek", emoji: "🍋", zorluk: "kolay", references: [source.culture] },
  { id: 153,kibrisca: "Letsa",           anlam: "Vücutta istenmeyen yağ",                       cumle: "Letsa bağladım, spor yapacağım.",                     kategori: "günlük",     emoji: "💪", zorluk: "orta"  },
  { id: 154, kibrisca: "Lingiri", aliases: ["Lingri", "Linguri"], anlam: "Uzun bir değnekle kısa bir çubuğa vurularak oynanan çelik çomak oyunu", cumle: "Lingiri oynamak için avluda biri uzun, biri kısa iki değnek aradık.", kategori: "kültür", emoji: "🪵", zorluk: "zor", references: [source.games(4)] },
  { id: 155, kibrisca: "Loddo", aliases: ["Lotto"], anlam: "İri misket, kişiye yöneltildiğinde kilosuyla alay eden kırıcı söz", cumle: "Birine kilosu yüzünden ‘loddo’ diye seslenmek kırıcı olabilir.", kategori: "argo", emoji: "💬", zorluk: "orta", references: [source.games(6)] },
  { id: 156, kibrisca: "Lollo", anlam: "Soytarı, aptal", cumle: "Bana ‘lollo’ dediklerinde gülmedim.", kategori: "argo", emoji: "🤡", zorluk: "kolay" },
  { id: 157, kibrisca: "Lux", anlam: "Gaz lambası veya elektrikli ışıldak", cumle: "Elektrik kesilince raftaki luxi çıkardık.", kategori: "alet", emoji: "🔦", zorluk: "orta" },

  // ── M ────────────────────────────────────────────────────────
  { id: 158, kibrisca: "Maksıl", anlam: "Mahsul, hasat", cumle: "Bu sene maksıl bol, şükür.", kategori: "günlük", emoji: "🌾", zorluk: "orta", references: [source.culture] },
  { id: 159, kibrisca: "Ma", anlam: "Sözün başında kullanılan, “ya” gibi bir ünlem", cumle: "Ma nereye gidiyordun bu saatte?", kategori: "ünlem", emoji: "💬", zorluk: "kolay" },
  { id: 160, kibrisca: "Managül", anlam: "Oje, tırnak boyası", cumle: "Managül kurumadan çantamı açınca tırnağımda iz kaldı.", kategori: "günlük", emoji: "💅", zorluk: "kolay", references: [source.culture] },
  { id: 161, kibrisca: "Mandıra", anlam: "Koyun ve keçilerin barındığı, süt ürünlerinin de yapılabildiği yer", cumle: "Sütü almak için sabah erkenden mandıraya gittik.", kategori: "mekan", emoji: "🐐", zorluk: "orta", references: [source.press(144)] },
  { id: 162, kibrisca: "Mangos", anlam: "Mangos olmak ifadesinde şaşırıp sersemlemek", cumle: "Herkes aynı anda konuşunca mangos oldum, kime cevap vereyim?", kategori: "günlük", emoji: "😵", zorluk: "orta", references: [source.press(145)] },
  { id: 163, kibrisca: "Magarına bulli", anlam: "Tavukla hazırlanan makarna yemeği", cumle: "Magarına bullinin üstüne biraz daha hellim rendeler misin?", kategori: "yemek", emoji: "🍝", zorluk: "kolay", references: [source.food(5)] },
  { id: 164, kibrisca: "Macun", anlam: "Ceviz, turunç ya da kabak gibi malzemelerin şurupta pişirilmesiyle hazırlanan tatlı ikramlık", cumle: "Misafirlere kahvenin yanında ceviz macunu çıkardık.", kategori: "yemek", emoji: "🍯", zorluk: "kolay", references: [source.food(6)] },
  { id: 165, kibrisca: "Marmaragi", anlam: "Mermer", cumle: "Avlunun zemini marmaragi, yazın bile serin.", kategori: "günlük", emoji: "🪨", zorluk: "zor" },
  { id: 166, kibrisca: "Mısmıl", anlam: "Kaliteli, sağlam, yerli yerinde", cumle: "Raf yerinden oynamıyor, usta mısmıl iş çıkarmış.", kategori: "günlük", emoji: "💎", zorluk: "orta", references: [source.culture] },
  { id: 167, kibrisca: "Mişaro", anlam: "Geniş parmaklı keler denen kertenkele", cumle: "Duvarın üstündeki mişaro ışığın yanına geldi.", kategori: "doğa", emoji: "🦎", zorluk: "orta", references: [source.animals(14)] },
  { id: 168, kibrisca: "Manamu", anlam: "Birine acırken söylenen “zavallım” anlamında söz", cumle: "Manamu, bunca yolu tek başına mı yürüdün?", kategori: "sevgi", emoji: "🥺", zorluk: "kolay" },
  { id: 169, kibrisca: "Mücendra", anlam: "Yeşil mercimekle pirincin birlikte pişirildiği pilav", cumle: "Mücendranın yanına bir de salata yaptık.", kategori: "yemek", emoji: "🍚", zorluk: "zor", references: [source.press(145)] },

  // ── N ────────────────────────────────────────────────────────
  { id: 170, kibrisca: "Napang?", anlam: "Nasılsın? Ne var ne yok?", cumle: "Napang? Epeydir çarşıda karşılaşmıyoruz.", kategori: "ünlem", emoji: "🙋", zorluk: "kolay", references: [source.culture] },

  // ── O ────────────────────────────────────────────────────────
  { id: 171, kibrisca: "Oraşda", anlam: "Orada", cumle: "Sen oraşda bekle, ben köşeyi dönünce seni görürüm.", kategori: "günlük", emoji: "📍", zorluk: "kolay", references: [source.culture] },
  { id: 172, kibrisca: "Osdo yüro", anlam: "Etrafında durmadan dönmek", cumle: "Masanın çevresinde osdo yüro döndükçe başım döndü.", kategori: "deyim", emoji: "🔄", zorluk: "orta" },

  // ── Ö ────────────────────────────────────────────────────────
  { id: 173, kibrisca: "Ötegü gün", anlam: "Dünden önceki gün", cumle: "Ötegü gün bıraktığın ekmeği dün bitirdik.", kategori: "günlük", emoji: "📅", zorluk: "kolay", references: [source.culture] },

  // ── P ────────────────────────────────────────────────────────
  { id: 174, kibrisca: "Pataniya", anlam: "Battaniye", cumle: "Gece serin olunca dolaptan bir pataniya daha çıkardık.", kategori: "günlük", emoji: "🛌", zorluk: "kolay", references: [source.culture] },
  { id: 175, kibrisca: "Pasedembo", aliases: ["Basadembo"], anlam: "Kabak çekirdeği", cumle: "Pasedembo çıtlatırken film izledik.", kategori: "yemek", emoji: "🌰", zorluk: "kolay", references: [source.culture] },
  { id: 176, kibrisca: "Paneri", anlam: "Hasırdan yapılmış yerel tepsi", cumle: "Yıkadığımız incirleri tek tek paneriye dizdik.", kategori: "kültür", emoji: "🧺", zorluk: "orta" },
  { id: 177, kibrisca: "Pasdelli", anlam: "Susamlı ve ballı kuru tatlı", cumle: "Çayın yanına ince bir dilim pasdelli kestim.", kategori: "yemek", emoji: "🍯", zorluk: "orta" },
  { id: 178, kibrisca: "Patariya", aliases: ["Batariya"], anlam: "Pil veya araba aküsü", cumle: "Kumandanın patariyası bitti, televizyonu açamadım.", kategori: "alet", emoji: "🔋", zorluk: "kolay", references: [source.press(125)] },
  { id: 179, kibrisca: "Penna", anlam: "Tükenmez kalem", cumle: "Pennayı uzat da adresi zarfın üstüne yazayım.", kategori: "alet", emoji: "✏️", zorluk: "kolay" },
  { id: 180, kibrisca: "Perisgan", aliases: ["Perizkan", "Periskan"], anlam: "Cam kavanoz ya da suyla hazırlanan sodalı karışım", cumle: "‘Perisganı rafa koy’ derken boş cam kavanozu kastetti.", kategori: "yemek", emoji: "🥤", zorluk: "orta", references: [source.press(146)] },
  { id: 181, kibrisca: "Pilavuna", anlam: "Peynirli içle fırında pişen geleneksel Kıbrıs hamur işi", cumle: "Fırından çıkan pilavunaların kokusu avluya kadar geldi.", kategori: "yemek", emoji: "🥟", zorluk: "orta", references: [source.food(12)] },
  { id: 182, kibrisca: "Pirilli", aliases: ["Pirili"], anlam: "Misket, bilye ve bu bilyelerle oynanan oyun", cumle: "Cebimdeki son pirilliyi de çıkarınca oyuna başladık.", kategori: "kültür", emoji: "⚪", zorluk: "kolay", references: [source.games(4)] },
  { id: 183, kibrisca: "Pirohu", anlam: "İçi nor peyniriyle doldurulup suda haşlanan Kıbrıs mantısı", cumle: "Pirohunun hamurunu açarken sen de norlu içi hazırla.", kategori: "yemek", emoji: "🥟", zorluk: "orta", references: [source.food(12)] },
  { id: 184, kibrisca: "Piron", anlam: "Yemek yerken kullanılan çatal", cumle: "Üç tabak koymuşuz ama iki piron var, bir tane daha getir.", kategori: "günlük", emoji: "🍴", zorluk: "kolay", references: [source.food(12)] },
  { id: 185, kibrisca: "Piskot", aliases: ["Pisgot"], anlam: "Bisküvi", cumle: "Piskotu çaya batırınca yarısı fincanda kaldı.", kategori: "yemek", emoji: "🍪", zorluk: "kolay", references: [source.culture] },
  { id: 186, kibrisca: "Peşgir", aliases: ["Tor"], anlam: "Havlu", cumle: "Havuzdan çıkınca kuru bir peşgir aradım.", kategori: "günlük", emoji: "🧴", zorluk: "kolay", references: [source.culture] },
  { id: 187, kibrisca: "Potin", anlam: "Ayakkabı, bot", cumle: "Çamurlu potinlerimi kapının dışında çıkardım.", kategori: "günlük", emoji: "👟", zorluk: "kolay", references: [source.words(20)] },
  { id: 188, kibrisca: "Pünez", anlam: "Raptiye", cumle: "Takvimi panoya iki pünezle tutturdum.", kategori: "alet", emoji: "📌", zorluk: "kolay", references: [source.culture] },
  { id: 189, kibrisca: "Pensa", anlam: "Kerpeten, pense", cumle: "Usta eğri çiviyi pensayla çekti.", kategori: "alet", emoji: "🔧", zorluk: "orta", references: [source.culture] },

  // ── R ────────────────────────────────────────────────────────
  { id: 190,kibrisca: "Renga",           anlam: "Kokulu ringa balığı",                          cumle: "Renga ile patates harika gider.",                     kategori: "yemek",      emoji: "🐟", zorluk: "zor"   },

  // ── S ────────────────────────────────────────────────────────
  { id: 191, kibrisca: "Seki", anlam: "Basamak, merdiven kademesi", cumle: "Kapının önündeki sekiye oturup bağcıklarımı bağladım.", kategori: "mekan", emoji: "🪜", zorluk: "kolay", references: [source.culture] },
  { id: 192, kibrisca: "Sakgulli", anlam: "Alışverişte de kullanılan torba, çanta", cumle: "İki kilo portakal alınca sakgullinin sapı koptu.", kategori: "alet", emoji: "🛍️", zorluk: "kolay", references: [source.culture] },
  { id: 193, kibrisca: "Sakgo", aliases: ["Sakko", "Saggo"], anlam: "Ceket, mont", cumle: "Akşam serinler diye sakgoyu da yanıma aldım.", kategori: "günlük", emoji: "🧥", zorluk: "kolay", references: [source.press(148)] },
  { id: 194, kibrisca: "Solina", anlam: "Boru, tüp", cumle: "Bahçedeki solina patlayınca su yola aktı.", kategori: "alet", emoji: "🔩", zorluk: "orta", references: [source.culture] },
  { id: 195, kibrisca: "Susta", anlam: "Yay, yaylanma mekanizması", cumle: "Koltuğun sustası kırılmış, oturunca bir yanı çöküyor.", kategori: "alet", emoji: "🌀", zorluk: "orta", references: [source.culture] },
  { id: 196,kibrisca: "Siribilla",       anlam: "Tavuk iç organı, ciğer karışımı",              cumle: "Siribilla kavurması yaptım akşam.",                   kategori: "yemek",      emoji: "🍗", zorluk: "zor"   },
  { id: 197, kibrisca: "Stekka", anlam: "Bilardo sopası", cumle: "Sıra bana gelince stekkayı alıp beyaz topa vurdum.", kategori: "kültür", emoji: "🎱", zorluk: "orta" },
  { id: 198, kibrisca: "Stokko", anlam: "Cam çerçevesinde kullanılan yapışkan macun", cumle: "Pencerenin çatlayan stokkosunu yeniledik.", kategori: "alet", emoji: "🪟", zorluk: "zor" },

  // ── Ş ────────────────────────────────────────────────────────
  { id: 199, kibrisca: "Şafk", anlam: "Işık, aydınlık", cumle: "Perdenin arasından odaya biraz şafk giriyor.", kategori: "günlük", emoji: "💡", zorluk: "kolay", references: [source.culture] },
  { id: 200, kibrisca: "Şiro", anlam: "Kepçeli buldozer, iş makinesi", cumle: "Şiro yolun kenarındaki toprağı kamyona yükledi.", kategori: "araç", emoji: "🚧", zorluk: "orta" },

  // ── T ────────────────────────────────────────────────────────
  { id: 201, kibrisca: "Tapba lamarina", anlam: "Çok hızlı giden araç", cumle: "Bir araba tapba lamarina geçti, plakasını göremedim.", kategori: "deyim", emoji: "🚀", zorluk: "orta", references: [source.culture] },
  { id: 202, kibrisca: "Tayka", aliases: ["Taika"], anlam: "Dakika", cumle: "Bir tayka bekle, anahtarı alıp geliyorum.", kategori: "günlük", emoji: "⏰", zorluk: "kolay", references: [source.culture] },
  { id: 203, kibrisca: "Tekne", anlam: "Evye, bulaşık teknesi", cumle: "Bulaşıkları tekneye bırak, yemekten sonra yıkarız.", kategori: "günlük", emoji: "🚿", zorluk: "kolay", references: [source.culture] },
  { id: 204, kibrisca: "Trabez", anlam: "Yemek masası", cumle: "Trabezi hazırla, çorbayı getiriyorum.", kategori: "günlük", emoji: "🪑", zorluk: "kolay" },

  // ── V ────────────────────────────────────────────────────────
  { id: 205, kibrisca: "Van", anlam: "Kamyonet, minibüs", cumle: "Vanla taşıdık mobilyaları.", kategori: "araç", emoji: "🚐", zorluk: "kolay", references: [source.culture] },
  { id: 206, kibrisca: "Vordo Vosgo Guello", anlam: "Bir kişiyi aptallıkla suçlayan ağır söz", cumle: "‘Vordo vosgo guello’ diye çıkışınca tartışma büyüdü.", kategori: "argo", emoji: "💬", zorluk: "orta" },
  { id: 207, kibrisca: "Valvid", anlam: "Valf, subap, kapak", cumle: "Valvid kapanınca borudan su gelmedi.", kategori: "alet", emoji: "🔩", zorluk: "zor" },
  { id: 208, kibrisca: "Virra", aliases: ["Viyra"], anlam: "Devamlı, duraksız, sürekli", cumle: "Sabahtan beri virra yağmur yağıyor.", kategori: "günlük", emoji: "▶️", zorluk: "kolay", references: [source.press(150)] },

  // ── Y ────────────────────────────────────────────────────────
  { id: 209, kibrisca: "Yusufçuk", anlam: "Mandalina için kullanılan ad", cumle: "Pazardan aldığım yusufçuklardan ikisini çantama koydum.", kategori: "yemek", emoji: "🍊", zorluk: "kolay", references: [source.words(20)] },
  { id: 210, kibrisca: "Yüro", anlam: "Bir şeyin çevresinde dönme, tur atma", cumle: "Meydanda bir yüro atıp buraya dönelim.", kategori: "günlük", emoji: "🔄", zorluk: "kolay", references: [source.culture] },

  // ── Z ────────────────────────────────────────────────────────
  { id: 211, kibrisca: "Zeflemek", aliases: ["Zevlemek", "Ziflemek"], anlam: "Alay etmek, dalga geçmek", cumle: "Yanlış söyledim diye beni zefleme, doğrusunu öğret.", kategori: "günlük", emoji: "😂", zorluk: "kolay", references: [source.press(151)] },
  { id: 212, kibrisca: "Ziligurti", anlam: "Kes sesini, sus", cumle: "‘Ziligurti’ diye çıkışınca çocuk sustu.", kategori: "deyim", emoji: "🤐", zorluk: "kolay", references: [source.culture] },
  { id: 213, kibrisca: "Zibil", anlam: "Çöp", cumle: "Belediye aracı gelmeden zibili çıkaralım.", kategori: "günlük", emoji: "🗑️", zorluk: "kolay", references: [source.culture] },
  { id: 214, kibrisca: "Zivaniya", anlam: "Üzümden yapılan yüksek alkollü Kıbrıs içkisi", cumle: "Menüde yerli içkilerin arasında zivaniya da vardı.", kategori: "yemek", emoji: "🥃", zorluk: "orta", references: [source.food(6)] },

  // Çocuk oyunları, el sanatları, mutfak ve gündelik deyimler.
  { id: 215, kibrisca: "Andrez", anlam: "İki kişinin kare bir çizim üzerinde taş dizerek oynadığı üçtaş oyunu", cumle: "Yere bir kare çizdik, andrez için taş topladık.", kategori: "kültür", emoji: "🪨", zorluk: "orta", references: [source.games(4)] },
  { id: 216, kibrisca: "Dutmaca", aliases: ["Tutmaca"], anlam: "Ebenin diğer oyuncuları yakalamaya çalıştığı kovalamaca oyunu", cumle: "Dutmaca oynarken ebe bana yetişemedi.", kategori: "kültür", emoji: "🏃", zorluk: "kolay", references: [source.games(5)] },
  { id: 217, kibrisca: "Döndürek", anlam: "Topaç çevirme oyunu", cumle: "Teneffüste döndürek oynadık, benim topacım epey döndü.", kategori: "kültür", emoji: "🌀", zorluk: "orta", references: [source.games(5)] },
  { id: 218, kibrisca: "Milo", anlam: "Oyuncuların birbirini topla vurmaya çalıştığı yakan top oyunu", cumle: "Milo oynarken topu havada yakaladım.", kategori: "kültür", emoji: "🏐", zorluk: "orta", references: [source.games(5)] },
  { id: 219, kibrisca: "Uçurgan", anlam: "Rüzgârda ipinden tutularak uçurulan oyuncak, uçurtma", cumle: "Uçurganın kuyruğuna bir parça daha kumaş bağladım.", kategori: "kültür", emoji: "🪁", zorluk: "kolay", references: [source.games(5)] },
  { id: 220, kibrisca: "Cıncırak", aliases: ["Dangalabışta"], anlam: "İki ucuna oturup sırayla yükselip alçaldığımız tahterevalli", cumle: "Cıncırağın öbür ucuna otur da beraber sallanalım.", kategori: "kültür", emoji: "🛝", zorluk: "zor", references: [source.games(5)] },
  { id: 221, kibrisca: "Sesta", anlam: "Buğday veya arpa sapından örülen, çoğu zaman desenli, yayvan sele", cumle: "Sıcak ekmekleri sestaya dizdik.", kategori: "kültür", emoji: "🧺", zorluk: "orta", references: [source.craft(15)] },
  { id: 222, kibrisca: "Tono", aliases: ["Dono"], anlam: "Hasır iskemlelerin oturağını örmekte kullanılan saz ipi", cumle: "Usta iskemlenin eski oturağını söküp yeniden tono ördü.", kategori: "alet", emoji: "🪑", zorluk: "zor", references: [source.craft(16)] },
  { id: 223, kibrisca: "Lapta işi", aliases: ["Lapta hesap işi"], anlam: "Kumaşın iplikleri sayılarak işlenen ve adını Lapta’dan alan nakış", cumle: "Ninem, Lapta işi örtüyü işlerken her sırada iplikleri sayardı.", kategori: "kültür", emoji: "🪡", zorluk: "orta", references: [source.craft(11)] },
  { id: 224, kibrisca: "Lefkara işi", aliases: ["Lefkara nakışı"], anlam: "Adını Lefkara köyünden alan, örtü ve peçetelerde görülen geleneksel işleme", cumle: "Misafir sofrasına Lefkara işi örtüyü serdik.", kategori: "kültür", emoji: "🧵", zorluk: "orta", references: [source.craft(8)] },
  { id: 225, kibrisca: "Koza işi", aliases: ["Koza nakışı"], anlam: "İpekböceği kozalarından kesilen parçalarla kumaş üzerinde motif oluşturma sanatı", cumle: "Eski aile fotoğrafının çevresindeki beyaz çiçekler koza işiydi.", kategori: "kültür", emoji: "🌼", zorluk: "orta", references: [source.craft(13)] },
  { id: 226, kibrisca: "Nor", anlam: "Hellim yapılırken kalan peynir altı suyundan elde edilen lor türü peynir", cumle: "Böreğin içi için bir kâse taze nor ayırdım.", kategori: "yemek", emoji: "🧀", zorluk: "kolay", references: [source.hellim(34)] },
  { id: 227, kibrisca: "Paluze", aliases: ["Palüze"], anlam: "Üzüm ya da keçiboynuzu suyuyla pişirilen pelte kıvamında tatlı", cumle: "Üzüm zamanı paluzeyi pişirip küçük kâselere paylaştırdık.", kategori: "yemek", emoji: "🍇", zorluk: "orta", references: [source.food(12)] },
  { id: 228, kibrisca: "Herse", anlam: "Buğdayın etle uzun süre pişirilip dövülmesiyle hazırlanan keşkek türü yemek", cumle: "Herse kıvama gelinceye kadar tencerenin başından ayrılmadık.", kategori: "yemek", emoji: "🌾", zorluk: "orta", references: [source.food(12)] },
  { id: 229, kibrisca: "Bulla", anlam: "Hellimle veya zeytinle hazırlanan Kıbrıs ekmeği", cumle: "Zeytinli bullayı fırından çıkarıp ılınınca böldük.", kategori: "yemek", emoji: "🍞", zorluk: "orta", references: [source.food(11)] },
  { id: 230, kibrisca: "İskordalia", aliases: ["Skordalia"], anlam: "Ekmek ve sarımsakla hazırlanan meze", cumle: "Balığın yanına biraz iskordalia koydum.", kategori: "yemek", emoji: "🧄", zorluk: "zor", references: [source.food(12)] },
  { id: 231, kibrisca: "Verigo", anlam: "İri taneli bir sofralık üzüm çeşidi", cumle: "Bağdan topladığımız verigoları salkım salkım yıkadık.", kategori: "doğa", emoji: "🍇", zorluk: "zor", references: [source.food(6)] },
  { id: 232, kibrisca: "Falya atmak", anlam: "Büyük bir yalan söylemek", cumle: "Bütün balıkları tek başına tuttuğunu söyledi ama yine falya attı.", kategori: "deyim", emoji: "🎣", zorluk: "zor", references: [source.slang(5)] },
  { id: 233, kibrisca: "Fandi gibi çıkmak", anlam: "Hiç beklenmedik bir anda ortaya çıkmak", cumle: "Daha adını anmıştık ki fandi gibi çıktı karşımıza.", kategori: "deyim", emoji: "🚪", zorluk: "zor", references: [source.slang(5)] },
  { id: 234, kibrisca: "Obos obos iş yapmak", anlam: "Bir işi özensizce, gelişigüzel yapmak", cumle: "Raf eğri duruyor, yine obos obos iş yaptın.", kategori: "deyim", emoji: "🛠️", zorluk: "zor", references: [source.slang(8)] },

  // Gündelik hayattan yeni, ayrı ayrı kontrol edilmiş maddeler.
  { id: 235, kibrisca: "Anavador", anlam: "İnşaatta yükü üst katlara çıkarmaya yarayan asansör düzeneği", cumle: "Usta tuğlaları anavadorla üst kata çıkardı.", kategori: "alet", emoji: "🏗️", zorluk: "zor" },
  { id: 236, kibrisca: "Angoni", anlam: "Birinin çocuğunun çocuğu, torun", cumle: "Angonim okuldan çıkınca yanıma uğrayacak.", kategori: "günlük", emoji: "🧒", zorluk: "orta", references: [source.press(122)] },
  { id: 237, kibrisca: "Avaracı", anlam: "İşi gücü olmayan veya boş gezen kişi", cumle: "Yaz tatilinde birkaç gün avaracı dolaştım, sonra işe döndüm.", kategori: "günlük", emoji: "🚶", zorluk: "orta" },
  { id: 238, kibrisca: "Çizi", aliases: ["Cizi"], anlam: "Suyun akması için açılmış dar kanal, su arkı", cumle: "Bahçenin kenarındaki çizi tıkanınca su fidelerin yanından taştı.", kategori: "mekan", emoji: "💧", zorluk: "orta" },
  { id: 239, kibrisca: "Genabla", aliases: ["Genapla"], anlam: "Yengeye verilen ad veya ona seslenmek için kullanılan söz", cumle: "Genabla, pazar dönüşü bize de uğrar mısın?", kategori: "günlük", emoji: "👋", zorluk: "zor" },
  { id: 240, kibrisca: "Iskaloşa", anlam: "Yüksekte çalışan işçiler için kurulan geçici çalışma iskelesi", cumle: "Duvarı boyamadan önce iskaloşayı avluda kurdular.", kategori: "alet", emoji: "🪜", zorluk: "zor" },
  { id: 241, kibrisca: "Koçan", anlam: "Günlük konuşmada tapu veya ruhsat belgesi", cumle: "Evin koçanı eski dosyanın içinde kalmış.", kategori: "günlük", emoji: "📄", zorluk: "orta" },
  { id: 242, kibrisca: "Monobadi", anlam: "Yürüyerek geçilen dar patika", cumle: "Ana yola çıkmadan zeytinliğin içindeki monobadiden geçtik.", kategori: "mekan", emoji: "🥾", zorluk: "zor" },
  { id: 243, kibrisca: "Talvar", anlam: "Üzerine asma sarılan çardak", cumle: "Öğle sıcağında kahvemizi talvarın gölgesinde içtik.", kategori: "mekan", emoji: "🍇", zorluk: "orta" },

  { id: 244, kibrisca: "Golan", anlam: "Belden bağlanan kemer", cumle: "Golanı bir delik daha sıkıp yola çıktı.", kategori: "günlük", emoji: "👖", zorluk: "orta", references: [source.words(20)] },
  { id: 245, kibrisca: "Peki", anlam: "Kapıyı kapalı tutan kilit", cumle: "Pekiyi değiştirince yeni anahtar yaptırdık.", kategori: "alet", emoji: "🔒", zorluk: "orta", references: [source.words(20)] },
  { id: 246, kibrisca: "Pekilemek", anlam: "Bir kapıyı kilitlemek", cumle: "Herkes çıktıysa dükkânın kapısını pekile.", kategori: "günlük", emoji: "🔑", zorluk: "orta", references: [source.words(20)] },
  { id: 247, kibrisca: "Luvana", anlam: "Kıbrıs’ta çorbası yapılan bir baklagil", cumle: "Luvana çorbasını pişirip sofraya limonla getirdik.", kategori: "yemek", emoji: "🥣", zorluk: "zor", references: [source.food(5)] },
];

export const kategoriler = [
  "günlük", "argo", "deyim", "anlam farkı", "ünlem",
  "yemek", "kültür", "sevgi", "doğa", "alet", "araç", "mekan",
] as const;

export type Kategori = (typeof kategoriler)[number];
