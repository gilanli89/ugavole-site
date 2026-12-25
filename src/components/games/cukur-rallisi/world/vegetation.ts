import { seededRandom } from "../replay";
import {
  METRES,
  reservedLot,
  ROAD_END,
  directionSigns,
  roadsideBoards,
  NEAR_EDGE,
  farEdge,
  pointAt,
} from "./track";

export type Species =
  | "redPine"
  | "widePine"
  | "olive"
  | "cypress"
  | "mastic"
  | "oats";
type Specimen = {
  kind: Species;
  side: number;
  s: number;
  d: number;
  size: number;
  angle: number;
};
export type Roadside = ReturnType<typeof plantRoadside>;

// The hills close in on the approach to Boğaz and open out on the descent.
// Blend across stages instead of changing the scenery at a checkpoint.
export function woodland(s: number) {
  const km = s / METRES;
  const density = Math.max(
    0,
    Math.min(1, (km - 0.72) / 3.86, (20.8 - km) / 6.23),
  );
  return density * density * (3 - 2 * density);
}

// Plant in world space once. Nearby plants share the same patches of shade
// and thin soil, with gaps for the road signs on the left.
export function plantRoadside() {
  const plants: Specimen[] = [];
  const adverts = roadsideBoards.map(([km]) => km * METRES);
  const shadows = new Map<number, Specimen[]>();
  const cell = (s: number, side: number) =>
    2 * Math.floor(s / 8) + (side === 1 ? 1 : 0);
  function put(
    kind: Species,
    side: number,
    s: number,
    d: number,
    size: number,
    angle: number,
  ) {
    // A wide canopy can cover the whole logo on a portrait screen. Move
    // the nearest trees back up the bank, keeping the seeded forest intact.
    if (
      side < 0 &&
      d < 11 &&
      kind !== "mastic" &&
      kind !== "oats" &&
      adverts.some((at) => s > at - 51 && s < at + 4)
    )
      d += 6;
    if (reservedLot(s, side, d)) return;
    const item = { kind, side, s, d, size, angle };
    plants.push(item);
    if (kind === "oats") return;
    const id = cell(s, side);
    const group = shadows.get(id);
    if (group) group.push(item);
    else shadows.set(id, [item]);
  }
  // Soft, static occlusion at the roots also works outside the moving
  // sunlight shadow map. Bake it into the terrain once at load time.
  function shadeAt(s: number, side: number, d: number) {
    const id = cell(s, side);
    let shade = 0;
    for (let i = id - 2; i <= id + 2; i += 2) {
      const group = shadows.get(i);
      if (!group) continue;
      for (const p of group) {
        const r =
          p.size *
          (p.kind === "mastic" ? 1.92 : p.kind === "cypress" ? 2.24 : 4.63);
        const dist = ((p.s - s) ** 2 + (p.d - d) ** 2) / (r * r);
        if (dist < 1) shade += (1 - dist) ** 2;
      }
    }
    return 1 - 0.65 * (1 - Math.exp(-shade * 1.31));
  }
  const random = seededRandom(2393);
  // A clump on the bank beyond the first direction board frames Girne's
  // exit without obscuring the board or the line of sight into the bend.
  put("widePine", -1, 11.8, 6.3, 1.18, 0.45);
  put("redPine", -1, 18.1, 11.5, 1.32, 2.83);
  put("olive", -1, 8.5, 12.91, 1.16, 2.78);
  put("widePine", -1, 36.4, 5.26, 1.31, 4.42);
  put("redPine", -1, 42.6, 10.12, 1.23, 2.57);
  put("olive", -1, 24.2, 16.7, 1.19, 1.73);
  put("redPine", -1, 31.9, 13.7, 0.94, 1.24);
  put("cypress", -1, 29.6, 10.5, 1.24, 1.64);
  put("widePine", 1, 17.9, 8.3, 1.18, 4.2);
  put("mastic", -1, 17.6, 9.93, 1.6, 5.27);
  put("mastic", -1, 24.1, 10.03, 1.45, 3.27);
  put("mastic", -1, 26.6, 10.33, 1.04, 3.27);
  const signs = [...directionSigns, ...roadsideBoards].map(
    ([km]) => km * METRES,
  );
  for (const side of [-1, 1]) {
    const add = (kind: Species, s: number, d: number, size: number) => {
      const tall = kind !== "mastic" && kind !== "oats";
      const gap = side < 0 && signs.some((at) => s > at - 13 && s < at + 4);
      if (gap && d < 9 && (tall || size > 0.87)) return;
      put(kind, side, s, d, size, random() * Math.PI * 2);
    };
    for (let s = -17; s < ROAD_END; s += 2.4 + random() * 2.6) {
      const cover = woodland(s);
      const patch =
        0.5 +
        0.27 * Math.sin(s / 19 + side) +
        0.23 * Math.sin(s / 7 + side * 2);
      const town = s < 148 || s > 2185;
      const size = 0.47 + patch * 0.84;
      add("oats", s, 0.89 + random() * 0.93, size * (0.54 + random() * 0.53));
      if (random() < 0.7)
        add(
          "oats",
          s + 1.78,
          1.26 + random() * 2.39,
          size * (0.72 + random() * 0.68),
        );
      if (random() < 0.29 + 0.63 * patch) {
        const d = 1.98 + random() * 3.31;
        add("mastic", s, d, size * (0.62 + random() * 0.79));
        if (random() < 0.5)
          add("mastic", s + 1.1 + random(), d + random() * 1.13, size * 0.59);
      }
      if (random() < 0.31 + 0.39 * cover)
        add("mastic", s + 1.39, 5.2 + random() * 7.2, 1.05 + random() * 1.29);
      const treeChance =
        (town ? 0.29 : 0.19) + 0.47 * cover + 0.32 * (patch - 0.5);
      if (random() < treeChance) {
        const type = random();
        const kind =
          type < 0.57 * cover
            ? "redPine"
            : type < 0.32 + 0.53 * cover
              ? "widePine"
              : type < 0.91
                ? "olive"
                : "cypress";
        add(kind, s, 5.3 + random() * 5.1, 0.68 + random() * 0.68);
      }
      if (random() < 0.1 + 0.69 * cover)
        add(
          random() < 0.73 ? "redPine" : "widePine",
          s + 0.93,
          11 + random() * 9,
          0.71 + random() * 0.76,
        );
      if (random() < 0.88 * cover)
        add(
          random() < 0.12 ? "cypress" : "redPine",
          s,
          21.5 + random() * 11,
          0.92 + random() * 0.67,
        );
    }
  }
  // A separate seed keeps the larger trees fixed when varying ground cover.
  const fringe = seededRandom(9245);
  for (const side of [-1, 1]) {
    for (let s = -20; s < ROAD_END; s += 2.26 + fringe() * 4.67) {
      const cover = woodland(s);
      const d = 1.24 + fringe() * 2.7;
      const count = 2 + Math.floor(fringe() * 4);
      for (let i = 0; i < count; i++) {
        put(
          "oats",
          side,
          s + fringe() * 3.35,
          d + fringe() * 1.28,
          0.76 + fringe() * 0.96,
          fringe() * Math.PI * 2,
        );
      }
      if (fringe() < 0.37 + cover * 0.56) {
        const at = s + fringe() * 4;
        const gap =
          side < 0 && signs.some((sign) => at > sign - 15.3 && at < sign + 4);
        const distance = gap ? 9.5 : 5.4 + fringe() * 6.76;
        put(
          "mastic",
          side,
          at,
          distance,
          1.35 + fringe() * 0.95,
          fringe() * 6.28,
        );
        put(
          "mastic",
          side,
          at + 2.3,
          distance + 1,
          0.87 + fringe() * 1.04,
          fringe() * 6.28,
        );
      }
    }
  }
  // A windbreak along the lower pass, just beyond the guardrail. Keep
  // gaps around the boards, and leave space for the mobile patrol to emerge.
  const thicket = seededRandom(1782);
  for (const side of [-1, 1]) {
    for (let s = 1250; s < 1675; s += 1.65 + thicket() * 2.17) {
      if (side < 0 && signs.some((at) => s > at - 15 && s < at + 4)) continue;
      const tall = 0.25 * Math.sin(s / 9) + thicket() * 0.83;
      put(
        "mastic",
        side,
        s,
        2.8 + thicket() * 1.5,
        1.26 + tall,
        thicket() * 6.28,
      );
      if (thicket() < 0.27)
        put(
          "olive",
          side,
          s,
          5.4 + thicket() * 1.9,
          0.61 + thicket() * 0.33,
          thicket() * 6.28,
        );
    }
  }
  // A rotated limestone outcrop extends up to 2.54 model units.
  // Measure the real clearance on the inside and outside of each bend.
  function rockSize(s: number, side: number, d: number, requested: number) {
    const id = cell(s, side);
    const edge = side < 0 ? NEAR_EDGE : farEdge(s);
    const rock = pointAt(s, edge + side * d);
    let room = Math.min(requested * 2.54, d - 0.95);
    for (let i = id - 6; i <= id + 6; i += 2) {
      const group = shadows.get(i);
      if (!group) continue;
      for (const tree of group) {
        if (tree.kind === "mastic") continue;
        const pos = pointAt(
          tree.s,
          (side < 0 ? NEAR_EDGE : farEdge(tree.s)) + side * tree.d,
        );
        room = Math.min(
          room,
          Math.hypot(pos.x - rock.x, pos.z - rock.z) - 0.49 * tree.size,
        );
      }
    }
    return Math.max(0, room / 2.54);
  }
  return { plants, shadeAt, rockSize };
}
