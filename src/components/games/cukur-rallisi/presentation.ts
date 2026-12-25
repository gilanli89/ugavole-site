import { billboardArt, roadsideBoards, type Brand } from "./billboards";
import { trackPreparation, type Preparation } from "./preparation";
import type { GameState, Obstacle } from "./game";
import type { SceneAssets } from "./scene";
import { loadDetails, loadWorldImages, type WorldImage } from "./world/images";
import type { View, createWorld } from "./world";

export type Graphics = "loading" | "webgl" | "canvas";
export type Preferences = Pick<
  View,
  "night" | "dusk" | "camera" | "angle" | "rival"
>;

// A 60 Hz replay is authoritative on both client and server. Keep the previous
// transforms for the renderer only, including traffic on high-refresh screens.
export class MotionFrames {
  private state?: GameState;
  private distance = 0;
  private lane = 1;
  private elapsed = 0;
  private before: Pick<Obstacle, "id" | "z" | "lane">[] = [];
  private objects: Obstacle[] = [];

  capture(state: GameState) {
    // IDs start from 1 in each run. Discard any cached optional fields
    // (turn signals, registration plates) when the game instance changes.
    if (this.state !== state) this.objects.length = 0;
    this.state = state;
    this.distance = state.distance;
    this.lane = state.visualLane;
    this.elapsed = state.elapsed;
    for (let i = 0; i < state.objects.length; i++) {
      const { id, z, lane } = state.objects[i];
      const entry = this.before[i] ?? (this.before[i] = { id, z, lane });
      entry.id = id;
      entry.z = z;
      entry.lane = lane;
    }
    this.before.length = state.objects.length;
  }

  sample(current: GameState, fraction: number): GameState {
    if (
      this.state !== current ||
      current.status !== "playing" ||
      current.speed === 0
    )
      return current;
    const blend = (a: number, b: number) => a + (b - a) * fraction;
    const distance = blend(this.distance, current.distance);
    for (let i = 0; i < current.objects.length; i++) {
      const o = current.objects[i];
      const prev =
        this.before[i]?.id === o.id
          ? this.before[i]
          : this.before.find((v) => v.id === o.id);
      const visual = this.objects[i] ?? (this.objects[i] = { ...o });
      // New objects must not inherit a previous car's turn signal or plate.
      if (visual.id !== o.id) this.objects[i] = { ...o };
      else Object.assign(visual, o);
      if (prev) {
        this.objects[i].z = blend(prev.z, o.z);
        this.objects[i].lane = blend(prev.lane, o.lane);
      }
    }
    this.objects.length = current.objects.length;
    return {
      ...current,
      distance,
      travel: distance * 2.5,
      elapsed: blend(this.elapsed, current.elapsed),
      visualLane: blend(this.lane, current.visualLane),
      objects: this.objects,
    };
  }
}

// Sustained frame time, not a single slow frame during compilation, drives
// internal resolution. UI and the deterministic physics clock stay unchanged.
export class Resolution {
  private seconds = 0;
  private frames = 0;
  private scale = 1;
  measure(dt: number) {
    if (dt <= 0 || dt > 0.25) return;
    this.seconds += dt;
    this.frames++;
    if (this.seconds < 1.6) return;
    const fps = this.frames / this.seconds;
    if (fps < 46) this.scale = Math.max(0.56, this.scale - 0.14);
    if (fps > 57) this.scale = Math.min(1, this.scale + 0.05);
    this.frames = this.seconds = 0;
  }
  ratio(width: number, height: number, dpr: number, still = false) {
    const high = Math.min(
      1.8,
      dpr,
      Math.sqrt(2_300_000 / Math.max(1, width * height)),
    );
    return (still ? 1 : this.scale) * high;
  }
}

function sceneAssets(): SceneAssets {
  const picture = (path: string) => {
    const image = new Image();
    image.fetchPriority = "low";
    image.src = "/oyunlar/cukur-rallisi/" + path;
    return image;
  };
  const logos = {} as Record<Brand, HTMLImageElement>;
  for (const [, brand] of roadsideBoards) {
    logos[brand] = picture("brands/" + billboardArt[brand].file);
  }
  return { landscape: new Image(), ...logos };
}

