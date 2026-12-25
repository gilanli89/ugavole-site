import {
  Color,
  DoubleSide,
  MeshLambertMaterial,
  MeshPhongMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  Texture,
  Vector2,
  type BufferGeometry,
} from "three";

import type { WorldImage, WorldImages } from "./images";

export function materials(images: WorldImages, cache: Set<Texture>) {
  const slots = new Map<WorldImage, Texture>();
  function texture(name: WorldImage, repeat = 1) {
    const map = new Texture(images[name]);
    map.needsUpdate = true;
    if (!name.endsWith("-normal")) map.colorSpace = SRGBColorSpace;
    if (name !== "yamac-bitkileri") {
      map.wrapS = map.wrapT = RepeatWrapping;
      map.repeat.setScalar(repeat);
    }
    map.anisotropy = name === "yamac-bitkileri" ? 2 : 4;
    cache.add(map);
    slots.set(name, map);
    return map;
  }
  const face = texture("kirectasi");
  const stone = new MeshPhongMaterial({
    map: face,
    vertexColors: true,
    side: DoubleSide,
    color: new Color().setRGB(2.34, 2.82, 3.35),
    specular: 0x17130f,
    shininess: 8,
    normalMap: texture("kirectasi-normal"),
    normalScale: new Vector2(0.86, 0.86),
  });
  const bark = new MeshLambertMaterial({
    map: texture("cam-kabugu", 1.9),
    vertexColors: true,
    side: DoubleSide,
    color: new Color().setRGB(6.49, 9.53, 15.2),
  });
  const scree = texture("yamac");
  const soil = new MeshLambertMaterial({
    map: texture("kuru-ot"),
    vertexColors: true,
    side: DoubleSide,
    color: new Color().setRGB(1.19, 1.24, 1.46),
  });
  soil.onBeforeCompile = (shader) => {
    shader.uniforms.scree = { value: scree };
    shader.fragmentShader =
      "uniform sampler2D scree;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
        #include <map_fragment>
        vec3 stones=texture2D(scree, vMapUv * 0.57).rgb;
        float bank=smoothstep(0.12,0.51,1.0-abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y));
        vec3 rough=stones*vec3(3.0,3.89,6.7);
        diffuseColor.rgb *= mix(vec3(.93),clamp(rough,vec3(.21),vec3(2.26)),.23+.73*bank);
      `,
      );
  };
  const leaves = new MeshLambertMaterial({
    map: texture("yamac-bitkileri"),
    alphaTest: 0.235,
    vertexColors: true,
    side: DoubleSide,
    alphaToCoverage: true,
  });
  // Subtle differences in needle colour between neighbouring trees.
  // Instance translation is stable across the near and far meshes.
  leaves.onBeforeCompile = (shader) => {
    // Fade a branch as it turns edge-on rather than showing a razor-thin
    // silhouette at grazing angles.
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      `
        float facing = abs(dot(normalize(vNormal), normalize(vViewPosition)));
        diffuseColor.a *= smoothstep(.045,.245,facing);
        #include <alphatest_fragment>
      `,
    );
    shader.vertexShader = shader.vertexShader.replace(
      "#include <color_vertex>",
      `
        #include <color_vertex>
        #ifdef USE_INSTANCING
          float seed = dot(instanceMatrix[3].xz,vec2(2.412,1.673));
          float tint = .5 + .5*sin(seed);
          vColor.rgb *= mix(vec3(.81,.91,.96),vec3(1.38,1.32,1.15),tint);
        #endif
      `,
    );
  };
  const grain = texture("asfalt");
  const normal = texture("asfalt-normal", 4);
  const asphalt = (paint: Texture) => {
    const road = new MeshPhongMaterial({
      map: paint,
      normalMap: normal,
      normalScale: new Vector2(0.296, 0.296),
      side: DoubleSide,
      specular: 0x212426,
      shininess: 13,
    });
    road.onBeforeCompile = (shader) => {
      shader.uniforms.asphaltGrain = { value: grain };
      shader.fragmentShader =
        "uniform sampler2D asphaltGrain;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
        #include <map_fragment>
        vec3 aggregate=texture2D(asphaltGrain,vMapUv*vec2(3.2,4.)).rgb;
        diffuseColor.rgb *= clamp(.598+aggregate*vec3(19.,23.,25.),.67,1.53);
      `,
        );
    };
    return road;
  };
  return { stone, soil, leaves, bark, asphalt, slots };
}

export type WorldMaterials = ReturnType<typeof materials>;

// Project onto the dominant face for the rocks, and use continuous world
// coordinates for terrain so there is no seam when road sections change.
export function surfaceUV(geometry: BufferGeometry, rock: boolean) {
  const position = geometry.getAttribute("position"),
    normal = geometry.getAttribute("normal");
  const uv = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    const end = Math.abs(normal.getZ(i)) > 0.64,
      top = Math.abs(normal.getY(i)) > 0.66;
    uv[i * 2] = rock ? (end || top ? x : z) * 0.44 : (x + 0.35 * y) / 6.5;
    uv[i * 2 + 1] = rock ? (top ? z : y) * 0.55 : (z + 0.44 * y) / 6.5;
  }
  return uv;
}
