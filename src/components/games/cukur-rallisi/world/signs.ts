import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  type Scene,
  type Texture,
} from "three";
import {
  nextCheckpoint,
  RADAR_WARNING_KM,
  CHECKPOINT_VARIANTS,
  type GameState,
} from "../game";
import type { SceneAssets } from "../scene";
import { painted, Parts, place } from "./geometry";
import { barricade } from "./obstacles";
import { FINISH, METRES, roadX } from "./track";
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
) {
  const model = new Group(),
    frame = new Parts();
  for (const d of [-1, 1]) {
    const x = d * w * 0.322;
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

function brandArt(image: HTMLImageElement) {
  const map = painted(1024, 378, (c) => {
    c.fillStyle = "#fffdf7";
    c.fillRect(0, 0, 1024, 378);
  });
  const render = () => {
    if (!image.naturalWidth) return;
    const c = map.image.getContext("2d")!;
    const scale = Math.min(946 / image.naturalWidth, 325 / image.naturalHeight);
    const w = image.naturalWidth * scale,
      h = image.naturalHeight * scale;
    c.drawImage(image, (1024 - w) / 2, (378 - h) / 2, w, h);
    map.needsUpdate = true;
  };
  if (image.complete) render();
  else image.addEventListener("load", render, { once: true });
  return map;
}

function radarSign(finish: Finishes) {
  const art = painted(384, 512, (c) => {
    c.fillStyle = white;
    c.beginPath();
    c.arc(192, 192, 187, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = red;
    c.lineWidth = 32;
    c.stroke();
    c.fillStyle = black;
    c.textAlign = "center";
    c.font = "bold 189px Arial";
    c.fillText("60", 192, 257);
    c.fillStyle = white;
    c.fillRect(8, 399, 368, 113);
    c.font = "bold 83px Arial";
    c.fillStyle = black;
    c.fillText("RADAR", 192, 486);
  });
  const model = new Group(),
    p = new Parts();
  p.box(0, 1.33, 0, 0.12, 3.02, 0.1, steel);
  p.attach(model, finish.matte);
  panel(model, art, 1.52, 2.03, 2.51, 0.066);
  return model;
}

function cameraBox(finish: Finishes) {
  const model = new Group(),
    p = new Parts();
  p.box(0, 1.83, 0, 0.192, 3.66, 0.19, steel);
  p.box(0, 3.501, 0, 0.86, 1.203, 0.671, gold);
  p.box(0, 3.499, 0.359, 0.69, 1, 0.096, black);
  for (const h of [3.304, 3.702]) {
    p.rod([0, h, 0.391], [0, h, 0.424], 0.161, "#80929e", 10);
    p.rod([0, h, 0.431], [0, h, 0.45], 0.122, "#121526", 10);
  }
  p.attach(model, finish.matte);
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

function gate(finish: Finishes, police: boolean) {
  const model = new Group(),
    p = new Parts(),
    flash = new Parts();
  for (const sign of [-1, 1]) {
    p.box(sign * 5.146, 2.57, 0, 0.268, 5.35, 0.316, steel);
    p.box(sign * 5.146, 0.53, 0, 0.56, 1.62, 0.56, "#c5c5bf");
    p.rod([sign * 5.146, 3.633, 0], [sign * 3.92, 4.98, 0], 0.076, steel, 8);
    if (police) {
      for (let i = 0; i < 5; i++) {
        const x = sign * 4.6;
        p.box(x, 0.054, i * 2.82, 0.522, 0.103, 0.522, black);
        p.rod(
          [x, 0.115, i * 2.82],
          [x, 0.84, i * 2.82],
          0.241,
          "#f75b22",
          8,
          0.071,
        );
        p.rod(
          [x, 0.368, i * 2.82],
          [x, 0.57, i * 2.82],
          0.195,
          white,
          8,
          0.139,
        );
      }
      flash.box(
        sign * 3.692,
        5.411,
        0.171,
        0.626,
        0.297,
        0.104,
        sign === 1 ? red : "#328aff",
      );
    }
  }
  p.box(0, 5.336, 0, 10.575, 1.44, 0.215, police ? "#194994" : black);
  p.attach(model, finish.matte);
  const blink = police ? flash.attach(model, finish.lamps, false) : null;
  if (!police) grid(model, finish, 4.823, true);
  const art = painted(1024, 184, (c) => {
    c.fillStyle = police ? "#194994" : gold;
    c.fillRect(0, 0, 1024, 184);
    c.font = "italic bold 129px Arial";
    c.fillStyle = police ? white : black;
    c.textAlign = "center";
    c.fillText(police ? "POLİS  •  DUR" : "LEFKOŞA", 512, 137, 947);
  });
  panel(
    model,
    art,
    police ? 5.8 : 5.07,
    police ? 1.08 : 0.9,
    police ? 5.36 : 5.617,
    0.147,
  );
  const sign = board(finish, routeArt("DUR", 0), 3.47, 1.145, 1.54);
  if (police) {
    sign.model.position.x = -6.814;
    sign.model.position.z = 3.74;
    model.add(sign.model);
    for (let i = 0; i < 3; i++) {
      const { model: item } = barricade(finish);
      item.position.set(roadX(i) + 0.92, 0, 0);
      model.add(item);
    }
  } else {
    grid(model, finish, 0.036, false);
  }
  return { model, blink, sign: sign.face };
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
  return model;
}

export function makeSigns(
  scene: Scene,
  finish: Finishes,
  assets: SceneAssets,
  textures: Set<Texture>,
) {
  const stationary: { model: Group; at: number }[] = [];
  const fixed = (model: Group, at: number, offset: number, turn = 0) => {
    scene.add(model);
    place(model, at, offset);
    model.rotation.x = 0;
    model.rotation.y += turn;
    stationary.push({ model, at });
  };
  for (const [km, title, remaining] of [
    [0.33, "LEFKOŞA", 30],
    [4.4, "BOĞAZ", 1],
    [12.55, "GÖNYELİ", 8],
    [20.6, "GÖNYELİ", 1],
    [26.46, "LEFKOŞA", 3],
  ] as const) {
    const item = board(finish, routeArt(title, remaining), 4.82, 2.41, 1.7);
    fixed(item.model, km * METRES, -8.84, 0.237);
  }
  for (const [km, brand] of [
    [3.8, "nethouse"],
    [15.8, "zorlu"],
    [27.2, "ugavole"],
  ] as const) {
    const item = board(finish, brandArt(assets[brand]), 6.636, 2.45, 2.124);
    fixed(item.model, km * METRES, -9.94, 0.355);
  }
  const start = new Group();
  grid(start, finish, 0.026, false);
  fixed(start, 5.5, -0.92);
  const flag = pennant(finish);
  for (const s of [4.5, FINISH - 17, FINISH - 6, FINISH + 5]) {
    for (const x of [-7.426, 4.24])
      fixed(flag.clone(), s, x, x < 0 ? 0.09 : -0.085);
  }
  const finishLine = gate(finish, false);
  fixed(finishLine.model, FINISH + 1.18, -0.92);
  const warning = radarSign(finish),
    camera = cameraBox(finish);
  const control = gate(finish, true);
  scene.add(warning, camera, control.model);
  const signNames = CHECKPOINT_VARIANTS.map((variant) =>
    painted(768, 256, (c) => {
      c.fillStyle = variant.color;
      c.fillRect(0, 0, 768, 256);
      c.lineWidth = 11;
      c.strokeStyle = white;
      c.strokeRect(12, 12, 744, 232);
      c.fillStyle = white;
      c.textAlign = "center";
      c.font = "bold 83px Arial";
      c.fillText(variant.sign, 384, 161, 703);
    }),
  );
  for (const tex of signNames) textures.add(tex);
  textures.add(control.sign.material.map!);
  return (s: number, state: GameState, reduced: boolean) => {
    for (const { at, model } of stationary) {
      const startFlag = at === 4.5;
      model.visible =
        at >= s - 12 &&
        at < s + 173 &&
        !(startFlag && state.status === "ready");
    }
    const cp = nextCheckpoint(state);
    control.model.visible = !!cp && cp.at * METRES - s < 158;
    if (cp && control.model.visible) {
      place(control.model, cp.at * METRES + 5.117, -0.92);
      control.sign.material.map = signNames[cp.variant];
      if (control.blink)
        control.blink.visible = reduced || state.elapsed % 0.69 < 0.398;
    }
    const at = state.plan.radars.find((km) => km * METRES > s - 11);
    const cam = (at ?? 99) * METRES;
    camera.visible = cam - s < 155;
    if (camera.visible) place(camera, cam, -6.154);
    const signAt = cam - RADAR_WARNING_KM * METRES;
    warning.visible = signAt >= s - 12 && signAt < s + 156;
    if (warning.visible) place(warning, signAt, -6.918);
  };
}
