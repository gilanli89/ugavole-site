import { lanePosition, type Obstacle } from "../game";

// Game kilometres are compressed 12:1. Keep world speed in real metres/sec.
// The camera, wheels, road furniture and simulation all use this same scale.
export const METRES = 1000 / 12;
export const FINISH = 30 * METRES;
export const LANE = 3.65;
export const NEAR_EDGE = -5.84;
export const FAR_EDGE = 13.36;
export const MEDIAN = 4.35;
export const ROAD_END = FINISH + 260;
export const footbridges = [1991, 2381];
export const lampPositions = Array.from(
  { length: Math.floor((ROAD_END - 28) / 37) + 1 },
  (_, i) => 28 + 37 * i,
).filter(
  (s) =>
    (s < 350 || s > 1690) && footbridges.every((at) => Math.abs(s - at) > 6),
);
export const directionSigns = [
  [0.33, "LEFKOŞA", 30],
  [4.4, "BOĞAZ", 1],
  [12.55, "GÖNYELİ", 8],
  [20.6, "GÖNYELİ", 1],
  [26.46, "LEFKOŞA", 3],
] as const;
export const roadsideBoards = [
  [3.8, "nethouse"],
  [15.8, "zorlu"],
  [27.2, "ugavole"],
] as const;
// All set pieces use the same compressed metre scale as the road.
// A continuous verge around each forecourt keeps trees and rocks out of shops.
export const shopLots = [
  [103, 1, "LİMAN KAHVESİ", "#196873", "cafe"],
  [1787, -1, "VADİ 24", "#07816d", "fuel"],
  [1869, 1, "ADA FIRINI", "#a34230", "cafe"],
  [1917, -1, "MAHALLE", "#18718a", "market"],
  [2045, 1, "ÇUKUR OTO", "#be3823", "repair"],
  [2106, -1, "SANDVİÇ", "#904d2d", "cafe"],
  [2164, 1, "VADİ 24", "#07816d", "fuel"],
  [2185, -1, "KÖŞE KAHVESİ", "#384b87", "cafe"],
  [2296, 1, "ÇAĞLAYAN", "#166061", "market"],
  [2340, -1, "LASTİKÇİ", "#a23827", "repair"],
  [2408, 1, "MİNİ MARKET", "#086478", "market"],
  [2455, -1, "LEFKOŞA BÜFE", "#994125", "cafe"],
  [2536, 1, "ADA FIRINI", "#a34230", "cafe"],
] as const;
export function reservedLot(s: number, side: number, d: number) {
  if ((s > 1720 || s < 135) && d < 19) {
    for (const [at, dir] of shopLots)
      if (side === dir && Math.abs(s - at) < 15.4) return true;
    if (d < 9 && footbridges.some((at) => Math.abs(s - at) < 7)) return true;
  }
  return false;
}
export const roadX = (lane: number) =>
  lane > 2 ? 6.79 + (lane - 3) * LANE : lanePosition(lane) * LANE;
export const depthMetres = (depth: number) => ((depth - 0.08) * 340) / 3.6;

export function obstacleMetres(o: Obstacle) {
  // The server resolves a collision at z=.08. Align the first point of
  // contact with the front bumper (or the front axle for potholes).
  const gap =
    o.type === "hole"
      ? 1.1
      : o.type === "repair" || o.type === "barrier"
        ? 2
        : 3.95;
  return depthMetres(o.z) + gap;
}

export type RoadPoint = {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
};
export const emptyPoint = (): RoadPoint => ({
  x: 0,
  y: 0,
  z: 0,
  yaw: 0,
  pitch: 0,
});

function smooth(x: number) {
  const t = Math.max(0, Math.min(x, 1));
  return t * t * (3 - 2 * t);
}

// The two carriageways separate as the pass opens out. Taper the planted
// central reservation into the lamp islands at both ends. Never distort the
// playable lane widths or move the collision line as the median widens.
export function reservation(s: number) {
  return 4.8 * smooth((s - 1168) / 122) * smooth((1700 - s) / 114);
}
export const farEdge = (s: number) => FAR_EDGE + reservation(s);

// Integrate unit tangents once instead of bending a straight mesh on screen.
// Longer bends in the towns. Tighter turns and crests in the mountain pass.
function course() {
  const points: RoadPoint[] = [];
  let x = 0,
    y = 0,
    z = 0;
  for (let s = -64; s <= ROAD_END + 64; s++) {
    const pass = smooth((s - 240) / 200) * smooth((1780 - s) / 340);
    const bend =
      0.26 * Math.sin(s / 86) +
      0.132 * Math.sin(s / 37) +
      pass * (0.155 * Math.sin(s / 26) - 0.135 * Math.cos(s / 53));
    // One sweeping left bend, a short straight and a gradual right-hand
    // exit. The road and navigation map follow this same centre line.
    const plain = smooth((s - 1194) / 100) * smooth((1794 - s) / 140);
    const sweep =
      0.28 - 0.395 * smooth((s - 1200) / 350) + 0.33 * smooth((s - 1610) / 165);
    const yaw = (bend + (sweep - bend) * plain) * smooth((s - 10) / 44);
    const pitch =
      (0.02 * Math.sin(s / 35) +
        0.035 * Math.sin(s / 91) +
        pass *
          (0.032 * Math.sin(s / 47) +
            (0.078 - 0.155 * smooth((s - 920) / 200)))) *
      smooth((s - 38) / 80) *
      smooth((2240 - s) / 410) *
      (1 - 0.52 * plain);
    points.push({ x, y, z, yaw, pitch });
    x += Math.sin(yaw) * Math.cos(pitch);
    y += Math.sin(pitch);
    z -= Math.cos(yaw) * Math.cos(pitch);
  }
  return points;
}
const route = course();

export function pointAt(
  s: number,
  lateral = 0,
  target = emptyPoint(),
): RoadPoint {
  const i = Math.min(route.length - 1.001, Math.max(0, s + 64));
  const k = Math.floor(i),
    a = route[k],
    b = route[k + 1],
    t = i - k;
  target.yaw = a.yaw + (b.yaw - a.yaw) * t;
  target.pitch = a.pitch + (b.pitch - a.pitch) * t;
  target.x = a.x + (b.x - a.x) * t + lateral * Math.cos(target.yaw);
  target.y = a.y + (b.y - a.y) * t;
  target.z = a.z + (b.z - a.z) * t + lateral * Math.sin(target.yaw);
  return target;
}
