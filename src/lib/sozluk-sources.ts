function pdf(label: string, url: string) {
  // Use physical PDF pages so a reference opens on the cited entry.
  return (page: number) => ({
    label: `${label} (PDF, s. ${page})`,
    url: `${url}#page=${page}`,
  });
}

export const dictionarySources = {
  culture: {
    label: "Kıbrıs Türk Kültür Derneği, Kıbrıs Ağzından Örnekler",
    url: "https://www.kibristkd.org.tr/kibris-agzindan-ornekler/",
  },
  slang: pdf(
    "Kalsın ve Pehlivan, Kıbrıs Ağzında Argo",
    "https://turkoloji.cu.edu.tr/pdf/sirvan_kalsin_kibris_agzinda_argo.pdf",
  ),
  press: pdf(
    "Bozbıyık, Kuzey Kıbrıs Türk Cumhuriyetinde Gazete Dili",
    "https://i-rep.emu.edu.tr/server/api/core/bitstreams/d2183ad4-4b5c-4aac-9f49-ddf7b76be2d6/content",
  ),
  hellim: pdf(
    "KKTC Resmî Gazete, hellim üretimi",
    "https://basimevi.gov.ct.tr/Portals/6/2012/102.pdf?ver=2021-04-03-144848-443",
  ),
  food: pdf(
    "Yılmabaşar ve Durlu Özkaya, Kıbrıs mutfak kültürü",
    "https://www.joghat.org/uploads/2023-vol-6-issue-4-full-text-356.pdf",
  ),
  golifa: pdf(
    "Yılmabaşar ve Sarper, Golifa (Koliva)",
    "https://jotags.net/index.php/jotags/article/download/2044/3121/5131",
  ),
  games: pdf(
    "Balcı, Kıbrıs Türk çocuk oyunları",
    "https://dergipark.org.tr/tr/download/article-file/542394",
  ),
  animals: pdf(
    "Gümüşatam, Kıbrıs Türklerince hayvanlara verilen adlar",
    "https://dergipark.org.tr/tr/download/article-file/208496",
  ),
  craft: pdf(
    "Soysaldı, Kıbrıs El Sanatları ve Etnografyası",
    "https://akmb.gov.tr/wp-content/uploads/2024/02/1-Prof.-Aysen-SOYSALDI-Kibris-El-Sanatlari-ve-Etnografyasi.pdf",
  ),
  words: pdf(
    "Kuzey Kıbrıs Türk Cumhuriyeti, günlük dilde kelimeler",
    "https://www.altayli.net/wp-content/uploads/2016/10/KUZEY-KIBRIS-T%C3%9CRK-CUMHUR%C4%B0YET%C4%B0.pdf",
  ),
};
