import { Group } from "three";
import { Parts, type XYZ } from "./geometry";
import type { Obstacle } from "../game";
import { shadowPatch, type Finishes } from "./vehicles";

// Roadside and passing cars need far fewer polygons than the player's.
// Each style has its own silhouette, glazing, lamps and wheelbase.
type Style = "compact" | "saloon" | "coupe" | "utility";
const profiles = {
  // half width, belt, roof, windscreen foot, roof ends, rear glass foot, tyres
  compact: [0.867, 1.02, 1.49, -1.03, -0.285, 1.05, 1.835, 0.321],
  saloon: [0.837, 0.95, 1.396, -0.924, -0.418, 0.812, 1.372, 0.305],
  coupe: [0.91, 0.936, 1.335, -1.016, -0.17, 0.711, 1.36, 0.333],
  utility: [0.938, 1.264, 1.923, -0.987, -0.754, 1.756, 1.891, 0.394],
} satisfies Record<Style, number[]>;
export const styles = Object.keys(profiles) as Style[];
const glass = "#25323f",
  rubber = "#141822",
  bright = "#fdf7d5",
  chrome = "#beccd2",
  dark = "#252832";
export function commuter(finish: Finishes, style: Style, parked?: string) {
  const model = new Group(),
    shell = new Parts(),
    detail = new Parts(),
    light = new Parts();
  const [w, belt, h, foot, a, b, end, r] = profiles[style];
  const boxy = style === "utility",
    classic = style === "saloon",
    sport = style === "coupe",
    hatch = style === "compact";
  const l = boxy ? 1.984 : 2.065,
    roofW = w * (boxy ? 0.921 : sport ? 0.783 : 0.826),
    paint = parked ?? "#ffffff";
  const bumper = boxy ? 0.334 : 0.226;
  const trim = parked ? shell : detail,
    lamps = parked ? shell : light;
  shell.grid(
    [-l, -l + 0.155, -1.3, -0.69, 0.41, 1.36, l - 0.148, l].map((z) => {
      const v = Math.abs(z / l),
        side = w * (1 - (classic || boxy ? 0.044 : 0.117) * v ** 12);
      const u =
        belt -
        (z < 0
          ? (boxy ? 0.017 : classic ? 0.055 : 0.175) * v ** 4
          : 0.04 * v ** 3);
      return [
        [-side * 0.939, bumper, z],
        [-side, u - 0.124, z],
        [-side * 0.921, u, z],
        [0, u + 0.03, z],
        [side * 0.921, u, z],
        [side, u - 0.124, z],
        [side * 0.939, bumper, z],
      ] as XYZ[];
    }),
    paint,
  );
  shell.bezel(
    0,
    h - 0.045,
    (a + b) / 2,
    roofW * 2.024,
    0.08,
    b - a + 0.069,
    0.036,
    paint,
  );
  for (const d of [-1, 1]) {
    const s = w * 0.916 * d,
      top = d * roofW;
    trim.quad(
      [s, belt - 0.015, foot],
      [top, h - 0.051, a],
      [top, h - 0.051, b],
      [s, belt - 0.015, end],
      glass,
    );
    for (const [base, up] of [
      [foot, a],
      [end, b],
      [sport ? 0.52 : 0.097, sport ? 0.52 : 0.165],
    ])
      shell.rod(
        [s, belt - 0.052, base],
        [top, h - 0.034, up],
        base === end ? 0.081 : 0.041,
        paint,
        6,
      );
    if (boxy) trim.box(s, 1.52, 1.069, 0.087, 0.555, 0.064, dark);
    trim.box(
      d * (w + 0.062),
      belt + 0.061,
      foot + 0.085,
      0.217,
      0.121,
      0.18,
      dark,
    );
    trim.box(d * (w - 0.022), belt - 0.152, 0.016, 0.042, 0.04, 0.174, rubber);
    trim.box(d * (w - 0.003), bumper + 0.099, 0, 0.04, 0.074, 3.72, dark);
    const axle = boxy ? 1.25 : classic ? 1.201 : 1.306;
    for (const z of [-axle, axle]) {
      const node = (x: number): XYZ => [d * (w + x), r, z];
      trim.rod(node(-0.22), node(0.022), r, rubber, 14);
      trim.rod(node(0.023), node(0.034), r * 0.64, chrome, 12);
      trim.rod(node(0.035), node(0.041), r * 0.46, dark, 10);
      trim.rod(node(0.042), node(0.046), r * 0.285, chrome, 6);
    }
    // Windscreens and full-width bumpers.
    const far = d > 0,
      z = d * l;
    const f = far ? end : foot,
      t = far ? b : a;
    trim.quad(
      [-w * 0.911, belt, f],
      [w * 0.911, belt, f],
      [roofW, h - 0.049, t],
      [-roofW, h - 0.049, t],
      "#273748",
    );
    shell.bezel(
      0,
      (belt + bumper) / 2 - 0.039,
      z - d * 0.04,
      w * (classic || boxy ? 1.87 : 1.703),
      belt - bumper - (far ? 0.02 : boxy ? 0.01 : classic ? 0.051 : 0.154),
      0.113,
      0.06,
      paint,
    );
    trim.box(
      0,
      bumper + 0.054,
      z,
      w * 1.826,
      0.127,
      0.102,
      classic || boxy ? rubber : dark,
    );
    trim.box(
      0,
      far ? 0.561 : 0.471,
      z + d * 0.057,
      0.478,
      0.117,
      0.014,
      far && classic ? "#fed762" : "#f6f4e6",
    );
    trim.box(0, far ? 0.561 : 0.471, z + d * 0.066, 0.338, 0.029, 0.009, dark);
    const backX =
        d * w * (hatch ? 0.766 : classic ? 0.68 : boxy ? 0.724 : 0.69),
      tailHeight = boxy ? 0.51 : hatch ? 0.843 : classic ? 0.799 : 0.761;
    trim.box(
      backX,
      tailHeight,
      l + 0.037,
      hatch ? 0.308 : 0.461,
      hatch ? 0.347 : 0.18,
      0.053,
      rubber,
    );
    lamps.box(
      backX,
      tailHeight,
      l + 0.067,
      hatch ? 0.231 : 0.409,
      hatch ? 0.261 : 0.145,
      0.019,
      "#e62a36",
    );
    lamps.box(
      backX,
      tailHeight + 0.032,
      l + 0.081,
      hatch ? 0.178 : 0.321,
      0.028,
      0.013,
      "#ffccb6",
    );
    if (boxy || sport) {
      for (const j of sport ? [0.483, 0.668] : [0.643]) {
        trim.rod(
          [d * j, 0.764, -l],
          [d * j, 0.764, -l - 0.052],
          sport ? 0.105 : 0.157,
          dark,
          12,
        );
        lamps.rod(
          [d * j, 0.764, -l - 0.053],
          [d * j, 0.764, -l - 0.061],
          sport ? 0.077 : 0.117,
          bright,
          12,
        );
      }
    } else {
      trim.box(0.598 * d, 0.729, -l - 0.046, 0.398, 0.203, 0.095, rubber);
      lamps.box(0.598 * d, 0.729, -l - 0.098, 0.328, 0.153, 0.014, bright);
      if (!classic)
        lamps.rod(
          [0.461 * d, 0.752, -l - 0.097],
          [0.733 * d, 0.876, -l - 0.062],
          0.039,
          bright,
        );
    }
    if (boxy)
      lamps.box(d * 0.698, 1.273, -1.831, 0.136, 0.089, 0.18, "#ffbd53");
  }
  // A dark hatch spoiler, chrome saloon strip and spare cover help
  // distinguish the silhouettes long before the brake lights are close.
  if (hatch)
    trim.box(0, h - 0.033, b + 0.052, roofW * 2.153, 0.066, 0.242, rubber);
  if (!boxy) {
    trim.box(
      0,
      belt - 0.066,
      l + 0.014,
      w * 1.602,
      0.031,
      0.053,
      classic ? chrome : dark,
    );
    trim.box(0, 0.489, l + 0.05, 0.603, 0.038, 0.036, dark);
    trim.rod(
      [0, belt - 0.156, l + 0.046],
      [0, belt - 0.156, l + 0.059],
      0.049,
      chrome,
      8,
    );
    for (const sign of sport ? [-1, 1] : [-1]) {
      const x = sign * w * 0.608;
      trim.rod([x, 0.241, l + 0.01], [x, 0.241, l + 0.13], 0.059, chrome, 10);
      trim.rod([x, 0.241, l + 0.13], [x, 0.241, l + 0.136], 0.043, rubber, 10);
    }
  }
  if (boxy) {
    trim.rod([0, 1.02, l + 0.03], [0, 1.02, l + 0.247], 0.386, rubber, 20);
    trim.rod([0, 1.02, l + 0.248], [0, 1.02, l + 0.254], 0.331, chrome, 18);
    trim.rod([0, 1.02, l + 0.255], [0, 1.02, l + 0.26], 0.317, dark, 18);
    trim.box(0, 0.49, l + 0.057, 0.512, 0.111, 0.026, bright);
  }
  trim.box(0, 0.719, -l - 0.034, sport ? 0.609 : 0.796, 0.229, 0.064, rubber);
  if (sport) trim.box(0, 0.719, -l - 0.077, 0.034, 0.266, 0.024, chrome);
  else if (boxy)
    for (let i = -4; i <= 4; i++)
      trim.box(0.073 * i, 0.729, -l - 0.076, 0.019, 0.233, 0.025, chrome);
  else
    for (let i = -1; i <= 1; i++)
      trim.box(0, 0.712 + i * 0.049, -l - 0.076, 0.702, 0.014, 0.025, chrome);
  const tint = parked ? finish.matte : finish.matte.clone();
  shell.attach(model, tint, !parked);
  shadowPatch(model, finish, 3.4, 5.94);
  if (!parked) {
    detail.attach(model, finish.matte);
    light.attach(model, finish.lamps, false);
  }
  const signals = new Parts();
  if (!parked) {
    signals.box(
      0.672,
      boxy ? 0.514 : hatch ? 0.844 : 0.795,
      l + 0.092,
      0.193,
      0.082,
      0.047,
      "#ffa10c",
    );
    signals.box(
      w + 0.067,
      belt + 0.077,
      foot + 0.162,
      0.176,
      0.04,
      0.068,
      "#ffac0b",
    );
  }
  const blink = parked ? undefined : signals.attach(model, finish.lamps, false);
  return {
    model,
    tick(o: Obstacle, time: number, reduced: boolean) {
      if (!blink) return;
      tint.color.set(o.color || "#ece3cb");
      const direction = o.target === 1 ? -1 : 1;
      const merging =
        (o.signal ?? 0) > 0 || (o.target !== undefined && o.lane !== o.target);
      blink.visible = merging && (reduced || time % 0.56 < 0.29);
      blink.scale.x = direction;
      if (merging && o.signal === 0) model.rotation.y -= 0.061 * direction;
    },
  };
}
