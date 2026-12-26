import { test } from "node:test";
import assert from "node:assert/strict";
import { drive } from "./helpers/cukur-driver";
import {
  windowOpening,
  handoff,
} from "../src/components/games/cukur-rallisi/world/cabin";
import {
  ENGINE_VOICES,
  transmission,
} from "../src/components/games/cukur-rallisi/engine-voices";
import {
  farEdge,
  LANE,
  FAR_EDGE,
  pointAt,
  reservation,
  roadX,
} from "../src/components/games/cukur-rallisi/world/track";
import { VEHICLES } from "../src/components/games/cukur-rallisi/vehicles";
import {
  makePlan,
  limitAt,
  ZONES,
  BELT_FINE,
  RADAR_FINE,
} from "../src/components/games/cukur-rallisi/encounters";
import {
  createRun,
  step,
  type GameState,
  formatTime,
  clockSeconds,
  move,
  lanePosition,
  steerLane,
  assistedSpeed,
  finishBonus,
} from "../src/components/games/cukur-rallisi/game";
import {
  seededRandom,
  applyInput,
  FIXED_STEP as dt,
  replayRun,
  validateReplay,
  MAX_FRAMES,
  MAX_INPUTS,
  totalScore,
  type ReplayInput,
} from "../src/components/games/cukur-rallisi/replay";
import {
  encodeChallenge,
  decodeChallenge,
  followChallenge,
  challengeResult,
} from "../src/components/games/cukur-rallisi/challenge";
import {
  DuelRoom,
  duelInterval,
  validRacer,
  resultFor,
  roomCode,
  type Racer,
} from "../src/components/games/cukur-rallisi/duel";

function cross(speed: number, belt: boolean, variant = 0, at = 1.8) {
  const s = createRun("simsek", seededRandom(123), 5);
  s.plan = {
    patrols: [{ at, variant, reveal: 0.33, kind: "handheld" }],
    wrongways: [],
  };
  s.belt = belt;
  s.speed = speed + 12 * dt;
  s.distance = at - 0.001;
  step(s, dt, () => 0.55);
  return s;
}
function advance(s: GameState, phase: GameState["police"]) {
  for (let i = 0; i < 200 && s.police !== phase; i++) step(s, dt, () => 0.55);
  assert.equal(s.police, phase);
}

test("v5 • her turdaki ekip sayısı, yerleri, görünme mesafesi ve görev değişir", () => {
  const counts = new Set<number>(),
    kinds = new Set<string>(),
    places = new Set<number>();
  for (let seed = 0; seed < 400; seed++) {
    const plan = makePlan(seededRandom(seed));
    assert.deepEqual(plan, makePlan(seededRandom(seed)));
    const { patrols, wrongways } = plan;
    counts.add(patrols.length);
    places.add(patrols[0].at);
    assert.equal(new Set(patrols.map((p) => p.variant)).size, patrols.length);
    for (const [i, p] of patrols.entries()) {
      assert.ok(p.at >= 1.5 && p.at < 28.3);
      assert.ok(p.reveal >= 0.17 && p.reveal < 0.75);
      if (i > 0) assert.ok(p.at - patrols[i - 1].at > 2.3);
      for (const w of wrongways)
        assert.ok(p.at <= w - 2.75 || p.at >= w + 0.64);
      kinds.add(p.kind);
    }
  }
  assert.deepEqual([...counts].sort(), [4, 5, 6]);
  assert.deepEqual([...kinds].sort(), ["concealed", "handheld", "tripod"]);
  assert.ok(places.size >= 395);
});

test("v5 • boşta beklemek dereceyi etkilemez, ceza eşit biçimde süreye eklenir", () => {
  const s = createRun("ada", seededRandom(1));
  for (let i = 0; i < 330; i++) step(s, dt, () => 0.5);
  assert.equal(clockSeconds(s), 0);
  assert.equal(s.distance, 0);
  assert.equal(s.belt, true);
  assert.equal(s.limiter, false);
  applyInput(s, "gas-on");
  for (let i = 0; i < 100; i++) step(s, dt, () => 0.5);
  assert.equal(formatTime(clockSeconds(s)), "00:01,67");
  assert.equal(formatTime(59.999), "01:00,00");
  const clean = finishBonus(s);
  s.stops = 1;
  s.penalty = 6;
  assert.equal(formatTime(clockSeconds(s)), "00:07,67");
  assert.ok(clean - finishBonus(s) > 1000);
});

