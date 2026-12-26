import {
  atTicket,
  insufficientFunds,
  startWallet,
  writeTicket,
} from "./wallet";
export { settleTicket as signTicket } from "./wallet";
import { trafficFine } from "./traffic-fines";
import { vehicleById, type VehicleId } from "./vehicles";
import {
  DOCUMENTS,
  CHECKPOINT_VARIANTS,
  makePlan,
  RADAR_FINE,
  limitAt,
  nextZone,
  BELT_FINE,
  type Incident,
  type DocumentId,
  type RunPlan,
  type Patrol,
} from "./encounters";
export {
  DOCUMENTS,
  CHECKPOINT_VARIANTS,
  RADAR_FINE,
  limitAt,
  nextZone,
  BELT_FINE,
  ZONES,
  worldDepth,
} from "./encounters";
export type { DocumentId } from "./encounters";
export type Status = "ready" | "playing" | "paused" | "over" | "won";
export type Obstacle = {
  id: number;
  lane: number;
  z: number;
  type: "hole" | "barrier" | "repair" | "traffic" | "oncoming" | "wrongway";
  speed: number;
  color?: string;
  target?: number;
  signal?: number;
  challenge?: boolean;
  flash?: boolean;
  plate?: string;
  done?: boolean;
};
export type PolicePhase =
  | "none"
  | "walking"
  | "ticket"
  | "custody"
  | "leaving"
  | "approach"
  | "documents"
  | "checking"
  | "task"
  | "calling";
export type GameState = ReturnType<typeof startWallet> & {
  rules: 5 | 6;
  status: Status;
  vehicle: VehicleId;
  lane: number;
  visualLane: number;
  laneVelocity: number;
  belt: boolean;
  limiter: boolean;
  penalty: number;
  stops: number;
  incident: Incident | null;
  speed: number;
  distance: number;
  health: number;
  score: number;
  dodged: number;
  holes: number;
  checkpoints: number;
  elapsed: number;
  waiting: number;
  spawn: number;
  wave: number;
  travel: number;
  hit: number;
  message: string;
  messageTime: number;
  objects: Obstacle[];
  brake: boolean;
  throttle: boolean;
  shoulderTime: number;
  wrongways: number;
  wrongwaysDodged: number;
  nearMisses: number;
  police: PolicePhase;
  checkTime: number;
  oppositeSpawn: number;
  serial: number;

  overtakes: number;
  plan: RunPlan;
  documents: Record<DocumentId, number>;
  spent: number;
  renewals: number;
  taskDone: boolean;
  phoneUsed: boolean;
  radarsPassed: number;
  radarTickets: number;
  fineKurus: number;
  trafficPoints: number;

  radarFlash: number;

  combo: number;
  bestCombo: number;
  comboPulse: number;
};
export const fresh = (vehicle: VehicleId = "ada"): GameState => ({
  ...startWallet(),
  rules: 6,
  status: "ready",
  vehicle,
  lane: 1,
  visualLane: 1,
  laneVelocity: 0,
  belt: true,
  limiter: false,
  penalty: 0,
  stops: 0,
  incident: null,
  speed: 0,
  distance: 0,
  health: vehicleById(vehicle).durability,
  score: 0,
  dodged: 0,
  holes: 0,
  checkpoints: 0,
  elapsed: 0,
  waiting: 0,
  spawn: 1.4,
  wave: 0,
  travel: 0,
  hit: 0,
  message: "",
  messageTime: 0,
  objects: [],
  brake: false,
  throttle: false,
  shoulderTime: 0,
  wrongways: 0,
  wrongwaysDodged: 0,
  nearMisses: 0,
  police: "none",
  checkTime: 0,
  oppositeSpawn: 0,
  serial: 0,

  overtakes: 0,
  plan: { patrols: [], wrongways: [] },
  documents: { ehliyet: 4, ruhsat: 4, sigorta: 4 },
  spent: 0,
  renewals: 0,
  taskDone: false,
  phoneUsed: false,
  radarsPassed: 0,
  radarTickets: 0,
  fineKurus: 0,
  trafficPoints: 0,

  radarFlash: 0,

  combo: 0,
  bestCombo: 0,
  comboPulse: 0,
});
export function createRun(
  vehicle: VehicleId,
  random: () => number,
  rules: 5 | 6 = 6,
): GameState {
  const s = fresh(vehicle);
  s.rules = rules;
  s.plan = makePlan(random);
  for (const doc of DOCUMENTS) s.documents[doc.id] = 3.5 + random() * 1.5;
  s.status = "playing";
  return s;
}
export const checkpointVariant = (s: GameState) =>
  CHECKPOINT_VARIANTS[s.incident?.post.variant ?? 0];
