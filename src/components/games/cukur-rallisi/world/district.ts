import { Group, type Scene } from "three";
import { Parts, painted, place } from "./geometry";
import { commuter, styles } from "./commuters";
import { decal } from "./officer";
import type { Finishes } from "./vehicles";
import { shopLots, footbridges, NEAR_EDGE, FAR_EDGE } from "./track";

// Keep the lettering on just two textured surfaces per frontage.
// The awnings, shutters, furniture and pumps share one opaque mesh.
const cream = "#f8ead1",
  metal = "#68707a",
  chalk = "#f7f6ed",
  steel = "#2d3e4e",
  amber = "#ffc850",
  glass = "#213043";
function fascia(text: string, colour: string) {
  return painted(768, 140, (c) => {
    c.fillStyle = colour;
    c.fillRect(0, 0, 768, 140);
    c.fillStyle = amber;
    c.fillRect(0, 129, 768, 11);
    for (let i = 0; i < 2; i++) {
      c.save();
      c.translate(29 + 20 * i, 20);
      c.transform(1, 0, -0.19, 1, 0, 0);
      c.fillRect(0, 0, 12, 92);
      c.restore();
    }
    c.fillStyle = chalk;
    c.textAlign = "center";
    c.font = "italic 900 97px Arial";
    c.fillText(text, 403, 100, 666);
  });
}

function terrace(p: Parts, lights: Parts, theme: string, shop: string) {
  // An enclosed shop with a recessed glass ground floor and an inhabited flat.
  p.box(0, 1.26, -2, 15, 5.14, 7.9, cream);
  p.box(0, 3.86, -1.6, 15.55, 0.27, 9.06, "#fff5e4");
  p.box(0, 3.38, 2.11, 14.95, 0.96, 0.54, theme);
  p.box(0, 2.82, 2.9, 15.3, 0.19, 2.2, steel);
  lights.box(0, 2.739, 3.48, 14.69, 0.052, 0.21, "#fff0b6");
  for (const d of [-1, 1]) {
    p.box(d * 7.54, 3.35, -1.92, 0.3, 1.02, 8, theme);
    for (const z of [-4.2, -1.85, 0.51]) {
      p.box(d * 7.53, 1.53, z, 0.1, 1.72, 1.82, glass);
      p.box(d * 7.61, 1.53, z, 0.05, 1.7, 0.07, metal);
    }
    p.box(d * 7.27, 1.47, 3.76, 0.21, 3.22, 0.21, theme);
  }
  if (shop === "repair") {
    for (const x of [-4.65, 0, 4.65]) {
      p.box(x, 1.46, 1.97, 4.25, 2.76, 0.16, steel);
      for (let j = 0; j < 10; j++)
        p.box(x, 0.35 + j * 0.23, 2.07, 4.1, 0.168, 0.076, "#788b93");
      p.box(x, 1.54, 2.115, 3.76, 0.28, 0.033, glass);
      for (const d of [-1, 1])
        p.box(x + 1.1 * d, 1.54, 2.14, 0.049, 0.28, 0.013, metal);
    }
    for (const d of [-1, 1])
      for (let i = 0; i < 4; i++)
        p.rod(
          [d * 4, 0.31 + i * 0.231, 3.4],
          [d * 4, 0.532 + i * 0.231, 3.4],
          0.431,
          "#181d23",
          12,
        );
  } else {
    for (const x of [-5.88, -3.53, -1.18, 1.18, 3.53, 5.88]) {
      p.box(x, 1.45, 1.99, 2.27, 2.43, 0.12, glass);
      p.box(x, 2.29, 2.064, 2.27, 0.055, 0.055, metal);
      p.box(x, 0.79, 2.064, 2.25, 0.116, 0.055, theme);
      p.box(x, 1.54, 2.067, 0.033, 2.35, 0.059, metal);
      lights.box(
        x,
        1.56,
        2.059,
        2.17,
        1.92,
        0.034,
        shop === "cafe" ? "#99644b" : "#728b95",
      );
    }
    if (shop === "cafe") {
      for (let i = 0; i < 22; i++) {
        const x = (i - 10.5) * 0.66;
        p.box(x, 2.751, 4.015, 0.659, 0.34, 0.052, i % 2 ? cream : theme);
      }
      for (const x of [-5, -2.6, 2.6, 5]) {
        p.rod([x, 0.26, 4.38], [x, 1.07, 4.38], 0.056, steel, 5);
        p.rod([x, 1.07, 4.38], [x, 1.15, 4.38], 0.48, "#be7947", 12);
        for (const d of [-1, 1]) {
          p.box(x + d * 0.66, 0.584, 4.38, 0.45, 0.46, 0.52, theme);
          p.box(x + d * 0.843, 0.905, 4.38, 0.084, 0.49, 0.52, theme);
        }
      }
    }
    p.box(0, 5.24, -2.32, 13, 3.1, 6.96, "#e9d5b8");
    p.box(0, 6.85, -2.32, 13.42, 0.27, 7.26, chalk);
    p.box(0, 4.43, 2.58, 12.4, 0.91, 0.18, cream);
    p.box(0, 4.92, 2.58, 12.4, 0.095, 0.15, steel);
    for (const x of [-4.68, -1.56, 1.56, 4.68]) {
      p.box(x, 5.13, 1.22, 1.94, 2.09, 0.15, glass);
      p.box(x, 5.13, 1.316, 0.062, 2.09, 0.04, cream);
      for (const d of [-1, 1])
        p.box(x + d * 1.2, 5.13, 1.3, 0.34, 2.24, 0.23, theme);
    }
    for (const d of [-1, 1]) {
      p.box(d * 6.56, 5.21, -2.44, 0.24, 1.8, 2.41, glass);
      p.box(d * 6.82, 4.59, -0.45, 0.65, 0.61, 1.06, chalk);
      p.rod([d * 7.11, 4.59, -0.45], [d * 7.16, 4.59, -0.45], 0.22, metal, 11);
    }
    p.rod([1.1, 7.59, -2], [2.91, 7.59, -2], 0.62, "#dddeda", 12);
    p.quad(
      [0.85, 7.1, 0.09],
      [3.12, 7.1, 0.09],
      [3.12, 7.91, -1.36],
      [0.85, 7.91, -1.36],
      "#2f5061",
    );
  }
}

