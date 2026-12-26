"use client";
import Image from "next/image";
import { preload } from "react-dom";
import { FIRST_MAPS } from "./world/images";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Sunset,
  Moon,
  Volume2,
  VolumeX,
  Trophy,
  CircleHelp,
  UserRound,
  UsersRound,
  ChevronsRight,
  Rotate3D,
  X,
  Video,
} from "lucide-react";
import styles from "./cukur-rallisi.module.css";
import { DrivingSound } from "./sound";
import DrivingControls, { type Pedal } from "./DrivingControls";
import Leaderboard from "./Leaderboard";
import Garage from "./Garage";
import LoadingScreen from "./LoadingScreen";
import { opening, type Preparation } from "./preparation";
import { garageAccess, isFreeDriveName } from "./garage-access";
import CheckpointPanel from "./CheckpointPanel";
import { atTicket, insufficientFunds } from "./wallet";
import { DuelRoom, roomCode, type DuelView } from "./duel";
import DuelLobby from "./DuelLobby";
import ChallengeLobby from "./ChallengeLobby";
import FinishPanel, { type SaveStatus } from "./FinishPanel";
import {
  decodeChallenge,
  encodeChallenge,
  followChallenge,
  type Challenge,
} from "./challenge";
import Guide from "./Guide";
import AssistButtons, { type Assist } from "./AssistButtons";
import RallyHud from "./RallyHud";
import { vehicleById, type VehicleId } from "./vehicles";
import {
  createDisplay,
  MotionFrames,
  type Graphics,
  type Preferences,
} from "./presentation";
import release from "../../../../public/oyunlar/cukur-rallisi/build.json";
import {
  GAME_VERSION,
  FIXED_STEP,
  MAX_FRAMES,
  MAX_INPUTS,
  seededRandom,
  parseNickname,
  totalScore,
  applyInput,
  type Action,
  type ReplayInput,
} from "./replay";
import {
  fresh,
  formatTime,
  clockSeconds,
  move,
  createRun,
  isStopped,
  step,
  type GameState,
} from "./game";

const nextCamera = {
  chase: "cockpit",
  cockpit: "bonnet",
  bonnet: "chase",
} as const;
const cameraLabels = { chase: "Takip", cockpit: "Sürücü", bonnet: "Kaput" };

