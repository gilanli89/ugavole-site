# Çukur Rallisi 3D

> Bu sayfa ilk 3D sürümün arşividir. Güncel araçlar, kameralar, polis ve arkadaş yarışı için [v5 oyun kılavuzuna](./cukur-rallisi-v5.md) bakın.

Oyun [Ugavole Oyunlar](https://ugavole.com/oyunlar) sayfasında çalışır. Görüntü sürümünü `public/oyunlar/cukur-rallisi/build.json` belirler. Bu değişiklik [v4 sürüş kurallarını](./cukur-rallisi-v4.md), skor tablosunu ve kayıtlı araç haklarını korur. Veritabanı değişikliği gerekmez.

## Sürüş

- Gündüz veya geceyi seç. Araç kartlarına dokunarak beş modeli inceleyebilir, garajdaki aracı sürükleyerek döndürebilirsin. Ada Mini ve Aile Vagonu başlangıçta açık.
- Telefonda **Yola Çık** ile gaz otomatik açılır. Yatay kaydırarak, yolun sağına veya soluna dokunarak ya da oklarla şerit değiştir. **Fren** düğmesini basılı tutmak sabit gazı kapatır. Yeniden hızlanmak için **Gaz** düğmesine dokun.
- Bilgisayarda oklar veya WASD ile sür. Boşlukla fren yap. G sabit gazı, C kamerayı, M sesi değiştirir. P veya Esc ile mola ver. Hız göstergesine dokunarak da sabit gazı açıp kapatabilirsin.
- Yeşil tamir çantası aracını onarır. Radar noktasından en fazla 60 km/sa hızla geç. Polis kontrolünde durup istenen evrakı göster. Duraklatma veya kontrolden sonra gaza yeniden bas.
- Boş takma adla deneme turu tarayıcı içinde kalır. Puan tablosuna girmek ve garaj puanı kazanmak için takma ad kullan. Bağlantı kesildiğinde çevrimdışı oynanan tur skor tablosuna eklenmez.

## Uygulama

- `src/components/games/cukur-rallisi/world/` içinde araçlar, 3D yol, trafik, bitkiler, gündüz/gece aydınlatması ve iki takip açısı yer alır. Three.js yalnızca oyun sayfasında, WebGL 2 bağlamı alınabildiğinde yüklenir. Doku dosyaları oyunla aynı sunucudan gelir.
- `world/track.ts` her oyun kilometresini 1000 / 12 sahne metresine ölçekler. Konum ve açı eğri üzerindeki mesafeden hesaplanır. Teker dönüşü, araç gövdesi ve sabit yol işaretleri aynı koordinat sistemindedir. Engellerin çarpışma derinliği simülasyonla aynıdır.
- `presentation.ts` iki fizik adımı arasındaki konumu görüntü için hesaplar. Simülasyon adımı 1/60 saniye kalır. Tarayıcı takma adlı tur sonunda yalnızca tur kimliği, kare sayısı ve girdileri yollar. [Skor doğrulayıcısı](../src/components/games/cukur-rallisi/replay.ts) turu aynı başlangıç değeriyle yeniden oynatır.
- Sürüşte sürekli düşük kare hızında yalnız çizim çözünürlüğü düşer. Yol bölümleri mesafeye göre görünür olur, uzaktaki binalarda ayrıntı azalır, trafik nesneleri tekrar kullanılır. Arka planda oyun duraklar. Sistem hareket azaltma ayarı kamera salınımını, darbe sarsıntısını ve flaşları azaltır.
- WebGL 2 bulunmadığında klasik Canvas görünümü kullanılır. Grafik bağlamı kaybolursa sürüş duraklar, kullanıcı aynı turu klasik görünümde sürdürebilir. Bu görünümde gece, döndürme ve kaput kamerası bulunmaz.

## Görsel kaynaklar

- Araç gövdeleri, jantlar, ışıklar, yol geometrisi ve çevre elemanları bu oyun için kodla modellendi. Garaj kartlarındaki beş WebP görseli aynı araç modellerinden alındı. Başlıklarda Barlow Condensed kullanılır.
- [Beşparmak arka planı ve mevcut pano görselleri](./cukur-rallisi-v3.md#görsel-kaynaklar) korundu.
- [Poly Haven CC0 lisanslı](https://polyhaven.com/license) [Asphalt Track](https://polyhaven.com/a/asphalt_track), [Rock Face 03](https://polyhaven.com/a/rock_face_03) ve [Rocky Terrain](https://polyhaven.com/a/rocky_terrain) yüzeyleri WebP olarak oyuna eklendi. Asfalt ve kireçtaşı için normal haritaları da kullanılır.
- Yer ve doku seçimi için [Girne–Lefkoşa ana yolu](https://www.kibrisgenctv.com/suruculere-uyari-girne-lefkosa-ana-yolunda-aydinlatma-calismasi-yapiliyor), [Ciklos bağlantısı](https://www.mykibris.com/haber/ciklos-baglanti-yolu-yarin-aciliyor-53269), [Boğaz kavşağı](https://haberkibris.com/girne-bogaz-kavsaginda-trafik-lambasi-uygulamasi-basliyor-1607-2025-06-23.html) ve [Gönyeli yolu](https://www.mykibris.com/kktc/haber/gonyeli-cemberi-koprulu-kavsak-arasi-girne-istikameti-ay-sonuna-kadar-trafige-kapali-68740) fotoğraflarına bakıldı. Bu fotoğraflar oyuna eklenmedi. Yol çizgisi, yamaçlar ve bitki dağılımı oyun ölçeğine göre yorumlandı.
- Çam gövdelerinde [Pine Bark](https://polyhaven.com/a/pine_bark), zeminde [Withered Grass](https://polyhaven.com/a/withered_grass) kullanılır. İkisi de [Poly Haven CC0](https://polyhaven.com/license) dokusudur. WebP dosyaları [cam-kabugu.webp](../public/oyunlar/cukur-rallisi/cam-kabugu.webp) ve [kuru-ot.webp](../public/oyunlar/cukur-rallisi/kuru-ot.webp) olarak saklanır.
- [yamac-bitkileri.webp](../public/oyunlar/cukur-rallisi/yamac-bitkileri.webp) yerleşik Imagegen ile saydam arka planlı yeni görsel üretimi modunda oluşturuldu. Çamın iki dal biçimi, zeytin, maki, servi ve kuru ot ayrı UV bölgelerinden üç boyutlu bitkilere uygulanır. [agaclar.webp](../public/oyunlar/cukur-rallisi/agaclar.webp) aynı modellerin altı ortografik görünümünden oluşturuldu ve yalnızca klasik Canvas modunda yüklenir.
- [Bitki yerleşimi](../src/components/games/cukur-rallisi/world/vegetation.ts) sabit başlangıç değerleriyle oluşturulur. Çamlar geçide doğru sıklaşır, inişte yerlerini daha açık bir araziye bırakır. Yön levhaları ve panolar için görüş boşluğu ayrılır. Kökler zeminin üçgenlerine hizalanır. Kaya boyutu yakındaki gövdelere göre sınırlanır. Ağaç diplerinin gölgesi zeminin renklerine başlangıçta işlenir.
- [Paylaşım kapağı](../public/oyunlar/cukur-rallisi/ralli-3d.jpg) oyunun güncellenen garajından alındı.

### Bitki dokusu için kullanılan son istem

```text
Use case: photorealistic-natural. A production ready botanical cutout texture atlas for the three-dimensional trees and ground vegetation of the real Girne to Lefkoşa mountain road in northern Cyprus. Make a landscape 3:2 image, exactly 3 columns and 2 rows of 6 isolated photographic botanical samples on a completely transparent background. All cells are the same size, each sample centered in its own square with narrow but complete clear gutters on all four sides. No overlap, no cropping, no lines or labels. Viewed laterally, highly detailed natural fine edges with transparent gaps among the needles and twigs. First row: LEFT a broad spreading outer bough of an old Cyprus red pine (Pinus brutia), with dense masses of grey-green pine needles in an asymmetric low horizontal cloud over dark reddish twigs rising from a single branch fork at the lower center. CENTER a second different irregular dense upward branching tuft of Cyprus red pine foliage with many deep forest green needle clusters, branching from below and a few lighter new shoots, the whole bough is visible. RIGHT a full fan of many fine silvery sage green narrow olive leaves on a woody olive bough with a short branch base at bottom center. Second row: LEFT a dense natural wide rounded irregular roadside mastic shrub (Pistacia lentiscus) with small deep olive green leaves, woody brown thin stems at base. CENTER an entire single naturally growing Mediterranean cypress tree, narrow pointed ragged column of very dark green foliage with bottom of the trunk visible. RIGHT a wide untidy patch of dry wild straw colored Cyprus roadside grasses, pale green lower blades, dead straw and fine tall golden oat seed stems in a ragged mass, no ground. Keep foliage rich in texture, realistic and softly lit with neutral daylight, darker inner branches and natural highlights along outer edges. All six specimens stand on their own with cutout alpha. No garden flowers, no tropical species, no backgrounds, no people, no pots, no text, no shadows on the ground, no illustration.
```

## Kontrol

```sh
npm ci
node --import tsx --test tests/cukur-3d.test.ts tests/cukur-vegetation.test.ts tests/cukur-rallisi.test.ts tests/cukur-replay.test.ts
npm test
npm run lint
npm run build
npm run start
```

Yerel tarayıcı testinde hem dikey hem yatay ekranı dene. Başlangıç, iki parmakla kontrol, duraklatma, sekme değişimi, kontrol kartları, sonuç ekranı ve klasik görünüme geçişi doğrula. Skor kaydını sınarken canlı sıralamaya test verisi gönderme. Yerel bir başlangıç değeriyle girdileri kaydet, ardından `replayRun` sonucuyla karşılaştır.
