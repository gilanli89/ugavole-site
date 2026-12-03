import type { FixtureMatch } from "./fixtures";
import type { KtffLeague } from "./standings";

export const FIXTURE_SNAPSHOT_CHECKED_AT = "2026-12-03";
// Editorial fallback captured from the official league week pages on the date above.
export const KTFF_FIXTURE_SNAPSHOT: Record<KtffLeague["id"], {
  matches: FixtureMatch[]; scheduleSource: string; resultsSource: string;
}> = {
  "super-lig": {
    matches: [
      {id: "25411", week: 13, home: "Küçük Kaymaklı TSK", away: "Dumlupınar TSK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25413", week: 13, home: "Değirmenlik SK", away: "China Bazaar Gençlik Gücü TSK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25414", week: 13, home: "Karşıyaka SK", away: "Aslanköy GSD", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25415", week: 13, home: "Mesarya SK", away: "Alsancak Yeşilova SK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25416", week: 13, home: "Esentepe KSKK", away: "Cihangir GSK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25412", week: 13, home: "Baf Ülkü Yurdu", away: "Yenicami AK", day: "2026-12-07", time: "19:00", score: null, status: "scheduled"},
      {id: "25417", week: 13, home: "Mağusa Türk Gücü", away: "Doğan Türk Birliği", day: "2026-12-07", time: "19:00", score: null, status: "scheduled"},
      {id: "25404", week: 12, home: "China Bazaar Gençlik Gücü TSK", away: "Küçük Kaymaklı TSK", day: "2026-11-27", time: "19:00", score: [3,0], status: "finished"},
      {id: "25405", week: 12, home: "Dumlupınar TSK", away: "Baf Ülkü Yurdu", day: "2026-11-28", time: "14:00", score: [8,0], status: "finished"},
      {id: "25406", week: 12, home: "Aslanköy GSD", away: "Değirmenlik SK", day: "2026-11-28", time: "14:00", score: [4,0], status: "finished"},
      {id: "25407", week: 12, home: "Alsancak Yeşilova SK", away: "Karşıyaka SK", day: "2026-11-28", time: "14:00", score: [2,2], status: "finished"},
      {id: "25408", week: 12, home: "Cihangir GSK", away: "Mesarya SK", day: "2026-11-28", time: "14:00", score: [2,2], status: "finished"},
      {id: "25409", week: 12, home: "Doğan Türk Birliği", away: "Esentepe KSKK", day: "2026-11-28", time: "14:00", score: [4,1], status: "finished"},
      {id: "25410", week: 12, home: "Çetinkaya TSK", away: "Mağusa Türk Gücü", day: "2026-11-28", time: "14:00", score: [2,3], status: "finished"},
    ],
    scheduleSource: "https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=13",
    resultsSource: "https://ktff.org/ligler/aksa-super-lig-163/fikstur?hafta=12",
  },
  "birinci-lig": {
    matches: [
      {id: "25528", week: 13, home: "Lefke TSK", away: "Mormenekşe GBSK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25529", week: 13, home: "Göçmenköy İYSK", away: "Türk Ocağı Limasol SK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25531", week: 13, home: "Akdoğan SK", away: "Gönyeli SK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25532", week: 13, home: "Düzkaya KOSK", away: "Çello Dikmen Gücü SK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25533", week: 13, home: "M. Hacıali Yılmazköy SK", away: "Lapta Türk Birliği SK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25534", week: 13, home: "Yeniboğaziçi DSK", away: "Maraş GSK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25535", week: 13, home: "Karaoğlanoğlu SK", away: "DND L. Gençler Birliği SK", day: "2026-12-05", time: "14:00", score: null, status: "scheduled"},
      {id: "25522", week: 12, home: "DND L. Gençler Birliği SK", away: "Türk Ocağı Limasol SK", day: "2026-11-27", time: "19:00", score: [3,1], status: "finished"},
      {id: "25521", week: 12, home: "Mormenekşe GBSK", away: "Göçmenköy İYSK", day: "2026-11-29", time: "14:00", score: [3,2], status: "finished"},
      {id: "25523", week: 12, home: "Gönyeli SK", away: "Geçitkale GSK", day: "2026-11-29", time: "14:00", score: [8,1], status: "finished"},
      {id: "25524", week: 12, home: "Çello Dikmen Gücü SK", away: "Akdoğan SK", day: "2026-11-29", time: "14:00", score: [1,1], status: "finished"},
      {id: "25525", week: 12, home: "Lapta Türk Birliği SK", away: "Düzkaya KOSK", day: "2026-11-29", time: "14:00", score: [3,0], status: "finished"},
      {id: "25526", week: 12, home: "Maraş GSK", away: "M. Hacıali Yılmazköy SK", day: "2026-11-29", time: "14:00", score: [0,0], status: "finished"},
      {id: "25527", week: 12, home: "Karaoğlanoğlu SK", away: "Yeniboğaziçi DSK", day: "2026-11-29", time: "14:00", score: [4,3], status: "finished"},
    ],
    scheduleSource: "https://ktff.org/ligler/aksa-1lig-164/fikstur?hafta=13",
    resultsSource: "https://ktff.org/ligler/aksa-1lig-164/fikstur?hafta=12",
  },
};