function station(p: Parts, lit: Parts, theme: string) {
  p.box(0, 1.18, -4.57, 14.9, 4.22, 3.96, cream);
  p.box(0, 1.52, -2.53, 12.96, 2.21, 0.17, glass);
  for (let i = -3; i <= 3; i++)
    p.box(i * 1.9, 1.52, -2.42, 0.066, 2.32, 0.055, metal);
  p.box(0, 3.17, -4.51, 15.32, 0.35, 4.55, theme);
  p.box(0, 4.83, 1.57, 18.21, 0.67, 8.53, chalk);
  p.box(0, 5.23, 1.57, 18.5, 0.38, 8.8, theme);
  p.box(0, 5.52, 1.57, 18.49, 0.22, 8.81, amber);
  lit.box(0, 4.467, 5.26, 17.56, 0.072, 0.24, "#e3fffd");
  for (const d of [-1, 1]) {
    p.box(4.92 * d, 2.43, 1.63, 0.55, 4.66, 0.81, cream);
    p.box(4.92 * d, 1.12, 1.63, 0.58, 1.76, 0.87, theme);
    p.box(4.92 * d, 0.356, 1.63, 5.08, 0.22, 1.43, amber);
    lit.box(5.23 * d, 4.46, 1.63, 4.05, 0.09, 3.98, "#f2fcf8");
    for (const j of [-1, 1]) {
      const x = d * 4.92 + j * 1.46;
      p.box(x, 1.32, 1.63, 1.01, 1.8, 0.69, chalk);
      p.box(x, 1.7, 2.001, 0.75, 0.46, 0.13, glass);
      p.box(x, 0.83, 2.01, 0.88, 0.52, 0.14, theme);
      p.box(x, 1.3, 2.065, 0.61, 0.07, 0.05, amber);
      p.rod([x + 0.52, 2.14, 1.67], [x + 0.93, 0.77, 1.67], 0.052, steel, 5);
      p.rod([x + 0.93, 0.77, 1.67], [x + 0.6, 1.4, 1.67], 0.052, steel, 5);
    }
  }
}

