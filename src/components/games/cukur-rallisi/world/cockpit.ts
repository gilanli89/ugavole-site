import {
  DoubleSide,
  Group,
  LinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PlaneGeometry,
  TorusGeometry,
  type PerspectiveCamera,
} from "three";
import { seededRandom } from "../replay";
import { limitAt } from "../encounters";
import { transmission } from "../engine-voices";
import { type GameState } from "../game";
import { type VehicleId } from "../vehicles";
import { Parts, painted, type XYZ } from "./geometry";

// The driver looks over the wheel through a raked screen. Dimensions are
// expressed in multiples of the view height at each part's true depth.
// A small shift of the eye relative to the instruments produces parallax.
function at(x: number, y: number, depth: number): XYZ {
  return [x * depth, y * depth, -depth];
}
const trim: Record<VehicleId, string> = {
  ada: "#ffce26",
  aile: "#ffac5d",
  gecit: "#5fb8ff",
  mesarya: "#8fcbff",
  simsek: "#ff4435",
};
const tau = Math.PI * 2;
const dark = "#121720",
  silver = "#9fa9b3";
const dialAngle = (ratio: number) => (0.625 + ratio * 0.75) * tau;

function cluster() {
  const map = painted(1280, 512, (c) => {
    c.fillStyle = "#090c13";
    c.fillRect(0, 0, 1280, 512);
    c.lineCap = "round";
    for (const rpm of [true, false]) {
      c.save();
      c.translate(rpm ? 276 : 1004, 256);
      const ring = c.createLinearGradient(0, -247, 0, 247);
      for (const [y, color] of [
        [0, "#fbfcff"],
        [0.19, "#828e99"],
        [0.41, "#444f62"],
        [0.8, "#545f72"],
        [1, "#bac6dd"],
      ] as const)
        ring.addColorStop(y, color);
      const face = c.createRadialGradient(-44, 51, 40, 0, 0, 224);
      face.addColorStop(0, "#282d38");
      face.addColorStop(0.83, "#12161d");
      face.addColorStop(1, "#050609");
      for (const [rad, paint] of [
        [244, ring],
        [236, "#101117"],
        [230, "#5d636c"],
        [228, face],
      ] as const) {
        c.beginPath();
        c.arc(0, 0, rad, 0, tau);
        c.fillStyle = paint;
        c.fill();
      }
      const steps = rpm ? 8 : 12;
      c.font = "600 33px Arial";
      c.textBaseline = "middle";
      c.textAlign = "center";
      for (let i = 0; i <= steps * 5; i++) {
        const a = dialAngle(i / (steps * 5)),
          major = !(i % 5);
        const x = Math.sin(a),
          y = -Math.cos(a);
        c.strokeStyle = rpm && i >= 33 ? "#ff4832" : "#e8f4ff";
        c.beginPath();
        c.moveTo(213 * x, 213 * y);
        c.lineTo((major ? 183 : 201) * x, (major ? 183 : 201) * y);
        c.lineWidth = major ? 6 : 2;
        c.stroke();
        if (major) {
          c.fillStyle = c.strokeStyle;
          c.fillText(String(i * (rpm ? 0.2 : 4)), 154 * x, 154 * y);
        }
      }
      c.fillStyle = "#adb8c8";
      c.font = "600 21px Arial";
      c.fillText(rpm ? "x1000 r/min" : "km/h", 0, 107);
      c.restore();
    }
  });
  const face = new Mesh(
    new PlaneGeometry(0.512 * 0.63, 0.2048 * 0.63),
    new MeshBasicMaterial({ map }),
  );
  face.position.z = -0.63;
  return face;
}

function indicator(parent: Group, x: number) {
  const blade = new Parts();
  blade.rod([0, -0.01, 0], [0, 0.051, 0], 0.0021, "#ff3621", 5, 0.00064);
  blade.rod([0, 0, -0.002], [0, 0, 0.001], 0.008, "#53596a", 20);
  blade.rod([0, 0, 0.001], [0, 0, 0.003], 0.006, "#1c212b", 20);
  const mesh = blade.attach(
    parent,
    new MeshBasicMaterial({ vertexColors: true, side: DoubleSide }),
    false,
  );
  mesh.position.set(...at(x, 0, 0.624));
  return mesh;
}

