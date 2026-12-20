import { Float32BufferAttribute, Color } from "three";
import { seededRandom } from "../replay";
import { Parts, type XYZ } from "./geometry";
import { surfaceUV } from "./maps";

// Atlas cells are individual botanical specimens. Each branch has its own
// orientation and folds in world space, so the canopy has real parallax.
const OLIVE = 0,
  PALM = 1,
  PINE = 2,
  FLOWER = 3,
  CYPRESS = 4,
  GRASS = 5;

class Fronds extends Parts {
  uv: number[] = [];
  patch(
    index: number,
    a: XYZ,
    b: XYZ,
    c: XYZ,
    d: XYZ,
    color: Color,
    l = 0,
    r = 1,
    base = 0,
    tip = 1,
  ) {
    this.quad(a, b, c, d, color);
    const left = ((index % 3) + 0.012 + l * 0.976) / 3,
      right = ((index % 3) + 0.012 + r * 0.976) / 3;
    const low = (1 - Math.floor(index / 3) + 0.012 + base * 0.976) / 2,
      high = low + (tip - base) * 0.488;
    this.uv.push(left, low, right, low, right, high, left, high);
  }
  override geometry() {
    const g = super.geometry();
    g.setAttribute("uv", new Float32BufferAttribute(this.uv, 2));
    return g;
  }

  spray(
    index: number,
    origin: XYZ,
    angle: number,
    width: number,
    height: number,
    lean: number,
    color: Color,
  ) {
    const x = Math.cos(angle),
      z = Math.sin(angle);
    const pt = (u: number, v: number): XYZ => [
      origin[0] - z * u * width + x * v * lean,
      origin[1] + height * v - Math.abs(u) * width * 0.09,
      origin[2] + x * u * width + z * v * lean,
    ];
    this.patch(index, pt(-0.5, 0), pt(0.5, 0), pt(0.5, 1), pt(-0.5, 1), color);
  }
}

export class Plant extends Parts {
  leaves = new Fronds();
}

export function cypress() {
  const p = new Plant(),
    random = seededRandom(425);
  p.rod([0, -0.18, 0], [0.059, 6, 0], 0.166, "#574033", 7, 0.035);
  for (let i = 0; i < 21; i++) {
    const a = i * 2.4,
      h = 0.546 + i * 0.241;
    const size = 1 - 0.52 * (i / 21) ** 2;
    const d = 0.136 + 0.154 * random();
    p.leaves.spray(
      CYPRESS,
      [Math.sin(a) * d, h, Math.cos(a) * d],
      a,
      2.38 * size,
      2.97 + random() * 0.89,
      0.78 * size,
      new Color("#89af88").multiplyScalar(0.72 + random() * 0.62 + h * 0.04),
    );
  }
  return p;
}

export function pine(olive: boolean) {
  const p = new Plant(),
    random = seededRandom(olive ? 676 : 453);
  const bark = olive ? "#756858" : "#624638";
  const base = olive ? 1.09 : 2.26;
  const top = olive ? 4.24 : 4.92;
  p.rod([0, -0.573, 0], [0.13, base, 0], 0.283, bark, 9, 0.189);
  p.rod([0.13, base, 0], [0.354, top, 0], 0.191, bark, 8, 0.076);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    const dx = Math.sin(a),
      dz = Math.cos(a),
      r = 1.51 - i * 0.112;
    const y = base + 0.37 + i * 0.241;
    const elbow: XYZ = [dx * r * 0.72, y, dz * r * 0.72];
    p.rod(
      [0.124, base - 0.58 + i * 0.213, 0],
      elbow,
      0.118,
      bark,
      5,
      0.073,
      false,
    );
    for (let j = 0; j < 2; j++) {
      const tip: XYZ = [
        dx * r + Math.sin(a + j * 4.2) * 0.337,
        y + 0.35 + random() * 0.44,
        dz * r + Math.cos(a + j * 4.2) * 0.337,
      ];
      p.rod(elbow, tip, 0.076, bark, 5, 0.018, false);
      for (let k = 0; k < 2; k++) {
        const tilt = a + Math.PI * 0.53 * k + random() * 1.43;
        const color = new Color(olive ? "#c5ddbd" : "#aecb9d").multiplyScalar(
          0.49 + 0.36 * random() + i * 0.054,
        );
        p.leaves.spray(
          olive ? OLIVE : PINE,
          tip,
          tilt,
          1.92 + random() * 0.73,
          (olive ? 1.68 : 1.4) + random() * 0.51,
          (k === 1 ? -0.36 : 0.97) + random() * 0.47,
          color,
        );
      }
    }
  }
  return p;
}

