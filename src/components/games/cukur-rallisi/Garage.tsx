import Image from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  LockKeyholeOpen,
  Trophy,
} from "lucide-react";
import type { GarageAccess } from "./garage-access";
import { VEHICLES, vehicleById, type VehicleId } from "./vehicles";

export default function Garage({
  selected,
  onSelect,
  access,
  disabled,
}: {
  selected: VehicleId;
  onSelect: (id: VehicleId) => void;
  access: GarageAccess;
  disabled: boolean;
}) {
  const car = vehicleById(selected);
  const index = VEHICLES.indexOf(car);
  const change = (amount: number) =>
    onSelect(VEHICLES[(index + amount + VEHICLES.length) % VEHICLES.length].id);
  return (
    <section className="garage" aria-label="Araç seçimi">
      <div className="garage-rail">
        <div className="garage-heading">
          <h2>
            GARAJ <span>{String(index + 1).padStart(2, "0")} / 05</span>
          </h2>
          <span>
            {access.freeDrive ? (
              <>
                <LockKeyholeOpen size={14} /> Tüm araçlar açık
              </>
            ) : (
              <>
                <Trophy size={14} /> {access.points.toLocaleString("tr-TR")}{" "}
                puan
              </>
            )}
          </span>
        </div>
        <div className="vehicle-list">
          {VEHICLES.map((v, i) => {
            const locked = access.isLocked(v);
            return (
              <button
                key={v.id}
                type="button"
                className="vehicle-card"
                aria-pressed={v.id === selected}
                disabled={disabled}
                aria-label={
                  v.name +
                  (locked
                    ? " • Test sürüşü açık. Puanlı tur " +
                      v.cost.toLocaleString("tr-TR") +
                      " puanla açılır"
                    : "")
                }
                data-locked={locked}
                onClick={() => onSelect(v.id)}
              >
                <span className="vehicle-number">0{i + 1}</span>
                {locked ? (
                  <LockKeyhole size={13} />
                ) : v.id === selected ? (
                  <Check size={17} strokeWidth={3} />
                ) : null}
                <Image
                  draggable={false}
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : "low"}
                  onLoad={({ currentTarget }) => {
                    currentTarget.dataset.loaded = "true";
                  }}
                  width={480}
                  height={240}
                  src={"/oyunlar/cukur-rallisi/garaj-" + v.id + ".webp"}
                  alt=""
                  unoptimized
                />
                <span className="vehicle-name">
                  {"card" in v ? v.card : v.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="specs" aria-live="polite">
        <div className="specs-heading">
          <button
            type="button"
            className="round"
            disabled={disabled}
            aria-label="Önceki araç"
            onClick={() => change(-1)}
          >
            <ChevronLeft />
          </button>
          <div>
            <h3 data-long={car.name.length > 15}>{car.name}</h3>
            <span>
              {access.isLocked(car)
                ? (car.cost - access.points).toLocaleString("tr-TR") +
                  " puan daha kazan"
                : car.tag}
            </span>
          </div>
          <button
            type="button"
            className="round"
            disabled={disabled}
            aria-label="Sonraki araç"
            onClick={() => change(1)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="stats">
          {(
            [
              ["Hız", car.speed, 220],
              ["İvme", car.acceleration, 80],
              ["Sağlamlık", car.durability, 190],
            ] as const
          ).map(([stat, value, max]) => (
            <div key={stat}>
              <span>
                {stat}
                <b>
                  {value}
                  {stat === "Hız" && <small> km/sa</small>}
                </b>
              </span>
              <i>
                <i style={{ width: (100 * value) / max + "%" }} />
              </i>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
