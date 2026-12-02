import type { StandingRow } from "./standings";

type SnapshotRow = [team: string, played: number, won: number, drawn: number, lost: number, goalDifference: number, points: number];

// Overall tables (not home/away), cross-checked against the KTFF league pages.
export const SNAPSHOT_CHECKED_AT = "2026-12-02";
const superLig: SnapshotRow[] = [
  ["Doğan Türk Birliği", 12, 10, 2, 0, 31, 32],
  ["Mağusa Türk Gücü", 11, 10, 1, 0, 28, 31],
  ["China Bazaar Gençlik Gücü TSK", 11, 8, 1, 2, 20, 25],
  ["Karşıyaka SK", 11, 6, 2, 3, 13, 20],
  ["Aslanköy GSD", 11, 5, 2, 4, 13, 17],
  ["Dumlupınar TSK", 11, 4, 3, 4, 3, 15],
  ["Çetinkaya TSK", 12, 3, 5, 4, -1, 14],
  ["Cihangir GSK", 11, 3, 5, 3, -3, 14],
  ["Yenicami AK", 11, 4, 1, 6, -9, 13],
  ["Alsancak Yeşilova SK", 11, 3, 3, 5, -5, 12],
  ["Mesarya SK", 11, 3, 2, 6, -14, 11],
  ["Küçük Kaymaklı TSK", 11, 2, 3, 6, -14, 9],
  ["Değirmenlik SK", 11, 2, 1, 8, -9, 7],
  ["Esentepe KSKK", 11, 1, 4, 6, -15, 7],
  ["Baf Ülkü Yurdu", 12, 1, 3, 8, -38, 6],
];
const birinciLig: SnapshotRow[] = [
  ["DND L. Gençler Birliği SK", 11, 9, 1, 1, 19, 28],
  ["Göçmenköy İYSK", 11, 7, 3, 1, 14, 24],
  ["Türk Ocağı Limasol SK", 11, 7, 3, 1, 13, 24],
  ["Karaoğlanoğlu SK", 11, 7, 2, 2, 12, 23],
  ["M. Hacıali Yılmazköy SK", 11, 6, 3, 2, 11, 21],
  ["Lapta Türk Birliği SK", 11, 6, 2, 3, 18, 20],
  ["Lefke TSK", 11, 6, 1, 4, 7, 19],
  ["Maraş GSK", 11, 4, 2, 5, -9, 14],
  ["Gönyeli SK", 11, 3, 4, 4, 3, 13],
  ["Düzkaya KOSK", 12, 4, 1, 7, -1, 13],
  ["Mormenekşe GBSK", 11, 3, 3, 5, -3, 12],
  ["Yeniboğaziçi DSK", 11, 3, 0, 8, -13, 9],
  ["Çello Dikmen Gücü SK", 11, 1, 4, 6, -10, 7],
  ["Akdoğan SK", 12, 2, 1, 9, -19, 7],
  ["Geçitkale GSK", 12, 1, 0, 11, -42, 3],
];

function expand(rows: SnapshotRow[]): StandingRow[] {
  return rows.map(([team, played, won, drawn, lost, goalDifference, points], index) => ({
    rank: index + 1, team, played, won, drawn, lost, goalDifference, points,
  }));
}

export const KTFF_STANDINGS_SNAPSHOT = { "super-lig": expand(superLig), "birinci-lig": expand(birinciLig) };
