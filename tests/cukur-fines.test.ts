import test from "node:test";
import assert from "node:assert/strict";
import {
  trafficFine,
  formatFine,
} from "../src/components/games/cukur-rallisi/traffic-fines";
import {
  createRun,
  step,
  signTicket,
  showDocuments,
  toggleBelt,
  renewDocument,
  type GameState,
} from "../src/components/games/cukur-rallisi/game";
import {
  FIXED_STEP as dt,
  seededRandom,
} from "../src/components/games/cukur-rallisi/replay";

test("KKTC roadside tariff uses absolute excess, inclusive 20 and 40, with integer kuruş", () => {
  for (const limit of [60, 70, 80, 90, 100, 110]) {
    for (const [excess, code, kurus, points] of [
      [-1, null, 0, 0],
      [0, null, 0, 0],
      [1, "001", 708930, 10],
      [20, "001", 708930, 10],
      [21, "002", 1063395, 30],
      [40, "002", 1063395, 30],
      [41, "161", 1772325, 50],
      [110, "161", 1772325, 50],
    ] as const) {
      for (const belted of [true, false]) {
        const fine = trafficFine(limit + excess, limit, belted);
        assert.equal(fine.speeding?.code ?? null, code);
        assert.equal(fine.belt?.code ?? null, belted ? null : "072");
        assert.equal(fine.excess, Math.max(0, excess));
        assert.equal(fine.kurus, kurus + (belted ? 0 : 1417860));
        assert.equal(fine.penaltyPoints, points + (belted ? 0 : 10));
      }
    }
  }
});

function atCheckpoint(
  s: GameState,
  speed: number,
  at: number,
  variant: number,
) {
  s.plan.patrols.push({ at, variant, kind: "handheld", reveal: 0.33 });
  s.speed = speed + 12 * dt;
  s.distance = at - 0.001;
  step(s, dt, () => 0.55);
}
function reach(s: GameState, phase: GameState["police"]) {
  for (let i = 0; i < 375 && s.police !== phase; i++) step(s, dt, () => 0.55);
  assert.equal(s.police, phase);
}

test("the two photographed stops retain the radar speed, fine and points from documents to ticket", () => {
  for (const [at, variant, speed, limit, excess, amount, penaltyPoints] of [
    [18, 1, 142, 110, 32, "10.633,95 TL", 30],
    [14.6, 2, 135, 90, 45, "17.723,25 TL", 50],
  ] as const) {
    const s = createRun("gecit", seededRandom(44));
    s.plan = { patrols: [], wrongways: [] };
    atCheckpoint(s, speed, at, variant);
    assert.equal(s.spent, 180);
    assert.equal(s.penalty, 12);
    reach(s, "documents");
    const data = s.incident!;
    assert.equal(s.speed, 0);
    assert.equal(data.speed, speed);
    assert.equal(data.limit, limit);
    assert.equal(data.fine.excess, excess);
    assert.equal(formatFine(data.fine.kurus), amount);
    assert.equal(data.fine.penaltyPoints, penaltyPoints);
    if (variant === 1) {
      renewDocument(s, "ehliyet");
      renewDocument(s, "sigorta");
      assert.equal(s.spent, 500);
    } else {
      renewDocument(s, "ruhsat");
      assert.equal(s.spent, 340);
    }
    showDocuments(s);
    reach(s, variant === 1 ? "ticket" : "custody");
    assert.equal(formatFine(s.incident!.fine.kurus), amount);
    assert.equal(s.penalty, 15);
    const before = s.cashKurus;
    signTicket(s);
    if (variant === 2) {
      assert.equal(s.police, "custody");
      assert.equal(s.cashKurus, before);
      for (let i = 0; i < 1200; i++) step(s, dt, () => 0.55);
      signTicket(s);
    }
    signTicket(s);
    assert.equal(s.cashKurus, before - (variant === 1 ? data.fine.kurus : 0));
    reach(s, "none");
    assert.equal(s.incident, null);
    assert.equal(formatFine(s.fineKurus), amount);
    assert.equal(s.trafficPoints, penaltyPoints);
  }
});

test("a late belt change cannot erase a fine and new races start with no outstanding totals", () => {
  const s = createRun("gecit", seededRandom(177));
  s.plan = { patrols: [], wrongways: [] };
  s.belt = false;
  atCheckpoint(s, 70, 1.6, 2);
  reach(s, "documents");
  assert.equal(s.incident!.fine.speeding, null);
  assert.equal(formatFine(s.fineKurus), "14.178,60 TL");
  showDocuments(s);
  reach(s, "ticket");
  signTicket(s);
  reach(s, "none");
  atCheckpoint(s, 142, 18, 1);
  reach(s, "documents");
  assert.equal(formatFine(s.incident!.fine.kurus), "24.812,55 TL");
  assert.equal(s.incident!.fine.penaltyPoints, 40);
  renewDocument(s, "ehliyet");
  renewDocument(s, "sigorta");
  showDocuments(s);
  reach(s, "custody");
  toggleBelt(s);
  assert.equal(s.belt, true);
  assert.equal(s.incident!.belted, false);
  assert.equal(s.incident!.fine.belt?.code, "072");
  assert.equal(formatFine(s.fineKurus), "38.991,15 TL");
  assert.equal(s.trafficPoints, 50);
  assert.equal(s.stops, 2);
  const next = createRun("gecit", seededRandom(177));
  assert.equal(next.fineKurus, 0);
  assert.equal(next.trafficPoints, 0);
});
