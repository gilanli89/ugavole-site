export const wordDetailSlugs = ["bondoboksi", "guello"] as const;
export type WordDetailSlug = (typeof wordDetailSlugs)[number];

export function isWordDetailSlug(value: string): value is WordDetailSlug {
  return wordDetailSlugs.some((slug) => slug === value);
}

export const wordDetails = {
  bondoboksi: {
    name: "Bondoboksi",
    linkTitle: "Bondoboksi ve bodiri aynı mı?",
    intro: "Bondoboksi, Kıbrıs Türkçesinde kısa boylu birini anlatan argo bir söz. Birine böyle seslenmek onu küçümsediğin izlenimini verebilir.",
    description: "Kıbrıs Türkçesinde bondoboksi kısa boylu birini anlatır. Bodiri ile ortak anlamını ve bir lakap olarak nasıl duyulabileceğini örneklerle öğren.",
    usageHeading: "Boy tarifi ne zaman lakaba dönüşür?",
    note: "Bir fotoğrafta kimin kim olduğunu anlatırken “Ön sıradaki kısa boylu adam” diyebilirsin. Aynı kişiyi “bizim bondoboksi” diye gösterirsen boyunu lakap hâline getirirsin. Söyleyen yakınlık göstermek istese bile bu hitap alay gibi duyulabilir.",
    contrastHeading: "Bodiri de aynı anlama mı gelir?",
    compare: "Bodiri",
    contrast: "iki ayrı anlam taşır. “Rafa üç bodiri dizdim” cümlesinde küçük içki bardakları sayılıyor. Birinden “bodiri” diye söz edildiğindeyse o kişinin boyu kastedilebilir. İki kelime yalnız bu ikinci kullanımda birbirine yaklaşır.",
    record: "Şirvan Kalsın ve Ahmet Pehlivan, 2007’de sundukları Kıbrıs Ağzında Argo başlıklı bildiride iki sözü art arda ele alır. Bardak anlamı yalnızca bodiri maddesinde geçer.",
    related: "guello",
  },
  guello: {
    name: "Guello",
    linkTitle: "Guello kime söylenir?",
    intro: "Guello, Kıbrıs Türkçesinde “budala” ya da “ahmak” anlamına gelir. Birinin yaptığı hatayla dalga geçerken kullanıldığında kırıcı olabilir.",
    description: "Guello, Kıbrıs Türkçesinde budala veya ahmak anlamında kullanılan bir argo söz. Kime söylendiğine göre tonu nasıl değişir? Gazeteden ve günlük dilden örnekler.",
    usageHeading: "İnsan kendine guello derse ne anlatır?",
    note: "“Anahtar cebimdeymiş, ne guelloyum ben!” diyen biri dalgınlığına güler. Aynı olayda “Ne guellosun!” diye arkadaşına çıkıştığında ise sözü doğrudan ona yöneltir. Sondaki kişi eki, şakanın kimin hesabına yapıldığını değiştirir.",
    contrastHeading: "Guello ile guduru arasındaki fark ne?",
    compare: "Guduru",
    contrast: "bir işin nasıl yapıldığını anlatabilir. “Adresi bilmeden guduru tarif ettim” diyen kişi gelişigüzel yol gösterdiğini kabul eder. Guello ise yol tarifini yapan kişiye yönelik küçümseyici bir söz olabilir.",
    record: "Cafer Furkan Bozbıyık’ın Doğu Akdeniz Üniversitesindeki yüksek lisans tezinde guello için Afrika gazetesinin 31 Mayıs 2006 tarihli sayısından bir örnek var. Orada sözcük bir başkasından söz ederken kullanılıyor. Kalsın ve Pehlivan’ın argo derlemesinde de guello ve guduru söylemek ayrı maddeler.",
    related: "bondoboksi",
  },
} satisfies Record<WordDetailSlug, {
  name: string;
  linkTitle: string;
  intro: string;
  description: string;
  usageHeading: string;
  note: string;
  contrastHeading: string;
  compare: string;
  contrast: string;
  record: string;
  related: WordDetailSlug;
}>;
