// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-eacea575ad";
const CORE = ["./", "./index.html", "./start.js?v=eacea575ad",
  "./s00.js?v=eacea575ad", "./s01.js?v=eacea575ad", "./s02.js?v=eacea575ad", "./s03.js?v=eacea575ad", "./s04.js?v=eacea575ad", "./s05.js?v=eacea575ad", "./s06.js?v=eacea575ad", "./s07.js?v=eacea575ad", "./s08.js?v=eacea575ad", "./s09.js?v=eacea575ad", "./s10.js?v=eacea575ad", "./s11.js?v=eacea575ad", "./s12.js?v=eacea575ad", "./s13.js?v=eacea575ad", "./s14.js?v=eacea575ad", "./s15.js?v=eacea575ad", "./s16.js?v=eacea575ad", "./s17.js?v=eacea575ad", "./s18.js?v=eacea575ad", "./s19.js?v=eacea575ad", "./s20.js?v=eacea575ad", "./s21.js?v=eacea575ad", "./s22.js?v=eacea575ad", "./s23.js?v=eacea575ad", "./s24.js?v=eacea575ad", "./s25.js?v=eacea575ad", "./s26.js?v=eacea575ad", "./s27.js?v=eacea575ad", "./s28.js?v=eacea575ad", "./s29.js?v=eacea575ad", "./s30.js?v=eacea575ad", "./s31.js?v=eacea575ad", "./s32.js?v=eacea575ad", "./s33.js?v=eacea575ad", "./s34.js?v=eacea575ad", "./s35.js?v=eacea575ad", "./s36.js?v=eacea575ad", "./s37.js?v=eacea575ad", "./s38.js?v=eacea575ad", "./s39.js?v=eacea575ad", "./s40.js?v=eacea575ad", "./s41.js?v=eacea575ad", "./s42.js?v=eacea575ad", "./s43.js?v=eacea575ad", "./s44.js?v=eacea575ad", "./s45.js?v=eacea575ad", "./s46.js?v=eacea575ad", "./s47.js?v=eacea575ad", "./s48.js?v=eacea575ad", "./s49.js?v=eacea575ad", "./s50.js?v=eacea575ad", "./s51.js?v=eacea575ad", "./s52.js?v=eacea575ad", "./s53.js?v=eacea575ad", "./s54.js?v=eacea575ad", "./s55.js?v=eacea575ad", "./s56.js?v=eacea575ad", "./s57.js?v=eacea575ad", "./s58.js?v=eacea575ad", "./s59.js?v=eacea575ad", "./s60.js?v=eacea575ad", "./s61.js?v=eacea575ad", "./s62.js?v=eacea575ad", "./s63.js?v=eacea575ad", "./s64.js?v=eacea575ad", "./s65.js?v=eacea575ad", "./s66.js?v=eacea575ad", "./s67.js?v=eacea575ad", "./s68.js?v=eacea575ad", "./s69.js?v=eacea575ad", "./s70.js?v=eacea575ad", "./s71.js?v=eacea575ad", "./s72.js?v=eacea575ad", "./s73.js?v=eacea575ad", "./s74.js?v=eacea575ad", "./s75.js?v=eacea575ad", "./s76.js?v=eacea575ad", "./s77.js?v=eacea575ad", "./s78.js?v=eacea575ad", "./s79.js?v=eacea575ad", "./s80.js?v=eacea575ad", "./s81.js?v=eacea575ad", "./s82.js?v=eacea575ad", "./s83.js?v=eacea575ad", "./s84.js?v=eacea575ad", "./s85.js?v=eacea575ad", "./s86.js?v=eacea575ad", "./s87.js?v=eacea575ad", "./s88.js?v=eacea575ad", "./s89.js?v=eacea575ad", "./s90.js?v=eacea575ad", "./s91.js?v=eacea575ad", "./s92.js?v=eacea575ad", "./s93.js?v=eacea575ad", "./s94.js?v=eacea575ad", "./s95.js?v=eacea575ad", "./s96.js?v=eacea575ad", "./s97.js?v=eacea575ad", "./s98.js?v=eacea575ad", "./s99.js?v=eacea575ad", "./s100.js?v=eacea575ad", "./s101.js?v=eacea575ad", "./s102.js?v=eacea575ad", "./s103.js?v=eacea575ad", "./s104.js?v=eacea575ad", "./s105.js?v=eacea575ad", "./s106.js?v=eacea575ad", "./s107.js?v=eacea575ad", "./s108.js?v=eacea575ad", "./s109.js?v=eacea575ad", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
