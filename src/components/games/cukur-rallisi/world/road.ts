import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  MeshLambertMaterial,
  RepeatWrapping,
  Group,
  Color,
  type Scene,
  type MeshPhongMaterial,
} from "three";
import { Parts, painted, type XYZ } from "./geometry";
import {
  NEAR_EDGE,
  FAR_EDGE,
  LANE,
  MEDIAN,
  reservation,
  METRES,
  ROAD_END,
  pointAt,
  roadX,
} from "./track";
import { surfaceUV, type WorldMaterials } from "./maps";
import { seededRandom } from "../replay";
import { type Roadside, woodland } from "./vegetation";

function asphalt() {
  const size = 1024,
    width = FAR_EDGE - NEAR_EDGE;
  const random = seededRandom(292);
  const texture = painted(size, size, (c) => {
    const image = c.createImageData(size, size),
      bytes = image.data;
    const grooves = Array.from({ length: 5 }, (_, i) => roadX(i));
    for (let x = 0; x < size; x++) {
      const u = (x * width) / size + NEAR_EDGE;
      const band = Math.min(
        ...grooves.map((lane) => Math.abs(Math.abs(u - lane) - 0.78)),
      );
      const edge = Math.min(u - NEAR_EDGE, FAR_EDGE - u);
      const base =
        (u < -LANE || u > 12.25 ? 88 : 80) -
        9 * Math.exp(-band * band * 9) +
        random() * 4;
      for (let y = 0; y < size; y++) {
        const i = (y * size + x) * 4;
        const dust = Math.max(0, 1 - edge * 2.6) * random();
        const light =
          base +
          21 * (random() - 0.5) +
          6 * Math.sin(x * 0.48 + y * 0.017) * Math.sin(y * 0.013) +
          Math.pow(random(), 16) * 35;
        bytes[i] = light + dust * 109;
        bytes[i + 1] = light + 1 + dust * 82;
        bytes[i + 2] = light + 8 + dust * 44;
        bytes[i + 3] = 255;
      }
    }
    c.putImageData(image, 0, 0);
    c.scale(size / width, size / 24);
    c.translate(-NEAR_EDGE, 0);
    // Patched seams and chipped paint are baked once, with mipmaps for distant road.
    for (let i = 0; i < 34; i++) {
      const x = random() * width + NEAR_EDGE,
        y = random() * 24;
      let dx = x;
      c.beginPath();
      c.moveTo(x, y);
      for (let j = 1; j < 13; j++) {
        dx += (random() - 0.5) * 0.24;
        c.lineTo(dx, y + 0.16 * j);
      }
      c.lineWidth = random() * 0.022 + 0.009;
      c.strokeStyle = "rgba(23,22,26,.35)";
      c.stroke();
    }
    for (const u of [0, 8.61]) {
      for (let y = 0; y < 24; y += 8) {
        c.fillStyle = "#ece7d8";
        c.fillRect(u - 0.076, y, 0.152, 3.65);
      }
    }
    for (const u of [-LANE, LANE, 5, 12.25]) {
      c.fillStyle = u === -LANE || u === 12.25 ? "#fff6dc" : "#f9c257";
      c.fillRect(u - 0.078, 0, 0.156, 24);
      for (let y = 0; y < 24; y += 0.4) {
        c.fillStyle = "#1819204d";
        c.fillRect(u + (u < 0 || u === 5 ? -0.35 : 0.12), y, 0.22, 0.08);
      }
    }
    // Gravel at the outside of the shoulder. Painted kerbs belong to
    // the central reservation on this road.
    for (const u of [NEAR_EDGE + 0.12, FAR_EDGE - 0.12]) {
      c.fillStyle = "#dcdace";
      c.fillRect(u - 0.05, 0, 0.1, 24);
    }
    c.fillStyle = "#2523216b";
    c.fillRect(3.97, 0, 0.78, 24);
    for (let i = 0; i < 5600; i++) {
      c.fillStyle = "rgba(45,40,38,.26)";
      c.fillRect(
        NEAR_EDGE + random() * width,
        random() * 24,
        0.02 + random() * 0.05,
        0.035,
      );
    }
  });
  texture.wrapT = RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

function cross(s: number, x: number, h: number): XYZ {
  const p = pointAt(s, x + (x > MEDIAN + 0.26 ? reservation(s) : 0));
  return [p.x, p.y + h, p.z];
}

function ribbon(start: number, end: number, material: MeshPhongMaterial) {
  const coords: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  for (let s = start; s <= end; s++) {
    const i = coords.length / 3;
    // Stretch only the buried seam under the island. Lane paint and the
    // opposite stream of cars retain their real widths all the way through.
    for (const x of [NEAR_EDGE, MEDIAN + 0.24, MEDIAN + 0.28, FAR_EDGE]) {
      coords.push(...cross(s, x, 0));
      uv.push((x - NEAR_EDGE) / (FAR_EDGE - NEAR_EDGE), s / 24);
    }
    if (s !== end) {
      for (let j = i; j < i + 3; j++)
        indices.push(j, j + 1, j + 4, j + 4, j + 1, j + 5);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(coords, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

const offsets = [
  -0.1, 0.33, 0.87, 1.5, 2.3, 3.2, 4.3, 5.5, 7, 8.8, 11, 14, 17, 21, 27, 35, 44,
  60, 80,
];

// Use the same triangle split as the embankment when seating a root on a
// steep cut. Sampling the continuous function can leave small plants floating.
export function groundAt(s: number, side: number, d: number) {
  const at = Math.floor(s / 2) * 2;
  let i = 1;
  while (i < offsets.length - 1 && offsets[i] < d) i++;
  const l = offsets[i - 1],
    r = offsets[i];
  const u = (d - l) / (r - l),
    v = (s - at) / 2;
  const sample = (t: number, offset: number) =>
    pointAt(t).y + terrainHeight(t, side, offset);
  const a = sample(at, l),
    c = sample(at + 2, r);
  const y =
    u > v
      ? (1 - u) * a + (u - v) * sample(at, r) + v * c
      : (1 - v) * a + (v - u) * sample(at + 2, l) + u * c;
  return y - pointAt(s).y;
}

function terrainHeight(s: number, side: number, distance: number) {
  const pass = Math.max(0, Math.min(1, (s - 280) / 210, (1570 - s) / 230));
  const v = side * Math.sin(s / 65);
  const bank =
    Math.max(0, Math.min(distance, 23) - 1.4) *
    Math.min(1, distance / 12) *
    Math.max(0, Math.min(1, (68 - distance) / 35));
  const rise = pass * (0.415 + 0.35 * v + 0.137 * Math.sin(s / 15));
  const hills = 0.18 + 0.12 * Math.sin(s / 28 + side * 4);
  return (
    -0.08 +
    bank * (rise + hills * Math.min(1, Math.max(0, (distance - 9) / 10))) +
    Math.min(distance / 10, 1) *
      (0.16 * Math.sin(s * 1.74) + 0.34 * Math.sin(distance * 0.74 + s * 0.25))
  );
}

// Shared vertices let the transitions between gravel, straw and woodland
// shade follow the slope, without visible triangles or separate shadow decals.
function embankment(
  start: number,
  end: number,
  side: number,
  planting: Roadside,
) {
  const edge = side < 0 ? NEAR_EDGE : FAR_EDGE;
  const positions: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const straw = new Color("#ffe5b2"),
    olive = new Color("#919e67"),
    stone = new Color("#fff1da"),
    gravel = new Color("#fffbf4");
  const tone = new Color();
  for (let s = start; s <= end; s += 2) {
    const cover = woodland(s);
    for (let i = 0; i < offsets.length; i++) {
      const d = offsets[i],
        k = positions.length / 3;
      const y = terrainHeight(s, side, d);
      positions.push(...cross(s, edge + side * d, y));
      const green =
        0.44 +
        0.25 * Math.sin(s * 0.09 + side + d * 0.3) +
        0.17 * Math.cos(s * 0.46 + d * 0.39) +
        0.14 * Math.sin(d * 0.71 - s * 0.23);
      const slope =
        terrainHeight(s, side, d + 0.5) - terrainHeight(s, side, d - 0.5);
      tone.copy(straw).lerp(olive, Math.min(1, green * (0.89 + cover * 0.72)));
      tone.lerp(stone, Math.min(0.93, Math.max(0, (slope - 0.39) * 1.5)));
      tone.lerp(gravel, Math.max(0, Math.min(1, (1.64 - d) * 0.83)));
      tone.multiplyScalar(
        planting.shadeAt(s, side, d) *
          (0.93 + 0.14 * Math.sin(d * 1.36 + s * 0.71)),
      );
      colors.push(tone.r, tone.g, tone.b);
      if (i && s > start) {
        const j = k - offsets.length;
        indices.push(j - 1, j, k, j - 1, k, k - 1);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  g.setAttribute("uv", new Float32BufferAttribute(surfaceUV(g, false), 2));
  return g;
}

// Retroreflective red-and-white arrows follow the outside of the bend.
// Batch them into the existing guardrail draw instead of one mesh per sign.
function bendMarker(parts: Parts, s: number, left: boolean) {
  const side = left ? 1 : -1;
  const p = pointAt(s, left ? MEDIAN + 0.06 : NEAR_EDGE - 0.42);
  const yaw = p.yaw + side * 0.147;
  const dx = Math.cos(yaw),
    dz = Math.sin(yaw);
  const pos = (x: number, y: number, front: number): XYZ => [
    p.x + side * x * dx - front * dz,
    p.y + 1.38 + y,
    p.z + side * x * dz + front * dx,
  ];
  parts.box(p.x, p.y + 0.64, p.z, 0.074, 1.42, 0.074, "#898b8d", yaw);
  parts.box(p.x, p.y + 1.38, p.z, 0.86, 0.816, 0.088, "#757b80", yaw);
  const rect = (
    a: number,
    b: number,
    c: number,
    d: number,
    y: number,
    z: number,
    tone: string,
  ) =>
    parts.quad(pos(a, -y, z), pos(b, -y, z), pos(c, y, z), pos(d, y, z), tone);
  rect(-0.419, 0.419, 0.419, -0.419, 0.398, 0.047, "#fffff7");
  for (const y of [-0.376, 0.376]) {
    parts.quad(
      pos(-0.285, 0, 0.052),
      pos(0.038, 0, 0.052),
      pos(0.338, y, 0.052),
      pos(0.011, y, 0.052),
      "#dc2635",
    );
  }
}

function guardRails(parts: Parts, start: number, end: number) {
  for (let s = start; s < end; s += 4) {
    const mountain = s > METRES * 4 && s < METRES * 20;
    if (s >= 1260 && s < 1540 && s % 24 === 0 && s !== 1344)
      bendMarker(parts, s, true);
    if (s >= 1635 && s < 1700 && s % 24 === 0) bendMarker(parts, s, false);
    const rails = mountain
      ? [MEDIAN, NEAR_EDGE - 0.36, FAR_EDGE + 0.36]
      : [MEDIAN];
    for (const x of rails) {
      const p = pointAt(s, x + (x > MEDIAN ? reservation(s) : 0));
      parts.box(p.x, p.y + 0.39, p.z, 0.135, 0.84, 0.145, "#858993", p.yaw);
      for (const dir of x === MEDIAN ? [-1, 1] : [x < 0 ? 1 : -1]) {
        const v = (d: number, h: number, w: number) =>
          cross(s + d, x + w * dir, h);
        // Folded steel beam, including its darker channel and top lip.
        const strip = (
          y0: number,
          z0: number,
          y1: number,
          z1: number,
          tone: string,
        ) =>
          parts.quad(
            v(0, y0, z0),
            v(0, y1, z1),
            v(4, y1, z1),
            v(4, y0, z0),
            tone,
          );
        strip(0.46, 0.09, 0.51, 0.168, "#5c656e");
        strip(0.51, 0.168, 0.563, 0.169, "#969fa6");
        strip(0.563, 0.169, 0.611, 0.096, "#c7cbd0");
        strip(0.611, 0.096, 0.676, 0.17, "#626b75");
        strip(0.676, 0.17, 0.727, 0.168, "#a2adb5");
        strip(0.727, 0.168, 0.773, 0.074, "#d9dedf");
      }
      if (s % 12 === 0)
        parts.box(p.x, p.y + 0.824, p.z, 0.144, 0.082, 0.13, "#ff9d24", p.yaw);
    }
    for (const x of [MEDIAN - 0.26, MEDIAN + 0.28]) {
      const color = s % 8 ? "#e0dfda" : "#2c3035";
      parts.quad(
        cross(s, x, 0),
        cross(s + 4, x, 0),
        cross(s + 4, x, 0.128),
        cross(s, x, 0.128),
        color,
      );
    }
    parts.quad(
      cross(s, MEDIAN - 0.26, 0.128),
      cross(s + 4, MEDIAN - 0.26, 0.128),
      cross(s + 4, MEDIAN + 0.28, 0.128),
      cross(s, MEDIAN + 0.28, 0.128),
      reservation(s) > 0.31 ? "#958767" : s % 8 ? "#edebe4" : "#37393b",
    );
    if (!mountain && s % 12 === 0) {
      const p = pointAt(s, NEAR_EDGE - 0.42);
      parts.box(p.x, p.y + 0.38, p.z, 0.14, 0.95, 0.14, "#f9eee0", p.yaw);
      parts.box(p.x, p.y + 0.66, p.z, 0.15, 0.21, 0.15, "#252835", p.yaw);
      parts.box(p.x, p.y + 0.68, p.z, 0.16, 0.1, 0.16, "#ed762b", p.yaw);
    }
  }
}

export function makeRoad(
  scene: Scene,
  matte: MeshLambertMaterial,
  maps: WorldMaterials,
  planting: Roadside,
) {
  const material = maps.asphalt(asphalt());
  const sections: { start: number; mesh: Group }[] = [];
  const span = 80;
  for (let start = -40; start < ROAD_END; start += span) {
    const mesh = new Group(),
      rails = new Parts();
    const end = start + span;
    mesh.add(ribbon(start, end, material));
    for (const side of [-1, 1]) {
      const bank = new Mesh(embankment(start, end, side, planting), maps.soil);
      bank.receiveShadow = true;
      mesh.add(bank);
    }
    guardRails(rails, start, end);
    rails.attach(mesh, matte);
    scene.add(mesh);
    sections.push({ start, mesh });
  }
  return (s: number) => {
    for (const block of sections)
      block.mesh.visible =
        block.start <= s + 225 && block.start + span >= s - 18;
  };
}