export const checkDuration = (s: GameState) =>
  insufficientFunds(s) ? 2.15 : checkpointVariant(s).duration;
export const isStopped = (s: GameState) =>
  s.police !== "none" && s.police !== "approach";
export const clockSeconds = (s: GameState) => s.elapsed - s.waiting + s.penalty;
export const formatTime = (seconds: number) => {
  const ticks = Math.max(0, Math.round(seconds * 100));
  const padded = (i: number) => String(i).padStart(2, "0");
  return (
    padded(Math.floor(ticks / 6000)) +
    ":" +
    padded(Math.floor(ticks / 100) % 60) +
    "," +
    padded(ticks % 100)
  );
};
export const APPROACH = 2.42;
export const WALK = 1.95;
export const LEAVE = 1.25;
const BRAKE_DEADLINE = APPROACH - 0.15;

export function setBrake(s: GameState, down: boolean) {
  s.brake = down;
  // A phone tap may begin and end between two fixed simulation ticks.
  if (
    down &&
    s.rules === 6 &&
    s.status === "playing" &&
    s.police === "approach" &&
    s.checkTime < BRAKE_DEADLINE &&
    s.incident
  )
    s.incident.braked = true;
}
export function toggleBelt(s: GameState) {
  if (s.status === "playing" && (s.police === "none" || atTicket(s)))
    s.belt = !s.belt;
}
export function toggleLimiter(s: GameState) {
  if (s.status === "playing" && s.police === "none") s.limiter = !s.limiter;
}
export const isExpired = (s: GameState, id: DocumentId) =>
  s.documents[id] <= s.distance;
export const canShowDocuments = (s: GameState) =>
  checkpointVariant(s).required.every((id) => !isExpired(s, id)) &&
  (!checkpointVariant(s).task || s.taskDone);
export function renewDocument(s: GameState, id: DocumentId) {
  if (s.status !== "playing" || s.police !== "documents" || !isExpired(s, id))
    return;
  const doc = DOCUMENTS.find((d) => d.id === id)!;
  s.score -= doc.price;
  s.spent += doc.price;
  s.renewals++;
  s.documents[id] = s.distance + doc.validity;
  say(
    s,
    `${doc.name} yenilendi. −${doc.price} puan · ${doc.validity} km geçerli`,
    3,
  );
}
export function doInspection(s: GameState) {
  if (
    s.status !== "playing" ||
    s.police !== "documents" ||
    s.taskDone ||
    !checkpointVariant(s).task
  )
    return;
  s.police = "task";
  s.checkTime = 0;
}
// Only v5 replays and old shared challenge links contain this action.
export function replayLegacyCall(s: GameState) {
  if (
    s.rules !== 5 ||
    s.status !== "playing" ||
    s.police !== "documents" ||
    s.phoneUsed ||
    !checkpointVariant(s).required.some((id) => isExpired(s, id))
  )
    return;
  s.phoneUsed = true;
  s.police = "calling";
  s.checkTime = 0;
}
function releaseCheckpoint(s: GameState) {
  s.checkpoints++;
  s.police = "none";
  s.incident = null;
  s.checkTime = 0;
  s.lane = 1;
  s.shoulderTime = 0;
  s.spawn = 1.55;
  s.taskDone = false;
  say(
    s,
    s.belt
      ? "Kontrol bitti. Lefkoşa’ya devam!"
      : "Kontrol bitti. Kemerin hâlâ açık.",
    2,
  );
}
export const stages = [
  "Girne çıkışı",
  "Boğaz geçidi",
  "Dağdan iniş",
  "Gönyeli",
  "Lefkoşa",
];
export const stageIndex = (d: number) =>
  d < 5 ? 0 : d < 13 ? 1 : d < 21 ? 2 : d < 27 ? 3 : 4;
