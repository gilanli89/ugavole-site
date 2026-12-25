import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  type Scene,
  DoubleSide,
} from "three";
import type { Effects } from "./effects";
import { Parts, place, type XYZ } from "./geometry";
import { commuter, styles } from "./commuters";
import { obstacleMetres, reservation, roadX } from "./track";
import { plateArt, shadowPatch, type Finishes } from "./vehicles";
import type { GameState, Obstacle } from "../game";

const black = "#131620",
  silver = "#b7bbbe";

export function traffic(finish: Finishes, wrong: boolean) {
  const car = new Group(),
    body = new Parts(),
    metal = new Parts(),
    lights = new Parts(),
    signals = new Parts();
  shadowPatch(car, finish, 3.33, 5.83);
  // Smaller, low-polygon silhouette for the vehicles in traffic.
  const profile = [
    [-2.074, 0.723, 0.78],
    [-1.922, 0.878, 0.889],
    [-1.325, 0.914, 0.979],
    [-0.97, 0.919, 0.983],
    [0, 0.928, 0.979],
    [0.86, 0.917, 0.979],
    [1.51, 0.921, 0.985],
    [1.915, 0.902, 0.952],
    [2.073, 0.78, 0.89],
  ];
  body.grid(
    profile.map(([z, x, h]): XYZ[] => [
      [-x + 0.04, 0.247, z],
      [-x, 0.384, z],
      [-x, 0.825 * h, z],
      [-0.928 * x, h - 0.032, z],
      [-x * 0.776, h, z],
      [0, h + 0.012, z],
      [x * 0.776, h, z],
      [0.928 * x, h - 0.032, z],
      [x, 0.825 * h, z],
      [x, 0.384, z],
      [x - 0.04, 0.247, z],
    ]),
    "white",
  );
  body.bezel(0, 0.51, -2.019, 1.449, 0.548, 0.119, 0.067, "#f6f6fa");
  body.bezel(0, 0.566, 2.016, 1.546, 0.635, 0.127, 0.066, "#eeeeee");
  body.bezel(0, 1.452, 0.164, 1.493, 0.108, 1.667, 0.054, "white");
  metal.box(0, 0.237, 0, 1.743, 0.126, 3.78, black);
  metal.box(0, 0.45, 0, 1.617, 0.38, 3.954, black);
  for (const side of [-1, 1]) {
    const x = side * 0.89;
    metal.quad(
      [x, 0.936, -1.285],
      [side * 0.73, 1.432, -0.644],
      [side * 0.73, 1.432, 0.978],
      [x, 0.936, 1.52],
      "#243641",
    );
    for (const [foot, top] of [
      [-1.285, -0.64],
      [0.21, 0.21],
      [1.52, 0.978],
    ]) {
      body.rod([x, 0.943, foot], [side * 0.73, 1.43, top], 0.045, "#ebebee", 6);
    }
    metal.box(x, 0.968, -0.88, 0.263, 0.108, 0.18, black);
    metal.box(side * 0.931, 0.759, -0.012, 0.026, 0.035, 0.15, black);
    metal.box(side * 0.931, 0.759, 0.728, 0.026, 0.035, 0.15, black);
    metal.box(side * 0.902, 0.912, 0.088, 0.028, 0.026, 2.73, black);
    for (const z of [-1.29, 1.245]) {
      metal.rod(
        [side * 0.754, 0.34, z],
        [side * 0.937, 0.34, z],
        0.35,
        black,
        16,
      );
      metal.rod(
        [side * 0.905, 0.353, z],
        [side * 0.929, 0.353, z],
        0.382,
        black,
        16,
      );
      metal.rod(
        [side * 0.941, 0.34, z],
        [side * 0.951, 0.34, z],
        0.215,
        silver,
        12,
      );
      metal.rod(
        [side * 0.952, 0.34, z],
        [side * 0.962, 0.34, z],
        0.134,
        "#59606a",
        8,
      );
    }
    metal.box(side * 0.567, 0.754, 2.06, 0.489, 0.166, 0.097, black);
    lights.box(side * 0.572, 0.784, 2.117, 0.406, 0.067, 0.027, "#ff2539");
    lights.box(side * 0.62, 0.715, 2.117, 0.322, 0.028, 0.027, "#fb1541");
    metal.box(side * 0.584, 0.703, -2.043, 0.474, 0.172, 0.106, black);
    lights.box(side * 0.584, 0.709, -2.105, 0.389, 0.09, 0.037, "#fff7dd");
    lights.box(side * 0.588, 0.433, -2.093, 0.193, 0.042, 0.037, "#fff8cc");
    if (side === 1)
      signals.box(0.716, 0.794, 2.139, 0.198, 0.081, 0.051, "#ff9f0a");
    if (side === 1)
      signals.box(0.917, 0.903, -0.844, 0.04, 0.048, 0.105, "#ffae10");
  }
  for (const [base, roof] of [
    [-1.285, -0.64],
    [1.52, 0.978],
  ]) {
    metal.quad(
      [-0.89, 0.931, base],
      [0.89, 0.931, base],
      [0.73, 1.43, roof],
      [-0.73, 1.43, roof],
      "#294354",
    );
  }
  metal.box(0, 0.308, 2.046, 1.62, 0.109, 0.124, black);
  metal.box(0, 0.697, -2.079, 0.683, 0.18, 0.088, black);
  for (let i = 0; i < 3; i++)
    metal.box(0, 0.641 + 0.052 * i, -2.128, 0.61, 0.012, 0.017, silver);
  metal.box(0, 0.34, -2.077, 1.488, 0.093, 0.069, black);
  metal.box(0, 0.588, 2.074, 0.637, 0.18, 0.038, black);
  metal.box(0, 0.589, 2.103, 0.532, 0.111, 0.029, "#eeeae2");
  metal.box(0, 0.934, 1.558, 1.526, 0.037, 0.063, black);
  lights.box(0, 1.399, 1.051, 0.376, 0.037, 0.052, "#c51c38");
  lights.box(0.513, 0.424, 2.11, 0.167, 0.041, 0.027, "#b01637");
  lights.box(-0.513, 0.424, 2.11, 0.167, 0.041, 0.027, "#b01637");
  const color = finish.matte.clone();
  body.attach(car, color);
  metal.attach(car, finish.matte);
  lights.attach(car, finish.lamps, false);
  const blink = signals.attach(car, finish.lamps, false);
  const flashing = new Parts();
  for (const d of [-1, 1])
    flashing.box(d * 0.584, 0.715, -2.123, 0.475, 0.205, 0.039, "#ffffff");
  const beam = flashing.attach(car, finish.lamps, false);
  const plates = wrong
    ? ["34 TR 404", "06 YOL 06"].map((label) => {
        const sign = new Mesh(
          new PlaneGeometry(0.721, 0.159),
          new MeshBasicMaterial({ map: plateArt(label) }),
        );
        sign.position.set(0, 0.52, -2.133);
        sign.rotation.y = Math.PI;
        car.add(sign);
        return sign;
      })
    : [];
  return {
    model: car,
    tick(o: Obstacle, time: number, reduced: boolean) {
      color.color.set(o.color || "#ece2ca");
      const merging =
        (o.signal || 0) > 0 || (o.target !== undefined && o.target !== o.lane);
      blink.visible = merging && (reduced || time % 0.56 < 0.29);
      blink.scale.x = o.target === 1 ? -1 : 1;
      beam.visible =
        Boolean(o.flash || wrong) && (reduced || time % 0.61 < 0.28);
      if (merging && o.signal === 0)
        car.rotation.y += (o.target === 1 ? 1 : -1) * 0.061;
      for (const plate of plates) plate.visible = false;
      if (wrong) plates[o.plate === "34 TR 404" ? 0 : 1].visible = true;
    },
  };
}