function instruments(parent: Group) {
  const tach = indicator(parent, -0.1456);
  const speed = indicator(parent, 0.1456);
  const map = painted(224, 268, () => {});
  map.generateMipmaps = false;
  map.minFilter = LinearFilter;
  const screen = new Mesh(
    new PlaneGeometry(0.094 * 0.614, 0.113 * 0.614),
    new MeshBasicMaterial({ map }),
  );
  screen.position.z = -0.614;
  parent.add(cluster(), screen);
  const c = map.image.getContext("2d")!;
  let previous = "";
  let rpm = 0;
  return (s: GameState, dt: number) => {
    const drive = transmission(s.vehicle, s.speed);
    rpm += (drive.revs - rpm) * (1 - Math.exp(-dt * 16));
    tach.rotation.z = -dialAngle(rpm / 8000);
    speed.rotation.z = -dialAngle(Math.min(1, s.speed / 240));
    const kmh = Math.ceil(s.speed);
    const over = kmh > limitAt(s.distance);
    const key = [s.vehicle, kmh, drive.gear, s.belt, s.limiter, over].join("/");
    if (key === previous) return;
    previous = key;
    c.fillStyle = "#0b111a";
    c.fillRect(0, 0, 224, 268);
    c.textAlign = "center";
    c.font = "bold 34px Arial";
    c.fillStyle = trim[s.vehicle];
    c.fillRect(3, 53, 218, 3);
    c.fillRect(3, 208, 218, 3);
    c.fillText("D" + (drive.gear + 1), 112, 39);
    c.fillStyle = over ? "#ff825a" : "#ffffff";
    c.font = "bold 117px Arial";
    c.fillText(String(kmh), 112, 153, 213);
    c.font = "bold 25px Arial";
    c.fillStyle = "#a2b3c8";
    c.fillText("km/h", 112, 190);
    c.fillStyle = !s.belt ? "#ff593a" : s.limiter ? "#6bffb5" : trim[s.vehicle];
    c.fillText(!s.belt ? "KEMER" : s.limiter ? "LİMİT" : "UGAVOLE", 112, 249);
    map.needsUpdate = true;
  };
}

