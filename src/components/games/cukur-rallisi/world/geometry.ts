import {
  BufferGeometry,
  Float32BufferAttribute,
  Color,
  Vector3,
  Mesh,
  CanvasTexture,
  SRGBColorSpace,
  type Material,
  type Object3D,
  type Texture,
  type WebGLRenderer,
} from "three";
import { emptyPoint, pointAt } from "./track";

export type XYZ = [number, number, number];
type Paint = string | Color;
const palette = new Map<string, Color>();
function paint(value: Paint) {
  if (typeof value !== "string") return value;
  let color = palette.get(value);
  if (!color) {
    color = new Color(value);
    palette.set(value, color);
  }
  return color;
}

// Build one vertex-coloured mesh per surface finish, not one draw per part.
export class Parts {
  private coords: number[] = [];
  private colors: number[] = [];
  private indices: number[] = [];

  private vertex(v: XYZ, c: Color) {
    this.coords.push(v[0], v[1], v[2]);
    this.colors.push(c.r, c.g, c.b);
  }

  triangle(a: XYZ, b: XYZ, c: XYZ, color: Paint) {
    const i = this.coords.length / 3,
      tint = paint(color);
    this.vertex(a, tint);
    this.vertex(b, tint);
    this.vertex(c, tint);
    this.indices.push(i, i + 1, i + 2);
  }

  quad(a: XYZ, b: XYZ, c: XYZ, d: XYZ, color: Paint) {
    const i = this.coords.length / 3,
      tint = paint(color);
    this.vertex(a, tint);
    this.vertex(b, tint);
    this.vertex(c, tint);
    this.vertex(d, tint);
    this.indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  // Share only the vertices inside one panel. Normals blend across the
  // curvature of a fender or window and break at the actual panel seam.
  grid(rows: XYZ[][], color: Paint) {
    const start = this.coords.length / 3;
    const size = rows[0].length;
    const tint = paint(color);
    for (let i = 0; i < rows.length; i++)
      for (let j = 0; j < size; j++) {
        this.vertex(rows[i][j], tint);
        const k = start + i * size + j;
        if (i && j)
          this.indices.push(k - size - 1, k - size, k, k - size - 1, k, k - 1);
      }
  }

  // Bevelled housing for lamps, bumper trims, badges and vents.
  bezel(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r: number,
    color: Paint,
  ) {
    const radius = Math.min(r, w / 2, h / 2);
    const border = Math.min(0.012, d * 0.22, radius * 0.39);
    const ring = (v: number, shrink: number) => {
      const result: XYZ[] = [];
      for (let i = 0; i < 4; i++)
        for (let j = 0; j <= 4; j++) {
          const a = ((i + j / 4) * Math.PI) / 2;
          const dx = (i === 0 || i === 3 ? 1 : -1) * (w / 2 - radius);
          const dy = (i < 2 ? 1 : -1) * (h / 2 - radius);
          result.push([
            x + dx + (radius - shrink) * Math.cos(a),
            y + dy + (radius - shrink) * Math.sin(a),
            z + v,
          ]);
        }
      result.push(result[0]);
      return result;
    };
    const front = ring(d / 2, border),
      back = ring(-d / 2, border);
    this.grid(
      [back, ring(-d / 2 + border, 0), ring(d / 2 - border, 0), front],
      color,
    );
    for (let i = 1; i < front.length; i++) {
      this.triangle([x, y, z + d / 2], front[i - 1], front[i], color);
      this.triangle([x, y, z - d / 2], back[i], back[i - 1], color);
    }
  }

  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: Paint,
    angle = 0,
  ) {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const corner = (a: number, b: number, e: number): XYZ => [
      x + (a * w * c - e * d * s) / 2,
      y + (b * h) / 2,
      z + (a * w * s + e * d * c) / 2,
    ];
    const a = corner(-1, -1, -1),
      b = corner(1, -1, -1),
      f = corner(1, -1, 1),
      g = corner(-1, -1, 1);
    const i = corner(-1, 1, -1),
      j = corner(1, 1, -1),
      k = corner(1, 1, 1),
      l = corner(-1, 1, 1);
    this.quad(a, b, f, g, color);
    this.quad(i, l, k, j, color);
    this.quad(g, f, k, l, color);
    this.quad(b, a, i, j, color);
    this.quad(a, g, l, i, color);
    this.quad(f, b, j, k, color);
  }

