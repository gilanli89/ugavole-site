import Link from "next/link";
import { ConsentSettingsButton } from "@/components/privacy/ConsentProvider";
import Logo from "@/components/ui/Logo";
import { socialProfiles, type SocialProfileId } from "@/lib/social-profiles";
import FollowUgavoleIcon from "./FollowUgavoleIcon";

const platforms = Object.keys(socialProfiles) as SocialProfileId[];

export default function Footer() {
  return (
    <footer className="mt-20 border-t-[3px] border-ugavole-yellow bg-[#11110F] text-gray-400">
      <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Marka */}
          <div className="md:col-span-1">
            <Logo size="md" tone="inverse" className="mb-4" />
            <p className="mb-4 max-w-[220px] text-sm leading-relaxed text-gray-400">
              Adanın merak uyandıran hikâyeleri, keşifleri ve yerel gündemi.
            </p>
            <nav aria-label="Ugavole sosyal hesapları" className="flex flex-wrap gap-2">
              {platforms.map((platform) => {
                const { url, label } = socialProfiles[platform];
                if (!url) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`Ugavole’nin ${label} hesabı`}
                    title={label}
                    className="grid size-11 place-items-center rounded-full border border-white/20 text-white hover:border-ugavole-yellow hover:text-ugavole-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow"
                  >
                    <FollowUgavoleIcon platform={platform} className="size-5" />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Keşfet */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Keşfet</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/haberler" className="hover:text-ugavole-yellow transition-colors">Haberler</Link></li>
              <li><Link href="/etkinlikler" className="hover:text-ugavole-yellow transition-colors">Etkinlikler</Link></li>
              <li><Link href="/videolar" className="hover:text-ugavole-yellow transition-colors">Videolar</Link></li>
              <li><Link href="/sozluk" className="hover:text-ugavole-yellow transition-colors">Kıbrıslıca Sözlük</Link></li>
              <li><Link href="/oyunlar" className="hover:text-ugavole-yellow transition-colors">Oyunlar</Link></li>
              <li><Link href="/quiz" className="hover:text-ugavole-yellow transition-colors">Quiz</Link></li>
              <li><Link href="/gun-batimi" className="hover:text-ugavole-yellow transition-colors">Gün Batımı</Link></li>
              <li><Link href="/harita" className="hover:text-ugavole-yellow transition-colors">Kıbrıs rehber haritası</Link></li>
              <li><Link href="/haber-yukle" className="hover:text-ugavole-yellow transition-colors">Haber öner</Link></li>
              <li><Link href="/sosyal-medya" className="hover:text-ugavole-yellow transition-colors">Sosyal Medya</Link></li>
            </ul>
          </div>

          {/* Hizmetler */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Hizmetler</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/guncel/hava-durumu" className="hover:text-ugavole-yellow transition-colors">Hava Durumu</Link></li>
              <li><Link href="/guncel/doviz" className="hover:text-ugavole-yellow transition-colors">Döviz Kurları</Link></li>
              <li><Link href="/guncel/eczaneler" className="hover:text-ugavole-yellow transition-colors">Nöbetçi Eczaneler</Link></li>
              <li><Link href="/guncel/burclar" className="hover:text-ugavole-yellow transition-colors">Günlük Burç Yorumları</Link></li>
              <li><Link href="/spor" className="hover:text-ugavole-yellow transition-colors">Spor</Link></li>
              <li><Link href="/kategori/kultur" className="hover:text-ugavole-yellow transition-colors">Kültür</Link></li>
            </ul>
          </div>

          {/* Kurumsal */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Yayın ve iletişim</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/hakkimizda" className="hover:text-ugavole-yellow transition-colors">Hakkımızda</Link></li>
              <li><Link href="/yayin-ilkeleri" className="hover:text-ugavole-yellow transition-colors">Yayın ilkeleri</Link></li>
              <li><Link href="/iletisim" className="hover:text-ugavole-yellow transition-colors">İletişim</Link></li>
              <li><Link href="/iletisim#duzeltme" className="hover:text-ugavole-yellow transition-colors">Düzeltme iste</Link></li>
              <li><Link href="/gizlilik" className="hover:text-ugavole-yellow transition-colors">Gizlilik Politikası</Link></li>
              <li><Link href="/kullanim-kosullari" className="hover:text-ugavole-yellow transition-colors">Kullanım Koşulları</Link></li>
              <li><Link href="/cerez-politikasi" className="hover:text-ugavole-yellow transition-colors">Çerez Politikası</Link></li>
              <li id="cerez-tercihleri" className="scroll-mt-24"><ConsentSettingsButton /></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2A2A2A] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} ugavole. Tüm hakları saklıdır.</p>
          <Link href="/yayin-ilkeleri#yapay-zeka" className="hover:text-ugavole-yellow transition-colors">Yapay zekâ kullanımı</Link>
        </div>
      </div>
    </footer>
  );
}
