import assert from "node:assert/strict";
import test from "node:test";
import { stat } from "node:fs/promises";
import sharp from "sharp";
import { billboardArt } from "../src/components/games/cukur-rallisi/billboards";
import layout from "../src/components/games/cukur-rallisi/world/preview.json";
import {
  names,
  FIRST_MAPS,
} from "../src/components/games/cukur-rallisi/world/images";
import {
  plantRoadside,
  woodland,
} from "../src/components/games/cukur-rallisi/world/vegetation";
import {
  directionSigns,
  roadsideBoards,
  METRES,
  FINISH,
} from "../src/components/games/cukur-rallisi/world/track";
import { groundAt } from "../src/components/games/cukur-rallisi/world/road";

const terrain = plantRoadside();
const trees = terrain.plants.filter(
  (p) => p.kind !== "mastic" && p.kind !== "oats",
);
const signs = [...directionSigns, ...roadsideBoards].map(([km]) => km * METRES);

test("the pass is pine woodland and opens into a drier plain on the way to Gönyeli", () => {
  assert.deepEqual(
    new Set(trees.map((p) => p.kind)),
    new Set(["redPine", "widePine", "olive", "cypress"]),
  );
  const count = (start: number, end: number) =>
    trees.filter(
      (p) =>
        p.s >= start * METRES &&
        p.s < end * METRES &&
        (p.kind === "widePine" || p.kind === "redPine"),
    ).length;
  assert.ok(count(6, 11) > 3 * count(21, 26));
  assert.ok(count(0, 3) > 0);
  assert.ok(woodland(8 * METRES) > woodland(16 * METRES));
  assert.equal(woodland(21 * METRES), 0);
  for (let s = 0; s < FINISH; s += 2)
    assert.ok(Math.abs(woodland(s + 2) - woodland(s)) < 0.02);
  assert.deepEqual(terrain.plants, plantRoadside().plants);
});

test("trees stay off the shoulder, clear of signs and outside of the limestone", () => {
  for (const p of trees) {
    assert.ok(p.d >= 5);
    assert.equal(terrain.rockSize(p.s, p.side, p.d, 3.2), 0);
    const shade = terrain.shadeAt(p.s, p.side, p.d);
    assert.ok(shade > 0 && shade < 1);
    const y = groundAt(p.s, p.side, p.d);
    assert.ok(Number.isFinite(y));
    assert.ok(Math.abs(y - groundAt(p.s + 0.001, p.side, p.d)) < 0.01);
  }
  for (const sign of signs) {
    assert.ok(
      !terrain.plants.some(
        (p) =>
          p.side < 0 &&
          p.d < 9 &&
          p.s > sign - 13 &&
          p.s < sign + 4 &&
          p.kind !== "oats" &&
          (p.kind !== "mastic" || p.size > 0.87),
      ),
    );
  }
});

test("four distinct billboards have local logos and a clear approach", async () => {
  assert.deepEqual(roadsideBoards, [
    [3.8, "nethouse"],
    [10.5, "hizlio"],
    [15.8, "macro"],
    [27.2, "ugavole"],
  ]);
  const files = new Set<string>();
  for (const [km, brand] of roadsideBoards) {
    const { file } = billboardArt[brand];
    files.add(file);
    const logo = await sharp(
      "public/oyunlar/cukur-rallisi/brands/" + file,
    ).metadata();
    assert.ok(logo.width > 0 && logo.height > 0);
    if (brand === "hizlio")
      assert.deepEqual([logo.width, logo.height], [800, 533]);
    const at = km * METRES;
    assert.ok(
      !trees.some(
        (p) => p.side < 0 && p.s > at - 51 && p.s < at + 4 && p.d < 11,
      ),
      brand,
    );
  }
  assert.equal(files.size, 4);
});

test("both renderers have local textures and WebGL skips the Canvas tree sheet", async () => {
  const files = names.map((name) => name + ".webp");
  assert.ok(files.includes("yamac-bitkileri.webp"));
  assert.ok(!files.includes("agaclar.webp"));
  for (const file of [...files, "agaclar.webp"]) {
    assert.ok((await stat("public/oyunlar/cukur-rallisi/" + file)).size > 0);
  }
});

test("starter atlas preserves every map aspect, alpha channel and tile boundary", async () => {
  const path = "public" + FIRST_MAPS;
  const atlas = await sharp(path).metadata();
  assert.ok(atlas.hasAlpha);
  const used = new Set<number>();
  for (const name of names) {
    const [x, y, w, h] = layout[name];
    const full = await sharp(
      "public/oyunlar/cukur-rallisi/" + name + ".webp",
    ).metadata();
    assert.equal(w * full.height, h * full.width);
    assert.ok(
      x >= 0 &&
        y >= 0 &&
        w > 0 &&
        h > 0 &&
        x + w <= atlas.width &&
        y + h <= atlas.height,
    );
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        used.add(j * atlas.width + i);
      }
  }
  assert.equal(
    used.size,
    Object.values(layout).reduce((sum, [, , w, h]) => sum + w * h, 0),
  );
  const [left, top, width, height] = layout["yamac-bitkileri"];
  const alpha = await sharp(path)
    .extract({ left, top, width, height })
    .extractChannel("alpha")
    .raw()
    .toBuffer();
  assert.ok(alpha.includes(0) && alpha.includes(255));
});