function shop(lot: (typeof shopLots)[number], finish: Finishes) {
  const [s, side, name, theme, type] = lot;
  const anchor = new Group(),
    shop = new Group();
  const p = new Parts(),
    lit = new Parts();
  p.box(0, -0.69, 0, 24, 1.87, 17.15, "#898789");
  p.box(0, 0.236, 0, 24.14, 0.12, 17.24, "#aaa29a");
  for (const t of [-1, 1]) p.box(t * 11.8, 0.36, 0, 0.21, 0.26, 17.25, chalk);
  for (let i = -4; i <= 4; i++)
    p.box(i * 2.57, 0.31, 6.74, 0.102, 0.023, 3.39, "#efe1b2");
  const fuel = type === "fuel";
  if (fuel) station(p, lit, theme);
  else terrace(p, lit, theme, type);
  // Park within the marked bays. These models share the visible block's
  // lifetime and never participate in road collisions.
  const parked = new Group();
  const palette = ["#f4f1ec", "#a04435", "#394055", "#dad0bc", "#388196"];
  for (const i of fuel ? [1] : s % 2 === 0 ? [0, 3, 6] : [2, 5]) {
    const car = commuter(
      finish,
      styles[(i + s) % styles.length],
      palette[(s + 2 * i) % palette.length],
    ).model;
    car.position.set(fuel ? 1.67 : (i - 3.5) * 2.57, 0.31, fuel ? 1.63 : 6.34);
    car.rotation.y = fuel
      ? -0.12
      : (i % 2 === 0 ? Math.PI : 0) + 0.033 * ((s % 3) - 1);
    parked.add(car);
  }
  shop.add(parked);
  const sign = fascia(name, theme);
  const banner = decal(
    shop,
    sign,
    fuel ? 6.1 : 6.6,
    1.09,
    0,
    fuel ? 5.13 : 3.38,
    fuel ? 6 : 2.406,
  );
  banner.material.color.set("#fffbf5");
  // A second, smaller sign faces the approaching traffic.
  const postX = side * 9.25;
  p.box(postX, 2.86, 6.6, 0.163, 5.2, 0.24, metal);
  p.box(postX, 4.8, 6.6, 0.26, 1.34, 3.96, steel);
  const pole = decal(shop, sign, 3.87, 0.94, postX + 0.145 * side, 4.85, 6.6);
  pole.rotation.y = (side * Math.PI) / 2;
  p.box(postX, 4.22, 6.6, 0.28, 0.085, 3.95, amber);
  p.attach(shop, finish.matte, false);
  const lamps = lit.attach(shop, finish.lamps, false);
  anchor.add(shop);
  shop.rotation.y = (-side * Math.PI) / 2;
  place(anchor, s, (side < 0 ? NEAR_EDGE : FAR_EDGE) + side * 10.4);
  return { s, anchor, lamps, parked };
}

function bridge(s: number, finish: Finishes) {
  const anchor = new Group(),
    p = new Parts(),
    lit = new Parts();
  const rail = "#457782";
  p.box(0, 5.78, 0, 25.8, 0.72, 2.94, "#a49d94");
  for (const d of [-1, 1]) {
    const x = 11.91 * d;
    p.box(x, 2.47, 0, 0.94, 6.95, 2.61, "#b6aa9d");
    p.box(x, 5.23, 0, 2.83, 0.53, 2.81, cream);
    p.box(x, 6.22, 0, 3, 1.16, 3.36, rail);
    p.box(0, 6.23, 1.44 * d, 26, 0.32, 0.23, rail);
    p.box(0, 7.53, 1.44 * d, 26, 0.17, 0.19, rail);
    p.box(0, 6.95, 1.44 * d, 25.73, 0.055, 0.076, steel);
    for (let i = -13; i <= 13; i++) {
      p.box(i * 0.986, 6.86, 1.44 * d, 0.076, 1.37, 0.085, rail);
    }
    for (let i = 0; i < 26; i++) {
      p.box(
        d * 12.07,
        5.77 - i * 0.224,
        -1.97 - i * 0.41,
        2.51,
        0.286,
        0.431,
        "#beb7a7",
      );
      for (const side of [-1, 1])
        p.box(
          d * 12.07 + side * 1.22,
          6.11 - i * 0.224,
          -1.97 - i * 0.41,
          0.12,
          1.07,
          0.41,
          rail,
        );
    }
    for (const offset of [-1, 1])
      p.rod(
        [d * 12.07 + offset * 1.22, 6.81, -1.8],
        [d * 12.07 + offset * 1.22, 1.21, -12.25],
        0.071,
        rail,
        6,
      );
    for (const x of [2.24, 6.5, 10.22])
      lit.box(x * d, 5.399, 0, 2.3, 0.081, 0.33, "#fff2b0");
  }
  const name = s < 2200 ? "GÖNYELİ" : "LEFKOŞA";
  const map = painted(1024, 148, (c) => {
    c.fillStyle = "#152f43";
    c.fillRect(0, 0, 1024, 148);
    c.fillStyle = chalk;
    c.textAlign = "center";
    c.font = "900 96px Arial";
    c.fillText(name, 512, 109);
    c.fillStyle = amber;
    for (const x of [44, 80, 893, 929]) {
      c.beginPath();
      c.moveTo(x, 112);
      c.lineTo(x + 30, 35);
      c.lineTo(x + 55, 35);
      c.lineTo(x + 25, 112);
      c.fill();
    }
  });
  decal(anchor, map, 10.4, 1.48, 0, 6.36, 1.61);
  p.attach(anchor, finish.matte, true);
  const lamps = lit.attach(anchor, finish.lamps, false);
  place(anchor, s, (NEAR_EDGE + FAR_EDGE) / 2);
  return { s, anchor, lamps, parked: null };
}

export function cityStreets(scene: Scene, finish: Finishes) {
  const pieces = [
    ...shopLots.map((l) => shop(l, finish)),
    ...footbridges.map((at) => bridge(at, finish)),
  ];
  for (const p of pieces) scene.add(p.anchor);
  return (at: number, lit: boolean) => {
    for (const p of pieces) {
      p.anchor.visible = at >= p.s - 178 && at < p.s + 24;
      p.lamps.visible = lit;
      if (p.parked) p.parked.visible = at >= p.s - 90;
    }
  };
}
