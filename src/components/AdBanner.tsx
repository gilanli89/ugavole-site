"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT_ID, ADSENSE_ENABLED, ADSENSE_SLOTS } from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: { push: (request: Record<string, never>) => unknown };
  }
}

type Props = {
  className?: string;
  eligible?: boolean;
  placement?: keyof typeof ADSENSE_SLOTS;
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

  if (!slot) return null;

  return (
    <div data-ad-placement={placement} className={`min-w-0 [&:has(>ins[data-ad-status=unfilled])]:hidden ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive={placement === "article" ? "false" : "true"}
      />
    </div>
  );
}
