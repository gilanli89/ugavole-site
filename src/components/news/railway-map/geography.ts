export type Point = readonly [longitude: number, latitude: number];

type Station = {
  name: string;
  former: string;
  point: Point;
  theme: string;
  story: string;
};

export const stations: Station[] = [
  {
    name: "Gazimağusa", former: "Famagusta", point: [33.9426, 35.11848],
    theme: "Liman ve atölyeler",
    story: "Mağusa’da tren, limana gelen gemilerin yükünü adanın içine taşıyordu. Eski istasyonun avlusunda, hattın yapımında da çalışmış 1 numaralı lokomotifi bugün hâlâ görebilirsiniz.",
  },
  {
    name: "Dörtyol", former: "Prastio", point: [33.757, 35.176],
    theme: "Mesarya Ovası",
    story: "Mağusa’dan çıkan tren, Tuzla ve Korkuteli’ni geçtikten sonra Dörtyol’a varıyordu. Buradaki Prastio, Güzelyurt’un batısında aynı adla bilinen Aydınköy’den ayrı bir köydür.",
  },
  {
    name: "Nergisli", former: "Yenagra", point: [33.6981, 35.2174],
    theme: "Buharlı trenlere su",
    story: "Nergisli’de yolcuların beklediği binanın yanında bir su deposu vardı. Buharlı lokomotiflerin seferlerini sürdürebilmesi, köy istasyonlarındaki bu su ikmaline bağlıydı.",
  },
  {
    name: "Aslanköy", former: "Angastina", point: [33.588, 35.203],
    theme: "İstasyon postanesi",
    story: "Aslanköy’den gönderilen bir mektup, istasyon postanesinin damgasını taşıyabiliyordu. Üzerinde Angastina damgası bulunan pullar, tren yolunun köyün haberleşmesindeki yerini bugün de belgeliyor.",
  },
  {
    name: "Demirhan", former: "Trakhoni", point: [33.479, 35.223],
    theme: "Başkent yolunda",
    story: "Tren Demirhan’ı geçince Haspolat ve Kaymaklı üzerinden Lefkoşa’ya yaklaşırdı. Hattın açılışından önce Haspolat’taki demiryolu köprüsünde yapılan yük denemesi, 1904 tarihli bir fotoğrafta görülür.",
  },
  {
    name: "Lefkoşa", former: "Nicosia", point: [33.363, 35.187],
    theme: "Başkent istasyonu",
    story: "Başkentte istasyonun yanında atölye, lokomotif hangarı ve su deposu vardı. Demiryolunun halka açık son seferi 31 Aralık 1951 günü buradan Mağusa’ya hareket etti.",
  },
  {
    name: "Kokkinotrimithia", former: "Kokkini Trimithia", point: [33.201, 35.148],
    theme: "Batıya uzanan hat",
    story: "Alayköy’den sonra gelen bu istasyon, 1907’de açılan Lefkoşa–Güzelyurt kesimindeydi. Yolcuların bir zamanlar treni beklediği taş bina daha sonra karakol olarak kullanıldı.",
  },
  {
    name: "Güzelyurt", former: "Morphou", point: [32.99678, 35.19342],
    theme: "Narenciye yükü",
    story: "Güzelyurt’un narenciyesi burada vagonlara yüklenip Mağusa’ya gönderilirdi. Lokomotifleri çevirmek için döner platformu da bulunan istasyon, bugün Güzelyurt Tren İstasyonu Müzesi’ne ev sahipliği yapıyor.",
  },
  {
    name: "Çamlıköy", former: "Kalo Chorio", point: [32.88143, 35.11001],
    theme: "Bir dönem son durak",
    story: "1932’de Lefkoşa’nın batısındaki hat kapanınca trenler buraya da uğramaz oldu. Ertesi yıl hat yeniden açıldığında raylı ulaşım Çamlıköy’e kadar dönmüş, Evrihu dışarıda kalmıştı.",
  },
  {
    name: "Evrihu", former: "Evrychou", point: [32.89363, 35.04174],
    theme: "Solya Vadisi",
    story: "1915’te Solya Vadisi’ne ulaşan hattın son istasyonuydu. Bugün müze olan binanın arkasında, yeniden yapılan peron ve demiryolunun özgün raylarıyla döşenmiş kısa bir hat görülebilir.",
  },
];

export const sections: { name: string; color: string; path: Point[] }[] = [
  {
    name: "1905 · Mağusa–Lefkoşa",
    color: "#a44129",
    path: [
      stations[0].point, [33.9168, 35.1333], stations[1].point, stations[2].point,
      stations[3].point, stations[4].point, [33.424, 35.209], stations[5].point,
    ],
  },
  {
    name: "1907 · Lefkoşa–Güzelyurt",
    color: "#235347",
    path: [
      stations[5].point, [33.323, 35.172], [33.254, 35.161], stations[6].point,
      [33.151, 35.167], [33.093, 35.169], [33.044, 35.181], stations[7].point,
    ],
  },
  {
    name: "1915 · Güzelyurt–Evrihu",
    color: "#875c32",
    path: [
      stations[7].point, [32.9567, 35.1765], [32.9396, 35.1758], [32.9153, 35.1723],
      [32.8844, 35.1531], stations[8].point, [32.887, 35.086], [32.891, 35.072], stations[9].point,
    ],
  },
];