export default function CukurRallisi() {
  preload(FIRST_MAPS, { as: "image", fetchPriority: "high" });
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<HTMLCanvasElement>(null);
  const view = useRef<Preferences>({
    night: false,
    dusk: true,
    camera: "chase",
    angle: 0,
  });
  const [graphics, setGraphics] = useState<Graphics>("loading");
  const [preparation, setPreparation] = useState<Preparation | null>(opening);
  useEffect(() => {
    if (graphics === "loading") return;
    // Controls are live immediately. Only keep the outgoing art for the fade.
    const remove = window.setTimeout(() => setPreparation(null), 190);
    return () => window.clearTimeout(remove);
  }, [graphics]);
  const [dusk, setDusk] = useState(true);
  const [night, setNight] = useState(false);
  const [camera, setCamera] = useState<Preferences["camera"]>("chase");
  const [guideOpen, setGuideOpen] = useState(false);
  const [preferences, setPreferences] = useState({
    belt: true,
    limiter: false,
  });
  const room = useRef<DuelRoom | null>(null);
  const raceChoices = useRef({ belt: true, limiter: false });
  const [duel, setDuel] = useState<DuelView | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null | false>(null);
  const [code, setCode] = useState("");
  const [targetHUD, setTargetHUD] = useState<{
    km: number;
    label: string;
  } | null>(null);
  const opponent = useRef<ReturnType<typeof followChallenge> | null>(null);
  const runSeed = useRef(0);
  const [recordTime, setRecordTime] = useState(0);
  const autoResume = useRef(false);
  const [cruise, setCruise] = useState(false);
  const game = useRef(fresh());
  const [ui, setUi] = useState<GameState>(fresh());
  const [muted, setMuted] = useState(false);
  const [best, setBest] = useState(0);
  const bestRef = useRef(0);
  const touch = useRef<{
    id: number;
    x: number;
    y: number;
    direction: number;
  } | null>(null);
  const touchLaunch = useRef(false);
  const audio = useRef<DrivingSound | null>(null);
  const mutedRef = useRef(false);
  const session = ui.status !== "ready";
  const [vehicle, setVehicle] = useState<VehicleId>("ada");
  const [garagePoints, setGaragePoints] = useState(0);
  const [garageNotice, setGarageNotice] = useState("");
  const selectVehicle = (id: VehicleId) => {
    setNameError("");
    view.current.angle = 0;
    setVehicle(id);
    game.current = fresh(id);
    setUi({ ...game.current });
    // On a short phone the garage can scroll past the car. Bring the
    // selected body and the launch button back into view together.
    const box = canvas.current?.getBoundingClientRect();
    if (box && box.top + box.height * 0.25 < 69 && innerHeight < 790) {
      window.scrollBy({
        top: box.top + box.height * 0.25 - 77,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  };
  const [nickname, setNickname] = useState("");
  const access = garageAccess(garagePoints, nickname);
  const locked = access.isLocked(vehicleById(vehicle));
  const freeDriveRun = useRef(false);
  const [nameError, setNameError] = useState("");
  const [starting, setStarting] = useState(false);
  const [scoresOpen, setScoresOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const runId = useRef<string | null>(null);
  const inputs = useRef<ReplayInput[]>([]);
  const frameCount = useRef(0);
  const random = useRef(seededRandom(1));
  const replayOverflow = useRef(false);
  const record = useCallback((action: Action) => {
    if (game.current.status !== "playing") return;
    if (inputs.current.length < MAX_INPUTS)
      inputs.current.push([frameCount.current, action]);
    else replayOverflow.current = true;
  }, []);
  const submitScore = useCallback(async () => {
    const id = runId.current;
    if (!id || freeDriveRun.current) return;
    if (replayOverflow.current) {
      setSaveStatus("offline");
      return;
    }
    setSaveStatus("saving");
    try {
      const r = await fetch("/api/oyunlar/cukur-rallisi/finish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          runId: id,
          frames: frameCount.current,
          inputs: inputs.current,
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!r.ok) throw new Error("save_failed");
      const result = await r.json();
      if (runId.current === id) setSaveStatus("saved");
      if (Number.isFinite(result.points))
        setGaragePoints((previous) => Math.max(previous, result.points));
    } catch {
      if (runId.current === id) setSaveStatus("error");
    }
  }, []);
  const heldPedals = useRef({
    brake: new Set<string>(),
    throttle: new Set<string>(),
  });
  const [audioState, setAudioState] = useState("ready");
  const [audioLevel, setAudioLevel] = useState(0);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const snapshot = useCallback(() => {
    setUi({ ...game.current, objects: [...game.current.objects] });
    if (opponent.current) setTargetHUD(opponent.current.read());
  }, []);
  const unlockSound = useCallback(() => {
    if (mutedRef.current) return;
    try {
      if (!audio.current) audio.current = new DrivingSound();
      audio.current.setMuted(mutedRef.current);
      audio.current.resume();
    } catch {
      setMuted(true);
      mutedRef.current = true;
    }
  }, []);
  const toggleSound = useCallback(() => {
    const mute = !mutedRef.current;
    mutedRef.current = mute;
    setMuted(mute);
    if (!mute) {
      unlockSound();
      audio.current?.effect("start");
    } else audio.current?.setMuted(true);
    setAudioState(mute ? "muted" : audio.current?.status().state || "ready");
  }, [unlockSound]);
  const toggleCamera = useCallback(() => {
    view.current.camera = nextCamera[view.current.camera];
    setCamera(view.current.camera);
  }, []);
  const toggleNight = () => {
    view.current.night = dusk;
    view.current.dusk = !night && !dusk;
    setDusk(view.current.dusk);
    setNight(view.current.night);
  };
  const releaseControls = useCallback(() => {
    if (game.current.brake) record("brake-off");
    if (game.current.throttle) record("gas-off");
    setCruise(false);
    heldPedals.current.brake.clear();
    heldPedals.current.throttle.clear();
    game.current.brake = false;
    game.current.throttle = false;
    touch.current = null;
  }, [record]);
  const changeAssist = useCallback(
    (action: Assist) => {
      const s = game.current;
      if (s.status === "ready") {
        setPreferences((p) => ({ ...p, [action]: !p[action] }));
        return;
      }
      if (
        s.status !== "playing" ||
        (s.police !== "none" && !(atTicket(s) && action === "belt"))
      )
        return;
      record(action);
      applyInput(s, action);
      snapshot();
    },
    [record, snapshot],
  );
  const enterRoom = useCallback((invite?: string, model?: VehicleId) => {
    if (game.current.status !== "ready" || room.current) return;
    const m = new DuelRoom(invite, model);
    room.current = m;
    setDuel(m.view(performance.now()));
    void m.connect();
  }, []);
  const exitRoom = useCallback(() => {
    room.current?.close();
    room.current = null;
    setDuel(null);
    if (game.current.status === "ready" && game.current.vehicle !== vehicle) {
      game.current = fresh(vehicle);
      snapshot();
    }
    view.current.rival = undefined;
    if (roomCode(location.hash))
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
  }, [vehicle, snapshot]);
  const exitChallenge = () => {
    setChallenge(null);
    setTargetHUD(null);
    opponent.current = null;
    view.current.rival = undefined;
    if (location.hash.startsWith("#meydan="))
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
  };
  useEffect(() => {
    const readInvite = () => {
      if (game.current.status !== "ready" || room.current) return;
      const invite = roomCode(location.hash);
      if (invite) {
        setChallenge(null);
        enterRoom(invite);
      } else if (location.hash.startsWith("#meydan=")) {
        setChallenge(
          decodeChallenge(location.hash.slice("#meydan=".length)) || false,
        );
      } else setChallenge(null);
    };
    const request = requestAnimationFrame(readInvite);
    window.addEventListener("hashchange", readInvite);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("hashchange", readInvite);
      room.current?.close();
      room.current = null;
    };
  }, [enterRoom]);
  const readyToRace = () => {
    raceChoices.current = { ...preferences };
    unlockSound();
    room.current?.setReady();
  };
  const startRace = useCallback(
    (m: DuelRoom) => {
      runId.current = null;
      freeDriveRun.current = false;
      setCode("");
      releaseControls();
      setSaveStatus("idle");
      inputs.current = [];
      frameCount.current = 0;
      replayOverflow.current = false;
      random.current = seededRandom(m.seed);
      const car = createRun(m.vehicle, random.current);
      car.lane = car.visualLane = m.host ? 1 : 2;
      car.belt = raceChoices.current.belt;
      car.limiter = raceChoices.current.limiter;
      game.current = car;
      autoResume.current = false;
      if (document.hidden) car.status = "paused";
      else {
        heldPedals.current.throttle.add("cruise");
        car.throttle = true;
        setCruise(true);
        audio.current?.effect("start");
      }
      snapshot();
    },
    [releaseControls, snapshot],
  );
  const start = async (target?: Challenge) => {
    if (starting || room.current || graphics === "loading") return;
    // A free drive can remember the nickname, but gets no ranked run ID.
    const takesNickname = !target && !locked;
    const freeDrive = takesNickname && access.freeDrive;
    const name = takesNickname ? parseNickname(nickname) : null;
    if (takesNickname && nickname.trim() && !name) {
      setNameError("2–20 karakterlik bir takma ad yaz.");
      return;
    }
    setNameError("");
    setStarting(true);
    if (document.activeElement instanceof HTMLInputElement)
      document.activeElement.blur();
    unlockSound();
    audio.current?.effect("start");
    releaseControls();
    const automatic =
      !!target ||
      touchLaunch.current ||
      window.matchMedia("(pointer: coarse)").matches;
    touchLaunch.current = false;
    let offline = false;
    let seed = target?.seed ?? crypto.getRandomValues(new Uint32Array(1))[0];
    let nextId: string | null = null;
    if (name && !freeDrive)
      try {
        const r = await fetch("/api/oyunlar/cukur-rallisi/start", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nickname: name,
            vehicle,
            version: GAME_VERSION,
          }),
          signal: AbortSignal.timeout(6000),
        });
        const data = await r.json();
        if (!r.ok) {
          if (r.status === 403 || r.status === 429 || r.status === 400) {
            setNameError(data.error || "Tur başlatılamadı.");
            setStarting(false);
            return;
          }
          throw new Error("start_failed");
        }
        if (!data.id || !Number.isInteger(data.seed))
          throw new Error("start_failed");
        nextId = data.id;
        seed = data.seed;
      } catch {
        offline = true;
      }
    // If the start request is rejected, keep the previous, paused replay
    // intact. Only swap the run ID when we have a new playable session.
    runId.current = nextId;
    freeDriveRun.current = freeDrive;
    runSeed.current = seed;
    setCode("");
    opponent.current = target ? followChallenge(target) : null;
    view.current.rival = opponent.current?.ghost();
    setSaveStatus(
      target
        ? "idle"
        : freeDrive
          ? "free"
          : locked
            ? "test"
            : offline
              ? "offline"
              : name
                ? "idle"
                : "guest",
    );
    inputs.current = [];
    frameCount.current = 0;
    replayOverflow.current = false;
    random.current = seededRandom(seed);
    game.current = {
      ...createRun(target?.vehicle ?? vehicle, random.current),
      message: offline ? "Çevrimdışı tur • Skorun kaydedilmeyecek." : "",
      messageTime: offline ? 5 : 0,
    };
    autoResume.current = false;
    if (!preferences.belt) {
      record("belt");
      applyInput(game.current, "belt");
    }
    if (preferences.limiter) {
      record("limiter");
      applyInput(game.current, "limiter");
    }
    if (document.hidden) {
      game.current.status = "paused";
      audio.current?.quiet();
    } else if (automatic) {
      heldPedals.current.throttle.add("cruise");
      game.current.throttle = true;
      record("gas-on");
      setCruise(true);
    }
    if (takesNickname) setNickname(name || "");
    setStarting(false);
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    try {
      if (takesNickname) localStorage.setItem("cukur-nickname", name || "");
    } catch {}
    snapshot();
  };
  const checkpointAction = (action: Action) => {
    releaseControls();
    record(action);
    applyInput(game.current, action);
    if (action === "accept-ticket") {
      if (game.current.police === "leaving") audio.current?.patrol("kase");
    } else if (action === "documents" && insufficientFunds(game.current)) {
      audio.current?.patrol("kase");
    } else if (action !== "watch-video") {
      audio.current?.effect(
        action.startsWith("renew-") || action === "claim-video"
          ? "purchase"
          : "paper",
      );
    }
    snapshot();
  };
  const leave = () => {
    exitRoom();
    exitChallenge();
    setCode("");
    releaseControls();
    game.current = fresh(vehicle);
    runId.current = null;
    audio.current?.quiet();
    setNameError("");
    snapshot();
  };
  const pause = useCallback(() => {
    const s = game.current;
    if (s.status === "playing" || s.status === "paused") {
      releaseControls();
      s.status = s.status === "playing" ? "paused" : "playing";
      if (s.status === "playing") unlockSound();
      else audio.current?.quiet();
      snapshot();
    }
  }, [snapshot, unlockSound, releaseControls]);
  const steer = useCallback(
    (d: number) => {
      if (game.current.status !== "playing" || game.current.police !== "none")
        return;
      if (
        (game.current.lane === 0 && d < 0) ||
        (game.current.lane === 2 && d > 0)
      )
        return;
      record(d < 0 ? "left" : "right");
      move(game.current, d);
      snapshot();
    },
    [snapshot, record],
  );
  const pedal = useCallback(
    (name: Pedal, pressed: boolean, source: string) => {
      const held = heldPedals.current[name];
      if (!pressed && !held.has(source)) return;
      if (
        pressed &&
        name === "brake" &&
        heldPedals.current.throttle.delete("cruise")
      ) {
        setCruise(false);
        if (!heldPedals.current.throttle.size && game.current.throttle) {
          record("gas-off");
          game.current.throttle = false;
        }
      }
      if (
        pressed &&
        game.current.status === "playing" &&
        !isStopped(game.current)
      )
        held.add(source);
      else held.delete(source);
      const next =
        game.current.status === "playing" &&
        !isStopped(game.current) &&
        held.size > 0;
      if (next === game.current[name]) return;
      const action =
        name === "brake"
          ? next
            ? "brake-on"
            : "brake-off"
          : next
            ? "gas-on"
            : "gas-off";
      record(action);
      applyInput(game.current, action);
      snapshot();
    },
    [snapshot, record],
  );
  const toggleCruise = useCallback(() => {
    if (
      game.current.status !== "playing" ||
      isStopped(game.current) ||
      game.current.brake
    )
      return;
    const next = !heldPedals.current.throttle.has("cruise");
    pedal("throttle", next, "cruise");
    setCruise(next);
  }, [pedal]);
  useEffect(() => {
    void fetch("/api/oyunlar/cukur-rallisi/garage", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Number.isFinite(data.points)) setGaragePoints(data.points);
        else
          setGarageNotice(
            "Garaja bağlanılamadı. İlk iki araçla oynayabilirsin.",
          );
      })
      .catch(() =>
        setGarageNotice("Garaja bağlanılamadı. İlk iki araçla oynayabilirsin."),
      );
  }, []);
  useEffect(() => {
    const adjustForKeyboard = () => {
      const active = document.activeElement;
      if (
        !(active instanceof HTMLInputElement) ||
        active.id !== "driver-nickname"
      )
        return;
      const viewport = window.visualViewport;
      const form = active.form;
      if (!form) return;
      const bounds = form.getBoundingClientRect();
      const top = viewport?.offsetTop || 0;
      if (
        bounds.top < top + 10 ||
        bounds.bottom > top + (viewport?.height || innerHeight) - 12
      ) {
        form.scrollIntoView({ block: "center", behavior: "instant" });
      }
    };
    window.visualViewport?.addEventListener("resize", adjustForKeyboard);
    window.addEventListener("resize", adjustForKeyboard);
    return () => {
      window.visualViewport?.removeEventListener("resize", adjustForKeyboard);
      window.removeEventListener("resize", adjustForKeyboard);
    };
  }, []);
  useEffect(() => {
    if (!session) return;
    const html = document.documentElement;
    const old = html.style.overflow;
    html.style.overflow = "hidden";
    const shell = canvas.current?.closest<HTMLElement>(".game-shell");
    const keepFocus = (event: KeyboardEvent) => {
      if (
        event.key !== "Tab" ||
        !shell ||
        document.querySelector("#cukur-rallisi dialog[open]")
      )
        return;
      const options =
        shell.querySelectorAll<HTMLButtonElement>("button:enabled");
      if (!options.length) {
        event.preventDefault();
        return;
      }
      const out =
        !shell.contains(document.activeElement) ||
        document.activeElement === shell;
      const first = options[0],
        last = options[options.length - 1];
      if (out || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    shell?.focus({ preventScroll: true });
    window.addEventListener("keydown", keepFocus);
    return () => {
      html.style.overflow = old;
      window.removeEventListener("keydown", keepFocus);
    };
  }, [session]);
  useEffect(() => {
    const check = () => {
      void fetch("/oyunlar/cukur-rallisi/build.json", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((v) => {
          if (
            v &&
            typeof v === "object" &&
            "release" in v &&
            typeof v.release === "string" &&
            v.release !== release.release
          )
            setUpdateAvailable(true);
        })
        .catch(() => {});
    };
    const timer = setInterval(check, 45000);
    window.addEventListener("focus", check);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", check);
    };
  }, []);
  useEffect(() => {
    const restoreName = requestAnimationFrame(() => {
      try {
        setBest(bestRef.current);
        const prior = Number(localStorage.getItem("cukur-clean-time"));
        if (Number.isFinite(prior) && prior > 0) setRecordTime(prior);
        setNickname(
          parseNickname(localStorage.getItem("cukur-nickname")) || "",
        );
      } catch {}
    });
    try {
      const saved = Number(localStorage.getItem("cukur-best") || 0);
      if (Number.isFinite(saved)) {
        bestRef.current = saved;
      }
    } catch {}
    const c = canvas.current,
      classic = fallback.current;
    if (!c || !classic) return;
    const hide = () => {
      releaseControls();
      audio.current?.quiet();
      if (game.current.status === "playing") {
        game.current.status = "paused";
        snapshot();
      }
    };
    const display = createDisplay(
      c,
      classic,
      setGraphics,
      hide,
      setPreparation,
    );
    const motion = new MotionFrames();
    let last = 0,
      raf = 0,
      uiTime = 0,
      roomTime = 0,
      accumulator = 0;
    let previous: GameState | null = null;
    const frame = (t: number) => {
      const dt = last ? Math.min(0.125, Math.max(0, (t - last) / 1000)) : 0;
      last = t;
      const match = room.current;
      const rematch = match?.restart(t);
      if (rematch && match) {
        game.current = fresh(match.vehicle);
        setScoresOpen(false);
        setGuideOpen(false);
        snapshot();
      }
      const launch = match?.launch(t);
      if (launch && match) startRace(match);
      const s = game.current;
      if (s !== previous) {
        accumulator = 0;
        previous = s;
      }
      const hp = s.health,
        points = s.score,
        checks = s.checkpoints,
        stops = s.stops,
        dodges = s.overtakes,
        wrong = s.wrongways,
        tickets = s.radarTickets,
        stopped = isStopped(s),
        police = s.police;
      const old = s.status;
      if (s.status === "playing") {
        accumulator += launch ? 0 : dt;
        while (accumulator >= FIXED_STEP && s.status === "playing") {
          motion.capture(s);
          step(s, FIXED_STEP, random.current);
          if (opponent.current && s.distance > 0) opponent.current.step();
          frameCount.current++;
          accumulator -= FIXED_STEP;
          if (frameCount.current >= MAX_FRAMES && s.status === "playing") {
            s.status = "over";
            replayOverflow.current = true;
          }
        }
      } else accumulator = 0;
      if (s.stops > stops) {
        autoResume.current = heldPedals.current.throttle.has("cruise");
        audio.current?.patrol("ikaz");
        const photo = new window.Image();
        photo.src =
          "/oyunlar/cukur-rallisi/trafik-polisi" +
          (view.current.night ? "-gece" : "") +
          ".webp";
        if (insufficientFunds(s)) {
          const cell = new window.Image();
          cell.src = "/oyunlar/cukur-rallisi/nezarethane.webp";
        }
      }
      if (police !== "custody" && s.police === "custody")
        audio.current?.patrol("kilit");
      if (!stopped && isStopped(s)) releaseControls();
      if (s.checkpoints > checks && autoResume.current) {
        autoResume.current = false;
        pedal("throttle", true, "cruise");
        setCruise(true);
      }
      if (old === "playing") audio.current?.update(s);
      if (s.radarTickets > tickets) audio.current?.effect("radar");

      if (s.wrongways > wrong) audio.current?.effect("horn");
      if (s.overtakes > dodges) audio.current?.effect("whoosh");
      if (s.health < hp && hp - s.health > 1) audio.current?.effect("hit");
      else if (s.checkpoints > checks) audio.current?.effect("checkpoint");
      else if (s.health > hp || s.score - points === 75)
        audio.current?.effect("repair");
      if (old === "playing" && s.status === "won") audio.current?.effect("win");
      if (old === "playing" && s.status === "over")
        audio.current?.effect("lose");
      if (old === "playing" && (s.status === "over" || s.status === "won")) {
        if (runId.current) void submitScore();
        if (!match && s.status === "won" && !replayOverflow.current) {
          setCode(
            encodeChallenge(
              runSeed.current,
              s.vehicle,
              frameCount.current,
              inputs.current,
            ),
          );
        }
        if (
          !match &&
          !opponent.current &&
          !freeDriveRun.current &&
          s.status === "won" &&
          s.stops === 0
        ) {
          const clock = clockSeconds(s);
          setRecordTime((p) => (p > 0 ? Math.min(clock, p) : clock));
          try {
            const oldClock = Number(localStorage.getItem("cukur-clean-time"));
            if (!(oldClock > 0) || clock < oldClock)
              localStorage.setItem("cukur-clean-time", String(clock));
          } catch {}
        }
        const score = totalScore(s);
        if (runId.current && score > bestRef.current) {
          bestRef.current = score;
          setBest(score);
          try {
            localStorage.setItem("cukur-best", String(score));
          } catch {}
        }
      }
      if (match) {
        match.update(s, t);
        view.current.rival = match.ghost(t);
        if (
          rematch ||
          launch ||
          old !== s.status ||
          t - roomTime >
            (s.status === "won" || s.status === "over"
              ? 320
              : match.started
                ? 120
                : 160)
        ) {
          roomTime = t;
          setDuel(match.view(t));
        }
      } else if (opponent.current)
        view.current.rival = opponent.current.ghost();
      // The opaque jail scene covers the road. Leave the GPU free for video.
      if (s.police !== "custody")
        display.draw(
          motion.sample(s, accumulator / FIXED_STEP),
          view.current,
          t / 1000,
          dt,
        );
      if (
        old === "playing" &&
        (t - uiTime > 73 ||
          s.status !== old ||
          s.police !== police ||
          isStopped(s) !== stopped)
      ) {
        uiTime = t;
        const sound = audio.current?.status();
        setAudioState(sound?.state || "ready");
        setAudioLevel(sound?.level || 0);
        snapshot();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const keydown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.closest("dialog") ||
          target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      )
        return;
      if (game.current.status !== "playing" && game.current.status !== "paused")
        return;
      const key = e.key.toLowerCase();
      if (
        ![
          "arrowleft",
          "arrowright",
          "arrowup",
          "arrowdown",
          " ",
          "a",
          "d",
          "w",
          "s",
          "p",
          "g",
          "c",
          "m",
          "k",
          "l",
          "escape",
        ].includes(key)
      )
        return;
      if (target instanceof HTMLButtonElement && key === " ") return;
      e.preventDefault();
      if (["arrowup", "w"].includes(key))
        pedal("throttle", true, `key:${e.code}`);
      if (["arrowdown", " ", "s"].includes(key))
        pedal("brake", true, `key:${e.code}`);
      if (e.repeat) return;
      if (
        key === "c" &&
        game.current.status === "playing" &&
        c.parentElement?.dataset.graphics === "webgl"
      )
        toggleCamera();
      if (key === "m") toggleSound();
      if (key === "g") toggleCruise();
      if (key === "k") changeAssist("belt");
      if (key === "l") changeAssist("limiter");
      if (key === "arrowleft" || key === "a") steer(-1);
      if (key === "arrowright" || key === "d") steer(1);
      if (key === "p" || key === "escape") pause();
    };
    const keyup = (e: KeyboardEvent) => {
      pedal("brake", false, `key:${e.code}`);
      pedal("throttle", false, `key:${e.code}`);
    };
    const visibility = () => {
      if (document.hidden) hide();
    };
    window.addEventListener("keydown", keydown);
    window.addEventListener("keyup", keyup);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(restoreName);
      cancelAnimationFrame(raf);
      display.dispose();
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("keyup", keyup);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", visibility);
      audio.current?.close();
      audio.current = null;
    };
  }, [
    pause,
    steer,
    pedal,
    releaseControls,
    snapshot,
    submitScore,
    toggleCruise,
    toggleCamera,
    toggleSound,
    changeAssist,
    startRace,
  ]);
  const active = ui.status === "playing",
    ended = ui.status === "won" || ui.status === "over";
  const checking = isStopped(ui);
  const three = graphics === "webgl";
  const audioOn = !muted;
  const soundButton = (
    <button
      className="tool sound"
      type="button"
      data-audio-state={audioState}
      data-audio-level={audioLevel.toFixed(5)}
      aria-label={audioOn ? "Sesi kapat" : "Sesi aç"}
      aria-pressed={audioOn}
      title={audioOn ? "Sesi kapat (M)" : "Sesi aç (M)"}
      onClick={toggleSound}
    >
      {audioOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
  const scoresButton = (
    <button
      className="tool scores"
      type="button"
      disabled={starting}
      onClick={() => setScoresOpen(true)}
      aria-label="En iyi sürücüler"
    >
      <Trophy size={18} />
      <span>Skorlar</span>
    </button>
  );
  const releasePointer = (pointerId: number) => {
    if (touch.current?.id === pointerId) touch.current = null;
  };
  return (
    <div
      id="cukur-rallisi"
      className={styles.root}
      data-session={session}
      data-camera={three ? camera : "chase"}
      data-status={ui.status}
      data-vehicle={ui.vehicle}
      data-mode={graphics}
      data-duel={!!duel?.started || !!targetHUD}
      data-challenge={!!targetHUD}
      data-police={ui.police}
      data-belt={ui.belt}
      data-limiter={ui.limiter}
    >
      <section
        className="game-shell"
        tabIndex={session ? -1 : undefined}
        aria-label="Çukur Rallisi oyun alanı"
      >
        <div
          className="road-view"
          data-graphics={graphics}
          data-night={night && three}
          onPointerDown={(e) => {
            if (
              (session && (!active || checking)) ||
              (!session && !three) ||
              e.button !== 0 ||
              touch.current
            )
              return;
            touch.current = {
              id: e.pointerId,
              x: e.clientX,
              y: e.clientY,
              direction: 0,
            };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const p = touch.current;
            if (!p || p.id !== e.pointerId) return;
            const delta = e.clientX - p.x;
            if (!session) {
              view.current.angle += delta * 0.009;
              p.x = e.clientX;
            } else {
              const direction = Math.sign(delta);
              if (p.direction === direction) p.x = e.clientX;
              else if (
                Math.abs(delta) > Math.min(36, window.innerWidth * 0.065)
              ) {
                steer(direction);
                p.direction = direction;
                p.x = e.clientX;
              }
            }
          }}
          onPointerUp={(e) => {
            const p = touch.current;
            if (
              active &&
              e.pointerType === "touch" &&
              p &&
              p.id === e.pointerId &&
              !p.direction &&
              Math.hypot(e.clientX - p.x, e.clientY - p.y) < 14
            ) {
              steer(
                e.clientX < e.currentTarget.getBoundingClientRect().width * 0.5
                  ? -1
                  : 1,
              );
            }
            releasePointer(e.pointerId);
          }}
          onPointerCancel={(e) => releasePointer(e.pointerId)}
          onLostPointerCapture={(e) => releasePointer(e.pointerId)}
        >
          <canvas
            ref={canvas}
            aria-label="Girne’den Lefkoşa’ya iki şeritli yol, solda emniyet şeridi ve sağda karşı trafik"
          />
          <canvas
            ref={fallback}
            className="fallback"
            aria-label="Klasik yol görünümü"
          />
          {!session && graphics === "canvas" && (
            <Image
              width={480}
              height={240}
              loading="eager"
              unoptimized
              draggable={false}
              className="parked"
              alt=""
              src={"/oyunlar/cukur-rallisi/garaj-" + vehicle + ".webp"}
            />
          )}
          {!session && graphics === "canvas" && (
            <small className="classic-note">Klasik görünüm</small>
          )}
        </div>
        {preparation && !session && <LoadingScreen progress={preparation} />}
        {!session && (
          <div className="garage-ui" inert={graphics === "loading"}>
            <div className="tools">
              <button
                className="tool duel"
                type="button"
                aria-label="Arkadaşla yarış"
                disabled={starting || graphics === "loading"}
                onClick={() => enterRoom(undefined, vehicle)}
              >
                <UsersRound size={19} /> <span>Arkadaşla yarış</span>
                <b>1’e 1</b>
              </button>
              {scoresButton}
              <button
                className="tool help"
                type="button"
                disabled={starting}
                aria-label="Nasıl oynanır?"
                onClick={() => setGuideOpen(true)}
              >
                <CircleHelp size={19} />
                <span>Nasıl oynanır?</span>
              </button>
              {three && (
                <button
                  className="tool light"
                  type="button"
                  aria-label={
                    night
                      ? "Gündüz sürüşüne geç"
                      : dusk
                        ? "Gece sürüşüne geç"
                        : "Gün batımına geç"
                  }
                  title={
                    night
                      ? "Gündüz sürüşü"
                      : dusk
                        ? "Gece sürüşü"
                        : "Gün batımı"
                  }
                  onClick={toggleNight}
                >
                  {night ? (
                    <Sun size={21} />
                  ) : dusk ? (
                    <Moon size={20} />
                  ) : (
                    <Sunset size={21} />
                  )}
                </button>
              )}
              {soundButton}
            </div>
            <div className="intro">
              <div className="route-label">
                <span className="checks" aria-hidden="true" /> GİRNE{" "}
                <ArrowRight size={17} /> LEFKOŞA <i /> 30 KM
              </div>
              <h1>
                ÇUKUR <em>RALLİSİ</em>
              </h1>
              <p>Polise yakalanmadan Lefkoşa’ya en hızlı sen ulaş.</p>
            </div>
            {three && (
              <button
                type="button"
                className="spin"
                onClick={() => {
                  view.current.angle += Math.PI * 0.5;
                }}
                title="Aracı döndür"
              >
                <Rotate3D size={18} />
                <span>Aracı döndür</span>
              </button>
            )}
            <form
              className="launch"
              onSubmit={(e) => {
                e.preventDefault();
                void start();
              }}
              onPointerDown={(e) => {
                touchLaunch.current = e.pointerType === "touch";
              }}
            >
              <AssistButtons
                {...preferences}
                onToggle={changeAssist}
                locked={starting}
              />
              <label htmlFor="driver-nickname">
                <UserRound size={20} />
                <input
                  id="driver-nickname"
                  name="nickname"
                  value={nickname}
                  disabled={starting}
                  aria-label="Takma adın"
                  aria-describedby="nickname-note"
                  aria-invalid={!!nameError}
                  autoComplete="nickname"
                  placeholder="Takma adın"
                  maxLength={20}
                  enterKeyHint="go"
                  onChange={(e) => {
                    const next = e.target.value;
                    // Leaving free drive on a locked car may lead to a test
                    // drive, which deliberately does not persist nicknames.
                    if (access.freeDrive && !isFreeDriveName(next)) {
                      try {
                        if (
                          isFreeDriveName(
                            localStorage.getItem("cukur-nickname") || "",
                          )
                        )
                          localStorage.removeItem("cukur-nickname");
                      } catch {}
                    }
                    setNickname(next);
                    setNameError("");
                  }}
                />
              </label>
              <button
                type="submit"
                className={"start-button" + (locked ? " locked" : "")}
                disabled={starting || graphics === "loading"}
              >
                {graphics === "loading"
                  ? "YÜKLENİYOR…"
                  : starting
                    ? "HAZIRLANIYOR…"
                    : locked
                      ? "TEST SÜRÜŞÜ"
                      : "YOLA ÇIK"}
                <ChevronsRight size={locked ? 18 : 26} strokeWidth={3} />
              </button>
              <div id="nickname-note" aria-live="polite">
                {nameError ? (
                  <span className="name-error" role="alert">
                    {nameError}
                  </span>
                ) : access.freeDrive ? (
                  <span className="free-drive">
                    Serbest sürüş · Skor kaydedilmez.
                  </span>
                ) : locked ? (
                  "Puanlı tur için " +
                  vehicleById(vehicle).cost.toLocaleString("tr-TR") +
                  " garaj puanı gerekir."
                ) : (
                  garageNotice || (
                    <>
                      {nickname.trim()
                        ? "Takma adın sıralamada görünür."
                        : "Adsız turda puan kaydedilmez."}{" "}
                      <span className="touch-start">Gaz otomatik.</span>
                    </>
                  )
                )}
                {!access.freeDrive &&
                  (recordTime > 0 && !nameError && !locked ? (
                    <b>Temiz tur {formatTime(recordTime)}</b>
                  ) : (
                    best > 0 &&
                    !nameError &&
                    !locked && <b>Rekorun {best.toLocaleString("tr-TR")}</b>
                  ))}
              </div>
            </form>
            <Garage
              selected={vehicle}
              onSelect={selectVehicle}
              access={access}
              disabled={starting}
            />
          </div>
        )}
        {active && !checking && (
          <>
            <RallyHud
              state={ui}
              cruise={cruise}
              onCruise={toggleCruise}
              onToggle={changeAssist}
              modeLabel={
                saveStatus === "free"
                  ? "Serbest sürüş"
                  : saveStatus === "guest"
                    ? "Misafir turu"
                    : undefined
              }
              duel={
                duel?.started
                  ? duel
                  : targetHUD
                    ? { ...targetHUD, clock: clockSeconds(ui) }
                    : undefined
              }
            />
            <div className="tools">
              {three && (
                <button
                  className="tool cam"
                  aria-pressed={camera !== "chase"}
                  aria-label={
                    cameraLabels[nextCamera[camera]] + " kamerasına geç"
                  }
                  aria-keyshortcuts="C"
                  title={
                    cameraLabels[camera] +
                    " kamerası · " +
                    cameraLabels[nextCamera[camera]] +
                    " kamerasına geç (C)"
                  }
                  onClick={toggleCamera}
                >
                  <Video size={19} />
                  <span className="camera-index" aria-hidden="true">
                    {Object.keys(cameraLabels).map((id) => (
                      <i key={id} data-selected={id === camera} />
                    ))}
                  </span>
                </button>
              )}
              {soundButton}
              <button
                className="tool pause"
                aria-label="Duraklat"
                aria-keyshortcuts="P Escape"
                title="Duraklat (P)"
                onClick={pause}
              >
                <Pause size={20} fill="currentColor" />
              </button>
            </div>
            <DrivingControls
              state={ui}
              onSteer={steer}
              onPedal={pedal}
              onTouchGas={() => {
                if (!cruise) toggleCruise();
              }}
            />
          </>
        )}
        {active && checking && (
          <CheckpointPanel
            night={night && three}
            clock={duel?.clock}
            state={ui}
            onAction={checkpointAction}
          />
        )}
        {ui.status === "paused" && (
          <div
            className="shade"
            role="dialog"
            aria-label="Oyun duraklatıldı"
            aria-modal="true"
          >
            <div className="result-panel pause-panel">
              <span className="result-icon">
                <Pause />
              </span>
              <h2>Bir nefes al.</h2>
              <p>
                {duel
                  ? "Düello süresi devam ediyor. " + duel.label
                  : "Çukurlar bir yere gitmiyor. Kaldığın yerden devam edebilirsin."}
              </p>
              {nameError && (
                <p className="name-error" role="alert">
                  {nameError}
                </p>
              )}
              <button
                type="button"
                className="start-button"
                disabled={starting}
                onClick={pause}
              >
                DEVAM ET <Play size={20} />
              </button>
              <div className="pause-options">
                {!duel && (
                  <button
                    type="button"
                    className="text-button"
                    disabled={starting}
                    onClick={() => void start(challenge || undefined)}
                  >
                    <RotateCcw size={16} /> Baştan başla
                  </button>
                )}
                <button
                  type="button"
                  className="text-button"
                  disabled={starting}
                  onClick={leave}
                >
                  <X size={17} /> Garaja dön
                </button>
              </div>
              <button
                type="button"
                className="text-button"
                onClick={() => setGuideOpen(true)}
              >
                <CircleHelp size={16} /> Nasıl oynanır?
              </button>
            </div>
          </div>
        )}
        {ended && (
          <FinishPanel
            state={ui}
            duel={duel}
            challenge={challenge || null}
            code={code}
            record={recordTime}
            nickname={nickname}
            status={saveStatus}
            garage={garagePoints}
            leave={leave}
            scores={() => setScoresOpen(true)}
            save={() => void submitScore()}
            again={() =>
              duel
                ? room.current?.requestRematch()
                : void start(challenge || undefined)
            }
          />
        )}
      </section>
      {challenge !== null && !session && !duel && graphics !== "loading" && (
        <ChallengeLobby
          target={challenge}
          close={exitChallenge}
          accept={() => {
            if (challenge) void start(challenge);
          }}
          canStart={!starting}
          options={preferences}
          onToggle={changeAssist}
        />
      )}
      {duel && !duel.started && !session && graphics !== "loading" && (
        <DuelLobby
          info={duel}
          close={exitRoom}
          ready={readyToRace}
          canStart={!starting}
          options={preferences}
          onToggle={changeAssist}
        />
      )}
      {guideOpen && <Guide close={() => setGuideOpen(false)} />}
      {scoresOpen && (
        <Leaderboard onClose={() => setScoresOpen(false)} player={nickname} />
      )}
      {!session && updateAvailable && (
        <div className="update-notice" role="status">
          Oyunun yeni sürümü hazır.{" "}
          <button onClick={() => window.location.reload()}>Güncelle</button>
        </div>
      )}
      <footer data-release={release.release}>
        <span>
          Çukurları oyunda atlatıyoruz. Gerçekte çözülmesini istiyoruz.
        </span>
        <span>
          Gerçek yol fotoğrafları ve rotadan esinlenildi. Mesafe, denetimler,
          hız sınırları ve cezalar oyun için kurgulandı. Panolar marka
          görselleridir. Sponsorluk iddiası içermez.{" "}
          <a
            href="https://bub.gov.ct.tr/DA%C4%B0RE-VE-KURUMLAR/G%C4%B0RNE-L%C4%B0MAN-BA%C5%9EKANLI%C4%9EI/lefko%C5%9Fa-g%C4%B0rne-yolu-%C4%B0le-lefko%C5%9Fa-kuzey-199evre-yolunun-kes%C4%B0%C5%9Ft%C4%B0%C4%9F%C4%B0-noktada-%C4%B0n%C5%9Fa-ed%C4%B0lecek-olan-yonca-kav%C5%9Fa%C4%9Fin-yapim-199ali%C5%9Fmalari-ba%C5%9Fliyor"
            target="_blank"
            rel="noreferrer"
          >
            Güzergâh kaynağı ↗
          </a>
        </span>
      </footer>
    </div>
  );
}
