import test from "node:test";
import assert from "node:assert/strict";
import { drive } from "./helpers/cukur-driver";
import {
  createRun,
  step,
  clockSeconds,
  type GameState,
} from "../src/components/games/cukur-rallisi/game";
import {
  applyInput,
  FIXED_STEP,
  seededRandom,
  totalScore,
  playScore,
  replayRun,
  validateReplay,
} from "../src/components/games/cukur-rallisi/replay";
import {
  START_KURUS,
  VIDEO,
  HOLD_SECONDS,
  atTicket,
  canWatch,
  holdLeft,
} from "../src/components/games/cukur-rallisi/wallet";
import { completedPlayback } from "../src/components/games/cukur-rallisi/video-proof";
import {
  encodeChallenge,
  decodeChallenge,
  followChallenge,
} from "../src/components/games/cukur-rallisi/challenge";

function tick(s: GameState, frames: number) {
  for (let i = 0; i < frames; i++) step(s, FIXED_STEP, () => 0.55);
}

function stop(cash = START_KURUS, speed = 115, belt = true) {
  const s = createRun("gecit", seededRandom(123));
  s.cashKurus = cash;
  s.plan = {
    patrols: [{ at: 1.8, variant: 2, reveal: 0.41, kind: "concealed" }],
    wrongways: [],
  };
  s.speed = speed + 12 * FIXED_STEP;
  s.distance = 1.799;
  s.belt = belt;
  tick(s, 1);
  // A brief touch is sometimes delivered between two animation frames.
  applyInput(s, "brake-on");
  applyInput(s, "brake-off");
  tick(s, 273);
  assert.equal(s.incident?.braked, true);
  assert.equal(s.police, "documents");
  applyInput(s, "call-friend");
  assert.equal(s.police, "documents");
  applyInput(s, "documents");
  for (let i = 0; i < 140 && !atTicket(s); i++) tick(s, 1);
  assert.ok(atTicket(s));
  assert.equal(s.checkTime, 0);
  return s;
}

test("v6 • Kuruşu kuruşuna ödeme bir kez yapılır. Tek kuruş eksikse sürücü nezarete alınır", () => {
  const exact = stop(1772325);
  assert.equal(exact.police, "ticket");
  applyInput(exact, "accept-ticket");
  applyInput(exact, "accept-ticket");
  assert.equal(exact.paidKurus, 1772325);
  assert.equal(exact.cashKurus, 0);
  assert.equal(exact.incident?.settlement, "paid");
  assert.equal(exact.trafficPoints, 50);
  const missing = stop(1772324);
  assert.equal(missing.police, "custody");
  applyInput(missing, "accept-ticket");
  assert.equal(missing.police, "custody");
  assert.equal(missing.cashKurus, 1772324);
  assert.equal(missing.paidKurus, 0);
  assert.equal(missing.detentions, 1);
});

test("v6 • Reklamsız süre, duraklatma, mükerrer çıkış ve yeni turun cüzdanı", () => {
  const s = stop();
  const time = clockSeconds(s);
  s.status = "paused";
  tick(s, HOLD_SECONDS * 60 + 1);
  assert.equal(holdLeft(s), HOLD_SECONDS);
  s.status = "playing";
  tick(s, HOLD_SECONDS * 60 - 1);
  applyInput(s, "accept-ticket");
  assert.equal(s.police, "custody");
  tick(s, 1);
  assert.equal(holdLeft(s), 0);
  assert.ok(Math.abs(clockSeconds(s) - time - HOLD_SECONDS) < 1e-6);
  applyInput(s, "accept-ticket");
  applyInput(s, "accept-ticket");
  assert.equal(s.incident?.settlement, "served");
  assert.equal(s.served, 1);
  assert.equal(s.paidKurus, 0);
  assert.equal(s.cashKurus, START_KURUS);
  tick(s, 80);
  assert.equal(s.police, "none");
  assert.equal(s.trafficPoints, 50);
  assert.equal(s.fineKurus, 1772325);
  const next = createRun("gecit", seededRandom(123));
  assert.equal(next.cashKurus, START_KURUS);
  assert.equal(
    next.served +
      next.detentions +
      next.bonusPoints +
      next.fineKurus +
      next.paidKurus,
    0,
  );
});

