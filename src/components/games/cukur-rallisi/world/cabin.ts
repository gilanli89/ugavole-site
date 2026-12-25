import { Group, Vector3 } from "three";
import type { Finishes } from "./vehicles";
import { Parts, type XYZ } from "./geometry";
import { LEAVE, WALK, type GameState } from "../game";

const ease = (v: number) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};
export function windowOpening(s: GameState, reduced: boolean) {
  if (!s.incident || s.police === "approach") return 0;
  if (reduced) return 1;
  if (s.police === "walking")
    return ease((s.checkTime - 0.17 * WALK) / (0.56 * WALK));
  if (s.police === "leaving")
    return 1 - ease((s.checkTime - 0.39 * LEAVE) / (0.53 * LEAVE));
  return 1;
}

// Both sides of the exchange follow the same action. The officer
// extends a paper slip, then the driver takes it back through the window.
export function handoff(s: GameState) {
  if (s.police !== "ticket" && s.police !== "leaving") return;
  const leaving = s.police === "leaving";
  const extend = leaving
    ? 1 - ease((s.checkTime - 0.245) / 0.27)
    : ease(s.checkTime / 0.32);
  const take = leaving ? ease((s.checkTime - 0.09) / 0.29) : 0;
  const high =
    s.vehicle === "mesarya"
      ? 0.52
      : s.vehicle === "simsek"
        ? -0.37
        : s.vehicle === "ada"
          ? -0.045
          : -0.16;
  const a = 1.066 + high,
    b = a + 0.479;
  const y =
    1.419 - 0.306 * Math.cos(a) - 0.304 * Math.cos(b) - 0.033 * Math.sin(b);
  const reach = 0.306 * Math.sin(a) + 0.304 * Math.sin(b) - 0.033 * Math.cos(b);
  return { extend, take, high, y, reach };
}
export type Handoff = ReturnType<typeof handoff>;

