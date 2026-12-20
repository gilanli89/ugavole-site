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
  function texture(name: WorldImage, repeat = 1) {
    const map = new Texture(images[name]);
    map.needsUpdate = true;
    if (!name.endsWith("-normal")) map.colorSpace = SRGBColorSpace;
    if (name !== "bitkiler") {
      map.wrapS = map.wrapT = RepeatWrapping;
      map.repeat.setScalar(repeat);
    }
    map.anisotropy = name === "bitkiler" ? 2 : 4;
    cache.add(map);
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
  const soil = new MeshLambertMaterial({
    map: texture("yamac"),
    vertexColors: true,
    side: DoubleSide,
    color: new Color().setRGB(2.17, 3.16, 4.55),
  });
  const leaves = new MeshLambertMaterial({
    map: texture("bitkiler"),
    alphaTest: 0.39,
    vertexColors: true,
    side: DoubleSide,
    alphaToCoverage: true,
  });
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
  return { stone, soil, leaves, asphalt };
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
    uv[i * 2] = rock ? (end || top ? x : z) * 0.44 : (x + 0.35 * y) / 22;
    uv[i * 2 + 1] = rock ? (top ? z : y) * 0.55 : (z + 0.44 * y) / 22;
  }
  return uv;
}
