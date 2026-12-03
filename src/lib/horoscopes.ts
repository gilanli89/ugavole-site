import { cyprusDay } from "./guncel";
import { zodiacSigns } from "./horoscope-copy";

const DAY_MS = 86_400_000;
const WEEK_MS = 7 * DAY_MS;
const FIRST_MONDAY = Date.UTC(1970, 0, 5);

const dailyLabel = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "UTC", day: "numeric", month: "long", year: "numeric", weekday: "long",
});
const dateLabel = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "UTC", day: "numeric", month: "long", year: "numeric",
});
const monthLabel = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "UTC", month: "long", year: "numeric",
});

const framing = {
  daily: [
    "Bugün bunun için büyük bir hazırlık gerekmiyor.",
    "Bugün bu fikri küçük bir denemeye çevir.",
    "Günün geri kalanına taşımak isteyeceğin ayrıntı şu olabilir:",
    "Bunu bugün bir kez denemek yeterli.",
    "Günün koşturmacası içinde kendine ufak bir boşluk aç.",
    "Bugün bu konuda tek bir küçük hamle yapabilirsin.",
    "Bütün günü buna ayırman gerekmiyor; kısa bir an yeter.",
  ],
  weekly: [
    "Bu hafta kendine bir deneme seç; hafta sonunda işe yarayıp yaramadığına bak.",
    "Haftanın başında acele karar vermek yerine, bunu hafta boyunca iki farklı durumda gözlemle.",
    "Bu hafta aynı konu tekrar karşına çıktığında alıştığın tepkinin dışında bir yol dene.",
    "Haftaya bunu aklında tutarak başla ve hafta sonunda hangi ayrıntının değiştiğine bak.",
    "Önümüzdeki birkaç gün bunu tek seferlik bir fikir olmaktan çıkarıp küçük bir denemeye çevirebilirsin.",
    "Bu hafta bir günü uygulamaya, başka bir günü sonuç üzerine düşünmeye ayır.",
    "Hafta boyunca bunu planının tamamı değil, küçük bir teması olarak tut.",
  ],
  monthly: [
    "Bu ay baştan sona yeni bir düzen kurman gerekmiyor. Bir küçük değişikliği birkaç kez uygulamak daha iyi bir deneme.",
    "Ayın ilk bölümünde neyin tekrar ettiğine bak. Ay kapanırken artık taşımak istemediğin bir alışkanlığı seçebilirsin.",
    "Bu ay uzun vadede işine yarayan bir davranışı ayırt etmeye odaklan. Küçük ve takip edilebilir bir işaret seç.",
    "Ayın ortasında ilk beklentinle gerçekten yaptığın şeyi karşılaştır. İkisi farklıysa planı küçültmek de bir seçenek.",
    "Önümüzdeki haftalarda değişikliği bir başkasına ispatlamak yerine kendin için dene.",
    "Bu ay yoğun ve sakin günleri ayrı değerlendir; işe yarayan davranışın ikisinde de aynı olması gerekmez.",
    "Ay biterken kendine bir not bırak: Hangi küçük hareketi sürdürmek istiyorsun?",
  ],
} as const;

type HoroscopeCadence = keyof typeof framing;

function modulo(value: number, length: number) {
  return ((value % length) + length) % length;
}

function isoDate(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

function reading(sign: (typeof zodiacSigns)[number], signIndex: number, cadence: HoroscopeCadence, index: number) {
  const cadenceOffset = { daily: 0, weekly: 2, monthly: 4 }[cadence];
  const theme = sign.themes[modulo(index + signIndex * 2 + cadenceOffset, sign.themes.length)];
  const templates = framing[cadence];
  const frame = templates[modulo(index * 2 + signIndex * 3 + cadenceOffset, templates.length)];
  return `${theme[0]} ${frame} ${theme[1]}`;
}

export function getHoroscopeEdition(now = new Date()) {
  // Synthetic UTC dates are only for civil arithmetic. The actual date comes
  // from Cyprus, so midnight and daylight-saving changes stay correct.
  const [year, month, day] = cyprusDay(now).split("-").map(Number);
  const today = Date.UTC(year, month - 1, day);
  const weekday = (new Date(today).getUTCDay() + 6) % 7;
  const monday = today - weekday * DAY_MS;
  const sunday = monday + 6 * DAY_MS;
  const monthStart = Date.UTC(year, month - 1, 1);
  const monthEnd = Date.UTC(year, month, 0);
  const periods = {
    daily: {
      start: isoDate(today), end: isoDate(today), label: dailyLabel.format(today),
    },
    weekly: {
      start: isoDate(monday), end: isoDate(sunday),
      label: dateLabel.formatRange(monday, sunday),
    },
    monthly: {
      start: isoDate(monthStart), end: isoDate(monthEnd), label: monthLabel.format(monthStart),
    },
  };
  return {
    periods,
    signs: zodiacSigns.map((sign, index) => ({
      id: sign.id,
      name: sign.name,
      symbol: sign.symbol,
      dates: sign.dates,
      daily: reading(sign, index, "daily", today / DAY_MS),
      weekly: reading(sign, index, "weekly", (monday - FIRST_MONDAY) / WEEK_MS),
      monthly: reading(sign, index, "monthly", year * 12 + month - 1),
    })),
  };
}