test("v5 • sınırda geçiş serbest, kemer ve hız tek tek ve birlikte ölçülür", () => {
  for (const [at, limit] of ZONES) assert.equal(limitAt(at), limit);
  assert.equal(limitAt(2.149), 70);
  assert.equal(limitAt(2.15), 100);
  const ok = cross(70, true);
  assert.equal(ok.police, "none");
  assert.equal(ok.score, 100);
  assert.equal(ok.radarsPassed, 1);
  assert.equal(ok.stops, 0);
  const belt = cross(70, false);
  assert.equal(belt.radarTickets, 0);
  assert.equal(belt.penalty, 6);
  assert.equal(belt.spent, BELT_FINE);
  assert.equal(belt.stops, 1);
  const fast = cross(70.001, true);
  assert.equal(fast.radarTickets, 1);
  assert.equal(fast.penalty, 7);
  assert.equal(fast.incident?.speed, 71);
  assert.equal(fast.spent, RADAR_FINE);
  assert.equal(cross(100, true).penalty, 7);
  const both = cross(101, false);
  assert.equal(both.incident?.points, RADAR_FINE + BELT_FINE);
  assert.equal(both.penalty, 18);
  assert.equal(both.stops, 1);
  assert.equal(both.radarTickets, 1);
  assert.equal(cross(100, true, 0, 2.15).stops, 0);
});

test("v5 • polis kenara alır, kontrolü yürütür, tutanak çıkmadan bırakamaz", () => {
  const s = cross(96, false, 4, 6.1);
  assert.equal(s.police, "approach");
  const e = s.incident!;
  assert.equal(e.limit, 80);
  for (const act of [
    "right",
    "belt",
    "limiter",
    "accept-ticket",
    "documents",
  ] as const)
    applyInput(s, act);
  assert.equal(s.belt, false);
  assert.equal(s.limiter, false);
  assert.equal(s.police, "approach");
  applyInput(s, "brake-on");
  advance(s, "walking");
  assert.equal(s.speed, 0);
  assert.equal(s.visualLane, 0);
  assert.equal(e.braked, true);
  assert.equal(s.distance, e.stopAt);
  advance(s, "documents");
  applyInput(s, "documents");
  assert.equal(s.police, "documents");
  applyInput(s, "renew-ehliyet");
  applyInput(s, "renew-ehliyet");
  assert.equal(s.renewals, 1);
  assert.equal(s.spent, e.points + 120);
  applyInput(s, "documents");
  assert.equal(s.police, "documents");
  applyInput(s, "inspection");
  assert.equal(s.police, "task");
  advance(s, "documents");
  applyInput(s, "documents");
  assert.equal(s.police, "checking");
  advance(s, "ticket");
  applyInput(s, "belt");
  assert.ok(s.belt);
  assert.equal(e.belted, false);
  assert.equal(e.speed, 96);
  assert.equal(e.seconds, 13);
  assert.equal(s.penalty, 13);
  applyInput(s, "accept-ticket");
  assert.equal(s.police, "leaving");
  advance(s, "none");
  assert.equal(s.checkpoints, 1);
  assert.equal(s.lane, 1);
  assert.equal(s.incident, null);
  assert.equal(s.taskDone, false);
});

test("v5 • geç fren ve tek kullanımlık telefon hakkı cezayı silemez", () => {
  const s = cross(99, true, 0, 6.2);
  assert.equal(s.penalty, 7);
  advance(s, "walking");
  advance(s, "documents");
  assert.equal(s.penalty, 10);
  assert.equal(s.incident?.braked, false);
  applyInput(s, "call-friend");
  assert.equal(s.police, "calling");
  advance(s, "documents");
  assert.equal(s.phoneUsed, true);
  applyInput(s, "documents");
  advance(s, "ticket");
  assert.equal(s.penalty, 10);
  assert.equal(s.spent, RADAR_FINE);
  applyInput(s, "accept-ticket");
  advance(s, "none");
  s.police = "documents";
  applyInput(s, "call-friend");
  assert.equal(s.police, "documents");
});

