"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { coastline, sections, stations, type Point } from "./geography";
import styles from "./RailwayMap.module.css";

type View = {
  width: number;
  height: number;
  west: number;
  north: number;
  pixelsPerDegree: number;
};

const wide: View = { width: 860, height: 338, west: 32.74, north: 35.409, pixelsPerDegree: 641 };
const narrow: View = { width: 402, height: 249, west: 32.751, north: 35.502, pixelsPerDegree: 297 };
const latitudeScale = Math.cos(35.16 * Math.PI / 180);

function project([lon, lat]: Point, view: View): [number, number] {
  return [(lon - view.west) * view.pixelsPerDegree, (view.north - lat) * view.pixelsPerDegree / latitudeScale];
}

function svgPoints(points: readonly Point[], view: View): string {
  return points.map((point) => project(point, view).map(n => n.toFixed(2)).join(",")).join(" ");
}

function makeChart(view: View, compact: boolean) {
  const overviewWidth = compact ? 68 : 95;
  const overview: View = { ...view, west: 32.23, north: 35.76, pixelsPerDegree: overviewWidth / 2.39 };
  return {
    ...view,
    compact,
    overviewWidth,
    island: svgPoints(coastline, view),
    overviewIsland: svgPoints(coastline, overview),
    overviewRoute: svgPoints(sections.flatMap(section => section.path), overview),
    route: sections.map(section => svgPoints(section.path, view)),
    pins: stations.map(station => project(station.point, view)),
    meridians: [32.75, 33, 33.25, 33.5, 33.75, 34].map(lon => project([lon, view.north], view)[0]),
    parallels: [34.9, 35, 35.1, 35.2, 35.3, 35.4, 35.5].map(lat => project([view.west, lat], view)[1]),
  };
}

const wideChart = makeChart(wide, false);
const narrowChart = makeChart(narrow, true);
const labelOffsets: Record<number, { wide: [number, number]; narrow: [number, number]; anchor: "start" | "middle" | "end" }> = {
  0: { wide: [-3, 36], narrow: [-2, 27], anchor: "end" },
  5: { wide: [0, 36], narrow: [0, 27], anchor: "middle" },
  7: { wide: [0, -24], narrow: [0, -16], anchor: "middle" },
  9: { wide: [17, 11], narrow: [12, 18], anchor: "start" },
};

type ChartProps = {
  chart: ReturnType<typeof makeChart>;
  selected: number;
  onSelect: (index: number) => void;
};

