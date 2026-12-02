export type SportsBrief = {
  title: string;
  summary: string;
  sourceName: string;
  sourceUrl: string;
  verifiedOn: string;
};

export const WORLD_SPORTS_BRIEFS: SportsBrief[] = [
  {
    title: "Omonia–Celtic maçı 10 Aralık programında",
    summary: "Omonia, 26 Kasım’da Juventus’a deplasmanda 4–1 yenildi. UEFA Avrupa Ligi takviminde Celtic karşılaşması 10 Aralık 2026 olarak yer aldı.",
    sourceName: "UEFA",
    sourceUrl: "https://www.uefa.com/uefaeuropaleague/news/02a8-2177782493b9-69ba3288701d-1000--europa-league-league-phase-fixtures-by-team/",
    verifiedOn: "2026-12-02",
  },
  {
    title: "Pafos–Mjällby eşleşmesi UEFA takviminde",
    summary: "Pafos, Konferans Ligi’nde 26 Kasım’da Midtjylland’a 2–0 yenildi. UEFA’nın 10 Aralık 2026 programında İsveç’te Mjällby deplasmanı yer aldı.",
    sourceName: "UEFA",
    sourceUrl: "https://www.uefa.com/uefaconferenceleague/clubs/2609532--pafos/matches/",
    verifiedOn: "2026-12-02",
  },
  {
    title: "Formula 1 takviminde Abu Dabi finali",
    summary: "Katar yarışını Kimi Antonelli kazandı. 2026 sezonunun son yarışı takvimde 6 Aralık’ta Yas Marina’da yer aldı.",
    sourceName: "Formula 1",
    sourceUrl: "https://www.formula1.com/en/racing/2026",
    verifiedOn: "2026-12-02",
  },
];

export const CYPRIOT_PRESS_BRIEFS: SportsBrief[] = [
  {
    title: "Kupada ertelenen iki maçın tarihi belli oldu",
    summary: "Hitit Kıbrıs Kupası’nda hava ve saha koşulları nedeniyle ertelenen iki karşılaşma 16 Aralık 2026 programına alındı.",
    sourceName: "Tribün Kıbrıs",
    sourceUrl: "https://tribunkibris.com/erteleme-ve-super-kupa-maclarinin-tarihleri-aciklandi/",
    verifiedOn: "2026-12-02",
  },
  {
    title: "Levent Spor, U14 sezonunda iki maç kazandı",
    summary: "30 Kasım’daki açılış gününde Levent Spor, erkeklerde Base Basketball Kyrenia’yı 100–38, kızlarda Akdeniz Spor Birliği’ni 90–22 yendi.",
    sourceName: "Kıbrıs Postası",
    sourceUrl: "https://www.kibrispostasi.com/c41-SPOR/n621624-levent-spor-u14-liglerine-cifte-galibiyetle-basladi",
    verifiedOn: "2026-12-02",
  },
  {
    title: "Kıbrıs Ligi’nde 2 Aralık 2026 programı",
    summary: "2 Aralık programında Karmiotissa–APOEL, Apollon–Omonia Aradippou ve Olympiakos–Anorthosis maçları yer aldı.",
    sourceName: "Thema Sports (Rumca)",
    sourceUrl: "https://themasports.tothemaonline.com/Article/973387/cyprus-league-syneheia-me-alla-tria-mats-se-pafo-lemeso-kai-leykwsia-bathmologia-programma",
    verifiedOn: "2026-12-02",
  },
];

export function filterSportsBriefs(briefs: SportsBrief[], day: string) {
  return briefs.filter(({ verifiedOn }) => verifiedOn <= day);
}
