import assert from "node:assert/strict";
import test from "node:test";
import {
  garageAccess,
  isFreeDriveName,
} from "../src/components/games/cukur-rallisi/garage-access";
import { VEHICLES } from "../src/components/games/cukur-rallisi/vehicles";
import {
  opening,
  trackPreparation,
  type Preparation,
} from "../src/components/games/cukur-rallisi/preparation";

test("free drive opens all cars without changing the garage balance", () => {
  const available = (name: string, points: number) => {
    const access = garageAccess(points, name);
    assert.equal(access.points, points);
    return VEHICLES.filter((car) => !access.isLocked(car)).map((car) => car.id);
  };
  for (const name of ["juju26", "JuJu26", "  JUJU26  "]) {
    assert.equal(isFreeDriveName(name), true);
    assert.deepEqual(
      available(name, 0),
      VEHICLES.map((car) => car.id),
    );
  }
  for (const name of ["", "juju", "ju ju26", "juju260", "xjuju26", "juju26."]) {
    assert.equal(isFreeDriveName(name), false);
    assert.deepEqual(available(name, 0), ["ada", "aile"]);
    assert.deepEqual(available(name, 1800), ["ada", "aile", "gecit"]);
  }
});

test("ready means a frame was drawn, in either engine / texture completion order", () => {
  for (const first of ["engine", "maps"]) {
    const states: Preparation[] = [opening];
    const loading = trackPreparation((value) => states.push(value));
    loading.started();
    loading.context();
    if (first === "engine") loading.engine();
    for (let n = 1; n <= 9; n++) loading.maps(n / 9);
    if (first === "maps") loading.engine();
    assert.equal(states.at(-1)?.stage, "building");
    loading.scene();
    assert.ok(states.every(({ percent }) => percent >= 0 && percent < 100));
    loading.ready();
    assert.deepEqual(states.at(-1), { percent: 100, stage: "ready" });
    assert.ok(
      states.every(
        ({ percent }, i) => i === 0 || percent >= states[i - 1].percent,
      ),
    );
  }
});

test("switching to Canvas never rewinds progress or blocks a later WebGL upgrade", () => {
  const states: Preparation[] = [];
  const loading = trackPreparation((value) => states.push(value));
  loading.started();
  loading.context();
  loading.engine();
  loading.maps(0.8);
  const before = states.at(-1)!.percent;
  loading.classic();
  assert.deepEqual(states.at(-1), { percent: before, stage: "classic" });
  loading.maps(1);
  assert.equal(states.at(-1)!.stage, "classic");
  loading.failed();
  assert.ok(states.at(-1)!.percent < 100);
  loading.scene();
  loading.ready();
  const count = states.length;
  loading.engine();
  loading.scene();
  loading.ready();
  loading.failed();
  assert.equal(states.length, count);
  assert.deepEqual(states.at(-1), { percent: 100, stage: "ready" });
});