test("v5 • kemersiz çarpışma daha fazla hasar verir, sınırlayıcı anında durdurmaz", () => {
  function remaining(belt: boolean) {
    const s = createRun("ada", seededRandom(32));
    s.speed = 88;
    s.belt = belt;
    s.objects.push({ type: "hole", lane: 1, id: 1, z: 0.081, speed: 0 });
    step(s, dt, () => 0.4);
    return s.health;
  }
  assert.equal(remaining(true), 73);
  assert.equal(remaining(false), 62);
  const s = createRun("simsek", seededRandom(12));
  s.speed = 130;
  s.distance = 1.11;
  applyInput(s, "limiter");
  step(s, dt, () => 0.4);
  assert.ok(s.speed > 125 && s.speed < 130);
  assert.ok(assistedSpeed(26.95) < 100);
  assert.equal(assistedSpeed(27), 60);
});

test("v5 • direksiyon yüksek hızda daha yumuşak, ters komutta yanal hız korunuyor", () => {
  const s = createRun("ada", seededRandom(32));
  s.speed = 135;
  const slow = { ...s, speed: 30 };
  move(s, 1);
  move(slow, 1);
  steerLane(s, dt);
  steerLane(slow, dt);
  assert.ok(s.visualLane > 1 && s.visualLane < slow.visualLane);
  for (let i = 0; i < 5; i++) steerLane(s, dt);
  const before = s.visualLane,
    velocity = s.laneVelocity;
  assert.ok(velocity > 0);
  move(s, -1);
  assert.equal(s.laneVelocity, velocity);
  steerLane(s, dt);
  assert.ok(s.visualLane > before);
  for (let i = 0; i < 80; i++) steerLane(s, dt);
  assert.equal(s.visualLane, 1);
  for (const dir of [-1, 1, 1, -1, -1]) {
    move(s, dir);
    const fast = { ...s };
    for (let i = 0; i < 12; i++) {
      const prev = lanePosition(s.visualLane);
      steerLane(s, dt);
      assert.ok(Math.abs(lanePosition(s.visualLane) - prev) < 0.1);
    }
    steerLane(fast, dt * 12);
    assert.ok(Math.abs(fast.visualLane - s.visualLane) < 1e-7);
    for (let i = 0; i < 80; i++) steerLane(s, dt);
    assert.equal(s.visualLane, s.lane);
  }
});

test("v5 • beş araçta kurallı ve ihlalli sürüşlerin tamamı sunucuda aynen oynatılır", () => {
  for (let seed = 1; seed <= 25; seed++) {
    const vehicle = VEHICLES[seed % VEHICLES.length].id;
    for (const options of [
      {},
      { noBelt: true },
      { ignoreRadar: true, noBrake: true },
    ]) {
      const { s, inputs, frame } = drive(seed, vehicle, {
        ...options,
        rules: 5,
      });
      assert.equal(s.status, "won", String(seed) + " " + vehicle);
      assert.equal(s.radarsPassed, s.plan.patrols.length);
      assert.equal(s.stops, s.checkpoints);
      if (!options.ignoreRadar) assert.equal(s.radarTickets, 0);
      if (options.noBelt) assert.equal(s.stops, s.plan.patrols.length);
      else if (!options.ignoreRadar) assert.equal(s.stops, 0);
      const replay = replayRun(seed, frame, inputs, vehicle, 5);
      assert.deepEqual(replay, s);
      assert.equal(totalScore(replay!), totalScore(s));
    }
  }
});

