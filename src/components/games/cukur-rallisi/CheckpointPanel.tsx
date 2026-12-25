import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Phone,
  ReceiptText,
  Wind,
  ShieldCheck,
} from "lucide-react";
import {
  DOCUMENTS,
  checkpointVariant,
  isExpired,
  formatTime,
  clockSeconds,
  type GameState,
} from "./game";
import { totalScore, type Action } from "./replay";
import { formatFine, type TrafficFine } from "./traffic-fines";
import css from "./stop.module.css";

function FineNotice({ fine }: { fine: TrafficFine }) {
  const { speeding, belt, kurus, penaltyPoints } = fine;
  return (
    <section className={css.fine} aria-label="Trafik cezası">
      <dl>
        <div>
          <dt>
            <ReceiptText size={15} aria-hidden="true" />
            Para cezası
          </dt>
          <dd>{formatFine(kurus)}</dd>
        </div>
        <div>
          <dt>Ceza puanı</dt>
          <dd>{penaltyPoints}</dd>
        </div>
      </dl>
      {speeding && belt && (
        <div className={css.breakdown}>
          <div>
            <span>Hız +{fine.excess} km/sa</span>
            <b>{formatFine(speeding.kurus)}</b>
            <span>{speeding.penaltyPoints} puan</span>
          </div>
          <div>
            <span>Kemer</span>
            <b>{formatFine(belt.kurus)}</b>
            <span>{belt.penaltyPoints} puan</span>
          </div>
        </div>
      )}
    </section>
  );
}

export default function CheckpointPanel({
  state: s,
  onAction,
  night,
  clock,
}: {
  state: GameState;
  night: boolean;
  clock?: number;
  onAction: (action: Action) => void;
}) {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.scrollTo({ top: 0 });
    panel.current?.focus({ preventScroll: true });
  }, [s.police]);
  const incident = s.incident;
  if (!incident) return null;
  if (s.police === "walking" || s.police === "leaving") {
    return (
      <div className={css.scene} role="status">
        <span>KKTC TRAFİK POLİSİ</span>
        <b>
          {s.police === "walking"
            ? "Sürücü camını açın lütfen."
            : "İşlem tamam. İyi yolculuklar."}
        </b>
      </div>
    );
  }
  const { speed, limit, seconds, points, belted, fine } = incident;
  const variant = checkpointVariant(s);
  const ticket = s.police === "ticket";
  const busy = s.police !== "documents" && !ticket;
  const docs = DOCUMENTS.filter((d) => variant.required.includes(d.id));
  const missing = docs.filter((d) => isExpired(s, d.id));
  const reason =
    speed > limit
      ? belted
        ? "Hız ihlali"
        : "Hız ve kemer ihlali"
      : "Kemer ihlali";
  const pending =
    s.police === "task"
      ? "Alkol testi yapılıyor…"
      : s.police === "calling"
        ? "Amed abi evrakları getiriyor…"
        : "Memur tutanağı yazıyor…";
  return (
    <div className={css.overlay}>
      <section
        className={css.panel}
        ref={panel}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-labelledby="traffic-title"
        data-phase={s.police}
      >
        <div className={css.portrait}>
          <Image
            src={
              night
                ? "/oyunlar/cukur-rallisi/trafik-polisi-gece.webp"
                : "/oyunlar/cukur-rallisi/trafik-polisi.webp"
            }
            alt="Beyaz şapkalı ve reflektörlü yelekli KKTC trafik polisi"
            width={640}
            height={800}
            unoptimized
            priority
          />
          <b>
            <ShieldCheck size={16} /> TRAFİK EKİBİ
          </b>
        </div>
        <div className={css.body}>
          <header>
            <span>KKTC · TRAFİK POLİSİ</span>
            <time>{formatTime(clock ?? clockSeconds(s))}</time>
          </header>
          <div className={css.title}>
            <h2 id="traffic-title">{ticket ? "Tutanak hazır" : reason}</h2>
            {fine.speeding && !fine.belt && <span>+{fine.excess} km/sa</span>}
          </div>
          <div className={css.reading}>
            <span>
              Ölçüm <b data-red={speed > limit}>{speed} km/sa</b>
            </span>
            <span>
              Sınır <b>{limit} km/sa</b>
            </span>
            <span>
              Kemer <b data-red={!belted}>{belted ? "Takılı" : "Açık"}</b>
            </span>
          </div>
          <FineNotice fine={fine} />
          {ticket ? (
            <div className={css.ticket}>
              <div>
                <strong>{reason}</strong>
                <span>−{points} oyun puanı</span>
              </div>
              <div>
                <strong>Süre cezası</strong>
                {!incident.braked && <small>Geç fren +3 sn dahil</small>}
                <strong>+{seconds} sn</strong>
              </div>
            </div>
          ) : busy ? (
            <div className={css.progress} role="status">
              <ClipboardCheck size={26} />
              <strong>{pending}</strong>
              <progress
                max={
                  s.police === "calling"
                    ? 2.1
                    : s.police === "task"
                      ? 1.35
                      : variant.duration
                }
                value={s.checkTime}
              />
            </div>
          ) : (
            <>
              <p>“{variant.quote}”</p>
              <div className={css.docs}>
                {docs.map((d) =>
                  isExpired(s, d.id) ? (
                    <button
                      type="button"
                      key={d.id}
                      onClick={() => onAction(("renew-" + d.id) as Action)}
                    >
                      <FileText size={15} />
                      {d.name} <b>Yenile · −{d.price} puan</b>
                    </button>
                  ) : (
                    <span key={d.id}>
                      <Check size={16} />
                      {d.name} geçerli
                    </span>
                  ),
                )}
              </div>
              {missing.length === 0 &&
                (variant.task && !s.taskDone ? (
                  <button
                    type="button"
                    className={css.approve}
                    onClick={() => onAction("inspection")}
                  >
                    <Wind size={22} /> TESTE ÜFLE
                  </button>
                ) : (
                  <button
                    type="button"
                    className={css.approve}
                    onClick={() => onAction("documents")}
                  >
                    EVRAKI UZAT <ChevronRight />
                  </button>
                ))}
              {missing.length > 0 && !s.phoneUsed && (
                <button
                  type="button"
                  className={css.friend}
                  onClick={() => onAction("call-friend")}
                >
                  <Phone size={15} /> Amed abiden evrak iste{" "}
                  <small>1 hak</small>
                </button>
              )}
              <small>
                {missing.length > 0
                  ? "Tur bakiyesi " +
                    totalScore(s).toLocaleString("tr-TR") +
                    " puan. "
                  : ""}
                Oyun içi ceza. Süre işliyor.
              </small>
            </>
          )}
          {ticket && (
            <>
              {!belted && (
                <button
                  className={css.belt}
                  aria-pressed={s.belt}
                  onClick={() => onAction("belt")}
                >
                  {s.belt ? "Kemer takıldı ✓" : "Yola dönmeden kemeri tak"}{" "}
                  <kbd>K</kbd>
                </button>
              )}
              <button
                type="button"
                className={css.approve}
                onClick={() => onAction("accept-ticket")}
              >
                TUTANAĞI AL VE DEVAM ET <ChevronRight size={21} />
              </button>
              <small>Oyun içi tutanak. Gerçek ödeme yapılmaz.</small>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
