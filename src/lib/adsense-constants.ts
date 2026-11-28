// src/lib/adsense-constants.ts
// Constantes Google AdSense, utilisables côté navigateur comme côté serveur.

export const ADSENSE_CLIENT = "ca-pub-3883537883013867";

export const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

// true : le script n'est chargé qu'après le « Accepter » du bandeau de cookies (conforme à la politique de
// confidentialité du site). false : il est chargé pour tous les visiteurs, administrateurs exceptés.
export const ADSENSE_REQUIRES_CONSENT = true;

// Pages où le script n'est jamais chargé : pages privées, de connexion et de paiement (leur politique de
// sécurité interdit d'ailleurs tout script tiers), sans contenu éditorial.
const SKIPPED_EXACT = [
  "/connexion",
  "/inscription",
  "/mot-de-passe-oublie",
  "/reinitialiser-mot-de-passe",
  "/verifier-email",
  "/initialisation",
  "/profil",
  "/panier",
  "/paiement",
];

const SKIPPED_PREFIXES = [
  "/admin",
  "/acheteur",
  "/support",
  "/vendeur",
  "/favoris",
  "/commander-imprime",
  "/edition/connexion",
  "/edition/inscription",
  "/edition/deposer",
  "/edition/espace",
  "/edition/contrat",
  "/edition/droits",
  "/boutique/acheteur",
  "/boutique/vendeur",
];

/** Vrai si le script AdSense peut être chargé sur cette page. */
export function isAdSenseAllowedOn(pathname: string): boolean {
  if (SKIPPED_EXACT.includes(pathname)) return false;

  return !SKIPPED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
