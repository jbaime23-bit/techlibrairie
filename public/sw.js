// public/sw.js
// Service worker minimal de TechLibrairie : il rend le site installable sur Android et affiche un message clair
// quand le téléphone n'a pas de réseau. Il ne met RIEN en cache : les pages privées (compte, commandes,
// administration) ne sont jamais conservées sur l'appareil.

const OFFLINE_HTML = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hors connexion | TechLibrairie</title>
  <style>
    body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: #f8fafc; color: #0f172a; }
    main { max-width: 22rem; padding: 2rem; text-align: center; }
    h1 { font-size: 1.4rem; margin: 0 0 .75rem; }
    p { color: #475569; line-height: 1.5; margin: 0 0 1.5rem; }
    button { background: #4f46e5; color: #fff; border: 0; border-radius: .75rem; padding: .75rem 1.5rem;
      font-size: 1rem; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>Vous êtes hors connexion</h1>
    <p>TechLibrairie a besoin d'internet pour s'afficher. Vérifiez votre connexion, puis réessayez.</p>
    <button type="button" onclick="location.reload()">Réessayer</button>
  </main>
</body>
</html>`;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Seules les navigations (ouverture d'une page) sont interceptées, pour afficher le message hors connexion.
// Les images, scripts et téléchargements de PDF passent directement par le réseau.
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.mode !== "navigate") return;

  event.respondWith(
    fetch(request).catch(
      () =>
        new Response(OFFLINE_HTML, {
          status: 503,
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
        })
    )
  );
});
