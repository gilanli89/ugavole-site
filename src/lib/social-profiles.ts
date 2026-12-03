function publicProfileUrl(value: string | undefined, domain: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    const matchesPlatform = url.hostname === domain || url.hostname === `www.${domain}`;
    return url.protocol === "https:" && matchesPlatform && !url.username && !url.password && !url.port && url.pathname !== "/"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

// The channel's public About links point to these Facebook and Instagram profiles.
export const socialProfiles = {
  facebook: {
    label: "Facebook",
    url: publicProfileUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL, "facebook.com") ?? "https://www.facebook.com/ugavole",
    handle: process.env.NEXT_PUBLIC_FACEBOOK_HANDLE?.trim() || "@ugavole",
  },
  instagram: {
    label: "Instagram",
    url: publicProfileUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL, "instagram.com") ?? "https://www.instagram.com/ugavole.cyp/",
    handle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE?.trim() || "@ugavole.cyp",
  },
  youtube: {
    label: "YouTube",
    url: publicProfileUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL, "youtube.com") ?? "https://www.youtube.com/@uGavoleKbrs",
    handle: process.env.NEXT_PUBLIC_YOUTUBE_HANDLE?.trim() || "@uGavoleKbrs",
  },
  x: {
    label: "X (Twitter)",
    url: publicProfileUrl(process.env.NEXT_PUBLIC_X_URL, "x.com"),
    handle: process.env.NEXT_PUBLIC_X_HANDLE?.trim() || "X",
  },
  tiktok: {
    label: "TikTok",
    url: "https://www.tiktok.com/@ugavole.cyp",
    handle: "@ugavole.cyp",
  },
} as const;

export type SocialProfileId = keyof typeof socialProfiles;
