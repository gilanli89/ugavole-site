"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function SiteChrome({
  before,
  children,
  after,
}: {
  before: ReactNode;
  children: ReactNode;
  after: ReactNode;
}) {
  // Social bio visitors go directly to their links without the regular navigation or game promotion.
  const linksOnly = usePathname() === "/links";

  return (
    <>
      {!linksOnly && before}
      <main className="min-h-screen">{children}</main>
      {!linksOnly && after}
    </>
  );
}
