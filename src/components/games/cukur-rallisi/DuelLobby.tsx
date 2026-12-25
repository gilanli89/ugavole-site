import { useEffect, useRef, useState } from "react";
import { Check, Copy, QrCode, Share2, UsersRound, X } from "lucide-react";
import { vehicleById } from "./vehicles";
import type { DuelView } from "./duel";
import AssistButtons, { type Assist } from "./AssistButtons";
import css from "./duel.module.css";

export default function DuelLobby({
  info: d,
  canStart,
  ready,
  close,
  onToggle,
  options,
}: {
  info: DuelView;
  canStart: boolean;
  ready: () => void;
  close: () => void;
  options: { belt: boolean; limiter: boolean };
  onToggle: (a: Assist) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [copy, setCopy] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [codeFailed, setCodeFailed] = useState(false);
  const code = useRef<HTMLCanvasElement>(null);
  const inviting = d.host && !d.paired && !d.count && !d.problem;
  const hasCode = inviting && !codeFailed;
  useEffect(() => {
    const sheet = code.current;
    if (!hasCode || !sheet || !d.connected) return;
    let active = true;
    void import("./qr")
      .then(({ drawCode }) => {
        if (!active) return;
        const ctx = sheet.getContext("2d");
        if (!ctx) throw Error("missing_canvas");
        drawCode(ctx, d.url, 0, 0, sheet.width);
        sheet.dataset.painted = "true";
      })
      .catch(() => {
        if (active) setCodeFailed(true);
      });
    return () => {
      active = false;
    };
  }, [hasCode, d.connected, d.url]);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(d.url);
      setCopy("Kopyalandı");
    } catch {
      field.current?.focus();
      field.current?.select();
      setCopy("Bağlantıyı seçip kopyala");
    }
  }
  async function shareInvite() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Çukur Rallisi",
          text: "Lefkoşa’ya kim önce varacak? Ugavole’de canlı düelloya gel.",
          url: d.url,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
      }
    }
    await copyInvite();
  }
  return (
    <dialog
      ref={dialog}
      className={css.lobby}
      onClose={close}
      aria-labelledby="room-title"
      data-connected={d.connected}
      data-paired={d.paired}
      data-inviting={hasCode}
      data-scanning={hasCode && showCode}
    >
      <header>
        <span>
          <UsersRound size={17} /> 1’E 1 · CANLI
        </span>
        <button aria-label="Odadan çık" onClick={close}>
          <X size={19} />
        </button>
      </header>
      <h2 id="room-title">
        {d.round > 1 ? "Rövanş · " + d.round + ". tur" : "Lefkoşa düellosu"}
      </h2>
      {d.problem ? (
        <p role="alert">{d.problem}</p>
      ) : d.count ? (
        <div className={css.count} role="status">
          <b>{Math.min(3, d.count)}</b>Ortak çıkış
        </div>
      ) : (
        <>
          <p>
            İkiniz de <strong>{vehicleById(d.vehicle).name}</strong>{" "}
            kullanıyorsunuz. Önce temiz tur, sonra en iyi süre kazanır. Mavi
            rakiple çarpışmazsın.
          </p>
          {inviting && (
            <div className={css.invite}>
              <label htmlFor="invite-url">Bağlantıyı arkadaşına gönder.</label>
              <div>
                <input
                  id="invite-url"
                  aria-label="Yarış daveti"
                  ref={field}
                  readOnly
                  value={d.url}
                  onFocus={(e) => e.currentTarget.select()}
                />
                <button
                  disabled={!d.connected}
                  onClick={() => void copyInvite()}
                >
                  {copy === "Kopyalandı" ? (
                    <Check size={18} />
                  ) : (
                    <Copy size={17} />
                  )}{" "}
                  {copy === "Kopyalandı" ? copy : "Kopyala"}
                </button>
                {hasCode && (
                  <button
                    type="button"
                    className={css.codeButton}
                    disabled={!d.connected}
                    onClick={() => setShowCode((open) => !open)}
                    aria-expanded={showCode}
                    aria-controls="invite-qr"
                    aria-label="Davet QR kodu"
                  >
                    <QrCode size={20} />
                  </button>
                )}
                {typeof navigator.share === "function" && (
                  <button
                    disabled={!d.connected}
                    onClick={() => void shareInvite()}
                    aria-label="Yarış davetini paylaş"
                  >
                    <Share2 size={18} />
                  </button>
                )}
              </div>
              {copy && copy !== "Kopyalandı" && (
                <small role="status">{copy}</small>
              )}
            </div>
          )}
          {hasCode && (
            <figure id="invite-qr" className={css.scan} data-open={showCode}>
              <canvas
                width={368}
                height={368}
                ref={code}
                role="img"
                aria-label="Bu yarışın davet QR kodu"
              />
              <figcaption>
                {d.connected ? (
                  <>Arkadaşın kodu telefonuyla okutup yarışa katılabilir.</>
                ) : (
                  "Oda açılıyor…"
                )}
              </figcaption>
              <button
                type="button"
                className={css.dismiss}
                onClick={() => setShowCode(false)}
              >
                Davete dön
              </button>
            </figure>
          )}
          <div className={css.grid} role="status">
            <div>
              <i />
              Sen{" "}
              <b>
                {d.ready ? "Hazır" : d.connected ? "Bağlandı" : "Bağlanıyor…"}
              </b>
            </div>
            <div>
              <i />
              Rakip{" "}
              <b>
                {d.otherReady ? "Hazır" : d.paired ? "Bağlandı" : "Bekleniyor…"}
              </b>
            </div>
          </div>
          <AssistButtons {...options} onToggle={onToggle} locked={d.ready} />
        </>
      )}
      {d.problem ? (
        <button type="button" className="start-button" onClick={close}>
          GARAJA DÖN
        </button>
      ) : (
        !d.count && (
          <button
            className="start-button"
            type="button"
            disabled={!d.connected || !canStart || d.ready}
            onClick={ready}
          >
            {d.ready ? "RAKİP BEKLENİYOR…" : "HAZIRIM"}
          </button>
        )
      )}
      <small>
        İki kişi de hazır olduğunda gaz otomatik açılır. Düelloda mola süreyi
        durdurmaz. Bu yarış genel sıralamaya girmez.
      </small>
    </dialog>
  );
}
