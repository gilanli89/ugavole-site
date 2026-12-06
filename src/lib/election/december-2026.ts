export const ELECTION_EMBARGO_END = Date.parse("2026-12-06T17:00:00Z");

export const ELECTION_CONTESTS = [
  {
    id: "parliament",
    name: "Milletvekilliği erken genel seçimi",
    archive: "https://ysk.gov.ct.tr/category/milletvekilligi/6-aralik-2026/",
    categoryId: 140,
  },
  {
    id: "local",
    name: "Yerel kuruluş organları genel seçimi",
    archive: "https://ysk.gov.ct.tr/category/yerel-secimler/06-12-2026/",
    categoryId: 138,
  },
] as const;

export type ContestId = (typeof ELECTION_CONTESTS)[number]["id"];

export function electionIsPublic(now = Date.now()): boolean {
  return Number.isFinite(now) && now >= ELECTION_EMBARGO_END;
}

export function electionRequestTime(): number {
  return Date.now();
}
