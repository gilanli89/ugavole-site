// Keep the first paint independent of Three.js. The tiny atlas and the
// renderer chunk can travel in parallel. Only the WebGL path needs detail.
import layout from "./preview.json";

export const FIRST_MAPS = "/oyunlar/cukur-rallisi/ilk-5.webp";
export type WorldImage = keyof typeof layout;
export const names = Object.keys(layout) as WorldImage[];
export type WorldImages = Record<
  WorldImage,
  HTMLImageElement | HTMLCanvasElement
>;

async function source(url: string, priority: "high" | "low" | "auto") {
  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = priority;
  image.src = url;
  await image.decode();
  return image;
}
function detail(name: WorldImage, priority: "low" | "auto") {
  return source("/oyunlar/cukur-rallisi/" + name + ".webp", priority);
}
export async function loadWorldImages(
  onProgress: (fraction: number) => void,
): Promise<WorldImages> {
  const images = {} as WorldImages;
  try {
    const sheet = await source(FIRST_MAPS, "high");
    for (const name of names) {
      const [x, y, w, h] = layout[name];
      const tile = document.createElement("canvas");
      tile.width = w;
      tile.height = h;
      const ctx = tile.getContext("2d");
      if (!ctx || x + w > sheet.naturalWidth || y + h > sheet.naturalHeight)
        throw Error("Invalid atlas");
      ctx.drawImage(sheet, x, y, w, h, 0, 0, w, h);
      images[name] = tile;
    }
    onProgress(1);
  } catch {
    // A missing or outdated atlas must not disable the original 3D route.
    let complete = 0;
    await Promise.all(
      names.map(async (name) => {
        images[name] = await detail(name, "auto");
        onProgress(++complete / names.length);
      }),
    );
  }
  return images;
}

export function loadDetails(
  images: WorldImages,
  active: () => boolean,
  queue: (name: WorldImage, image: HTMLImageElement) => void,
) {
  const pending = names.filter(
    (name) => images[name] instanceof HTMLCanvasElement,
  );
  const pump = async () => {
    while (active()) {
      const name = pending.shift();
      if (!name) return;
      try {
        const image = await detail(name, "low");
        if (active()) queue(name, image);
      } catch {
        // Keep the installed mip if the phone drops offline.
      }
    }
  };
  for (let i = 0; i < 3; i++) void pump();
}