  rod(
    a: XYZ,
    b: XYZ,
    radius: number,
    color: Paint,
    sides = 8,
    end = radius,
    cap = true,
  ) {
    const axis = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const u = (
      Math.abs(axis.y) > 0.9 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0)
    )
      .cross(axis)
      .normalize();
    const v = new Vector3().crossVectors(axis, u);
    const ring = (p: XYZ, r: number, i: number): XYZ => {
      const t = (i * Math.PI * 2) / sides;
      const x = Math.cos(t) * r,
        y = Math.sin(t) * r;
      return [
        p[0] + u.x * x + v.x * y,
        p[1] + u.y * x + v.y * y,
        p[2] + u.z * x + v.z * y,
      ];
    };
    let p = ring(a, radius, 0),
      q = ring(b, end, 0);
    for (let i = 1; i <= sides; i++) {
      const next = ring(a, radius, i),
        last = ring(b, end, i);
      if (end) this.quad(p, next, last, q, color);
      else this.triangle(p, next, b, color);
      if (cap) {
        this.triangle(a, next, p, color);
        if (end) this.triangle(b, q, last, color);
      }
      p = next;
      q = last;
    }
  }

  // Elliptic faceted crown or boulder.
  lump(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: Paint,
    facets = 7,
  ) {
    const node = (i: number, top: boolean): XYZ => {
      const a = ((i + (top ? 0.32 : 0)) * Math.PI * 2) / facets;
      const r = (top ? 0.73 : 0.98) + Math.sin(5 * a) * 0.09;
      return [
        x + Math.sin(a) * w * r,
        y + h * ((top ? 0.56 : -0.32) + Math.sin(3 * a) * 0.14),
        z + Math.cos(a) * d * r,
      ];
    };
    const top: XYZ = [x + w * 0.12, y + h, z],
      bottom: XYZ = [x, y - h, z];
    const shade = paint(color).clone().multiplyScalar(0.69);
    for (let i = 0; i < facets; i++) {
      const a = node(i, false),
        b = node(i + 1, false),
        c = node(i + 1, true),
        e = node(i, true);
      this.triangle(a, bottom, b, shade);
      this.quad(a, b, c, e, color);
      this.triangle(e, c, top, color);
    }
  }

  geometry() {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(this.coords, 3));
    g.setAttribute("color", new Float32BufferAttribute(this.colors, 3));
    g.setIndex(this.indices);
    g.computeVertexNormals();
    return g;
  }

  attach(parent: Object3D, material: Material, shadow = true) {
    const mesh = new Mesh(this.geometry(), material);
    mesh.receiveShadow = true;
    mesh.castShadow = shadow;
    parent.add(mesh);
    return mesh;
  }
}

const position = emptyPoint();
export function place(
  model: Object3D,
  distance: number,
  offset: number,
  lift = 0,
  reverse = false,
) {
  const p = pointAt(distance, offset, position);
  model.position.set(p.x, p.y + lift, p.z);
  model.rotation.set(
    reverse ? -p.pitch : p.pitch,
    -p.yaw + (reverse ? Math.PI : 0),
    0,
    "YXZ",
  );
}

export function surface(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Texture canvas unavailable");
  draw(ctx);
  return canvas;
}

export function painted(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const texture = new CanvasTexture(surface(w, h, draw));
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// All meshes share materials and instanced geometry. Dispose each unique GPU
// resource only once, including pooled objects that are currently invisible.
export function disposeWorld(
  scene: Object3D,
  renderer: WebGLRenderer,
  textures: Set<Texture>,
) {
  const materials = new Set<Material>(),
    geometries = new Set<BufferGeometry>();
  scene.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    if (
      "isInstancedMesh" in o &&
      "dispose" in o &&
      typeof o.dispose === "function"
    )
      o.dispose();
    geometries.add(o.geometry);
    for (const m of Array.isArray(o.material) ? o.material : [o.material])
      materials.add(m);
  });
  for (const m of materials) {
    if ("map" in m && m.map) textures.add(m.map as Texture);
    m.dispose();
  }
  for (const g of geometries) g.dispose();
  for (const texture of textures) texture.dispose();
  renderer.dispose();
}
