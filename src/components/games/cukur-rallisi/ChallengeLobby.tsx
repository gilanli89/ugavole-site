import { useEffect, useRef } from "react";
import { Flag, X, Timer } from "lucide-react";
import type { Challenge } from "./challenge";
import { formatTime } from "./game";
import { vehicleById } from "./vehicles";
import AssistButtons, { type Assist } from "./AssistButtons";
import css from "./duel.module.css";

export default function ChallengeLobby({
  target,
  accept,
  canStart,
  close,
  options,
  onToggle,
}: {
  target: Challenge | false;
  accept: () => void;
  canStart: boolean;
  close: () => void;
  options: { belt: boolean; limiter: boolean };
  onToggle: (a: Assist) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={css.lobby}
      onClose={close}
      aria-labelledby="challenge-title"
    >
      <header>
        <span>
          <Flag size={17} /> MEYDAN OKUMA
        </span>
        <button aria-label="Kapat" onClick={close}>
          <X size={19} />
        </button>
      </header>
      {target ? (
        <>
          <h2 id="challenge-title">Bu süreyi geçebilir misin?</h2>
          <div className={css.target}>
            <Timer size={24} />
            <b>{formatTime(target.time)}</b>
            <span>
              {target.stops ? target.stops + " durdurma" : "Temiz tur"}
            </span>
          </div>
          <p>
            Girne’den Lefkoşa’ya aynı parkurda{" "}
            <strong>{vehicleById(target.vehicle).name}</strong> ile yarış. Mavi
            araç arkadaşının kaydedilmiş sürüşü. İçinden geçebilirsin.
          </p>
          <AssistButtons {...options} onToggle={onToggle} />
          <button
            className="start-button"
            type="button"
            disabled={!canStart}
            onClick={accept}
          >
            KABUL ET VE YARIŞ
          </button>
          <small>
            Önce durdurulmadan bitiren, sonra en hızlı olan kazanır. Gaz
            otomatik açılır. Bu özel tur garajını ve sıralamanı etkilemez.
          </small>
        </>
      ) : (
        <>
          <h2 id="challenge-title">Tur bulunamadı</h2>
          <p>
            Bağlantı eksik veya eski bir sürümden. Arkadaşından yeni bir
            bağlantı isteyebilir ya da kendin bir tur atabilirsin.
          </p>
          <button className="start-button" onClick={close}>
            GARAJA DÖN
          </button>
        </>
      )}
    </dialog>
  );
}
