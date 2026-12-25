import {
  DirectionalLight,
  FogExp2,
  HemisphereLight,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  WebGLCubeRenderTarget,
  CubeCamera,
  LinearMipmapLinearFilter,
  PCFShadowMap,
  SRGBColorSpace,
  SpotLight,
  Source,
  type Texture,
} from "three";
import type { GameState } from "../game";
import type { SceneAssets } from "../scene";
import { VEHICLES, type VehicleId } from "../vehicles";
import { materials } from "./maps";
import type { WorldImage, WorldImages } from "./images";
import { cityStreets } from "./district";
import { makeLandscape } from "./landscape";
import { plantRoadside } from "./vegetation";
import { makeEffects } from "./effects";
import { makeObstacles } from "./obstacles";
import { makeRival } from "./rival";
import type { Ghost } from "../duel";
import { makePatrol } from "./patrol";
import { windowOpening, handoff } from "./cabin";
import { arrival } from "./arrival";
import { Chase, windowShot } from "./camera";
import { makeCockpit } from "./cockpit";
import { makeSigns } from "./signs";
import { makeRoad } from "./road";
import { buildCar, finishes } from "./vehicles";
import { makeSky } from "./sky";
import { disposeWorld, place } from "./geometry";
import { emptyPoint, METRES, pointAt, roadX } from "./track";

export type View = {
  finish?: number;
  rival?: Ghost;
  width: number;
  height: number;
  ratio: number;
  night: boolean;
  dusk: boolean;
  camera: "chase" | "cockpit" | "bonnet";
  reduced: boolean;
  angle: number;
  dt: number;
  time: number;
};

