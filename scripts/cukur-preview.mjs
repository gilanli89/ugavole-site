// Regenerate the first mip level after replacing any driving textures.
// This is an offline asset step. No image processing runs on a page request.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const layout = JSON.parse(
  await readFile(
    new URL(
      "../src/components/games/cukur-rallisi/world/preview.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const asset = (name) =>
  fileURLToPath(
    new URL(
      "../public/oyunlar/cukur-rallisi/" + name + ".webp",
      import.meta.url,
    ),
  );
const tiles = await Promise.all(
  Object.entries(layout).map(async ([name, [left, top, width, height]]) => ({
    left,
    top,
    input: await sharp(asset(name))
      .resize(width, height, { fit: "fill" })
      .png()
      .toBuffer(),
  })),
);
const { size } = await sharp({
  create: { width: 640, height: 512, channels: 4, background: "#0000" },
})
  .composite(tiles)
  .webp({ quality: 75, alphaQuality: 64, effort: 6 })
  .toFile(asset("ilk-5"));
console.log("Çukur Rallisi", tiles.length, "doku", size, "bayt");
