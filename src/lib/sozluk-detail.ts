export const wordDetailSlugs = ["bondoboksi", "guello"] as const;
export type WordDetailSlug = (typeof wordDetailSlugs)[number];

export function isWordDetailSlug(value: string): value is WordDetailSlug {
  return wordDetailSlugs.some((slug) => slug === value);
}

export const wordDetails = {
  bondoboksi: {
    name: "Bondoboksi",
    description: "Bondoboksi, Kıbrıs Türkçesinde kısa boylu birini anlatan argo bir söz. Anlamı, örnek cümlesi ve ne zaman kırıcı olabileceği.",
    note: "Bu söz, birinin boyunu tarif etmek için kullanılır. Karşısındaki kişiye lakap olarak takıldığında alay gibi duyulabilir. Nötr bir tarif gerekiyorsa “kısa boylu” demek yeterli.",
    record: "Şirvan Kalsın ve Ahmet Pehlivan, sözü Bondoboksi biçiminde Kıbrıs ağzındaki argo örnekleri arasında kaydediyor.",
    related: "guello",
  },
  guello: {
    name: "Guello",
    description: "Guello, Kıbrıs Türkçesinde budala veya ahmak anlamında kullanılan argo bir söz. Tam yazılışı, kullanımı ve örnek cümlesi.",
    note: "Guello ile birinin anlayışına veya davranışına laf edilmiş olur. Bir arkadaş şaka etmek için söylese de kelime nötr bir hitap değildir; kime, nerede ve nasıl söylendiği önemlidir.",
    record: "Cafer Furkan Bozbıyık’ın Doğu Akdeniz Üniversitesi’ndeki araştırması Guello biçimini ve bu anlamı yerel bir gazete örneğiyle belgeliyor.",
    related: "bondoboksi",
  },
} satisfies Record<WordDetailSlug, {
  name: string;
  description: string;
  note: string;
  record: string;
  related: WordDetailSlug;
}>;
