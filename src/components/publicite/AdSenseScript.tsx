// src/components/publicite/AdSenseScript.tsx
// Script Google AdSense dans le <head>, chargé de façon asynchrone. React le déclare une seule fois, même si
// le composant est affiché plusieurs fois. Il n'est pas chargé sur les pages privées ni sur celles dont la
// politique de sécurité interdit les scripts tiers.
"use client";

import { usePathname } from "next/navigation";
import { ADSENSE_SRC, isAdSenseAllowedOn } from "@/lib/adsense-constants";

export function AdSenseScript({ enabled }: { enabled: boolean }) {
  const pathname = usePathname() ?? "/";

  if (!enabled || !isAdSenseAllowedOn(pathname)) return null;

  return <script async src={ADSENSE_SRC} crossOrigin="anonymous" />;
}
