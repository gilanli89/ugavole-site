import Image from "next/image";
import { ArrowRight, ChevronsRight, RotateCcw } from "lucide-react";
import { useConsent } from "@/components/privacy/ConsentProvider";
import type { Preparation } from "./preparation";
import css from "./loading.module.css";

const captions = {
  opening: "Oyun yükleniyor",
  engine: "Oyun motoru yükleniyor",
  route: "Girne yolu yükleniyor",
  building: "Parkur hazırlanıyor",
  classic: "Klasik görünüm açılıyor",
  frame: "Garaj hazırlanıyor",
  ready: "Garaj hazır",
  failed: "Oyun açılamadı",
} satisfies Record<Preparation["stage"], string>;

// The first server response already contains the scenery. The car reuses
// the first garage thumbnail and needs no extra download or WebGL context.
function Pass() {
  return (
    <div aria-hidden="true" className={css.art}>
      <div className={css.sun} />
      <svg
        className={css.hills}
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path
          fill="#a86368"
          d="M0 155 273 18 556 117 630 122 662 138 695 127 731 139 781 131 840 152 876 150 938 172 1020 148 1077 165 1114 157 1189 181 1257 159 1308 166 1369 139 1440 132V360H0Z"
        />
        <path
          fill="#693e57"
          d="m0 158 139-54 70 17 153-68 43 6 71 32 39 9 51 41 66 12 21 15 35-2 51 26 41 2 79 19 78 2 43 13 71-28 31 8 44-19 49-3 81-50 32 8 67-30 30 2 65-25v269H0Z"
        />
        <path
          fill="#392e49"
          d="M0 132 184 95 245 142 430 90 568 179 614 185 682 209 815 222 915 260 1040 239 1123 215 1190 211 1238 194 1271 163 1287 154 1314 99 1325 127 1335 111 1348 79 1362 103 1379 85 1395 111 1412 82 1440 122V360H0Z"
        />
        <path
          fill="#211f32"
          d="M0 101 288 106 477 169 544 217 703 258 852 272 965 290 1138 260 1244 263 1371 212 1440 208V360H0Z"
        />
        <g fill="#181b2b">
          <path d="M0 246 225 179 420 213 587 253 699 271 872 298 965 310 1178 296 1349 260 1440 233V360H0Z" />
          <path d="m1298 290 3-57-34-5-15-10 12-10-4-8 17-16 28-6 19 5 19 14-5 5 14 10-16 7-21 1-7 10-1 58zm84-12c-18-32-12-119 1-169 16 83 15 136 4 169zm25-2c-13-14-14-65-2-111 13 50 16 93 2 111zM613 290q-18-53 0-144 22 86 6 144zm-34-5q-18-72 0-185 23 142 6 185zm-27-4q-16-52 0-137 18 82 4 137z" />
        </g>
        <path
          stroke="#ffcb82"
          opacity=".72"
          strokeWidth="3"
          strokeDasharray="3 10 2 36 6 4 2 12 4 39"
          d="M640 271 915 317 1240 285 1440 244"
          fill="none"
        />
      </svg>
      <div className={css.road} />
      <div className={css.car}>
        <Image
          unoptimized
          draggable={false}
          alt=""
          src="/oyunlar/cukur-rallisi/garaj-ada.webp"
          width={480}
          height={240}
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}

export default function LoadingScreen({ progress }: { progress: Preparation }) {
  const { stage, percent } = progress;
  const notice = useConsent() === null;
  const ready = stage === "ready";
  const failed = stage === "failed";
  return (
    <div
      className={css.screen}
      data-stage={stage}
      data-notice={notice}
      aria-hidden={ready}
    >
      <div className={css.frame}>
        <Pass />
        <div className={css.title}>
          <div className={css.trip}>
            <span className="checks" aria-hidden="true" /> GİRNE
            <ArrowRight size={17} /> LEFKOŞA <i /> 30 KM
          </div>
          <strong>
            ÇUKUR <em>RALLİSİ</em>
          </strong>
        </div>
        <div className={css.meter}>
          <div className={css.row}>
            <span role="status">
              <ChevronsRight aria-hidden="true" strokeWidth={3} />
              {captions[stage]}
            </span>
            {failed ? (
              <button type="button" onClick={() => window.location.reload()}>
                <RotateCcw size={17} /> Tekrar dene
              </button>
            ) : (
              <b aria-hidden="true">
                <small>%</small>
                {percent}
              </b>
            )}
          </div>
          {!failed && (
            <div
              className={css.track}
              role="progressbar"
              aria-label="Çukur Rallisi yükleniyor"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
            >
              <div style={{ width: percent + "%" }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
