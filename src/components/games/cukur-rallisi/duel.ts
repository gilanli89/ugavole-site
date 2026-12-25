import type { RealtimeChannel, SupabaseClient } from "@supabase/supabase-js";
import { isVehicleId, vehicleById, type VehicleId } from "./vehicles";
import type { GameState } from "./game";
import { formatTime } from "./game";

export type Racer = {
  km: number;
  speed: number;
  lane: number;
  elapsed: number;
  acceleration: number;
  cost: number;
  status: "running" | "stopped" | "paused" | "over" | "won";
};
export type Ghost = {
  vehicle: VehicleId;
  live?: boolean;
  km: number;
  lane: number;
  brake: boolean;
};
export type DuelView = {
  vehicle: VehicleId;
  host: boolean;
  url: string;
  connected: boolean;
  ready: boolean;
  otherReady: boolean;
  paired: boolean;
  count: number;
  problem: string;
  started: boolean;
  clock: number;
  label: string;
  km?: number;
  rival: Racer | null;
  round: number;
  rematch: "none" | "available" | "offered" | "requested";
};
// The host's garage choice is part of the channel name. A modified
// invitation will never put two different cars in the same race.
export function roomCode(hash: string) {
  const hit = /^#duello=([0-9a-f]{32})(?:-([a-z]{1,12}))?$/.exec(hash);
  if (!hit || (hit[2] && !isVehicleId(hit[2]))) return;
  return hash.slice("#duello=".length);
}
const tag = () => crypto.randomUUID().replaceAll("-", "");
const validId = (id: unknown): id is string =>
  typeof id === "string" && /^[0-9a-f]{32}$/.test(id);
const inRange = (v: unknown, max: number): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= max;
export function validRacer(input: unknown): input is Racer {
  if (!input || typeof input !== "object") return false;
  const p = input as Racer;
  return (
    inRange(p.km, 30) &&
    inRange(p.speed, 220) &&
    inRange(p.lane, 2) &&
    inRange(p.elapsed, 7200) &&
    typeof p.acceleration === "number" &&
    inRange(p.acceleration + 110, 200) &&
    inRange(p.cost, 150) &&
    Number.isInteger(p.cost) &&
    ["won", "over", "paused", "stopped", "running"].includes(p.status) &&
    (p.status !== "won" || p.km === 30)
  );
}
export function resultFor(self: Racer, other: Racer) {
  if (
    (self.status !== "won" && self.status !== "over") ||
    (other.status !== "won" && other.status !== "over")
  )
    return "";
  if (self.status === "over" && other.status === "over")
    return "İki araç da yolda kaldı";
  if (self.status === "over") return "Rakibin kazandı";
  if (other.status === "over") return "Yarışı kazandın";
  if (!other.cost && self.cost) return "Rakibin temiz turla kazandı";
  if (!self.cost && other.cost) return "Temiz turla kazandın";
  const diff =
    Math.round((self.elapsed + self.cost) * 100) -
    Math.round((other.elapsed + other.cost) * 100);
  return diff === 0
    ? "Berabere"
    : diff < 0
      ? "Yarışı kazandın"
      : "Rakibin kazandı";
}

// A tab can sleep or lose coverage while a player answers a call. If both
// peers stop sending after missing a few ticks neither can see the other
// return. Keep a low-rate pulse for the same window as the rematch offer.
const ROOM_GRACE_MS = 180_000;
export function duelInterval(
  idle: number,
  status: GameState["status"],
  settled: boolean,
  requested: boolean,
) {
  if (idle >= ROOM_GRACE_MS) return null;
  if (idle >= 8100) return 2000;
  if (requested) return 480;
  if (settled) return 2400;
  return status === "playing" ? 250 : 1050;
}

