import { VEHICLES, type VehicleId } from "./vehicles";
import {
  FIXED_STEP,
  MAX_INPUTS,
  applyInput,
  replayRun,
  seededRandom,
  validateReplay,
  type Action,
  type ReplayInput,
} from "./replay";
import {
  clockSeconds,
  createRun,
  formatTime,
  step,
  type GameState,
} from "./game";
import type { Ghost } from "./duel";

// Stable v5 wire order. A challenge contains only the seed, vehicle and
// input timings. The friend's time and stops are derived by local replay.
const actions: Action[] = [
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
];
export type Challenge = {
  seed: number;
  vehicle: VehicleId;
  inputs: ReplayInput[];
  frames: number;
  time: number;
  stops: number;
  delay: number;
};
export function encodeChallenge(
  seed: number,
  vehicle: VehicleId,
  frames: number,
  inputs: ReplayInput[],
) {
  if (!validateReplay({ frames, inputs })) return "";
  const bytes = [
    5,
    VEHICLES.findIndex((v) => v.id === vehicle),
    seed >>> 24,
    (seed >>> 16) & 255,
    (seed >>> 8) & 255,
    seed & 255,
  ];
  function pack(n: number) {
    while (n >= 128) {
      bytes.push((n & 127) | 128);
      n >>>= 7;
    }
    bytes.push(n);
  }
  pack(frames);
  let last = 0;
  for (const [at, action] of inputs) {
    pack((at - last) * 16 + actions.indexOf(action));
    last = at;
  }
  return btoa(String.fromCharCode(...bytes))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

export function decodeChallenge(text: string): Challenge | null {
  if (!/^[a-zA-Z0-9_-]{10,9850}$/.test(text)) return null;
  try {
    const raw = atob(text.replaceAll("-", "+").replaceAll("_", "/"));
    const vehicle = VEHICLES[raw.charCodeAt(1)]?.id;
    if (!vehicle || raw.charCodeAt(0) !== 5) return null;
    let seed = 0;
    for (let i = 2; i < 6; i++) seed = seed * 256 + raw.charCodeAt(i);
    let index = 6;
    function unpack() {
      let n = 0;
      for (let j = 0; j < 3 && index < raw.length; j++) {
        const v = raw.charCodeAt(index++);
        n |= (v & 127) << (j * 7);
        if (v < 128) return n;
      }
      throw Error("bad_count");
    }
    const frames = unpack(),
      inputs: ReplayInput[] = [];
    let at = 0;
    while (index < raw.length) {
      const code = unpack();
      at += code >>> 4;
      const action = actions[code & 15];
      if (!action || inputs.length >= MAX_INPUTS) return null;
      inputs.push([at, action]);
    }
    if (!validateReplay({ frames, inputs })) return null;
    const state = replayRun(seed, frames, inputs, vehicle);
    if (state?.status !== "won") return null;
    return {
      vehicle,
      seed,
      frames,
      inputs,
      time: clockSeconds(state),
      stops: state.stops,
      delay: Math.round(state.waiting / FIXED_STEP),
    };
  } catch {
    return null;
  }
}
export function challengeResult(c: Challenge, s: GameState) {
  if (s.status !== "won") return "Meydan okuma tamamlanmadı";
  if (c.stops > 0 && s.stops === 0) return "Temiz turla kazandın!";
  if (c.stops === 0 && s.stops > 0) return "Rakip temiz turla kazandı";
  const difference =
    Math.round(c.time * 100) - Math.round(clockSeconds(s) * 100);
  return !difference
    ? "Berabere!"
    : difference > 0
      ? "Rekoru geçtin!"
      : "Rakibin daha hızlı";
}

export function followChallenge(c: Challenge) {
  const random = seededRandom(c.seed);
  const other = createRun(c.vehicle, random);
  let frame = 0,
    next = 0;
  function advance() {
    if (frame >= c.frames) return;
    while (next < c.inputs.length && c.inputs[next][0] === frame)
      applyInput(other, c.inputs[next++][1]);
    step(other, FIXED_STEP, random);
    frame++;
  }
  while (frame < c.delay) advance();
  return {
    step: advance,
    ghost(): Ghost | undefined {
      if (other.status === "won") return;
      return {
        km: other.distance,
        vehicle: c.vehicle,
        lane: other.visualLane,
        brake: other.brake || other.police !== "none",
      };
    },
    read() {
      return {
        km: other.distance,
        label:
          "Hedef " +
          formatTime(c.time) +
          (other.status === "won" ? " · Bitti" : ""),
      };
    },
  };
}
