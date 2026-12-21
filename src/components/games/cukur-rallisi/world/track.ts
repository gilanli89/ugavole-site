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
export const lampPositions = Array.from(
  { length: Math.floor((ROAD_END - 28) / 37) + 1 },
  (_, i) => 28 + 37 * i,
).filter((s) => s < 350 || s > 1690);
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
    const yaw = bend * smooth((s - 10) / 44);
    const pitch =
      (0.02 * Math.sin(s / 35) +
        0.035 * Math.sin(s / 91) +
        pass *
          (0.032 * Math.sin(s / 47) +
            (0.078 - 0.155 * smooth((s - 920) / 200)))) *
      smooth((s - 38) / 80) *
      smooth((2240 - s) / 410);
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
