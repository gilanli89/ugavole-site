import type { GameState } from "./game";

// Fictional race currency. Only the tariff in traffic-fines.ts models real fines.
export const START_KURUS = 15_000 * 100;
export const HOLD_SECONDS = 20;
export const VIDEO = { seconds: 8, kurus: 32_000 * 100, points: 500 } as const;

export const startWallet = () => ({
  cashKurus: START_KURUS,
  paidKurus: 0,
  detentions: 0,
  served: 0,
  bonusPoints: 0,
  rewardStop: 0,
  videoStart: -1,
});

export const atTicket = (s: GameState) =>
  s.police === "ticket" || s.police === "custody";
export const holdLeft = (s: GameState) =>
  s.police === "custody"
    ? Math.max(0, Math.round((HOLD_SECONDS - s.checkTime) * 1000) / 1000)
    : 0;

export const insufficientFunds = (s: GameState) =>
  s.rules === 6 && !!s.incident && s.cashKurus < s.incident.fine.kurus;

export function writeTicket(s: GameState) {
  const detained = insufficientFunds(s);
  if (detained) s.detentions++;
  s.police = detained ? "custody" : "ticket";
  s.checkTime = 0;
  s.videoStart = -1;
}

export function settleTicket(s: GameState) {
  if (s.status !== "playing" || !atTicket(s) || !s.incident) return;
  if (s.rules === 6) {
    const amount = s.incident.fine.kurus;
    // Once the wait is over, release is free even if a late video has ended.
    if (s.police === "custody" && !holdLeft(s)) {
      s.served++;
      s.incident.settlement = "served";
    } else {
      if (s.cashKurus < amount) return;
      s.cashKurus -= amount;
      s.paidKurus += amount;
      s.incident.settlement = "paid";
    }
  }
  s.videoStart = -1;
  s.checkTime = 0;
  s.police = "leaving";
}

export const canWatch = (s: GameState) =>
  s.rules === 6 &&
  s.status === "playing" &&
  atTicket(s) &&
  !!s.incident &&
  s.rewardStop !== s.stops;

export function beginVideo(s: GameState) {
  if (canWatch(s)) s.videoStart = s.checkTime;
}

// The client additionally requires the media's complete, unskipped played range.
// Both the server replay and the challenge ghost enforce the simulation time.
export const watchedLongEnough = (s: GameState) =>
  s.videoStart >= 0 && s.checkTime - s.videoStart + 1e-8 >= VIDEO.seconds;

export function earnVideoReward(s: GameState) {
  if (!canWatch(s) || !watchedLongEnough(s)) return;
  s.rewardStop = s.stops;
  s.videoStart = -1;
  s.cashKurus += VIDEO.kurus;
  s.bonusPoints += VIDEO.points;
}