export function palm() {
  const p = new Plant(),
    random = seededRandom(467);
  for (let i = 0; i < 30; i++) {
    const x = i * 0.014,
      y = i * 0.299 - 0.273;
    p.rod(
      [x, y, 0],
      [x + 0.014, y + 0.302, 0],
      0.269 - i * 0.00177,
      i % 2 ? "#695346" : "#816c58",
      8,
      0.242 - i * 0.002,
      false,
    );
  }
  p.lump(0.396, 8.56, 0, 0.489, 0.617, 0.473, "#473c2b");
  for (let i = 0; i < 24; i++) {
    const a = i * 2.39996;
    const x = Math.cos(a),
      z = Math.sin(a),
      l = i / 24;
    const size = 3.02 + Math.sin(Math.PI * l) * 1.24 - l * 1.6;
    const node = (t: number, k: number): XYZ => {
      const w = (0.42 + Math.sin(t * Math.PI) * 0.29) * k;
      return [
        0.39 + x * size * t - z * w,
        8.62 +
          Math.sin(t * Math.PI) * (1.14 - l * 0.26) +
          t * (l * 5.88 - 2.94) -
          Math.abs(w) * 0.55,
        z * size * t + x * w,
      ];
    };
    const tint = new Color(i < 4 ? "#ddae6a" : "#cae7a8").multiplyScalar(
      0.71 + 0.54 * random(),
    );
    for (let j = 0; j < 5; j++) {
      const t = j / 5,
        f = (j + 1) / 5;
      p.leaves.patch(
        PALM,
        node(t, -1),
        node(t, 0),
        node(f, 0),
        node(f, -1),
        tint,
        0,
        0.5,
        t,
        f,
      );
      p.leaves.patch(
        PALM,
        node(t, 0),
        node(t, 1),
        node(f, 1),
        node(f, 0),
        tint,
        0.5,
        1,
        t,
        f,
      );
    }
  }
  return p;
}

export function bushes(flower: boolean) {
  const p = new Plant(),
    random = seededRandom(168);
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4,
      d = 0.53 * random();
    const end: XYZ = [Math.sin(a) * d, 0.342, Math.cos(a) * d];
    p.rod([0, -0.16, 0], end, 0.024, "#5c452f", 4, 0.015, false);
    p.leaves.spray(
      flower && i % 3 !== 0 ? FLOWER : OLIVE,
      [end[0], -0.13, end[2]],
      a,
      1.71,
      1.14 + random() * 0.61,
      0.6,
      new Color(flower ? "#ffe4d9" : "#9fc675").multiplyScalar(
        0.62 + 0.56 * random(),
      ),
    );
  }
  return p;
}

export function grass() {
  const p = new Plant(),
    random = seededRandom(914);
  for (let i = 0; i < 9; i++) {
    const x = random() * 1.65 - 0.825,
      z = random() * 1.54 - 0.77;
    p.leaves.spray(
      GRASS,
      [x, -0.108, z],
      i * 2.4,
      0.64 + random() * 0.42,
      0.4 + random() * 0.425,
      0.14,
      new Color(i % 3 ? "#f4d695" : "#bdd091").multiplyScalar(
        0.53 + random() * 0.56,
      ),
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
