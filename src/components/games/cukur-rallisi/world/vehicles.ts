import {
  Group,
  Mesh,
  MeshPhongMaterial,
  MeshLambertMaterial,
  MeshBasicMaterial,
  DoubleSide,
  MixOperation,
  PlaneGeometry,
  type CubeTexture,
} from "three";
import { VEHICLES, type VehicleId } from "../vehicles";
import { painted, Parts, type XYZ } from "./geometry";

export const paints: Record<VehicleId, string> = {
  ada: "#ffb900",
  aile: "#23b8ad",
  gecit: "#ff5a25",
  mesarya: "#91a277",
  simsek: "#f41e35",
};

export function finishes(envMap: CubeTexture) {
  const illuminated = { vertexColors: true, side: DoubleSide };
  const finish = (
    reflectivity: number,
    shininess: number,
    specular: string,
  ) => {
    const surface = new MeshPhongMaterial({
      ...illuminated,
      envMap,
      combine: MixOperation,
      reflectivity,
      shininess,
      specular,
    });
    // A thin clear coat reads most strongly at grazing angles. Sample the
    // cubemap per fragment so curved glass does not look like flat paint.
    surface.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <envmap_fragment>",
        `
        vec3 eye = normalize(vViewPosition);
        float grazing = 1. - clamp(dot(eye,normal),0.,1.);
        vec3 ray = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
        vec3 bounced = textureCube(envMap, vec3(flipEnvMap*ray.x,ray.yz)).rgb;
        float shine = reflectivity + .55 * pow(grazing,3.);
        outgoingLight = mix(outgoingLight,bounced,shine);
      `,
      );
    };
    return surface;
  };
  const shadow = painted(128, 128, (c) => {
    const fade = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, "#05060afa");
    fade.addColorStop(0.5, "#060611d4");
    fade.addColorStop(0.76, "#0c080e72");
    fade.addColorStop(1, "#08071000");
    c.fillStyle = fade;
    c.fillRect(0, 0, 128, 128);
  });
  return {
    matte: new MeshLambertMaterial(illuminated),
    lacquer: finish(0.13, 65, "#b5aca0"),
    glass: finish(0.25, 110, "#526d85"),
    metal: finish(0.36, 75, "#fdf7ec"),
    lamps: new MeshBasicMaterial(illuminated),
    shade: new MeshBasicMaterial({
      map: shadow,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    }),
  };
}
export type Finishes = ReturnType<typeof finishes>;

export function shadowPatch(
  parent: Group,
  finish: Finishes,
  w: number,
  l: number,
  y = 0.02,
) {
  const plane = new Mesh(new PlaneGeometry(w, l), finish.shade);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = y;
  parent.add(plane);
  return plane;
}

const specs = {
  // Half width, half length, belt, roof, tyre, windshield foot, rear window foot, roof ends.
  ada: [0.865, 1.87, 1.015, 1.55, 0.344, -0.49, 0.91, -0.195, 0.69],
  aile: [0.924, 2.3, 1.04, 1.59, 0.355, -0.48, 0.944, -0.174, 0.77],
  gecit: [0.96, 2.16, 0.94, 1.38, 0.354, -0.45, 0.79, -0.11, 0.41],
  mesarya: [1.01, 2.25, 1.22, 1.93, 0.433, -0.505, 0.965, -0.29, 0.856],
  simsek: [1.04, 2.29, 0.848, 1.23, 0.358, -0.59, 0.716, -0.1, 0.29],
} as const;
const rubber = "#101219",
  dark = "#161923",
  satin = "#29303b",
  chrome = "#d4d9da",
  white = "#faf7ee";
const lens = "#061623";

function raceGraphic(id: VehicleId) {
  const num = ["07", "12", "39", "44", "01"][
    VEHICLES.findIndex((v) => v.id === id)
  ];
  return painted(256, 256, (c) => {
    c.fillStyle = white;
    c.beginPath();
    c.roundRect(6, 6, 244, 244, 17);
    c.fill();
    c.strokeStyle = dark;
    c.lineWidth = 11;
    c.stroke();
    c.fillStyle = dark;
    c.fillRect(6, 10, 244, 50);
    c.textAlign = "center";
    c.font = "bold 38px Arial";
    c.fillStyle = white;
    c.fillText("ugavole", 128, 46);
    c.font = "italic 900 169px Arial";
    c.fillStyle = dark;
    c.fillText(num, 120, 218);
  });
}