export const difficulty = (d: number, vehicle: VehicleId = "ada") => ({
  level: Math.min(4, 1 + Math.floor(d / 8)),
  maxSpeed: Math.min(
    vehicleById(vehicle).speed,
    vehicle === "simsek" ? 133 + d * 3.65 : 104 + d * 2.1,
  ),
  spawnDelay: Math.max(2, 3.8 - d * 0.058),
});
export const roadDepth = (offset: number, travel: number) =>
  (((offset - (travel * 120) / 340) % 1) + 1) % 1;
export const lanePosition = (lane: number) =>
  lane <= 1 ? -1.24 + lane * 0.74 : -0.5 + (lane - 1);
export function move(s: GameState, dir: number) {
  if (s.status === "playing" && s.police === "none")
    s.lane = Math.max(0, Math.min(2, s.lane + Math.sign(dir)));
}
export function showDocuments(s: GameState) {
  if (
    s.status === "playing" &&
    s.police === "documents" &&
    canShowDocuments(s)
  ) {
    s.police = "checking";
    s.checkTime = 0;
    s.throttle = false;
    s.brake = false;
  }
}
function say(s: GameState, message: string, duration = 3) {
  s.message = message;
  s.messageTime = duration;
}
function damage(s: GameState, amount: number, message: string) {
  if (s.hit > 0) return;
  s.combo = 0;
  s.health = Math.max(0, s.health - Math.ceil(amount * (s.belt ? 1 : 1.4)));
  s.hit = 0.85;
  s.speed *= 0.58;
  say(s, message);
}
const trafficColors = ["#e8e5d8", "#697e93", "#ab5848", "#68755b", "#b9b6ad"];
function add(s: GameState, o: Omit<Obstacle, "id">) {
  s.objects.push({ id: ++s.serial, ...o });
}

// Integrate a critically damped spring exactly. Reversing a lane change
// preserves lateral velocity. Working in road space avoids a steering kink
// at the transition between the narrow shoulder and the traffic lanes.
export function steerLane(s: GameState, dt: number) {
  const target = lanePosition(s.lane);
  const error = lanePosition(s.visualLane) - target;
  const omega = 14.4 - Math.min(3.2, s.speed * 0.016);
  const factor = Math.exp(-omega * dt);
  const v = s.laneVelocity + omega * error;
  const x = target + (error + v * dt) * factor;
  s.laneVelocity = (s.laneVelocity - omega * v * dt) * factor;
  s.visualLane = Math.max(
    0,
    Math.min(2, x < -0.5 ? (x + 1.24) / 0.74 : x + 1.5),
  );
  if (Math.abs(x - target) < 0.0001 && Math.abs(s.laneVelocity) < 0.005) {
    s.visualLane = s.lane;
    s.laneVelocity = 0;
  }
}

export function assistedSpeed(km: number) {
  const limit = limitAt(km),
    next = nextZone(km);
  if (!next || next[1] >= limit) return limit;
  // v² = u² + 2as. Leave a small margin for the last fixed step.
  return Math.min(
    limit,
    Math.sqrt(next[1] ** 2 + Math.max(0, next[0] - km - 0.018) * 600 * 72),
  );
}
export const finishBonus = (s: GameState) =>
  (s.stops === 0 ? 1000 : 0) +
  Math.max(0, Math.round((165 - clockSeconds(s)) * 19));

