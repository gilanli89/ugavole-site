import {
  createRun,
  move,
  step,
  showDocuments,
  renewDocument,
  replayLegacyCall,
  doInspection,
  toggleBelt,
  toggleLimiter,
  signTicket,
  setBrake,
  type GameState,
} from "./game";

import { beginVideo, earnVideoReward } from "./wallet";
import { type VehicleId } from "./vehicles";
export const GAME_VERSION = 6;
export const FIXED_STEP = 1 / 60;
export const MAX_FRAMES = 72_000;
export const MAX_INPUTS = 2_400;
export type Action =
  | "left"
  | "right"
  | "gas-on"
  | "gas-off"
  | "brake-on"
  | "brake-off"
  | "documents"
  | "renew-ehliyet"
  | "renew-ruhsat"
  | "renew-sigorta"
  | "inspection"
  | "belt"
  | "limiter"
  | "accept-ticket"
  | "call-friend"
  | "watch-video"
  | "claim-video";
export type ReplayInput = [frame: number, action: Action];
const actions = new Set([
  "left",
  "right",
  "gas-on",
  "gas-off",
  "brake-on",
  "brake-off",
  "documents",
  "renew-ehliyet",
  "renew-ruhsat",
  "renew-sigorta",
  "inspection",
  "call-friend",
  "belt",
  "limiter",
  "accept-ticket",
  "watch-video",
  "claim-video",
]);

export function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(value ^ (value >>> 15), value | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export const totalScore = (state: GameState) =>
  Math.max(0, Math.floor(state.score + state.distance * 100));

// The trip bonus is visible in game, never in a leaderboard or garage RPC.
export const playScore = (state: GameState) =>
  totalScore(state) + state.bonusPoints;

export function parseNickname(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.normalize("NFC").trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 20 || !/^[\p{L}\p{N} ._-]+$/u.test(name))
    return null;
  return name;
}

export function validateReplay(
  value: unknown,
  rules: 5 | 6 | "any" = GAME_VERSION,
): { frames: number; inputs: ReplayInput[] } | null {
  if (!value || typeof value !== "object") return null;
  const { frames, inputs } = value as { frames?: unknown; inputs?: unknown };
  if (
    !Number.isInteger(frames) ||
    Number(frames) < 1 ||
    Number(frames) > MAX_FRAMES ||
    !Array.isArray(inputs) ||
    inputs.length > MAX_INPUTS
  )
    return null;
  let previous = 0;
  for (const input of inputs) {
    if (
      !Array.isArray(input) ||
      input.length !== 2 ||
      !Number.isInteger(input[0]) ||
      input[0] < previous ||
      input[0] >= Number(frames) ||
      !actions.has(input[1]) ||
      (rules === 6 && input[1] === "call-friend") ||
      (rules === 5 &&
        (input[1] === "watch-video" || input[1] === "claim-video"))
    )
      return null;
    previous = input[0];
  }
  return { frames: Number(frames), inputs: inputs as ReplayInput[] };
}

export function applyInput(state: GameState, action: Action) {
  if (action === "left" || action === "right")
    move(state, action === "left" ? -1 : 1);
  else if (action === "gas-on" || action === "gas-off")
    state.throttle = action === "gas-on";
  else if (action === "documents") showDocuments(state);
  else if (action === "renew-ehliyet") renewDocument(state, "ehliyet");
  else if (action === "renew-ruhsat") renewDocument(state, "ruhsat");
  else if (action === "renew-sigorta") renewDocument(state, "sigorta");
  else if (action === "inspection") doInspection(state);
  else if (action === "call-friend") replayLegacyCall(state);
  else if (action === "watch-video") beginVideo(state);
  else if (action === "claim-video") earnVideoReward(state);
  else if (action === "accept-ticket") signTicket(state);
  else if (action === "belt") toggleBelt(state);
  else if (action === "limiter") toggleLimiter(state);
  else setBrake(state, action === "brake-on");
}

/** Recompute the run on the server. Scores supplied by the browser are never trusted. */
export function replayRun(
  seed: number,
  frames: number,
  inputs: ReplayInput[],
  vehicle: VehicleId = "ada",
  rules: 5 | 6 = GAME_VERSION,
) {
  const random = seededRandom(seed);
  const state = createRun(vehicle, random, rules);
  let next = 0;
  for (let frame = 0; frame < frames; frame++) {
    if (state.status !== "playing") return null;
    while (next < inputs.length && inputs[next][0] === frame)
      applyInput(state, inputs[next++][1]);
    step(state, FIXED_STEP, random);
  }
  return state.status === "over" || state.status === "won" ? state : null;
}
