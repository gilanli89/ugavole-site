import { ShieldCheck, ShieldOff } from "lucide-react";
import css from "./instruments.module.css";

export type Assist = "belt" | "limiter";
export default function AssistButtons({
  belt,
  limiter,
  onToggle,
  limit,
  over,
  locked = false,
}: {
  belt: boolean;
  limiter: boolean;
  onToggle: (a: Assist) => void;
  limit?: number;
  over?: boolean;
  locked?: boolean;
}) {
  return (
    <div className={limit ? css.instruments : css.setup}>
      <button
        type="button"
        disabled={locked}
        aria-keyshortcuts="K"
        aria-label={belt ? "Kemeri çıkar" : "Kemeri tak"}
        title={belt ? "Kemeri çıkar (K)" : "Kemeri tak (K)"}
        aria-pressed={belt}
        onClick={() => onToggle("belt")}
        data-warning={!belt}
      >
        {belt ? <ShieldCheck size={18} /> : <ShieldOff size={18} />}
        <span>{belt ? "Kemer takılı" : "Kemer açık"}</span>
        <kbd>K</kbd>
      </button>
      <button
        type="button"
        disabled={locked}
        aria-keyshortcuts="L"
        aria-label={
          limiter ? "Hız sınırlayıcıyı kapat" : "Hız sınırlayıcıyı aç"
        }
        title={limiter ? "Sınırlayıcıyı kapat (L)" : "Sınıra göre hızlan (L)"}
        aria-pressed={limiter}
        onClick={() => onToggle("limiter")}
        data-warning={over}
      >
        {limit ? <b>{limit}</b> : <i />}
        <span>{limiter ? "Sınırlayıcı açık" : "Serbest hız"}</span>
        <kbd>L</kbd>
      </button>
    </div>
  );
}
