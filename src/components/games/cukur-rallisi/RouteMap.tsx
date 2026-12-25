import type { GameState } from "./game";
import { pointAt, roadX, METRES, obstacleMetres } from "./world/track";
import css from "./instruments.module.css";

// Project metres from the same centre line as the 3D road. No future patrols
// are included in the navigation layer.
export default function RouteMap({
  state: s,
  rival,
}: {
  state: GameState;
  rival?: number;
}) {
  const here = s.distance * METRES;
  const p = pointAt(here, roadX(s.visualLane));
  const cos = Math.cos(p.yaw) * 0.69,
    sin = Math.sin(p.yaw) * 0.69;
  const project = (ds: number, x: number) => {
    const q = pointAt(here + ds, x),
      dx = q.x - p.x,
      dz = q.z - p.z;
    return [80 + dx * cos + dz * sin, 100 - dx * sin + dz * cos];
  };
  const urban = s.distance < 2.6 || s.distance > 21.2;
  const path = Array.from({ length: 37 }, (_, i) =>
    project((i - 10) * 5.5, 0)
      .map((a) => a.toFixed(1))
      .join(","),
  ).join(" ");
  const showRival = rival != null && Math.abs(rival - s.distance) < 1.7;
  const ahead = showRival ? project((rival! - s.distance) * METRES, 0) : null;
  const flag = project((30 - s.distance) * METRES, 0);
  return (
    <div
      className={css.map}
      data-urban={urban}
      aria-label="Rota ve yakındaki araçlar"
    >
      <svg
        viewBox="0 0 160 160"
        role="img"
        aria-label="Lefkoşa yönündeki virajlar"
      >
        <defs>
          <pattern
            id="city-blocks"
            x="0"
            y="0"
            width="59"
            height="48"
            patternUnits="userSpaceOnUse"
            patternTransform={
              "rotate(" +
              (p.yaw * 57.296 - 14) +
              " 80 100) translate(0 " +
              ((here * 0.69) % 48) +
              ")"
            }
          >
            <rect width="59" height="48" fill="#464b53" />
            <path
              d="M0 0H59V48H0ZM23 0V48M23 31H59"
              fill="none"
              stroke="#1c2430"
              strokeWidth="6"
            />
            <path
              d="M0 0H59V48H0ZM23 0V48M23 31H59"
              fill="none"
              stroke="#878b91"
              strokeWidth="2.25"
            />
            <rect x="29" y="4" width="15" height="23" fill="#586355" />
          </pattern>
          <pattern
            id="hills"
            x="0"
            y="0"
            width="126"
            height="95"
            patternUnits="userSpaceOnUse"
            patternTransform={"translate(0 " + ((here * 0.69) % 95) + ")"}
          >
            <path d="M0 0Q90 9 99 19T108 74L126 95H0Z" fill="#384941" />
            <path
              d="M0 0C58 31 121 2 126 0M0 37C32 83 103 3 126 37M0 51C32 118 105 -12 126 51M0 80Q40 45 126 80"
              stroke="#81957a"
              fill="none"
              opacity=".36"
              strokeWidth="1.3"
            />
          </pattern>
        </defs>
        <rect
          width="160"
          height="160"
          fill={urban ? "url(#city-blocks)" : "url(#hills)"}
        />
        <polyline points={path} stroke="#10151d" strokeWidth="23" fill="none" />
        <polyline points={path} stroke="#cfd1ca" strokeWidth="16" fill="none" />
        <polyline points={path} stroke="#45424d" strokeWidth="11" fill="none" />
        <polyline points={path} stroke="#ffcf27" strokeWidth="5" fill="none" />
        {s.objects
          .filter((o) => ["traffic", "wrongway", "oncoming"].includes(o.type))
          .map((o) => {
            const [x, y] = project(obstacleMetres(o), roadX(o.lane));
            return (
              <circle
                key={o.id}
                cx={x}
                cy={y}
                r="3.6"
                stroke="#182231"
                strokeWidth="1.6"
                fill={o.type === "wrongway" ? "#ff455c" : "#fbfbff"}
              />
            );
          })}
        {ahead && (
          <circle
            cx={ahead[0]}
            cy={ahead[1]}
            r="6.8"
            stroke="#112c4f"
            strokeWidth="2"
            fill="#37e8ff"
          />
        )}
        {s.distance > 28.3 && (
          <path
            transform={"translate(" + flag.join(" ") + ")"}
            d="M-1 5V-16H16L11-10L16-3H0"
            fill="white"
            stroke="#16191a"
            strokeWidth="2"
          />
        )}
        <path
          d="M80 86L91 111L80 106L69 111Z"
          fill="white"
          stroke="#0a0e18"
          strokeWidth="3.3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