// Moulded fascia, the hood above the gauges, demister vents and the two
// folded wiper arms. Shared surfaces keep the moving cockpit inexpensive.
function dashboard() {
  const p = new Parts();
  const skin = (
    width: number,
    profile: (x: number) => XYZ[],
    tone: string,
    steps = 56,
  ) => {
    p.grid(
      Array.from({ length: steps + 1 }, (_, i) =>
        profile(width * ((2 * i) / steps - 1)),
      ),
      tone,
    );
  };
  const sill = (x: number) => 0.207 - 0.045 * x - 0.046 * x * x;
  skin(
    2.7,
    (x) => [
      at(x, sill(x), 1.06),
      at(x, sill(x) - 0.012, 0.968),
      at(x, 0.164 - 0.012 * x * x, 0.84),
      at(x, 0.141 - 0.028 * x * x, 0.731),
      at(x, 0.086 - 0.035 * x * x, Math.abs(x) < 0.31 ? 0.72 : 0.649),
      at(x, 0.057 - 0.046 * x * x, Math.abs(x) < 0.31 ? 0.72 : 0.614),
      at(x, 0.052 - 0.052 * x * x, Math.abs(x) < 0.31 ? 0.72 : 0.601),
      at(x, -0.65, Math.abs(x) < 0.31 ? 0.72 : 0.61),
    ],
    "#373d49",
  );
  skin(
    2.7,
    (x) => [
      at(x, sill(x) + 0.008, 1.049),
      at(x, sill(x) + 0.002, 1.005),
      at(x, sill(x) - 0.009, 0.958),
    ],
    dark,
  );
  skin(
    2.7,
    (x) => [
      at(x, 0.164 - 0.014 * x * x, 0.831),
      at(x, 0.161 - 0.015 * x * x, 0.82),
    ],
    dark,
  );

  // Split the brow and apron at the opening for the instruments.
  const brow = (x: number) =>
    0.134 -
    0.015 * x * x +
    0.011 * Math.sin(9 * x) ** 2 -
    0.042 * (x / 0.284) ** 8;
  skin(
    0.29,
    (x) => [
      at(x, 0.169 - 0.26 * x * x, 0.795),
      at(x, 0.168 - 0.28 * x * x, 0.724),
      at(x, brow(x) + 0.031, 0.639),
      at(x, brow(x) + 0.012, 0.57),
      at(x, brow(x) + 0.006, 0.562),
      at(x, brow(x), 0.567),
      at(x, brow(x) - 0.018, 0.638),
    ],
    "#272c35",
  );
  skin(
    0.29,
    (x) => [
      at(x, brow(x), 0.567),
      at(x, brow(x) - 0.015, 0.608),
      at(x, brow(x) - 0.034, 0.632),
    ],
    dark,
  );
  // Rounded cowl and a recessed lip around the instrumentation.
  p.bezel(0, -0.001, -0.679, 0.372, 0.174, 0.056, 0.068, "#1a1d26");
  p.bezel(0, -0.001, -0.654, 0.339, 0.148, 0.027, 0.061, "#050913");
  for (const sign of [-1, 1]) {
    const out = (x: number, y: number, z: number) => at(sign * x, y, z);
    p.grid(
      [0.588, 0.627, 0.73].map((z) => [
        out(0.251, 0.1, z),
        out(0.267, 0.085, z),
        out(0.279, 0.046, z),
        out(0.29, -0.12, z),
      ]),
      dark,
    );
    const vent = sign === 1 ? 0.461 : 0.531;
    p.quad(
      out(vent - 0.113, 0.065, 0.578),
      out(vent + 0.113, 0.049, 0.578),
      out(vent + 0.11, -0.065, 0.578),
      out(vent - 0.113, -0.053, 0.578),
      "#050910",
    );
    for (let j = 0; j < 8; j++) {
      const y = 0.05 - j * 0.013;
      p.rod(
        out(vent - 0.103, y, 0.572),
        out(vent + 0.102, y - 0.014, 0.572),
        0.00182,
        j === 0 ? silver : "#373942",
        5,
      );
    }
    p.rod(
      out(vent, -0.006, 0.569),
      out(vent + 0.04, -0.006, 0.569),
      0.0045,
      silver,
      6,
    );
    p.rod(out(0.289, -0.068, 0.566), out(1.32, -0.113, 0.556), 0.0035, silver);
    p.rod(out(0.289, -0.077, 0.568), out(1.32, -0.122, 0.558), 0.0033, dark);
  }

  // Demister grille and the passenger side trim.
  for (let i = 0; i < 28; i++) {
    const x = -0.838 + 0.013 * i;
    p.rod(at(x, 0.158, 0.784), at(x + 0.004, 0.171, 0.879), 0.0035, dark, 5);
  }
  for (const start of [-0.93, -0.264]) {
    const wiper = (t: number, h: number) =>
      at(start + t, sill(start + t) + h, 1.09);
    p.rod(wiper(-0.058, -0.011), wiper(0.034, 0.02), 0.0065, dark, 6);
    p.rod(wiper(0, 0.013), wiper(0.104, 0.019), 0.0066, dark, 6, 0.0045);
    p.rod(
      wiper(0.104, 0.019),
      wiper(0.244, 0.008),
      0.0044,
      "#232833",
      6,
      0.0027,
    );
    p.rod(wiper(0.139, 0.012), wiper(0.552, 0.011), 0.0046, dark, 6, 0.0029);
    p.rod(wiper(0.17, 0.015), wiper(0.398, 0.014), 0.0015, "#565c66", 6);
    p.rod(
      wiper(0.034, 0.019),
      wiper(0.099, 0.022),
      0.0092,
      "#343944",
      6,
      0.0061,
    );
  }
  return p;
}

