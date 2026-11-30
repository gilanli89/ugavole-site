"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cyprusDay } from "@/lib/guncel";

type FeedState<T> = { url: string; data: T | null; failed: boolean };

export function useCurrentFeed<T>(url: string, seconds: number, daily = false) {
  const [state, setState] = useState<FeedState<T> | null>(null);
  const reload = useRef<() => Promise<void>>(async () => undefined);

  useEffect(() => {
    let request: AbortController | undefined;
    let lastAttempt = 0;
    let lastDay = daily ? cyprusDay() : undefined;

    async function fetchLatest() {
      if (request) return;
      request = new AbortController();
      const { signal } = request;
      lastAttempt = Date.now();
      lastDay = daily ? cyprusDay() : undefined;
      try {
        const response = await fetch(url, { signal, cache: "no-store" });
        if (!response.ok) throw new Error(`Feed ${response.status}`);
        const data: T = await response.json();
        if (!signal.aborted) setState({ url, data, failed: false });
      } catch {
        if (!signal.aborted) {
          setState((previous) => ({
            url,
            data: !daily && previous?.url === url ? previous.data : null,
            failed: true,
          }));
        }
      } finally {
        request = undefined;
      }
    }

    function check() {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastAttempt >= seconds * 1_000 || (daily && cyprusDay() !== lastDay)) {
        void fetchLatest();
      }
    }

    reload.current = fetchLatest;
    void fetchLatest();
    const interval = window.setInterval(check, Math.min(seconds, 60) * 1_000);
    document.addEventListener("visibilitychange", check);
    return () => {
      request?.abort();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", check);
    };
  }, [daily, seconds, url]);

  const refresh = useCallback(() => reload.current(), []);

  return {
    data: state?.url === url ? state.data : null,
    failed: state?.url === url && state.failed,
    loading: state?.url !== url,
    refresh,
  };
}
