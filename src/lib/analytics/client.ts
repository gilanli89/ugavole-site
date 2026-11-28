export const GA_MEASUREMENT_ID = "G-X2NG67BW7Y";

export type AnalyticsConsent = "granted" | "denied" | null;

type EngagementEvent =
  | "related_content_click"
  | "word_game_invite_view"
  | "word_game_invite_click"
  | "word_game_invite_dismiss"
  | "word_game_start"
  | "word_game_complete";

type EngagementDetails = {
  placement: "article_related" | "welcome_popup" | "word_game" | "quiz_result" | "dictionary";
  destination?: string;
};

declare global {
  interface Window {
    gtag?: (
      command: "event",
      name: EngagementEvent,
      parameters: Record<string, string>,
    ) => void;
  }
}

export function readAnalyticsConsent(): AnalyticsConsent {
  if (typeof document === "undefined") return null;
  const consent = document.cookie.match(/(?:^|; )ugavole_consent=(granted|denied)(?:;|$)/);
  return (consent?.[1] as AnalyticsConsent) ?? null;
}

export function trackEngagement(event: EngagementEvent, details: EngagementDetails) {
  if (typeof window === "undefined" || readAnalyticsConsent() !== "granted") return;

  const parameters: Record<string, string> = {
    send_to: GA_MEASUREMENT_ID,
    placement: details.placement,
  };

  const path = details.destination?.split(/[?#]/, 1)[0];
  if (path && /^\/(?:haber\/[a-z0-9-]+|haberler|sozluk|quiz\/kibrislica)$/.test(path)) {
    parameters.link_url = path;
  }

  window.gtag?.("event", event, parameters);
}
