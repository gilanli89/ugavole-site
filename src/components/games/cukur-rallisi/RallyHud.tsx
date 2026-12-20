import {
  Camera,
  Check,
  CircleGauge,
  Flag,
  MapPin,
  Shield,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import {
  difficulty,
  nextCheckpoint,
  RADAR_LIMIT,
  RADAR_WARNING_KM,
  stageIndex,
  stages,
  type GameState,
} from "./game";
import { totalScore } from "./replay";
import { vehicleById } from "./vehicles";
import RouteMap from "./RouteMap";

const route = ["Girne", "Boğaz", "Dağdan iniş", "Gönyeli", "Lefkoşa"];
const km = [0, 5, 13, 21, 30];

export default function RallyHud({
  state: s,
  cruise,
  onCruise,
  guest,
}: {
  state: GameState;
  cruise: boolean;
  onCruise: () => void;
  guest: boolean;
}) {
  const stage = stageIndex(s.distance),
    car = vehicleById(s.vehicle);
  const police = s.police === "warning" || s.police === "approach";
  const radarDistance = (s.plan.radars[s.radarsPassed] ?? 99) - s.distance;
  const radar = radarDistance >= 0 && radarDistance <= RADAR_WARNING_KM;
  const speeding = s.speed > RADAR_LIMIT;
  const checkpoint = (nextCheckpoint(s)?.at ?? 30) - s.distance;
  const standing = s.speed < 1 && !s.throttle && !s.brake;
  const hazard = s.objects.find((o) => o.type === "wrongway" && !o.done);
  const message =
    s.messageTime > 0 &&
    !s.message.startsWith("Sabit radar") &&
    !s.message.startsWith("Karşıdaki araç") &&
    !s.message.startsWith("TERS YÖN");
  const health = Math.ceil(s.health);
  const level = difficulty(s.distance, car.id);
  const braking = (s.speed * s.speed) / 60000;
  return (
    <>
      <div className="hud-score">
        <div>
          <strong>{totalScore(s).toLocaleString("tr-TR")}</strong>
          <span>PUAN</span>
        </div>
        <label data-critical={health < car.durability * 0.32}>
          <Shield size={15} />
          <progress
            value={s.health}
            max={car.durability}
            aria-label="Araç sağlamlığı"
          />
          <b>{health}</b>
        </label>
      </div>
      <div className="journey" aria-label="Lefkoşa yolculuğu">
        <div className="location">
          <MapPin size={15} />
          <b>{stages[stage]}</b>
          {guest && <small>Misafir turu</small>}
          <span>{s.distance.toFixed(1).replace(".", ",")} / 30 km</span>
          <Flag size={14} />
        </div>
        <div className="route-line">
          <i style={{ width: (100 * s.distance) / 30 + "%" }} />
          {route.map((name, i) => (
            <span
              key={name}
              data-passed={s.distance >= km[i]}
              style={{ left: (100 * km[i]) / 30 + "%" }}
              title={name}
            />
          ))}
        </div>
      </div>
      <RouteMap distance={s.distance} />
      <div className="alert-stack" role="status">
        {hazard ? (
          <div className="alert danger">
            <TriangleAlert />
            <span>
              TERS YÖN
              <small>{hazard.lane === 1 ? "Sol" : "Sağ"} şeridi boşalt</small>
            </span>
          </div>
        ) : police ? (
          <div className={"alert " + (s.police === "warning" ? "" : "danger")}>
            <ShieldCheck />
            <span>
              {s.police === "warning"
                ? "Selektör var, kontrol yakın"
                : "Polis kontrolü"}
              <small>
                {Math.max(0, Math.round(checkpoint * 1000))} m ·{" "}
                {checkpoint < braking + 0.145 && s.speed > 2
                  ? "Şimdi fren yap"
                  : "Bariyerde tam dur"}
              </small>
            </span>
          </div>
        ) : radar ? (
          <div className={"alert " + (speeding ? "danger" : "safe")}>
            <span className="speed-limit">60</span>
            <span>
              Sabit radar
              <small>
                {Math.max(0, Math.ceil(radarDistance * 1000))} m ·{" "}
                {speeding ? "60’a yavaşla" : "Hızın uygun"}
              </small>
            </span>
            <Camera size={20} />
          </div>
        ) : message && !standing ? (
          <div className="alert message">{s.message}</div>
        ) : s.lane === 0 ? (
          <div className={"alert " + (s.shoulderTime >= 5 ? "danger" : "")}>
            <TriangleAlert size={20} />
            <span>
              Emniyet şeridi
              <small>
                {s.shoulderTime >= 7
                  ? "Araç hasar alıyor"
                  : "Ana yola geri dön"}
              </small>
            </span>
          </div>
        ) : null}
      </div>
      {standing && !police && !radar && (
        <div className="gas-hint">
          <b className="keys">GAZ’a basılı tut</b>
          <b className="touch-hint">GAZ’a dokun</b>
          <span className="keys">↑ veya W ile hızlan · G ile sabit gaz</span>
          <span className="touch-hint">Şerit değiştirmek için yana kaydır</span>
        </div>
      )}
      {cruise && s.elapsed < 4 && !message && (
        <div className="touch-tutorial">
          Yana kaydır veya yolun sağına, soluna dokun
        </div>
      )}
      {s.combo >= 3 && (
        <div className="combo" data-pulse={s.comboPulse > 0}>
          <b>×{s.combo}</b> Temiz geçiş
        </div>
      )}
      <button
        type="button"
        aria-label={cruise ? "Sabit gazı kapat" : "Sabit gazı aç"}
        aria-pressed={cruise}
        aria-keyshortcuts="G"
        className="speed"
        disabled={s.brake}
        onClick={onCruise}
        data-brake={s.brake || (radar && speeding)}
      >
        <div className="dial">
          <svg viewBox="0 0 144 120" aria-hidden="true">
            <path
              d="M 18 107 A 64 64 0 1 1 126 107"
              pathLength="100"
              className="dial-track"
            />
            <path
              d="M 18 107 A 64 64 0 1 1 126 107"
              pathLength="100"
              strokeDasharray={(100 * s.speed) / level.maxSpeed + " 100"}
            />
            <path
              d="M 26 102 A 54 54 0 1 1 118 102"
              pathLength="100"
              strokeDasharray=".6 4.4"
              className="dial-ticks"
            />
          </svg>
          <div>
            <strong>{Math.ceil(s.speed)}</strong>
            <span>KM/SA</span>
          </div>
        </div>
        <span className="cruise">
          {cruise ? <Check size={15} /> : <CircleGauge size={15} />}{" "}
          {s.brake ? "Fren" : "Sabit gaz"}
          <kbd>G</kbd>
        </span>
      </button>
      <div
        className="drive-effects"
        style={{ opacity: Math.min(0.9, s.hit) }}
      />
      {s.radarFlash > 0 && (
        <div className="flash" style={{ opacity: s.radarFlash * 1.68 }} />
      )}
    </>
  );
}
