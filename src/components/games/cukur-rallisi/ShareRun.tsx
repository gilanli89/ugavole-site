import { useRef, useState } from "react";
import { Check, ClipboardCopy, Download, Share2 } from "lucide-react";
import type { VehicleId } from "./vehicles";
import { formatTime } from "./game";
import css from "./finish.module.css";

export default function ShareRun({
  code,
  time,
  vehicle,
  stops,
}: {
  code: string;
  time: number;
  vehicle: VehicleId;
  stops: number;
}) {
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [working, setWorking] = useState(false);
  const [copied, setCopied] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const url = () => location.origin + location.pathname + "#meydan=" + code;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setNote("Bağlantı kopyalandı. Arkadaşın aynı parkurda yarışacak.");
      setCopied(true);
    } catch {
      setNote("Bağlantıyı seçip kopyala.");
      requestAnimationFrame(() => field.current?.select());
    }
  }
  async function invite() {
    setLink(url());
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Çukur Rallisi · Ugavole",
          url: url(),
          text:
            "Girne’den Lefkoşa’ya " +
            formatTime(time) +
            (stops ? "" : " · Temiz tur") +
            "! Süremi geçebilir misin?",
        });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    await copy();
  }
  async function getCard() {
    if (working) return;
    setWorking(true);
    setNote("");
    try {
      const { rallyCard } = await import("./rallyCard");
      const { blob, full } = await rallyCard(vehicle, time, stops, url());
      const anchor = document.createElement("a");
      const src = URL.createObjectURL(blob);
      anchor.download =
        "ugavole-" +
        vehicle +
        "-" +
        formatTime(time).replace(/[:,]/g, "-") +
        ".png";
      anchor.href = src;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(src), 60000);
      setNote(
        full
          ? "Karttaki QR kod senin turunu açar."
          : "Tur uzun olduğu için QR kod oyunu açar. Turunu ayrıca bağlantıyla paylaş.",
      );
    } catch {
      setNote("Kart oluşturulamadı. Turunu bağlantıyla paylaşabilirsin.");
    } finally {
      setWorking(false);
    }
  }
  return (
    <div className={css.share}>
      <div className={css.actions}>
        <button type="button" onClick={() => void invite()}>
          <Share2 size={17} /> Meydan oku
        </button>
        <button type="button" disabled={working} onClick={() => void getCard()}>
          <Download size={17} /> {working ? "Hazırlanıyor…" : "Kartı indir"}
        </button>
      </div>
      {link && (
        <div className={css.link}>
          <input
            ref={field}
            aria-label="Meydan okuma bağlantısı"
            readOnly
            value={link}
            onFocus={(e) => e.currentTarget.select()}
          />
          <button aria-label="Bağlantıyı kopyala" onClick={() => void copy()}>
            {copied ? <Check size={20} /> : <ClipboardCopy size={20} />}
          </button>
        </div>
      )}
      {note && <span role="status">{note}</span>}
    </div>
  );
}