// Only the opening driver's window needs a separate mesh. Keep the rear
// pane, windscreen and left side batched with the other car windows.
export function rightWindow(
  parent: Group,
  finish: Finishes,
  edge: (t: number, v: number) => XYZ,
  center: (v: number) => number,
  width: number,
  low: number,
  high: number,
  pillar: number,
) {
  const rows = 5,
    cols = 6;
  const vertex = (j: number, i: number, amount: number) => {
    const v = (i / (rows - 1)) * (1 - 0.955 * amount);
    return edge((center(v) * j) / (cols - 1), v);
  };
  const pane = new Parts();
  pane.grid(
    Array.from({ length: rows }, (_, i) =>
      Array.from({ length: cols }, (_, j) => vertex(j, i, 0)),
    ),
    "#061623",
  );
  const glass = pane.attach(parent, finish.glass);
  const g = glass.geometry,
    position = g.getAttribute("position");
  const cabin = new Group(),
    interior = new Parts();
  const at = Math.min(-0.052, pillar - (high > 1.6 ? 0.482 : 0.386)),
    x = width * 0.462;
  const skin = "#ba7754",
    charcoal = "#141821",
    dark = "#292d38",
    leather = "#343842";
  const shoulder = high - 0.295,
    headY = high - 0.146,
    hair = "#271d1d";
  interior.box(0, low + 0.045, 0, width * 1.71, 0.032, 1.42, charcoal);
  for (const d of [-1, 1]) {
    interior.bezel(
      d * x,
      shoulder - 0.055,
      at + 0.14,
      0.45,
      0.364,
      0.13,
      0.066,
      dark,
    );
    interior.bezel(
      d * x,
      headY - 0.057,
      at + 0.134,
      0.218,
      0.203,
      0.129,
      0.039,
      leather,
    );
  }
  // Driver, seat back, forearms and steering rim in right-hand-drive space.
  interior.rod(
    [x, low - 0.15, at + 0.06],
    [x, shoulder, at],
    0.164,
    "#305170",
    14,
    0.216,
  );
  interior.rod(
    [x, shoulder - 0.055, at],
    [x, headY, at - 0.03],
    0.064,
    skin,
    12,
  );
  const rim = (i: number): XYZ => [
    x + Math.sin((i * Math.PI) / 10) * 0.174,
    low + 0.038 + Math.cos((i * Math.PI) / 10) * 0.16,
    at - 0.442 - Math.cos((i * Math.PI) / 10) * 0.05,
  ];
  for (let i = 0; i < 20; i++)
    interior.rod(rim(i), rim(i + 1), 0.018, charcoal, 6, 0.018, false);
  const elbow: XYZ = [x - 0.213, low + 0.013, at - 0.15],
    hand = rim(-3);
  interior.rod(
    [x - 0.137, shoulder - 0.006, at],
    elbow,
    0.084,
    "#305170",
    9,
    0.066,
  );
  interior.rod(elbow, hand, 0.055, skin, 10, 0.036);
  interior.lump(...hand, 0.044, 0.048, 0.045, skin, 9);
  interior.attach(cabin, finish.matte, false);
  const sleeve = new Parts(),
    arm = new Parts(),
    palm = new Parts();
  sleeve.rod([0, 0, 0], [0, 1, 0], 0.088, "#305170", 10, 0.06);
  arm.rod([0, 0, 0], [0, 1, 0], 0.056, skin, 10, 0.04);
  palm.lump(0, 0, 0, 0.066, 0.03, 0.046, skin, 10);
  palm.rod([-0.016, 0.008, 0.01], [0.027, 0.027, 0.019], 0.014, skin, 7);
  const upper = sleeve.attach(cabin, finish.matte, false),
    forearm = arm.attach(cabin, finish.matte, false);
  const wrist = palm.attach(cabin, finish.matte, false);
  const shoulderPos = new Vector3(x + 0.126, shoulder - 0.021, at);
  const rest = new Vector3(...rim(3)),
    centerJoint = new Vector3();
  const axis = new Vector3(0, 1, 0),
    bone = new Vector3(),
    reach = new Vector3();
  const pose = (part: typeof upper, from: Vector3, to: Vector3) => {
    part.position.copy(from);
    bone.subVectors(to, from);
    part.scale.y = bone.length();
    part.quaternion.setFromUnitVectors(axis, bone.normalize());
  };
  const head = new Group(),
    face = new Parts();
  const ring = (h: number, rx: number, rz: number, c: number) =>
    Array.from({ length: 17 }, (_, i): XYZ => {
      const a = (i * Math.PI) / 8;
      return [Math.sin(a) * rx, h, c + Math.cos(a) * rz];
    });
  face.grid(
    [
      ring(-0.113, 0.039, 0.053, -0.022),
      ring(-0.071, 0.074, 0.094, -0.011),
      ring(0.003, 0.086, 0.106, 0),
      ring(0.087, 0.073, 0.089, 0.013),
      ring(0.117, 0, 0, 0.024),
    ],
    skin,
  );
  face.grid(
    [
      ring(0.051, 0.09, 0.109, 0.001),
      ring(0.091, 0.083, 0.103, 0.007),
      ring(0.122, 0.062, 0.079, 0.015),
      ring(0.131, 0, 0, 0.021),
    ],
    hair,
  );
  face.lump(0, 0.021, 0.055, 0.094, 0.089, 0.063, hair, 12);
  face.lump(0, -0.021, -0.104, 0.021, 0.029, 0.026, skin, 8);
  face.rod(
    [-0.036, -0.063, -0.105],
    [0.036, -0.063, -0.105],
    0.004,
    "#692f28",
    6,
  );
  for (const d of [-1, 1]) {
    face.lump(d * 0.085, -0.013, 0.006, 0.013, 0.032, 0.022, skin, 8);
    face.bezel(d * 0.042, 0.008, -0.099, 0.078, 0.04, 0.009, 0.018, "#142130");
    face.rod(
      [d * 0.076, 0.018, -0.095],
      [d * 0.086, 0.019, 0.009],
      0.006,
      hair,
      5,
    );
  }
  face.rod([-0.015, 0.014, -0.107], [0.015, 0.014, -0.107], 0.005, hair);
  face.attach(head, finish.matte, false);
  head.position.set(x, headY, at - 0.031);
  const strap = new Parts();
  strap.rod(
    [x + 0.225, headY + 0.032, at + 0.025],
    [x + 0.162, shoulder + 0.05, at - 0.087],
    0.024,
    "#181820",
    6,
  );
  strap.rod(
    [x + 0.162, shoulder + 0.05, at - 0.087],
    [x - 0.145, shoulder - 0.28, at - 0.19],
    0.024,
    "#181820",
    6,
  );
  const belt = strap.attach(cabin, finish.matte, false);
  cabin.add(head);
  cabin.visible = false;
  parent.add(cabin);
  let previous = 0;
  return (amount: number, belted: boolean, transfer: Handoff) => {
    if (previous !== amount) {
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++)
          position.setXYZ(i * cols + j, ...vertex(j, i, amount));
      position.needsUpdate = true;
      g.computeVertexNormals();
      head.rotation.y = -amount * 1.02;
      cabin.visible = amount > 0.001;
      previous = amount;
    }
    if (amount > 0) {
      const move = transfer?.extend ?? 0,
        pull = transfer?.take ?? 0;
      reach.set(
        1.5 - (transfer?.reach ?? 0) - 0.138 - 0.19 * pull,
        (transfer?.y ?? low) - 0.014,
        -0.177,
      );
      wrist.position.copy(rest).lerp(reach, move);
      centerJoint.set(
        x + 0.208 + move * 0.02,
        low - 0.013 + move * 0.042,
        at - 0.145 + move * 0.16,
      );
      pose(upper, shoulderPos, centerJoint);
      pose(forearm, centerJoint, wrist.position);
      belt.visible = belted;
    }
  };
}
