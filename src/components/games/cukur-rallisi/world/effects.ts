import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  ShaderMaterial,
  Vector3,
  type Object3D,
  type Scene,
} from "three";
import { lampPositions, MEDIAN, pointAt, emptyPoint, roadX } from "./track";
import type { GameState } from "../game";
import { painted } from "./geometry";

// One static light wash, draped over the sloped road. Extra point lights
// would increase the cost of shading every leaf and every car on the phone.
function lampPools(scene: Scene) {
  const xyz: number[] = [],
    uv: number[] = [],
    index: number[] = [];
  for (const s of lampPositions)
    for (const d of [-1, 1]) {
      for (let i = 0; i <= 10; i++)
        for (let j = 0; j <= 4; j++) {
          const center = pointAt(
            s + (i / 10 - 0.5) * 18,
            MEDIAN + d * 3.4 + (j / 4 - 0.5) * 12,
          );
          const k = xyz.length / 3;
          xyz.push(center.x, center.y + 0.036, center.z);
          uv.push(j / 4, i / 10);
          if (i && j) index.push(k - 6, k - 5, k, k - 6, k, k - 1);
        }
    }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(xyz, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  const map = painted(128, 128, (c) => {
    const gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#ffcc852b");
    gradient.addColorStop(0.55, "#ffca7517");
    gradient.addColorStop(1, "#ffad6500");
    c.fillStyle = gradient;
    c.fillRect(0, 0, 128, 128);
  });
  const pools = new Mesh(
    geometry,
    new MeshBasicMaterial({
      map,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      forceSinglePass: true,
    }),
  );
  scene.add(pools);
  return pools;
}

const blue = new Color("#136aff"),
  amber = new Color("#ffbc65"),
  red = new Color("#fc1e0c"),
  white = new Color("#ffedce");
const dust = new Color("#c69867"),
  smoke = new Color("#c8c3b7");
const max = 96;
function sprites(scene: Scene, additive: boolean) {
  const geometry = new BufferGeometry();
  const point = new Float32BufferAttribute(max * 4 * 3, 3).setUsage(
    DynamicDrawUsage,
  );
  const tint = new Float32BufferAttribute(max * 4 * 4, 4).setUsage(
    DynamicDrawUsage,
  );
  const corner = new Float32BufferAttribute(max * 4 * 2, 2).setUsage(
    DynamicDrawUsage,
  );
  const index: number[] = [];
  for (let k = 0; k < max * 4; k += 4)
    index.push(k, k + 1, k + 2, k + 2, k + 3, k);
  geometry.setIndex(index);
  geometry.setAttribute("position", point);
  geometry.setAttribute("tint", tint);
  geometry.setAttribute("corner", corner);
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    ...(additive ? { blending: AdditiveBlending } : {}),
    vertexShader: `
      attribute vec4 tint;
      attribute vec2 corner;
      varying vec4 shade;
      varying vec2 uvLocal;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        shade=tint;
        shade.a*=1.-smoothstep(43.,116.,-pos.z);
        uvLocal=sign(corner);
        pos.xy+=corner;
        pos.z+=.035;
        gl_Position=projectionMatrix*pos;
      }
    `,
    fragmentShader: `
      varying vec4 shade;
      varying vec2 uvLocal;
      void main(){
        float r=length(uvLocal);
        float halo=max(0.,1.-r);
        float pulse=${additive ? `halo*halo*halo+.28*exp(-abs(uvLocal.y)*26.)*halo` : `halo*halo`};
        gl_FragColor=vec4(shade.rgb,shade.a*pulse);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  let count = 0;
  return {
    add(
      x: number,
      y: number,
      z: number,
      r: number,
      color: Color,
      alpha: number,
    ) {
      if (count >= max * 4) return;
      for (let k = 0; k < 4; k++) {
        point.setXYZ(count, x, y, z);
        tint.setXYZW(count, color.r, color.g, color.b, alpha);
        corner.setXY(count, k === 0 || k === 3 ? -r : r, k < 2 ? -r : r);
        count++;
      }
    },
    flush() {
      mesh.visible = count > 0;
      if (count) {
        geometry.setDrawRange(0, count * 1.5);
        point.needsUpdate = tint.needsUpdate = corner.needsUpdate = true;
      }
      count = 0;
    },
  };
}

export function makeEffects(scene: Scene) {
  const pools = lampPools(scene);
  const bloom = sprites(scene, true),
    puffs = sprites(scene, false);
  const lamps = lampPositions.map((s) => ({ s, ...pointAt(s, MEDIAN) }));
  const light = new Vector3(),
    p = emptyPoint();
  let night = false;
  function carLamps(
    model: Object3D,
    width: number,
    height: number,
    z: number,
    braking: boolean,
  ) {
    if (!night && !braking) return;
    model.updateWorldMatrix(true, false);
    const back = z > 0;
    for (const d of [-1, 1]) {
      light.set(d * width, height, z).applyMatrix4(model.matrixWorld);
      bloom.add(
        light.x,
        light.y,
        light.z,
        braking ? 0.84 : back ? 0.617 : 1.348,
        back ? red : white,
        night ? (braking ? 1.15 : 0.677) : 0.53,
      );
    }
  }
  return {
    begin(dark: boolean, distance: number, dusk: boolean) {
      night = dark;
      pools.visible = night || dusk;
      pools.material.opacity = night ? 1 : 0.23;
      if (!night && !dusk) return;
      for (const lamp of lamps) {
        if (lamp.s < distance - 9 || lamp.s > distance + 116) continue;
        for (const d of [-1, 1]) {
          bloom.add(
            lamp.x + 1.95 * d,
            lamp.y + 7.759,
            lamp.z,
            2.65,
            amber,
            night ? 0.825 : 0.35,
          );
          bloom.add(
            lamp.x + 1.95 * d,
            lamp.y + 7.759,
            lamp.z,
            0.96,
            white,
            night ? 0.984 : 0.75,
          );
        }
      }
    },
    beacon(model: Object3D, side: number, strength: number) {
      light.set(side * 0.472, 1.672, 0.244).applyMatrix4(model.matrixWorld);
      bloom.add(
        light.x,
        light.y,
        light.z,
        night ? 2.48 : 1.7,
        side > 0 ? blue : red,
        strength * 1.98,
      );
      bloom.add(light.x, light.y, light.z, 0.43, white, strength * 1.21);
    },
    traffic(model: Object3D, oncoming: boolean) {
      carLamps(model, 0.568, 0.768, oncoming ? -2.174 : 2.131, false);
    },
    finish(
      state: GameState,
      distance: number,
      body: Object3D,
      w: number,
      l: number,
      belt: number,
      reduced: boolean,
    ) {
      if (state.status === "ready" || state.status === "won")
        carLamps(body, 0.67 * w, belt - 0.29, -l - 0.14, false);
      carLamps(
        body,
        0.67 * w,
        belt - 0.162,
        l + 0.119,
        (state.brake || state.police === "approach") && state.speed > 1,
      );
      const grit = state.visualLane < 0.45;
      if (
        !reduced &&
        state.status === "playing" &&
        state.speed > 23 &&
        (grit || (state.brake && state.speed > 82) || state.hit > 0.54)
      ) {
        const speed = state.speed / 3.6;
        for (let i = 0; i < 21; i++) {
          const age = (state.elapsed * 3.5 + i * 0.618) % 1;
          const x =
            roadX(state.visualLane) +
            (i % 2 === 0 ? 1 : -1) *
              (w * 0.82 + Math.sin(i * 34.1) * age * 0.48);
          pointAt(distance - l * 0.65 - speed * age * 0.24, x, p);
          const cloud = grit ? dust : smoke;
          puffs.add(
            p.x,
            p.y + 0.14 + age * 0.51,
            p.z,
            0.183 + age * 0.51,
            cloud,
            (night ? 0.16 : 0.35) * (1 - age),
          );
        }
      }
      bloom.flush();
      puffs.flush();
    },
  };
}

export type Effects = ReturnType<typeof makeEffects>;
