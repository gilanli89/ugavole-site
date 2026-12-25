import type { NextConfig } from "next";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://*.googlesyndication.com https://*.doubleclick.net https://fundingchoicesmessages.google.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com",
  "frame-src https://www.youtube-nocookie.com https://challenges.cloudflare.com https://*.doubleclick.net https://*.googlesyndication.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Hostinger exposes the host CPU count, but caps available processes/threads.
    // Bound prerender workers to avoid EAGAIN/SIGABRT during page data collection.
    cpus: 2,
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    // External editorial/RSS URLs are rendered directly. The server must never
    // become an open image-fetch proxy for user-controlled hosts.
    unoptimized: true,
    dangerouslyAllowLocalIP: false,
    maximumRedirects: 0,
  },

  async redirects() {
    return [
      // www → non-www
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ugavole.com" }],
        destination: "https://ugavole.com/:path*",
        permanent: true,
      },
      {
        source: "/burclar",
        destination: "/guncel/burclar",
        permanent: true,
      },
      {
        source: "/hava-durumu",
        destination: "/guncel/hava-durumu",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
        ],
      },
    ];
  },
};

export default nextConfig;
