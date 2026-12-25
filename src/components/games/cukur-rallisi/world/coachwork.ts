import { Group, Mesh, MeshBasicMaterial, PlaneGeometry } from "three";
import { type Parts, painted, type XYZ } from "./geometry";
import type { VehicleId } from "../vehicles";

type FinishKit = {
  id: VehicleId;
  spring: Group;
  shell: Parts;
  trim: Parts;
  metal: Parts;
  lights: Parts;
  tail: Parts;
  w: number;
  l: number;
  belt: number;
  paint: string;
};

const black = "#090c14",
  rubber = "#181c23",
  gun = "#404754",
  chrome = "#dae2eb",
  ice = "#edfbff",
  white = "#fff8df",
  red = "#ff193a",
  darkRed = "#760914",
  orange = "#ff8723";

// Local +Z faces the driver behind the car. These details share the same
// draw calls as the body panels. Only the small model lettering uses a decal.
function wordmark(
  kit: FinishKit,
  label: string,
  x: number,
  y: number,
  z: number,
  w: number,
  dark = false,
) {
  const art = painted(384, 91, (c) => {
    c.fillStyle = dark ? "#262a2d" : ice;
    c.font = "italic 900 75px Arial";
    c.textAlign = "center";
    c.fillText(label, 192, 75, 372);
  });
  const part = new Mesh(
    new PlaneGeometry(w, (w * 91) / 384),
    new MeshBasicMaterial({ map: art, alphaTest: 0.48 }),
  );
  part.position.set(x, y, z);
  kit.spring.add(part);
}
function arc(
  p: Parts,
  x: number,
  y: number,
  z: number,
  outer: number,
  inner: number,
  colour: string,
  from = 0,
  to = 2 * Math.PI,
  n = 30,
) {
  const pt = (a: number, r: number): XYZ => [
    x + Math.cos(a) * r,
    y + Math.sin(a) * r,
    z,
  ];
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * i) / n,
      b = from + ((to - from) * (i + 1)) / n;
    p.quad(pt(a, outer), pt(b, outer), pt(b, inner), pt(a, inner), colour);
  }
}
function lens(
  kit: FinishKit,
  x: number,
  y: number,
  z: number,
  r: number,
  led = true,
) {
  const { trim, lights, metal } = kit;
  trim.rod([x, y, z + 0.066], [x, y, z], r * 1.15, black, 20);
  metal.rod([x, y, z], [x, y, z - 0.011], r, chrome, 20, 0.96 * r);
  trim.rod([x, y, z - 0.011], [x, y, z - 0.017], 0.89 * r, gun, 20);
  if (led) arc(lights, x, y, z - 0.018, r * 0.88, r * 0.739, ice);
  metal.rod(
    [x, y, z - 0.018],
    [x, y, z - 0.026],
    r * 0.58,
    "#aec1cd",
    20,
    0.48 * r,
  );
  lights.rod(
    [x, y, z - 0.026],
    [x, y, z - 0.032],
    r * 0.37,
    led ? ice : white,
    16,
  );
}
function exhaust(
  { trim, metal, l }: FinishKit,
  x: number,
  y: number,
  r: number,
) {
  metal.rod([x, y, l - 0.158], [x, y, l + 0.103], r, chrome, 16);
  trim.rod([x, y, l + 0.105], [x, y, l + 0.11], r * 0.79, black, 16);
}
function swiftS({ metal }: FinishKit, y: number, z: number, scale: number) {
  // Folded chrome ribbon, mirrored at the nose.
  const pt = (u: number, v: number): XYZ => [
    u * scale * Math.sign(z),
    y + scale * v,
    z,
  ];
  for (const d of [-1, 1]) {
    metal.quad(
      pt(-0.72 * d, 0.32 * d),
      pt(-0.04 * d, 0.78 * d),
      pt(0.67 * d, 0.39 * d),
      pt(0.41 * d, 0.22 * d),
      chrome,
    );
    metal.quad(
      pt(-0.72 * d, 0.32 * d),
      pt(-0.03 * d, 0.46 * d),
      pt(0.72 * d, -0.32 * d),
      pt(0.16 * d, -0.32 * d),
      "#b6bdcb",
    );
  }
}
function swift(kit: FinishKit) {
  const { trim, metal, tail, lights, shell, l, paint } = kit;
  // Broad hexagonal intake, honeycomb ribs, swept lamps and corner fog pods.
  const grille = (scale: number, z: number): XYZ[] =>
    [
      [-0.39, 0.758],
      [-0.517, 0.588],
      [-0.413, 0.308],
      [0.413, 0.308],
      [0.517, 0.588],
      [0.39, 0.758],
    ].map(([x, y]) => [x * scale, 0.534 + (y - 0.534) * scale, z]);
  const outer = grille(1.066, -l - 0.041),
    inner = grille(1, -l - 0.064);
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    metal.quad(outer[i], outer[j], inner[j], inner[i], gun);
    trim.triangle(inner[i], inner[j], [0, 0.535, -l - 0.067], black);
  }
  for (let i = 0; i < 7; i++) {
    const y = 0.353 + i * 0.057;
    for (let k = -7; k <= 7; k++) {
      const x = (k + (i % 2) * 0.5) * 0.059;
      if (Math.abs(x) > 0.397 && (y > 0.637 || y < 0.407)) continue;
      trim.rod(
        [x - 0.0295, y - 0.009, -l - 0.07],
        [x, y + 0.008, -l - 0.07],
        0.004,
        gun,
        4,
      );
      trim.rod(
        [x + 0.0295, y - 0.009, -l - 0.07],
        [x, y + 0.008, -l - 0.07],
        0.004,
        gun,
        4,
      );
    }
  }
  swiftS(kit, 0.654, -l - 0.083, 0.083);
  trim.bezel(0, 0.202, -l - 0.028, 1.586, 0.089, 0.137, 0.027, black);
  trim.bezel(0, 0.311, l + 0.034, 1.548, 0.222, 0.132, 0.078, black);
  trim.bezel(0, 0.51, l + 0.043, 0.697, 0.191, 0.09, 0.043, rubber);
  swiftS(kit, 0.857, l + 0.044, 0.069);
  wordmark(kit, "SWIFT", -0.421, 0.751, l + 0.036, 0.269, true);
  wordmark(kit, "Sport", 0.417, 0.74, l + 0.044, 0.228, true);
  tail.bezel(0, 0.292, l + 0.108, 0.198, 0.06, 0.019, 0.021, red);
  for (const d of [-1, 1]) {
    const pt = (x: number, y: number, dz: number): XYZ => [x * d, y, -l + dz];
    // The housing wraps around the fender instead of hanging off the nose.
    const brow = [
      pt(0.398, 0.773, -0.048),
      pt(0.581, 0.835, -0.087),
      pt(0.716, 0.859, -0.05),
      pt(0.791, 0.897, 0.049),
      pt(0.835, 0.919, 0.188),
      pt(0.873, 0.911, 0.346),
    ];
    const sill = [
      pt(0.481, 0.617, -0.071),
      pt(0.589, 0.58, -0.103),
      pt(0.743, 0.619, -0.086),
      pt(0.811, 0.664, 0.006),
      pt(0.874, 0.735, 0.158),
      pt(0.883, 0.901, 0.343),
    ];
    trim.grid([brow, sill], black);
    trim.grid(
      [brow, brow.map(([x, y, z]): XYZ => [x, y - 0.027, z + 0.089])],
      rubber,
    );
    for (let i = 0; i < 5; i++) {
      lights.rod(sill[i], sill[i + 1], 0.011, ice, 6);
      if (i >= 2) metal.rod(brow[i], brow[i + 1], 0.009, chrome, 6);
    }
    lens(kit, 0.571 * d, 0.706, -l - 0.101, 0.079, false);
    lens(kit, 0.714 * d, 0.739, -l - 0.077, 0.055, false);
    lights.rod(pt(0.812, 0.79, 0.036), pt(0.855, 0.888, 0.226), 0.014, ice, 7);
    trim.bezel(d * 0.693, 0.433, -l + 0.024, 0.29, 0.282, 0.128, 0.101, paint);
    trim.bezel(d * 0.666, 0.413, -l - 0.038, 0.235, 0.224, 0.09, 0.079, rubber);
    lens(kit, d * 0.66, 0.407, -l - 0.084, 0.063, false);
    trim.box(d * 0.649, 0.269, -l - 0.071, 0.311, 0.031, 0.032, black);
    shell.rod(pt(0.371, 0.833, 0), pt(0.539, 0.99, 0.892), 0.014, paint, 7);
    const x = 0.694 * d;
    trim.bezel(x, 0.827, l - 0.004, 0.295, 0.342, 0.124, 0.068, darkRed);
    trim.bezel(x, 0.801, l + 0.062, 0.243, 0.252, 0.041, 0.058, "#981329");
    tail.bezel(x, 0.856, l + 0.086, 0.219, 0.161, 0.019, 0.054, red);
    trim.bezel(x, 0.866, l + 0.103, 0.157, 0.121, 0.018, 0.03, darkRed);
    tail.bezel(x, 0.883, l + 0.114, 0.113, 0.037, 0.015, 0.017, red);
    lights.bezel(x, 0.717, l + 0.086, 0.2, 0.045, 0.026, 0.018, white);
    tail.quad(
      [0.824 * d, 0.963, l],
      [0.867 * d, 0.957, l - 0.26],
      [0.875 * d, 0.793, l - 0.129],
      [0.825 * d, 0.739, l + 0.033],
      red,
    );
    tail.bezel(
      0.667 * d,
      0.49,
      l + 0.033,
      0.116,
      0.058,
      0.061,
      0.024,
      "#ff1534",
    );
    exhaust(kit, 0.562 * d, 0.258, 0.081);
    // Recessed second door pull in the floating rear pillar.
    trim.box(d * 0.811, 1.227, 1.215, 0.048, 0.171, 0.051, black);
  }
  return { front: 0.475, back: 0.51, tip: 0.102 };
}

