"use client";

import { usePathname } from "next/navigation";
import { socialProfiles } from "@/lib/social-profiles";
import FollowUgavoleIcon from "./FollowUgavoleIcon";

const channels = ["facebook", "instagram", "youtube"] as const;

export default function FollowUgavole() {
  const pathname = usePathname();
  const section = pathname.split("/")[1];
  if (["admin", "giris", "mfa", "sosyal-medya"].includes(section) ||
      pathname.startsWith("/quiz/") || pathname === "/liste/cukur-rallisi") {
    return null;
  }

  return (
    <nav aria-label="Ugavole’yi sosyal medyada takip et" className="bg-[#20201d] text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-3 px-2 sm:gap-x-5 sm:px-6">
        <span className="py-1 text-sm font-bold text-ugavole-yellow">Bizi takip et</span>
        <ul className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5">
          {channels.map((channel) => (
            <li key={channel}>
              <a
                href={socialProfiles[channel].url}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded px-0.5 text-sm font-semibold hover:text-ugavole-yellow focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ugavole-yellow"
              >
                <FollowUgavoleIcon platform={channel} className="hidden size-4 min-[380px]:block" />
                {socialProfiles[channel].label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