function wheel(parent: Group, rubber: MeshPhongMaterial) {
  const rim = new Group();
  const d = 0.414;
  rim.position.set(...at(0, -0.257, d));
  const radius = 0.407 * d,
    grip = 0.029 * d;
  rim.add(new Mesh(new TorusGeometry(radius, grip, 18, 96), rubber));
  const band = new Mesh(
    new TorusGeometry(radius, grip * 1.075, 24, 9, 0.089),
    new MeshBasicMaterial(),
  );
  band.rotation.z = Math.PI / 2 - 0.0445;
  rim.add(band);
  const p = new Parts();
  for (const side of [-1, 1]) {
    p.rod(
      [0.057 * side, 0.003, -0.017],
      [0.156 * side, 0.027, 0],
      0.026,
      dark,
      10,
      0.017,
    );
    p.rod(
      [0.051 * side, 0.024, -0.009],
      [0.144 * side, 0.032, 0.008],
      0.0031,
      silver,
      8,
    );
    for (let j = 0; j < 3; j++)
      p.box(
        0.11 * side,
        0.023 - j * 0.008,
        0.012,
        0.019,
        0.004,
        0.005,
        "#333844",
      );
  }
  p.bezel(0, -0.017, -0.01, 0.173, 0.135, 0.065, 0.047, "#11151d");
  p.rod([0, -0.021, 0.021], [0, -0.021, 0.029], 0.022, silver, 22);
  // Stitched inner rim, visible as the wheel rotates through the bend.
  for (let i = 0; i < 120; i++) {
    const a = (i * tau) / 120,
      r = radius - grip * 0.916;
    p.rod(
      [Math.cos(a) * r, Math.sin(a) * r, 0.005],
      [Math.cos(a + 0.025) * r, Math.sin(a + 0.025) * r, 0.005],
      0.00057,
      "#a59e8f",
      4,
    );
  }
  p.attach(
    rim,
    new MeshPhongMaterial({
      vertexColors: true,
      side: DoubleSide,
      shininess: 16,
      specular: 0x26262b,
    }),
    false,
  );
  parent.add(rim);
  return { rim, band };
}

// Roof lining and the right-hand windscreen pillar stay at the edges even
// when the driver rotates a tall phone to landscape.
function frame() {
  const p = new Parts();
  const columns = Array.from({ length: 57 }, (_, i) => i / 27 - 1.038);
  const lip = (x: number) => 0.365 + 0.025 * x * x + 0.021 * x;
  p.grid(
    columns.map((x) => [
      at(x, lip(x), 0.63),
      at(x, lip(x) - 0.009, 0.653),
      at(x, lip(x) - 0.015, 0.67),
    ]),
    dark,
  );
  p.grid(
    columns.map((x) => [
      at(x, lip(x), 0.637),
      at(x, lip(x) + 0.006, 0.621),
      at(x, 0.48, 0.426),
      at(x, 0.58, 0.413),
    ]),
    "#272931",
  );
  for (const dir of [-1, 1]) {
    const side = (x: number, y: number, z: number) => at(x * dir, y, z);
    const start = dir === 1 ? 0.59 : 0.81;
    p.grid(
      [0, 0.03, 0.32, 0.8, 1].map((t) => {
        const y = 0.47 - t * 0.815,
          x = start + 0.26 * t - 0.053 * t * t,
          d = 0.54 + 0.293 * t;
        return [
          side(x, y, d + 0.015),
          side(x + 0.022, y, d),
          side(x + 0.065, y, d - 0.025),
          side(x + 0.109, y, d - 0.034),
          side(x + 0.142, y, d - 0.026),
        ];
      }),
      "#282d36",
    );
    p.quad(
      side(start + 0.042, 0.47, 0.571),
      side(start + 0.268, -0.345, 0.873),
      side(start + 0.194, -0.345, 0.889),
      side(start - 0.019, 0.47, 0.571),
      dark,
    );
  }
  return p;
}

