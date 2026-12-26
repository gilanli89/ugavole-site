import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Play,
  Wallet,
  LockKeyhole,
  LockKeyholeOpen,
  ReceiptText,
  Wind,
  ShieldCheck,
} from "lucide-react";
import {
  DOCUMENTS,
  checkpointVariant,
  checkDuration,
  isExpired,
  formatTime,
  clockSeconds,
  type GameState,
} from "./game";
import { playScore, type Action } from "./replay";
import { formatFine, type TrafficFine } from "./traffic-fines";
import {
  atTicket,
  canWatch,
  holdLeft,
  watchedLongEnough,
  VIDEO,
  HOLD_SECONDS,
} from "./wallet";
import RewardVideo, { rewardLabel } from "./RewardVideo";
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
  const [watching, setWatching] = useState(false);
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
            : incident.settlement === "served"
              ? "Tahliye işlemi tamamlandı."
              : formatFine(incident.fine.kurus) + " ödendi. İyi yolculuklar."}
        </b>
      </div>
    );
  }
  const { speed, limit, seconds, points, belted, fine } = incident;
  const variant = checkpointVariant(s);
  const ticket = atTicket(s);
  const detained = s.police === "custody";
  const remaining = holdLeft(s);
  const served = detained && !remaining;
  const after = s.cashKurus - fine.kurus;
  const canLeave = served || after >= 0;
  const rewarded = s.rewardStop === s.stops;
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
      : after < 0
        ? "“Ödeme alınamadı. Karakola geçiyoruz.”"
        : "Memur tutanağı yazıyor…";
  return (
    <div className={css.overlay} data-cell={detained}>
      {detained && (
        <div className={css.cell} aria-hidden="true">
          <Image
            src="/oyunlar/cukur-rallisi/nezarethane.webp"
            alt=""
            fill
            unoptimized
            priority
          />
        </div>
      )}
      <section
        className={css.panel}
        ref={panel}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-labelledby="traffic-title"
        data-phase={s.police}
      >
        {!detained && (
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
        )}
        <div className={css.body}>
          <header>
            <span>
              {detained
                ? "KARAKOL · TUTANAK " + String(s.stops).padStart(2, "0")
                : "KKTC · TRAFİK POLİSİ"}
            </span>
            <time>{formatTime(clock ?? clockSeconds(s))}</time>
          </header>
          {detained ? (
            <>
              <div className={css.custodyTitle} data-open={canLeave}>
                <h2 id="traffic-title">Nezarethane</h2>
                <div role="timer" aria-label="Ücretsiz tahliyeye kalan süre">
                  {canLeave ? (
                    <LockKeyholeOpen size={18} />
                  ) : (
                    <LockKeyhole size={18} />
                  )}
                  00:{String(Math.ceil(remaining)).padStart(2, "0")}
                </div>
              </div>
              <div className={css.countdown} aria-hidden="true">
                <i style={{ width: (remaining / HOLD_SECONDS) * 100 + "%" }} />
              </div>
              <p role="status">
                {served
                  ? "Süren doldu. Ücretsiz çıkabilirsin."
                  : canLeave
                    ? "Bakiyen yeterli. Ödeyip hemen çıkabilirsin."
                    : "Cezayı ödemek için bakiyen yetersiz."}
              </p>
            </>
          ) : (
            <>
              <div className={css.title}>
                <h2 id="traffic-title">{ticket ? "Tutanak hazır" : reason}</h2>
                {fine.speeding && !fine.belt && (
                  <span>+{fine.excess} km/sa</span>
                )}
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
            </>
          )}
          <FineNotice fine={fine} />
          {ticket ? (
            <>
              <div className={css.ticket}>
                <div>
                  <strong>{reason}</strong>
                  <span>
                    −{points} puan · +{seconds} sn
                  </span>
                </div>
                {detained && (
                  <small>
                    Ölçüm {speed} km/sa · Sınır {limit} km/sa · Kemer{" "}
                    {belted ? "takılı" : "açık"}
                  </small>
                )}
                {!incident.braked && !detained && (
                  <small>Geç fren cezası (+3 sn) süreye dahil.</small>
                )}
              </div>
              <div className={css.wallet} aria-label="Tur cüzdanı">
                <div>
                  <span>
                    <Wallet size={15} /> Cüzdan
                  </span>
                  <b>{formatFine(s.cashKurus)}</b>
                </div>
                <div data-short={!canLeave}>
                  <span>
                    {served
                      ? "Tahliye ücreti"
                      : canLeave
                        ? "Ödeme sonrası"
                        : "Eksik tutar"}
                  </span>
                  <b>{formatFine(served ? 0 : Math.abs(after))}</b>
                </div>
              </div>
            </>
          ) : busy ? (
            <div className={css.progress} role="status">
              <ClipboardCheck size={26} />
              <strong>{pending}</strong>
              <progress
                max={s.police === "task" ? 1.35 : checkDuration(s)}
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
              <small className={css.balance}>
                <span>
                  <Wallet size={14} />
                  {formatFine(s.cashKurus)}
                </span>
                <span>{playScore(s).toLocaleString("tr-TR")} oyun puanı</span>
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
              {canLeave && (
                <button
                  type="button"
                  className={css.approve}
                  onClick={() => onAction("accept-ticket")}
                >
                  {served
                    ? "ÜCRETSİZ ÇIK"
                    : detained
                      ? "ÖDE VE ÇIK"
                      : "ÖDE VE DEVAM ET"}{" "}
                  <ChevronRight size={21} />
                </button>
              )}
              {rewarded ? (
                <div className={css.earned} role="status">
                  <Check size={19} />
                  <span>
                    Ödül eklendi <b>{rewardLabel}</b>
                  </span>
                </div>
              ) : (
                canWatch(s) && (
                  <button
                    type="button"
                    className={css.watch}
                    onClick={() => {
                      onAction("watch-video");
                      setWatching(true);
                    }}
                  >
                    <Play fill="currentColor" size={20} />
                    <span>
                      Reklam izle · {VIDEO.seconds} sn <b>{rewardLabel}</b>
                    </span>
                  </button>
                )
              )}
              <small>
                {detained
                  ? served
                    ? "Trafik ceza puanı ve turdaki süre cezası korunur."
                    : "Süre dolunca ücretsiz çıkarsın. Nezarethane yalnızca oyunda geçerli."
                  : "Oyun içi ödeme. Reklam bonusu sıralamaya girmez."}
              </small>
            </>
          )}
        </div>
      </section>
      {watching && (
        <RewardVideo
          eligible={watchedLongEnough(s)}
          stop={s.stops}
          onDismiss={() => setWatching(false)}
          onComplete={() => {
            onAction("claim-video");
            setWatching(false);
          }}
        />
      )}
    </div>
  );
}
