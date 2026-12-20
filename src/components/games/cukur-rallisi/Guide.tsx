import { useEffect, useRef } from "react";
import {
  Check,
  Camera,
  CircleHelp,
  ShieldCheck,
  X,
  Wrench,
  MoveHorizontal,
  Gauge,
} from "lucide-react";

export default function Guide({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      className="scores-dialog guide"
      ref={dialog}
      aria-labelledby="guide-title"
      onClose={close}
    >
      <div className="scores-heading">
        <span className="trophy-mark">
          <CircleHelp size={24} />
        </span>
        <div>
          <small>ÇUKUR RALLİSİ</small>
          <h2 id="guide-title">Nasıl oynanır?</h2>
        </div>
        <button
          type="button"
          className="close-scores"
          aria-label="Yardımı kapat"
          onClick={close}
        >
          <X size={20} />
        </button>
      </div>
      <p>
        Girne’den çık, 30 km boyunca aracını sağlam tut ve Lefkoşa’ya ulaş. Her
        turun trafiği ve kontrolleri farklı.
      </p>
      <ul>
        <li>
          <Gauge />
          <div>
            <b>Gaz ve fren</b>
            <p>
              Telefonda gaz otomatik açılır. Yavaşlamak için FREN’e basılı tut.
              Tekrar hızlanmak için GAZ’a dokun. Klavyede ↑ / W gaz, ↓ / S veya
              boşluk fren, G sabit gaz.
            </p>
          </div>
        </li>
        <li>
          <MoveHorizontal />
          <div>
            <b>Şerit değiştir</b>
            <p>
              Yana kaydır, ekranın soluna veya sağına dokun ya da ← / → / A / D
              kullan. Soldaki emniyet şeridi kısa kaçış içindir. Uzun kalırsan
              aracın hasar alır.
            </p>
          </div>
        </li>
        <li>
          <Wrench />
          <div>
            <b>Çukurdan kaç, tamir topla</b>
            <p>
              Yeşil artı aracını onarır. Her üç temiz geçişte ek puan
              kazanırsın. Sinyal veren araçlara ve ters yöne dikkat et.
            </p>
          </div>
        </li>
        <li>
          <ShieldCheck />
          <div>
            <b>Radarda 60, kontrolde tam dur</b>
            <p>
              Polis kontrolünde istenen evrakı oyun puanıyla yenile. Amed abiyi
              tur başına bir kez arayabilirsin.
            </p>
          </div>
        </li>
        <li>
          <Camera />
          <div>
            <b>Kamera ve mola</b>
            <p>
              C ile kaput ve takip kamerası arasında geç. P veya Esc ile
              duraklat. Ses için M’yi kullan.
            </p>
          </div>
        </li>
      </ul>
      <p>
        Takma adınla bitirdiğin turlardan puan kazanırsın. Açtığın araçlar bu
        tarayıcıda saklanır. Misafir turunda puanlar kaydedilmez.
      </p>
      <button type="button" className="start-button" onClick={close}>
        ANLADIM <Check size={20} />
      </button>
    </dialog>
  );
}