export function createWorld(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  assets: SceneAssets,
  images: WorldImages,
) {
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: false,
    antialias: true,
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene(),
    camera = new PerspectiveCamera(53, 1, 0.055, 295);
  const fog = (scene.fog = new FogExp2(0xfff3db, 0.0098));
  const sun = new DirectionalLight(0xffebcf, 2.03);
  const fill = new HemisphereLight(0xe9f7ff, 0xe8d4c9, 1.792);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -19,
    right: 19,
    top: 19,
    bottom: -19,
    near: 0.1,
    far: 108,
  });
  sun.shadow.normalBias = 0.031;
  sun.shadow.bias = -0.00023;
  sun.shadow.radius = 1.8;
  const beams = new SpotLight(0xfff5db, 0, 54, 0.54, 0.44, 1.33);
  scene.add(fill, sun, sun.target, beams, beams.target);

  const sky = makeSky(assets.landscape, images["besparmak-aksam"]);
  scene.add(sky.mesh, sky.dome);
  const probe = new WebGLCubeRenderTarget(256, {
    generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter,
  });
  const surround = new CubeCamera(0.2, 110, probe);
  const finish = finishes(probe.texture);
  const textures = new Set<Texture>([sky.sky, sky.duskSky]);
  let reflectedLight = -1;
  const maps = materials(images, textures);
  maps.slots.set("besparmak-aksam", sky.duskSky);
  const planting = plantRoadside();
  const road = makeRoad(scene, finish.matte, maps, planting);
  const streets = cityStreets(scene, finish);
  const landscape = makeLandscape(scene, finish.matte, maps, planting);
  const effects = makeEffects(scene);
  const obstacles = makeObstacles(scene, finish, effects);
  const signs = makeSigns(scene, finish, assets);
  const patrol = makePatrol(scene, finish, effects);
  const chase = new Chase();
  scene.add(camera);
  let cabin: ReturnType<typeof makeCockpit> | undefined;
  let rival: ReturnType<typeof makeRival> | undefined;
  const rivals = new Map<VehicleId, ReturnType<typeof makeRival>>();
  const cars = VEHICLES.map((v) => {
    const car = buildCar(v.id, finish);
    scene.add(car.group);
    return { ...car, id: v.id };
  });
  const point = emptyPoint(),
    ahead = emptyPoint();
  let width = 0,
    height = 0,
    follow = roadX(1),
    steer = 0,
    lean = 0,
    brake = 0,
    oldDistance = 0;
  let lastLight = -1,
    inGarage = true,
    displayAngle = 0;
  let selected: GameState["vehicle"] | undefined;
  function light(night: boolean, dusk: boolean, mode: number) {
    if (lastLight === mode) return;
    lastLight = mode;
    sun.color.set(night ? 0x96bfff : dusk ? 0xffb779 : 0xffecd3);
    sun.intensity = night ? 1.18 : dusk ? 3.08 : 2.21;
    fill.color.set(night ? 0x93a5d7 : dusk ? 0xb8cffd : 0xe6f2ff);
    fill.groundColor.set(night ? 0x6f5283 : dusk ? 0xe9a482 : 0xedd7c3);
    fill.intensity = night ? 1.13 : dusk ? 1.68 : 1.96;
    fog.color.set(night ? 0x3e416d : dusk ? 0xd2a58f : 0xa6b8c3);
    fog.density = night ? 0.012 : dusk ? 0.0068 : 0.00732;
    finish.glass.reflectivity = night ? 0.285 : dusk ? 0.328 : 0.248;
    finish.lacquer.reflectivity = night ? 0.12 : dusk ? 0.164 : 0.117;
    finish.metal.reflectivity = night ? 0.276 : 0.335;
  }

  function draw(state: GameState, view: View) {
    const { night, dusk, reduced, dt, time } = view;
    const mode = night ? 1 : dusk ? 2 : 0;
    const w = Math.max(1, Math.round(view.width * view.ratio)),
      h = Math.max(1, Math.round(view.height * view.ratio));
    if (w !== width || h !== height) {
      width = w;
      height = h;
      renderer.setSize(w, h, false);
    }
    const aspect = w / h,
      compact = (view.width < 760 && view.height > 520) || aspect < 0.94;
    const garage = state.status === "ready",
      finished = state.status === "won",
      progress = finished ? (view.finish ?? 1) : 0,
      driving = !garage && !finished,
      cockpit = driving && view.camera === "cockpit" && windowShot(state) === 0,
      bonnet = driving && (view.camera === "bonnet" || cockpit);
    if (cabin) cabin.group.visible = false;
    const car = cars.find((c) => c.id === state.vehicle) || cars[0];
    for (const c of cars) c.group.visible = c === car;
    const coast = 7.08 * (1 - (1 - progress) ** 3);
    const s = state.distance * METRES + coast,
      offset = roadX(state.visualLane) * (1 - 0.092 * coast) - 0.33 * progress;
    if (inGarage !== garage || s < oldDistance) {
      inGarage = garage;
      steer = lean = brake = 0;
      chase.reset();
      follow = offset;
    }
    oldDistance = s;
    light(night, dusk, mode);
    const focus = finished ? s - 124 : s;
    road(focus);
    landscape(focus, night);
    streets(focus, night || dusk);
    effects.begin(night, s, dusk);
    obstacles(s, state, reduced);
    signs(s, state, compact && garage);
    patrol(state, reduced, night);
    const rivalCar = view.rival?.vehicle ?? "ada";
    if (view.rival && rival?.id !== rivalCar) {
      if (rival) rival.group.visible = false;
      rival = rivals.get(rivalCar);
      if (!rival) {
        rival = makeRival(finish, rivalCar);
        rivals.set(rivalCar, rival);
        scene.add(rival.group);
      }
    }
    rival?.update(finished ? undefined : view.rival, s, offset, dt, night);
    place(car.group, s, offset);
    const p = pointAt(s, offset, point);
    const front = pointAt(s + 10, offset, ahead);
    const speed = Math.min(1, state.speed / 166) * (1 - progress) ** 2;
    const turn = front.yaw - p.yaw;
    const braking = state.brake || state.police === "approach";
    const steeringRate =
      state.police === "approach"
        ? Math.sin((state.checkTime * Math.PI) / 2.42) * 0.48
        : -state.laneVelocity * 0.21;

    const steerTarget =
      reduced || finished
        ? 0
        : Math.max(-1, Math.min(1, steeringRate - turn * 1.36));
    steer += (steerTarget - steer) * (1 - Math.exp(-15 * dt));
    brake +=
      ((braking && state.speed > 2 ? 1 : state.throttle ? -0.22 : 0) - brake) *
      (1 - Math.exp(-7 * dt));
    lean += (steer - lean) * (1 - Math.exp(-10 * dt));
    const shock =
      reduced || finished ? 0 : Math.max(0, state.hit - 0.43) * 0.27;
    const bounce = shock * Math.sin(state.elapsed * 54);
    if (selected !== car.id || reduced) displayAngle = view.angle;
    else if (garage)
      displayAngle +=
        (view.angle - displayAngle) *
        (1 - Math.exp(-17 * Math.min(0.09, Math.max(dt, 1 / 60))));
    selected = car.id;
    car.group.rotation.y += garage
      ? 2.408 + displayAngle + (reduced ? 0 : Math.sin(time * 0.43) * 0.061)
      : steer * 0.143;
    car.spring.position.y =
      garage || reduced ? 0 : bounce + speed * 0.008 * Math.sin(s * 1.153);
    car.spring.rotation.set(
      garage || reduced ? 0 : -brake * 0.039 + bounce * 0.53,
      0,
      -lean * 0.068,
    );
    car.openWindow?.(windowOpening(state, reduced), state.belt, handoff(state));
    car.update(s, braking, garage ? -0.17 : steer * 0.29, night);
    effects.finish(
      state,
      s,
      car.spring,
      car.width,
      car.length,
      car.hood,
      reduced,
    );

    camera.aspect = aspect;
    let horizon = 0;
    if (finished) {
      horizon = arrival(
        camera,
        p,
        view.width,
        view.height,
        w,
        h,
        car.length,
        offset,
        progress,
      );
    } else if (garage) {
      const targetWidth = compact ? Math.min(0.855, 0.583 / aspect) : 0.48;
      camera.fov = compact ? 47 : 34;
      const scale = 2 * Math.tan((camera.fov * Math.PI) / 360);
      const distance = Math.max(
        (car.length * 1.63 + car.width * 1.38) / (targetWidth * aspect * scale),
        (6.24 * car.length) / 1.87,
      );
      const y = 0.72 + (car.hood - 1) * 0.8;
      const pitch = 0.082;
      const centerX = compact ? 0.514 : 0.698;
      const centerY = compact ? 0.37 : 0.456;
      camera.position.set(
        p.x,
        p.y + y + distance * Math.tan(pitch),
        p.z + distance,
      );
      camera.rotation.set(-pitch, 0, 0, "YXZ");
      camera.setViewOffset(
        w,
        h,
        (0.5 - centerX) * w,
        (0.5 - centerY) * h,
        w,
        h,
      );
      horizon = 1 - centerY + Math.tan(pitch) / scale;
    } else {
      if (camera.view?.enabled) camera.clearViewOffset();
      follow += (offset - follow) * (1 - Math.exp(-8.2 * dt));
      const lag =
        bonnet || reduced
          ? 0
          : Math.tanh(follow - offset) * (compact ? 0.44 : 0.69);
      const window = windowShot(state);
      const shot = reduced ? (state.incident ? 0.24 : 0) : window;
      const raised = bonnet ? Math.min(1, window * 3.125) : 0;
      const hood = bonnet ? 1 - raised : 0;
      // Pull back just far enough to frame both start lanes even on a
      // tall phone. Ease the camera home as the grid clears.
      const exit = Math.min(1, Math.max(0, (s - 15) / 71));
      const grid =
        compact && view.rival?.live && !bonnet
          ? 1 - exit * exit * (3 - 2 * exit)
          : 0;
      const normal = (compact ? 7.96 : 7.16) + (car.length - 1.87) * 0.84;
      const startDistance = Math.min(16, car.length + 5.59 / aspect);
      const back = normal + grid * Math.max(0, startDistance - normal);
      const distance =
        back +
        hood * (-car.length * 0.372 - back) -
        shot * (compact ? 1.84 : 4.18);
      chase.update(
        s,
        dt,
        speed,
        p.yaw,
        p.pitch,
        lean * 0.02 + turn * speed * 0.126,
        bonnet,
        compact,
        reduced,
      );
      const baseFov = compact ? 60 : 53;
      camera.fov =
        baseFov +
        hood * ((cockpit ? (compact ? 60 : 59) : 66) - baseFov) +
        (reduced ? 0 : chase.speed * (cockpit ? 3.25 : 6.55)) -
        shot * (compact ? 8 : 11);
      const scale = 2 * Math.tan((camera.fov * Math.PI) / 360);
      const basePitch = compact ? 0.218 : 0.182;
      // Preserve road space above the instruments on short phones.
      const seatedPitch = compact
        ? Math.max(
            0.033,
            Math.min(0.106, 0.033 + (809 - view.height) * 0.00032),
          )
        : 0.064;
      const pitch =
        basePitch +
        hood * ((cockpit ? seatedPitch : 0.112) - basePitch) -
        chase.pitch -
        shot * (compact ? 0.093 : 0.077);
      const height = (compact ? 3.32 : 3.11) + (car.hood - 1) * 0.46;
      const altitude =
        height +
        hood * (car.hood + (cockpit ? 0.403 : 0.469) - height) -
        shot * (height - 1.73);
      const seat = cockpit ? 0.315 : 0;
      const side =
        lag * (1 - grid) +
        shot * (compact ? 4.27 : 4.68) -
        grid * Math.max(-1.825, Math.min(1.825, offset));
      const orbit = Math.atan2(
        side - shot * (compact ? 0.76 : 1.18),
        distance + 1.09,
      );
      camera.position.set(
        p.x - Math.sin(p.yaw) * distance + (side + seat) * Math.cos(p.yaw),
        p.y + altitude - distance * Math.sin(p.pitch) + bounce * 0.47,
        p.z + Math.cos(p.yaw) * distance + (side + seat) * Math.sin(p.yaw),
      );
      // The chase rig eases toward the right-hand window as the car stops.
      // Keep a held bonnet preference for the return to the road.
      camera.rotation.set(
        -pitch,
        -chase.yaw +
          hood * steer * 0.041 +
          lag * 0.042 * (1 - shot) * (1 - grid) +
          shot * orbit,
        chase.roll * (1 - shot),
        "YXZ",
      );
      horizon = 0.5 + Math.tan(pitch) / scale;
    }
    camera.updateProjectionMatrix();
    sky.update(aspect, horizon, garage ? 0 : p.yaw, night, s, dusk);
    const anchor = garage ? p : front;
    sun.target.position.set(anchor.x, anchor.y, anchor.z);
    sun.position.set(
      anchor.x - (dusk ? 19 : 31),
      anchor.y + (dusk ? 15 : 26),
      anchor.z - (dusk ? 31 : 9),
    );
    beams.intensity = night ? (garage ? 48 : 195 - 152 * windowShot(state)) : 0;
    // In first person the front of the camera rig is behind the lamps.
    // Start the cone at the bumper so the dashboard never catches its beam.
    const lamps = cockpit ? car.length + 0.42 : 0;
    beams.position.set(
      p.x + lamps * Math.sin(p.yaw),
      p.y + (cockpit ? 0.91 : 1.16) + lamps * Math.sin(p.pitch),
      p.z - lamps * Math.cos(p.yaw),
    );
    beams.target.position.set(front.x, front.y - 0.21, front.z);
    // Capture the actual roadside once for each lighting change. No six-pass
    // cubemap update inside a moving frame on a phone.
    if (reflectedLight !== mode) {
      reflectedLight = mode;
      car.group.visible = false;
      sky.mesh.visible = false;
      sky.dome.visible = true;
      renderer.shadowMap.autoUpdate = false;
      // The first face must initialise the depth sampler for PCF. Reuse
      // its map across the other five faces.
      renderer.shadowMap.needsUpdate = true;
      surround.position.copy(car.group.position);
      surround.position.y += 1.37;
      sky.dome.position.copy(surround.position);
      surround.update(renderer, scene);
      sky.dome.visible = false;
      renderer.shadowMap.autoUpdate = true;
      sky.mesh.visible = true;
      car.group.visible = true;
    }
    if (cockpit) {
      // The body shell and its window interior are only for outside views.
      // Keep the dashboard out of the environment probe, even at night.
      car.group.visible = false;
      cabin ??= makeCockpit(camera);
      cabin.group.visible = true;
      cabin.update(
        state,
        mode,
        compact,
        aspect,
        view.height,
        steer,
        brake,
        turn,
        bounce,
        reduced,
        dt,
      );
    }
    renderer.render(scene, camera);
  }
  return {
    draw,
    replaceMap(name: WorldImage, image: HTMLImageElement) {
      const texture = maps.slots.get(name);
      if (!texture) return;
      // Free immutable GL storage before uploading a different resolution.
      // Materials, custom uniforms and the sky keep their shared binding.
      texture.dispose();
      texture.source = new Source(image);
      texture.needsUpdate = true;
    },
    dispose() {
      probe.dispose();
      sun.shadow.dispose();
      disposeWorld(scene, renderer, textures);
    },
    stats: () => renderer.info.render,
  };
}
