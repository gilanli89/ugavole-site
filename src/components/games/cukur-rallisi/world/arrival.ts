import type { PerspectiveCamera } from "three";
import type { RoadPoint } from "./track";

// A reverse-angle shot after the finish. All movement here is cosmetic.
// Result bounds match the desktop side panel and the portrait bottom sheet.
export function arrival(
  camera: PerspectiveCamera,
  p: RoadPoint,
  width: number,
  height: number,
  w: number,
  h: number,
  length: number,
  laneOffset: number,
  progress: number,
) {
  const a = w / h;
  const sidePanel = width >= 1000 && a >= 1.23 && height >= 560;
  const tall = height >= 760 && a < 0.87;
  const x = sidePanel ? 0.293 : tall ? 0.527 : 0.5;
  const y = sidePanel ? 0.654 : tall ? 0.253 : 0.63;
  const arc =
    Math.max(0.125, 0.405 + laneOffset * 0.149) *
    (0.52 + 0.48 * (1 - (1 - progress) ** 2));
  const fov = tall ? 51 : 43;
  const scale = 2 * Math.tan((fov * Math.PI) / 360);
  const bodyWidth = length * 1.41 + 1.78;
  const extent = sidePanel
    ? Math.min(0.452 * a, 0.825)
    : Math.min(0.77, 0.668 * a);
  const radius = tall
    ? 17.96 + 0.67 * (length - 2)
    : Math.max(6.65, bodyWidth / (extent * scale));
  const angle =
    p.yaw + Math.min(arc, Math.asin(Math.min(1, (3.57 - laneOffset) / radius)));
  const elevation = tall
    ? 1.38 - 0.38 * progress
    : 1.35 + 0.52 * (1 - progress);
  const target = 0.855;
  camera.fov = fov;
  camera.position.set(
    p.x + Math.sin(angle) * radius,
    p.y + elevation,
    p.z - Math.cos(angle) * radius,
  );
  camera.lookAt(p.x, p.y + target, p.z);
  camera.setViewOffset(w, h, (0.5 - x) * w, (0.5 - y) * h, w, h);
  return 1 - y + (elevation - target) / (radius * scale);
}
