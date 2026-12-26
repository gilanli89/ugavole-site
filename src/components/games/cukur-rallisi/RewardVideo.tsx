import { useEffect, useRef, useState } from "react";
import { CirclePlay, X, RotateCcw, BadgeCheck } from "lucide-react";
import { VIDEO } from "./wallet";
import { completedPlayback } from "./video-proof";
import css from "./reward.module.css";

export const rewardLabel =
  "+" +
  (VIDEO.kurus / 100).toLocaleString("tr-TR") +
  " TL · +" +
  VIDEO.points +
  " puan";

const spots = ["gancelli", "pirilli", "garavulli"];

export default function RewardVideo({
  stop,
  eligible,
  onDismiss,
  onComplete,
}: {
  stop: number;
  eligible: boolean;
  onDismiss: () => void;
  onComplete: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const started = useRef<number | null>(null);
  const settled = useRef(false);
  const [time, setTime] = useState(0);
  const [phase, setPhase] = useState<
    "loading" | "playing" | "paused" | "failed" | "complete"
  >("loading");

  useEffect(() => {
    const dialog = modal.current!;
    const player = video.current!;
    dialog.showModal();
    const cancelWhenHidden = () => {
      if (!document.hidden) return;
      player.pause();
    };
    document.addEventListener("visibilitychange", cancelWhenHidden);
    return () => {
      document.removeEventListener("visibilitychange", cancelWhenHidden);
      player.pause();
      dialog.close();
    };
  }, []);
  useEffect(() => {
    if (phase !== "complete" || !eligible || settled.current || document.hidden)
      return;
    settled.current = true;
    onComplete();
  }, [phase, eligible, onComplete]);

  const dismiss = () => {
    if (settled.current) return;
    settled.current = true;
    video.current?.pause();
    onDismiss();
  };
  const fail = () => {
    if (settled.current) return;
    video.current?.pause();
    setPhase("failed");
  };
  const play = () => {
    const player = video.current!;
    if (phase === "failed" || phase === "loading") {
      setTime(0);
      started.current = null;
      player.defaultPlaybackRate = 1;
      player.playbackRate = 1;
      player.load();
    }
    setPhase("loading");
    void player.play().catch(() => setPhase("paused"));
  };
  const retry = phase === "failed";

  return (
    <dialog
      ref={modal}
      className={css.ad}
      aria-labelledby="film-heading"
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
    >
      <header>
        <span id="film-heading">
          REKLAM <i /> UGAVOLE
        </span>
        <button type="button" onClick={dismiss} aria-label="Reklamı kapat">
          <X size={22} />
        </button>
      </header>
      <div className={css.frame}>
        <video
          ref={video}
          muted
          autoPlay
          playsInline
          aria-label="Ugavole Kıbrıslıca kelime testi tanıtımı"
          src={
            "/oyunlar/cukur-rallisi/" +
            spots[(stop - 1) % spots.length] +
            ".mp4"
          }
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => {
            if (document.hidden || settled.current || phase === "failed")
              return;
            started.current ??= performance.now();
            setPhase("playing");
          }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onWaiting={() => setPhase((p) => (p === "playing" ? "loading" : p))}
          onPause={(e) => {
            if (!e.currentTarget.ended)
              setPhase((p) => (p === "playing" ? "paused" : p));
          }}
          onSeeking={fail}
          onRateChange={(e) => {
            if (e.currentTarget.playbackRate !== 1) fail();
          }}
          onError={fail}
          onEnded={(e) => {
            if (
              settled.current ||
              phase === "failed" ||
              document.hidden ||
              !e.isTrusted ||
              started.current === null ||
              !completedPlayback(
                e.currentTarget,
                performance.now() - started.current,
              )
            ) {
              fail();
              return;
            }
            setTime(VIDEO.seconds);
            setPhase("complete");
          }}
        />
        {phase !== "playing" && (
          <div className={css.prompt}>
            {phase === "complete" ? (
              <b role="status">
                <BadgeCheck size={24} /> Ödül işleniyor…
              </b>
            ) : (
              <>
                {retry && (
                  <p role="alert">Video tamamlanamadı. Ödül eklenmedi.</p>
                )}
                <button type="button" onClick={play}>
                  {retry ? <RotateCcw /> : <CirclePlay />}
                  {retry
                    ? "Tekrar dene"
                    : phase === "paused"
                      ? "Devam et"
                      : "Videoyu başlat"}
                </button>
              </>
            )}
          </div>
        )}
      </div>
      <progress
        value={time}
        max={VIDEO.seconds}
        aria-label="Video ilerlemesi"
      />
      <div className={css.summary}>
        <div>
          <b>{rewardLabel}</b>
          <strong>{Math.max(0, Math.ceil(VIDEO.seconds - time))} sn</strong>
        </div>
        <p>Ödül için sonuna kadar izle. Erken kapatırsan ödül alamazsın.</p>
        <button type="button" onClick={dismiss}>
          Ödülsüz dön
        </button>
      </div>
    </dialog>
  );
}
