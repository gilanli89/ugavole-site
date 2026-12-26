# Çukur Rallisi 3D · Lefkoşa yarışı

[Oyunu aç](https://ugavole.com/oyunlar) · [Önceki 3D sürüm](./cukur-rallisi-3d.md) · [Oyun kodu](../src/components/games/cukur-rallisi/)

Girne’den çıkıp 30 km’lik parkuru olabildiğince kısa sürede tamamla. İki sürücü de bitirirse çevirmesiz bitiren kazanır. İkisinin de durumu aynıysa ceza süreleri eklendikten sonra daha hızlı olan kazanır. Genel puan tablosu ve aynı tarayıcıdaki en hızlı temiz tur ayrı tutulur. “Temiz tur” polis tarafından durdurulmadan varmak demektir.

Parkur, hız bölgeleri ve radar konumları oyun için kurgulandı. Hız ve kemer ihlallerinin TL karşılığı ile ceza puanı aşağıdaki KKTC cetveline göre hesaplanır. Tutanak sadece oyun içindedir. Gerçek bir ödeme veya ehliyet işlemi yapılmaz.

## Yükleme ve serbest sürüş

Açılıştaki yüzde, grafik motorunun ve yol görüntülerinin hazırlanmasını izler. Oynanabilir ilk kare çizildiğinde %100 olur. Yüksek çözünürlüklü ayrıntılar arka planda yüklenir. 3D görünüm gecikirse oyun klasik görünümde açılabilir. Devam eden bir turda görünüm otomatik olarak 3D’ye geçmez.

[Serbest sürüş için ayrılan takma ad](../src/components/games/cukur-rallisi/garage-access.ts) girildiğinde garajdaki tüm araçlar seçilebilir. Adı silmek ya da değiştirmek normal kilitleri geri getirir. Tur sonucunda puan görünür. Garaj bakiyesi, kişisel rekorlar ve genel sıralama değişmez. Sunucu bu adla puanlı tur başlatma ve bitirme isteklerini reddeder. Skor tablosu önceki kayıtları da süzer.

## Yol kenarı panoları

Her turda dört ayrı pano yer alır. Sürüş sırasıyla Nethouse 3,8. km’de, Hızlı O Kurye 10,5. km’de, Macro Süpermarket 15,8. km’de ve Ugavole 27,2. km’de görünür. 3D ve klasik görünüm [aynı konum ve logo listesini](../src/components/games/cukur-rallisi/billboards.ts) kullanır.

[Hızlı O’nun logo dosyası](https://www.hizl.io/assets/brand/hizlio-logo.webp) değiştirilmeden oyuna eklendi. Çizim sırasında şeffaf kenar boşlukları dışarıda bırakılır. Macro’nun oyun içi vektör çizimi [Lefkoşa](https://www.discoverkktc.com/details/shopping/408/macro-supermarket) ve [Güzelyurt](https://cyprus-faq.com/tr/north/organizations/shops/food-products/macro-supermarket-guzelyurt/) mağazalarındaki tabelalardan uyarlandı. Oyun tüm logoları kendi sunucusundan yükler.

## Kontroller

| İşlem | Telefon | Bilgisayar |
| --- | --- | --- |
| Hızlan | Başlangıçta otomatik. Frenden sonra GAZ’a dokun | ↑ veya W |
| Sabit gaz | Hız göstergesi veya Sabit gaz düğmesi | G |
| Fren | FREN’e basılı tut | ↓, S veya boşluk |
| Şerit değiştir | Yana kaydır, yolun iki yanına dokun veya okları kullan | ←, →, A, D |
| Kemer | Kalkan simgesi | K |
| Hız sınırlayıcı | Hız sınırı levhası | L |
| Takip, sürücü, kaput | Kamera simgesi | C |
| Ses | Hoparlör simgesi | M |
| Duraklat | Duraklat düğmesi | P veya Esc |

Kemer başlangıçta takılı, hız sınırlayıcı kapalıdır. İkisi de garajda ve normal sürüşte değiştirilebilir. Sabit gaz hız sınırını izlemez. Sınırlayıcı sınır düşüşüne yaklaşırken yavaşlar. Yüksek hızda son anda açıldığında fren mesafesi gerekir. Kemer olmadan çarpışma hasarı yüzde 40 artar. Emniyet şeridinde yedi saniyeden uzun kalınca araç hasar alır.

## Araç seçimi

| Oyundaki araç | Kayıt kimliği | Puanlı tur için gereken garaj puanı |
| --- | --- | ---: |
| Suzuki Swift Sport | `ada` | 0 |
| Tofaş Şahin | `aile` | 0 |
| BMW M3 E46 | `gecit` | 1.800 |
| Mercedes G 63 G-Wagon | `mesarya` | 5.000 |
| Şimşek R | `simsek` | 9.000 |

Önceden açılan araçların kimlikleri korunur. Kilitli bir aracı seçip **Test sürüşü** düğmesine dokunarak hemen kullanabilirsin. Test sürüşü, takma adsız tur, düello ve bağlantılı meydan okuma genel tabloya veya garaj puanına yazılmaz. Takma adlı normal turda sunucu turu doğrular. Araçlar özgün oyun modelleridir. Hız, dayanıklılık, kokpit ve motor sesi değerleri oyun dengesi için tasarlanmıştır.

## Çevirmeler

[Denetim planı](../src/components/games/cukur-rallisi/encounters.ts) her turda 4–6 ekip yerleştirir. El radarı, üçayak ve gizli ekiplerin görüşe girdiği mesafe değişir. Mini harita denetim noktalarını önceden göstermez. Oyun hız ile kemer durumunu geçiş anında kaydeder. Sorunsuz geçiş 100 puan kazandırır.

### Trafik cezası

Polis ölçümü anında [hesaplanan ceza](../src/components/games/cukur-rallisi/traffic-fines.ts) evrak istenirken ve tutanakta görünür. Birlikte işlenen hız ve kemer ihlalleri ayrı satırlarda gösterilir. Oyun her çevirmenin tutarını ve ceza puanını tur toplamına bir kez ekler. Daha sonra kemer takmak, evrak yenilemek veya reklam izlemek bu değerleri değiştirmez.

Oranlar ve ceza puanları [KKTC Resmî Gazete, 2 Nisan 2025, sayı 68, 16/2025 sayılı değişiklik yasası, madde 5 ek cetvelinde](https://basimevi.gov.ct.tr/Portals/6/2025/68.pdf?ver=2025-03-28-110027-793#page=13) yer alır. TL değerleri [Gelir ve Vergi Dairesinin 1 Temmuz 2026 tarihinden itibaren geçerli 70.893 TL brüt aylık asgari ücret duyurusuna](https://vergi.gov.ct.tr/duyurular/1-temmuz-2026-tarihinden-itibaren-gecerli-olacak-asgari-ucret/) göre hesaplanır.

| Kod | İhlal | Oran | Oyundaki tutar | Ceza puanı |
| --- | --- | ---: | ---: | ---: |
| 001 | Hız sınırını 1–20 km/sa aşma | %10 | 7.089,30 TL | 10 |
| 002 | Hız sınırını 21–40 km/sa aşma | %15 | 10.633,95 TL | 30 |
| 161 | Hız sınırını 40 km/sa üzerinde aşma | %25 | 17.723,25 TL | 50 |
| 072 | Kemer takmama | %20 | 14.178,60 TL | 10 |

Hesap, ekranda görülen tam sayı radar ölçümünü kullanır. Toplamlar kuruş cinsinden tutulur. Yeni turda sıfırlanır. Tarife değiştiğinde [hesaplama dosyasını](../src/components/games/cukur-rallisi/traffic-fines.ts) ve [sınır değer testlerini](../tests/cukur-fines.test.ts) birlikte güncelle.

### Oyun puanı ve süre

Tutanaktaki TL tutarı ve trafik ceza puanı sıralamaya veya garaj bakiyesine ek bir kesinti getirmez. Tur puanı ve süre aşağıdaki oyun kurallarına göre değişir.

| Olay | Süreye ek | Puan kesintisi |
| --- | ---: | ---: |
| Sınırı 1–30 km/sa aşma | 7 sn | 180 |
| Sınırı 30 km/sa değerinden fazla aşma | 12 sn | 180 |
| Kemersiz geçiş | 6 sn | 120 |
| Dur ihtarında geç fren | 3 sn | 0 |

İhlaller toplanır. Sola çekme sırasında fren yap. Memur camına gelince istenen belgeleri göster, gerekirse tur puanınla yenile ve istenirse üfleme düğmesine bas. Eksik belgeleri telefonla getirtme seçeneği kaldırıldı. Tutanağı alırken kemeri takabilirsin. İşlem süresince saat işler. Duruş öncesi sabit gaz etkinse çıkışta yeniden etkinleşir.

### Tur cüzdanı ve nezarethane

[Oyun kuralları](../src/components/games/cukur-rallisi/wallet.ts) her sürücüye tur başında 15.000 TL verir. Yeterli bakiyede **Öde ve devam et** tutarı kuruşu kuruşuna düşer. Tutar bir kuruş bile eksikse memur karakola gidişi bildirir. Nezarethanede 20 saniye dolduğunda **Ücretsiz çık** açılır. Bu sürede tur saati ilerler. Oyunu duraklatmak tahliye süresini de durdurur. Bekleyerek çıkmak bakiyeyi tüketmez. Tutanak toplamı ile ödenen tutar tur sonunda ayrı görünür.

Bakiye, nezarethane ve erken tahliye tamamen oyun kurgusudur. Gerçek bir tahsilat, para ödülü veya yasal işlem yoktur. Arkadaş yarışları dahil her yeni turda cüzdan, trafik ceza puanı, ödemeler ve ödüller sıfırlanır.

### Ödüllü tanıtım

Her tutanakta bir kez **Reklam izle** ile 8 saniyelik bir Ugavole tanıtımı izlenebilir. [Kıbrıslıca kelime testi](https://ugavole.com/quiz/kibrislica) için hazırlanmış üç sessiz film sırasıyla gancelli, pirilli ve garavulli sözcüklerini gösterir. Videolar isteğe bağlıdır ve yalnızca düğmeye dokununca aynı alan adından yüklenir. Standart AdSense alanlarıyla veya ücretli reklam ağıyla bağlantısı yoktur.

[Video bileşeni](../src/components/games/cukur-rallisi/RewardVideo.tsx) tam oynatımı, normal hızı, geçen zamanı ve gerçek bitiş olayını kontrol eder. İleri sarma, sekmeyi gizleme, erken kapatma veya yükleme hatasında ödül verilmez. Aynı tutanakta tekrar denenebilir. Sunucu tekrar oynatırken başlangıç, süre, tutanak ve tek ödül koşullarını doğrular. Tarayıcı dışındaki bir reklam ağından izlenme doğrulaması alınmaz.

Ödül 32.000 oyun TL’si ve 500 oyun puanıdır. Ödeme için yeterli bakiyeye ulaştığında **Öde ve çık** ile erken ayrılabilirsin. Film oynarken süre dolarsa bakiyen korunur. Bonus oyun puanı turda gösterilir. Genel sıralama, garaj ve kişisel rekor için yalnızca sunucunun hesapladığı sürüş puanı kullanılır.

## Arkadaşla yarış

1. Ev sahibi garajda model seçip **Arkadaşla yarış** düğmesine dokunur. Bağlantıyı paylaşabilir veya arkadaşına QR kodunu okutabilir. Dar ekranda kodu görmek için davetin yanındaki QR simgesine dokunulur.
2. Arkadaşı bağlantıyı açar. İki oyuncu **Hazırım** dedikten sonra ortak geri sayım başlar. İki tarayıcı da aynı model ve parkur başlangıç değeri ile yarışır. Kemer, sınırlayıcı ve kamera her sürücünün kendi tercihidir.
3. Mavi işaretli araç diğer oyuncudur. Çarpışma hesaplarına katılmaz. Molada düello süresi ilerler. Tur bittikten sonra iki taraf isterse aynı odada yeni parkur planıyla rövanş başlar.

[Düello](../src/components/games/cukur-rallisi/duel.ts) iki tarayıcı arasında [Supabase Realtime Broadcast](https://supabase.com/docs/guides/realtime/broadcast) kullanır. `#duello=` davet kodu odanın adresidir. Bağlantıya sahip biri boş kontenjana katılabilir. Genel yayına açık bir kanaldaki bu yarış kimlik doğrulamalı bir turnuva sunmaz. Hareket, süre, ceza, tur ve bağlantı durumu paylaşılır. İletilerde takma ad, garaj kimliği, çerez veya gerçek konum yoktur. Rakipten gelen veri genel tabloya yazılmaz. Karşı bağlantı kesilirse arayüz beklemeyi veya kesintiyi gösterir. Yola çıktıktan sonra iki tarayıcı da açık kalırsa üç dakikaya kadar süren veri kesintilerinde durum paylaşımları seyrekleşir ve bağlantı döndüğünde kaldığı yerden yenilenir. Sayfayı kapatmak veya yenilemek aynı sürüşü geri getirmez.

**Meydan oku** tek başına tamamlanan turu farklı zamanda paylaşır. [Tekrar kodu](../src/components/games/cukur-rallisi/challenge.ts) başlangıç değeri, araç, kare sayısı ve sürüş girdilerini `#meydan=` içine kaydeder. Hedef süre ve duruşlar diğer cihazda tekrar simüle edilir. Süreyi doğrudan bağlantıdan kabul etmez. Takma ad içermez. [Kart](../src/components/games/cukur-rallisi/rallyCard.ts) cihazda 1080 × 1350 PNG olarak üretilir. QR kodu 650 karaktere kadar turu açar. Daha uzun bağlantılarda kart oyuna gider ve sürücüye turu ayrıca göndermesi önerilir.

## Grafik ve ses

- [Yol](../src/components/games/cukur-rallisi/world/track.ts), araçlar, tabelalar ve harita aynı 3D eğriyi izler. Bir oyun kilometresi 1000 / 12 sahne metresidir. Araç dünya koordinatlarında hızına uygun metre/saniye ile ilerler. Oyuncunun paylaştığı yol kaydından, inişteki uzun sol viraj, metal bariyerler, çalılar, yön işaretleri ve sürücü bakış açısı için yararlanıldı. Video ve sesi oyun dosyalarına eklenmedi.
- [Kokpit](../src/components/games/cukur-rallisi/world/cockpit.ts) ilk seçimde kurulur. Direksiyon hem yolun eğrisine hem şerit değişimine tepki verir. İbreler ile motor sesi aynı vites hesabını kullanır. Cam kenarında hafif yansıma vardır. Çevirmede kamera memurun tarafına geçer.
- İlk 3D görüntüde [dokuz dokunun küçük sürümleri](../src/components/games/cukur-rallisi/world/preview.json) tek bir WebP dosyasından okunur. Yüksek çözünürlüklü dokular arka planda indirilir ve kare başına bir doku yenilenir. Doku kaynakları değişince `node scripts/cukur-preview.mjs` komutuyla `ilk-5.webp` dosyasını yeniden oluştur. İlk paket veya 3D kodu 6,5 saniyede yüklenmezse klasik görünüm de hazırlanır. Klasik görünümde başlayan bir sürüşte 3D’ye geçiş garaja dönene kadar bekler.
- Mobilde çizim çözünürlüğü kare süresine uyarlanır. WebGL 2 olmayan cihazlarda klasik Canvas çizimi kullanılır. Bu görünümde kamera ve ışık seçimi yoktur. Grafik bağlamı kaybolursa sürüş duraklar. Sistem hareket azaltma tercihi kamera salınımını ve sarsıntıları sınırlar.
- Araç, görevli, bina, refüj ve trafik geometrileri projede üretilir. Motor ve yol sesi Web Audio ile çalışır. `ikaz.mp3`, `kase.mp3` ve `kilit.mp3` Sound ile oluşturulan kısa efektlerdir. Oyun müzik örneği içermez.

## Yayın ve skor uyumluluğu

İstemci derlemesi, oyuncu bağlantısı için mevcut `NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_ANON_KEY` ortam değişkenlerini kullanır. Yönetici anahtarı yalnızca sunucu tarafındadır. Bu sürüm için veritabanı şeması değişmez. 006–009 arası mevcut Çukur Rallisi geçişleri ve hizmet rolüne açık garaj işlevleri kullanılır.

- [Başlatma](../src/app/api/oyunlar/cukur-rallisi/start/route.ts) geçerli takma ad, araç ve sürüm alır. Mevcut v4 garaj işleviyle açılan bitmemiş kayıtta v4 için mesafe boştur. Sunucu v5 için `distance=0`, v6 için `distance=0, won=false` yazar. Yanıtta `id`, `seed` ve `version` döner.
- [Bitiş](../src/app/api/oyunlar/cukur-rallisi/finish/route.ts) `runId`, `frames`, `inputs` alır. Sunucu başlangıç kaydından kuralları seçer. v2–v5 tekrarları ve v5 davetleri eski kurallarla çalışır. v6’da telefon komutu reddedilir. Davetteki 11 ve 15 numaralı komutlar, videonun başlatıldığı ve ödülün alındığı kareleri kaydeder. 60 Hz simülasyonda sınır 72.000 kare ve 2.400 girdidir. Garaj, süre ve bitiş doğrulanır. Sunucu puanı yeniden hesaplar, önceden tamamlanan istek ikinci defa kazanç üretmez. Tur tamamlandığında mesafe, bitiş durumu ve puan tek işlemde yazılır. Biten v4, v5 ve v6 turları aynı puan tablosundadır. [Cüzdan testleri](../tests/cukur-wallet.test.ts) tahliye, tam bakiye, yarım video, tekrar ve eski bağlantıları kapsar.
- `public/oyunlar/cukur-rallisi/build.json` yayımdaki sürümü belirtir. Test oturumları genel skor tablosuna yazmadan misafir, test sürüşü ve arkadaş modu ile açılabilir.

```sh
npm test
NODE_OPTIONS=--conditions=react-server node_modules/.bin/tsx tests/cukur-api.smoke.ts
npm run lint
node_modules/.bin/tsc --noEmit
npm run build
```

API testi yerel bir PostgREST benzetimi kullanır. Canlı maç için iki ayrı tarayıcı oturumu gerekir. Oda dolu uyarısı, ortak kalkış, moladan dönüş, karşılıklı sonuç ve rövanşı ayrı ayrı kontrol et.

## Tasarım referansları

Memurun üniforması ve radar sahnesi için [Kıbrıs Genç TV](https://www.kibrisgenctv.com/lefkosa-ile-iskelede-asayis-ve-trafik-denetimi-3), [İnkılapçı](https://www.inkilapci.com/uc-ilcede-es-zamanli-denetim-505-arac-surucusu-rapor-39-arac-trafikten-men-edildi-42-kisi-tutuklandi) ve [DHA](https://www.dha.com.tr/teknoloji/trafidar-kktcde-hayata-gecirildi-2799063) görüntülerine bakıldı. Oyundaki yüz kurgusaldır.

Araç oranları ve gövde ipuçları için [Swift](https://www.globalsuzuki.com/globalnews/2017/0913.html), [Şahin](https://commons.wikimedia.org/wiki/File%3ATofas_Sahin_in_2013.jpg), [M3 E46](https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-m3-e46-portraet.html) ve [G Serisi](https://g-class.mercedes-benz.com/en/g-class-suv) görsel referansları incelendi. Bu sayfalardan görsel veya hazır model dağıtılmıyor.

## Görsel üretim kayıtları

ImageGen ile üretilen sahnelerin son istemleri aşağıdadır. Önceki bitki dokuları ve dağ panoraması için [3D sürüm notlarına](./cukur-rallisi-3d.md) bakılabilir.

### trafik-polisi.webp

```text
Original character art for a Turkish Cypriot web driving game, a single vertical 4:5 cinematic in-game dialogue portrait. A fictional 39-year-old Northern Cyprus traffic police officer, Mediterranean features, sun-tanned olive skin, short dark hair with a little grey at temples, short neat dark moustache, calm and authoritative attentive look, facing the driver, looking directly at us as he leans slightly towards the open car window to check paperwork. A white traffic police baseball cap with legible navy Turkish word “POLİS” and small dark checkered trim, a near-black navy short-sleeved uniform with shoulder tabs, a luminous lemon-yellow high-visibility vest with wide reflective silver strips, neat navy panel on left chest with white “POLİS”, shoulder radio, a small red striped white Northern Cyprus crescent-star flag shoulder patch. A dark clipboard and black pen held low at the bottom of the image. Clean premium realistic stylized 3D videogame key art, tactile fabric, detailed expressive face and visible eyes, sophisticated cinematic rim lighting with amber highlights and cooler blue soft shadows. Shallow depth of field, soft out-of-focus blue red patrol lights and wooded limestone hills of Cyprus behind him. Center the head and chest, allow generous breathing room above the full cap, visible shoulders. Eye-level medium shot, handsome natural expression with quiet authority. No other people, no palm trees, no weapon, no sunglasses, no text other than the two POLİS markings, no UI, watermarks, official logos, framing or borders. An original fictional civilian traffic stop.
```

### trafik-polisi-gece.webp

```text
Relight the provided fictional game officer portrait for the exact same scene during a night traffic stop. Preserve this specific fictional man, distinctive moustache, face, pose, white cap, both correctly spelled “POLİS” text markings, flag shoulder patch, radio, clipboard, uniform, expression, vehicle window border, composition and framing exactly. Only change lighting and time of day. Deep indigo sky with a dark forested mountain silhouette. Red and blue roof lights in soft bokeh from the police car behind him. Cinematic restrained blue rim light from camera right, red rim light on the opposite side. His face is clearly and warmly illuminated by soft dashboard light, with the eyes visible. Cool navy shadows on cloth, fluorescent yellow vest with reflective strips. Photorealistic high-end 3D character rendering. No additional details, text or logos. Same 4:5 aspect ratio.
```

### besparmak-aksam.webp

```text
Edit this wide mountain panorama into an atmospheric late golden hour in the Kyrenia range of Cyprus. This is a realistic driving game horizon texture that will wrap behind actual 3D terrain. Preserve the EXACT original 2:1 wide composition, ridge silhouettes, valley position, proportions and horizon height of the provided image. Alter only the light, sky and atmospheric perspective. Low rich orange filtered sunlight from off frame on the left rakes across the pale limestone cliffs and brings out their layered relief. A delicate warm luminous haze in the distant valley. A wide strip of soft golden peach near the horizon transitioning into vivid warm mauve in the delicate scattered narrow streaks of sunset altocumulus clouds, and a clear rich Mediterranean azure overhead. Cinematic, beautiful, optimistic, refined, natural color photography and very fine texture. Clear visibility. No visible sun disc, lens flare, text, UI, people, buildings, roads, power lines, vehicles, sea, palm trees or other new objects. Preserve the foreground rocks and scrub.
```
