// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-b3f7796877";
const CORE = ["./", "./index.html", "./start.js?v=b3f7796877",
  "./s00.js?v=b3f7796877", "./s01.js?v=b3f7796877", "./s02.js?v=b3f7796877", "./s03.js?v=b3f7796877", "./s04.js?v=b3f7796877", "./s05.js?v=b3f7796877", "./s06.js?v=b3f7796877", "./s07.js?v=b3f7796877", "./s08.js?v=b3f7796877", "./s09.js?v=b3f7796877", "./s10.js?v=b3f7796877", "./s11.js?v=b3f7796877", "./s12.js?v=b3f7796877", "./s13.js?v=b3f7796877", "./s14.js?v=b3f7796877", "./s15.js?v=b3f7796877", "./s16.js?v=b3f7796877", "./s17.js?v=b3f7796877", "./s18.js?v=b3f7796877", "./s19.js?v=b3f7796877", "./s20.js?v=b3f7796877", "./s21.js?v=b3f7796877", "./s22.js?v=b3f7796877", "./s23.js?v=b3f7796877", "./s24.js?v=b3f7796877", "./s25.js?v=b3f7796877", "./s26.js?v=b3f7796877", "./s27.js?v=b3f7796877", "./s28.js?v=b3f7796877", "./s29.js?v=b3f7796877", "./s30.js?v=b3f7796877", "./s31.js?v=b3f7796877", "./s32.js?v=b3f7796877", "./s33.js?v=b3f7796877", "./s34.js?v=b3f7796877", "./s35.js?v=b3f7796877", "./s36.js?v=b3f7796877", "./s37.js?v=b3f7796877", "./s38.js?v=b3f7796877", "./s39.js?v=b3f7796877", "./s40.js?v=b3f7796877", "./s41.js?v=b3f7796877", "./s42.js?v=b3f7796877", "./s43.js?v=b3f7796877", "./s44.js?v=b3f7796877", "./s45.js?v=b3f7796877", "./s46.js?v=b3f7796877", "./s47.js?v=b3f7796877", "./s48.js?v=b3f7796877", "./s49.js?v=b3f7796877", "./s50.js?v=b3f7796877", "./s51.js?v=b3f7796877", "./s52.js?v=b3f7796877", "./s53.js?v=b3f7796877", "./s54.js?v=b3f7796877", "./s55.js?v=b3f7796877", "./s56.js?v=b3f7796877", "./s57.js?v=b3f7796877", "./s58.js?v=b3f7796877", "./s59.js?v=b3f7796877", "./s60.js?v=b3f7796877", "./s61.js?v=b3f7796877", "./s62.js?v=b3f7796877", "./s63.js?v=b3f7796877", "./s64.js?v=b3f7796877", "./s65.js?v=b3f7796877", "./s66.js?v=b3f7796877", "./s67.js?v=b3f7796877", "./s68.js?v=b3f7796877", "./s69.js?v=b3f7796877", "./s70.js?v=b3f7796877", "./s71.js?v=b3f7796877", "./s72.js?v=b3f7796877", "./s73.js?v=b3f7796877", "./s74.js?v=b3f7796877", "./s75.js?v=b3f7796877", "./s76.js?v=b3f7796877", "./s77.js?v=b3f7796877", "./s78.js?v=b3f7796877", "./s79.js?v=b3f7796877", "./s80.js?v=b3f7796877", "./s81.js?v=b3f7796877", "./s82.js?v=b3f7796877", "./s83.js?v=b3f7796877", "./s84.js?v=b3f7796877", "./s85.js?v=b3f7796877", "./s86.js?v=b3f7796877", "./s87.js?v=b3f7796877", "./s88.js?v=b3f7796877", "./s89.js?v=b3f7796877", "./s90.js?v=b3f7796877", "./s91.js?v=b3f7796877", "./s92.js?v=b3f7796877", "./s93.js?v=b3f7796877", "./s94.js?v=b3f7796877", "./s95.js?v=b3f7796877", "./s96.js?v=b3f7796877", "./s97.js?v=b3f7796877", "./s98.js?v=b3f7796877", "./s99.js?v=b3f7796877", "./s100.js?v=b3f7796877", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
