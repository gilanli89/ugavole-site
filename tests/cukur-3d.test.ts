import { strict as assert } from "node:assert";
import test from "node:test";
import {
  fresh,
  createRun,
  step,
  type Obstacle,
} from "../src/components/games/cukur-rallisi/game";
import {
  FIXED_STEP,
  seededRandom,
} from "../src/components/games/cukur-rallisi/replay";
import {
  MotionFrames,
  Resolution,
} from "../src/components/games/cukur-rallisi/presentation";
import {
  FINISH,
  LANE,
  MEDIAN,
  METRES,
  NEAR_EDGE,
  FAR_EDGE,
  pointAt,
  roadX,
  obstacleMetres,
} from "../src/components/games/cukur-rallisi/world/track";

test("the full 30 km course has continuous unit tangents, slopes and separated lanes", () => {
  assert.equal(FINISH, 30 * METRES);
  assert.ok(NEAR_EDGE < roadX(0) && roadX(0) < roadX(1));
  assert.equal(roadX(2) - roadX(1), LANE);
  assert.ok(roadX(2) < MEDIAN && MEDIAN < roadX(3));
  assert.ok(roadX(3) < roadX(4) && roadX(4) < FAR_EDGE);
  for (let s = 0; s <= FINISH; s++) {
    const p = pointAt(s),
      q = pointAt(s + 1);
    assert.ok(Math.abs(Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z) - 1) < 1e-9);
    assert.ok(Math.abs(q.yaw - p.yaw) < 0.023);
    assert.ok(Math.abs(q.pitch - p.pitch) < 0.004);
    const left = pointAt(s + 0.5, roadX(1)),
      right = pointAt(s + 0.5, roadX(2));
    assert.ok(
      Math.abs(Math.hypot(left.x - right.x, left.z - right.z) - LANE) < 1e-9,
    );
    assert.equal(left.y, right.y);
  }
});

test("fixed-step collision depth meets the front axle or bumper and follows the real closing velocity", () => {
  const hole: Obstacle = { id: 1, lane: 1, z: 0.08, type: "hole", speed: 0 };
  assert.equal(obstacleMetres(hole), 1.1);
  assert.equal(obstacleMetres({ ...hole, type: "barrier" }), 2);
  assert.equal(obstacleMetres({ ...hole, type: "traffic" }), 3.95);
  const random = seededRandom(1001),
    s = createRun("ada", random);
  s.speed = 71;
  s.throttle = true;
  s.objects = [
    { ...hole, z: 0.76 },
    { ...hole, id: 2, z: 0.69, speed: 50, type: "traffic" },
    { ...hole, id: 3, z: 0.46, speed: 65, type: "wrongway" },
  ];
  const start = s.objects.map(obstacleMetres);
  step(s, FIXED_STEP, random);
  const distance = s.distance * METRES;
  assert.ok(Math.abs(distance - (s.speed / 3.6) * FIXED_STEP) < 1e-10);
  const traffic = [0, 50, -65];
  for (let i = 0; i < 3; i++) {
    const target = start[i] - distance + (traffic[i] * FIXED_STEP) / 3.6;
    assert.ok(Math.abs(obstacleMetres(s.objects[i]) - target) < 1e-9);
  }
});

test("interpolation never changes replay state and tracks traffic by ID when an obstacle leaves", () => {
  const animation = new MotionFrames(),
    s = fresh();
  s.status = "playing";
  s.speed = 88;
  s.objects = [
    { id: 1, z: 0.11, type: "hole", lane: 1, speed: 0 },
    {
      id: 2,
      z: 0.31,
      type: "traffic",
      lane: 1.26,
      speed: 50,
      target: 2,
      signal: 0,
    },
  ];
  animation.capture(s);
  s.objects.shift();
  s.distance = 0.006;
  s.travel = 0.015;
  s.visualLane = 1.4;
  s.objects[0].z = 0.27;
  s.objects[0].lane = 1.34;
  const copy = structuredClone(s);
  const mid = animation.sample(s, 0.5);
  assert.equal(mid.distance, 0.003);
  assert.equal(mid.travel, 0.0075);
  assert.equal(mid.visualLane, 1.2);
  assert.ok(Math.abs(mid.objects[0].z - 0.29) < 1e-9);
  assert.equal(mid.objects[0].lane, 1.3);
  assert.deepEqual(s, copy);
  s.status = "paused";
  assert.equal(animation.sample(s, 0.4), s);
  const next = createRun("aile", seededRandom(8));
  next.speed = 7;
  next.objects = [{ id: 2, z: 0.66, type: "hole", lane: 2, speed: 0 }];
  animation.capture(next);
  assert.deepEqual(animation.sample(next, 0.22).objects, next.objects);
});

test("mobile rendering keeps a pixel budget and responds to sustained load, not a single frame", () => {
  const resolution = new Resolution();
  assert.equal(resolution.ratio(390, 844, 3), 1.8);
  assert.equal(resolution.ratio(1280, 720, 1), 1);
  const big = resolution.ratio(3840, 2160, 2);
  assert.ok(big ** 2 * 3840 * 2160 <= 2300000.1);
  resolution.measure(0.9);
  resolution.measure(0.095);
  assert.equal(resolution.ratio(390, 844, 3), 1.8);
  for (let i = 0; i < 360; i++) resolution.measure(1 / 27);
  const reduced = resolution.ratio(390, 844, 3);
  assert.ok(reduced >= 1 && reduced < 1.4);
  for (let i = 0; i < 1200; i++) resolution.measure(1 / 60);
  assert.equal(resolution.ratio(390, 844, 3), 1.8);
});
