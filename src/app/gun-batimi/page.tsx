import Link from "next/link";
import { cache } from "react";
import { connection } from "next/server";
import { buildMetadata } from "@/lib/seo";
import GunBatimiClient from "./GunBatimiClient";

export const metadata = buildMetadata({
  title: "Kıbrıs’ta bugün ve yarın gün batımı saat kaçta?",
  description: "Lefkoşa, Girne, Gazimağusa, Güzelyurt ve İskele için doğuş ve batış saatlerini karşılaştır. Fotoğraf için ışığın yönüne ve alacakaranlığın sonuna bak.",
  path: "/gun-batimi",
});

// A single request-scoped instant keeps the server output and the first client render in sync.
const requestTime = cache(async () => {
  await connection();
  return Date.now();
});

export default async function GunBatimiPage() {
  const initialNow = await requestTime();
  return (
    <div className="mx-auto max-w-4xl px-4 py-9 sm:px-8">
      <h1 className="mb-4 font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">
        Kıbrıs’ta bugün gün batımı saat kaçta?
      </h1>
      <GunBatimiClient initialNow={initialNow} />

      <div className="editorial-prose mt-10 max-w-3xl">
        <h2>Güneş hangi tarafta kalacak?</h2>
        <p>
          Girne Limanı’nda tekneleri siluet olarak çekmek istiyorsan, önce yukarıdan Girne’yi seç.
          Telefonunun pusulasında gerçek kuzeyi kullanarak batış yönüne dön.
          Tekneleri önüne alabileceğin bir açı ara. Güneş bir yapının arkasında kalıyorsa,
          rıhtımda birkaç adım yer değiştirmek bile kadrajı değiştirebilir.
        </p>
        <p>
          Mağusa Suriçi’nde ise iki farklı kare deneyebilirsin. Önce güneşi arkana alıp
          surların ışık alan yüzüne bak. Sonra yönünü değiştirip taşların çizgisini gökyüzüne
          karşı çek. <Link href="/haber/magusa-surlaricini-yuruyerek-kesfetme-rehberi">Mağusa yürüyüş rehberinden</Link>{" "}
          son durağını seçerken <Link href="/guncel/hava-durumu">hava tahminine</Link> de göz at.
        </p>

        <h2>Işık ne kadar sürer?</h2>
        <p>
          Fotoğrafçıların “altın saat” dediği ışığın sabit bir süresi yok.{" "}
          <a href="https://www.timeanddate.com/astronomy/golden-hour.html">Timeanddate’in tarifindeki</a>{" "}
          ölçüyü kullanarak akşam güneşinin ufkun 6° üstüne indiği anı başlangıç kabul ediyoruz.
          Bulutlar ışığın rengini ve şiddetini değiştirebilir.
        </p>
        <p>
          Güneş battığında gökyüzü hemen kararmaz. “Alacakaranlık sonu”,
          Güneş’in merkezinin ufkun 6° altına indiği anı gösterir. Buna sivil alacakaranlığın
          sonu denir. Gökyüzündeki renkleri ve şehir ışıklarını aynı kareye almak için
          batıştan sonraki bu aralığı deneyebilirsin.
        </p>

        <h2>Saatleri nasıl hesaplıyoruz?</h2>
        <p>
          Her şehir için tek bir referans noktası kullanıyoruz. Hesapta{" "}
          <a href="https://aa.usno.navy.mil/faq/sun_approx">ABD Deniz Gözlemevinin güneş konumu formüllerini</a>{" "}
          ve <a href="https://gml.noaa.gov/grad/solcalc/solareqns.PDF">NOAA’nın doğuş ve batış denklemlerini</a>{" "}
          uyguluyor, Kıbrıs yerel saatine çevirip en yakın dakikaya yuvarlıyoruz.
        </p>
        <p>
          <a href="https://aa.usno.navy.mil/faq/RST_defs">Astronomik batış</a>, açık bir ufukta
          Güneş’in üst kenarının kaybolduğu andır. Hesap düz bir ufuk ve ortalama atmosfer
          koşulları varsayar. Bir tepenin, surun ya da apartmanın arkasında güneşi daha erken
          kaybedebilirsin. İskele’den Karpaz’a gidiyorsan İskele saatinin yalnızca seçili
          noktaya ait olduğunu da hesaba kat.
        </p>
      </div>
    </div>
  );
}
