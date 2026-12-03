"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT_ID, ADSENSE_ENABLED, ADSENSE_SLOTS } from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: { push: (request: Record<string, never>) => unknown };
  }
}

type Placement = keyof typeof ADSENSE_SLOTS;

const HOUSE_PROMOS = {
  home: {
    href: "/etkinlikler",
    title: "Kıbrıs’ta bu hafta ne var?",
    summary: "Konserlerden köy şenliklerine, ada takvimine göz at.",
    cta: "Takvime bak",
  },
  article: {
    href: "/sozluk",
    title: "Kıbrıs Türkçesinden bir kelime öğren",
    summary: "Kıbrıs’ta duyduğun yerel sözleri ve anlamlarını keşfet.",
    cta: "Sözlüğü aç",
  },
  game: {
    href: "/quiz/kibrislica",
    title: "Kıbrıslıca bilgini sına",
    summary: "Ada kelimelerini ne kadar iyi biliyorsun?",
    cta: "Teste başla",
  },
  quiz: {
    href: "/oyunlar",
    title: "Bir de Ugavole oyunlarını dene",
    summary: "Testten sonra kısa bir oyun molası.",
    cta: "Oyunlara geç",
  },
} satisfies Record<Placement, { href: string; title: string; summary: string; cta: string }>;

type Props = {
  className?: string;
  eligible?: boolean;
  placement?: Placement;
};

export default function AdBanner({ className = "", eligible = false, placement }: Props) {
  const pushed = useRef(false);
  const slot = ADSENSE_ENABLED && eligible && placement ? ADSENSE_SLOTS[placement] : null;

  useEffect(() => {
    if (!slot || pushed.current) return;
    pushed.current = true;
    try {
      const pending: Record<string, never>[] = [];
      (window.adsbygoogle ??= pending).push({});
    } catch {
      // A blocked or unavailable ad must not interrupt the page.
    }
  }, [slot]);

  if (!eligible || !placement) return null;
  const promo = HOUSE_PROMOS[placement];
  const pendingHousePromo = slot
    ? "hidden group-has-[>ins[data-ad-status=unfilled]]/ad-slot:flex"
    : "flex";

  return (
    <div data-ad-placement={placement} className={`group/ad-slot min-w-0 ${className}`}>
      {slot ? <ins
        className="adsbygoogle data-[ad-status=unfilled]:hidden!"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive={placement === "article" ? "false" : "true"}
      /> : null}
      <aside
        data-house-promo={placement}
        className={`${pendingHousePromo} flex-col items-start gap-3 rounded-2xl border border-ugavole-border bg-ugavole-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between`}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ugavole-muted">
            Ugavole önerisi
          </p>
          <p className="mt-1 text-base font-extrabold leading-tight text-ugavole-text">{promo.title}</p>
          <p className="mt-1 text-sm text-ugavole-body">{promo.summary}</p>
        </div>
        <Link
          href={promo.href}
          prefetch={false}
          className="shrink-0 rounded-lg bg-ugavole-yellow px-3.5 py-2 text-sm font-bold text-neutral-950 hover:bg-ugavole-yellow-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
        >
          {promo.cta}
        </Link>
      </aside>
    </div>
  );
}
