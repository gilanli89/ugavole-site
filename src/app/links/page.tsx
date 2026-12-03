import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import FollowUgavoleIcon from "@/components/layout/FollowUgavoleIcon";
import UgavoleMark from "@/components/ui/UgavoleMark";
import { buildMetadata } from "@/lib/seo";
import { socialProfiles } from "@/lib/social-profiles";

export const metadata: Metadata = buildMetadata({
  title: "Ugavole Bağlantıları",
  description: "Ugavole’nin web sitesi ve resmî Facebook, Instagram, YouTube, X ve TikTok hesapları tek yerde.",
  path: "/links",
});

const order = ["facebook", "instagram", "youtube", "x", "tiktok"] as const;
const row =
  "group flex min-h-[3.875rem] w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#F5C518] focus-visible:ring-offset-4 focus-visible:ring-offset-[#18150F] sm:px-4";

export default function LinksPage() {
  return (
    <section
      aria-labelledby="links-title"
      className="isolate flex min-h-dvh flex-col items-center bg-[#18150F] px-5 pb-48 pt-[max(1.75rem,env(safe-area-inset-top))] text-[#FFF8E7] sm:px-6 sm:pb-24 sm:pt-16"
      style={{
        backgroundImage: "radial-gradient(ellipse 30rem 21rem at 50% 0%, #3A2B13, transparent 100%)",
      }}
    >
      <div className="w-full max-w-[28rem]">
        <header className="mb-6 flex flex-col items-center text-center sm:mb-8">
          <span
            aria-hidden="true"
            className="mb-3 grid size-[4.25rem] place-items-center rounded-[1.4rem] border border-[#F9DA63] bg-[#F5C518] text-[#221A08] shadow-[0_9px_26px_#100D08AA] sm:size-20"
          >
            <UgavoleMark size={49} />
          </span>
          <h1 id="links-title" className="text-[2.75rem] font-black leading-none tracking-[-0.07em] sm:text-5xl">
            ugavole<span className="text-[#F5C518]">.</span>
          </h1>
          <p className="mt-2 text-sm font-semibold text-[#D8C7A5]">Kıbrıs’tan haberler, videolar ve adanın halleri.</p>
        </header>

        <nav aria-label="Ugavole’nin resmî bağlantıları">
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className={`${row} border-[#F5C518] bg-[#F5C518] text-[#241B08] hover:border-[#FFDF64] hover:bg-[#FFDF64]`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#201807] text-[#FFE477]">
                  <Globe2 aria-hidden="true" className="size-[1.1rem]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-black">Ugavole.com</span>
                  <span className="block text-xs font-bold text-[#554311]">Web sitesi</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>
            {order.map((id) => {
              const profile = socialProfiles[id];
              const href = profile.url ?? "https://x.com/ugavole";
              const handle = id === "x" && profile.handle === "X" ? "@ugavole" : profile.handle;
              return (
                <li key={id}>
                  <a
                    href={href}
                    rel="me"
                    className={`${row} border-[#57492D] bg-[#272117] text-[#FFF8E7] hover:border-[#BD9B53] hover:bg-[#352B19]`}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#3C301B] text-[#FFE08A]">
                      <FollowUgavoleIcon platform={id} className="size-[1.05rem]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-extrabold">{profile.label}</span>
                      <span className="block break-words text-xs font-semibold text-[#D8C7A5]">{handle}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#E3C66F]" />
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
