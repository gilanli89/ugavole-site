import Link from "next/link";
import UgavoleMark from "@/components/ui/UgavoleMark";
import { buildMetadata, serializeJsonLd } from "@/lib/seo";
import { socialProfiles } from "@/lib/social-profiles";

export const metadata = buildMetadata({
  title: "Ugavole hakkında",
  description: "Ugavole’nin Kıbrıs haberlerini, ada rehberlerini ve yerel sözlüğünü keşfet. Yazılardaki imzanın ne anlama geldiğini ve bize nasıl ulaşacağını öğren.",
  path: "/hakkimizda",
});

const about = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: "https://ugavole.com/hakkimizda",
  name: "Ugavole hakkında",
  mainEntity: {
    "@type": "Organization",
    "@id": "https://ugavole.com/hakkimizda#yayinci",
    name: "Ugavole",
    url: "https://ugavole.com/",
    publishingPrinciples: "https://ugavole.com/yayin-ilkeleri",
    correctionsPolicy: "https://ugavole.com/yayin-ilkeleri#duzeltmeler",
    sameAs: Object.values(socialProfiles).map((profile) => profile.url).filter(Boolean),
  },
};

export default function HakkimizdaPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(about) }} />
      <header className="mb-8 flex items-center gap-4 border-b border-ugavole-border pb-6">
        <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-ugavole-yellow text-black">
          <UgavoleMark size={42} />
        </span>
        <h1 className="font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">
          Ugavole hakkında
        </h1>
      </header>

      <div className="editorial-prose">
        <p>
          Mağusa’dan Lefkoşa’ya trenle gidilen günlerden kalma sarı bir bilet var.
          Numarası 92932. Biletin fotoğrafını ve yol üzerindeki durakları{" "}
          <Link href="/haber/kibris-demiryolu-duraklari-haritasi">Kıbrıs Demiryolu haritamızda</Link>{" "}
          bulabilirsin. Adaya uçakla geldiysen ve şimdi Lefkoşa’ya nasıl gideceğini merak ediyorsan,{" "}
          <Link href="/haber/ercan-havalimani-otobus-saatleri-kibhas">Ercan servis rehberine</Link> bak.
        </p>
        <p>
          Ugavole, Kıbrıs’ta gündelik hayatı, kültürü ve yerel haberleri Türkçe anlatan bir dijital yayın.
          Adanın geçmişini merak edenlere de bir sonraki otobüse yetişmeye çalışanlara da yazıyoruz.
        </p>

        <h2 id="yayinci" className="scroll-mt-24">Yazıları kim hazırlıyor?</h2>
        <p>
          “Ugavole Editörleri” ve “ugavole” yayının ortak imzaları. Bir haberde bu imzayı gördüğünde
          kaynaklarını metindeki bağlantılardan veya yazının sonundaki kaynak bölümünden inceleyebilirsin.
          Haber taramasında, yazımda ve temsili kapaklarda yapay zekâdan da yararlanıyoruz.
          Yayın sorumluluğu Ugavole’ye ait.
        </p>
        <p>
          <Link href="/yayin-ilkeleri">Yayın ilkelerimizde</Link> bir duyuruyu nasıl kontrol ettiğimizi,
          haberle yorumu nasıl ayırdığımızı ve hata bildirimlerini nasıl ele aldığımızı anlatıyoruz.
        </p>

        <h2>Adada neler oluyor?</h2>
        <p>
          <Link href="/etkinlikler">Etkinlik takviminde</Link> konserleri ve şenlikleri bölgeye göre
          bulabilir, programı düzenleyenin duyurusuna gidebilirsin. Karttaki kontrol tarihi,
          o programa en son ne zaman baktığımızı gösterir. Yola çıkmadan önce düzenleyenin
          son açıklamasına da göz at.
        </p>
        <p>
          Bir kelime aklına takıldıysa <Link href="/sozluk">Kıbrıslıca Sözlük</Link>’te ara.
          Örneğin <Link href="/sozluk/guello">guello</Link> maddesinde kelimenin anlamının
          yanında, birine böyle seslenmenin nasıl karşılanabileceğini de okuyabilirsin.
        </p>
        <p>
          Bir haberde hata gördüysen veya yaşadığın yerden bir hikâye önermek istiyorsan{" "}
          <Link href="/iletisim">bize ulaş</Link>.
        </p>
      </div>
    </article>
  );
}
