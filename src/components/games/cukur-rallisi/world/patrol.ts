import {
  AdditiveBlending,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  type Scene,
} from "three";
import { LEAVE, WALK, type GameState } from "../game";
import { painted, Parts, place } from "./geometry";
import { decal, makeOfficer, markings } from "./officer";
import { traffic } from "./obstacles";
import { handoff } from "./cabin";
import { METRES, roadX } from "./track";
import type { Finishes } from "./vehicles";
import type { Effects } from "./effects";

const navy = "#122853",
  black = "#141521",
  silver = "#959faf";
const ease = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

function tripod(f: Finishes) {
  const group = new Group(),
    p = new Parts();
  for (let i = 0; i < 3; i++) {
    const a = (2 * i * Math.PI) / 3;
    p.rod(
      [0, 1.25, 0],
      [0.55 * Math.sin(a), 0.011, 0.55 * Math.cos(a)],
      0.023,
      silver,
      8,
    );
  }
  p.box(0, 1.264, 0, 0.187, 0.11, 0.206, black);
  p.bezel(0, 1.429, 0, 0.295, 0.251, 0.423, 0.03, navy);
  p.rod([0, 1.435, 0.201], [0, 1.435, 0.257], 0.097, black, 18);
  p.rod([0, 1.435, 0.257], [0, 1.435, 0.259], 0.071, "#4d76a6", 18);
  p.box(0.125, 1.497, 0.214, 0.018, 0.025, 0.01, "#ed1c41");
  p.attach(group, f.matte);
  return group;
}
function squad(f: Finishes, marks: ReturnType<typeof markings>) {
  const car = traffic(f, false);
  car.tick(
    { type: "traffic", color: "#f3f6fa", lane: 0, speed: 0, id: 0, z: 0 },
    0,
    true,
  );
  const body = car.model;
  const p = new Parts();
  p.box(0, 1.57, 0.048, 1.35, 0.097, 0.32, black);
  p.box(0, 1.663, 0.05, 0.507, 0.104, 0.294, "#e3ebfd");
  p.rod([-0.4, 1.483, -0.47], [-0.454, 2.15, -0.22], 0.013, black);
  const bars = [-1, 1].map((d) => {
    const x = d * 0.48;
    const color = d === 1 ? "#125aff" : "#ff142a";
    p.bezel(x, 1.663, 0.05, 0.536, 0.109, 0.295, 0.035, color);
    p.box(d * 0.925, 0.704, 0.013, 0.021, 0.198, 2.265, navy);
    p.box(d * 0.925, 0.548, 0.013, 0.019, 0.039, 2.268, "#0986d4");
    decal(body, marks.name, 1.083, 0.278, d * 0.946, 0.714, 0).rotation.y =
      (Math.PI * d) / 2;
    const bulb = new Parts();
    for (let i = -2; i <= 2; i++)
      bulb.box(x + i * 0.083, 1.66, 0.208, 0.062, 0.07, 0.04, "#f8ffff");
    return bulb.attach(body, f.lamps, false);
  });
  p.attach(body, f.matte);
  const stripes = painted(512, 108, (c) => {
    c.fillStyle = "#f2ff19";
    c.fillRect(0, 0, 512, 108);
    c.fillStyle = "#f23a0f";
    for (let i = 0; i < 6; i++) {
      const x = i * 102;
      const dx = i < 3 ? 61 : -61;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 47, 0);
      c.lineTo(x + 47 - dx, 108);
      c.lineTo(x - dx, 108);
      c.fill();
    }
  });
  decal(body, stripes, 1.47, 0.177, 0, 0.424, 2.137);
  const rear = decal(body, marks.name, 1.116, 0.315, 0, 1.176, 1.291);
  rear.rotation.x = -0.829;
  decal(body, marks.cap, 0.583, 0.132, 0, 0.596, 2.142);
  const spill = painted(128, 128, (c) => {
    const gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#ffffffca");
    gradient.addColorStop(0.46, "#ffffff61");
    gradient.addColorStop(1, "#ffffff00");
    c.fillStyle = gradient;
    c.fillRect(0, 0, 128, 128);
  });
  const pools = [-1, 1].map((d) => {
    const glow = new Mesh(
      new PlaneGeometry(4.92, 7.8),
      new MeshBasicMaterial({
        map: spill,
        blending: AdditiveBlending,
        transparent: true,
        depthWrite: false,
        color: d === 1 ? "#0b71ff" : "#ff1324",
      }),
    );
    glow.position.set(d * 0.85, 0.046, 1.5);
    glow.rotation.x = -Math.PI / 2;
    body.add(glow);
    return glow;
  });
  return { body, bars, pools };
}

