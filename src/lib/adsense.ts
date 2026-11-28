export const ADSENSE_CLIENT_ID = "ca-pub-7117498587512923";

export const ADSENSE_ENABLED =
  process.env.NEXT_PUBLIC_GOOGLE_CERTIFIED_CMP_READY === "true" &&
  process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID === ADSENSE_CLIENT_ID;

export const ADSENSE_SLOTS = {
  home: "5433217002",
  article: "8692311876",
  game: "4120135335",
  quiz: "2937101517",
} as const;
