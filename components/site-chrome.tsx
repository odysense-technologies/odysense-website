"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide chrome (nav, consultation popup, footer) for normal pages. Client event pages under
 * /events/ run as full-screen kiosks at conferences, so they render without it. `hideOn` hides one piece on
 * more paths (the consultation popup on the internal /tools/ pages).
 */
export function SiteChrome({ children, hideOn = [] }: { children: ReactNode; hideOn?: string[] }) {
  const path = usePathname();
  if (path?.startsWith("/events/") || hideOn.some((p) => path?.startsWith(p))) return null;
  return <>{children}</>;
}
