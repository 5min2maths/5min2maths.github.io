// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-c761caa50d";
const CORE = ["./", "./index.html", "./start.js?v=c761caa50d",
  "./s00.js?v=c761caa50d", "./s01.js?v=c761caa50d", "./s02.js?v=c761caa50d", "./s03.js?v=c761caa50d", "./s04.js?v=c761caa50d", "./s05.js?v=c761caa50d", "./s06.js?v=c761caa50d", "./s07.js?v=c761caa50d", "./s08.js?v=c761caa50d", "./s09.js?v=c761caa50d", "./s10.js?v=c761caa50d", "./s11.js?v=c761caa50d", "./s12.js?v=c761caa50d", "./s13.js?v=c761caa50d", "./s14.js?v=c761caa50d", "./s15.js?v=c761caa50d", "./s16.js?v=c761caa50d", "./s17.js?v=c761caa50d", "./s18.js?v=c761caa50d", "./s19.js?v=c761caa50d", "./s20.js?v=c761caa50d", "./s21.js?v=c761caa50d", "./s22.js?v=c761caa50d", "./s23.js?v=c761caa50d", "./s24.js?v=c761caa50d", "./s25.js?v=c761caa50d", "./s26.js?v=c761caa50d", "./s27.js?v=c761caa50d", "./s28.js?v=c761caa50d", "./s29.js?v=c761caa50d", "./s30.js?v=c761caa50d", "./s31.js?v=c761caa50d", "./s32.js?v=c761caa50d", "./s33.js?v=c761caa50d", "./s34.js?v=c761caa50d", "./s35.js?v=c761caa50d", "./s36.js?v=c761caa50d", "./s37.js?v=c761caa50d", "./s38.js?v=c761caa50d", "./s39.js?v=c761caa50d", "./s40.js?v=c761caa50d", "./s41.js?v=c761caa50d", "./s42.js?v=c761caa50d", "./s43.js?v=c761caa50d", "./s44.js?v=c761caa50d", "./s45.js?v=c761caa50d", "./s46.js?v=c761caa50d", "./s47.js?v=c761caa50d", "./s48.js?v=c761caa50d", "./s49.js?v=c761caa50d", "./s50.js?v=c761caa50d", "./s51.js?v=c761caa50d", "./s52.js?v=c761caa50d", "./s53.js?v=c761caa50d", "./s54.js?v=c761caa50d", "./s55.js?v=c761caa50d", "./s56.js?v=c761caa50d", "./s57.js?v=c761caa50d", "./s58.js?v=c761caa50d", "./s59.js?v=c761caa50d", "./s60.js?v=c761caa50d", "./s61.js?v=c761caa50d", "./s62.js?v=c761caa50d", "./s63.js?v=c761caa50d", "./s64.js?v=c761caa50d", "./s65.js?v=c761caa50d", "./s66.js?v=c761caa50d", "./s67.js?v=c761caa50d", "./s68.js?v=c761caa50d", "./s69.js?v=c761caa50d", "./s70.js?v=c761caa50d", "./s71.js?v=c761caa50d", "./s72.js?v=c761caa50d", "./s73.js?v=c761caa50d", "./s74.js?v=c761caa50d", "./s75.js?v=c761caa50d", "./s76.js?v=c761caa50d", "./s77.js?v=c761caa50d", "./s78.js?v=c761caa50d", "./s79.js?v=c761caa50d", "./s80.js?v=c761caa50d", "./s81.js?v=c761caa50d", "./s82.js?v=c761caa50d", "./s83.js?v=c761caa50d", "./s84.js?v=c761caa50d", "./s85.js?v=c761caa50d", "./s86.js?v=c761caa50d", "./s87.js?v=c761caa50d", "./s88.js?v=c761caa50d", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
