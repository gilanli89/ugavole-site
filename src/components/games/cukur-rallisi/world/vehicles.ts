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
import { rightWindow } from "./cabin";
import { fitBody } from "./coachwork";
import { painted, Parts, type XYZ } from "./geometry";

export const paints: Record<VehicleId, string> = {
  ada: "#ffd619",
  aile: "#f5f3e7",
  gecit: "#1873cc",
  mesarya: "#191e2a",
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
  ada: [0.878, 1.945, 1.037, 1.487, 0.321, -0.488, 0.933, -0.111, 0.746],
  aile: [0.843, 2.155, 0.946, 1.396, 0.302, -0.423, 0.66, -0.178, 0.414],
  gecit: [0.922, 2.238, 0.956, 1.357, 0.34, -0.401, 0.68, -0.084, 0.34],
  mesarya: [0.964, 2.294, 1.275, 1.945, 0.411, -0.429, 0.982, -0.301, 0.921],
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

function wheel(radius: number, id: VehicleId, finish: Finishes) {
  const suv = id === "mesarya",
    classic = id === "aile";
  const spokes = id === "gecit" ? 10 : id === "simsek" ? 9 : 5;
  const rim = new Parts(),
    tire = new Parts();
  const n = 32,
    inner = radius * (suv ? 0.702 : classic ? 0.625 : 0.723);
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
  tire.rod([0.168, 0, 0], [0.174, 0, 0], inner * 0.926, rubber, n);
  tire.rod([0.175, 0, 0], [0.179, 0, 0], inner * 0.745, "#363944", n);
  tire.rod([0.179, 0, 0], [0.18, 0, 0], inner * 0.44, "#171b23", n);
  ring(0.184, 0.206, inner * 0.26, chrome);
  ring(0.206, 0.21, inner * 0.19, satin);
  for (let i = 0; i < spokes; i++) {
    const a = (Math.PI * 2 * i) / spokes;
    const pt = (t: number, d: number, x: number): XYZ => [
      x,
      Math.cos(a + d) * inner * t,
      Math.sin(a + d) * inner * t,
    ];
    if (!classic && id !== "simsek") {
      rim.quad(
        pt(0.27, -0.121, 0.204),
        pt(0.28, 0.085, 0.204),
        pt(0.96, 0.295, 0.186),
        pt(0.99, 0.182, 0.186),
        suv ? "#7f8b94" : chrome,
      );
    }
    rim.quad(
      pt(0.22, -0.2, 0.206),
      pt(0.22, 0.2, 0.206),
      pt(0.97, 0.14, 0.184),
      pt(0.97, -0.095, 0.184),
      suv ? satin : classic ? "#e6e2da" : "#979eab",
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

export function buildCar(id: VehicleId, finish: Finishes, rival = false) {
  const group = new Group(),
    spring = new Group();
  const shell = new Parts(),
    trim = new Parts(),
    windows = new Parts(),
    metal = new Parts(),
    lights = new Parts(),
    tail = new Parts();
  const [w, l, belt, roof, r, foot, back, roofStart, roofEnd] = specs[id];
  const paint = rival ? "#0fbdea" : paints[id],
    swift = id === "ada",
    suv = id === "mesarya",
    exotic = id === "simsek";
  const sport = exotic || id === "gecit",
    sedan = id === "aile";
  const skirt = suv ? 0.308 : sport ? 0.15 : sedan ? 0.194 : 0.162;
  const wheelZ = swift
      ? [-1.224, 1.236]
      : sedan
        ? [-1.29, 1.197]
        : id === "gecit"
          ? [-1.369, 1.361]
          : [-l * 0.625, l * 0.626],
    archRadius = r + 0.056;
  const wheelModel = wheel(r, id, finish);
  const wheels: Group[] = [];
  group.add(spring);
  shadowPatch(group, finish, w * 3.46, l * 3.04);
  const stripe = "#161a25";
  for (const z of wheelZ) {
    for (const d of [-1, 1]) {
      const tyre = wheelModel.clone();
      tyre.position.set(d * (w - (suv ? 0.119 : sedan ? 0.186 : 0.158)), r, z);
      tyre.scale.x = sedan ? 0.76 : 0.94;
      tyre.scale.x *= d;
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
      ? (exotic ? 0.32 : suv ? 0.035 : sedan ? 0.101 : swift ? 0.22 : 0.17) *
        Math.pow(-z / l, 3.55)
      : (suv ? 0.008 : sedan ? 0.032 : 0.05) * Math.pow(z / l, 5));
  const width = (z: number) =>
    w *
    (1 -
      (suv ? 0.032 : sedan ? 0.036 : swift ? 0.183 : 0.162) *
        Math.pow(Math.abs(z / l), suv || sedan ? 24 : 12));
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
      if (exotic) {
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
        (suv || exotic ? trim : shell).quad(
          archPoint(i, 0, 0.015),
          archPoint(i, suv ? 0.087 : exotic ? 0.055 : 0.032, 0.023),
          archPoint(i + 1, suv ? 0.087 : exotic ? 0.055 : 0.032, 0.023),
          archPoint(i + 1, 0, 0.015),
          suv || exotic ? dark : paint,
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

    if (exotic)
      shell.box(
        d * (w + 0.019),
        skirt + 0.103,
        0,
        0.026,
        0.024,
        2 * sill,
        stripe,
      );

    const handle = id === "gecit" ? 0.491 : swift ? 0.122 : 0.057;
    trim.box(d * (w + 0.008), belt - 0.143, handle, 0.038, 0.04, 0.173, dark);
    metal.box(
      d * (w + 0.005),
      belt - 0.129,
      handle + 0.012,
      0.041,
      0.016,
      0.171,
      chrome,
    );

    if (suv)
      trim.box(d * (w + 0.01), belt - 0.143, 0.895, 0.058, 0.053, 0.184, dark);
    const seam = suv
      ? "#101319"
      : sedan
        ? "#787975"
        : swift
          ? "#93671c"
          : "#122d52";
    const door = (z: number, low: number, hi: number) => {
      const x = d * (width(z) + 0.0055);
      trim.rod([x, low, z], [x, hi, z], 0.006, seam, 5);
      trim.rod([x, hi, z], [x - d * 0.009, belt - 0.092, z], 0.006, seam, 5);
      trim.rod(
        [x - d * 0.009, belt - 0.092, z],
        [x - d * 0.054, belt - 0.018, z],
        0.005,
        seam,
        5,
      );
    };
    const frontDoor = Math.max(-sill + 0.026, foot * l * 0.882);
    const lower = skirt + 0.119;
    door(frontDoor, lower, belt - 0.181);
    door(handle + 0.105, lower, belt - 0.181);
    let end = handle + 0.105;
    if (!sport) {
      end = sill - 0.043;
      const rearTop = swift ? 1.18 : sedan ? 1.09 : 1.218;
      door(rearTop, r * 2 + 0.116, belt - 0.181);
      const at = (z: number, y: number): XYZ => [d * (width(z) + 0.008), y, z];
      trim.rod(at(rearTop, r * 2 + 0.116), at(end, r + 0.194), 0.006, seam, 5);
      trim.rod(at(end, r + 0.194), at(end, lower), 0.006, seam, 5);
    }
    trim.rod([d * w, lower, frontDoor], [d * w, lower, end], 0.006, seam, 5);
    if (!suv && !sedan) {
      const line: XYZ[] = [
        [-1.72, 0.01],
        [-1.23, 0.014],
        [-0.92, 0],
        [0.5, 0],
        [1.21, 0.02],
        [1.55, 0.04],
      ].map(([z, h]) => [d * (width(z) + 0.007), belt - 0.174 + h, z]);
      shell.grid(
        [line, line.map(([x, y, z]): XYZ => [x + d * 0.006, y + 0.023, z])],
        paint,
      );
    }
    if (exotic)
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

    if (exotic) {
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
    if (suv || sedan) {
      trim.bezel(
        0,
        skirt + 0.046,
        z - d * 0.027,
        w * 1.96,
        0.116,
        0.128,
        0.028,
        rubber,
      );
      continue;
    }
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
  const roofW = w * (exotic ? 0.685 : suv ? 0.89 : sedan ? 0.837 : 0.797),
    baseW = w * 0.929;
  const A = foot * l,
    B = roofStart * l,
    C = roofEnd * l,
    D = back * l;
  const glassLow = belt - 0.013,
    glassHigh = roof - 0.068;
  let openWindow: ReturnType<typeof rightWindow> | undefined;
  const mid = id === "gecit" ? 0.548 : exotic ? 0.255 : swift ? 0.175 : 0.096;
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
    const moving = !rival && side > 0;
    const split = (v: number) => {
      const z = A + (B - A) * v;
      return (mid + 0.03 + 0.075 * v - z) / (D + (C - D) * v - z);
    };
    if (moving)
      openWindow = rightWindow(
        spring,
        finish,
        sidePoint,
        split,
        w,
        glassLow,
        glassHigh,
        mid,
      );
    windows.grid(
      Array.from({ length: 5 }, (_, i) => {
        const first = moving ? split(i / 4) : 0;
        return Array.from({ length: 9 }, (_, j) =>
          sidePoint(first + ((1 - first) * j) / 8, i / 4),
        );
      }),
      lens,
    );
    metal.rod(
      [side * (baseW + 0.014), glassLow - 0.019, A],
      [side * (baseW + 0.014), glassLow - 0.019, D],
      0.017,
      "#8996a0",
      6,
    );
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
    if (exotic) trim.rod(a, b, 0.05, dark, 7);
    shell.rod(
      c,
      d,
      suv ? 0.064 : swift ? 0.075 : 0.059,
      swift || exotic ? dark : paint,
      12,
    );
    if (!exotic) {
      // Broader C-pillars on the sedans and the Swift's black floating roof.
      const ci: XYZ = [
        c[0] + side * 0.018,
        c[1],
        c[2] - (suv ? 0.077 : swift ? 0.18 : 0.223),
      ];
      const di: XYZ = [
        d[0] + side * 0.019,
        d[1],
        d[2] - (suv ? 0.098 : swift ? 0.3 : 0.38),
      ];
      shell.quad(ci, c, d, di, swift ? dark : paint);
      shell.rod(a, b, 0.051, swift ? dark : paint, 9);
      shell.rod(b, c, 0.04, swift ? dark : paint, 8);
    }

    if (suv || sedan) {
      for (const z of suv ? [0.162, 1.201] : [1.024]) {
        const span = suv ? 0.079 : 0.029;
        const rail = (x: number, v: number): XYZ =>
          pillar(x, v, suv ? 0 : -0.067);
        shell.grid(
          [0, 0.16, 0.53, 0.89, 1].map((t) => [
            rail(z - span, t),
            rail(z + span, t),
          ]),
          suv ? "#12141a" : dark,
        );
        trim.rod(rail(z - span, 0), rail(z - span, 1), 0.012, "#070a0d", 6);
      }
    }
    if (swift) {
      const edge = (t: number): XYZ => pillar(1.011, t, 0.255);
      trim.grid(
        [0, 0.25, 0.5, 0.75, 1].map((t) => [edge(t), pillar(1.21, t, 0.169)]),
        dark,
      );
      trim.rod(edge(0), edge(1), 0.015, rubber, 6);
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
  const roofTint = swift || exotic ? dark : paint;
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
    if (exotic)
      shell.grid(
        roofSections.map((v) => [
          roofTop((d * 0.04) / roofW, v, 0.007),
          roofTop((d * 0.175) / roofW, v, 0.007),
        ]),
        stripe,
      );
  }

  if (swift) {
    trim.rod(
      [0, roof, C - 0.12],
      [0, roof + 0.164, C + 0.074],
      0.012,
      rubber,
      5,
      0.007,
    );
    shell.bezel(
      0,
      roof - 0.018,
      C + 0.089,
      roofW * 2.16,
      0.069,
      0.291,
      0.032,
      paint,
    );
    trim.box(0, roof - 0.053, C + 0.16, roofW * 2.1, 0.038, 0.183, rubber);
  }
  if (exotic) {
    const wingHeight = 1.238;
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

  const kit = {
    id,
    spring,
    shell,
    trim,
    metal,
    lights,
    tail,
    l,
    w,
    belt,
    paint,
  };
  const plateHeights = exotic
    ? { front: skirt + 0.155, back: top(l) - 0.241, tip: 0.087 }
    : fitBody(kit);
  if (exotic) {
    // Front fascia, grille and auxiliary rally lights.
    const frontY = top(-l),
      rearY = top(l);
    const grillWidth = 1.56;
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

    for (const side of [-1, 1]) {
      const dx = w * 0.671 * side;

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
      const width = 0.484,
        height = 0.147;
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
      trim.box(
        w * i * 0.18,
        skirt + 0.024,
        l + 0.072,
        0.024,
        0.09,
        0.096,
        satin,
      );

    tail.box(0, rearY - 0.083, l + 0.043, w * 0.97, 0.027, 0.059, "#ff2342");
    trim.bezel(0, rearY - 0.241, l + 0.023, 0.793, 0.216, 0.083, 0.055, dark);
    metal.bezel(0, rearY - 0.134, l + 0.056, 0.721, 0.028, 0.044, 0.013, satin);
    metal.bezel(
      0,
      rearY - 0.083,
      l + 0.043,
      0.093,
      0.068,
      0.031,
      0.033,
      chrome,
    );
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
  }
  const plaque = new MeshBasicMaterial({
    map: plateArt(
      rival
        ? "UG 002"
        : "UG " +
            ["007", "012", "039", "044", "001"][
              VEHICLES.findIndex((v) => v.id === id)
            ],
    ),
  });
  for (const sign of [-1, 1]) {
    const plate = new Mesh(new PlaneGeometry(0.616, 0.134), plaque);
    plate.position.set(
      0,
      sign > 0 ? plateHeights.back : plateHeights.front,
      sign * (l + (sign > 0 && suv ? 0.186 : plateHeights.tip)),
    );
    if (sign < 0) plate.rotation.y = Math.PI;
    spring.add(plate);
  }

  if (exotic) {
    const decal = new MeshLambertMaterial({
      map: raceGraphic(id),
      alphaTest: 0.5,
    });
    for (const sign of [-1, 1]) {
      const size = 0.415;
      const door = new Mesh(new PlaneGeometry(size, size), decal);
      door.rotation.y = (Math.PI * sign) / 2;
      door.position.set(sign * (w + 0.009), (belt + skirt) / 2 - 0.02, -0.071);
      spring.add(door);
    }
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
    openWindow,
    update(metres: number, braking: boolean, steer: number, night: boolean) {
      rearLamps.color.setScalar(braking ? 2.55 : night ? 1.2 : 0.54);
      for (let i = 0; i < wheels.length; i++) {
        wheels[i].rotation.set(-metres / r, i < 2 ? steer : 0, 0, "YXZ");
      }
    },
  };
}
