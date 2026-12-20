import {
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  Quaternion,
  Vector3,
  type MeshLambertMaterial,
  type Scene,
} from "three";
import { seededRandom } from "../replay";
import { Parts } from "./geometry";
import {
  ROAD_END,
  FAR_EDGE,
  NEAR_EDGE,
  pointAt,
  lampPositions,
  MEDIAN,
} from "./track";
import { terrainHeight } from "./road";

import { Plant, cypress, pine, palm, bushes, grass, Limestone } from "./growth";
import type { WorldMaterials } from "./maps";

class Building extends Parts {
  lights = new Parts();
}

function villa(urban: boolean, far = false) {
  const p = new Building();
  const random = seededRandom(urban ? 19 : 90);
  const floors = urban ? 4 : 2,
    height = floors * 3.05;
  const wall = urban ? "#ebd5b9" : "#fff5df",
    blue = urban ? "#454858" : "#377984";
  p.box(0, height / 2 - 1, 0, 8.5, height + 2, 6.8, wall);
  for (let i = 0; i < floors; i++) {
    const y = 1.54 + i * 3.05;
    for (let j = -1; j <= 1; j++) {
      for (const d of [-1, 1]) {
        const face = (a: number, z: number) =>
          p.quad(
            [a - 0.56, y - 0.71, z],
            [a + 0.56, y - 0.71, z],
            [a + 0.56, y + 0.71, z],
            [a - 0.56, y + 0.71, z],
            "#314450",
          );
        const end = (x: number, z: number) =>
          p.quad(
            [x, y - 0.7, z - 0.45],
            [x, y - 0.7, z + 0.45],
            [x, y + 0.7, z + 0.45],
            [x, y + 0.7, z - 0.45],
            "#2a404c",
          );
        face(j * 2.72, d * 3.55);
        end(d * 4.36, j * 2.1);
        const warm = random() > 0.44 ? "#ffda8e" : "#ffe9c3";
        if (random() > 0.45) {
          const x = j * 2.72,
            z = 3.557 * d;
          p.lights.quad(
            [x - 0.54, y - 0.69, z],
            [x + 0.54, y - 0.69, z],
            [x + 0.54, y + 0.69, z],
            [x - 0.54, y + 0.69, z],
            warm,
          );
        }
        if (random() > 0.54) {
          const x = d * 4.368,
            z = j * 2.1;
          p.lights.quad(
            [x, y - 0.68, z - 0.436],
            [x, y - 0.68, z + 0.436],
            [x, y + 0.68, z + 0.436],
            [x, y + 0.68, z - 0.436],
            warm,
          );
        }
        if (far) continue;
        p.box(d * 4.26, y, j * 2.1, 0.09, 1.69, 1.12, blue);
        p.box(j * 2.72, y, 3.45 * d, 1.37, 1.7, 0.11, blue);
        p.box(j * 2.72, y - 0.82, 3.55 * d, 1.7, 0.135, 0.31, "#fff9ed");
        p.box(d * 4.375, y, j * 2.1, 0.048, 1.43, 0.055, blue);
        p.box(j * 2.72, y, 3.58 * d, 0.054, 1.44, 0.048, blue);
        p.box(4.366 * d, y - 0.82, j * 2.1, 0.29, 0.155, 1.43, "#fff5de");
        if (j === 0 && i !== 0) {
          p.box(4.8 * d, y - 1.1, 0, 1.27, 0.18, 4.91, "#fff7e6");
          p.box(5.32 * d, y - 0.66, 0, 0.135, 0.78, 4.88, wall);
          p.box(5.32 * d, y - 0.216, 0, 0.118, 0.116, 4.91, blue);
          for (const s of [-1, 1])
            p.box(4.8 * d, y - 0.618, s * 2.39, 1.18, 0.87, 0.13, wall);
        }
      }
    }
    if (i > 0 && !far) {
      p.box(0, y - 0.99, 3.9, 7.2, 0.21, 1.62, "#fff4e5");
      p.box(0, y - 0.44, 4.64, 7.2, 0.8, 0.15, wall);
      p.box(0, y, 4.64, 7.2, 0.1, 0.15, blue);
    }
  }
  p.box(0, height, 0, 8.9, 0.27, 7.14, "#fffaef");
  if (!urban) {
    for (const d of [-1, 1]) {
      p.quad(
        [-4.67, height + 0.14, d * 3.91],
        [4.67, height + 0.14, d * 3.91],
        [4.67, height + 1.56, 0],
        [-4.67, height + 1.56, 0],
        "#bd5736",
      );
      p.triangle(
        [4.26 * d, height, -3.53],
        [4.26 * d, height, 3.53],
        [4.26 * d, height + 1.56, 0],
        wall,
      );
    }
    if (far) return p;
    p.box(2.76, height + 1.3, 0.7, 0.71, 1.85, 0.86, wall);
    p.box(2.76, height + 2.24, 0.7, 0.9, 0.19, 1.06, "#ac5036");
    p.rod(
      [-4.71, height + 1.54, 0],
      [4.71, height + 1.54, 0],
      0.13,
      "#a64330",
      6,
    );
    for (const d of [-1, 1]) {
      p.box(0, height + 0.142, 3.84 * d, 9.38, 0.18, 0.24, "#9c422d");
      p.box(4.36 * d, 2.8, 2.46, 0.4, 0.56, 1.03, "#f1f0e5");
      p.rod([d * 4.56, 2.8, 2.38], [d * 4.6, 2.8, 2.38], 0.187, "#626772", 9);
    }
  } else {
    p.box(-2, height + 0.86, -0.7, 3.9, 1.66, 3.3, "#ead0b7");
    if (far) return p;
    p.rod([1, height + 0.72, 1], [2.9, height + 0.72, 1], 0.64, "#e1e6e4", 9);
    p.quad(
      [1, height + 0.95, 0.74],
      [3, height + 0.95, 0.74],
      [3, height + 0.12, -0.81],
      [1, height + 0.12, -0.81],
      "#29475a",
    );
  }
  return p;
}

