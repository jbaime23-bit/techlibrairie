// src/lib/adsense.ts
// Décision, côté serveur, de charger ou non le script Google AdSense :
// - après le consentement du visiteur (sauf si ADSENSE_REQUIRES_CONSENT vaut false) ;
// - jamais pour un administrateur connecté (aucun clic accidentel sur ses propres annonces).

import { getSession } from "@/lib/auth";
import { ADSENSE_REQUIRES_CONSENT } from "@/lib/adsense-constants";

export async function adSenseEnabled(consent: string | null): Promise<boolean> {
  if (ADSENSE_REQUIRES_CONSENT && consent !== "granted") return false;

  try {
    const session = await getSession();
    if (session?.user?.role === "ADMIN") return false;
  } catch {
    // En cas de doute sur l'identité du visiteur, on ne charge rien.
    return false;
  }

  return true;
}