function measure(s: GameState, post: Patrol) {
  const limit = limitAt(post.at);
  const speed = Math.ceil(s.speed);
  const fine = trafficFine(speed, limit, s.belt);
  const { excess } = fine;
  if (!excess && s.belt) {
    s.score += 100;
    say(s, "Kontrolden geçtin. +100", 1.65);
    return false;
  }
  s.stops++;
  s.combo = 0;
  if (excess) {
    s.radarTickets++;
    s.radarFlash = 0.23;
  }
  const seconds = (excess ? (excess > 30 ? 12 : 7) : 0) + (s.belt ? 0 : 6);
  const points = (excess ? RADAR_FINE : 0) + (s.belt ? 0 : BELT_FINE);
  // A single measurement creates one ticket. Later document handling or a
  // belt change must never overwrite or reapply it. Race scoring is separate.
  s.fineKurus += fine.kurus;
  s.trafficPoints += fine.penaltyPoints;
  s.incident = {
    fine,
    post,
    speed,
    limit,
    seconds,
    points,
    braked: s.brake,
    belted: s.belt,
    startSpeed: s.speed,
    startLane: s.visualLane,
    stopAt: s.distance + (s.speed * APPROACH) / 600,
  };
  s.score -= points;
  s.spent += points;
  s.penalty += seconds;
  s.checkTime = 0;
  s.police = "approach";
  s.laneVelocity = 0;
  s.lane = 0;
  s.messageTime = 0;
  return true;
}

function processStop(s: GameState, dt: number) {
  const incident = s.incident!;
  s.checkTime += dt;
  const before = s.distance;
  if (s.police === "approach") {
    if (s.brake && s.checkTime < BRAKE_DEADLINE) incident.braked = true;
    const t = Math.min(s.checkTime / APPROACH, 1);
    const ease = t * t * (3 - 2 * t);
    s.visualLane = incident.startLane * (1 - ease);
    s.speed = incident.startSpeed * (1 - t);
    s.distance =
      incident.stopAt - ((incident.startSpeed * APPROACH) / 600) * (1 - t) ** 2;
    s.travel += (s.distance - before) * 2.5;
    if (t >= 1) {
      if (!incident.braked) {
        s.penalty += 3;
        incident.seconds += 3;
      }
      s.police = "walking";
      s.checkTime = 0;
      s.throttle = s.brake = false;
    }
  } else {
    s.speed = 0;
    s.throttle = s.brake = false;
    if (s.police === "walking" && s.checkTime >= WALK) {
      s.police = "documents";
      s.checkTime = 0;
    } else if (s.police === "calling" && s.checkTime >= 2.1) {
      for (const id of checkpointVariant(s).required) {
        // The phone provides copies for this inspection, never a permanent renewal.
        if (isExpired(s, id)) s.documents[id] = s.distance + 0.01;
      }
      s.police = "documents";
      s.checkTime = 0;
    } else if (s.police === "checking" && s.checkTime >= checkDuration(s)) {
      writeTicket(s);
    } else if (s.police === "task" && s.checkTime >= 1.35) {
      s.taskDone = true;
      s.police = "documents";
      s.checkTime = 0;
    } else if (s.police === "leaving" && s.checkTime >= LEAVE)
      releaseCheckpoint(s);
  }
  for (const o of s.objects) {
    const movement =
      o.type === "traffic"
        ? o.speed
        : o.type === "oncoming" || o.type === "wrongway"
          ? -o.speed
          : 0;
    o.z += (movement * dt - (s.distance - before) * 300) / 340;
  }
  // Cars keep passing while the officer is at the window. Remove hazards
  // that would coincide with a scripted pull-over or the subsequent merge.
  s.objects = s.objects.filter(
    (o) => o.z < 1.4 && (o.type === "oncoming" ? o.z > -0.22 : o.z > 0.42),
  );
  s.oppositeSpawn -= dt;
  if (s.oppositeSpawn <= 0) {
    s.oppositeSpawn = 3;
    add(s, { type: "oncoming", lane: 3, z: 1.04, speed: 78, color: "#898c99" });
  }
}