export function createDisplay(
  primary: HTMLCanvasElement,
  fallback: HTMLCanvasElement,
  ready: (mode: Graphics) => void,
  lost: () => void,
  progress: (state: Preparation) => void,
) {
  const assets = sceneAssets();
  let world: ReturnType<typeof createWorld> | undefined;
  let buildWorld: (() => void) | undefined;
  let startDetails: (() => void) | undefined;
  const pending: [WorldImage, HTMLImageElement][] = [];
  let backup: typeof import("./scene").render | undefined;
  let ctx: CanvasRenderingContext2D | null = null;
  let disposed = false,
    loadingBackup = false,
    unavailable = false,
    mode: Graphics = "loading";
  const preparation = trackPreparation((state) => {
    if (!disposed) progress(state);
  });
  // The initial 3D scene uses the evening atlas. Do not compete with it
  // for bandwidth until the first frame, unless Canvas needs the daytime sky.
  function daylight() {
    if (assets.landscape.hasAttribute("src")) return;
    assets.landscape.fetchPriority = "low";
    assets.landscape.src = "/oyunlar/cukur-rallisi/besparmak-v3.webp";
  }
  const quality = new Resolution();
  let width = 0,
    height = 0,
    visible = true,
    dirty = true,
    lastDraw = 0,
    finishTime: number | undefined,
    previous = "";
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function size() {
    const rect = primary.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dirty = true;
  }
  const observer = new ResizeObserver(size);
  observer.observe(primary);
  size();
  const visibility = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    dirty = true;
  });
  visibility.observe(primary);
  for (const img of Object.values(assets) as HTMLImageElement[])
    img.onload = () => {
      dirty = true;
    };

  // If even the first renderer chunk stalls, allow play in Canvas while
  // it arrives. Never initialise a heavy WebGL scene during an active race.
  const deadline = window.setTimeout(() => {
    if (!world && !buildWorld) void classic(true);
  }, 6500);
  const retry = window.setTimeout(() => preparation.failed(), 16_000);
  async function classic(temporary = false) {
    if (disposed) return;
    if (!temporary) {
      window.clearTimeout(deadline);
      unavailable = true;
      buildWorld = startDetails = undefined;
      pending.length = 0;
      world?.dispose();
      world = undefined;
    }
    if (loadingBackup) return;
    loadingBackup = true;
    preparation.classic();
    daylight();
    // The six pre-rendered tree and verge views are only needed on Canvas.
    const trees = (assets.trees = new Image());
    trees.onload = () => {
      dirty = true;
    };
    trees.src = "/oyunlar/cukur-rallisi/agaclar.webp";
    const rear = (assets.rear = new Image());
    rear.onload = trees.onload;
    rear.src = "/oyunlar/cukur-rallisi/arkadan-5.webp";
    try {
      const scene = await import("./scene");
      if (disposed) return;
      ctx = fallback.getContext("2d");
      if (!ctx) {
        preparation.failed();
        return;
      }
      backup = scene.render;
      preparation.scene();
      dirty = true;
    } catch {
      preparation.failed();
    }
  }
  const onLost = (event: Event) => {
    event.preventDefault();
    if (!disposed && !unavailable) {
      if (world) lost();
      void classic();
    }
  };
  primary.addEventListener("webglcontextlost", onLost);
  async function load() {
    try {
      preparation.started();
      if (!window.WebGL2RenderingContext) return classic();
      const context = primary.getContext("webgl2", {
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      if (!context) return classic();
      preparation.context();
      const [{ createWorld }, images] = await Promise.all([
        import("./world").then((module) => {
          preparation.engine();
          return module;
        }),
        loadWorldImages(preparation.maps),
      ]);
      if (disposed || unavailable) return;
      window.clearTimeout(deadline);
      buildWorld = () => {
        world = createWorld(primary, context, assets, images);
        preparation.scene();
        startDetails = () =>
          loadDetails(
            images,
            () => !disposed && !unavailable,
            (name, img) => {
              pending.push([name, img]);
              dirty = true;
            },
          );
      };
      dirty = true;
    } catch {
      await classic();
    }
  }
  // A Strict Mode setup that is immediately unmounted need not allocate a GPU.
  queueMicrotask(() => {
    if (!disposed) void load();
  });

  function draw(
    state: GameState,
    options: Preferences,
    time: number,
    dt: number,
  ) {
    if (!visible || document.hidden || width < 1 || height < 1) return;
    if (buildWorld && (mode !== "canvas" || state.status === "ready")) {
      try {
        buildWorld();
        buildWorld = undefined;
        dirty = true;
      } catch {
        void classic();
      }
    }
    if (!world && !backup) return;
    const playing = state.status === "playing";
    if (state.status === "won") finishTime ??= time;
    else finishTime = undefined;
    const finish =
      finishTime === undefined
        ? 0
        : motion.matches
          ? 1
          : Math.min(1, (time - finishTime) / 2.28);
    if (!playing) {
      const key = [
        state.status,
        state.vehicle,
        options.night,
        options.dusk,
        options.camera,
        options.angle,
        finish,
      ].join(":");
      // A parked car needs no continuous rendering outside the small idle pan.
      if (
        !dirty &&
        key === previous &&
        (state.status !== "ready" ||
          motion.matches ||
          !world ||
          time - lastDraw < 1 / 26)
      )
        return;
      previous = key;
    } else {
      previous = "";
      quality.measure(dt);
    }
    // Resolve the last frame at full detail after the animated camera settles.
    const ratio = quality.ratio(
      width,
      height,
      window.devicePixelRatio || 1,
      finish === 1,
    );
    let next: Graphics;
    if (world) {
      try {
        // One GPU upload per frame, even if several decodes finish together.
        const replacement = pending.shift();
        if (replacement) world.replaceMap(...replacement);
        world.draw(state, {
          ...options,
          finish,
          width,
          height,
          time,
          dt,
          ratio,
          reduced: motion.matches,
        });
      } catch {
        lost();
        void classic();
        return;
      }
      next = "webgl";
      if (startDetails) {
        daylight();
        startDetails();
        startDetails = undefined;
      }
    } else if (backup && ctx) {
      if (
        fallback.width !== Math.round(width * ratio) ||
        fallback.height !== Math.round(height * ratio)
      ) {
        fallback.width = Math.round(width * ratio);
        fallback.height = Math.round(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      backup(
        ctx,
        width,
        height,
        state,
        assets,
        time,
        motion.matches,
        options.rival,
      );
      next = "canvas";
    } else return;
    if (mode !== next) {
      mode = next;
      window.clearTimeout(retry);
      preparation.ready();
      ready(mode);
    }
    lastDraw = time;
    dirty = pending.length > 0;
  }

  return {
    draw,
    dispose() {
      disposed = true;
      window.clearTimeout(deadline);
      window.clearTimeout(retry);
      buildWorld = startDetails = undefined;
      pending.length = 0;
      primary.removeEventListener("webglcontextlost", onLost);
      observer.disconnect();
      visibility.disconnect();
      world?.dispose();
      for (const img of Object.values(assets) as HTMLImageElement[])
        img.onload = null;
    },
  };
}
