import { ArrowUpRight } from "lucide-react";
import FollowUgavoleIcon from "@/components/layout/FollowUgavoleIcon";
import { socialProfiles } from "@/lib/social-profiles";

export default function ContactChannels() {
  return (
    <div className="my-5 grid gap-3 sm:grid-cols-2">
      {(["instagram", "facebook"] as const).map((platform) => {
        const profile = socialProfiles[platform];
        return (
          <a
            key={platform}
            href={profile.url}
            rel="me noopener noreferrer"
            target="_blank"
            className="flex items-center gap-3 rounded-2xl border border-ugavole-border bg-ugavole-surface p-4 text-ugavole-text transition-colors hover:border-ugavole-yellow-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark"
          >
            <FollowUgavoleIcon platform={platform} className="size-6 shrink-0" />
            <span className="min-w-0 break-words">
              <strong className="block">{profile.label}</strong>
              <span className="text-sm text-ugavole-body">{profile.handle}</span>
            </span>
            <ArrowUpRight aria-hidden="true" className="ml-auto size-5 shrink-0" />
            <span className="sr-only">Profili yeni sekmede aç</span>
          </a>
        );
      })}
    </div>
  );
}