/** Fixed-step, seeded simulation shared by the canvas client and the score verifier. */
export function step(
  s: GameState,
  dt: number,
  random: () => number = Math.random,
) {
  if (s.status !== "playing") return;
  s.elapsed += dt;
  s.hit = Math.max(0, s.hit - dt);
  s.messageTime = Math.max(0, s.messageTime - dt);
  s.radarFlash = Math.max(0, s.radarFlash - dt);
  s.comboPulse = Math.max(0, s.comboPulse - dt);
  if (s.police !== "none") {
    processStop(s, dt);
    return;
  }
  if (s.distance === 0 && s.speed === 0 && (!s.throttle || s.brake)) {
    s.waiting += dt;
    return;
  }
  const car = vehicleById(s.vehicle);
  steerLane(s, dt);
  const shoulder = s.visualLane < 0.45;
  s.shoulderTime = shoulder ? s.shoulderTime + dt : 0;
  const cap =
    difficulty(s.distance, s.vehicle).maxSpeed * (shoulder ? 0.67 : 1);
  const nextSpeed =
    s.speed + dt * (s.brake ? -100 : s.throttle ? car.acceleration : -12);
  const top = s.limiter ? Math.min(cap, assistedSpeed(s.distance)) : cap;
  // Applying a limiter at speed takes braking distance. No instantaneous speed cuts.
  s.speed = Math.max(
    0,
    Math.min(nextSpeed, Math.max(top, s.speed - dt * (s.limiter ? 88 : 52))),
  );
  const previousDistance = s.distance;
  s.distance = Math.min(30, s.distance + (s.speed * dt) / 300);
  s.travel += ((s.distance - previousDistance) * 300) / 120;
  const post = s.plan.patrols[s.radarsPassed];
  if (post && s.distance >= post.at) {
    s.radarsPassed++;
    if (measure(s, post)) return;
  }
  if (s.shoulderTime > 7) {
    s.health = Math.max(0, s.health - dt * 4);
    if (s.messageTime === 0)
      say(s, "Emniyet şeridi kestirme değil. Lastikler hatırlatıyor.");
  }
  const atWrong = s.plan.wrongways[s.wrongways];
  if (atWrong !== undefined && s.distance >= atWrong - 1.6) {
    s.wrongways++;
    const lane = s.wrongways === 1 ? 2 : 1;
    add(s, {
      type: "wrongway",
      lane,
      z: 1.05,
      speed: 58,
      color: s.wrongways === 1 ? "#f3efe2" : "#404c64",
      plate: s.wrongways === 1 ? "34 TR 404" : "06 YOL 06",
    });
    say(s, "TERS YÖN! Navigasyon “yeniden hesaplanıyor” dedi.", 4.5);
  }
  const wrongNear =
    s.plan.wrongways.some(
      (at) => s.distance > at - 3.2 && s.distance < at + 0.2,
    ) || s.objects.some((o) => o.type === "wrongway" && !o.done);
  s.spawn -= (dt * s.speed) / 90;
  if (s.spawn <= 0 && !wrongNear) {
    s.wave++;
    s.spawn = difficulty(s.distance, s.vehicle).spawnDelay;
    const lane = random() < 0.5 ? 1 : 2;
    if (random() < 0.38) {
      add(s, {
        type: "traffic",
        lane,
        z: 0.95,
        speed: 38 + random() * 23,
        color: trafficColors[Math.floor(random() * trafficColors.length)],
        challenge: s.distance > 4,
        signal: 0,
      });
    } else {
      add(s, {
        type: s.wave % 4 === 0 ? "barrier" : "hole",
        lane,
        z: 1,
        speed: 0,
      });
      if (s.distance > 14 && s.wave % 5 === 0)
        add(s, { type: "barrier", lane: 3 - lane, z: 1, speed: 0 });
    }
    if (s.wave % 5 === 0)
      add(s, { type: "repair", lane: 3 - lane, z: 0.78, speed: 0 });
  }
  s.oppositeSpawn -= dt;
  if (s.oppositeSpawn <= 0) {
    s.oppositeSpawn = 2.8 + random() * 3;
    add(s, {
      type: "oncoming",
      lane: random() < 0.5 ? 3 : 4,
      z: 1.04,
      speed: 75 + random() * 20,
      color: trafficColors[Math.floor(random() * trafficColors.length)],
      flash: false,
    });
  }
  for (const o of s.objects) {
    const relative =
      o.type === "traffic"
        ? s.speed - o.speed
        : o.type === "oncoming" || o.type === "wrongway"
          ? s.speed + o.speed
          : s.speed;
    o.z -= (dt * relative) / 340;
    if (
      o.type === "traffic" &&
      o.challenge &&
      !o.done &&
      o.z < 0.68 &&
      o.z > 0.42 &&
      o.target === undefined
    ) {
      o.target = o.lane === 1 ? 2 : 1;
      o.signal = 1.2;
    }
    if (o.target !== undefined) {
      o.signal = Math.max(0, (o.signal ?? 0) - dt);
      if (o.signal === 0)
        o.lane +=
          Math.sign(o.target - o.lane) *
          Math.min(Math.abs(o.target - o.lane), dt * 0.75);
    }
    if (o.z <= 0.08 && !o.done) {
      o.done = true;
      if (o.type === "oncoming") continue;
      const gap = Math.abs(lanePosition(s.visualLane) - lanePosition(o.lane));
      const inLane = gap < 0.43;
      if (o.type === "repair") {
        if (inLane) {
          s.health = Math.min(car.durability, s.health + 26);
          s.score += 75;
          say(s, "Ustadan selam var. +26 sağlamlık");
        }
      } else if (inLane) {
        const amount =
          o.type === "wrongway"
            ? 48
            : o.type === "traffic"
              ? 32
              : o.type === "hole"
                ? 27
                : 35;
        damage(
          s,
          amount,
          o.type === "hole"
            ? "Bu çukurun bizden uzun ikameti var."
            : o.type === "wrongway"
              ? "Yön yanlış. Özgüven tam."
              : o.type === "traffic"
                ? "Sinyal vermek, yolun tapusunu almak değil."
                : "Çalışma var. Çalışan, bir ihtimal.",
        );
        s.holes += o.type === "hole" ? 1 : 0;
      } else {
        s.dodged++;
        s.combo++;
        s.bestCombo = Math.max(s.bestCombo, s.combo);
        if (s.combo % 3 === 0) {
          const bonus = Math.min(3, s.combo / 3) * 25;
          s.score += bonus;
          s.comboPulse = 1.8;
          say(
            s,
            `${s.combo} temiz geçiş! Amortisör sana minnettar. +${bonus}`,
            2,
          );
        }
        s.score +=
          o.type === "wrongway" ? 300 : o.type === "traffic" ? 100 : 50;
        if (o.type === "wrongway") {
          s.wrongwaysDodged++;
          say(s, "Ters yönü atlattın. Sağduyu +300!", 3);
        }
        if (o.type === "traffic") {
          s.overtakes++;
          if (gap < 1.1) {
            s.nearMisses++;
            s.score += 50;
            say(s, "Kıl payı! Aynalar hâlâ bizde. +150", 2);
          }
        }
      }
    }
  }
  s.objects = s.objects.filter((o) => o.z > -0.22 && o.z < 1.4);
  if (s.health <= 0) {
    s.health = 0;
    s.status = "over";
    s.brake = false;
    s.throttle = false;
  } else if (s.distance >= 30) {
    s.status = "won";
    s.score += Math.round(s.health * 4) + 750 + finishBonus(s);
    s.brake = false;
    s.throttle = false;
  }
}
