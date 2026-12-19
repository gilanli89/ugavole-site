import type { CalendarEvent } from "@/lib/events/calendar";

export const cityGuides = {
  lefkosa: {
    title: "Surlariçi’ni yürüyerek keşfet",
    slug: "lefkosada-bir-gun-surlarici-rotasi",
    tip: "Büyük Han ile Bandabulya’yı aynı yürüyüşe al. Lefkoşa’da bir pazar ya da konser seçerken mekânın tam adını kontrol et. İplik Pazarı Sokağı ile Eleftheria Meydanı iki ayrı adres.",
  },
  girne: {
    title: "Girne çevresinde iki köy rotası",
    slug: "girne-sakli-koyleri",
    tip: "Bir öğleden sonran varsa batıda Zeytinlik ile Karaman’ı birleştir. Esentepe ile Kaplıca doğu yönünde kalıyor. Haritada Karaman’ı bulamazsan Karmi adını da dene.",
  },
  gazimagusa: {
    title: "Mağusa Suriçi yürüyüşü",
    slug: "magusa-surlaricini-yuruyerek-kesfetme-rehberi",
    tip: "Surları gezmeye ayırdığın vakte bir de eski tren hattının ilk durağını ekle. Demiryolu haritasındaki Famagusta adı, yolculuğun Mağusa ucunu gösteriyor.",
  },
  guzelyurt: {
    title: "Güzelyurt’tan geçen eski demiryolu",
    slug: "kibris-demiryolu-duraklari-haritasi",
    tip: "Bir zamanlar Güzelyurt’un narenciyesi Mağusa’ya trenle gidiyordu. Eski güzergâhı haritada izle. Bugün Ercan’a otobüs arıyorsan KIBHAS’ta Lefke/Güzelyurt hattını seç.",
  },
  iskele: {
    title: "İskele’den Karpaz’a yol planı",
    slug: "karpaz-yolculugu-yola-cikmadan-bilmeniz-gerekenler",
    tip: "İskele’yi Karpaz yolculuğunun başlangıcı olarak seçtiysen dönüşteki son durağını da önceden belirle. Ercan servisi için bilet ekranında Mağusa/İskele adıyla arama yap.",
  },
} as const;

export function nearbySchedule(events: CalendarEvent[], city: string) {
  return events.filter(event => event.location.split(/,\s*/).some(part =>
    part === city || (city === "Gazimağusa" && part === "Mağusa")
  )).slice(0, 3);
}