test("v5 • meydan okuma aracın ve parkurun yalnızca doğrulanmış sürüşünü taşır", () => {
  const seed = 0xffffffff,
    vehicle = "simsek";
  const run = drive(seed, vehicle);
  const inputs: ReplayInput[] = run.inputs.map(([at, a]) => [at + 180, a]);
  const text = encodeChallenge(seed, vehicle, run.frame + 180, inputs);
  assert.match(text, /^[A-Za-z0-9_-]+$/);
  const c = decodeChallenge(text)!;
  assert.ok(c);
  assert.equal(c.vehicle, vehicle);
  assert.equal(c.seed, seed);
  assert.equal(c.delay, 180);
  assert.deepEqual(c.inputs, inputs);
  assert.ok(Math.abs(clockSeconds(run.s) - c.time) < 1e-7);
  const rival = followChallenge(c);
  assert.equal(rival.ghost()?.km, 0);
  assert.equal(rival.ghost()?.vehicle, vehicle);
  for (let i = 0; i < run.frame; i++) rival.step();
  assert.equal(rival.read().km, 30);
  assert.equal(rival.ghost(), undefined);
  assert.equal(challengeResult(c, run.s), "Berabere!");
  assert.equal(
    challengeResult({ ...c, time: 1, stops: 1 }, run.s),
    "Temiz turla kazandın!",
  );
  assert.equal(
    challengeResult(c, { ...run.s, stops: 1 }),
    "Rakip temiz turla kazandı",
  );
  assert.equal(decodeChallenge(text.slice(0, -8)), null);
  for (const bad of [
    "",
    "!",
    "%00",
    "AA".repeat(5500),
    encodeChallenge(1, "ada", 100, [[0, "gas-on"]]),
    text + "$",
  ])
    assert.equal(decodeChallenge(bad), null);
  assert.equal(encodeChallenge(2, "ada", MAX_FRAMES + 1, []), "");
  assert.equal(
    validateReplay({
      frames: 1000,
      inputs: [
        [2, "limiter"],
        [1, "belt"],
      ],
    }),
    null,
  );
  assert.equal(
    validateReplay({
      frames: 1000,
      inputs: new Array(MAX_INPUTS + 1).fill([0, "belt"]),
    }),
    null,
  );
});

test("v5 • düello yalnızca geçerli durumları gösterir ve temiz tura öncelik verir", () => {
  const me: Racer = {
    km: 30,
    lane: 1,
    speed: 98,
    elapsed: 119.4,
    acceleration: 0,
    cost: 0,
    status: "won",
  };
  assert.ok(validRacer(me));
  for (const bad of [
    { km: 12 },
    { lane: -1 },
    { cost: -3 },
    { elapsed: NaN },
    { speed: Infinity },
    { status: "invalid" },
  ]) {
    assert.equal(validRacer({ ...me, ...bad }), false);
  }
  const other = { ...me, elapsed: 87, cost: 6 };
  assert.equal(resultFor(me, other), "Temiz turla kazandın");
  assert.equal(resultFor(other, me), "Rakibin temiz turla kazandı");
  assert.equal(resultFor(me, { ...me, elapsed: 119.41 }), "Yarışı kazandın");
  assert.equal(resultFor(me, { ...me, status: "running" }), "");
  assert.equal(resultFor(me, { ...me, status: "over" }), "Yarışı kazandın");
  assert.equal(resultFor(me, me), "Berabere");
  const id = "aec1".repeat(8);
  assert.equal(roomCode("#duello=" + id), id);
  assert.equal(roomCode("#duello=" + id + "&"), undefined);
  assert.equal(roomCode("#duello=abc"), undefined);
});

test("Düello bir telefon kesintisinden sonra iki tarafın da yeniden haber göndermesine izin verir", () => {
  assert.equal(duelInterval(110, "playing", false, false), 250);
  assert.equal(duelInterval(110, "paused", false, false), 1050);
  assert.equal(duelInterval(200, "won", true, false), 2400);
  assert.equal(duelInterval(200, "over", true, true), 480);
  for (const age of [8100, 40000, 90000, 179999]) {
    for (const phase of ["playing", "paused", "won", "over"] as const) {
      assert.equal(duelInterval(age, phase, false, false), 2000);
    }
  }
  assert.equal(duelInterval(180000, "playing", false, false), null);
});

