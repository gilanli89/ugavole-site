/**
 * Original entertainment copy. Each card pairs a sign-specific observation
 * with a practical, low-stakes prompt. Periods have separate editorial framing.
 */
export const zodiacSigns = [
  { id: "aries", name: "Koç", symbol: "♈", dates: "21 Mart – 19 Nisan", themes: [
    ["Hızlı bir başlangıç her zaman hızlı bir bitiş istemez.", "Aklındaki en küçük işi seç, bitince sıradakine geç."],
    ["Bir fikri ilk söyleyen olmak, onu tek başına taşımak zorunda olduğun anlamına gelmez.", "Güvendiğin birine ‘Sen neyi değiştirirdin?’ diye sor."],
    ["Sabırsızlık bazen bir şeyin fazla uzadığını değil, kararın hâlâ netleşmediğini gösterir.", "Ertelediğin konuya neyin engel olduğunu tek cümleyle yaz."],
    ["Rekabet duygusunu kendine çevirmek daha keyifli olabilir.", "Kendini başkasıyla değil, geçen seferki halinle karşılaştır."],
    ["Kalabalık bir plan, hevesini dağıtabilir.", "Seni en çok heyecanlandıran buluşmaya ya da uğraşa gerçekten zaman ayır."],
  ] },
  { id: "taurus", name: "Boğa", symbol: "♉", dates: "20 Nisan – 20 Mayıs", themes: [
    ["Tanıdık bir düzenin iyi gelen tarafıyla sırf alıştığın tarafı aynı şey değil.", "Bir günlük rutinin hangi kısmını özellikle sevdiğini fark et."],
    ["Keyif bazen yeni bir şey almaktan değil, var olanı yeniden kullanmaktan gelir.", "Uzun zamandır rafta duran bir kitabı ya da fincanı çıkar."],
    ["Bir anlaşmazlıkta ısrarın arkasında iyi anlatılmamış bir ihtiyaç olabilir.", "Karşı tarafı ikna etmeden önce senin için neyin önemli olduğunu söyle."],
    ["Küçük bir değişikliği denemek, alıştığın düzeni terk etmek değildir.", "Her zamanki rotana bir yeni durak ekle."],
    ["Hızını kendin seçtiğinde yaptığın işin tadını daha rahat çıkarırsın.", "Bölünmeden ilgilenebileceğin tek bir şeye sakin bir zaman ayır."],
  ] },
  { id: "gemini", name: "İkizler", symbol: "♊", dates: "21 Mayıs – 20 Haziran", themes: [
    ["İyi bir soru, art arda gelen beş yeni fikirden daha işe yarayabilir.", "Merak ettiğin tek bir şeyin peşine biraz daha düş."],
    ["Bir sohbeti uzatan şey bazen yeni konu değil, yarım kalmış bir cümledir.", "Son konuşmada üstünden atladığın bir ayrıntıyı yeniden sor."],
    ["Açık kalan on sekme arasından birini kapatmak da ilerlemedir.", "En çok ihtiyacın olan notu sakla, kalanını sonra ele al."],
    ["Espri ortamı rahatlatır; kimi zaman açık bir cümle daha sıcak gelir.", "Birine takılmak yerine gerçekten neyi takdir ettiğini söyle."],
    ["Değişiklik ihtiyacı, bütün planı değiştirmek anlamına gelmez.", "Alıştığın bir uğraşı başka bir yerde ya da başka biriyle dene."],
  ] },
  { id: "cancer", name: "Yengeç", symbol: "♋", dates: "21 Haziran – 22 Temmuz", themes: [
    ["Birine alan açmakla onun sorumluluğunu üzerine almak farklı şeyler.", "Bir yakınını dinlerken çözüm mü, sohbet mi istediğini sor."],
    ["Anılar bugüne eşlik edebilir; bugünün yerini tutmak zorunda değiller.", "Sevdiğin bir eski alışkanlığı bugünkü hayatına uyarlamayı dene."],
    ["İçine attığın bir kırgınlık, karşı tarafın aklına hiç gelmemiş olabilir.", "Bir örnek üzerinden, suçlamadan neye üzüldüğünü anlat."],
    ["Bazen evin rahatlığı, hazırlıktan çok sade bir buluşmada saklıdır.", "Birini uzun bir programa değil, kısa bir kahveye davet et."],
    ["Bir grubun ihtiyacını fark ettiğin kadar kendi ihtiyacını da fark etmeye değer.", "Plan yaparken sana iyi gelen bir ayrıntıyı açıkça öner."],
  ] },
  { id: "leo", name: "Aslan", symbol: "♌", dates: "23 Temmuz – 22 Ağustos", themes: [
    ["Bir işin görünür olması için bitmiş olması her zaman gerekmez.", "Uğraştığın bir şeyi güvendiğin birine göster, sadece bir nokta hakkında görüş iste."],
    ["Işığı paylaşınca etkisi azalmaz; bazen sohbet daha da canlanır.", "Fikri geri planda kalan birini anlatmaya davet et."],
    ["Bir işe emek vermekle her aşamasında öne çıkmak arasında seçim yapabilirsin.", "Kendine ‘Burası gerçekten benim işim mi?’ diye sor."],
    ["Övgü belirsiz kalınca hızla unutulur; somut olunca değer kazanır.", "Birine yaptığı hangi hareketin sende iz bıraktığını söyle."],
    ["Herkese seslenmektense bir kişiye gerçekten ulaşmak daha tatmin edici olabilir.", "Anlatmak istediğin fikri aklında tek bir dinleyiciyle dene."],
  ] },
  { id: "virgo", name: "Başak", symbol: "♍", dates: "23 Ağustos – 22 Eylül", themes: [
    ["Bir detayın düzelmesi ile bütün işin ilerlemesi aynı ölçü değil.", "Bir işi bitmiş saymak için gerekli en basit koşulu belirle."],
    ["Düzen sana hizmet ettiğinde işe yarar; onu ayakta tutmak başlı başına işe dönüşürse sadeleşebilir.", "Kullanmadığın tek bir listeyi, kuralı ya da tekrarı kaldır."],
    ["Birine fikir vermeden önce neyi zaten denediğini bilmek iyi bir başlangıçtır.", "Önerini bekletip önce bir ayrıntı sor."],
    ["Bir hatayı fark etmek değerli; aynı hatayı kafanda tekrar tekrar düzeltmek pek işe yaramayabilir.", "Öğrendiğin tek şeyi yazıp konuyu kapat."],
    ["Her şeyi önceden çözmek zorunda kalmadığında ayrıntılara başka bir gözle bakabilirsin.", "Planının küçük bir bölümünü açık bırak."],
  ] },
  { id: "libra", name: "Terazi", symbol: "♎", dates: "23 Eylül – 22 Ekim", themes: [
    ["İki seçeneğin de iyi tarafını görmek, tercih etmeye engel değil.", "Sana daha çok uyanı söylerken diğerini neden elemediğini açıklamak zorunda hissetme."],
    ["Nazik bir itiraz, hiç söylenmeyen bir itirazdan daha adil olabilir.", "Ortak kararda katılmadığın tek noktayı açıkça paylaş."],
    ["Birlikte geçirilen zamanın iyi hissettirmesi için kusursuz bir plan gerekmez.", "Başkalarının da kolayca değiştirebileceği sade bir öneri yap."],
    ["Estetik ayrıntılar bazen bir işi açar, bazen de onu gereksiz yere uzatır.", "En çok fark yaratacak bir ayrıntıyı seç; kalanını olduğu gibi bırak."],
    ["Bir arabulucunun da kendi tercihi olabilir.", "Herkesin fikrinden sonra değil, konuşmanın başında seninkini de söyle."],
  ] },
  { id: "scorpio", name: "Akrep", symbol: "♏", dates: "23 Ekim – 21 Kasım", themes: [
    ["Bir sözün arkasında ne olduğunu düşünmek doğal; bilmediğini bilmek de iyi bir başlangıç.", "Varsayım yerine kısa ve doğrudan bir soru sor."],
    ["Özelinde kalmasını istediğin bir şeyi paylaşmamak bir seçimdir; hiç konuşmamak zorunluluk değil.", "Rahatça anlatabileceğin kadarını kendi sınırınla paylaş."],
    ["Bir konu ne kadar ilgini çekerse çeksin, bütün gününü ona vermek zorunda değilsin.", "Derinleşmek istediğin şey için ayrı bir aralık ayır."],
    ["Eski bir inadı bırakmak, eski emeğini inkâr etmek anlamına gelmez.", "Devam etmek istemediğin bir alışkanlığı neden sürdürdüğünü düşün."],
    ["Samimi bir teşekkür, uzun bir açıklamadan daha etkili olabilir.", "Birinin senin için yaptığı küçük ama anlamlı bir şeyi hatırlat."],
  ] },
  { id: "sagittarius", name: "Yay", symbol: "♐", dates: "22 Kasım – 21 Aralık", themes: [
    ["Keşif için uzaklaşman şart değil; alıştığın yerin gözünden kaçan bir tarafı da yeter.", "Yakınında hiç uğramadığın bir sokak, sergi ya da kitapçı seç."],
    ["Bir fikri genişletmeden önce neye dayanarak düşündüğünü bilmek sohbeti zenginleştirir.", "Duyduğun ilginç bir şeyi aktarmadan önce kaynağına bak."],
    ["Plan yapmak özgürlüğü azaltmak zorunda değil, doğru yerde ona zaman açabilir.", "Açık kalmasını istediğin zaman dilimini en baştan ayır."],
    ["İyi niyetli bir laf, aceleye geldiğinde bambaşka duyulabilir.", "Sözünü espriyle kapatmak yerine asıl demek istediğini tamamla."],
    ["Hevesin açtığı kapıdan içeri girmek için bir sonraki küçük adım yeterli olabilir.", "Merak ettiğin bir konuda deneme yapacağın ilk fırsatı seç."],
  ] },
  { id: "capricorn", name: "Oğlak", symbol: "♑", dates: "22 Aralık – 19 Ocak", themes: [
    ["Yapılacaklar listesi, önemli olanı göstermiyorsa sadece yükü sayar.", "Bitmesi zorunlu dediğin işi seç ve kalanına başka gözle bak."],
    ["Yardım istemek sorumluluğu bırakmak değil, sınırlarını daha açık söylemektir.", "Birine net bir parça iş ve gerçekçi bir süreyle danış."],
    ["İlerlemeyi görmek için yalnız sonuca bakarsan yolun yarısı görünmez.", "Akşam kendine ‘Neyi daha kolay yapabiliyorum?’ diye sor."],
    ["İşi düzgün yapmak kadar ne zaman duracağını bilmek de bir beceri.", "Bir uğraşa başlarken bitireceğin saati de belirle."],
    ["Ciddi bir planın içinde keyfe yer açmak ciddiyetini bozmaz.", "Ertelediğin küçük bir zevki günün sonuna hapsetmeden takvime koy."],
  ] },
  { id: "aquarius", name: "Kova", symbol: "♒", dates: "20 Ocak – 18 Şubat", themes: [
    ["Alışılmadık bir fikir, en basit örneğiyle daha kolay anlaşılır.", "Fikrini soyut kalmadan tek bir günlük örnekle anlat."],
    ["Bir topluluğun bütün sorunlarını çözmeden de faydalı bir şey yapabilirsin.", "Birlikte denenebilecek küçük bir iyileştirme öner."],
    ["Kendi alanını korumak için sebeplerini herkese ispatlamak zorunda değilsin.", "Yapmak istemediğin bir şeye dolandırmadan kibarca hayır de."],
    ["Bir şeyi yeniden tasarlamadan önce neyin zaten iyi çalıştığını görmek zaman kazandırır.", "Düzenin korumak istediğin tek parçasını not et."],
    ["Yeni fikri destekleyecek kişi, onu en çok sorgulayan kişi de olabilir.", "Bir önerini ilk itiraz edenin gerekçesini kesmeden dinle."],
  ] },
  { id: "pisces", name: "Balık", symbol: "♓", dates: "19 Şubat – 20 Mart", themes: [
    ["Hayal kurduğun şeyin tamamını gerçekleştirmeden de içinden bir parça alabilirsin.", "Aklındaki sahneyi, melodiyi ya da cümleyi kısa bir notla yakala."],
    ["Birinin ruh halini sezmen, nedenini bildiğin anlamına gelmez.", "Önce basitçe nasıl olduğunu sor; duyduğuna alan bırak."],
    ["Esnek olmak, bütün boş zamanını başkalarının planına vermek değildir.", "Tek başına değerlendireceğin bir aralığı önceden ayır."],
    ["Dağınık bir düşünce bazen masada değil, kısa bir yürüyüşte toparlanır.", "Aklındaki soruyla biraz dışarı çık; cevabı hemen zorlamamayı dene."],
    ["Sevdiğin bir uğraşa dönmek için ortaya iyi bir sonuç çıkarman gerekmez.", "Yarım kalmış küçük bir yaratıcı işi sırf keyif için yeniden aç."],
  ] },
] as const;