export function plateArt(label: string, yellow = false) {
  return painted(512, 112, (c) => {
    c.fillStyle = "#151822";
    c.fillRect(0, 0, 512, 112);
    c.fillStyle = yellow ? "#ffc834" : "#f9f4e6";
    c.beginPath();
    c.roundRect(6, 6, 500, 100, 10);
    c.fill();
    c.fillStyle = "#16499a";
    c.fillRect(9, 8, 49, 96);
    c.fillStyle = "white";
    c.textAlign = "center";
    c.font = "bold 23px Arial";
    c.fillText(label.includes("TR") ? "TR" : "UG", 33, 86);
    c.fillStyle = "#212129";
    c.font = "bold 84px Arial";
    c.fillText(label, 284, 86, 420);
  });
}

function wheel(radius: number, suv: boolean, finish: Finishes) {
  const rim = new Parts(),
    tire = new Parts();
  const n = 32,
    inner = radius * (suv ? 0.556 : 0.69);
  tire.rod([-0.146, 0, 0], [0.146, 0, 0], radius, rubber, n);
  for (const x of [-0.12, -0.06, 0.06, 0.12]) {
    tire.rod(
      [x - 0.013, 0, 0],
      [x + 0.013, 0, 0],
      radius + 0.002,
      "#262932",
      n,
      radius + 0.002,
      false,
    );
  }
  // Wheel model points outwards along +X. Mirror the pair on the left.
  const ring = (x: number, z: number, r: number, color: string, r2 = r) =>
    rim.rod([x, 0, 0], [z, 0, 0], r, color, n, r2);
  tire.rod([0.143, 0, 0], [0.154, 0, 0], radius, "#20212a", n, radius * 0.93);
  tire.rod([0.153, 0, 0], [0.16, 0, 0], radius * 0.9, rubber, n, radius * 0.89);
  ring(0.16, 0.164, inner + 0.014, "#49515a");
  ring(0.165, 0.169, inner, chrome);
  ring(0.17, 0.174, inner * 0.936, dark);
  ring(0.175, 0.178, inner * 0.78, "#515457");
  ring(0.179, 0.18, inner * 0.65, "#202129");
  ring(0.184, 0.206, inner * 0.26, chrome);
  ring(0.206, 0.21, inner * 0.19, satin);
  for (let i = 0; i < (suv ? 6 : 9); i++) {
    const a = (Math.PI * 2 * i) / (suv ? 6 : 9);
    const pt = (t: number, d: number, x: number): XYZ => [
      x,
      Math.cos(a + d) * inner * t,
      Math.sin(a + d) * inner * t,
    ];
    rim.quad(
      pt(0.22, -0.2, 0.206),
      pt(0.22, 0.2, 0.206),
      pt(0.97, 0.14, 0.184),
      pt(0.97, -0.095, 0.184),
      suv ? satin : "#979eab",
    );
    rim.quad(
      pt(0.31, -0.22, 0.207),
      pt(0.31, -0.05, 0.207),
      pt(0.96, -0.035, 0.185),
      pt(0.96, -0.098, 0.185),
      white,
    );
  }
  const group = new Group();
  tire.attach(group, finish.matte);
  rim.attach(group, finish.metal, false);
  return group;
}

function roundLamp(
  x: number,
  y: number,
  z: number,
  r: number,
  body: Parts,
  metal: Parts,
  lights: Parts,
) {
  const face = (at: number, d: number): XYZ => [
    x + Math.cos(at) * d,
    y + Math.sin(at) * d,
    z - 0.077,
  ];
  body.rod([x, y, z + 0.081], [x, y, z - 0.031], r * 1.18, dark, 24);
  metal.rod([x, y, z - 0.031], [x, y, z - 0.049], r * 1.07, chrome, 24, r);
  body.rod([x, y, z - 0.05], [x, y, z - 0.06], r * 0.96, satin, 22);
  for (let j = 0; j < 20; j++) {
    const a = (j * Math.PI) / 10,
      b = ((j + 1) * Math.PI) / 10;
    lights.quad(
      face(a, r * 0.86),
      face(a, r * 0.71),
      face(b, r * 0.71),
      face(b, r * 0.86),
      "#fff6df",
    );
  }
  metal.rod([x, y, z - 0.061], [x, y, z - 0.074], r * 0.58, "#bccad2", 18);
  lights.rod([x, y, z - 0.075], [x, y, z - 0.084], r * 0.36, white, 16);
}