// The transparent screen sits ahead of the dash in real depth. A soft
// reflection at the rim leaves the centre clear to read hazards at speed.
function windscreen() {
  const map = painted(1024, 512, (c) => {
    const wash = c.createLinearGradient(0, 0, 0, 512);
    wash.addColorStop(0, "#051735d6");
    wash.addColorStop(0.17, "#21406047");
    wash.addColorStop(0.33, "#fff2cc10");
    wash.addColorStop(0.5, "#d7eaff07");
    wash.addColorStop(0.72, "#f5e5dd22");
    wash.addColorStop(1, "#a0aabe85");
    c.fillStyle = wash;
    c.fillRect(0, 0, 1024, 512);
    const light = c.createRadialGradient(243, 138, 5, 235, 165, 386);
    light.addColorStop(0, "#fff9eb2a");
    light.addColorStop(1, "#ffefc700");
    c.fillStyle = light;
    c.fillRect(0, 0, 1024, 512);
    const specks = seededRandom(537);
    for (let i = 0; i < 240; i++) {
      const x = specks() * 1024,
        y = 40 + specks() * 295;
      if (Math.abs(x - 512) < 250 && y > 145) continue;
      c.fillStyle = "rgba(255,252,232," + (0.036 + 0.17 * specks()) + ")";
      c.beginPath();
      c.arc(x, y, 0.28 + specks() * 0.78, 0, tau);
      c.fill();
    }
  });
  const mesh = new Mesh(
    new PlaneGeometry(1.31, 1.31),
    new MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      fog: false,
    }),
  );
  mesh.position.z = -1.31;
  mesh.renderOrder = 2;
  return mesh;
}
export function makeCockpit(camera: PerspectiveCamera) {
  const group = new Group(),
    consoleGroup = new Group();
  group.visible = false;
  camera.add(group);
  group.add(consoleGroup);
  consoleGroup.matrixAutoUpdate = false;
  const panels = new MeshPhongMaterial({
    vertexColors: true,
    side: DoubleSide,
    shininess: 22,
    specular: 0x454657,
  });
  const leather = new MeshPhongMaterial({
    color: "#1d1e25",
    side: DoubleSide,
    shininess: 34,
    specular: 0x474853,
  });
  const glass = windscreen();
  group.add(glass);
  const edge = frame().attach(group, panels, false);
  dashboard().attach(consoleGroup, panels, false);
  const { rim, band } = wheel(consoleGroup, leather);
  const setGauges = instruments(consoleGroup);
  let angle = 0;
  return {
    group,
    update(
      s: GameState,
      light: number,
      compact: boolean,
      aspect: number,
      height: number,
      steer: number,
      brake: number,
      turn: number,
      bounce: number,
      reduced: boolean,
      dt: number,
    ) {
      const fov = 2 * Math.tan((camera.fov * Math.PI) / 360);
      const size = compact
        ? Math.min(
            0.88,
            Math.max(0.57, Math.min(height / 1150 + 0.09, aspect * 1.545)),
          )
        : 1;
      const centre = compact
        ? Math.max(0.694, Math.min(0.785, 1 - 203 / height))
        : 0.815;
      const shock = reduced ? 0 : brake * 0.008 + bounce * 0.14;
      const eyeX = reduced ? 0 : steer * 0.007;
      group.scale.set(fov, fov, 1);
      glass.scale.x = aspect;
      glass.material.opacity = light === 1 ? 0.21 : light === 2 ? 0.48 : 0.89;
      edge.scale.set(Math.max(0.49, aspect * 0.56), compact ? 1 : 1.109, 1);
      consoleGroup.matrix.set(
        size,
        0,
        0,
        eyeX,
        0,
        size,
        centre - 0.5,
        shock,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
      );
      consoleGroup.matrixWorldNeedsUpdate = true;
      const target = Math.min(
        0.97,
        Math.max(-0.97, steer * 0.985 - turn * 2.96),
      );
      angle = reduced ? 0 : angle + (target - angle) * (1 - Math.exp(-dt * 13));
      rim.rotation.z = angle;
      band.material.color.set(trim[s.vehicle]);
      setGauges(s, dt);
    },
  };
}