function RouteChart({ chart, selected, onSelect }: ChartProps) {
  const titleId = useId();
  const { compact, width, height } = chart;
  const scaleX = compact ? 18 : 21;
  const scaleY = height - (compact ? 20 : 22);
  const tenKilometres = 10 * chart.pixelsPerDegree / (111.32 * latitudeScale);

  function handleKey(event: KeyboardEvent<SVGGElement>, index: number) {
    let next = index;
    switch (event.key) {
      case "ArrowDown": case "ArrowRight": next = Math.min(index + 1, stations.length - 1); break;
      case "ArrowUp": case "ArrowLeft": next = Math.max(index - 1, 0); break;
      case "Home": next = 0; break;
      case "End": next = stations.length - 1; break;
      case "Enter": case " ": break;
      default: return;
    }
    event.preventDefault();
    onSelect(next);
    event.currentTarget.ownerSVGElement?.querySelector<SVGGElement>(`[data-rail-station="${next}"]`)?.focus();
  }

  return (
    <svg className={compact ? styles.narrowChart : styles.wideChart}
      viewBox={`0 0 ${width} ${height}`} role="group" aria-labelledby={titleId}>
      <title id={titleId}>Kıbrıs Demiryolu, on seçili durak. İşaretleri seçerek istasyonları keşfedin.</title>
      <g aria-hidden="true">
        <rect width={width} height={height} fill="#dbe8e2" />
        <polygon points={chart.island} fill="#f3eedc" stroke="#92aaa0" strokeWidth="1.25" strokeLinejoin="round" />
        <g fill="none" stroke="#50756a" strokeOpacity=".16" strokeDasharray="2 5">
          {chart.meridians.map(x => <path key={x} d={`M${x},0V${height}`} />)}
          {chart.parallels.map(y => <path key={y} d={`M0,${y}H${width}`} />)}
        </g>
        <g transform={compact ? "translate(16 18)" : "translate(20 17)"}>
          <polygon points={chart.overviewIsland} fill="#94aca0" stroke="#688679" strokeWidth=".7" />
          <polyline points={chart.overviewRoute} fill="none" stroke="#9e412a" strokeWidth="1.5" strokeLinejoin="round" />
          <text x={chart.overviewWidth / 2} y={chart.overviewWidth * .73} className={styles.guide} textAnchor="middle">KIBRIS</text>
        </g>
        <g transform={`translate(${width - (compact ? 23 : 35)} ${compact ? 28 : 40})`}>
          <path d="M0 -3 5 12 0 9 -5 12Z" fill="#46675b" />
          <text y="-8" className={styles.guide} textAnchor="middle">K</text>
        </g>
        <g className={styles.water} textAnchor="middle">
          {compact ? <><text x="29" y="82">Güzelyurt</text><text x="29" y="94">Körfezi</text></> :
            <text x="64" y="104">Güzelyurt Körfezi</text>}
          <text x={compact ? 374 : 812} y={compact ? 169 : 146}>Mağusa</text>
          <text x={compact ? 374 : 812} y={compact ? 181 : 161}>Körfezi</text>
        </g>
        <text x={compact ? 249 : 555} y={compact ? 87 : 249} className={styles.region} textAnchor="middle">MESARYA OVASI</text>
        <path d={`M${scaleX},${scaleY - 5}v5h${tenKilometres}v-5`} fill="none" stroke="#46675b" strokeWidth="1.25" />
        <text x={scaleX} y={scaleY + 12} className={styles.guide}>10 km</text>
        {sections.map((section, index) => (
          <g key={section.name} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <polyline points={chart.route[index]} stroke="#fffaf0" strokeWidth={compact ? 5 : 6} />
            <polyline points={chart.route[index]} stroke={section.color} strokeWidth={compact ? 2.5 : 3.3} />
          </g>
        ))}
      </g>
      {stations.map((station, index) => {
        const [x, y] = chart.pins[index];
        const label = labelOffsets[index];
        const offset = label?.[compact ? "narrow" : "wide"];
        const radius = compact ? (label ? 8 : 6.7) : (label ? 10.4 : 8.8);
        return (
          <g key={station.name} transform={`translate(${x} ${y})`} className={styles.pin}
            role="button" aria-label={`${index + 1}. durak, ${station.name}`} aria-pressed={index === selected}
            data-rail-station={index} tabIndex={index === selected ? 0 : -1}
            onClick={() => onSelect(index)} onKeyDown={event => handleKey(event, index)}>
            <title>{`${station.name} · ${station.former}`}</title>
            <circle r={compact ? 11 : 19} fill="transparent" />
            <circle r={radius + 4} className={styles.halo} />
            <circle r={radius} className={styles.dot} />
            <text y=".6" textAnchor="middle" className={styles.number}>{index + 1}</text>
            {offset && <text x={offset[0]} y={offset[1]} textAnchor={label.anchor} className={styles.major}>{station.name}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export default function RailwayMap() {
  const [selected, setSelected] = useState(0);
  const selectId = useId();
  const station = stations[selected];
  const count = stations.length;

  return (
    <div className={styles.map}>
      <div className={styles.panel}>
        <div className={styles.surface}>
          <RouteChart chart={wideChart} selected={selected} onSelect={setSelected} />
          <RouteChart chart={narrowChart} selected={selected} onSelect={setSelected} />
        </div>
        <div className={styles.legend} role="group" aria-label="Demiryolu etapları">
          {sections.map(section => <span key={section.name}><i aria-hidden="true" style={{borderColor: section.color}} />{section.name}</span>)}
        </div>
        <div className={styles.card}>
          <div className={styles.choose}>
            <label htmlFor={selectId}>Durak seç</label>
            <select id={selectId} value={selected} onChange={event => setSelected(Number(event.target.value))}>
              {stations.map((s, i) => <option key={s.name} value={i}>{String(i + 1).padStart(2, "0")} · {s.name}</option>)}
            </select>
          </div>
          <div className={styles.info} aria-live="polite" aria-atomic="true">
            <p className={styles.theme}>{station.theme}</p><h3 className={styles.name}>{station.name}</h3>
            <p className={styles.former}>{station.former}</p><p className={styles.story}>{station.story}</p>
          </div>
          <div className={styles.controls}>
            <span>{String(selected + 1).padStart(2, "0")} / {count}</span>
            <div className={styles.arrows}>
              <button type="button" aria-label="Önceki durak" title="Önceki durak" disabled={selected === 0} onClick={() => setSelected(selected - 1)}><ArrowLeft aria-hidden="true" size={16} /></button>
              <button type="button" aria-label="Sonraki durak" title="Sonraki durak" disabled={selected === count - 1} onClick={() => setSelected(selected + 1)}><ArrowRight aria-hidden="true" size={16} /></button>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.foot}>
        <p>Harita farklı yıllardan on durağı gösterir. Hat çizgisi ve bazı köy istasyonlarının konumları yaklaşıktır.</p>
        <details><summary>Harita kaynakları</summary>
          <a href="https://ees.kuleuven.be/eng/unitwin2019/proceedings/ProceedingsUNITWIN2019-Gunce.pdf#page=7">Müze panosundan istasyon şeması</a>
          <a href="https://www.futurevisionsjournal.com/makale_indir/3693#page=6">Güzergâh ve yer adları</a>
          <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/">Kıyı çizgisi · Natural Earth</a>
          <a href="https://www.openstreetmap.org/copyright">Konum verileri · © OpenStreetMap katkıcıları</a>
        </details>
      </div>
    </div>
  );
}
