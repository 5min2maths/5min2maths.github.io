// Cache hors ligne : la page d'abord depuis le réseau (pour recevoir les mises à jour), sinon depuis le cache ;
// le reste (code de l'app, MathJax, polices, icônes) depuis le cache, complété au fil de l'eau.
// 23.11 (chantier F, chargement) : le code de l'app est un fichier à part (app.js?v=…, versionné à chaque construction),
// mis en cache dès l'installation ; la page attend le réseau 3 s au plus quand une copie est en cache (réseau faible).
// 27.11 (agent ordre) : le code est publié en segments dans l'ordre des sources (docs/sNN.js, build.py) ; build.py les
// ajoute tous à CORE (précache d'installation) : hors ligne complet, toute classe, et changement de classe hors ligne.
const CACHE = "5m2m-cb94eb2c67";
const CORE = ["./", "./index.html", "./start.js?v=cb94eb2c67",
  "./s00.js?v=cb94eb2c67", "./s01.js?v=cb94eb2c67", "./s02.js?v=cb94eb2c67", "./s03.js?v=cb94eb2c67", "./s04.js?v=cb94eb2c67", "./s05.js?v=cb94eb2c67", "./s06.js?v=cb94eb2c67", "./s07.js?v=cb94eb2c67", "./s08.js?v=cb94eb2c67", "./s09.js?v=cb94eb2c67", "./s10.js?v=cb94eb2c67", "./s11.js?v=cb94eb2c67", "./s12.js?v=cb94eb2c67", "./s13.js?v=cb94eb2c67", "./s14.js?v=cb94eb2c67", "./s15.js?v=cb94eb2c67", "./s16.js?v=cb94eb2c67", "./s17.js?v=cb94eb2c67", "./s18.js?v=cb94eb2c67", "./s19.js?v=cb94eb2c67", "./s20.js?v=cb94eb2c67", "./s21.js?v=cb94eb2c67", "./s22.js?v=cb94eb2c67", "./s23.js?v=cb94eb2c67", "./s24.js?v=cb94eb2c67", "./s25.js?v=cb94eb2c67", "./s26.js?v=cb94eb2c67", "./s27.js?v=cb94eb2c67", "./s28.js?v=cb94eb2c67", "./s29.js?v=cb94eb2c67", "./s30.js?v=cb94eb2c67", "./s31.js?v=cb94eb2c67", "./s32.js?v=cb94eb2c67", "./s33.js?v=cb94eb2c67", "./s34.js?v=cb94eb2c67", "./s35.js?v=cb94eb2c67", "./s36.js?v=cb94eb2c67", "./s37.js?v=cb94eb2c67", "./s38.js?v=cb94eb2c67", "./s39.js?v=cb94eb2c67", "./s40.js?v=cb94eb2c67", "./s41.js?v=cb94eb2c67", "./s42.js?v=cb94eb2c67", "./s43.js?v=cb94eb2c67", "./s44.js?v=cb94eb2c67", "./s45.js?v=cb94eb2c67", "./s46.js?v=cb94eb2c67", "./s47.js?v=cb94eb2c67", "./s48.js?v=cb94eb2c67", "./s49.js?v=cb94eb2c67", "./s50.js?v=cb94eb2c67", "./s51.js?v=cb94eb2c67", "./s52.js?v=cb94eb2c67", "./s53.js?v=cb94eb2c67", "./s54.js?v=cb94eb2c67", "./s55.js?v=cb94eb2c67", "./s56.js?v=cb94eb2c67", "./s57.js?v=cb94eb2c67", "./s58.js?v=cb94eb2c67", "./s59.js?v=cb94eb2c67", "./s60.js?v=cb94eb2c67", "./s61.js?v=cb94eb2c67", "./s62.js?v=cb94eb2c67", "./s63.js?v=cb94eb2c67", "./s64.js?v=cb94eb2c67", "./s65.js?v=cb94eb2c67", "./s66.js?v=cb94eb2c67", "./s67.js?v=cb94eb2c67", "./s68.js?v=cb94eb2c67", "./s69.js?v=cb94eb2c67", "./s70.js?v=cb94eb2c67", "./s71.js?v=cb94eb2c67", "./s72.js?v=cb94eb2c67", "./s73.js?v=cb94eb2c67", "./s74.js?v=cb94eb2c67", "./s75.js?v=cb94eb2c67", "./s76.js?v=cb94eb2c67", "./s77.js?v=cb94eb2c67", "./s78.js?v=cb94eb2c67", "./s79.js?v=cb94eb2c67", "./s80.js?v=cb94eb2c67", "./s81.js?v=cb94eb2c67", "./s82.js?v=cb94eb2c67", "./s83.js?v=cb94eb2c67", "./s84.js?v=cb94eb2c67", "./s85.js?v=cb94eb2c67", "./s86.js?v=cb94eb2c67", "./s87.js?v=cb94eb2c67", "./s88.js?v=cb94eb2c67", "./s89.js?v=cb94eb2c67", "./s90.js?v=cb94eb2c67", "./s91.js?v=cb94eb2c67", "./s92.js?v=cb94eb2c67", "./s93.js?v=cb94eb2c67", "./s94.js?v=cb94eb2c67", "./s95.js?v=cb94eb2c67", "./s96.js?v=cb94eb2c67", "./s97.js?v=cb94eb2c67", "./s98.js?v=cb94eb2c67", "./s99.js?v=cb94eb2c67", "./s100.js?v=cb94eb2c67", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./favicon.svg",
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
