"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEngagement } from "@/lib/analytics/client";

type Props = Pick<ComponentProps<typeof Link>, "children" | "className"> & { href: string };

export default function ArticleContinuationLink({ href, children, className }: Props) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={className}
      onClick={() => trackEngagement("related_content_click", { placement: "article_related", destination: href })}
    >
      {children}
    </Link>
  );
}
