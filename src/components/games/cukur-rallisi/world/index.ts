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
  type Texture,
} from "three";
import type { GameState } from "../game";
import type { SceneAssets } from "../scene";
import { VEHICLES } from "../vehicles";
import { materials } from "./maps";
import type { WorldImages } from "./images";
import { makeLandscape } from "./landscape";
import { plantRoadside } from "./vegetation";
import { makeEffects } from "./effects";
import { makeObstacles } from "./obstacles";
import { makeSigns } from "./signs";
import { makeRoad } from "./road";
import { buildCar, finishes } from "./vehicles";
import { makeSky } from "./sky";
import { disposeWorld, place } from "./geometry";
import { emptyPoint, METRES, pointAt, roadX } from "./track";

export type View = {
  width: number;
  height: number;
  ratio: number;
  night: boolean;
  bonnet: boolean;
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

  const sky = makeSky(assets.landscape);
  scene.add(sky.mesh, sky.dome);
  const probe = new WebGLCubeRenderTarget(256, {
    generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter,
  });
  const surround = new CubeCamera(0.2, 110, probe);
  const finish = finishes(probe.texture);
  const textures = new Set<Texture>([sky.sky]);
  let reflectedNight: boolean | undefined;
  const maps = materials(images, textures);
  const planting = plantRoadside();
  const road = makeRoad(scene, finish.matte, maps, planting);
  const landscape = makeLandscape(scene, finish.matte, maps, planting);
  const effects = makeEffects(scene);
  const obstacles = makeObstacles(scene, finish, effects);
  const signs = makeSigns(scene, finish, assets, textures);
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
  let lastNight: boolean | undefined,
    inGarage = true,
    displayAngle = 0;
  let selected: GameState["vehicle"] | undefined;
  function light(night: boolean) {
    if (lastNight === night) return;
    lastNight = night;
    sun.color.set(night ? 0x96bfff : 0xffecd3);
    sun.intensity = night ? 1.18 : 2.21;
    fill.color.set(night ? 0x93a5d7 : 0xe6f2ff);
    fill.groundColor.set(night ? 0x6f5283 : 0xedd7c3);
    fill.intensity = night ? 1.13 : 1.96;
    fog.color.set(night ? 0x3e416d : 0xa6b8c3);
    fog.density = night ? 0.012 : 0.00732;
    finish.glass.reflectivity = night ? 0.285 : 0.212;
    finish.lacquer.reflectivity = night ? 0.12 : 0.103;
    finish.metal.reflectivity = night ? 0.276 : 0.335;
  }

  function draw(state: GameState, view: View) {
    const { night, reduced, dt, time } = view;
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
      bonnet = !garage && view.bonnet;
    const car = cars.find((c) => c.id === state.vehicle) || cars[0];
    for (const c of cars) c.group.visible = c === car;
    const s = state.distance * METRES,
      offset = roadX(state.visualLane);
    if (inGarage !== garage || s < oldDistance) {
      inGarage = garage;
      steer = lean = brake = 0;
      follow = offset;
    }
    oldDistance = s;
    light(night);
    road(s);
    landscape(s, night);
    effects.begin(night, s);
    obstacles(s, state, reduced);
    signs(s, state, reduced);
    place(car.group, s, offset);
    const p = pointAt(s, offset, point);
    const front = pointAt(s + 10, offset, ahead);
    const speed = Math.min(1, state.speed / 166);
    const turn = front.yaw - p.yaw;
    const steerTarget = reduced
      ? 0
      : Math.max(
          -1,
          Math.min(1, (offset - roadX(state.lane)) * 0.44 - turn * 1.1),
        );
    steer += (steerTarget - steer) * (1 - Math.exp(-15 * dt));
    brake +=
      ((state.brake && state.speed > 2 ? 1 : state.throttle ? -0.22 : 0) -
        brake) *
      (1 - Math.exp(-7 * dt));
    lean += (steer - lean) * (1 - Math.exp(-10 * dt));
    const shock = reduced ? 0 : Math.max(0, state.hit - 0.43) * 0.27;
    const bounce = shock * Math.sin(state.elapsed * 54);
    if (selected !== car.id || reduced) displayAngle = view.angle;
    else if (garage)
      displayAngle +=
        (view.angle - displayAngle) *
        (1 - Math.exp(-17 * Math.min(0.09, Math.max(dt, 1 / 60))));
    selected = car.id;
    car.group.rotation.y += garage
      ? 2.408 + displayAngle + (reduced ? 0 : Math.sin(time * 0.43) * 0.061)
      : steer * 0.176;
    car.spring.position.y =
      garage || reduced ? 0 : bounce + speed * 0.008 * Math.sin(s * 1.153);
    car.spring.rotation.set(
      garage || reduced ? 0 : -brake * 0.039 + bounce * 0.53,
      0,
      -lean * 0.109,
    );
    car.update(s, state.brake, garage ? -0.17 : steer * 0.29, night);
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
    if (garage) {
      const targetWidth = compact ? Math.min(0.875, 0.655 / aspect) : 0.48;
      camera.fov = compact ? 47 : 34;
      const scale = 2 * Math.tan((camera.fov * Math.PI) / 360);
      const distance = Math.max(
        (car.length * 1.63 + car.width * 1.38) / (targetWidth * aspect * scale),
        (6.24 * car.length) / 1.87,
      );
      const y = 0.72 + (car.hood - 1) * 0.8;
      const pitch = 0.082;
      const centerX = compact ? 0.514 : 0.698;
      const centerY = compact ? 0.406 : 0.456;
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
      follow += (offset - follow) * (1 - Math.exp(-10 * dt));
      const lag =
        bonnet || reduced
          ? 0
          : Math.max(-1, Math.min(1, follow - offset)) *
            (compact ? 0.49 : 0.87);
      const distance = bonnet
        ? -car.length * 0.372
        : (compact ? 7.96 : 7.25) + (car.length - 1.87) * 0.84;
      camera.fov =
        (bonnet ? 66 : compact ? 60 : 53) + (reduced ? 0 : speed * 6.1);
      const scale = 2 * Math.tan((camera.fov * Math.PI) / 360);
      const pitch = (bonnet ? 0.112 : compact ? 0.219 : 0.181) - p.pitch;
      const altitude = bonnet
        ? car.hood + 0.469
        : (compact ? 3.34 : 3.11) + (car.hood - 1) * 0.5;
      camera.position.set(
        p.x - Math.sin(p.yaw) * distance + lag * Math.cos(p.yaw),
        p.y + altitude - distance * Math.sin(p.pitch) + bounce * 0.56,
        p.z + Math.cos(p.yaw) * distance + lag * Math.sin(p.yaw),
      );
      camera.rotation.set(
        -pitch,
        -p.yaw - turn * 0.48 + (bonnet ? steer * 0.052 : lag * 0.037),
        reduced ? 0 : lean * 0.033 + turn * speed * 0.18,
        "YXZ",
      );
      horizon = 0.5 + Math.tan(pitch) / scale;
    }
    camera.updateProjectionMatrix();
    sky.update(aspect, horizon, garage ? 0 : p.yaw, night, s);
    const anchor = garage ? p : front;
    sun.target.position.set(anchor.x, anchor.y, anchor.z);
    sun.position.set(anchor.x - 31, anchor.y + 26, anchor.z - 9);
    beams.intensity = night ? (garage ? 48 : 195) : 0;
    beams.position.set(p.x, p.y + 1.16, p.z);
    beams.target.position.set(front.x, front.y - 0.21, front.z);
    // Capture the actual roadside once for each lighting change. No six-pass
    // cubemap update inside a moving frame on a phone.
    if (reflectedNight !== night) {
      reflectedNight = night;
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
    renderer.render(scene, camera);
  }
  return {
    draw,
    dispose() {
      probe.dispose();
      sun.shadow.dispose();
      disposeWorld(scene, renderer, textures);
    },
    stats: () => renderer.info.render,
  };
}
