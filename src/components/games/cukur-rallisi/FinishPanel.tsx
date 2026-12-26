import { useEffect, useRef } from "react";
import { ArrowRight, Flag, RotateCcw, Trophy, Wrench } from "lucide-react";
import type { DuelView } from "./duel";
import { clockSeconds, formatTime, type GameState } from "./game";
import { challengeResult, type Challenge } from "./challenge";
import { formatFine } from "./traffic-fines";
import { playScore, totalScore } from "./replay";
import { vehicleById } from "./vehicles";
import ShareRun from "./ShareRun";
import css from "./finish.module.css";

export type SaveStatus =
  | "guest"
  | "test"
  | "free"
  | "idle"
  | "offline"
  | "saving"
  | "saved"
  | "error";
export default function FinishPanel({
  state: s,
  duel,
  challenge,
  code,
  record,
  nickname,
  status,
  garage,
  save,
  again,
  scores,
  leave,
}: {
  state: GameState;
  duel: DuelView | null;
  challenge: Challenge | null;
  code: string;
  record: number;
  nickname: string;
  status: SaveStatus;
  garage: number;
  save: () => void;
  again: () => void;
  scores: () => void;
  leave: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const won = s.status === "won",
    clean = won && s.stops === 0;
  const time = duel?.clock ?? clockSeconds(s);
  const title = duel
    ? duel.rival &&
      ["running", "paused", "stopped"].includes(duel.rival.status) &&
      duel.label !== "Rakip ayrıldı"
      ? won
        ? "Lefkoşa’ya vardın."
        : "Yolda kaldın."
      : duel.label
    : challenge
      ? challengeResult(challenge, s)
      : won
        ? clean
          ? "Tertemiz tur!"
          : "Lefkoşa’ya vardın."
        : "Yol 1, amortisör 0.";
  const desc = duel
    ? duel.rival?.status === "won"
      ? "Rakibin süresi " + formatTime(duel.rival.elapsed + duel.rival.cost)
      : duel.rival?.status === "over"
        ? "Rakip bitiremedi"
        : duel.km != null
          ? "Rakip " + duel.km.toFixed(1).replace(".", ",") + " km’de"
          : "Canlı düello"
    : challenge
      ? "Hedef " +
        formatTime(challenge.time) +
        (challenge.stops
          ? " · " + challenge.stops + " durdurma"
          : " · Temiz tur")
      : clean && status === "free"
        ? "Serbest sürüşte hiç durdurulmadın."
        : clean
          ? "En iyi temiz turun " + formatTime(record || time)
          : won
            ? "Yolda " +
              formatTime(s.elapsed - s.waiting) +
              " · Ceza +" +
              s.penalty +
              " sn"
            : "Araba pes etti. Sen etme.";
  return (
    <dialog
      ref={dialog}
      className={css.sheet}
      aria-label="Tur sonucu"
      onCancel={(e) => e.preventDefault()}
      data-clean={clean}
      data-arrived={won}
    >
      <div className={css.main}>
        <div className={css.tag}>
          {won ? <Flag size={19} /> : <Wrench size={19} />}{" "}
          {duel
            ? "CANLI DÜELLO"
            : challenge
              ? "MEYDAN OKUMA"
              : won
                ? "LEFKOŞA  /  30 KM"
                : "SANAYİ MOLASI"}
        </div>
        <h2 aria-live="polite">{title}</h2>
        <strong className={css.time}>{formatTime(time)}</strong>
        <p>{desc}</p>
        <div className={css.numbers}>
          <span>
            <b>{s.distance.toFixed(1).replace(".", ",")}</b>km yol
          </span>
          <span>
            <b>{s.dodged}</b>engel aşıldı
          </span>
          <span>
            <b>{s.stops}</b>durdurma
          </span>
        </div>
        <div className={css.items}>
          <span>
            {vehicleById(s.vehicle).name}
            <b>{playScore(s).toLocaleString("tr-TR")} puan</b>
          </span>
          {s.bonusPoints > 0 && (
            <>
              <span>
                Reklam bonusu{" "}
                <b>+{s.bonusPoints.toLocaleString("tr-TR")} puan</b>
              </span>
              <span>
                Bonussuz skor{" "}
                <b>{totalScore(s).toLocaleString("tr-TR")} puan</b>
              </span>
            </>
          )}
          <span>
            Hız ihlali <b>{s.radarTickets}</b>
          </span>
          <span>
            Ceza süresi <b>+{s.penalty} sn</b>
          </span>
          <span>
            En iyi seri <b>{s.bestCombo}</b>
          </span>
          <span>
            Tur gideri <b>{s.spent ? "−" + s.spent : 0} puan</b>
          </span>
        </div>
        {s.fineKurus > 0 && (
          <div
            className={css.fineTotal}
            role="group"
            aria-label="Turun trafik cezaları"
          >
            <span>
              Toplam trafik cezası <b>{formatFine(s.fineKurus)}</b>
            </span>
            <span>
              Ceza puanı <b>{s.trafficPoints}</b>
            </span>
            <span>
              Ödenen <b>{formatFine(s.paidKurus)}</b>
            </span>
            <span>
              Kalan bakiye <b>{formatFine(s.cashKurus)}</b>
            </span>
            {s.detentions > 0 && (
              <>
                <span>
                  Nezarethane <b>{s.detentions} kez</b>
                </span>
                <span>
                  Ücretsiz tahliye <b>{s.served} kez</b>
                </span>
              </>
            )}
          </div>
        )}
      </div>
      <div className={css.footer}>
        {duel && duel.rematch !== "none" && (
          <button
            className={css.rematch}
            type="button"
            onClick={again}
            disabled={duel.rematch === "requested"}
          >
            <RotateCcw size={17} />
            {duel.rematch === "offered"
              ? "Rövanşı kabul et"
              : duel.rematch === "requested"
                ? "Rakip bekleniyor…"
                : "Rövanş iste"}
          </button>
        )}
        {code && (
          <ShareRun
            time={time}
            code={code}
            vehicle={s.vehicle}
            stops={s.stops}
          />
        )}
        <div role="status" className={css.note}>
          {duel && duel.rematch === "offered" ? (
            "Rakibin bir tur daha istiyor. Yeni parkur, aynı araçlar."
          ) : duel || challenge ? (
            "Bu yarış genel sıralamaya girmez."
          ) : status === "saving" ? (
            "Skorun kaydediliyor…"
          ) : status === "saved" ? (
            nickname +
            ", skorun kaydedildi. Garajında " +
            garage.toLocaleString("tr-TR") +
            " puan var."
          ) : status === "free" ? (
            "Serbest sürüş. Skor ve garaj puanı kaydedilmedi."
          ) : status === "test" ? (
            "Test sürüşü tamamlandı. Bu tur garaj puanı kazandırmaz."
          ) : status === "guest" ? (
            "Garajına puan eklemek için takma adınla oyna."
          ) : status === "offline" ? (
            "Çevrimdışı tur. Skor tablosuna eklenemedi."
          ) : status === "error" ? (
            <button type="button" onClick={save}>
              Skoru kaydetmeyi tekrar dene
            </button>
          ) : null}
        </div>
        <button type="button" className={css.garage} onClick={leave}>
          GARAJA DÖN <ArrowRight size={19} />
        </button>
        <div className={css.more}>
          {challenge && (
            <button type="button" onClick={again}>
              <RotateCcw size={16} /> Tekrar dene
            </button>
          )}
          <button type="button" onClick={scores}>
            <Trophy size={17} /> Skor tablosu
          </button>
        </div>
      </div>
    </dialog>
  );
}
