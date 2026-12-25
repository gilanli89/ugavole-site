// Weighted startup work, not a byte counter. In particular, a download that
// stalls must never reach 100%. Only the first playable frame can do that.
export type Preparation = {
  percent: number;
  stage:
    | "opening"
    | "engine"
    | "route"
    | "building"
    | "classic"
    | "frame"
    | "ready"
    | "failed";
};
export const opening: Preparation = { percent: 0, stage: "opening" };

export function trackPreparation(notify: (state: Preparation) => void) {
  let current = opening;
  let engine = false,
    maps = 0,
    classic = false;
  function advance(percent: number, stage: Preparation["stage"]) {
    if (current.stage === "ready") return;
    percent = Math.max(current.percent, percent);
    if (percent === current.percent && current.stage === stage) return;
    current = { percent, stage };
    notify(current);
  }
  function loaded() {
    // Engine code and map textures arrive independently. A late WebGL chunk
    // must not restart the loading screen during a fallback race.
    if (classic) return;
    advance(
      16 + (engine ? 36 : 0) + Math.round(30 * maps),
      !engine ? "engine" : maps < 1 ? "route" : "building",
    );
  }
  return {
    started: () => advance(8, "engine"),
    context: loaded,
    engine() {
      engine = true;
      loaded();
    },
    maps(fraction: number) {
      maps = fraction;
      loaded();
    },
    classic() {
      classic = true;
      advance(48, "classic");
    },
    scene: () => advance(94, "frame"),
    ready: () => advance(100, "ready"),
    failed: () => advance(current.percent, "failed"),
  };
}