export function makePatrol(scene: Scene, finish: Finishes, effects: Effects) {
  const marks = markings(),
    scan = makeOfficer(finish, marks),
    officer = makeOfficer(finish, marks);
  const camera = tripod(finish),
    car = squad(finish, marks);
  const cones = new Group(),
    p = new Parts();
  for (const i of [0, 1, 2]) {
    const z = i * 1.24,
      x = 1 + i * 0.038;
    p.box(x, 0.052, z, 0.436, 0.083, 0.44, black);
    p.rod([x, 0.079, z], [x, 0.672, z], 0.19, "#ff5906", 12, 0.054);
    p.rod([x, 0.345, z], [x, 0.487, z], 0.136, "#fff8e3", 12, 0.099);
  }
  p.attach(cones, finish.matte);
  scene.add(camera, car.body, scan.group, officer.group, cones);

  return (state: GameState, reduced: boolean, night: boolean) => {
    const report = state.incident;
    const post = report?.post ?? state.plan.patrols[state.radarsPassed];
    const t = state.checkTime;
    const gap = (post?.at ?? 99) - state.distance;
    const present = post && gap <= post.reveal && gap > -0.11 && !report;
    scan.group.visible = !!present;
    camera.visible = !!present && post.kind === "tripod";
    if (present) {
      const emergence = reduced ? 1 : ease((post.reveal - gap) / 0.146);
      const lateral = -5.92 - 0.87 * (1 - emergence);
      place(scan.group, post.at * METRES, lateral);
      scan.group.rotation.y += 0.177;
      scan.pose(
        post.kind === "tripod" ? "write" : "scan",
        state.elapsed,
        0,
        0,
        reduced,
      );
      if (camera.visible) place(camera, post.at * METRES - 1.06, -5.82);
    }
    officer.group.visible = cones.visible = car.body.visible = !!report;
    if (!report) return;
    const stop = report.stopAt * METRES,
      side = roadX(0);
    const approach = state.police === "approach",
      walk = state.police === "walking",
      leave = state.police === "leaving";
    const progress = approach
      ? 0
      : walk
        ? ease(t / WALK)
        : leave
          ? 1 - 0.49 * ease((t / LEAVE - 0.32) / 0.68)
          : 1;
    const out = approach ? ease(t / 0.78) : 1;
    place(car.body, stop + 9.02, side - 0.03);
    car.body.rotation.y += 0.118;
    car.body.updateWorldMatrix(true, false);
    place(cones, stop + 6.56, side);
    const walkPhase = walk || leave;
    const lift = approach ? ease(t / 0.61) : walk ? 1 - ease(t / 0.44) : 0;
    // The right-hand-drive window faces the carriageway. Walk around
    // the front corner and stay outside the widest mirror of all five cars.
    const lateral = side + 0.22 + out * 0.842 + 0.438 * ease(progress * 2.25);
    place(officer.group, stop + 3.55 - progress * 3.14, lateral);
    officer.group.rotation.y += -0.047 - progress * progress * 1.52;
    if (leave)
      officer.group.rotation.y -= Math.PI * 0.766 * ease((t - 0.39) / 0.52);
    const transfer = handoff(state);
    const stride = walkPhase && !reduced ? Math.sin(Math.PI * progress) : 0;
    officer.pose(
      approach || lift > 0.035
        ? "flag"
        : walkPhase && (transfer?.extend ?? 0) < 0.035
          ? "walk"
          : "write",
      t,
      stride,
      lift,
      reduced,
      transfer,
    );
    for (let i = 0; i < 2; i++) {
      const phase = (state.elapsed + i * 0.44) % 0.88;
      const on = phase < 0.285;
      const intensity = reduced ? 0.55 : on ? 1 : 0.13;
      car.bars[i].visible = reduced || on;
      car.pools[i].material.opacity = intensity * (night ? 0.78 : 0.38);
      effects.beacon(car.body, i * 2 - 1, intensity);
    }
  };
}
