// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-aceae22ce1";
const CORE = ["./", "./index.html", "./start.js?v=aceae22ce1",
  "./s00.js?v=aceae22ce1", "./s01.js?v=aceae22ce1", "./s02.js?v=aceae22ce1", "./s03.js?v=aceae22ce1", "./s04.js?v=aceae22ce1", "./s05.js?v=aceae22ce1", "./s06.js?v=aceae22ce1", "./s07.js?v=aceae22ce1", "./s08.js?v=aceae22ce1", "./s09.js?v=aceae22ce1", "./s10.js?v=aceae22ce1", "./s11.js?v=aceae22ce1", "./s12.js?v=aceae22ce1", "./s13.js?v=aceae22ce1", "./s14.js?v=aceae22ce1", "./s15.js?v=aceae22ce1", "./s16.js?v=aceae22ce1", "./s17.js?v=aceae22ce1", "./s18.js?v=aceae22ce1", "./s19.js?v=aceae22ce1", "./s20.js?v=aceae22ce1", "./s21.js?v=aceae22ce1", "./s22.js?v=aceae22ce1", "./s23.js?v=aceae22ce1", "./s24.js?v=aceae22ce1", "./s25.js?v=aceae22ce1", "./s26.js?v=aceae22ce1", "./s27.js?v=aceae22ce1", "./s28.js?v=aceae22ce1", "./s29.js?v=aceae22ce1", "./s30.js?v=aceae22ce1", "./s31.js?v=aceae22ce1", "./s32.js?v=aceae22ce1", "./s33.js?v=aceae22ce1", "./s34.js?v=aceae22ce1", "./s35.js?v=aceae22ce1", "./s36.js?v=aceae22ce1", "./s37.js?v=aceae22ce1", "./s38.js?v=aceae22ce1", "./s39.js?v=aceae22ce1", "./s40.js?v=aceae22ce1", "./s41.js?v=aceae22ce1", "./s42.js?v=aceae22ce1", "./s43.js?v=aceae22ce1", "./s44.js?v=aceae22ce1", "./s45.js?v=aceae22ce1", "./s46.js?v=aceae22ce1", "./s47.js?v=aceae22ce1", "./s48.js?v=aceae22ce1", "./s49.js?v=aceae22ce1", "./s50.js?v=aceae22ce1", "./s51.js?v=aceae22ce1", "./s52.js?v=aceae22ce1", "./s53.js?v=aceae22ce1", "./s54.js?v=aceae22ce1", "./s55.js?v=aceae22ce1", "./s56.js?v=aceae22ce1", "./s57.js?v=aceae22ce1", "./s58.js?v=aceae22ce1", "./s59.js?v=aceae22ce1", "./s60.js?v=aceae22ce1", "./s61.js?v=aceae22ce1", "./s62.js?v=aceae22ce1", "./s63.js?v=aceae22ce1", "./s64.js?v=aceae22ce1", "./s65.js?v=aceae22ce1", "./s66.js?v=aceae22ce1", "./s67.js?v=aceae22ce1", "./s68.js?v=aceae22ce1", "./s69.js?v=aceae22ce1", "./s70.js?v=aceae22ce1", "./s71.js?v=aceae22ce1", "./s72.js?v=aceae22ce1", "./s73.js?v=aceae22ce1", "./s74.js?v=aceae22ce1", "./s75.js?v=aceae22ce1", "./s76.js?v=aceae22ce1", "./s77.js?v=aceae22ce1", "./s78.js?v=aceae22ce1", "./s79.js?v=aceae22ce1", "./s80.js?v=aceae22ce1", "./s81.js?v=aceae22ce1", "./s82.js?v=aceae22ce1", "./s83.js?v=aceae22ce1", "./s84.js?v=aceae22ce1", "./s85.js?v=aceae22ce1", "./s86.js?v=aceae22ce1", "./s87.js?v=aceae22ce1", "./s88.js?v=aceae22ce1", "./s89.js?v=aceae22ce1", "./s90.js?v=aceae22ce1", "./s91.js?v=aceae22ce1", "./s92.js?v=aceae22ce1", "./s93.js?v=aceae22ce1", "./s94.js?v=aceae22ce1", "./s95.js?v=aceae22ce1", "./s96.js?v=aceae22ce1", "./s97.js?v=aceae22ce1", "./s98.js?v=aceae22ce1", "./s99.js?v=aceae22ce1", "./s100.js?v=aceae22ce1", "./s101.js?v=aceae22ce1", "./s102.js?v=aceae22ce1", "./s103.js?v=aceae22ce1", "./s104.js?v=aceae22ce1", "./s105.js?v=aceae22ce1", "./s106.js?v=aceae22ce1", "./s107.js?v=aceae22ce1", "./s108.js?v=aceae22ce1", "./s109.js?v=aceae22ce1", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