function lamp() {
  const p = new Building();
  p.rod([0, 0, 0], [0, 7.6, 0], 0.115, "#687783", 7, 0.062);
  for (const sign of [-1, 1]) {
    p.rod([0, 7.21, 0], [1.86 * sign, 7.95, 0], 0.068, "#8496a1", 6);
    p.box(1.95 * sign, 7.93, 0, 0.95, 0.14, 0.39, "#4b5767");
    p.box(1.95 * sign, 7.84, 0, 0.82, 0.06, 0.33, "#fff7ce");
    p.lights.box(1.95 * sign, 7.83, 0, 0.87, 0.09, 0.37, "#fff8d1");
  }
  return p;
}

// Only upload a new window of instance transforms every few metres. The track
// itself stays still, so passing a tree never changes the seed or its position.
class Grove {
  private items: { at: number; matrix: Matrix4 }[] = [];
  private mesh!: InstancedMesh;
  private overlayMesh?: InstancedMesh;
  private cursor = -1;
  private last = -1;
  constructor(
    private model: Parts,
    private range: number,
    private shadow = true,
    private fromDistance = -26,
    private distant?: Grove,
  ) {}
  add(s: number, x: number, y: number, size: number, turn: number) {
    this.distant?.add(s, x, y, size, turn);
    const p = pointAt(s, x);
    this.items.push({
      at: s,
      matrix: new Matrix4().compose(
        new Vector3(p.x, p.y + y, p.z),
        new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), turn),
        new Vector3(size, size, size),
      ),
    });
  }
  build(
    parent: Group,
    material: MeshLambertMaterial,
    maps: WorldMaterials,
    lit: MeshBasicMaterial,
  ) {
    this.distant?.build(parent, material, maps, lit);
    this.items.sort((a, b) => a.at - b.at);
    let capacity = 1,
      begin = 0;
    for (let i = 0; i < this.items.length; i++) {
      while (this.items[i].at - this.items[begin].at > this.range + 45) begin++;
      capacity = Math.max(capacity, i - begin + 1);
    }
    const main = this.model instanceof Limestone ? maps.stone : material;
    const mesh = (this.mesh = new InstancedMesh(
      this.model.geometry(),
      main,
      capacity,
    ));
    const detail =
      this.model instanceof Plant
        ? this.model.leaves
        : this.model instanceof Building
          ? this.model.lights
          : undefined;
    if (detail) {
      const plant = this.model instanceof Plant;
      const overlay = (this.overlayMesh = new InstancedMesh(
        detail.geometry(),
        plant ? maps.leaves : lit,
        capacity,
      ));
      overlay.frustumCulled = false;
      overlay.castShadow = plant && this.shadow;
      overlay.receiveShadow = plant;
      overlay.instanceMatrix = mesh.instanceMatrix;
      parent.add(overlay);
    }
    mesh.frustumCulled = false;
    mesh.castShadow = this.shadow;
    mesh.receiveShadow = true;
    this.model = new Parts();
    parent.add(mesh);
  }
  show(s: number) {
    this.distant?.show(s);
    const near = s + this.fromDistance;
    let from = Math.max(0, this.cursor);
    if (from && this.items[from - 1].at >= near) from = 0;
    while (from < this.items.length && this.items[from].at < near) from++;
    let to = from;
    while (to < this.items.length && this.items[to].at < s + this.range) to++;
    if (from === this.cursor && to === this.last) return;
    this.mesh.visible = to > from;
    this.mesh.count = to - from;
    if (this.overlayMesh) {
      this.overlayMesh.visible = to > from;
      this.overlayMesh.count = to - from;
    }
    for (let i = from; i < to; i++)
      this.mesh.setMatrixAt(i - from, this.items[i].matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.cursor = from;
    this.last = to;
  }
}

