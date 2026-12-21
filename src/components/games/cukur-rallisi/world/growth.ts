import { Float32BufferAttribute, Color } from "three";
import { seededRandom } from "../replay";
import { Parts, type XYZ } from "./geometry";
import { surfaceUV } from "./maps";

// Rectangles in the original 1536 x 1024 atlas, plus the position of the
// cut stem. Keep the fork of each bough rooted at the end of its 3D branch.
const cutouts = {
  spread: [3, 78, 509, 422, 259],
  pine: [518, 5, 1016, 462, 737],
  olive: [1025, 3, 1533, 452, 1251],
  mastic: [2, 517, 510, 994, 266],
  cypress: [640, 469, 896, 1013, 761],
  oats: [1026, 501, 1534, 1006, 1276],
} as const;

class Foliage extends Parts {
  private uv: number[] = [];
  spray(
    kind: keyof typeof cutouts,
    origin: XYZ,
    angle: number,
    width: number,
    height: number,
    reach: number,
    color: Color,
    tilt = 0,
  ) {
    const [l, t, r, b, stem] = cutouts[kind];
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const point = (u: number, v: number): XYZ => {
      const offset = ((u - stem) / (r - l)) * width;
      return [
        origin[0] - sin * offset + cos * reach * v,
        origin[1] + height * v + offset * tilt,
        origin[2] + cos * offset + sin * reach * v,
      ];
    };
    this.quad(point(l, 0), point(r, 0), point(r, 1), point(l, 1), color);
    const left = l / 1536,
      right = r / 1536,
      base = 1 - b / 1024,
      top = 1 - t / 1024;
    this.uv.push(left, base, right, base, right, top, left, top);
  }
  override geometry() {
    const g = super.geometry();
    g.setAttribute("uv", new Float32BufferAttribute(this.uv, 2));
    // Translucent foliage is lighter at the ends and occluded near the stem.
    const tint = g.getAttribute("color");
    for (let i = 0; i < tint.count; i++) {
      const light = i % 4 < 2 ? 0.61 : 1.47;
      tint.setXYZ(
        i,
        tint.getX(i) * light,
        tint.getY(i) * light,
        tint.getZ(i) * light,
      );
    }
    return g;
  }
}

export class Plant extends Parts {
  leaves = new Foliage();
  override geometry() {
    const g = super.geometry();
    g.setAttribute("uv", new Float32BufferAttribute(surfaceUV(g, true), 2));
    return g;
  }
}

export function cypress() {
  const p = new Plant();
  p.rod([0, -0.58, 0], [0, 5.83, 0], 0.19, "#584639", 6, 0.035, false);
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4;
    p.leaves.spray(
      "cypress",
      [0, -0.12, 0],
      a,
      2.02 + Math.sin(a) * 0.32,
      8.25 + Math.cos(a) * 0.62,
      0.43,
      new Color("#acc5c7"),
      0.03,
    );
  }
  return p;
}

// Irregular whorls, with the lower boughs reaching out into open space.
// The two habits use different trunk lines and spacing between the limbs.
export function pine(broad: boolean, distant = false) {
  const p = new Plant(),
    random = seededRandom(broad ? 9314 : 424);
  const bark = "#604738";
  const whorls = broad ? 12 : 14;
  const top = broad ? 6.1 : 7.47;
  const fork = broad ? 2.63 : 1.53;
  const trunk = (y: number): XYZ => [
    (broad ? -0.15 : 0.074) * y + Math.sin(1.32 * y) * 0.11,
    y,
    Math.sin(y * 0.63) * 0.23 + 0.062 * y,
  ];
  for (let i = 0; i < 5; i++) {
    const y = (i * top) / 5;
    p.rod(
      trunk(i === 0 ? -0.92 : y - 0.03),
      trunk(((i + 1) * top) / 5),
      0.214 - i * 0.038,
      bark,
      distant ? 4 : 8,
      0.178 - i * 0.038,
      false,
    );
  }
  for (let i = 0; i < whorls; i++) {
    const f = i / whorls;
    const a = i * 2.399 + random() * 0.89;
    const x = Math.cos(a),
      z = Math.sin(a);
    const start = trunk(fork + (top - fork) * f);
    const radius =
      (broad ? 2.82 : 1.97) * (0.76 + random() * 0.43) * (1 - 0.79 * f * f);
    const rise = (broad ? 0.82 : 0.38) + random() * 0.64;
    const joint: XYZ = [
      start[0] + x * radius * 0.56,
      start[1] + rise * 0.44,
      start[2] + z * radius * 0.56,
    ];
    if (!distant)
      p.rod(start, joint, 0.087 - 0.044 * f, bark, 5, 0.061 - 0.026 * f, false);
    for (let j = 0; j < 2; j++) {
      const offset = (j === 0 ? -0.32 : 0.33) * radius * (random() + 0.55);
      const tip: XYZ = [
        start[0] + x * radius - z * offset,
        start[1] + rise + random() * 0.49,
        start[2] + z * radius + x * offset,
      ];
      const width = (1.96 + random() * 1.14) * (1 - 0.23 * f);
      const h = (broad ? 1.14 : 1.58) + random() * 0.74;
      const reach = (broad ? 0.8 : 0.4) + random() * 0.97;
      const tint = new Color("#b4d5d3").multiplyScalar(
        0.65 + f * 0.48 + random() * 0.48,
      );
      const tilt = random() * 0.45 - 0.23;
      if (distant && j === 1) continue;
      if (distant) p.rod(start, tip, 0.068, bark, 3, 0.035, false);
      else p.rod(joint, tip, 0.055 - 0.022 * f, bark, 4, 0.024, false);
      const scale = distant ? 1.27 : 1.09;
      p.leaves.spray(
        j || f > 0.73 ? "pine" : "spread",
        tip,
        a + offset,
        width * scale,
        h * scale,
        reach,
        tint,
        tilt,
      );
      if (!distant)
        p.leaves.spray(
          "pine",
          tip,
          a + offset - 1.68,
          width * 0.82,
          h * 0.88,
          0.28,
          tint.clone().multiplyScalar(0.82),
          -tilt,
        );
    }
  }
  return p;
}