function sahin(kit: FinishKit) {
  const { trim, metal, lights, tail, l, w } = kit;
  // Flat, upright 4-door body. Full-width black bumpers and wraparound rub strips.
  for (const sign of [-1, 1]) {
    trim.bezel(0, 0.424, sign * (l + 0.027), 1.75, 0.209, 0.145, 0.035, rubber);
    trim.bezel(0, 0.294, sign * (l + 0.043), 1.702, 0.115, 0.098, 0.023, black);
    metal.box(0, 0.472, sign * (l + 0.103), 1.663, 0.012, 0.011, "#899495");
    for (const d of [-1, 1]) {
      trim.box(d * 0.832, 0.421, sign * (l - 0.171), 0.111, 0.199, 0.4, rubber);
      trim.box(
        d * 0.826,
        0.302,
        sign * (l - 0.156),
        0.105,
        0.145,
        0.398,
        black,
      );
      metal.box(
        d * 0.888,
        0.468,
        sign * (l - 0.183),
        0.009,
        0.011,
        0.386,
        "#899495",
      );
    }
  }
  trim.bezel(0, 0.693, -l - 0.022, 0.796, 0.246, 0.093, 0.026, black);
  for (let i = 0; i < 5; i++)
    metal.box(0, 0.605 + 0.041 * i, -l - 0.077, 0.774, 0.015, 0.024, "#5b646a");
  trim.bezel(0, 0.694, -l - 0.087, 0.112, 0.125, 0.026, 0.017, "#0c3663");
  metal.box(0, 0.733, -l - 0.108, 0.082, 0.018, 0.006, chrome);
  metal.box(0, 0.687, -l - 0.108, 0.019, 0.084, 0.006, chrome);
  trim.bezel(0, 0.667, l + 0.045, 0.659, 0.176, 0.067, 0.011, black);
  trim.box(0, 0.844, l + 0.021, 1.46, 0.018, 0.033, rubber);
  wordmark(kit, "ŞAHİN", 0.569, 0.883, l + 0.024, 0.24, true);
  wordmark(kit, "TOFAŞ", -0.571, 0.883, l + 0.024, 0.236, true);
  exhaust(kit, -0.53, 0.199, 0.053);
  for (const d of [-1, 1]) {
    const x = d * 0.568;
    trim.bezel(d * 0.604, 0.694, -l - 0.019, 0.432, 0.243, 0.09, 0.016, black);
    lights.bezel(x, 0.696, -l - 0.071, 0.303, 0.192, 0.026, 0.014, "#e9e6d6");
    for (let i = 0; i < 10; i++)
      metal.box(
        x + d * (i - 4.5) * 0.028,
        0.696,
        -l - 0.088,
        0.007,
        0.182,
        0.006,
        "#bab9b6",
      );
    lights.bezel(
      d * 0.77,
      0.694,
      -l - 0.064,
      0.081,
      0.187,
      0.048,
      0.009,
      orange,
    );
    lights.box(d * 0.826, 0.692, -l + 0.045, 0.034, 0.164, 0.124, orange);
    trim.box(d * 0.575, 0.308, -l - 0.099, 0.242, 0.072, 0.027, gun);
    lights.box(d * 0.575, 0.307, -l - 0.118, 0.203, 0.052, 0.014, white);
    // Squared rear clusters with separate amber and reverse segments.
    trim.bezel(d * 0.589, 0.678, l + 0.023, 0.491, 0.23, 0.105, 0.024, black);
    tail.box(0.575 * d, 0.644, l + 0.087, 0.403, 0.087, 0.03, red);
    tail.box(0.737 * d, 0.692, l + 0.092, 0.081, 0.155, 0.034, darkRed);
    lights.box(0.69 * d, 0.733, l + 0.088, 0.184, 0.071, 0.025, orange);
    lights.box(0.544 * d, 0.733, l + 0.086, 0.091, 0.071, 0.028, "#e2e3de");
    tail.box(0.431 * d, 0.733, l + 0.088, 0.127, 0.071, 0.029, red);
    for (let j = 0; j < 5; j++)
      trim.box(
        0.581 * d,
        0.611 + j * 0.034,
        l + 0.114,
        0.416,
        0.004,
        0.006,
        "#4f2926",
      );
    trim.box(d * (w + 0.021), 0.57, 0, 0.043, 0.084, 1.926, black);
    metal.box(d * (w + 0.044), 0.593, 0, 0.007, 0.012, 1.924, "#a0a69c");
    trim.box(d * (w + 0.013), 0.745, 0.783, 0.028, 0.046, 0.151, black);
    lights.box(d * (w + 0.008), 0.708, -0.827, 0.03, 0.044, 0.096, orange);
  }
  return { front: 0.41, back: 0.666, tip: 0.117 };
}

