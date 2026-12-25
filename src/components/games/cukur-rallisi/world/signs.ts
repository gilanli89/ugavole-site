import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  type Scene,
  type Texture,
} from "three";
import { drawBillboardFace, type Brand } from "../billboards";
import { ZONES, type GameState } from "../game";
import type { SceneAssets } from "../scene";
import { painted, Parts, place } from "./geometry";

import { FINISH, METRES, directionSigns, roadsideBoards } from "./track";
import type { Finishes } from "./vehicles";

const steel = "#667684",
  red = "#da302c",
  white = "#fffaf0",
  black = "#161924",
  gold = "#ffca13";

function panel(
  parent: Group,
  map: Texture,
  w: number,
  h: number,
  y: number,
  z: number,
) {
  const face = new Mesh(
    new PlaneGeometry(w, h),
    new MeshBasicMaterial({ map, alphaTest: 0.28 }),
  );
  face.position.set(0, y, z);
  parent.add(face);
  return face;
}

function routeArt(name: string, km: number) {
  return painted(768, 384, (c) => {
    c.fillStyle = "#0a5446";
    c.fillRect(0, 0, 768, 384);
    c.strokeStyle = white;
    c.lineWidth = 12;
    c.beginPath();
    c.roundRect(14, 14, 740, 356, 20);
    c.stroke();
    c.fillStyle = white;
    c.font = "bold 92px Arial";
    c.fillText(name, 53, 149, 546);
    c.font = "bold 79px Arial";
    c.fillText(km + " km", 54, 294);
    c.lineWidth = 23;
    c.beginPath();
    c.moveTo(651, 296);
    c.lineTo(651, 85);
    c.moveTo(590, 162);
    c.lineTo(651, 76);
    c.lineTo(710, 162);
    c.stroke();
  });
}

function board(
  finish: Finishes,
  map: Texture,
  w: number,
  h: number,
  base: number,
  fixtures = false,
) {
  const model = new Group(),
    frame = new Parts();
  for (const d of [-1, 1]) {
    const x = d * w * 0.322;
    if (fixtures) {
      // Keep both downlights and their brackets in the frame's single mesh.
      const top = base + h;
      frame.rod([x, top, 0], [x, top + 0.34, 0.56], 0.038, steel, 6);
      frame.box(x, top + 0.34, 0.58, 0.7, 0.12, 0.27, "#32424c");
      frame.box(x, top + 0.27, 0.57, 0.6, 0.03, 0.18, "#fff4ce");
    }
    frame.box(x, base / 2 - 0.32, 0, 0.136, base + 1, 0.162, steel);
    frame.box(x, 0.051, 0, 0.516, 0.412, 0.41, "#cec3ac");
    frame.rod(
      [x, base * 0.53, 0],
      [x + d * w * 0.105, base, 0],
      0.052,
      steel,
      6,
    );
  }
  frame.box(0, base + h / 2, 0, w + 0.074, h + 0.066, 0.13, steel);
  frame.attach(model, finish.matte);
  const face = panel(model, map, w, h, base + h / 2, 0.071);
  return { model, face };
}

function brandArt(brand: Brand, image: HTMLImageElement) {
  const paint = (c: CanvasRenderingContext2D) =>
    drawBillboardFace(c, brand, image, 0, 0, 1024, 378);
  const map = painted(1024, 378, paint);
  if (!image.complete) {
    image.addEventListener(
      "load",
      () => {
        paint(map.image.getContext("2d")!);
        map.needsUpdate = true;
      },
      { once: true },
    );
  }
  return map;
}

