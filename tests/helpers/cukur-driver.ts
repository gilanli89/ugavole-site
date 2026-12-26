import {
  createRun,
  checkpointVariant,
  DOCUMENTS,
  isExpired,
  step,
  lanePosition,
  type GameState,
} from "../../src/components/games/cukur-rallisi/game";
import {
  seededRandom,
  applyInput,
  type ReplayInput,
} from "../../src/components/games/cukur-rallisi/replay";
import { type VehicleId } from "../../src/components/games/cukur-rallisi/vehicles";
import {
  atTicket,
  canWatch,
  holdLeft,
  watchedLongEnough,
} from "../../src/components/games/cukur-rallisi/wallet";
const dt = 1 / 60;
// A reactive driver sees the same objects a player sees, uses the optional limiter and
// selects a safe lane based on projected collisions, including a short shoulder escape.
export function drive(
  seed: number,
  vehicle: VehicleId = "ada",
  options: {
    phone?: boolean;
    reward?: boolean;
    rules?: 5 | 6;
    ignoreRadar?: boolean;
    noBelt?: boolean;
    noBrake?: boolean;
  } = {},
) {
  const rng = seededRandom(seed);
  const s: GameState = createRun(vehicle, rng, options.rules);
  const inputs: ReplayInput[] = [];
  let frame = 0;
  const act = (a: ReplayInput[1]) => {
    inputs.push([frame, a]);
    applyInput(s, a);
  };
  if (!options.ignoreRadar) act("limiter");
  if (options.noBelt) act("belt");
  for (; frame < 24000 && s.status === "playing"; frame++) {
    if (s.police === "documents") {
      const variant = checkpointVariant(s);
      if (
        s.rules === 5 &&
        options.phone &&
        !s.phoneUsed &&
        variant.required.some((id) => isExpired(s, id))
      ) {
        act("call-friend");
        step(s, dt, rng);
        continue;
      }
      for (const doc of DOCUMENTS)
        if (variant.required.includes(doc.id) && isExpired(s, doc.id))
          act(`renew-${doc.id}`);
      if (variant.task && !s.taskDone) act("inspection");
      else act("documents");
    }
    if (atTicket(s)) {
      if (options.reward && canWatch(s)) {
        if (s.videoStart < 0) act("watch-video");
        if (watchedLongEnough(s)) act("claim-video");
      }
      if (
        (!options.reward || !canWatch(s)) &&
        (s.cashKurus >= s.incident!.fine.kurus || !holdLeft(s))
      )
        act("accept-ticket");
    }
    if (s.police === "approach" && !s.brake && !options.noBrake)
      act("brake-on");
    if (s.police === "none") {
      if (!s.throttle) act("gas-on");
      const dangers = s.objects
        .filter((o) => !o.done && o.type !== "oncoming" && o.type !== "repair")
        .map((o) => ({
          o,
          t:
            ((o.z - 0.08) * 340) /
            Math.max(
              1,
              o.type === "traffic"
                ? s.speed - o.speed
                : o.type === "wrongway"
                  ? s.speed + o.speed
                  : s.speed,
            ),
        }))
        .filter(({ t }) => t > 0 && t < 2.3);
      const cost = (lane: number) =>
        dangers.reduce(
          (n, { o, t }) =>
            n +
            (Math.abs(
              lanePosition(lane) -
                lanePosition(
                  o.target === undefined
                    ? o.lane
                    : o.lane +
                        Math.sign(o.target - o.lane) *
                          Math.min(
                            Math.abs(o.target - o.lane),
                            Math.max(0, t - (o.signal ?? 0)) * 0.75,
                          ),
                ),
            ) < 0.5
              ? 100 / (t + 0.2)
              : 0),
          0,
        ) +
        (lane === 0 ? 2 : 0) +
        (lane === s.lane ? 0 : 0.1) +
        (Math.abs(lane - s.lane) > 1 &&
        dangers.some(({ o, t }) => t < 1 && Math.abs(o.lane - 1) < 0.55)
          ? 1000
          : 0);
      const target = [1, 2, 0].sort((a, b) => cost(a) - cost(b))[0];
      if (target !== s.lane) act(target < s.lane ? "left" : "right");
    }
    step(s, dt, rng);
  }
  return { s, frame, inputs };
}
