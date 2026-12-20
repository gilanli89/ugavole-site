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
  METRES,
  ROAD_END,
  pointAt,
  roadX,
} from "./track";
import { surfaceUV, type WorldMaterials } from "./maps";
import { seededRandom } from "../replay";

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
    for (const u of [NEAR_EDGE, FAR_EDGE - 0.35]) {
      for (let y = 0; y < 24; y += 1.5) {
        c.fillStyle = y % 3 ? "#d35239" : "#f8edcf";
        c.fillRect(u, y, 0.35, 1.5);
      }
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
  const p = pointAt(s, x);
  return [p.x, p.y + h, p.z];
}

function ribbon(start: number, end: number, material: MeshPhongMaterial) {
  const coords: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  for (let s = start; s <= end; s++) {
    const i = coords.length / 3;
    coords.push(...cross(s, NEAR_EDGE, 0), ...cross(s, FAR_EDGE, 0));
    uv.push(0, s / 24, 1, s / 24);
    if (s !== end) indices.push(i, i + 1, i + 2, i + 2, i + 1, i + 3);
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

export function terrainHeight(s: number, side: number, distance: number) {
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

function embankment(batch: Parts, start: number, end: number, side: number) {
  const edge = side < 0 ? NEAR_EDGE : FAR_EDGE;
  const offsets = [-0.1, 0.6, 1.5, 3, 5, 8, 12, 18, 27, 39, 55, 80];
  const random = seededRandom(885 + start * 4 + side);
  const row = (s: number) =>
    offsets.map((d) => cross(s, edge + side * d, terrainHeight(s, side, d)));
  let prev = row(start);
  const ochre = new Color("#e3b87b"),
    hay = new Color("#edd099"),
    olive = new Color("#b0b870"),
    rock = new Color("#ebceb6"),
    gravel = new Color("#dbc6aa");
  const tone = new Color();
  for (let s = start + 2; s <= end; s += 2) {
    const next = row(s);
    const pass = s > 370 && s < 1380;
    for (let i = 1; i < offsets.length; i++) {
      const bank =
        (next[i][1] - next[i - 1][1]) / (offsets[i] - offsets[i - 1]);
      tone.copy(i < 3 ? gravel : bank > 0.42 ? rock : pass ? olive : hay);
      tone
        .lerp(ochre, random() * 0.26)
        .multiplyScalar(0.963 + random() * 0.095);
      batch.triangle(prev[i - 1], prev[i], next[i], tone);
      batch.triangle(
        prev[i - 1],
        next[i],
        next[i - 1],
        tone.multiplyScalar(0.957 + random() * 0.071),
      );
    }
    prev = next;
  }
}

function guardRails(parts: Parts, start: number, end: number) {
  for (let s = start; s < end; s += 4) {
    const mountain = s > METRES * 4 && s < METRES * 18;
    const rails = mountain
      ? [MEDIAN, NEAR_EDGE - 0.36, FAR_EDGE + 0.36]
      : [MEDIAN];
    for (const x of rails) {
      const p = pointAt(s, x);
      parts.box(p.x, p.y + 0.39, p.z, 0.135, 0.84, 0.145, "#858993", p.yaw);
      for (const dir of x === MEDIAN ? [-1, 1] : [x < 0 ? 1 : -1]) {
        const v = (d: number, h: number, w: number) =>
          cross(s + d, x + w * dir, h);
        parts.quad(
          v(0, 0.47, 0.15),
          v(0, 0.69, 0.15),
          v(4, 0.69, 0.15),
          v(4, 0.47, 0.15),
          "#939ca5",
        );
        parts.quad(
          v(0, 0.69, 0.15),
          v(0, 0.76, 0.1),
          v(4, 0.76, 0.1),
          v(4, 0.69, 0.15),
          "#e0e1df",
        );
        parts.quad(
          v(0, 0.76, 0.1),
          v(0, 0.76, 0.02),
          v(4, 0.76, 0.02),
          v(4, 0.76, 0.1),
          "#e0ddcc",
        );
      }
      if (s % 12 === 0)
        parts.box(p.x, p.y + 0.83, p.z, 0.18, 0.1, 0.16, "#ff9d24", p.yaw);
    }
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
) {
  const material = maps.asphalt(asphalt());
  const sections: { start: number; mesh: Group }[] = [];
  const span = 80;
  for (let start = -40; start < ROAD_END; start += span) {
    const mesh = new Group(),
      terrain = new Parts(),
      rails = new Parts();
    const end = start + span;
    mesh.add(ribbon(start, end, material));
    embankment(terrain, start, end, -1);
    embankment(terrain, start, end, 1);
    const earth = terrain.attach(mesh, maps.soil, false).geometry;
    earth.setAttribute(
      "uv",
      new Float32BufferAttribute(surfaceUV(earth, false), 2),
    );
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
