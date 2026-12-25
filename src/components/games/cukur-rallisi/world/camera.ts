import { APPROACH, LEAVE, WALK, type GameState } from "../game";
import { pointAt, emptyPoint } from "./track";

function ease(value: number) {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
}
export function windowShot(s: GameState) {
  if (!s.incident) return 0;
  if (s.police === "approach")
    return 0.32 * ease((s.checkTime / APPROACH - 0.4) / 0.6);
  if (s.police === "walking") return 0.32 + 0.68 * ease(s.checkTime / WALK);
  if (s.police === "leaving") return 1 - ease(s.checkTime / LEAVE);
  return 1;
}

// Sample the actual road, not the next lane centre. Keep yaw, pitch, turn
// anticipation and bank independent of how many frames a device draws.
export class Chase {
  private near = emptyPoint();
  private far = emptyPoint();
  private started = false;
  yaw = 0;
  pitch = 0;
  roll = 0;
  speed = 0;
  reset() {
    this.started = false;
  }
  update(
    s: number,
    dt: number,
    speed: number,
    yaw: number,
    pitch: number,
    roll: number,
    bonnet: boolean,
    compact: boolean,
    reduced: boolean,
  ) {
    const near = pointAt(s + 6 + speed * 5, 0, this.near);
    const far = pointAt(s + 17 + speed * 11, 0, this.far);
    const blend = bonnet ? 0.48 : compact ? 0.87 : 0.69;
    const targetYaw =
      yaw + ((near.yaw - yaw) * 0.52 + (far.yaw - yaw) * 0.28) * blend;
    const targetPitch =
      pitch + (near.pitch - pitch) * 0.4 + (far.pitch - pitch) * 0.16;
    const damping = (rate: number) =>
      this.started ? 1 - Math.exp(-dt * rate) : 1;
    this.yaw += (targetYaw - this.yaw) * damping(11 + speed * 3.8);
    this.pitch += (targetPitch - this.pitch) * damping(8);
    this.roll = reduced ? 0 : this.roll + (roll - this.roll) * damping(7.4);
    this.speed += (speed - this.speed) * damping(5.8);
    this.started = true;
  }
}