export function buildCar(id: VehicleId, finish: Finishes) {
  const group = new Group(),
    spring = new Group();
  const shell = new Parts(),
    trim = new Parts(),
    windows = new Parts(),
    metal = new Parts(),
    lights = new Parts(),
    tail = new Parts();
  const [w, l, belt, roof, r, foot, back, roofStart, roofEnd] = specs[id];
  const paint = paints[id],
    mini = id === "ada",
    suv = id === "mesarya",
    exotic = id === "simsek";
  const sport = exotic || id === "gecit",
    estate = id === "aile";
  const skirt = suv ? 0.329 : sport ? 0.15 : 0.209;
  const wheelZ = [-l * 0.625, l * 0.626],
    archRadius = r + 0.056;
  const wheelModel = wheel(r, suv, finish);
  const wheels: Group[] = [];
  group.add(spring);
  shadowPatch(group, finish, w * 3.46, l * 3.04);
  const stripe = suv || estate ? "#f8efdb" : "#161a25";
  for (const z of wheelZ) {
    for (const d of [-1, 1]) {
      const tyre = wheelModel.clone();
      tyre.position.set(d * (w - 0.117), r, z);
      tyre.scale.x = d;
      wheels.push(tyre);
      group.add(tyre);
      shadowPatch(group, finish, 0.74, 1.16, 0.024).position.set(
        d * (w - 0.126),
        0.024,
        z,
      );
    }
  }

  // Continuous sill profile with cut-outs for the wheel wells.
  const stations: number[] = [
    -l,
    -l * 0.985,
    -l * 0.935,
    -l * 0.88,
    0,
    l * 0.88,
    l * 0.946,
    l * 0.988,
    l,
  ];
  for (const center of wheelZ) {
    for (let i = 0; i <= 16; i++)
      stations.push(center - Math.cos((i * Math.PI) / 16) * archRadius);
    stations.push(center + archRadius + 0.007, center - archRadius - 0.007);
  }
  for (let i = -11; i <= 11; i++) if (i !== 0) stations.push((i * l) / 12);
  stations.sort((a, b) => a - b);
  const top = (z: number) =>
    belt -
    (z < 0
      ? (exotic ? 0.32 : suv ? 0.105 : 0.164) * Math.pow(-z / l, 3.55)
      : 0.05 * Math.pow(z / l, 5));
  const width = (z: number) => w * (1 - 0.203 * Math.pow(Math.abs(z / l), 13));
  const section = (d: number, z: number): XYZ[] => {
    const x = width(z),
      h = top(z);
    const gap = Math.min(...wheelZ.map((pos) => Math.abs(pos - z)));
    const bottom =
      gap < archRadius + 0.00001
        ? r + Math.sqrt(Math.max(0, archRadius ** 2 - gap ** 2))
        : skirt;
    return [
      [d * (x - 0.058), bottom, z],
      [d * (x - 0.024), bottom + 0.018, z],
      [d * x, Math.max(h - 0.209, bottom + 0.032), z],
      [d * (x + 0.003), Math.max(h - 0.129, bottom + 0.044), z],
      [d * (x - 0.004), Math.max(h - 0.081, bottom + 0.052), z],
      [d * x * 0.971, h - 0.037, z],
      [d * x * 0.906, h, z],
      [d * x * 0.815, h + 0.031, z],
      [d * x * 0.701, h + 0.033, z],
      [d * x * 0.628, h + 0.016, z],
      [0, h + 0.028, z],
    ];
  };
  for (const d of [-1, 1]) {
    const body = stations.map((z) => section(d, z));
    trim.grid(
      body.map((row) => row.slice(0, 2)),
      dark,
    );
    shell.grid(
      body.map((row) => row.slice(1)),
      paint,
    );
    for (let i = 1; i < stations.length; i++) {
      const a = stations[i - 1],
        b = stations[i];
      if (!suv) {
        shell.quad(
          [d * 0.038, top(a) + 0.03, a],
          [d * 0.174, top(a) + 0.03, a],
          [d * 0.174, top(b) + 0.03, b],
          [d * 0.038, top(b) + 0.03, b],
          stripe,
        );
        shell.quad(
          [d * 0.195, top(a) + 0.031, a],
          [d * 0.212, top(a) + 0.031, a],
          [d * 0.212, top(b) + 0.031, b],
          [d * 0.195, top(b) + 0.031, b],
          stripe,
        );
      }
    }
    for (const pos of wheelZ) {
      const archPoint = (i: number, dist: number, out: number): XYZ => {
        const a = (i * Math.PI) / 16,
          z = pos - archRadius * Math.cos(a);
        return [
          d * (width(z) + out),
          r + Math.sin(a) * (archRadius + dist),
          z - dist * Math.cos(a),
        ];
      };
      for (let i = 0; i < 16; i++) {
        trim.quad(
          archPoint(i, 0, 0.015),
          archPoint(i, 0.055, 0.023),
          archPoint(i + 1, 0.055, 0.023),
          archPoint(i + 1, 0, 0.015),
          dark,
        );
        trim.quad(
          archPoint(i, 0, 0.018),
          archPoint(i + 1, 0, 0.018),
          archPoint(i + 1, 0, -0.295),
          archPoint(i, 0, -0.295),
          rubber,
        );
        trim.triangle(
          [d * (w - 0.295), r, pos],
          archPoint(i, 0, -0.295),
          archPoint(i + 1, 0, -0.295),
          rubber,
        );
      }
    }
    const sill = wheelZ[1] - archRadius - 0.045;
    trim.box(d * w, skirt + 0.045, 0, 0.083, 0.093, 2 * sill, rubber);
    shell.box(
      d * (w + 0.019),
      skirt + 0.103,
      0,
      0.026,
      0.024,
      2 * sill,
      stripe,
    );
    trim.box(d * (w + 0.008), belt - 0.143, 0.305, 0.038, 0.04, 0.173, dark);
    metal.box(
      d * (w + 0.005),
      belt - 0.129,
      0.317,
      0.041,
      0.016,
      0.171,
      chrome,
    );
    for (const z of [Math.max(-sill + 0.03, foot * l * 0.72), 0.44]) {
      const start: XYZ = [d * (w - 0.014), skirt + 0.132, z];
      const end: XYZ = [d * width(z), belt - 0.181, z];
      trim.rod(start, end, 0.005, satin, 4);
      trim.rod(end, [d * (width(z) - 0.034), belt - 0.044, z], 0.005, satin, 4);
    }
    // Door crease and a checkered rally strip at the rocker.
    for (const side of [-1, 1]) {
      const end = sill * side;
      trim.rod(
        [d * (w + 0.003), belt - 0.209, 0],
        [d * (width(end) + 0.002), belt - 0.209, end],
        0.005,
        satin,
        4,
      );
    }
    for (let i = 0; i < 10; i++) {
      trim.box(
        d * (w + 0.034),
        skirt + 0.044 + (i % 2) * 0.036,
        sill - 0.091 - i * 0.041,
        0.016,
        0.04,
        0.04,
        white,
      );
    }
    if (sport) {
      trim.quad(
        [d * (w + 0.008), skirt + 0.23, 0.53],
        [d * (w + 0.008), skirt + 0.18, 0.76],
        [d * (w + 0.008), belt - 0.21, 0.78],
        [d * (w + 0.008), belt - 0.3, 0.63],
        rubber,
      );
    }
  }
  trim.box(0, skirt + 0.09, 0, 1.54 * w, 0.18, l * 1.84, rubber);
  for (const d of [-1, 1]) {
    const z = d * l;
    shell.bezel(
      0,
      (top(z) + skirt) / 2,
      z - d * 0.061,
      2 * width(z),
      top(z) - skirt + 0.019,
      0.134,
      0.086,
      paint,
    );
    trim.bezel(
      0,
      skirt + 0.04,
      z - d * 0.019,
      w * 1.722,
      0.102,
      0.187,
      0.046,
      dark,
    );
    shell.bezel(
      0,
      skirt + 0.133,
      z - d * 0.039,
      w * 1.766,
      0.145,
      0.167,
      0.065,
      paint,
    );
    for (const side of [-1, 1]) {
      shell.box(
        side * w * 0.91,
        skirt + 0.133,
        d * (l - 0.116),
        0.092,
        0.126,
        0.326,
        paint,
        side * d * 0.576,
      );
      trim.box(
        side * w * 0.917,
        skirt + 0.041,
        d * (l - 0.116),
        0.09,
        0.097,
        0.346,
        dark,
        side * d * 0.626,
      );
    }
    for (const side of [-1, 1]) {
      const edge = (x: number, z: number): XYZ => [
        side * x,
        skirt + 0.08,
        z * d,
      ];
      trim.quad(
        edge(0.83 * w, l + 0.07),
        edge(0.89 * w, l + 0.049),
        edge(w, l * 0.898),
        edge(0.82 * w, l * 0.896),
        satin,
      );
    }
  }
  // Glazed cabin. Raked windscreens, roof rails, pillars and two-piece side windows.
  const roofW = w * (exotic ? 0.685 : suv ? 0.89 : 0.797),
    baseW = w * 0.929;
  const A = foot * l,
    B = roofStart * l,
    C = roofEnd * l,
    D = back * l;
  const glassLow = belt - 0.013,
    glassHigh = roof - 0.068;
  for (const side of [-1, 1]) {
    const a: XYZ = [side * baseW, glassLow, A],
      b: XYZ = [side * roofW, glassHigh, B],
      c: XYZ = [side * roofW, glassHigh, C],
      d: XYZ = [side * baseW, glassLow, D];
    const sidePoint = (u: number, v: number): XYZ => [
      side *
        (baseW +
          (roofW - baseW) * v +
          0.032 * Math.sin(v * Math.PI) * Math.sin(u * Math.PI)),
      glassLow + (glassHigh - glassLow) * v,
      (A + (B - A) * v) * (1 - u) + (D + (C - D) * v) * u,
    ];
    windows.grid(
      Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 9 }, (_, j) => sidePoint(j / 8, i / 4)),
      ),
      lens,
    );
    metal.rod(
      [side * (baseW + 0.014), glassLow - 0.019, A],
      [side * (baseW + 0.014), glassLow - 0.019, D],
      0.017,
      "#8996a0",
      6,
    );
    const mid = sport ? 0.255 : 0.325;
    const pillar = (z: number, t: number, slant: number): XYZ => [
      side *
        ((1 - t) * baseW + t * roofW + 0.018 + 0.032 * Math.sin(t * Math.PI)),
      glassLow + t * (glassHigh - glassLow),
      z + t * slant,
    ];
    trim.grid(
      [0, 0.25, 0.5, 0.75, 1].map((v) => [
        pillar(mid, v, 0.075),
        pillar(mid + 0.082, v, 0.075),
      ]),
      dark,
    );
    trim.rod(a, d, 0.032, dark, 7);
    trim.rod(b, c, 0.037, dark, 7);
    trim.rod(a, b, 0.05, dark, 7);
    shell.rod(c, d, sport ? 0.062 : 0.079, suv || estate ? paint : dark, 12);
    if (estate || suv)
      trim.rod(
        pillar(l * 0.615, 0, 0),
        pillar(l * 0.615, 1, 0),
        0.031,
        dark,
        7,
      );
    if (estate || suv) {
      trim.box(
        side * (roofW - 0.086),
        roof + 0.091,
        (B + C) / 2,
        0.062,
        0.068,
        (C - B) * 0.94,
        satin,
      );
      for (const f of [0.1, 0.9])
        trim.box(
          side * (roofW - 0.086),
          roof + 0.035,
          B + (C - B) * f,
          0.075,
          0.12,
          0.129,
          dark,
        );
    }
    const at = A + 0.169;
    trim.rod(
      [side * (baseW - 0.03), belt + 0.032, at],
      [side * (w + 0.081), belt + 0.072, at],
      0.038,
      dark,
      7,
    );
    trim.lump(
      side * (w + 0.112),
      belt + 0.101,
      at,
      0.153,
      0.098,
      0.109,
      dark,
      10,
    );
    metal.box(
      side * (w + 0.103),
      belt + 0.099,
      at + 0.076,
      0.204,
      0.087,
      0.03,
      chrome,
    );
    lights.box(
      side * (w + 0.125),
      belt + 0.1,
      at - 0.086,
      0.15,
      0.017,
      0.017,
      "#ffb53b",
    );
  }
  for (const [a, b] of [
    [A, B],
    [D, C],
  ]) {
    const direction = a === A ? -1 : 1;
    const glass = (u: number, v: number, offset = 0): XYZ => [
      u * (baseW + (roofW - baseW) * v),
      glassLow + (glassHigh - glassLow) * v + 0.017 * (1 - u * u) * v,
      a +
        (b - a) * v +
        direction *
          ((0.044 + 0.041 * Math.sin(v * Math.PI)) * (1 - u * u) + offset),
    ];
    const across = (v: number, off = 0) =>
      Array.from({ length: 13 }, (_, j) => glass(j / 6 - 1, v, off));
    windows.grid(
      Array.from({ length: 6 }, (_, i) => across(i / 5)),
      lens,
    );
    trim.grid([across(0.905, 0.004), across(1, 0.004)], dark);
    trim.grid([across(0, 0.004), across(0.083, 0.004)], dark);
    trim.grid([across(0), across(0, -0.122)], dark);
    for (let i = 0; i < 12; i++) {
      const u = i / 6 - 1;
      trim.rod(glass(u, 1), glass(u + 1 / 6, 1), 0.032, dark, 6);
      if (direction > 0 && i > 0 && i < 11)
        for (let j = 0; j < 6; j++) {
          const v = 0.227 + j * 0.114;
          trim.rod(
            glass(u, v, 0.004),
            glass(u + 1 / 6, v, 0.004),
            0.0021,
            "#25303a",
            4,
          );
        }
    }
    for (const pivot of direction > 0 ? [0.12] : [0.68, -0.14]) {
      trim.rod(
        glass(pivot, 0.062, 0.017),
        glass(pivot - 0.253, 0.132, 0.018),
        0.014,
        rubber,
        6,
      );
      for (let i = 0; i < 6; i++) {
        const u = pivot - 0.702 + i * 0.12;
        trim.rod(
          glass(u, 0.132, 0.019),
          glass(u + 0.124, 0.132, 0.019),
          0.012,
          rubber,
          5,
        );
      }
    }
  }
  const roofTint = mini || suv || exotic ? dark : paint;
  const roofTop = (u: number, v: number, t = 0): XYZ => [
    u * (roofW + 0.016),
    roof + 0.028 - 0.039 * Math.pow(u, 4) - 0.052 * Math.pow(v, 6) + t,
    B + (C - B) * (0.5 + v * 0.5) + v * 0.063 * (1 - u * u),
  ];
  const arc = (v: number, t = 0) =>
    Array.from({ length: 17 }, (_, i) => roofTop(i / 8 - 1, v, t));
  const roofSections = Array.from({ length: 17 }, (_, i) => i / 8 - 1);
  shell.grid(
    roofSections.map((v) => arc(v)),
    roofTint,
  );
  for (const d of [-1, 1]) {
    trim.grid([arc(d), arc(d, -0.048)], dark);
    trim.grid(
      roofSections.map((v) => [roofTop(d, v), roofTop(d, v, -0.066)]),
      dark,
    );
    if (!suv && !mini)
      shell.grid(
        roofSections.map((v) => [
          roofTop((d * 0.04) / roofW, v, 0.007),
          roofTop((d * 0.175) / roofW, v, 0.007),
        ]),
        stripe,
      );
  }
  if (mini) {
    shell.grid(
      roofSections.map((v) => [
        roofTop(-0.056, v, 0.006),
        roofTop(0.056, v, 0.006),
      ]),
      paint,
    );
    trim.rod(
      [0, roof, C - 0.12],
      [0, roof + 0.184, C + 0.074],
      0.012,
      rubber,
      5,
      0.007,
    );
    trim.box(0, roof - 0.055, C + 0.078, roofW * 2.12, 0.085, 0.239, satin);
  }
  if (sport) {
    const wingHeight = exotic ? 1.238 : 1.185;
    for (const side of [-1, 1]) {
      trim.box(
        side * w * 0.57,
        (belt + wingHeight) / 2,
        l - 0.157,
        0.052,
        wingHeight - belt,
        0.095,
        satin,
      );
      trim.box(
        side * w * 0.976,
        wingHeight + 0.038,
        l - 0.15,
        0.042,
        0.151,
        0.36,
        rubber,
      );
    }
    trim.box(0, wingHeight, l - 0.15, w * 1.95, 0.065, 0.251, dark);
    shell.box(0, wingHeight + 0.032, l - 0.059, w * 1.92, 0.024, 0.054, paint);
  }

  // Front fascia, grille and auxiliary rally lights.
  const frontY = top(-l),
    rearY = top(l);
  const grillWidth = sport ? 1.56 : 0.89;
  const grillY = skirt + 0.155;
  trim.bezel(0, grillY, -l - 0.032, grillWidth, 0.247, 0.07, 0.062, rubber);
  for (let i = 0; i < 4; i++)
    trim.box(
      0,
      grillY - 0.084 + 0.055 * i,
      -l - 0.071,
      grillWidth - 0.06,
      0.013,
      0.014,
      satin,
    );
  if (!sport) {
    metal.bezel(
      0,
      frontY - 0.139,
      -l - 0.024,
      0.86,
      0.228,
      0.069,
      0.081,
      "#99a0a5",
    );
    trim.bezel(0, frontY - 0.139, -l - 0.049, 0.829, 0.202, 0.056, 0.066, dark);
    for (let i = 0; i < (suv ? 7 : 4); i++) {
      if (suv)
        metal.box(
          (i - 3) * 0.11,
          frontY - 0.135,
          -l - 0.081,
          0.037,
          0.17,
          0.017,
          chrome,
        );
      else
        metal.box(
          0,
          frontY - 0.206 + i * 0.047,
          -l - 0.079,
          0.762,
          0.016,
          0.014,
          "#8c98a5",
        );
    }
  }
  for (const side of [-1, 1]) {
    const dx = w * 0.671 * side;
    if (mini || suv) {
      roundLamp(dx, frontY - 0.125, -l + 0.016, 0.131, trim, metal, lights);
      trim.bezel(dx, grillY, -l + 0.004, 0.257, 0.189, 0.108, 0.078, satin);
      roundLamp(dx, grillY, -l - 0.012, 0.071, trim, metal, lights);
    } else {
      trim.bezel(
        dx,
        frontY - 0.091,
        -l - 0.021,
        w * 0.455,
        0.162,
        0.106,
        0.045,
        dark,
      );
      for (let i = 0; i < 3; i++) {
        lights.box(
          dx + (i - 1) * 0.112,
          frontY - 0.076,
          -l - 0.074,
          0.09,
          0.066,
          0.022,
          white,
        );
      }
      lights.box(dx, frontY - 0.144, -l - 0.07, 0.381, 0.019, 0.043, "#ffe6ba");
    }
    if (!suv)
      trim.box(
        side * 0.105,
        frontY - 0.011,
        -l - 0.005,
        0.136,
        0.055,
        0.021,
        stripe,
      );
    const tailY = rearY - 0.122;
    const width = sport ? 0.484 : 0.251,
      height = sport ? 0.147 : 0.228;
    trim.bezel(
      dx,
      tailY,
      l + 0.004,
      width + 0.063,
      height + 0.045,
      0.121,
      0.061,
      dark,
    );
    trim.bezel(dx, tailY, l + 0.065, width, height, 0.031, 0.044, "#871020");
    if (sport) {
      for (let j = 0; j < 3; j++) {
        const x = dx + side * (j - 1) * 0.137;
        tail.bezel(
          x,
          tailY + 0.019,
          l + 0.087,
          0.11,
          0.049,
          0.023,
          0.019,
          "#ff173b",
        );
      }
      tail.bezel(
        dx,
        tailY - 0.039,
        l + 0.088,
        0.405,
        0.018,
        0.021,
        0.009,
        "#ff2939",
      );
    } else {
      tail.bezel(
        dx,
        tailY + 0.021,
        l + 0.082,
        width - 0.028,
        0.126,
        0.022,
        0.047,
        "#ff1934",
      );
      trim.bezel(
        dx,
        tailY + 0.021,
        l + 0.091,
        width - 0.081,
        0.073,
        0.018,
        0.026,
        "#8b1121",
      );
      tail.bezel(
        dx,
        tailY + 0.021,
        l + 0.103,
        width - 0.118,
        0.029,
        0.013,
        0.012,
        "#ff4559",
      );
      lights.bezel(
        dx,
        tailY - 0.078,
        l + 0.086,
        width - 0.052,
        0.026,
        0.022,
        0.01,
        "#ffe6c0",
      );
    }
    if (!suv)
      trim.box(
        side * 0.105,
        rearY - 0.06,
        l + 0.01,
        0.136,
        0.157,
        0.018,
        stripe,
      );
    trim.box(
      side * w * 0.462,
      rearY - 0.26,
      l + 0.012,
      0.013,
      0.143,
      0.013,
      satin,
    );
    trim.bezel(
      side * w * 0.602,
      skirt + 0.15,
      l + 0.053,
      0.262,
      0.066,
      0.035,
      0.028,
      dark,
    );
    tail.bezel(
      side * w * 0.602,
      skirt + 0.15,
      l + 0.076,
      0.178,
      0.025,
      0.018,
      0.012,
      "#f52d26",
    );
    if (sport || side === -1) {
      const pipeX = side * w * 0.705;
      metal.rod(
        [pipeX, skirt + 0.054, l + 0.011],
        [pipeX, skirt + 0.054, l + 0.115],
        0.073,
        chrome,
        12,
      );
      trim.rod(
        [pipeX, skirt + 0.054, l + 0.112],
        [pipeX, skirt + 0.054, l + 0.12],
        0.056,
        rubber,
        12,
      );
    }
  }
  trim.bezel(0, glassHigh - 0.023, C + 0.09, 0.56, 0.07, 0.048, 0.02, rubber);
  tail.bezel(
    0,
    glassHigh - 0.024,
    C + 0.112,
    0.47,
    0.03,
    0.023,
    0.013,
    "#ef1b33",
  );
  trim.bezel(
    0,
    skirt + 0.046,
    l + 0.063,
    w * 0.994,
    0.126,
    0.056,
    0.038,
    rubber,
  );
  for (let i = -2; i <= 2; i++)
    trim.box(w * i * 0.18, skirt + 0.024, l + 0.072, 0.024, 0.09, 0.096, satin);
  if (sport)
    tail.box(0, rearY - 0.083, l + 0.043, w * 0.97, 0.027, 0.059, "#ff2342");
  trim.bezel(0, rearY - 0.241, l + 0.023, 0.793, 0.216, 0.083, 0.055, dark);
  metal.bezel(0, rearY - 0.134, l + 0.056, 0.721, 0.028, 0.044, 0.013, satin);
  metal.bezel(0, rearY - 0.083, l + 0.043, 0.093, 0.068, 0.031, 0.033, chrome);
  trim.bezel(0, rearY - 0.083, l + 0.061, 0.061, 0.041, 0.016, 0.02, dark);
  metal.bezel(
    0,
    frontY - 0.072,
    -l - 0.083,
    0.078,
    0.053,
    0.027,
    0.024,
    chrome,
  );
  trim.bezel(0, frontY - 0.072, -l - 0.099, 0.052, 0.031, 0.02, 0.014, dark);
  trim.bezel(
    0,
    rearY - 0.344,
    l + 0.026,
    w * 0.923,
    0.012,
    0.056,
    0.006,
    satin,
  );
  const plaque = new MeshBasicMaterial({
    map: plateArt(
      "UG " +
        ["007", "012", "039", "044", "001"][
          VEHICLES.findIndex((v) => v.id === id)
        ],
    ),
  });
  for (const sign of [-1, 1]) {
    const plate = new Mesh(new PlaneGeometry(0.616, 0.134), plaque);
    plate.position.set(
      0,
      sign > 0 ? rearY - 0.241 : grillY,
      sign * (l + 0.087),
    );
    if (sign < 0) plate.rotation.y = Math.PI;
    spring.add(plate);
  }
  const decal = new MeshLambertMaterial({
    map: raceGraphic(id),
    alphaTest: 0.5,
  });
  for (const sign of [-1, 1]) {
    const size = sport ? 0.415 : suv ? 0.564 : 0.48;
    const door = new Mesh(new PlaneGeometry(size, size), decal);
    door.rotation.y = (Math.PI * sign) / 2;
    door.position.set(sign * (w + 0.009), (belt + skirt) / 2 - 0.02, -0.071);
    spring.add(door);
  }
  shell.attach(spring, finish.lacquer);
  trim.attach(spring, finish.matte);
  windows.attach(spring, finish.glass);
  metal.attach(spring, finish.metal);
  lights.attach(spring, finish.lamps, false);
  const rearLamps = new MeshBasicMaterial({
    color: 0xffffff,
    vertexColors: true,
    side: DoubleSide,
  });
  tail.attach(spring, rearLamps, false);
  return {
    group,
    spring,
    hood: belt,
    length: l,
    width: w,
    update(metres: number, braking: boolean, steer: number, night: boolean) {
      rearLamps.color.setScalar(braking ? 2.55 : night ? 1.2 : 0.54);
      for (let i = 0; i < wheels.length; i++) {
        wheels[i].rotation.set(-metres / r, i < 2 ? steer : 0, 0, "YXZ");
      }
    },
  };
}