// A link is a high-entropy meeting point on a public broadcast transport,
// not an authenticated competition. No nickname, garage, cookie, exact GPS,
// database writes, arbitrary text, or competitive score submission.
export class DuelRoom {
  readonly vehicle: VehicleId;
  readonly code: string;
  readonly host: boolean;
  private round = 0;
  private asked = false;
  private offered = false;
  private bothFinishedAt = 0;
  get seed() {
    return (
      (parseInt(this.code.slice(0, 8), 16) +
        Math.imul(this.round, 0x9e3779b9)) >>>
      0
    );
  }
  private id = tag();
  private transport?: SupabaseClient;
  private channel?: RealtimeChannel;
  private online = false;
  private closed = false;
  private seen = 0;
  private velocity = 0;
  private sampleAt = 0;
  private lastSend = -Infinity;
  private lastHello = -Infinity;
  private peer: string | null = null;
  private peerReady = false;
  private locked = false;
  private me: Racer | null = null;
  private other: Racer | null = null;
  private sequence = 0;
  private received = -1;
  private issue = "";
  private created = performance.now();
  private gone = false;
  private startAt = 0;
  private confirmed = false;
  started = false;
  ready = false;
  constructor(invite?: string, model: VehicleId = "ada") {
    this.host = !invite;
    this.code = invite || (model === "ada" ? tag() : tag() + "-" + model);
    this.vehicle = vehicleById(this.code.split("-")[1]).id;
  }
  async connect() {
    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (!url || !anon) throw Error("missing_transport");
      const { createClient } = await import("@supabase/supabase-js");
      if (this.closed) return;
      const transport = (this.transport = createClient(url, anon, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
          storageKey: "ralli5-" + this.id,
        },
      }));
      const channel = (this.channel = transport.channel("ralli5:" + this.code, {
        config: { broadcast: { self: false, ack: false } },
      }));
      channel
        .on("broadcast", { event: "drive" }, ({ payload }) =>
          this.receive(payload, performance.now()),
        )
        .subscribe((status) => {
          if (this.closed) return;
          this.online = status === "SUBSCRIBED";
          if (this.online) {
            this.lastSend = -Infinity;
            this.lastHello = -Infinity;
            this.issue = "";
          } else if (
            status === "CHANNEL_ERROR" ||
            status === "TIMED_OUT" ||
            status === "CLOSED"
          )
            this.issue = "Oda bağlantısı kesildi.";
        });
    } catch {
      this.issue = "Yarış sunucusuna bağlanılamadı.";
    }
  }
  private send(message: Record<string, unknown>) {
    if (this.online && !this.closed)
      void this.channel
        ?.send({
          type: "broadcast",
          event: "drive",
          payload: { round: this.round, ...message, from: this.id },
        })
        .catch(() => {});
  }
  private receive(input: unknown, now: number) {
    if (this.closed || !input || typeof input !== "object") return;
    const msg = input as Record<string, unknown>;
    const { from, to, type } = msg;
    if (
      !validId(from) ||
      from === this.id ||
      (to !== undefined && to !== this.id)
    )
      return;
    if (!inRange(msg.round, 999999) || !Number.isInteger(msg.round)) return;
    if (msg.round !== this.round) {
      // A lost last packet cannot strand the peer on the results screen.
      if (
        from === this.peer &&
        to === this.id &&
        type === "tick" &&
        msg.again === true &&
        msg.round === this.round - 1
      ) {
        this.send({ type: "rematch", round: msg.round, to: from });
      }
      if (this.host && type === "hello" && from !== this.peer)
        this.send({ type: "full", round: msg.round, to: from });
      return;
    }
    if (this.host && type === "hello" && inRange(msg.ping, 1e12)) {
      if (
        this.peer !== from &&
        (this.locked || (this.peer && now - this.seen < 9500))
      ) {
        this.send({ type: "full", to: from });
        return;
      }
      if (this.peer !== from) {
        this.received = -1;
        this.peer = from;
        this.peerReady = false;
      }
      this.seen = now;
      this.peerReady = msg.ready === true;
      if (this.ready && this.peerReady && !this.locked) {
        this.locked = true;
        this.startAt = now + 3150;
      }
      if (msg.ack === true && this.locked) this.confirmed = true;
      this.send({
        type: "grid",
        to: from,
        ready: this.ready,
        ping: msg.ping,
        wait: this.locked ? this.startAt - now : null,
        confirmed: this.confirmed,
      });
      return;
    }
    if (!this.host && type === "full" && !this.peer) {
      this.issue = "Bu yarışta iki sürücü var. Yeni bir davet iste.";
      this.gone = true;
      return;
    }
    if (
      !this.host &&
      type === "grid" &&
      (!this.peer || this.peer === from) &&
      msg.to === this.id &&
      inRange(msg.ping, now)
    ) {
      const rtt = now - msg.ping;
      if (rtt > 2200) return;
      this.peer = from;
      this.seen = now;
      this.peerReady = msg.ready === true;
      // Echo of our monotonic clock avoids relying on matching phone clocks.
      if (
        this.ready &&
        this.peerReady &&
        inRange(msg.wait, 4000) &&
        !this.started
      ) {
        const aligned = now + msg.wait - rtt * 0.5;
        this.startAt = this.startAt
          ? this.startAt * 0.65 + aligned * 0.35
          : aligned;
        this.locked = true;
        if (msg.confirmed === true) this.confirmed = true;
      }
      return;
    }
    if (from !== this.peer || to !== this.id) return;
    if (type === "rematch" && this.asked) {
      this.offered = true;
      this.seen = now;
      return;
    }
    if (type === "left") {
      this.gone = true;
      if (!this.started) this.issue = "Diğer sürücü odadan ayrıldı.";
      return;
    }
    if (
      type !== "tick" ||
      !this.locked ||
      !inRange(msg.seq, 100000) ||
      !Number.isInteger(msg.seq) ||
      msg.seq <= this.received ||
      !validRacer(msg.player)
    )
      return;
    if (this.other && msg.player.km < this.other.km) return;
    if (
      msg.again === true &&
      (msg.player.status === "won" || msg.player.status === "over")
    )
      this.offered = true;
    if (this.other?.status === "won" || this.other?.status === "over") {
      if (this.other.status === msg.player.status) {
        this.received = msg.seq;
        this.seen = now;
      }
      return;
    }
    this.received = msg.seq;
    this.seen = now;
    this.other = msg.player;
    this.gone = false;
  }
  requestRematch() {
    if (
      !this.started ||
      this.gone ||
      !this.me ||
      !this.other ||
      !resultFor(this.me, this.other)
    )
      return;
    this.asked = true;
    this.lastSend = -Infinity;
  }
  restart(now: number) {
    if (
      !this.started ||
      !this.asked ||
      !this.offered ||
      this.closed ||
      this.gone ||
      !this.online ||
      now - this.seen > 8100
    )
      return false;
    this.send({ type: "rematch", to: this.peer });
    this.round++;
    this.asked =
      this.offered =
      this.locked =
      this.confirmed =
      this.started =
        false;
    this.peerReady = false;
    this.ready = true;
    this.startAt = this.velocity = this.sampleAt = this.bothFinishedAt = 0;
    this.lastSend = this.lastHello = -Infinity;
    this.me = this.other = null;
    this.sequence = 0;
    this.received = -1;
    return true;
  }
  setReady() {
    if (!this.online || this.gone || this.ready) return;
    this.ready = true;
    this.lastHello = -Infinity;
  }
  launch(now: number) {
    if (this.started || this.closed || this.gone) return false;
    if (
      this.online &&
      !this.host &&
      now - this.lastHello > (this.locked ? 300 : 620)
    ) {
      this.send({
        type: "hello",
        ping: now,
        ready: this.ready,
        ack: this.locked,
      });
      this.lastHello = now;
    }
    if (!this.online || !this.locked || now < this.startAt) return false;
    if (
      !this.confirmed ||
      now - this.seen > 2600 ||
      now - this.startAt > 1900
    ) {
      this.issue = "Ortak çıkış kaçırıldı. Yeni bir oda kurun.";
      this.gone = true;
      return false;
    }
    this.started = true;
    this.lastSend = -Infinity;
    return true;
  }
  update(s: GameState, now: number) {
    if (!this.started) return;
    const done = s.status === "won" || s.status === "over";
    const lastDone = this.me?.status === "won" || this.me?.status === "over";
    if (!lastDone) {
      this.me = {
        acceleration: this.me?.acceleration ?? 0,
        status:
          s.status === "won" || s.status === "over" || s.status === "paused"
            ? s.status
            : s.police !== "none"
              ? "stopped"
              : "running",
        km: s.distance,
        speed: s.speed,
        lane: s.visualLane,
        cost: s.penalty,
        elapsed: Math.max(0, now - this.startAt) / 1000,
      };
    }
    const settled =
      done && (this.other?.status === "won" || this.other?.status === "over");
    // Preserve the local lap clock even when the room has expired.
    if (this.closed || this.gone || !this.peer) return;
    if (settled && !this.bothFinishedAt) this.bothFinishedAt = now;
    const interval = duelInterval(
      now - this.seen,
      s.status,
      settled,
      this.asked,
    );
    if (
      interval === null ||
      (settled && now - this.bothFinishedAt >= ROOM_GRACE_MS)
    ) {
      this.gone = true;
      this.close();
      return;
    }
    if (!this.online) return;
    if ((done && !lastDone) || now - this.lastSend >= interval) {
      if (this.me) {
        const dt = now - this.sampleAt;
        this.me.acceleration =
          dt > 0 && dt < 700
            ? Math.max(
                -100,
                Math.min(42, ((this.me.speed - this.velocity) * 1000) / dt),
              )
            : 0;
        this.sampleAt = now;
        this.velocity = this.me.speed;
      }
      this.send({
        type: "tick",
        again: this.asked,
        seq: ++this.sequence,
        player: this.me,
        to: this.peer,
      });
      this.lastSend = now;
    }
  }
  ghost(now: number): Ghost | undefined {
    if (!this.started || this.gone || now - this.seen > 3600) return;
    const r = this.other;
    if (!r)
      return {
        vehicle: this.vehicle,
        live: true,
        km: 0,
        lane: this.host ? 2 : 1,
        brake: false,
      };
    if (r.status === "over" || r.status === "won") return;
    const lead =
      r.status === "running"
        ? Math.min(0.48, Math.max(0, (now - this.startAt) / 1000 - r.elapsed))
        : 0;
    return {
      vehicle: this.vehicle,
      live: true,
      km: Math.min(
        30,
        r.km +
          (Math.max(0, r.speed + 0.5 * r.acceleration * lead) * lead) / 300,
      ),
      lane: r.lane,
      brake: r.status !== "running",
    };
  }
  view(now: number): DuelView {
    const r = this.other;
    const idle = this.peer ? now - this.seen : now - this.created;
    const paired = !!this.peer && !this.gone && idle < 8100;
    const rivalKm = this.ghost(now)?.km ?? r?.km;
    const gap =
      this.me && rivalKm !== undefined
        ? Math.round((this.me.km - rivalKm) * 100) * 10
        : 0;
    const finished = r?.status === "won" || r?.status === "over";
    const result = this.me && r ? resultFor(this.me, r) : "";
    const label =
      result ||
      (finished
        ? r.status === "over"
          ? "Rakip yolda kaldı"
          : "Rakip bitirdi · " + formatTime(r.elapsed + r.cost)
        : this.gone
          ? "Rakip ayrıldı"
          : !this.online || idle > 4300
            ? "Bağlantı bekleniyor"
            : !r
              ? "Ortak çıkış"
              : r.status === "stopped"
                ? "Rakip polis kontrolünde"
                : r.status === "paused"
                  ? "Rakip bekliyor"
                  : Math.abs(gap) < 20
                    ? "Baş başa"
                    : Math.round(Math.abs(gap)) +
                      " m " +
                      (gap > 0 ? "öndesin" : "geridesin"));
    return {
      vehicle: this.vehicle,
      url: location.origin + location.pathname + "#duello=" + this.code,
      host: this.host,
      round: this.round + 1,
      rematch:
        !this.online || !paired || !result
          ? "none"
          : this.asked
            ? "requested"
            : this.offered
              ? "offered"
              : "available",
      connected: this.online,
      paired,
      ready: this.ready,
      otherReady: paired && this.peerReady,
      started: this.started,
      count: this.locked
        ? Math.max(0, Math.ceil((this.startAt - now) / 1000))
        : 0,
      problem:
        this.issue ||
        (!this.online && idle > 10000
          ? "Oda bağlantısı kurulamadı."
          : !this.host && !paired && idle > 11000
            ? "Bu davetin sahibi çevrimiçi değil."
            : ""),
      label,
      clock: this.me ? this.me.elapsed + this.me.cost : 0,
      km: paired ? rivalKm : undefined,
      rival: r,
    };
  }
  close() {
    if (this.closed) return;
    if (this.peer) this.send({ type: "left", to: this.peer });
    this.closed = true;
    void this.transport?.removeAllChannels().catch(() => {});
  }
}
