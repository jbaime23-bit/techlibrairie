// src/app/pwa-icon/[size]/route.tsx
// Icônes de l'application (PNG 192 et 512 pixels) : le « T » du logo TechLibrairie sur un fond dégradé.
// ?maskable=1 : version pleine page avec marge de sécurité, pour les formes d'icônes d'Android.

import { ImageResponse } from "next/og";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size } = await params;
  const px = size === "192" ? 192 : size === "512" ? 512 : null;

  if (px === null) {
    return new Response("Introuvable", { status: 404 });
  }

  const maskable = new URL(request.url).searchParams.get("maskable") === "1";
  const glyph = Math.round(px * (maskable ? 0.4 : 0.5));
  const radius = Math.round(glyph * 0.07);

  return new ImageResponse(
    (
      <div
        style={{
          width: px,
          height: px,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #d946ef 100%)",
          borderRadius: maskable ? 0 : Math.round(px * 0.22),
        }}
      >
        <div
          style={{
            width: glyph,
            height: glyph,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: glyph,
              height: Math.round(glyph * 0.22),
              background: "#ffffff",
              borderRadius: radius,
            }}
          />
          <div
            style={{
              width: Math.round(glyph * 0.26),
              height: Math.round(glyph * 0.78),
              background: "#ffffff",
              borderRadius: radius,
            }}
          />
        </div>
      </div>
    ),
    { width: px, height: px }
  );
}