test("Davet her iki garajı aynı modelde buluşturur, rövanş da aynı araçladır", () => {
  for (const car of VEHICLES) {
    const host = new DuelRoom(undefined, car.id);
    const guest = new DuelRoom(roomCode("#duello=" + host.code));
    assert.ok(host.host && !guest.host);
    assert.equal(host.vehicle, car.id);
    assert.equal(guest.vehicle, car.id);
    assert.equal(host.seed, guest.seed);
    assert.equal(host.code, guest.code);
    assert.equal(roomCode("#duello=" + host.code + "-yok"), undefined);
    assert.equal(roomCode("#duello=" + host.code + "?araç=ada"), undefined);
    assert.equal(host.code.length, car.id === "ada" ? 32 : 33 + car.id.length);
    host.close();
    guest.close();
  }
});

test("Cam ve memurun evrak hareketi beş kaporta yüksekliğinde de işlem sırasına uyar", () => {
  const windows = {
    ada: [1.024, 1.419],
    aile: [0.933, 1.328],
    gecit: [0.943, 1.289],
    mesarya: [1.262, 1.877],
    simsek: [0.835, 1.162],
  };
  for (const { id } of VEHICLES) {
    const s = cross(121, false);
    s.vehicle = id;
    assert.equal(windowOpening(s, false), 0);
    assert.equal(handoff(s), undefined);
    s.police = "walking";
    s.checkTime = 1;
    assert.ok(windowOpening(s, false) > 0.3 && windowOpening(s, false) < 1);
    s.police = "ticket";
    assert.equal(windowOpening(s, false), 1);
    const slip = handoff(s)!;
    const [low, high] = windows[id];
    assert.equal(slip.extend, 1);
    assert.ok(slip.y > low && slip.y < high);
    s.police = "leaving";
    s.checkTime = 0.17;
    assert.ok(handoff(s)!.take > 0);
    assert.equal(windowOpening(s, false), 1);
    s.checkTime = 1.22;
    assert.equal(windowOpening(s, false), 0);
  }
});

test("v5 • iniş virajı kesintisiz açılır, refüj genişlese de şeritler sabit kalır", () => {
  assert.equal(reservation(1140), 0);
  assert.equal(reservation(1410), 4.8);
  assert.equal(reservation(1701), 0);
  for (let s = 1150; s <= 1720; s++) {
    assert.ok(Math.abs(reservation(s) - reservation(s + 1)) < 0.065);
    assert.ok(farEdge(s) >= FAR_EDGE);
    assert.ok(Math.abs(farEdge(s) - reservation(s) - FAR_EDGE) < 1e-10);
    const left = pointAt(s, roadX(3) + reservation(s));
    const right = pointAt(s, roadX(4) + reservation(s));
    assert.ok(
      Math.abs(Math.hypot(left.x - right.x, left.z - right.z) - LANE) < 1e-9,
    );
    if (s >= 1300 && s < 1550) {
      const delta = pointAt(s + 1).yaw - pointAt(s).yaw;
      assert.ok(delta <= 0 && delta > -0.002);
    }
  }
  assert.equal(pointAt(1560).yaw, pointAt(1600).yaw);
  assert.ok(pointAt(1654).yaw > pointAt(1610).yaw);
});

test("v5 • her modelde devir ibresi ile motorun vites anı aynı", () => {
  for (const { id, speed } of VEHICLES) {
    const start = transmission(id, 0);
    assert.equal(start.gear, 0);
    assert.ok(start.revs > 0 && start.revs < 1000);
    const step = ENGINE_VOICES[id].gearSpan;
    for (let kmh = step; kmh < speed; kmh += step) {
      const before = transmission(id, kmh - 0.001);
      const after = transmission(id, kmh);
      assert.equal(after.gear, Math.min(kmh / step, 5));
      if (before.gear < 5) {
        assert.equal(after.gearSpeed, 0);
        assert.ok(before.revs > after.revs);
      }
    }
    assert.ok(transmission(id, speed).revs < 8000);
  }
});
