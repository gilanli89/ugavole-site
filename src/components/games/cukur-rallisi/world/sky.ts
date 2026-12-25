import {
  BackSide,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  Vector2,
} from "three";
export function makeSky(
  landscape: HTMLImageElement,
  evening: HTMLImageElement | HTMLCanvasElement,
) {
  const sky = new Texture<HTMLImageElement | HTMLCanvasElement>(landscape);
  sky.colorSpace = SRGBColorSpace;
  const duskSky = new Texture(evening);
  duskSky.colorSpace = SRGBColorSpace;
  duskSky.needsUpdate = true;
  let daylightReady = false;
  const uniforms = {
    dusk: { value: false },
    panorama: { value: sky },
    loaded: { value: false },
    night: { value: false },
    horizon: { value: 0.62 },
    pan: { value: 0 },
    openPlain: { value: 0 },
    extent: { value: new Vector2(0.8, 1) },
    aspect: { value: 1.7 },
  };
  const material = new ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms,
    vertexShader: `
      varying vec2 tex;
      void main() {
        tex = uv;
        gl_Position = vec4(position.xy,1.,1.);
      }`,
    fragmentShader: `
      varying vec2 tex;
      uniform sampler2D panorama;
      uniform bool loaded, night, dusk;
      uniform float horizon, pan, aspect, openPlain;
      uniform vec2 extent;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(15.21,37.19)))*4173.6); }
      void main() {
        vec2 uv = vec2(.5 + pan, .434 + .14*openPlain) + (tex - vec2(.5,horizon)) * extent;
        uv.y += (uv.y-.55)*openPlain*.4;
        if(dusk)uv.y=clamp(.506+openPlain*.105+(tex.y-horizon)*min(1.28,extent.y*1.29),.02,1.);
        vec3 photo = texture2D(panorama, uv).rgb;
        float above = max(0., tex.y - horizon);
        float blue = smoothstep(.38,.96,uv.y);
        vec3 skyColor = mix(vec3(.99,.82,.6), vec3(.063,.34,.75),blue);
        vec3 color = loaded ? mix(photo,skyColor,.09+.28*blue) : skyColor;
        vec2 center = dusk ? vec2(.324-pan*1.2,horizon+.15) : vec2(.22-pan*.85,horizon+.251);
        float r = length((tex-center)*vec2(aspect,1.));
        if(night) {
          float mountain = smoothstep(.03,.38,dot(color,vec3(.22,.7,.08)));
          color = mix(vec3(.004,.011,.032),mix(vec3(.185,.12,.233),vec3(.004,.014,.063),smoothstep(.0,.28,above)),mountain);
          vec2 st = (tex + vec2(pan,0.)) * vec2(aspect,1.) * 172.;
          float stars = step(.986,hash(floor(st)))*(1.-smoothstep(.02,.19,length(fract(st)-.5)));
          color += vec3(.66,.78,1.) * (stars*blue + .08*exp(-r*11.) + .9*(1.-smoothstep(.023,.025,r)))*mountain;
        } else if(dusk) {
          color=photo*vec3(1.09,1.055,1.06);
          float scatter = .17*exp(-3.5*r)+.74*exp(-15.*r)+.61*exp(-44.*r);
          float disc=1.-smoothstep(.014,.017,r);
          color += vec3(1.,.596,.176)*scatter+vec3(1.,.89,.72)*disc;
        } else {
          color *= vec3(1.08,1.07,1.06);
          color += vec3(1.,.79,.47) * (.55 * exp(-10.*r) + .12 * exp(-4.*r));
        }
        // The road terminates in the same haze as the lower foothills.
        float veil = 1.-smoothstep(.017,.159,tex.y-horizon);
        vec3 haze=night?vec3(.049,.053,.153):dusk?vec3(.706,.438,.342):vec3(.382,.48,.546);
        color=mix(color,haze,veil*(dusk?.78:.93)+.06*openPlain*(1.-blue));
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(new PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -100;
  // This sky is visible only to the reflection camera, from all directions.
  // A separate screen-space sky keeps the real horizon aligned to the road.
  const dome = new Mesh(
    new SphereGeometry(96, 24, 12),
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `
      varying vec3 dir;
      void main(){
        dir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
      fragmentShader: `
      uniform sampler2D panorama;
      uniform bool night, loaded, dusk;
      varying vec3 dir;
      void main(){
        vec3 ray=normalize(dir);
        float y=max(0.,ray.y);
        vec3 daylight=mix(vec3(1.,.816,.666),vec3(.048,.208,.48),smoothstep(.0,.76,y));
        if(dusk) daylight=mix(vec3(1.,.373,.13),vec3(.056,.142,.352),smoothstep(.0,.84,y));
        if(loaded) {
          vec2 at=vec2(.5+.43*ray.x,clamp(.427+ray.y*1.26,0.,1.));
          daylight=mix(daylight,texture2D(panorama,at).rgb,1.-smoothstep(.09,.49,y));
        }
        vec3 dusk=mix(vec3(.086,.064,.159),vec3(.006,.012,.047),smoothstep(0.,.7,y));
        gl_FragColor=vec4(night?dusk:daylight,1.);
      }
    `,
    }),
  );
  dome.visible = false;
  return {
    mesh,
    sky,
    duskSky,
    dome,
    update(
      aspect: number,
      horizon: number,
      turn: number,
      night: boolean,
      distance: number,
      dusk: boolean,
    ) {
      if (!daylightReady && landscape.complete && landscape.naturalWidth) {
        sky.needsUpdate = true;
        daylightReady = true;
      }
      // The dusk panorama is already available in the starter atlas.
      uniforms.loaded.value = dusk || daylightReady;
      uniforms.aspect.value = aspect;
      uniforms.horizon.value = horizon;
      uniforms.pan.value = Math.max(-0.088, Math.min(0.088, turn * 0.16));
      uniforms.extent.value.set(
        Math.min(0.82, 0.51 * aspect),
        Math.min(1.19, 1.63 / aspect),
      );
      uniforms.night.value = night;
      uniforms.dusk.value = dusk;
      uniforms.panorama.value = dusk ? duskSky : sky;
      const descent = Math.min(1, Math.max(0, (distance - 1110) / 655));
      uniforms.openPlain.value = descent * descent * (3 - 2 * descent);
    },
  };
}