export function makeLandscape(
  scene: Scene,
  matte: MeshLambertMaterial,
  maps: WorldMaterials,
) {
  const random = seededRandom(363),
    field = new Group();
  const stone = new Limestone();
  const buildings = (urban: boolean) =>
    new Grove(
      villa(urban),
      78,
      true,
      -22,
      new Grove(villa(urban, true), 208, false, 78),
    );
  const pines = new Grove(pine(false), 150),
    olives = new Grove(pine(true), 135),
    spires = new Grove(cypress(), 179),
    palms = new Grove(palm(), 164),
    shrubs = new Grove(bushes(false), 94),
    pink = new Grove(bushes(true), 85),
    tufts = new Grove(grass(), 58, false),
    rocks = new Grove(stone, 130),
    homes = buildings(false),
    city = buildings(true),
    posts = new Grove(lamp(), 182);
  const layers = [
    pines,
    olives,
    spires,
    palms,
    shrubs,
    pink,
    tufts,
    rocks,
    homes,
    city,
    posts,
  ];
  for (const side of [-1, 1]) {
    const edge = side < 0 ? NEAR_EDGE : FAR_EDGE;
    const add = (
      group: Grove,
      s: number,
      d: number,
      size: number,
      angle = random() * Math.PI * 2,
    ) => {
      // The second lobe of a rotated rock extends 2.43 radii. Keep the
      // complete silhouette clear of the shoulder, even on an inside bend.
      const safeD = group === rocks ? Math.max(d, size * 2.54 + 0.95) : d;
      group.add(
        s,
        edge + safeD * side,
        terrainHeight(s, side, safeD),
        size,
        angle,
      );
    };
    for (let s = -14; s < ROAD_END; s += 2.1 + random() * 2.7) {
      const pass = s > 330 && s < 1530,
        town = s < 294 || s > 1730;
      add(tufts, s, 0.72 + random() * 0.9, 0.55 + random() * 0.74);
      if (random() < 0.68)
        add(tufts, s + 0.9, 1.3 + random() * 2, 0.65 + random());
      if (random() < 0.51)
        add(
          town && random() < 0.38 ? pink : shrubs,
          s,
          1.6 + random() * 3,
          0.48 + random() * 0.72,
        );
      if (random() < (pass ? 0.49 : 0.14))
        add(rocks, s, 2.8 + random() * 5, 0.6 + random() * (pass ? 2.1 : 0.72));
      if (pass && random() < 0.6)
        add(rocks, s, 9 + random() * 13, 1.9 + random() * 3.3);
      if (random() < (pass ? 0.82 : 0.49))
        add(
          pass ? pines : random() < 0.52 ? olives : spires,
          s,
          4.9 + random() * 6,
          0.76 + random() * 0.706,
        );
      if (!town && random() < 0.7)
        add(
          random() < 0.53 ? spires : pines,
          s,
          13 + random() * 22,
          0.93 + random() * 0.85,
        );
    }
    for (let s = -5; s < ROAD_END; s += 15 + random() * 10) {
      if (s < 296 || s > 1720) {
        add(
          s > 1990 ? city : homes,
          s,
          17 + random() * 18,
          0.87 + random() * 0.65,
          random() * 0.85,
        );
        if (s > 2050)
          add(city, s + 4, 38 + random() * 23, 1.1 + random(), random() * 2);
      }
      if (s < 270 || s > 2130)
        add(palms, s + 1, 2.3 + random() * 1.5, 0.85 + random() * 0.43);
    }
  }
  for (const s of lampPositions) posts.add(s, MEDIAN, 0, 1, 0);
  scene.add(field);
  const lit = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
  for (const layer of layers) layer.build(field, matte, maps, lit);
  let last = -1;
  return (distance: number, night: boolean) => {
    lit.visible = night;
    const s = Math.floor(distance / 5) * 5;
    if (s === last) return;
    last = s;
    for (const layer of layers) layer.show(s);
  };
}