function pothole(finish: Finishes) {
  const model = new Group(),
    rock = new Parts(),
    paint = new Parts();
  const edge = (i: number, r: number, h: number): XYZ => {
    const a = (i * Math.PI) / 12,
      scale = r * (1 + Math.sin(5 * a) * 0.086 + Math.cos(9 * a) * 0.061);
    return [Math.cos(a) * scale * 1.22, h, Math.sin(a) * scale * 0.91];
  };
  for (let i = 0; i < 24; i++) {
    const n = i + 1,
      lip = 0.067 + Math.cos(i * 3.3) * 0.031;
    rock.triangle(
      [0, 0.026, 0],
      edge(i, 0.74, 0.029),
      edge(n, 0.74, 0.029),
      "#080911",
    );
    rock.quad(
      edge(i, 0.735, 0.03),
      edge(n, 0.735, 0.03),
      edge(n, 0.89, lip),
      edge(i, 0.89, lip),
      i % 3 === 0 ? "#352320" : "#1e1512",
    );
    rock.quad(
      edge(i, 0.89, lip),
      edge(n, 0.89, lip),
      edge(n, 1, 0.015),
      edge(i, 1, 0.015),
      i % 3 ? "#976348" : "#d6954a",
    );
    if (i % 3 !== 0)
      paint.quad(
        edge(i, 1.052, 0.029),
        edge(n, 1.052, 0.029),
        edge(n, 1.158, 0.029),
        edge(i, 1.158, 0.029),
        "#ffac1f",
      );
    if (i % 2 === 0) {
      const [x, , z] = edge(i, 1.04, 0.05);
      rock.lump(
        x,
        0.05,
        z,
        0.135,
        0.13,
        0.119,
        i % 3 ? "#644337" : "#ab7a54",
        4,
      );
    }
  }
  rock.attach(model, finish.matte, false);
  paint.attach(model, finish.lamps, false);
  return { model };
}

