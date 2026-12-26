import {
  Siren,
  Wallet,
  Check,
  CircleGauge,
  Flag,
  MapPin,
  Shield,
  Timer,
  TriangleAlert,
} from "lucide-react";
import {
  difficulty,
  clockSeconds,
  formatTime,
  limitAt,
  nextZone,
  stageIndex,
  stages,
  type GameState,
} from "./game";
import { playScore } from "./replay";
import { formatFine } from "./traffic-fines";
import { vehicleById } from "./vehicles";
import AssistButtons, { type Assist } from "./AssistButtons";
import css from "./instruments.module.css";
import RouteMap from "./RouteMap";

const route = ["Girne", "Boğaz", "Dağdan iniş", "Gönyeli", "Lefkoşa"];
const km = [0, 5, 13, 21, 30];

export default function RallyHud({
  state: s,
  cruise,
  onCruise,
  modeLabel,
  onToggle,
  duel,
}: {
  state: GameState;
  cruise: boolean;
  onCruise: () => void;
  modeLabel?: string;
  onToggle: (a: Assist) => void;
  duel?: { clock: number; km?: number; label: string };
}) {
  const stage = stageIndex(s.distance),
    car = vehicleById(s.vehicle);
  const police = s.police === "approach";
  const limit = limitAt(s.distance),
    next = nextZone(s.distance);
  const zone = next && next[0] - s.distance < 0.92 && next[1] < limit;
  const speeding = Math.ceil(s.speed) > limit;
  const standing = s.speed < 1 && !s.throttle && !s.brake;
  const hazard = s.objects.find((o) => o.type === "wrongway" && !o.done);
  const message = s.messageTime > 0 && !s.message.startsWith("TERS YÖN");
  const health = Math.ceil(s.health);
  const level = difficulty(s.distance, car.id);

  return (
    <>
      <div className="hud-score">
        <div className={css.clock}>
          <Timer size={19} />
          <strong>{formatTime(duel?.clock ?? clockSeconds(s))}</strong>
        </div>
        <div className={css.tally}>
          <b>{playScore(s).toLocaleString("tr-TR")} P</b>
          {s.penalty > 0 ? <em>+{s.penalty} sn</em> : <i>Temiz tur</i>}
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
        <span className={css.money} aria-label="Tur cüzdanı">
          <Wallet size={13} /> {formatFine(s.cashKurus)}
        </span>
      </div>
      <div className="journey" aria-label="Lefkoşa yolculuğu">
        <div className="location">
          <MapPin size={15} />
          <b>{stages[stage]}</b>
          {!duel && modeLabel && <small>{modeLabel}</small>}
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
      <RouteMap state={s} rival={duel?.km} />
      <AssistButtons
        belt={s.belt}
        limiter={s.limiter}
        onToggle={onToggle}
        limit={limit}
        over={speeding}
        locked={police}
      />
      {duel && <div className={css.gap}>{duel.label}</div>}
      <div className="alert-stack" role="status">
        {police ? (
          <div className={css.stop} data-braked={s.incident?.braked}>
            <Siren size={27} />
            <span>
              POLİS · SOLA ÇEK
              <small>
                {s.incident?.braked
                  ? "Fren tamam, araç duruyor"
                  : "FRENE BAS · Geç fren +3 sn"}
              </small>
            </span>
          </div>
        ) : hazard ? (
          <div className="alert danger">
            <TriangleAlert />
            <span>
              TERS YÖN
              <small>{hazard.lane === 1 ? "Sol" : "Sağ"} şeridi boşalt</small>
            </span>
          </div>
        ) : zone ? (
          <div className="alert">
            <span className="speed-limit">{next[1]}</span>
            <span>
              Sınır değişiyor
              <small>
                {Math.ceil((next[0] - s.distance) * 1000)} m sonra ·{" "}
                {s.limiter ? "Otomatik fren" : "Yavaşla"}
              </small>
            </span>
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
      {standing && !police && !zone && (
        <div className="gas-hint">
          <b className="keys">GAZ’a basılı tut</b>
          <b className="touch-hint">GAZ’a dokun</b>
          <span className="keys">↑ veya W ile hızlan · G ile sabit gaz</span>
          <span className="touch-hint">Şerit değiştirmek için yana kaydır</span>
        </div>
      )}
      {cruise && s.elapsed < 4 && !message && !police && (
        <div className="touch-tutorial">
          Yana kaydır veya yolun sağına, soluna dokun
        </div>
      )}
      {s.combo >= 3 && !police && !duel && (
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
        disabled={s.brake || police}
        onClick={onCruise}
        data-brake={s.brake || speeding}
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
      {police && <div className={css.pursuit} />}
      {s.radarFlash > 0 && (
        <div className="flash" style={{ opacity: s.radarFlash * 1.68 }} />
      )}
    </>
  );
}