function limitSign(finish: Finishes, limit: number) {
  const art = painted(384, 384, (c) => {
    c.fillStyle = white;
    c.beginPath();
    c.arc(192, 192, 174, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = red;
    c.lineWidth = 32;
    c.stroke();
    c.fillStyle = black;
    c.textAlign = "center";
    c.font = "bold 189px Arial";
    c.fillText(String(limit), 192, 257, 268);
  });
  const model = new Group(),
    p = new Parts();
  p.box(0, 1.33, 0, 0.12, 3.02, 0.1, steel);
  p.attach(model, finish.matte);
  panel(model, art, 1.34, 1.34, 2.32, 0.066);
  return model;
}

function grid(parent: Group, finish: Finishes, y: number, vertical: boolean) {
  const p = new Parts();
  const unit = 0.35;
  for (let i = 0; i < 28; i++)
    for (let j = 0; j < 2; j++) {
      const x = (i - 13.5) * unit;
      const v = (j - 0.5) * unit;
      const color = (i + j) % 2 ? black : white;
      if (vertical)
        p.quad(
          [x - 0.175, y + v - 0.175, 0.12],
          [x + 0.175, y + v - 0.175, 0.12],
          [x + 0.175, y + v + 0.175, 0.12],
          [x - 0.175, y + v + 0.175, 0.12],
          color,
        );
      else
        p.quad(
          [x - 0.175, y, v - 0.175],
          [x + 0.175, y, v - 0.175],
          [x + 0.175, y, v + 0.175],
          [x - 0.175, y, v + 0.175],
          color,
        );
    }
  p.attach(parent, finish.matte, false);
}

function finishGate(finish: Finishes) {
  const model = new Group(),
    p = new Parts();
  for (const sign of [-1, 1]) {
    p.box(sign * 5.146, 2.57, 0, 0.268, 5.35, 0.316, steel);
    p.box(sign * 5.146, 0.53, 0, 0.56, 1.62, 0.56, "#c5c5bf");
    p.rod([sign * 5.146, 3.633, 0], [sign * 3.92, 4.98, 0], 0.076, steel, 8);
  }
  p.box(0, 5.336, 0, 10.575, 1.44, 0.215, black);
  p.attach(model, finish.matte);
  grid(model, finish, 4.823, true);
  const rear = new Group();
  grid(rear, finish, 4.823, true);
  rear.rotation.y = Math.PI;
  model.add(rear);
  grid(model, finish, 0.036, false);
  const art = painted(1024, 184, (c) => {
    c.fillStyle = gold;
    c.fillRect(0, 0, 1024, 184);
    c.font = "italic bold 129px Arial";
    c.fillStyle = black;
    c.textAlign = "center";
    c.fillText("LEFKOŞA", 512, 137, 947);
  });
  panel(model, art, 5.07, 0.9, 5.617, 0.147);
  panel(model, art, 5.07, 0.9, 5.617, -0.147).rotation.y = Math.PI;
  return model;
}

function pennant(finish: Finishes) {
  const model = new Group(),
    p = new Parts();
  p.rod([0, -0.4, 0], [0, 5.196, 0], 0.058, black, 7);
  p.box(0.452, 5.15, 0, 0.92, 0.075, 0.075, black);
  p.attach(model, finish.matte);
  const map = painted(160, 768, (c) => {
    c.fillStyle = gold;
    c.fillRect(0, 0, 160, 768);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 6; i++) {
        if ((j + i) % 2 === 0) continue;
        c.fillStyle = black;
        c.fillRect(i * 27, j * 27, 27, 27);
      }
    c.translate(80, 421);
    c.rotate(-Math.PI / 2);
    c.textAlign = "center";
    c.font = "italic 900 114px Arial";
    c.fillStyle = black;
    c.fillText("ugavole", 0, 31);
  });
  panel(model, map, 0.894, 4.194, 3.016, 0.046).position.x = 0.48;
  const rear = panel(model, map, 0.894, 4.194, 3.016, -0.046);
  rear.position.x = 0.48;
  rear.rotation.y = Math.PI;
  return model;
}

export function makeSigns(scene: Scene, finish: Finishes, assets: SceneAssets) {
  const stationary: { model: Group; at: number }[] = [];
  const fixed = (model: Group, at: number, offset: number, turn = 0) => {
    scene.add(model);
    place(model, at, offset);
    model.rotation.x = 0;
    model.rotation.y += turn;
    stationary.push({ model, at });
  };
  for (const [km, title, remaining] of directionSigns) {
    const item = board(finish, routeArt(title, remaining), 4.82, 2.41, 1.7);
    fixed(item.model, km * METRES, -8.84, 0.237);
  }
  for (const [km, brand] of roadsideBoards) {
    const item = board(
      finish,
      brandArt(brand, assets[brand]),
      7.25,
      2.676,
      3.18,
      true,
    );
    fixed(item.model, km * METRES, -9.82, 0.295);
  }
  const start = new Group();
  grid(start, finish, 0.026, false);
  fixed(start, 5.5, -0.92);
  const flag = pennant(finish);
  for (const s of [4.5, FINISH - 17, FINISH - 6, FINISH + 5]) {
    for (const x of [-7.426, 4.24])
      fixed(flag.clone(), s, x, x < 0 ? 0.09 : -0.085);
  }
  fixed(finishGate(finish), FINISH + 1.18, -0.92);
  for (const [at, limit] of ZONES) {
    const code = limitSign(finish, limit);
    const distance = at === 0 ? 14.4 : at * METRES;
    if (at !== 0) fixed(code, distance, -6.27, 0.126);
    fixed(code.clone(), distance, 4.12, -0.106);
  }
  return (s: number, state: GameState, narrowMenu: boolean) => {
    for (const { at, model } of stationary) {
      const startFlag = at === 4.5 || at === 14.4;
      model.visible =
        at >= s - 12 &&
        at < s + 173 &&
        !(startFlag && state.status === "ready") &&
        !(narrowMenu && at === directionSigns[0][0] * METRES);
    }
  };
}
