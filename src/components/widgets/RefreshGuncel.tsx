"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { cyprusDay } from "@/lib/guncel";

export default function RefreshGuncel({ seconds, day }: { seconds: number; day?: string }) {
  const router = useRouter();

  useEffect(() => {
    let refreshedAt = Date.now();
    let refreshedDay = day;

    function check() {
      if (document.visibilityState !== "visible") return;
      const now = new Date();
      const localDay = day ? cyprusDay(now) : undefined;
      if (now.getTime() - refreshedAt < seconds * 1_000 && localDay === refreshedDay) return;
      refreshedAt = now.getTime();
      refreshedDay = localDay;
      router.refresh();
    }

    const interval = window.setInterval(check, Math.min(seconds, 60) * 1_000);
    document.addEventListener("visibilitychange", check);
    check();
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", check);
    };
  }, [day, router, seconds]);

  return null;
}