export function olive() {
  const p = new Plant(),
    random = seededRandom(374);
  const bark = "#716654",
    fork: XYZ = [-0.22, 0.84, 0.05];
  p.rod([0, -0.76, 0], fork, 0.316, bark, 8, 0.232, false);
  for (let i = 0; i < 6; i++) {
    const a = 2.4 * i + random() * 0.45;
    const x = Math.cos(a),
      z = Math.sin(a);
    const length = 0.54 + random() * 0.98;
    const joint: XYZ = [
      fork[0] + x * length,
      1.2 + random() * 1.14,
      fork[2] + z * length,
    ];
    p.rod(fork, joint, 0.137, bark, 6, 0.106, false);
    for (let j = -1; j <= 1; j++) {
      const d = j * 0.79;
      const tip: XYZ = [
        joint[0] + x * 0.59 - z * d,
        joint[1] + 0.46 + random() * 0.8,
        joint[2] + z * 0.59 + x * d,
      ];
      p.rod(joint, tip, 0.084, bark, 4, 0.023, false);
      const c = new Color("#bdd4d2").multiplyScalar(
        0.37 + random() * 0.38 + tip[1] * 0.15,
      );
      p.leaves.spray(
        "olive",
        tip,
        a + d,
        2.29,
        1.44 + random() * 0.6,
        0.72,
        c,
        random() * 0.5 - 0.25,
      );
      p.leaves.spray("olive", tip, a + d + 1.52, 2.11, 1.41, 0.34, c, -0.12);
    }
  }
  return p;
}

export function scrub() {
  const p = new Plant(),
    random = seededRandom(84);
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4;
    const base: XYZ = [Math.cos(a) * 0.22, -0.24, Math.sin(a) * 0.22];
    p.leaves.spray(
      "mastic",
      base,
      a,
      1.37 + random() * 0.85,
      1.12 + random() * 0.59,
      0.34,
      new Color("#bcd5b7").multiplyScalar(0.65 + random() * 0.58),
      random() * 0.29 - 0.14,
    );
  }
  return p;
}

export function grass() {
  const p = new Plant(),
    random = seededRandom(914);
  for (let i = 0; i < 7; i++) {
    const x = random() * 1.89 - 0.95,
      z = random() * 1.12 - 0.56;
    p.leaves.spray(
      "oats",
      [x, -0.091, z],
      i * 2.4,
      0.87 + random() * 0.72,
      0.41 + random() * 0.52,
      0.13,
      new Color(i % 3 ? "#e2d8b9" : "#abbd86").multiplyScalar(
        0.65 + random() * 0.45,
      ),
      0.04,
    );
  }
  return p;
}

export class Limestone extends Parts {
  constructor() {
    super();
    const random = seededRandom(8137);
    const rock = (
      cx: number,
      cy: number,
      cz: number,
      w: number,
      h: number,
      d: number,
    ) => {
      const rings: XYZ[][] = [];
      const radii = Array.from({ length: 13 }, () => 0.87 + random() * 0.26);
      for (const [y, scale] of [
        [-0.82, 0.78],
        [-0.14, 1],
        [0.25, 0.945],
        [0.669, 0.728],
        [0.856, 0.498],
        [1, 0.19],
      ]) {
        const row: XYZ[] = [];
        for (let i = 0; i < 13; i++) {
          const a = (i * Math.PI * 2) / 13,
            r = (radii[i] + random() * 0.11) * scale;
          row.push([
            cx + w * (Math.sin(a) * r + 0.094 * y),
            cy + h * (y + random() * 0.118),
            cz + d * (Math.cos(a) * r + 0.16 * y),
          ]);
        }
        rings.push(row);
      }
      for (let i = 1; i < rings.length; i++) {
        const prev = rings[i - 1],
          row = rings[i];
        for (let j = 0; j < 13; j++) {
          const k = (j + 1) % 13;
          const color = new Color("#ffeed4").multiplyScalar(
            0.61 + i * 0.082 + random() * 0.156,
          );
          this.quad(prev[j], prev[k], row[k], row[j], color);
          if (i === rings.length - 1)
            this.triangle(row[j], row[k], [cx, cy + h * 1.13, cz], color);
        }
      }
    };
    rock(0, 0.06, 0, 1.34, 1.192, 1.118);
    rock(1, 0.09, 0.42, 0.891, 0.727, 0.935);
  }
  override geometry() {
    const g = super.geometry();
    g.setAttribute("uv", new Float32BufferAttribute(surfaceUV(g, true), 2));
    return g;
  }
}
