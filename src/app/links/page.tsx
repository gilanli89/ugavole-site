import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import FollowUgavoleIcon from "@/components/layout/FollowUgavoleIcon";
import UgavoleMark from "@/components/ui/UgavoleMark";
import { buildMetadata } from "@/lib/seo";
import { socialProfiles, type SocialProfileId } from "@/lib/social-profiles";
import styles from "./links.module.css";

export const metadata: Metadata = {
  ...buildMetadata({
  title: "Ugavole Bağlantıları",
  description: "Ugavole’nin web sitesi ve resmî Facebook, Instagram, YouTube, X ve TikTok hesapları tek yerde.",
  path: "/links",
  }),
  robots: { index: false, follow: true },
};

const order = ["facebook", "instagram", "youtube", "x", "tiktok"] as const;

function PlatformMark({ id }: { id: SocialProfileId }) {
  const notes = id === "tiktok";
  return (
    <span className={`${styles.iconTile} ${styles[id]}`} aria-hidden="true">
      {notes ? (
        <svg focusable="false" viewBox="-2 -2 28 28" className={styles.glyph}>
          {/* TikTok brand shape from Simple Icons, with the familiar offset marks. */}
          <defs>
            <path id="ugavole-tiktok-note" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
          </defs>
          <use href="#ugavole-tiktok-note" x="-1.15" y="-.75" fill="#25F4EE" />
          <use href="#ugavole-tiktok-note" x="1.15" y=".85" fill="#FE2C55" />
          <use href="#ugavole-tiktok-note" fill="#FFFFFF" />
        </svg>
      ) : (
        <FollowUgavoleIcon platform={id} className={styles.glyph} />
      )}
    </span>
  );
}

export default function LinksPage() {
  return (
    <section aria-labelledby="links-title" className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.masthead}>
          <div className={styles.heroCopy}>
            <h1 id="links-title" className={styles.wordmark}>
              ugavole<span>.</span>
            </h1>
            <p className={styles.tagline}>Kıbrıs’tan haberler, videolar ve adanın halleri.</p>
          </div>
          <div className={styles.stamp} aria-hidden="true">
            <UgavoleMark size={60} className={styles.donkey} />
          </div>
        </header>

        <nav aria-label="Ugavole’nin resmî bağlantıları">
          <Link href="/" className={styles.siteLink}>
            <span className={styles.siteTile}>
              <Globe2 aria-hidden="true" />
            </span>
            <span>
              <strong>Ugavole.com</strong>
              <span>Web sitesine git</span>
            </span>
            <ArrowRight aria-hidden="true" className={styles.siteArrow} />
          </Link>

          <h2 className={styles.socialTitle}>Sosyal medya</h2>
          <ul className={styles.socialList}>
            {order.map((id) => {
              const profile = socialProfiles[id];
              const href = profile.url ?? "https://x.com/ugavole";
              const handle = id === "x" && profile.handle === "X" ? "@ugavole" : profile.handle;
              return (
                <li key={id}>
                  <a href={href} rel="me" className={styles.socialLink}>
                    <PlatformMark id={id} />
                    <span className={styles.platformName}>{profile.label}</span>
                    <span className={styles.handle}>{handle}</span>
                    <ArrowUpRight aria-hidden="true" className={styles.outbound} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
