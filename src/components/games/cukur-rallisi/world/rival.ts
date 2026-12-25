import { Group } from "three";
import type { VehicleId } from "../vehicles";
import type { Ghost } from "../duel";
import { place, Parts, painted } from "./geometry";
import { decal } from "./officer";
import { buildCar, shadowPatch, type Finishes } from "./vehicles";
import { METRES, roadX } from "./track";

// Cosmetic rival. Never insert a remote packet into a player's collision
// objects or change the local simulation. Ease short network corrections.
export function makeRival(finish: Finishes, id: VehicleId) {
  const group = new Group(),
    car = buildCar(id, finish, true);
  const pin = new Group(),
    chevron = new Parts();
  for (const d of [-1, 1])
    chevron.rod([0, 1.83, 0], [0.19 * d, 1.984, 0], 0.045, "#17efff");
  chevron.attach(pin, finish.lamps, false);
  const badge = painted(256, 84, (c) => {
    c.fillStyle = "#082034";
    c.beginPath();
    c.roundRect(0, 0, 256, 84, 21);
    c.fill();
    c.fillStyle = "#5ff6ff";
    c.font = "900 62px Arial";
    c.textAlign = "center";
    c.fillText("RAKİP", 128, 66);
  });
  decal(pin, badge, 0.93, 0.307, 0, 2.264, 0);
  group.add(car.group, pin);
  const patch = shadowPatch(group, finish, 2.97, 4.43, 0.06);
  patch.material = finish.shade.clone();
  patch.material.color.set("#49dfff");
  group.visible = false;
  let metres = 0,
    lane = 1;
  return {
    group,
    id,
    update(
      other: Ghost | undefined,
      s: number,
      offset: number,
      dt: number,
      night: boolean,
    ) {
      if (!other || other.km * METRES - s < -5 || other.km * METRES - s > 128) {
        group.visible = false;
        return;
      }
      const blend = group.visible ? 1 - Math.exp(-dt * 13) : 1;
      const move = other.lane - lane;
      metres += (other.km * METRES - metres) * blend;
      lane += move * blend;
      const x = roadX(lane),
        gap = metres - s;
      group.visible = true;
      place(group, metres, x);
      // When trajectories overlap, retain the pin and clear the sight line.
      car.group.visible = patch.visible =
        gap > 3.95 || Math.abs(x - offset) > 1.94;
      pin.visible = car.group.visible;
      car.group.rotation.y = -Math.tanh(move) * 0.21;
      car.update(metres, other.brake, -Math.tanh(move) * 0.24, night);
      pin.scale.setScalar(Math.max(1, Math.min(4, gap / 13)));
      pin.position.y = 1.85 * (1 - pin.scale.y);
    },
  };
}