// Cyprus island outline, simplified from Natural Earth's public-domain 1:10m land polygons.
export const coastline: Point[] = [
  [34.5442, 35.6784], [34.5785, 35.6898], [34.5925, 35.6920], [34.5871, 35.6887],
  [34.5789, 35.6784], [34.5755, 35.6501], [34.5728, 35.6435], [34.5423, 35.6373],
  [34.4414, 35.5836], [34.3523, 35.5207], [34.1377, 35.4151], [34.1091, 35.3943],
  [34.0855, 35.3699], [34.0589, 35.3241], [34.0438, 35.3153], [34.0198, 35.3144],
  [33.9714, 35.3213], [33.9517, 35.3115], [33.9236, 35.2786], [33.9121, 35.2600],
  [33.9074, 35.2429], [33.8999, 35.1645], [33.9137, 35.1562], [33.9536, 35.1226],
  [33.9619, 35.1126], [33.9668, 35.1001], [33.9787, 35.0875], [34.0359, 35.0472],
  [34.0510, 35.0330], [34.0622, 35.0057], [34.0734, 34.9881], [34.0871, 34.9719],
  [34.0991, 34.9652], [34.0594, 34.9666], [34.0345, 34.9725], [34.0234, 34.9826],
  [34.0116, 34.9876], [33.9573, 34.9819], [33.9102, 34.9702], [33.8999, 34.9652],
  [33.8745, 34.9412], [33.8623, 34.9379], [33.8474, 34.9425], [33.8197, 34.9647],
  [33.8042, 34.9726], [33.7604, 34.9797], [33.7173, 34.9778], [33.6803, 34.9663],
  [33.6541, 34.9447], [33.6467, 34.9320], [33.6348, 34.8977], [33.6330, 34.8798],
  [33.6350, 34.8607], [33.6326, 34.8525], [33.6170, 34.8453], [33.6100, 34.8275],
  [33.6056, 34.8218], [33.5902, 34.8181], [33.5570, 34.8178], [33.5442, 34.8150],
  [33.5132, 34.7855], [33.4676, 34.7743], [33.4386, 34.7628], [33.4152, 34.7584],
  [33.4002, 34.7734], [33.3992, 34.7453], [33.3709, 34.7309], [33.2966, 34.7182],
  [33.2601, 34.7005], [33.2456, 34.6982], [33.1736, 34.7051], [33.1019, 34.6982],
  [33.0864, 34.6948], [33.0723, 34.6868], [33.0259, 34.6513], [33.0099, 34.6249],
  [33.0091, 34.5974], [33.0303, 34.5748], [33.0303, 34.5685], [32.9409, 34.5685],
  [32.9447, 34.5937], [32.9159, 34.6394], [32.9136, 34.6567], [32.8574, 34.6690],
  [32.8343, 34.6710], [32.8128, 34.6686], [32.7492, 34.6498], [32.7074, 34.6454],
  [32.6658, 34.6522], [32.6262, 34.6665], [32.5750, 34.6928], [32.5567, 34.6994],
  [32.5358, 34.7036], [32.4933, 34.7073], [32.4590, 34.7219], [32.4133, 34.7535],
  [32.4071, 34.7824], [32.4030, 34.7871], [32.4024, 34.7965], [32.3792, 34.8491],
  [32.3467, 34.8686], [32.3294, 34.8864], [32.3234, 34.8984], [32.3228, 34.9114],
  [32.3314, 34.9242], [32.3122, 34.9503], [32.3103, 34.9826], [32.3059, 35.0014],
  [32.2842, 35.0324], [32.2761, 35.0478], [32.2717, 35.0728], [32.2752, 35.0911],
  [32.2866, 35.0972], [32.3069, 35.0856], [32.3367, 35.0587], [32.3534, 35.0479],
  [32.3723, 35.0415], [32.4138, 35.0430], [32.4500, 35.0588], [32.4797, 35.0830],
  [32.5020, 35.1092], [32.5169, 35.1402], [32.5276, 35.1570], [32.5435, 35.1665],
  [32.5482, 35.1760], [32.5540, 35.1780], [32.5747, 35.1706], [32.6194, 35.1849],
  [32.6504, 35.1881], [32.7454, 35.1780], [32.7764, 35.1708], [32.8014, 35.1571],
  [32.8284, 35.1486], [32.8652, 35.1570], [32.8926, 35.1750], [32.9147, 35.2008],
  [32.9294, 35.2330], [32.9347, 35.2706], [32.9360, 35.3366], [32.9321, 35.3663],
  [32.9204, 35.3978], [32.9443, 35.3945], [32.9854, 35.3746], [33.0698, 35.3587],
  [33.1401, 35.3622], [33.2625, 35.3494], [33.2806, 35.3425], [33.4275, 35.3289],
  [33.6603, 35.3593], [33.7835, 35.4167], [33.8346, 35.4100], [33.8879, 35.4239],
  [34.0356, 35.4714], [34.0763, 35.4943], [34.1312, 35.5113], [34.1817, 35.5542],
  [34.2678, 35.5723], [34.3197, 35.5862], [34.3615, 35.6083], [34.5442, 35.6784],
];
