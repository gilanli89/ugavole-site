// Keep this manifest independent of Three.js so network requests for maps
// can run alongside the lazy-loaded renderer on a cold mobile page.
export const names = [
  "besparmak-aksam",
  "yamac-bitkileri",
  "cam-kabugu",
  "kuru-ot",
  "kirectasi",
  "kirectasi-normal",
  "yamac",
  "asfalt",
  "asfalt-normal",
] as const;
export type WorldImage = (typeof names)[number];
export type WorldImages = Record<WorldImage, HTMLImageElement>;

export async function loadWorldImages(): Promise<WorldImages> {
  const images = {} as WorldImages;
  await Promise.all(
    names.map(async (name) => {
      const image = new Image();
      image.src = "/oyunlar/cukur-rallisi/" + name + ".webp";
      await image.decode();
      images[name] = image;
    }),
  );
  return images;
}