test("v6 • En ağır ihlal, son kareye kadar ödül yok, bir ödülle erken tahliye", () => {
  const s = stop(0, 115, false);
  assert.equal(s.fineKurus, 3190185);
  assert.equal(s.trafficPoints, 60);
  assert.ok(canWatch(s));
  const score = totalScore(s),
    played = playScore(s);
  applyInput(s, "claim-video");
  assert.equal(s.cashKurus, 0);
  applyInput(s, "watch-video");
  tick(s, 120);
  applyInput(s, "watch-video");
  tick(s, VIDEO.seconds * 60 - 1);
  applyInput(s, "claim-video");
  applyInput(s, "accept-ticket");
  assert.equal(s.police, "custody");
  assert.equal(s.bonusPoints, 0);
  tick(s, 1);
  applyInput(s, "claim-video");
  assert.equal(s.cashKurus, VIDEO.kurus);
  assert.equal(playScore(s), played + VIDEO.points);
  assert.equal(totalScore(s), score);
  assert.equal(canWatch(s), false);
  applyInput(s, "watch-video");
  applyInput(s, "claim-video");
  applyInput(s, "belt");
  assert.equal(s.belt, true);
  applyInput(s, "accept-ticket");
  applyInput(s, "claim-video");
  assert.equal(s.cashKurus, VIDEO.kurus - 3190185);
  assert.equal(s.paidKurus, 3190185);
  assert.equal(s.bonusPoints, VIDEO.points);
  assert.equal(s.trafficPoints, 60);
  assert.equal(s.fineKurus, 3190185);
  assert.equal(s.police, "leaving");
  assert.equal(s.served, 0);
  assert.equal(s.penalty, 18);
});

test("v6 • Video sırasında ücretsiz çıkış açılırsa sürücü boş yere borçlandırılmaz", () => {
  const s = stop();
  tick(s, (HOLD_SECONDS - 2) * 60);
  applyInput(s, "watch-video");
  tick(s, VIDEO.seconds * 60);
  applyInput(s, "claim-video");
  applyInput(s, "accept-ticket");
  assert.equal(s.cashKurus, START_KURUS + VIDEO.kurus);
  assert.equal(s.paidKurus, 0);
  assert.equal(s.served, 1);
  assert.equal(s.trafficPoints, 50);
});

test("v6 • Kesik, hızlandırılmış, sona sarılmış veya süre tutmayan oynatma ödül kazandırmaz", () => {
  const proof = {
    ended: true,
    duration: VIDEO.seconds,
    playbackRate: 1,
    played: { length: 1, start: () => 0, end: () => VIDEO.seconds },
  };
  assert.ok(completedPlayback(proof, 8000));
  assert.equal(completedPlayback({ ...proof, ended: false }, 8000), false);
  assert.equal(completedPlayback({ ...proof, playbackRate: 2 }, 8000), false);
  assert.equal(completedPlayback(proof, 4000), false);
  assert.equal(completedPlayback({ ...proof, duration: 1 }, 8000), false);
  for (const change of [
    { length: 0 },
    { length: 2 },
    { start: () => 7 },
    { end: () => 4 },
  ])
    assert.equal(
      completedPlayback(
        { ...proof, played: { ...proof.played, ...change } },
        8100,
      ),
      false,
    );
});

test("v6 • Ödemeler, ödüller ve ücretsiz tahliyeler altı çevirmeden sonra da doğrulanır", () => {
  for (const reward of [true, false]) {
    const seed = 918273;
    const { s, inputs, frame } = drive(seed, "gecit", {
      ignoreRadar: true,
      noBelt: true,
      reward,
    });
    assert.equal(s.status, "won");
    assert.equal(s.stops, 6);
    assert.equal(s.detentions, reward ? 1 : 6);
    assert.equal(s.bonusPoints, reward ? 6 * VIDEO.points : 0);
    assert.equal(s.served, reward ? 0 : 6);
    assert.ok(s.cashKurus >= 0);
    assert.equal(s.paidKurus, reward ? s.fineKurus : 0);
    assert.equal(
      s.cashKurus + s.paidKurus,
      START_KURUS + (reward ? 6 * VIDEO.kurus : 0),
    );
    assert.equal(s.stops, s.checkpoints);
    assert.equal(validateReplay({ inputs, frames: frame })?.frames, frame);
    assert.deepEqual(replayRun(seed, frame, inputs, "gecit"), s);
    const code = encodeChallenge(seed, "gecit", frame, inputs);
    const c = decodeChallenge(code)!;
    assert.equal(c.rules, 6);
    assert.equal(c.time, clockSeconds(s));
    assert.deepEqual(c.inputs, inputs);
    const ghost = followChallenge(c);
    for (let i = 0; i < frame; i++) ghost.step();
    assert.equal(ghost.read().km, 30);
  }
});

test("v5 • Eski davet bağlantıları çalışır, yeni turlar telefon girdisini kabul etmez", () => {
  const invitation =
    "BQIAAAAr6EENDALkaIYhjguyCaREiyH2D84MsgnxWvAagIABURGQIJAooQIQkRG0CochBr4LsgmxKqBOhB-KIZYKvgmyCfAF0QnBRA";
  const previous = decodeChallenge(invitation)!;
  assert.equal(previous.rules, 5);
  assert.equal(previous.stops, 4);
  assert.ok(Math.abs(previous.time - 164.4) < 1e-6);
  assert.ok(previous.inputs.some(([, a]) => a === "call-friend"));
  assert.equal(validateReplay(previous), null);
  assert.ok(validateReplay(previous, 5));
  assert.equal(
    validateReplay({ inputs: [[1, "claim-video"]], frames: 100 }, 5),
    null,
  );
  assert.equal(
    validateReplay({ inputs: [[1, "watch-video"]], frames: 100 }, 5),
    null,
  );
});
