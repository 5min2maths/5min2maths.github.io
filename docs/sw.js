// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-6bad830a31";
const CORE = ["./", "./index.html", "./start.js?v=6bad830a31",
  "./s00.js?v=6bad830a31", "./s01.js?v=6bad830a31", "./s02.js?v=6bad830a31", "./s03.js?v=6bad830a31", "./s04.js?v=6bad830a31", "./s05.js?v=6bad830a31", "./s06.js?v=6bad830a31", "./s07.js?v=6bad830a31", "./s08.js?v=6bad830a31", "./s09.js?v=6bad830a31", "./s10.js?v=6bad830a31", "./s11.js?v=6bad830a31", "./s12.js?v=6bad830a31", "./s13.js?v=6bad830a31", "./s14.js?v=6bad830a31", "./s15.js?v=6bad830a31", "./s16.js?v=6bad830a31", "./s17.js?v=6bad830a31", "./s18.js?v=6bad830a31", "./s19.js?v=6bad830a31", "./s20.js?v=6bad830a31", "./s21.js?v=6bad830a31", "./s22.js?v=6bad830a31", "./s23.js?v=6bad830a31", "./s24.js?v=6bad830a31", "./s25.js?v=6bad830a31", "./s26.js?v=6bad830a31", "./s27.js?v=6bad830a31", "./s28.js?v=6bad830a31", "./s29.js?v=6bad830a31", "./s30.js?v=6bad830a31", "./s31.js?v=6bad830a31", "./s32.js?v=6bad830a31", "./s33.js?v=6bad830a31", "./s34.js?v=6bad830a31", "./s35.js?v=6bad830a31", "./s36.js?v=6bad830a31", "./s37.js?v=6bad830a31", "./s38.js?v=6bad830a31", "./s39.js?v=6bad830a31", "./s40.js?v=6bad830a31", "./s41.js?v=6bad830a31", "./s42.js?v=6bad830a31", "./s43.js?v=6bad830a31", "./s44.js?v=6bad830a31", "./s45.js?v=6bad830a31", "./s46.js?v=6bad830a31", "./s47.js?v=6bad830a31", "./s48.js?v=6bad830a31", "./s49.js?v=6bad830a31", "./s50.js?v=6bad830a31", "./s51.js?v=6bad830a31", "./s52.js?v=6bad830a31", "./s53.js?v=6bad830a31", "./s54.js?v=6bad830a31", "./s55.js?v=6bad830a31", "./s56.js?v=6bad830a31", "./s57.js?v=6bad830a31", "./s58.js?v=6bad830a31", "./s59.js?v=6bad830a31", "./s60.js?v=6bad830a31", "./s61.js?v=6bad830a31", "./s62.js?v=6bad830a31", "./s63.js?v=6bad830a31", "./s64.js?v=6bad830a31", "./s65.js?v=6bad830a31", "./s66.js?v=6bad830a31", "./s67.js?v=6bad830a31", "./s68.js?v=6bad830a31", "./s69.js?v=6bad830a31", "./s70.js?v=6bad830a31", "./s71.js?v=6bad830a31", "./s72.js?v=6bad830a31", "./s73.js?v=6bad830a31", "./s74.js?v=6bad830a31", "./s75.js?v=6bad830a31", "./s76.js?v=6bad830a31", "./s77.js?v=6bad830a31", "./s78.js?v=6bad830a31", "./s79.js?v=6bad830a31", "./s80.js?v=6bad830a31", "./s81.js?v=6bad830a31", "./s82.js?v=6bad830a31", "./s83.js?v=6bad830a31", "./s84.js?v=6bad830a31", "./s85.js?v=6bad830a31", "./s86.js?v=6bad830a31", "./s87.js?v=6bad830a31", "./s88.js?v=6bad830a31", "./s89.js?v=6bad830a31", "./s90.js?v=6bad830a31", "./s91.js?v=6bad830a31", "./s92.js?v=6bad830a31", "./s93.js?v=6bad830a31", "./s94.js?v=6bad830a31", "./s95.js?v=6bad830a31", "./s96.js?v=6bad830a31", "./s97.js?v=6bad830a31", "./s98.js?v=6bad830a31", "./s99.js?v=6bad830a31", "./s100.js?v=6bad830a31", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
