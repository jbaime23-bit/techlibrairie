// src/app/manifest.ts
// Manifeste de l'application installable (servi à /manifest.webmanifest et déclaré automatiquement dans le <head>).
// Les icônes sont générées par le site (voir src/app/pwa-icon/[size]/route.tsx) ; pour utiliser vos propres
// images, déposez-les dans public/ (icon-192.png, icon-512.png) et remplacez les trois adresses ci-dessous.

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "TechLibrairie",
    short_name: "TechLibrairie",
    description:
      "Maison d'édition numérique et boutique de livres et guides techniques en PDF.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    lang: "fr",
    icons: [
      { src: "/pwa-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512?maskable=1", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