function roundel(kit: FinishKit, y: number, z: number) {
  const { metal, trim, lights } = kit;
  const d = Math.sign(z);
  metal.rod([0, y, z - d * 0.029], [0, y, z], 0.055, chrome, 24);
  trim.rod([0, y, z], [0, y, z + d * 0.005], 0.051, black, 24);
  for (let i = 0; i < 4; i++)
    arc(
      lights,
      0,
      y,
      z + d * 0.008,
      0.034,
      0,
      i % 2 ? ice : "#297ccb",
      (i * Math.PI) / 2,
      ((i + 1) * Math.PI) / 2,
      7,
    );
}
function coupe(kit: FinishKit) {
  const { trim, metal, lights, tail, shell, l, w, paint } = kit;
  const grille = -l - 0.062;
  shell.bezel(0, 0.501, -l - 0.021, 1.674, 0.194, 0.109, 0.048, paint);
  trim.bezel(0, 0.473, -l - 0.061, 1.642, 0.044, 0.053, 0.021, rubber);
  shell.bezel(0, 0.211, -l - 0.059, 1.661, 0.044, 0.137, 0.016, paint);
  trim.bezel(0, 0.303, -l - 0.045, 0.975, 0.169, 0.101, 0.045, black);
  trim.bezel(0, 0.24, l + 0.019, 1.297, 0.137, 0.102, 0.043, gun);
  trim.bezel(0, 0.696, l + 0.019, 0.705, 0.192, 0.093, 0.035, rubber);
  metal.box(0, 0.802, l + 0.06, 0.66, 0.025, 0.033, "#5a6174");
  shell.bezel(0, 0.913, l - 0.036, 1.546, 0.058, 0.161, 0.028, paint);
  trim.box(0, 0.877, l + 0.046, 1.551, 0.013, 0.024, gun);
  roundel(kit, 0.848, l + 0.066);
  roundel(kit, 0.774, -l - 0.079);
  for (let i = 0; i < 3; i++)
    metal.box(
      0.444 + i * 0.026,
      0.839,
      l + 0.065,
      0.023,
      0.05,
      0.028,
      ["#0d9bff", "#293daa", "#ee3348"][i],
    );
  wordmark(kit, "M3", 0.559, 0.843, l + 0.079, 0.122);
  for (const d of [-1, 1]) {
    // Separate kidneys with their own slats and four recessed projectors.
    const x = d * 0.175;
    metal.bezel(x, 0.652, grille + 0.03, 0.333, 0.209, 0.1, 0.058, chrome);
    trim.bezel(x, 0.651, grille - 0.018, 0.302, 0.172, 0.023, 0.052, black);
    for (let i = 0; i < 8; i++)
      metal.box(
        x + (i - 3.5) * 0.031,
        0.652,
        grille - 0.032,
        0.008,
        0.143,
        0.008,
        gun,
      );
    trim.bezel(0.588 * d, 0.657, -l - 0.014, 0.482, 0.199, 0.087, 0.048, black);
    for (const shift of [0.453, 0.648])
      lens(kit, shift * d, 0.671, -l - 0.065, 0.081);
    lights.bezel(
      0.779 * d,
      0.669,
      -l - 0.049,
      0.075,
      0.123,
      0.041,
      0.022,
      "#b8c8d7",
    );
    lights.box(d * 0.569, 0.569, -l - 0.079, 0.383, 0.014, 0.021, "#c3dbff");
    trim.bezel(0.666 * d, 0.299, -l - 0.026, 0.291, 0.138, 0.109, 0.045, gun);
    lens(kit, 0.681 * d, 0.303, -l - 0.087, 0.054, false);
    shell.rod(
      [0.347 * d, 0.804, -l + 0.071],
      [0.197 * d, 0.976, -1.016],
      0.012,
      paint,
      8,
    );
    // Fender vents, narrow door mouldings and the characteristic rear kick.
    trim.box(d * (w + 0.005), 0.693, -0.791, 0.03, 0.143, 0.303, black);
    for (let i = 0; i < 3; i++)
      metal.box(
        d * (w + 0.021),
        0.649 + 0.045 * i,
        -0.791,
        0.018,
        0.012,
        0.265,
        chrome,
      );
    trim.box(d * (w + 0.016), 0.522, 0, 0.026, 0.04, 1.968, rubber);
    trim.rod(
      [d * (w * 0.926), 0.961, 1.15],
      [d * (w * 0.936), 0.965, 0.866],
      0.026,
      black,
      8,
    );
    trim.rod(
      [d * (w * 0.936), 0.965, 0.866],
      [d * (w * 0.856), 1.124, 1.079],
      0.023,
      black,
      8,
    );
    // L-shaped tail lamps and twin centre exhausts on each side.
    trim.bezel(0.62 * d, 0.744, l + 0.016, 0.451, 0.205, 0.088, 0.044, darkRed);
    tail.bezel(0.62 * d, 0.694, l + 0.066, 0.41, 0.075, 0.032, 0.022, red);
    lights.bezel(
      0.63 * d,
      0.786,
      l + 0.064,
      0.394,
      0.067,
      0.031,
      0.023,
      "#dde6e5",
    );
    tail.bezel(0.427 * d, 0.745, l + 0.07, 0.098, 0.149, 0.026, 0.025, red);
    tail.bezel(0.615 * d, 0.836, l + 0.06, 0.403, 0.021, 0.038, 0.009, red);
    trim.box(d * 0.689, 0.47, l + 0.066, 0.296, 0.042, 0.029, rubber);
    tail.box(d * 0.65, 0.348, l + 0.064, 0.127, 0.036, 0.024, red);
    for (const step of [0.191, 0.319]) exhaust(kit, step * d, 0.215, 0.053);
  }
  return { front: 0.454, back: 0.692, tip: 0.096 };
}