export function barricade(finish: Finishes) {
  const model = new Group(),
    steel = new Parts(),
    board = new Parts();
  shadowPatch(model, finish, 3.14, 1.23);
  for (const d of [-1, 1]) {
    steel.box(d * 0.88, 0.55, 0, 0.126, 1.1, 0.13, "#53616e");
    steel.box(d * 0.88, 0.076, 0, 0.38, 0.152, 0.76, black);
    steel.box(d * 0.88, 1.177, 0, 0.202, 0.159, 0.202, black);
    board.rod(
      [d * 0.88, 1.238, 0],
      [d * 0.88, 1.389, 0],
      0.094,
      "#ffad00",
      8,
      0.084,
    );
  }
  for (const y of [0.478, 0.914]) {
    steel.box(0, y, 0, 2.56, 0.28, 0.173, "#fff6e7");
    for (let i = -3; i <= 2; i++) {
      const x = i * 0.4;
      board.quad(
        [x, y - 0.139, 0.089],
        [x + 0.215, y - 0.139, 0.089],
        [x + 0.368, y + 0.139, 0.089],
        [x + 0.154, y + 0.139, 0.089],
        "#e63124",
      );
    }
  }
  steel.attach(model, finish.matte);
  board.attach(model, finish.lamps, false);
  return { model };
}

function repair(finish: Finishes) {
  const model = new Group(),
    pack = new Parts(),
    art = new Parts();
  shadowPatch(model, finish, 1.96, 1.54);
  pack.box(0, 0, 0, 1.026, 0.851, 0.455, "#00c377");
  pack.box(0, 0.457, 0, 0.41, 0.107, 0.13, "#19382f");
  art.box(0, 0, 0, 0.61, 0.199, 0.498, "white");
  art.box(0, 0, 0, 0.199, 0.609, 0.498, "white");
  const item = pack.attach(model, finish.matte),
    cross = art.attach(model, finish.lamps, false);
  const ring = new Parts();
  for (let i = 0; i < 32; i++) {
    const edge = (j: number, r: number): XYZ => [
      Math.cos((j * Math.PI) / 16) * r,
      0.039,
      Math.sin((j * Math.PI) / 16) * r,
    ];
    ring.quad(
      edge(i, 0.83),
      edge(i, 0.92),
      edge(i + 1, 0.92),
      edge(i + 1, 0.83),
      "#40ffac",
    );
  }
  ring.attach(model, finish.lamps, false);
  return {
    model,
    tick(_: Obstacle, t: number, reduced: boolean) {
      item.position.y = cross.position.y =
        0.878 + (reduced ? 0 : 0.112 * Math.sin(t * 4.61));
      item.rotation.y = cross.rotation.y = reduced
        ? 0
        : 0.236 * Math.sin(t * 2.3);
    },
  };
}

