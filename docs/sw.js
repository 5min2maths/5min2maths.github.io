// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-31e1567fd6";
const CORE = ["./", "./index.html", "./start.js?v=31e1567fd6",
  "./s00.js?v=31e1567fd6", "./s01.js?v=31e1567fd6", "./s02.js?v=31e1567fd6", "./s03.js?v=31e1567fd6", "./s04.js?v=31e1567fd6", "./s05.js?v=31e1567fd6", "./s06.js?v=31e1567fd6", "./s07.js?v=31e1567fd6", "./s08.js?v=31e1567fd6", "./s09.js?v=31e1567fd6", "./s10.js?v=31e1567fd6", "./s11.js?v=31e1567fd6", "./s12.js?v=31e1567fd6", "./s13.js?v=31e1567fd6", "./s14.js?v=31e1567fd6", "./s15.js?v=31e1567fd6", "./s16.js?v=31e1567fd6", "./s17.js?v=31e1567fd6", "./s18.js?v=31e1567fd6", "./s19.js?v=31e1567fd6", "./s20.js?v=31e1567fd6", "./s21.js?v=31e1567fd6", "./s22.js?v=31e1567fd6", "./s23.js?v=31e1567fd6", "./s24.js?v=31e1567fd6", "./s25.js?v=31e1567fd6", "./s26.js?v=31e1567fd6", "./s27.js?v=31e1567fd6", "./s28.js?v=31e1567fd6", "./s29.js?v=31e1567fd6", "./s30.js?v=31e1567fd6", "./s31.js?v=31e1567fd6", "./s32.js?v=31e1567fd6", "./s33.js?v=31e1567fd6", "./s34.js?v=31e1567fd6", "./s35.js?v=31e1567fd6", "./s36.js?v=31e1567fd6", "./s37.js?v=31e1567fd6", "./s38.js?v=31e1567fd6", "./s39.js?v=31e1567fd6", "./s40.js?v=31e1567fd6", "./s41.js?v=31e1567fd6", "./s42.js?v=31e1567fd6", "./s43.js?v=31e1567fd6", "./s44.js?v=31e1567fd6", "./s45.js?v=31e1567fd6", "./s46.js?v=31e1567fd6", "./s47.js?v=31e1567fd6", "./s48.js?v=31e1567fd6", "./s49.js?v=31e1567fd6", "./s50.js?v=31e1567fd6", "./s51.js?v=31e1567fd6", "./s52.js?v=31e1567fd6", "./s53.js?v=31e1567fd6", "./s54.js?v=31e1567fd6", "./s55.js?v=31e1567fd6", "./s56.js?v=31e1567fd6", "./s57.js?v=31e1567fd6", "./s58.js?v=31e1567fd6", "./s59.js?v=31e1567fd6", "./s60.js?v=31e1567fd6", "./s61.js?v=31e1567fd6", "./s62.js?v=31e1567fd6", "./s63.js?v=31e1567fd6", "./s64.js?v=31e1567fd6", "./s65.js?v=31e1567fd6", "./s66.js?v=31e1567fd6", "./s67.js?v=31e1567fd6", "./s68.js?v=31e1567fd6", "./s69.js?v=31e1567fd6", "./s70.js?v=31e1567fd6", "./s71.js?v=31e1567fd6", "./s72.js?v=31e1567fd6", "./s73.js?v=31e1567fd6", "./s74.js?v=31e1567fd6", "./s75.js?v=31e1567fd6", "./s76.js?v=31e1567fd6", "./s77.js?v=31e1567fd6", "./s78.js?v=31e1567fd6", "./s79.js?v=31e1567fd6", "./s80.js?v=31e1567fd6", "./s81.js?v=31e1567fd6", "./s82.js?v=31e1567fd6", "./s83.js?v=31e1567fd6", "./s84.js?v=31e1567fd6", "./s85.js?v=31e1567fd6", "./s86.js?v=31e1567fd6", "./s87.js?v=31e1567fd6", "./s88.js?v=31e1567fd6", "./s89.js?v=31e1567fd6", "./s90.js?v=31e1567fd6", "./s91.js?v=31e1567fd6", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