function star(kit: FinishKit, x: number, y: number, z: number, r: number) {
  const { metal } = kit;
  arc(metal, x, y, z, r, 0.906 * r, chrome);
  const pt = (a: number, f: number): XYZ => [
    x + r * f * Math.cos(a),
    y + r * f * Math.sin(a),
    z,
  ];
  for (let i = 0; i < 3; i++) {
    const a = Math.PI / 2 + (i * Math.PI * 2) / 3;
    metal.triangle(
      pt(a, 0.985),
      pt(a + Math.PI / 3, 0.204),
      [x, y, z + 0.008 * Math.sign(z)],
      chrome,
    );
    metal.triangle(
      pt(a, 0.985),
      pt(a - Math.PI / 3, 0.204),
      [x, y, z + 0.008 * Math.sign(z)],
      "#a3b0c5",
    );
  }
}
function wagon(kit: FinishKit) {
  const { trim, shell, metal, lights, tail, l, w, paint } = kit;
  // Tall upright bonnet, slatted grille, round headlamps and raised indicators.
  trim.bezel(0, 1.013, -l - 0.038, 1.069, 0.441, 0.116, 0.056, black);
  for (let i = -7; i <= 7; i++)
    metal.box(i * 0.067, 1.006, -l - 0.103, 0.026, 0.386, 0.035, "#8e98a5");
  trim.rod([0, 1.022, -l - 0.116], [0, 1.022, -l - 0.134], 0.207, black, 32);
  star(kit, 0, 1.022, -l - 0.137, 0.195);
  shell.bezel(0, 1.279, -1.656, 1.136, 0.113, 1.382, 0.039, paint);
  trim.bezel(0, 0.556, -l - 0.06, 1.916, 0.39, 0.193, 0.062, rubber);
  trim.bezel(0, 0.568, -l - 0.151, 0.92, 0.268, 0.094, 0.049, black);
  for (let i = 0; i < 4; i++)
    metal.box(0, 0.46 + 0.062 * i, -l - 0.204, 0.873, 0.014, 0.025, gun);
  metal.box(0, 0.339, -l - 0.13, 1.544, 0.052, 0.151, "#969ea5");
  trim.bezel(0, 0.509, l + 0.044, 1.867, 0.227, 0.233, 0.049, rubber);
  trim.bezel(0, 0.531, l + 0.145, 0.669, 0.172, 0.053, 0.027, black);
  // Full-size external spare with a polished perimeter and solid cover.
  trim.rod([0, 1.15, l - 0.026], [0, 1.15, l + 0.235], 0.432, black, 48);
  metal.rod(
    [0, 1.15, l + 0.021],
    [0, 1.15, l + 0.245],
    0.439,
    chrome,
    48,
    0.43,
  );
  shell.rod(
    [0, 1.15, l + 0.244],
    [0, 1.15, l + 0.287],
    0.423,
    paint,
    48,
    0.388,
  );
  trim.rod([0, 1.15, l + 0.287], [0, 1.15, l + 0.293], 0.379, rubber, 48);
  shell.rod([0, 1.15, l + 0.294], [0, 1.15, l + 0.306], 0.353, paint, 48);
  star(kit, 0, 1.15, l + 0.311, 0.146);
  wordmark(kit, "G 63", -0.672, 1.127, l + 0.074, 0.234);
  wordmark(kit, "AMG", 0.662, 1.127, l + 0.074, 0.227);
  for (const d of [-1, 1]) {
    const x = 0.741 * d;
    shell.bezel(x, 1.023, -l - 0.016, 0.399, 0.395, 0.131, 0.043, paint);
    // Wrap the bumper under each wheel arch.
    trim.box(d * 0.927, 0.51, -l + 0.117, 0.132, 0.286, 0.493, rubber);
    trim.box(d * 0.937, 0.531, l - 0.122, 0.118, 0.219, 0.497, rubber);
    shell.box(d * (w + 0.032), 0.947, 0, 0.083, 0.076, 1.939, paint);
    lens(kit, x, 1.023, -l - 0.095, 0.159);
    trim.bezel(x, 0.568, -l - 0.147, 0.336, 0.25, 0.075, 0.04, black);
    for (let i = 0; i < 3; i++)
      metal.box(x, 0.499 + i * 0.068, -l - 0.193, 0.282, 0.02, 0.012, gun);
    trim.box(x, 1.291, -l + 0.19, 0.209, 0.049, 0.137, black);
    lights.bezel(x, 1.334, -l + 0.19, 0.177, 0.049, 0.101, 0.023, "#ffc666");
    trim.bezel(x, 0.741, l + 0.058, 0.356, 0.146, 0.125, 0.034, black);
    tail.bezel(x, 0.756, l + 0.123, 0.31, 0.081, 0.019, 0.026, red);
    lights.box(x, 0.709, l + 0.127, 0.241, 0.021, 0.022, "#ffd7b2");
    metal.box(x, 0.877, l + 0.079, 0.134, 0.036, 0.028, gun);
    // Ladder-frame running boards, exposed hinges and side-exit pipes.
    metal.box(d * (w + 0.081), 0.292, -0.024, 0.223, 0.083, 2.014, chrome);
    trim.box(d * (w + 0.081), 0.342, -0.024, 0.198, 0.028, 2.014, rubber);
    trim.box(d * (w + 0.051), 1.019, 0, 0.09, 0.077, 4.465, black);
    metal.box(d * (w + 0.102), 1.019, 0, 0.028, 0.022, 4.422, gun);
    for (const z of [-0.933, 0.124])
      for (const h of [0.58, 1.126]) {
        shell.box(d * (w + 0.032), h, z, 0.073, 0.079, 0.116, paint);
        metal.rod(
          [d * (w + 0.085), h - 0.042, z],
          [d * (w + 0.085), h + 0.042, z],
          0.016,
          gun,
          7,
        );
      }
    for (const z of [0.57, 0.719]) {
      metal.rod(
        [d * w, 0.219, z],
        [d * (w + 0.196), 0.219, z],
        0.067,
        chrome,
        16,
      );
      trim.rod(
        [d * (w + 0.196), 0.219, z],
        [d * (w + 0.2), 0.219, z],
        0.051,
        black,
        16,
      );
    }
    for (const z of [-1.439, 1.436]) {
      shell.box(d * (w + 0.026), 0.937, z, 0.179, 0.133, 0.85, paint);
      for (const j of [-1, 1])
        shell.rod(
          [d * (w + 0.089), 0.935, z + 0.391 * j],
          [d * (w + 0.089), 0.46, z + 0.562 * j],
          0.059,
          paint,
          6,
        );
    }
  }
  return { front: 0.594, back: 0.528, tip: 0.224 };
}

export function fitBody(kit: FinishKit) {
  switch (kit.id) {
    case "ada":
      return swift(kit);
    case "aile":
      return sahin(kit);
    case "gecit":
      return coupe(kit);
    case "mesarya":
      return wagon(kit);
    default:
      throw Error("No street body");
  }
}