function marker() {
  const group = new Group(),
    shape = new Parts();
  for (const side of [-1, 1]) {
    shape.quad(
      [0, 0, 0],
      [side * 0.435, 0.318, 0],
      [side * 0.435, 0.542, 0],
      [0, 0.221, 0],
      "white",
    );
    shape.quad(
      [0, -0.073, -0.003],
      [side * 0.488, 0.274, -0.003],
      [side * 0.488, 0.657, -0.003],
      [0, 0.287, -0.003],
      "#272029",
    );
  }
  const m = new MeshBasicMaterial({
    vertexColors: true,
    side: DoubleSide,
    transparent: true,
    depthWrite: true,
  });
  shape.attach(group, m, false);
  return { group, m };
}

type Instance = {
  model: Group;
  tick?: (o: Obstacle, time: number, reduced: boolean) => void;
};
export function makeObstacles(
  scene: Scene,
  finish: Finishes,
  effects: Effects,
) {
  const pool = new Map<string, Instance[]>(),
    used = new Map<string, number>();
  const arrows: ReturnType<typeof marker>[] = [];
  const factories: Record<Obstacle["type"], () => Instance> = {
    hole: () => pothole(finish),
    barrier: () => barricade(finish),
    repair: () => repair(finish),
    traffic: () => traffic(finish, false),
    oncoming: () => traffic(finish, false),
    wrongway: () => traffic(finish, true),
  };
  function rent(type: Obstacle["type"], id = 0) {
    const style =
      type === "traffic" || type === "oncoming"
        ? styles[id % (styles.length + 1)]
        : undefined;
    const key = style ?? type;
    const list = pool.get(key) || [];
    const count = used.get(key) || 0;
    used.set(key, count + 1);
    if (count === list.length) {
      const entry = style ? commuter(finish, style) : factories[type]();
      list.push(entry);
      pool.set(key, list);
      scene.add(entry.model);
    }
    return list[count];
  }
  // Prepare all common materials before the start, reuse them across runs.
  for (const type of Object.keys(factories) as Obstacle["type"][]) rent(type);
  for (let i = 1; i <= styles.length; i++) rent("traffic", i);
  const struck = new Set<number>();
  let previous = 0;
  return (s: number, state: GameState, reduced: boolean) => {
    if (s < previous || state.status === "ready") struck.clear();
    previous = s;
    used.clear();
    for (const list of pool.values())
      for (const { model } of list) model.visible = false;
    for (const a of arrows) a.group.visible = false;
    if (state.status === "won") return;
    let nextArrow = 0;
    for (const o of state.objects) {
      const dist = obstacleMetres(o);
      if (dist < -9 || struck.has(o.id)) continue;
      const gap = Math.abs(roadX(state.visualLane) - roadX(o.lane));
      if (o.done && gap < 1.58 && o.type !== "oncoming" && o.type !== "hole") {
        struck.add(o.id);
        continue;
      }
      const instance = rent(o.type, o.id);
      instance.model.visible = true;
      place(
        instance.model,
        s + dist,
        roadX(o.lane) + (o.type === "oncoming" ? reservation(s + dist) : 0),
        0,
        o.type === "oncoming" || o.type === "wrongway",
      );
      instance.tick?.(o, state.elapsed, reduced);
      if (
        o.type === "traffic" ||
        o.type === "wrongway" ||
        o.type === "oncoming"
      )
        effects.traffic(instance.model, o.type !== "traffic");
      if (
        !o.done &&
        dist > 7 &&
        o.type !== "oncoming" &&
        o.type !== "traffic"
      ) {
        if (nextArrow >= arrows.length) {
          const a = marker();
          scene.add(a.group);
          arrows.push(a);
        }
        const { group, m } = arrows[nextArrow++];
        group.visible = true;
        group.scale.setScalar(Math.min(2.38, 0.85 + dist * 0.023));
        m.color.set(
          o.type === "repair"
            ? "#53ffcb"
            : o.type === "wrongway"
              ? "#ff644f"
              : "#ffbf24",
        );
        m.opacity = Math.min(1, (dist - 7) / 9, Math.max(0, (93 - dist) / 10));
        place(group, s + dist, roadX(o.lane), o.type === "hole" ? 0.47 : 1.88);
      }
    }
  };
}
