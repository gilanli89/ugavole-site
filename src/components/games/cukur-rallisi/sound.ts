import type { GameState } from "./game";
import { vehicleById, type VehicleId } from "./vehicles";
import { ENGINE_VOICES, transmission } from "./engine-voices";

/** Audio is created only from a user's play / unmute gesture. */
export class DrivingSound {
  readonly context: AudioContext;
  private master: GainNode;
  private meter: AnalyserNode;
  private samples = new Float32Array(512);
  private engine: OscillatorNode[] = [];
  private engineGain: GainNode;
  private harmonicGains: GainNode[] = [];
  private engineFilter: BiquadFilterNode;
  private voice: VehicleId | null = null;
  private roadGain: GainNode;
  private brakeGain: GainNode;
  private clips: Partial<Record<"ikaz" | "kase" | "kilit", AudioBuffer>> = {};
  private cue?: AudioBufferSourceNode;
  private noise: AudioBuffer;
  private sources: AudioScheduledSourceNode[] = [];
  private muted = false;
  constructor() {
    const a = (this.context = new AudioContext());
    this.master = a.createGain();
    this.master.gain.value = 0.6;
    this.meter = a.createAnalyser();
    this.meter.fftSize = 512;
    this.master.connect(this.meter);
    this.meter.connect(a.destination);
    this.engineGain = a.createGain();
    this.engineGain.gain.value = 0;
    const filter = (this.engineFilter = a.createBiquadFilter());
    filter.type = "lowpass";
    filter.frequency.value = 420;
    this.engineGain.connect(filter);
    filter.connect(this.master);
    for (const harmonic of [1, 2, 3]) {
      const o = a.createOscillator();
      o.type = harmonic === 1 ? "triangle" : "sawtooth";
      o.frequency.value = 40 * harmonic;
      const g = a.createGain();
      g.gain.value = 0.24 / harmonic;
      o.connect(g);
      g.connect(this.engineGain);
      o.start();
      this.engine.push(o);
      this.harmonicGains.push(g);
      this.sources.push(o);
    }
    this.noise = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const data = this.noise.getChannelData(0);
    let brown = 0;
    for (let i = 0; i < data.length; i++) {
      brown = (brown + 0.025 * (Math.random() * 2 - 1)) / 1.025;
      data[i] = brown * 4;
    }
    const bed = (frequency: number) => {
      const src = a.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const f = a.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = frequency;
      f.Q.value = 0.6;
      const gain = a.createGain();
      gain.gain.value = 0;
      src.connect(f);
      f.connect(gain);
      gain.connect(this.master);
      src.start();
      this.sources.push(src);
      return gain;
    };
    this.roadGain = bed(600);
    this.brakeGain = bed(1900);
    for (const name of ["ikaz", "kase", "kilit"] as const) {
      void fetch("/oyunlar/cukur-rallisi/" + name + ".mp3")
        .then((response) => response.arrayBuffer())
        .then((bytes) => a.decodeAudioData(bytes))
        .then((buffer) => {
          this.clips[name] = buffer;
        })
        .catch(() => {}); // Audio must never block a run.
    }
  }
  patrol(name: "ikaz" | "kase" | "kilit") {
    const buffer = this.clips[name];
    if (!buffer || this.muted) return;
    this.cue?.stop();
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.connect(this.master);
    source.onended = () => source.disconnect();
    source.start();
    this.cue = source;
  }
  status() {
    this.meter.getFloatTimeDomainData(this.samples);
    let energy = 0;
    for (const sample of this.samples) energy += sample * sample;
    return {
      state: this.muted ? "muted" : this.context.state,
      level: Math.sqrt(energy / this.samples.length),
      voice: this.voice,
    };
  }
  resume() {
    void this.context.resume().catch(() => {});
  }
  setMuted(muted: boolean) {
    this.muted = muted;
    this.master.gain.setTargetAtTime(
      muted ? 0 : 0.6,
      this.context.currentTime,
      0.035,
    );
    if (!muted) this.resume();
  }
  quiet() {
    this.cue?.stop();
    this.cue = undefined;
    const t = this.context.currentTime;
    for (const gain of [this.engineGain, this.roadGain, this.brakeGain])
      gain.gain.setTargetAtTime(0, t, 0.025);
  }
  update(s: GameState) {
    if (s.status !== "playing") {
      this.quiet();
      return;
    }
    const t = this.context.currentTime;
    if (s.police === "custody") {
      for (const gain of [this.engineGain, this.roadGain, this.brakeGain])
        gain.gain.setTargetAtTime(0, t, 0.035);
      return;
    }
    const speed = s.speed / vehicleById(s.vehicle).speed;
    const voice = ENGINE_VOICES[s.vehicle];
    if (this.voice !== s.vehicle) {
      this.voice = s.vehicle;
      this.engine.forEach((osc, i) => {
        osc.type = voice.waves[i];
        this.harmonicGains[i].gain.setTargetAtTime(voice.gains[i], t, 0.04);
      });
    }
    const { gear, gearSpeed } = transmission(s.vehicle, s.speed);
    const rpm =
      voice.base + gearSpeed * voice.rev + gear * 3 + (s.throttle ? 12 : 0);
    this.engine.forEach((o, i) =>
      o.frequency.setTargetAtTime(rpm * voice.harmonics[i], t, 0.075),
    );
    this.engineFilter.frequency.setTargetAtTime(
      voice.filter * (0.65 + speed * 0.6 + (s.throttle ? 0.2 : 0)),
      t,
      0.08,
    );
    this.engineFilter.Q.setTargetAtTime(
      s.vehicle === "simsek" ? 0.8 : 0.45,
      t,
      0.12,
    );
    const pulse =
      Math.sin(s.elapsed * voice.pulse * Math.PI * 2) * voice.roughness;
    const shiftDip = gear > 0 && gearSpeed < 3 ? 0.74 : 1;
    this.engineGain.gain.setTargetAtTime(
      (voice.volume + speed * 0.25 + pulse) * shiftDip,
      t,
      0.04,
    );
    this.roadGain.gain.setTargetAtTime(
      speed * (s.visualLane < 0.45 ? 0.95 : 0.28),
      t,
      0.1,
    );
    this.brakeGain.gain.setTargetAtTime(
      s.brake && s.speed > 32 ? 0.18 : s.throttle ? speed * voice.turbo : 0,
      t,
      0.09,
    );
  }
  effect(
    kind:
      | "hit"
      | "repair"
      | "win"
      | "lose"
      | "start"
      | "checkpoint"
      | "flash"
      | "horn"
      | "paper"
      | "whoosh"
      | "purchase"
      | "radar",
  ) {
    if (this.muted) return;
    const a = this.context,
      t = a.currentTime;
    if (
      kind === "hit" ||
      kind === "whoosh" ||
      kind === "paper" ||
      kind === "radar"
    ) {
      const n = a.createBufferSource();
      n.buffer = this.noise;
      const g = a.createGain();
      g.gain.setValueAtTime(
        kind === "hit" ? 0.8 : kind === "paper" ? 0.17 : 0.35,
        t,
      );
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      n.connect(g);
      g.connect(this.master);
      n.start();
      n.stop(t + 0.31);
      n.onended = () => {
        n.disconnect();
        g.disconnect();
      };
    }
    const notes =
      kind === "purchase"
        ? [880, 1175]
        : kind === "radar"
          ? [1500, 740]
          : kind === "whoosh" || kind === "paper"
            ? []
            : kind === "horn"
              ? [330, 260, 330]
              : kind === "flash"
                ? [740, 740]
                : kind === "win"
                  ? [392, 494, 587, 784]
                  : kind === "repair"
                    ? [660, 880]
                    : kind === "checkpoint"
                      ? [440, 660]
                      : kind === "lose"
                        ? [220, 165, 110]
                        : kind === "hit"
                          ? [75, 42]
                          : [196, 294, 392];
    notes.forEach((f, i) => {
      const o = a.createOscillator(),
        g = a.createGain(),
        at = t + i * 0.11;
      o.type = kind === "hit" ? "triangle" : "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(kind === "hit" ? 0.4 : 0.14, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, at + 0.26);
      o.connect(g);
      g.connect(this.master);
      o.start(at);
      o.stop(at + 0.28);
      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };
    });
  }
  close() {
    this.quiet();
    for (const source of this.sources) {
      try {
        source.stop();
        source.disconnect();
      } catch {}
    }
    void this.context.close().catch(() => {});
  }
}
