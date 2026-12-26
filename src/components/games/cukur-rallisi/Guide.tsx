import { tariff } from "./traffic-fines";
import { START_KURUS, HOLD_SECONDS, VIDEO } from "./wallet";
import { useEffect, useRef } from "react";
import {
  Check,
  Camera,
  Car,
  CircleHelp,
  UsersRound,
  Share2,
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
        Girne’den Lefkoşa’ya 30 km. Durdurulmadan en kısa sürede bitir. Temiz
        turun süresi bu tarayıcıda saklanır.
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
            <b>Kemer ve hız senin elinde</b>
            <p>
              K ile kemeri tak veya çıkar. Kemersiz çarpışmalar daha çok hasar
              verir. L ile hız sınırlayıcıyı aç ya da serbest hıza geç.
              Telefonda aynı düğmelere dokun. Hız sınırı yol boyunca değişir.
            </p>
          </div>
        </li>
        <li>
          <ShieldCheck />
          <div>
            <b>Gizli radar ve trafik ekibi</b>
            <p>
              Ekip ölçüm anındaki hızı ve kemeri kaydeder. Durdurulursan hemen
              fren yap. Evrakını göster, gerekirse oyun puanınla yenile. Hız ve
              kemer cezaları KKTC cetveli ve {tariff.effective} tarihli brüt
              asgari ücretle hesaplanır. Trafik ceza puanı, oyun puanı kesintisi
              ve gecikme tutanağa yazılır.
            </p>
            <p>
              Her tura {(START_KURUS / 100).toLocaleString("tr-TR")} TL ile
              başlarsın. Cezayı karşılayamazsan nezarethanede {HOLD_SECONDS}{" "}
              saniye bekleyip ücretsiz çıkabilirsin. Tur saati işler. Para ve
              nezarethane yalnızca oyunda geçerli.
            </p>
            <p>
              Her tutanakta bir kez {VIDEO.seconds} saniyelik reklamın tamamını
              izleyerek {(VIDEO.kurus / 100).toLocaleString("tr-TR")} TL ve{" "}
              {VIDEO.points} oyun puanı kazanabilirsin. Cezayı ödeyip erken
              çıkabilirsin. Bonus, ceza puanını silmez ve garaja veya sıralamaya
              eklenmez.
            </p>
          </div>
        </li>
        <li>
          <Car />
          <div>
            <b>Garaj ve test sürüşü</b>
            <p>
              Swift ve Şahin ile takma adını yazarak garaj puanı kazan. Kilitli
              modelleri test sürüşünde ve arkadaş yarışında hemen
              kullanabilirsin. Bu turlar puan kazandırmaz.
            </p>
          </div>
        </li>
        <li>
          <UsersRound />
          <div>
            <b>Canlı düello</b>
            <p>
              Garajda aracı seç, Arkadaşla yarış’a dokun ve daveti gönder.
              İkiniz de seçtiğin modelle aynı anda yola çıkarsınız.
              Durdurulmadan bitiren öncelikli, ardından süre belirleyicidir.
              Molada düello saati işler.
            </p>
          </div>
        </li>
        <li>
          <Share2 />
          <div>
            <b>Arkadaşının turuna karşı yarış</b>
            <p>
              Tek kişilik turu bitirince Meydan oku ile sürüşünü bağlantı olarak
              paylaş veya QR kodlu kartını indir. Mavi araçla çarpışmazsın. Özel
              yarışlar genel sıralamaya girmez.
            </p>
          </div>
        </li>
        <li>
          <Camera />
          <div>
            <b>Kamera ve mola</b>
            <p>
              Kamera düğmesi veya C ile takip, sürücü ve kaput görünümü arasında
              geç. P veya Esc ile duraklat. Ses için M’yi kullan.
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
