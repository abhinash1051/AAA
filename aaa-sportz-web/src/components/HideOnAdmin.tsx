"use client";

import { usePathname } from "next/navigation";

/** Renders its children everywhere except the /admin area. */
export function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname.startsWith("/admin") ? null : <>{children}</>;
}
