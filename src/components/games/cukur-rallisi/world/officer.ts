import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  type Texture,
} from "three";
import { painted, Parts, type XYZ } from "./geometry";
import type { Handoff } from "./cabin";
import { shadowPatch, type Finishes } from "./vehicles";

const navy = "#172239",
  white = "#f6f8ff",
  dark = "#10121b",
  silver = "#c2c9c5",
  skin = "#b8734a",
  vest = "#def323",
  black = "#252127",
  hair = "#2a2220";

// A shared set of rings lets the cloth, boots and face keep their silhouette
// through the shoulder camera move, with a single mesh per articulated part.
function rings(p: Parts, color: string, levels: number[][], flat = 1) {
  const signed = (n: number) => Math.sign(n) * Math.abs(n) ** flat;
  p.grid(
    levels.map(([y, w, d, z = 0, x = 0]) =>
      Array.from({ length: 19 }, (_, i): XYZ => {
        const a = (i * Math.PI) / 9;
        return [x + w * signed(Math.sin(a)), y, z + d * signed(Math.cos(a))];
      }),
    ),
    color,
  );
}
export function decal(
  parent: Group,
  map: Texture,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
) {
  const m = new Mesh(
    new PlaneGeometry(w, h),
    new MeshBasicMaterial({ map, alphaTest: 0.3 }),
  );
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
export function markings() {
  return {
    name: painted(384, 116, (c) => {
      c.fillStyle = navy;
      c.fillRect(0, 0, 384, 116);
      c.fillStyle = white;
      c.textAlign = "center";
      c.font = "900 102px Arial";
      c.fillText("POLİS", 192, 98);
    }),
    cap: painted(320, 106, (c) => {
      c.fillStyle = white;
      c.fillRect(0, 0, 320, 106);
      c.fillStyle = navy;
      c.textAlign = "center";
      c.font = "900 93px Arial";
      c.fillText("POLİS", 160, 94);
    }),
    flag: painted(300, 200, (c) => {
      c.fillStyle = white;
      c.fillRect(0, 0, 300, 200);
      c.fillStyle = "#d81f32";
      c.fillRect(0, 12, 300, 18);
      c.fillRect(0, 170, 300, 18);
      c.beginPath();
      c.arc(128, 100, 51, 0, 2 * Math.PI);
      c.fill();
      c.fillStyle = white;
      c.beginPath();
      c.arc(142, 100, 41, 0, 2 * Math.PI);
      c.fill();
      c.fillStyle = "#d81f32";
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 12 : 30;
        c.lineTo(
          186 - r * Math.cos((i * Math.PI) / 5),
          100 + r * Math.sin((i * Math.PI) / 5),
        );
      }
      c.fill();
    }),
    disc: painted(256, 256, (c) => {
      c.fillStyle = white;
      c.beginPath();
      c.arc(128, 128, 127, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#c8071d";
      c.beginPath();
      c.arc(128, 128, 112, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = white;
      c.textAlign = "center";
      c.font = "900 88px Arial";
      c.fillText("DUR", 128, 158, 193);
    }),
  };
}
type Marks = ReturnType<typeof markings>;
function headModel(f: Finishes, marks: Marks) {
  const head = new Group(),
    p = new Parts();
  rings(
    p,
    skin,
    [
      [-0.145, 0.03, 0.028, 0.044],
      [-0.139, 0.062, 0.064, 0.04],
      [-0.097, 0.089, 0.091, 0.023],
      [-0.034, 0.105, 0.11, 0.009],
      [0.009, 0.106, 0.105, 0.008],
      [0.057, 0.103, 0.118, 0.002],
      [0.114, 0.094, 0.091],
      [0.137, 0.03, 0.045],
    ],
    0.9,
  );
  rings(p, hair, [
    [-0.044, 0.092, 0.07, -0.047],
    [0.009, 0.109, 0.088, -0.033],
    [0.078, 0.109, 0.099, -0.028],
    [0.12, 0.085, 0.092, -0.008],
  ]);
  for (const side of [-1, 1]) {
    const x = 0.044 * side;
    p.lump(0.102 * side, -0.033, 0.002, 0.018, 0.057, 0.028, skin, 10);
    p.lump(x, 0.001, 0.106, 0.03, 0.012, 0.008, "#e1c7aa", 10);
    p.lump(x - 0.003 * side, 0.001, 0.114, 0.01, 0.014, 0.004, black);
    p.rod(
      [x - 0.026 * side, 0.02, 0.115],
      [x + 0.024 * side, 0.023, 0.097],
      0.006,
      hair,
      6,
      0.004,
    );
    p.rod(
      [0.002 * side, -0.071, 0.116],
      [0.047 * side, -0.081, 0.104],
      0.011,
      hair,
      9,
      0.006,
    );
    p.rod(
      [0.1 * side, 0.043, 0.045],
      [0.097 * side, -0.027, 0.036],
      0.009,
      hair,
      6,
      0.006,
    );
  }
  p.lump(0, -0.033, 0.113, 0.018, 0.052, 0.029, skin, 9);
  p.bezel(0, -0.09, 0.111, 0.052, 0.006, 0.005, 0.002, "#7c3d31");
  rings(p, white, [
    [0.042, 0.115, 0.128],
    [0.057, 0.123, 0.14],
    [0.122, 0.119, 0.135],
    [0.158, 0.085, 0.081, -0.008],
    [0.169, 0.009, 0.008],
  ]);
  rings(p, white, [
    [0.038, 0.118, 0.085, 0.131],
    [0.05, 0.119, 0.085, 0.131],
    [0.054, 0.04, 0.025, 0.131],
  ]);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 24; j++) {
      if ((i + j) % 2 === 0) continue;
      const a = (j * Math.PI) / 12;
      if (Math.cos(a) > 0.67) continue;
      const node = (t: number, h: number): XYZ => [
        0.124 * Math.sin(t),
        0.053 + h * 0.018,
        0.141 * Math.cos(t),
      ];
      p.quad(
        node(a, i),
        node(a + 0.262, i),
        node(a + 0.262, i + 1),
        node(a, i + 1),
        navy,
      );
    }
  decal(head, marks.cap, 0.135, 0.045, 0, 0.09, 0.141);
  p.attach(head, f.matte);
  return head;
}
function makeLeg(f: Finishes) {
  const hip = new Group(),
    knee = new Group(),
    a = new Parts(),
    b = new Parts();
  rings(
    a,
    navy,
    [
      [0.09, 0.069, 0.08],
      [0.007, 0.103, 0.119],
      [-0.245, 0.096, 0.089],
      [-0.4, 0.081, 0.08, 0.018],
      [-0.45, 0.074, 0.074, 0.02],
    ],
    0.76,
  );
  a.attach(hip, f.matte);
  rings(
    b,
    navy,
    [
      [0.045, 0.076, 0.075],
      [0, 0.082, 0.082],
      [-0.11, 0.078, 0.078, -0.021],
      [-0.32, 0.062, 0.068, -0.015],
      [-0.37, 0.073, 0.073, -0.01],
    ],
    0.82,
  );
  rings(
    b,
    dark,
    [
      [-0.315, 0.059, 0.054, -0.012],
      [-0.415, 0.066, 0.08, 0.002],
      [-0.45, 0.075, 0.143, 0.045],
      [-0.48, 0.077, 0.15, 0.049],
      [-0.495, 0.067, 0.129, 0.05],
    ],
    0.67,
  );
  b.attach(knee, f.matte);
  knee.position.set(0, -0.412, 0.018);
  hip.add(knee);
  return { hip, knee };
}
function makeArm(f: Finishes, d: number, marks: Marks) {
  const pivot = new Group(),
    elbow = new Group(),
    p = new Parts(),
    q = new Parts();
  rings(p, navy, [
    [0.066, 0.019, 0.038],
    [0.025, 0.08, 0.095],
    [-0.04, 0.092, 0.103],
    [-0.212, 0.083, 0.082],
    [-0.22, 0.078, 0.077],
  ]);
  p.rod([0, -0.208, 0], [0, -0.323, 0], 0.071, skin, 12, 0.055);
  p.attach(pivot, f.matte);
  const patch = decal(pivot, marks.flag, 0.104, 0.069, d * 0.091, -0.103, 0);
  patch.rotation.y = (d * Math.PI) / 2;
  q.rod([0, 0.024, 0], [0, -0.251, 0.012], 0.055, skin, 12, 0.037);
  q.rod([0, -0.196, 0.01], [0, -0.219, 0.01], 0.045, dark, 12);
  rings(q, skin, [
    [-0.244, 0.036, 0.037, 0.014],
    [-0.267, 0.042, 0.05, 0.033],
    [-0.342, 0.038, 0.041, 0.039],
    [-0.349, 0.019, 0.035, 0.03],
  ]);
  for (let j = 0; j < 4; j++)
    q.rod(
      [0.014 * d, -0.272 - j * 0.018, 0.054],
      [-0.021 * d, -0.27 - j * 0.018, 0.06],
      0.011,
      skin,
    );
  q.attach(elbow, f.matte);
  pivot.add(elbow);
  elbow.position.y = -0.306;
  return { pivot, elbow };
}
export function makeOfficer(f: Finishes, marks: Marks) {
  const group = new Group(),
    body = new Group(),
    p = new Parts();
  shadowPatch(group, f, 1.025, 0.85);
  group.add(body);
  rings(
    p,
    navy,
    [
      [0.84, 0.152, 0.104],
      [0.904, 0.202, 0.13],
      [1.25, 0.213, 0.142],
      [1.445, 0.24, 0.122],
      [1.52, 0.106, 0.098],
      [1.53, 0.05, 0.05],
    ],
    0.7,
  );
  rings(p, skin, [
    [1.49, 0.074, 0.075],
    [1.61, 0.075, 0.071],
  ]);
  rings(
    p,
    vest,
    [
      [1, 0.198, 0.138],
      [1.15, 0.193, 0.135],
      [1.35, 0.231, 0.155],
      [1.466, 0.205, 0.129],
      [1.505, 0.121, 0.116],
    ],
    0.68,
  );
  rings(
    p,
    silver,
    [
      [1.08, 0.199, 0.144],
      [1.144, 0.198, 0.143],
    ],
    0.68,
  );
  rings(
    p,
    dark,
    [
      [0.945, 0.212, 0.148],
      [1.008, 0.212, 0.148],
    ],
    0.65,
  );
  p.bezel(0, 0.974, 0.15, 0.089, 0.056, 0.012, 0.006, "#817b72");
  p.box(0, 1.19, 0.151, 0.014, 0.36, 0.009, navy);
  p.triangle(
    [-0.103, 1.526, 0.106],
    [0.103, 1.526, 0.106],
    [0, 1.29, 0.168],
    navy,
  );
  for (const d of [-1, 1]) {
    p.quad(
      [d * 0.107, 1.485, 0.111],
      [d * 0.167, 1.47, 0.12],
      [d * 0.162, 1.15, 0.118],
      [d * 0.105, 1.15, 0.143],
      silver,
    );
    p.bezel(0.211 * d, 0.942, 0.042, 0.054, 0.15, 0.125, 0.014, dark);
    p.box(0.164 * d, 1.49, 0, 0.112, 0.018, 0.084, navy);
  }
  p.bezel(-0.137, 1.392, 0.155, 0.069, 0.108, 0.04, 0.01, dark);
  p.rod([-0.15, 1.416, 0.155], [-0.16, 1.57, 0.143], 0.006, black);
  for (let j = 0; j < 5; j++)
    p.box(-0.138, 1.412 - j * 0.009, 0.178, 0.043, 0.003, 0.003, "#474e58");
  decal(body, marks.name, 0.15, 0.047, 0.101, 1.307, 0.162);
  const back = decal(body, marks.name, 0.341, 0.102, 0, 1.32, -0.158);
  back.rotation.y = Math.PI;
  p.attach(body, f.matte);
  const head = headModel(f, marks);
  head.position.set(0, 1.684, 0.035);
  body.add(head);
  const legs = [makeLeg(f), makeLeg(f)];
  const arms = [makeArm(f, -1, marks), makeArm(f, 1, marks)];
  for (let i = 0; i < 2; i++) {
    const d = 2 * i - 1;
    const { hip } = legs[i],
      { pivot } = arms[i];
    hip.position.set(0.107 * d, 0.916, 0);
    hip.rotation.z = 0.043 * d;
    pivot.position.set(0.235 * d, 1.419, 0);
    pivot.rotation.z = 0.078 * d;
    group.add(hip);
    body.add(pivot);
  }
  const baton = new Group(),
    stick = new Parts(),
    tablet = new Group(),
    pad = new Parts();
  stick.rod([0, -0.101, 0], [0, 0.296, 0], 0.019, white, 9);
  stick.rod([0, 0.291, -0.014], [0, 0.291, 0.014], 0.175, white, 40);
  stick.attach(baton, f.matte);
  decal(baton, marks.disc, 0.35, 0.35, 0, 0.291, 0.016);
  baton.position.set(-0.023, -0.307, 0.061);
  arms[0].elbow.add(baton);
  pad.bezel(0, 0, 0, 0.247, 0.322, 0.029, 0.016, black);
  pad.box(0, 0, -0.015, 0.215, 0.278, 0.004, "#ebe2ce");
  pad.box(0, 0.144, 0, 0.124, 0.043, 0.04, silver);
  pad.attach(tablet, f.matte);
  body.add(tablet);
  tablet.position.set(0.081, 1.193, 0.366);
  tablet.rotation.x = -0.98;
  const radar = new Group(),
    gear = new Parts();
  gear.bezel(0, 0, 0, 0.146, 0.126, 0.24, 0.024, "#2b3241");
  gear.rod([0, 0, 0.119], [0, 0, 0.186], 0.071, black, 16);
  gear.rod([0, 0, 0.185], [0, 0, 0.193], 0.052, "#375473", 14);
  gear.rod([0, 0, 0], [0, -0.156, 0], 0.023, dark, 8);
  gear.attach(radar, f.matte);
  radar.position.set(-0.09, 1.544, 0.355);
  body.add(radar);
  const receipt = new Group(),
    paper = new Parts();
  paper.box(0, 0, 0, 0.138, 0.004, 0.209, "#fbf6e3");
  paper.box(0, 0.004, -0.075, 0.116, 0.002, 0.023, navy);
  for (let i = 0; i < 6; i++)
    paper.box(0, 0.004, -0.044 + i * 0.022, 0.111, 0.002, 0.004, "#797884");
  paper.attach(receipt, f.matte, false);
  body.add(receipt);
  return {
    group,
    pose(
      phase: "scan" | "flag" | "walk" | "write",
      t: number,
      stride: number,
      arm: number,
      reduced: boolean,
      exchange?: Handoff,
    ) {
      const transfer = exchange?.extend ?? 0,
        high = exchange?.high ?? 0;
      const wave = Math.sin(t * 9.2) * stride,
        scan = phase === "scan",
        write = phase === "write";
      for (let i = 0; i < 2; i++) {
        const d = i * 2 - 1;
        const { hip, knee } = legs[i],
          { pivot, elbow } = arms[i];
        hip.rotation.x = wave * 0.43 * d + 0.023 * d;
        knee.rotation.x = Math.max(0, -d * Math.cos(t * 9.2)) * 0.43 * stride;
        const raised = i === 0 ? arm : 0;
        pivot.rotation.x = scan
          ? -0.94
          : write
            ? -0.47
            : 0.08 - 0.24 * d * wave - 0.71 * raised;
        pivot.rotation.z = d * (0.104 + raised * 0.83);
        elbow.rotation.x = scan
          ? -1.34
          : write
            ? -1.17
            : -0.19 - 1.795 * raised;
        elbow.rotation.z = scan ? -d * 0.47 : write ? -d * 0.46 : 0;
        if (write && i === 0) {
          const pen = reduced ? 0 : Math.sin(t * 15) * 0.053;
          pivot.rotation.x += 0.151 + pen;
          elbow.rotation.x += 0.12 * Math.sin(reduced ? 0 : t * 8);
          elbow.rotation.z += pen * 0.92;
        }
        if (i === 1 && transfer) {
          pivot.rotation.x += (-1.066 - high - pivot.rotation.x) * transfer;
          pivot.rotation.z *= 1 - transfer;
          elbow.rotation.x += (-0.479 - elbow.rotation.x) * transfer;
          elbow.rotation.z *= 1 - transfer;
        }
      }
      baton.rotation.set(0.19 + 2.505 * arm, 0, arm * 0.68);
      baton.visible = phase === "flag";
      tablet.visible = write;
      tablet.position.x = 0.081 - transfer * 0.192;
      receipt.visible = transfer > 0.09;
      if (exchange && receipt.visible) {
        const reach = exchange.reach + 0.084 + exchange.take * 0.19;
        receipt.position.set(
          0.224,
          1.17 + (exchange.y - 1.17) * transfer,
          0.397 + (reach - 0.397) * transfer,
        );
        receipt.rotation.set(0.089, -0.09, 0.07);
      }
      radar.visible = scan;
      body.position.y = -Math.abs(wave) * 0.034;
      body.rotation.y = wave * 0.109;
      head.rotation.x = write
        ? 0.35 + (reduced ? 0 : 0.047 * Math.sin(t * 4))
        : scan
          ? 0.03
          : 0.06;
      head.rotation.y = scan ? -0.08 : phase === "walk" ? -0.37 : -0.09;
    },
  };
}
