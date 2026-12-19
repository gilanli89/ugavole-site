import Link from "next/link";
import { connection } from "next/server";
import UGCForm from "@/components/news/UGCForm";
import { buildMetadata } from "@/lib/seo";
import ContactChannels from "../iletisim/ContactChannels";

export const metadata = buildMetadata({
  title: "Haber ve etkinlik öner",
  description: "Kıbrıs’tan haber, etkinlik ve yerel hikâye önerilerini Ugavole’ye ilet. Bir duyuruyu doğrulamak için gereken bilgileri ve örnek mesajı gör.",
  path: "/haber-yukle",
});

async function canAcceptSubmissions() {
  if (
    process.env.NEXT_PUBLIC_UGC_SUBMISSIONS_ENABLED !== "true" ||
    !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  ) return false;

  // The protected intake API may be disabled at runtime, independently of the public build.
  await connection();
  return process.env.UGC_SUBMISSIONS_ENABLED === "true" &&
    Boolean(process.env.TURNSTILE_EXPECTED_HOSTNAME?.trim()) &&
    (process.env.TURNSTILE_SECRET_KEY?.length ?? 0) >= 20 &&
    (process.env.UGC_RATE_LIMIT_SECRET?.length ?? 0) >= 32 &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export default async function HaberYuklePage() {
  const showForm = await canAcceptSubmissions();
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="font-editorial text-4xl font-bold tracking-tight text-ugavole-text sm:text-5xl">
        Ugavole’ye haber öner
      </h1>
      <p className="mt-4 text-lg leading-8 text-ugavole-body">
        Mahallende yeni bir pazar mı kuruluyor? Köyündeki festivalin yeri mi değişti?
        Bize birkaç cümleyle anlat. Hazır bir haber yazmana gerek yok.
      </p>

      <section className="my-8 border-l-4 border-ugavole-yellow pl-5">
        <h2 className="text-xl font-extrabold text-ugavole-text">Önerine neleri eklemelisin?</h2>
        <ul className="mt-3 list-disc space-y-3 pl-5 leading-7 text-ugavole-body">
          <li>Olayın geçtiği ilçeyi, köyü veya mahalleyi ve tarihi yaz. Bizzat gördüğünle başkasından duyduğunu ayır.</li>
          <li>Bir etkinlik için mekânı, düzenleyeni ve güncel program bağlantısını ekle. Kapı açılışıyla konser saati farklıysa ikisini de belirt.</li>
          <li>Bir duyuru değiştiyse ilk ilanı ve güncel açıklamayı birlikte gönder. İkisini karşılaştırmak hangi bilginin değiştiğini anlamamızı sağlar.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-ugavole-border bg-ugavole-surface p-5">
        <h2 className="font-bold text-ugavole-text">Kopyalayıp doldurabileceğin bir örnek</h2>
        <p className="mt-2 leading-7 text-ugavole-body">
          [Düzenleyen kurum], [etkinlik adı] için yeni bir tarih açıkladı.
          Yeni tarih [gün, ay, yıl]. Başlangıç saati [saat]. Yer [mekân, ilçe].
          İlk duyuru [bağlantı], güncel program [bağlantı].
        </p>
      </section>

      <h2 className="mt-9 font-editorial text-3xl font-bold tracking-tight text-ugavole-text">Önerini nasıl iletebilirsin?</h2>
      <p className="mt-3 leading-7 text-ugavole-body">
        Yalnızca paylaşma hakkın olan materyalleri gönder. Özel yazışmaları, kimlikleri,
        telefon numaralarını ve açık ev adreslerini ekleme. Öneriler{" "}
        <Link href="/yayin-ilkeleri" className="font-semibold underline underline-offset-4">yayın ilkelerimize</Link>{" "}
        göre incelenir. Bir haberdeki hata için{" "}
        <Link href="/iletisim#duzeltme" className="font-semibold underline underline-offset-4">düzeltme isteği ilet</Link>.
      </p>

      {showForm ? (
        <div className="mt-6 rounded-2xl border border-ugavole-border bg-ugavole-surface p-5 sm:p-7">
          <UGCForm />
        </div>
      ) : (
        <>
          <p className="mt-4 leading-7 text-ugavole-body">
            Instagram veya Facebook profilimizi açıp önerini özel mesajla iletebilirsin.
            Mesaj göndermek için ilgili platformda oturum açman gerekebilir.
          </p>
          <ContactChannels />
        </>
      )}
    </div>
  );
}
