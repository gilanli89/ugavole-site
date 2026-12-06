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

export const ELECTION_DISTRICTS = [
  { id: "geneli", name: "KKTC geneli" },
  { id: "lefkosa", name: "Lefkoşa" },
  { id: "gazimagusa", name: "Gazimağusa" },
  { id: "girne", name: "Girne" },
  { id: "guzelyurt", name: "Güzelyurt" },
  { id: "iskele", name: "İskele" },
  { id: "lefke", name: "Lefke" },
] as const;

export type DistrictId = (typeof ELECTION_DISTRICTS)[number]["id"];

export function getElectionDistrict(value: unknown) {
  return ELECTION_DISTRICTS.find((district) => district.id === value) ?? ELECTION_DISTRICTS[0];
}

export function electionIsPublic(now = Date.now()): boolean {
  return Number.isFinite(now) && now >= ELECTION_EMBARGO_END;
}

export function electionRequestTime(): number {
  return Date.now();
}
