// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-b4be0b345c";
const CORE = ["./", "./index.html", "./start.js?v=b4be0b345c",
  "./s00.js?v=b4be0b345c", "./s01.js?v=b4be0b345c", "./s02.js?v=b4be0b345c", "./s03.js?v=b4be0b345c", "./s04.js?v=b4be0b345c", "./s05.js?v=b4be0b345c", "./s06.js?v=b4be0b345c", "./s07.js?v=b4be0b345c", "./s08.js?v=b4be0b345c", "./s09.js?v=b4be0b345c", "./s10.js?v=b4be0b345c", "./s11.js?v=b4be0b345c", "./s12.js?v=b4be0b345c", "./s13.js?v=b4be0b345c", "./s14.js?v=b4be0b345c", "./s15.js?v=b4be0b345c", "./s16.js?v=b4be0b345c", "./s17.js?v=b4be0b345c", "./s18.js?v=b4be0b345c", "./s19.js?v=b4be0b345c", "./s20.js?v=b4be0b345c", "./s21.js?v=b4be0b345c", "./s22.js?v=b4be0b345c", "./s23.js?v=b4be0b345c", "./s24.js?v=b4be0b345c", "./s25.js?v=b4be0b345c", "./s26.js?v=b4be0b345c", "./s27.js?v=b4be0b345c", "./s28.js?v=b4be0b345c", "./s29.js?v=b4be0b345c", "./s30.js?v=b4be0b345c", "./s31.js?v=b4be0b345c", "./s32.js?v=b4be0b345c", "./s33.js?v=b4be0b345c", "./s34.js?v=b4be0b345c", "./s35.js?v=b4be0b345c", "./s36.js?v=b4be0b345c", "./s37.js?v=b4be0b345c", "./s38.js?v=b4be0b345c", "./s39.js?v=b4be0b345c", "./s40.js?v=b4be0b345c", "./s41.js?v=b4be0b345c", "./s42.js?v=b4be0b345c", "./s43.js?v=b4be0b345c", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
  /* 24.11 : MathJax et polices hébergés avec l'app (docs/vendor/, plus de Cloudflare ni de Google Fonts) */
  "./vendor/mathjax/tex-svg.js", "./vendor/fonts/atkinson-400.woff2", "./vendor/fonts/atkinson-700.woff2",
  "./vendor/fonts/bricolage-var.woff2", "./vendor/fonts/jetbrainsmono-var.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || req.url.includes("script.google.com")) return;
  if (req.mode === "navigate") {
    const net = fetch(req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); } return r; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match("./index.html").then((hit) => {
      if (!hit) return net;
      // Réseau lent : la copie en cache après 3 s (la page du réseau, si elle arrive, servira à l'ouverture suivante).
      return Promise.race([net, new Promise((ok) => setTimeout(() => ok(hit), 3000))]).catch(() => hit);
    }));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })));
});
