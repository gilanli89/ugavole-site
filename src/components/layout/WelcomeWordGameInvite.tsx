"use client";

import { ArrowRight, Puzzle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useConsent } from "@/components/privacy/ConsentProvider";
import { trackEngagement } from "@/lib/analytics/client";

const GAME_URL = "/quiz/kibrislica";
const INVITE_STORAGE_KEY = "ugavole_word_game_invite_seen";
const INVITE_DELAY_MS = 8000;
const EXCLUDED_PATHS = [
  "/admin",
  "/hakkimizda",
  "/yayin-ilkeleri",
  "/harita",
  "/iletisim",
  "/gun-batimi",
  "/links",
  "/haberler",
  "/guncel",
  "/cerez-politikasi",
  "/giris",
  "/gizlilik",
  "/haber-yukle",
  "/kullanim-kosullari",
  "/mfa",
  "/oyunlar",
  "/quiz",
  "/sozluk",
  "/videolar",
];

function showFirstInvite(): boolean {
  try {
    if (localStorage.getItem(INVITE_STORAGE_KEY)) return false;
    localStorage.setItem(INVITE_STORAGE_KEY, "1");
    return true;
  } catch {
    // Without storage, repeating the popup on every visit would interrupt reading.
    return false;
  }
}

function WordGameInvite() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    function scheduleInvite() {
      window.clearTimeout(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        if (!showFirstInvite()) return;
        setVisible(true);
        trackEngagement("word_game_invite_view", { placement: "welcome_popup" });
      }, INVITE_DELAY_MS);
    }

    scheduleInvite();
    document.addEventListener("visibilitychange", scheduleInvite);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", scheduleInvite);
    };
  }, []);

  const dismiss = useCallback(() => {
    setVisible(false);
    trackEngagement("word_game_invite_dismiss", { placement: "welcome_popup" });
  }, []);

  useEffect(() => {
    if (!visible) return;

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) dismiss();
    }

    window.addEventListener("keydown", dismissOnEscape);
    return () => window.removeEventListener("keydown", dismissOnEscape);
  }, [dismiss, visible]);

  return (
    <>
      <span role="status" className="sr-only">
        {visible && "Kıbrıslıca kelime oyunu daveti açıldı."}
      </span>
      {visible && (
        <aside
          aria-labelledby="word-game-invite-title"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-sm rounded-2xl border border-ugavole-border bg-ugavole-surface p-4 shadow-2xl sm:left-auto sm:right-5 sm:mx-0"
        >
          <div className="flex items-start gap-3 pr-8">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ugavole-yellow text-black">
              <Puzzle aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 id="word-game-invite-title" className="font-black leading-snug text-ugavole-text">
                Kıbrıslıca kelime oyunu oynayalım mı?
              </h2>
              <p className="mt-1 text-sm leading-5 text-ugavole-muted">
                15 kelimenin anlamını tahmin et.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Oyun davetini kapat"
            onClick={dismiss}
            className="absolute right-1.5 top-1.5 grid size-11 place-items-center rounded-full text-ugavole-muted hover:bg-ugavole-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-text"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              href={GAME_URL}
              onClick={() => {
                setVisible(false);
                trackEngagement("word_game_invite_click", { placement: "welcome_popup" });
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-ugavole-yellow px-4 text-sm font-extrabold text-black hover:bg-ugavole-yellow-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-text"
            >
              Kelime oyununu oyna <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="min-h-11 rounded-xl px-3 text-sm font-bold text-ugavole-text hover:bg-ugavole-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-text"
            >
              Şimdi değil
            </button>
          </div>
        </aside>
      )}
    </>
  );
}

export default function WelcomeWordGameInvite() {
  const pathname = usePathname();
  const consent = useConsent();
  const excluded = EXCLUDED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (consent === null || excluded || pathname.startsWith("/liste/cukur-rallisi")) return null;
  return <WordGameInvite key={pathname} />;
}
