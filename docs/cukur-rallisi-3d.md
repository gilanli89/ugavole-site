# Çukur Rallisi 3D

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
- Bitki dokusu yerleşik Imagegen ile saydam arka planlı yeni görsel üretimi modunda oluşturuldu. Oyunda kullanılan dosya [public/oyunlar/cukur-rallisi/bitkiler.webp](../public/oyunlar/cukur-rallisi/bitkiler.webp). Altı bitki dokusu, yol kenarındaki üç boyutlu dal ve yaprak yüzeylerine ayrı ayrı uygulanır.

### Bitki dokusu için kullanılan son istem

```text
Use case: photorealistic-natural. Asset type: square 3D racing game PBR foliage texture atlas, transparent background, for layering on the branches of Mediterranean Cyprus trees. Create an extremely sharp PHOTOGRAPHIC vegetation cutout atlas of exactly six distinctly separate natural foliage clusters, aligned in a strict grid of three columns and two rows in a landscape 3:2 canvas. Each specimen fits its own square cell without touching any border or other specimen. No background, true alpha transparency through the gaps in the leaves. All six are individual branch or clump cutouts, not entire trees. Each specimen's stem is oriented straight up from the bottom center of its own cell. Top left: dense fan of tiny silvery olive green leaves, narrow leaves on ramifying olive branches, many tips. Top center: a single detailed long feather palm frond, base bottom, tip straight up, natural spread of dozens of green pinnae. Top right: a full rounded spray of Mediterranean pine branches with dense yellow-green and deep dark pine needle tufts on spreading thin branches. Bottom left: lush bougainvillea spray, rich leafy green with many vivid magenta-pink flowers. Bottom center: full tall triangular cypress foliage spray, narrow rich deep green scales, thick dense cluster. Bottom right: a single wide dense clump of dry tall yellow and sage Mediterranean wild grass with seed heads, stems reaching upward, no ground. Real photographic texture, neutral diffuse outdoor lighting, full rich contrast with shaded overlapping interiors and crisp detailed leaf highlights, no shadows on the background. Each cluster takes up almost its entire one sixth of the canvas, each isolated. Blank transparent gutters. No text, no graphic effects, no frames, no grid lines, no scenery or soil.
```

## Kontrol

```sh
npm ci
node --import tsx --test tests/cukur-3d.test.ts tests/cukur-rallisi.test.ts tests/cukur-replay.test.ts
npm test
npm run lint
npm run build
npm run start
```

Yerel tarayıcı testinde hem dikey hem yatay ekranı dene. Başlangıç, iki parmakla kontrol, duraklatma, sekme değişimi, kontrol kartları, sonuç ekranı ve klasik görünüme geçişi doğrula. Skor kaydını sınarken canlı sıralamaya test verisi gönderme. Yerel bir başlangıç değeriyle girdileri kaydet, ardından `replayRun` sonucuyla karşılaştır.
