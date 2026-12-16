// Interface : entrée (niveau, positionnement), accueil, séance, bilan, compétences.
// Point de collecte des votes 👍 / 👎 : laisser vide tant qu'aucun n'est configuré (votes gardés sur l'appareil).
const VOTE_ENDPOINT = "https://script.google.com/macros/s/AKfycbym3jQKGDc1RrOsR7gqEVGIeAbBF0cML8VEDYtQfaOmO0743jRcmeHSQ-WglFVCb-dd/exec";

// ---------------- Erreurs JavaScript des testeurs (23.11, chantier N) ----------------
// Un bug invisible fait partir l'élève tout de suite : chaque erreur non rattrapée part, anonyme, vers la feuille
// « erreurs » (tools/votes.gs ; lecture : tools/erreurs.py, une ligne dans le point du jour). Envoyé : message (200 car.
// max), fichier (nom court), ligne, colonne, 3 lignes de pile sans URL, écran ou code de la question, version, classe,
// identifiant d'appareil. Anti-déluge : le même message une fois par jour et par appareil, 5 envois par jour au plus.
// Rien depuis les pages de test (file://), claude.ai ou l'appareil de l'auteur ; bruit d'extensions et de réseau ignoré.
const BUILD = "dev"; // remplacé par build.py (empreinte du contenu, comme la version du cache hors ligne)
const ERR_MAX = 5;
var errMem = null; // repli en mémoire si localStorage est indisponible
// Accord pour les statistiques (24.11, option A de tools/confidentialite.md, accord de l'enseignant) : rien n'est envoyé
// (visites, séances, signaux, votes, erreurs techniques) sans un « Oui » explicite ; les commentaires 💬, écrits
// volontairement, partent toujours. Le choix se change dans les Réglages.
/* 29.11 soir (enseignant : « comment passer l'app en sombre ? ») : thème au choix dans Réglages — comme le téléphone (défaut),
   clair ou sombre ; style.css connaît déjà :root[data-theme]. Appliqué aussi dans l'en-tête de la page (build.py), sans flash. */
function themeGet() { try { const v = localStorage.getItem("m2m-theme"); return v === "light" || v === "dark" ? v : "auto"; } catch (e) { return "auto"; } }
function themeApply(v = themeGet()) { try { const r = document.documentElement; if (v === "auto") delete r.dataset.theme; else r.dataset.theme = v; } catch (e) {} }
function themeSet(v) { try { if (v === "auto") localStorage.removeItem("m2m-theme"); else localStorage.setItem("m2m-theme", v); } catch (e) {} themeApply(v); }
themeApply();
function statsOk() { try { return localStorage.getItem("m2m-stats") === "oui"; } catch (e) { return false; } }
function statsAsked() { try { return !!localStorage.getItem("m2m-stats"); } catch (e) { return true; } }
function statsSet(v) { try { localStorage.setItem("m2m-stats", v ? "oui" : "non"); } catch (e) {} }
function errCanSend() {
  if (!statsOk()) return false; /* 24.11 : accord */
  try { return !!VOTE_ENDPOINT && location.protocol === "https:" && !/claude/.test(location.hostname) && !isAuthor() && !/^#(auteur|parent)/.test(location.hash); }
  catch (e) { return false; }
}
/* 11.12 (MUST 7, réessai des envois) : tout envoi vers le point de collecte passe par collect(). Un envoi qui échoue
   (hors ligne, réseau coupé, serveur injoignable : fetch rejeté) est gardé sur l'appareil (clé m2m-envois, 300 envois et
   14 jours au plus) et renvoyé au prochain démarrage ou au retour du réseau (collectFlush). Jamais bloquant, jamais
   visible ; en mode no-cors une réponse d'erreur du serveur ne se voit pas : seules les pannes réseau sont rejouées.
   post : remplaçable par les tests (tests/robustesse.html). */
const OUTBOX_KEY = "m2m-envois", OUTBOX_MAX = 300, OUTBOX_DAYS = 14;
let collectPost = (rec, keep) => fetch(VOTE_ENDPOINT, { method: "POST", mode: "no-cors", keepalive: !!keep, body: JSON.stringify(rec) });
function outboxGet() { try { const a = JSON.parse(localStorage.getItem(OUTBOX_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function outboxPut(a) { try { if (a.length) localStorage.setItem(OUTBOX_KEY, JSON.stringify(a.slice(-OUTBOX_MAX))); else localStorage.removeItem(OUTBOX_KEY); } catch (e) {} }
function outboxAdd(rec) { const a = outboxGet(); a.push({ t: Date.now(), r: rec }); outboxPut(a); }
function collect(rec, keep) {
  try { return Promise.resolve(collectPost(rec, keep)).then(() => true, () => { outboxAdd(rec); return false; }); }
  catch (e) { outboxAdd(rec); return Promise.resolve(false); }
}
let outboxBusy = false;
function collectFlush() {
  if (outboxBusy || !VOTE_ENDPOINT || (typeof navigator !== "undefined" && navigator.onLine === false)) return Promise.resolve(0);
  const lim = Date.now() - OUTBOX_DAYS * 864e5, a = outboxGet().filter((x) => x && x.r && x.t >= lim);
  outboxPut([]);
  if (!a.length) return Promise.resolve(0);
  outboxBusy = true;
  return Promise.all(a.map((x) => collect(x.r))).then((ok) => ok.filter(Boolean).length).finally(() => { outboxBusy = false; });
}
window.addEventListener("online", () => { try { collectFlush(); } catch (e) {} });
// Nom court d'un fichier : « https://x.github.io/app/index.html?v=2 » → « index.html » ; « https://x.github.io/ » (code
// intégré à la page publiée) → « page ».
const errFile = (u) => { const b = String(u || "").split(/[?#]/)[0]; return b ? (b.split("/").pop() || "page").slice(0, 40) : ""; };
const errExt = (s) => /(chrome|moz|safari(-web)?)-extension:|webkit-masked-url:/i.test(String(s || ""));
// Pile réduite à 3 lignes, chaque URL remplacée par son nom de fichier court.
const errStack = (st) => String(st || "").split("\n").map((l) => l.trim()).filter((l) => l && !/^\w*Error\b.*:/.test(l)).slice(0, 3)
  .map((l) => l.replace(/(?:https?|file|blob):\/\/[^\s)]*\/([^\s/)?#]*)(?:[?#][^\s):]*)?/g, "$1").slice(0, 120)).join(" | ");
function errRecord(msg, src, ligne, col, stack) {
  msg = String(msg || "").replace(/\s+/g, " ").trim();
  if (!msg || errExt(src) || errExt(stack)) return null;
  if (/^Script error\.?$/i.test(msg) && !src) return null; // script d'un autre domaine (extension, pub…) : rien d'exploitable
  if (/ResizeObserver loop/.test(msg)) return null; // avertissement bénin des navigateurs
  if (/^Promesse rejetée : (TypeError: )?(Failed to fetch|Load failed|NetworkError)/.test(msg)) return null; // hors ligne : pas un bug
  let ecran = "", niveau = "";
  try { ecran = String(pageCode() || "").slice(0, 40); } catch (e) {}
  try { const p = state && state.profile; if (p) niveau = statNiveau(p); } catch (e) {}
  let dev = "", date = "";
  try { dev = deviceId(); } catch (e) {}
  try { date = day(); } catch (e) { date = new Date().toISOString().slice(0, 10); }
  return { ev: "err", msg: msg.slice(0, 200), src: errFile(src), ligne: +ligne || 0, col: +col || 0, pile: errStack(stack), ecran, version: BUILD, niveau, dev, date };
}
// Anti-déluge : vrai si ce message peut partir aujourd'hui (et l'enregistre).
function errGate(rec) {
  let m = null;
  try { m = JSON.parse(localStorage.getItem("m2m-err") || "null"); } catch (e) { m = errMem; }
  if (!m || m.d !== rec.date) m = { d: rec.date, n: 0, m: [] };
  const k = rec.msg.slice(0, 80);
  if (m.n >= ERR_MAX || m.m.includes(k)) return false;
  m.n++; m.m.push(k); errMem = m;
  try { localStorage.setItem("m2m-err", JSON.stringify(m)); } catch (e) {}
  return true;
}
// Renvoie la ligne envoyée (ou null). envoyer : remplaçable par les tests (tests/erreurs.html).
function errReport(msg, src, ligne, col, stack, envoyer = errCanSend) {
  try {
    if (!envoyer()) return null;
    const rec = errRecord(msg, src, ligne, col, stack);
    if (!rec || !errGate(rec)) return null;
    collect(rec, true);
    return rec;
  } catch (e) { return null; } // le rapporteur ne doit jamais provoquer d'erreur lui-même
}
/* 27.11 (robustesse, journal d'erreurs) : les 3 dernières erreurs restent sur l'appareil (clé m2m-errlog), même sans
   accord et hors ligne : message court (100 car.), fichier (nom court), ligne, version de l'app, jour ; AUCUNE donnée de
   l'élève (ni réponse, ni classe, ni écran). Rien de visible. Elles ne partent qu'avec un « Oui » aux statistiques
   anonymes : chaque erreur part déjà au moment où elle survient (errReport) ; celles qui n'ont pas pu partir (pas encore
   d'accord, hors ligne) partent avec la visite du jour (errFlush, appelée par ping("open")), marquées « journal ». */
const ERRLOG_KEY = "m2m-errlog", ERRLOG_MAX = 3;
function errLogGet() {
  try { const a = JSON.parse(localStorage.getItem(ERRLOG_KEY) || "[]"); return Array.isArray(a) ? a.filter((x) => x && x.msg).slice(-ERRLOG_MAX) : []; }
  catch (e) { return []; }
}
function errLogPut(a) { try { localStorage.setItem(ERRLOG_KEY, JSON.stringify(a.slice(-ERRLOG_MAX))); } catch (e) {} }
function errLog(msg, src, ligne, stack) {
  try {
    msg = String(msg || "").replace(/\s+/g, " ").trim();
    if (!msg || errExt(src) || errExt(stack) || /ResizeObserver loop/.test(msg) || (/^Script error\.?$/i.test(msg) && !src)) return null;
    if (/^Promesse rejetée : (TypeError: )?(Failed to fetch|Load failed|NetworkError)/.test(msg)) return null;
    let d = ""; try { d = day(); } catch (e) { d = new Date().toISOString().slice(0, 10); }
    const rec = { msg: msg.slice(0, 100), src: errFile(src), ligne: +ligne || 0, v: BUILD, d, s: 0 }, a = errLogGet();
    const same = a.find((x) => x.msg === rec.msg && x.src === rec.src && x.ligne === rec.ligne && x.v === rec.v);
    if (same) { same.d = d; a.splice(a.indexOf(same), 1); a.push(same); } else a.push(rec);
    errLogPut(a);
    return a[a.length - 1];
  } catch (e) { return null; }
}
const errLogSent = (rec) => { if (!rec) return; const a = errLogGet(), x = a.find((y) => y.msg === rec.msg && y.src === rec.src && y.ligne === rec.ligne && y.v === rec.v); if (x) { x.s = 1; errLogPut(a); } };
// Envoie les erreurs du journal pas encore parties ; envoyer : remplaçable par les tests (tests/erreurs.html).
function errFlush(envoyer = errCanSend, post = (rec) => collect(rec, true)) {
  try {
    if (!envoyer()) return [];
    const a = errLogGet(), out = [];
    let dev = ""; try { dev = deviceId(); } catch (e) {}
    for (const x of a) if (!x.s) { const rec = { ev: "err", msg: x.msg, src: x.src, ligne: x.ligne, col: 0, pile: "", ecran: "journal", version: x.v, niveau: "", dev, date: x.d }; post(rec); out.push(rec); x.s = 1; }
    if (out.length) errLogPut(a);
    return out;
  } catch (e) { return []; }
}
window.addEventListener("error", (e) => {
  if (!e || (e.target && e.target !== window)) return; // ressource qui ne charge pas (image, police) : pas une erreur JS
  const j = errLog(e.message, e.filename, e.lineno, e.error && e.error.stack);
  if (errReport(e.message, e.filename, e.lineno, e.colno, e.error && e.error.stack)) errLogSent(j);
});
window.addEventListener("unhandledrejection", (e) => {
  const r = e && e.reason, st = r && r.stack ? String(r.stack) : "";
  const at = /(?:https?|file):\/\/[^\s)]+?:(\d+):(\d+)/.exec(st) || [];
  const msg = "Promesse rejetée : " + ((r && r.message) || String(r)), src = at[0] ? at[0].replace(/:\d+:\d+$/, "") : "";
  const j = errLog(msg, src, at[1], st);
  if (errReport(msg, src, at[1], at[2], st)) errLogSent(j);
});

/* 27.11 (accessibilité ; test : tests/a11y.html) : « réduire les animations » du système. Les défilements demandés en
   JavaScript avec behavior: "smooth" (une trentaine d'appels) deviennent instantanés ; animations et transitions sont
   coupées par la feuille de style (prefers-reduced-motion), les confettis ne partent pas (burst). */
let flameChip = false, sbLast = null; /* 28.11 (animations, voir nugFly) : déclarés tôt (h() peut servir avant la fin du chargement) */
const reducedMotion = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
function a11yMotion() {
  const calm = (a) => (a && typeof a === "object" && a.behavior === "smooth" && reducedMotion() ? { ...a, behavior: "auto" } : a);
  const wrap = (o, k) => { const f = o && o[k]; if (typeof f !== "function" || f.__m2m) return; const g = function (a, ...r) { return f.call(this, calm(a), ...r); }; g.__m2m = 1; o[k] = g; };
  wrap(Element.prototype, "scrollIntoView"); wrap(Element.prototype, "scrollTo"); wrap(Element.prototype, "scrollBy"); wrap(window, "scrollTo"); wrap(window, "scrollBy");
}
try { a11yMotion(); } catch (e) {}
const app = document.getElementById("app");
/* 25.11 (audit France, tools/france.md) : aperçu France pour l'enseignant, sans ouverture au public : …/#france ajoute
   « France » au choix de l'école sur cet appareil (…/#france-off pour annuler). Sans ce réglage, rien ne change. */
try {
  if (location.hash === "#france") localStorage.setItem("m2m-france", "1");
  else if (location.hash === "#france-off") localStorage.removeItem("m2m-france");
  if (localStorage.getItem("m2m-france") === "1") SYSTEMS.FR = SYSTEMS_HIDDEN.FR; /* 05.12 soir : France visible pour tous (classes prêtes) ; l'aperçu ajoute 1re et Tle */
} catch (e) {}
/* 27.11 (robustesse, migrations) : remise à niveau d'un état enregistré par une version plus ancienne de l'app, en un seul
   endroit (aussi appelée par tests/migration.html) : système masqué, voie MP au CO, champs de base manquants ou abîmés
   (Engine.upgrade), notions du catalogue (Engine.migrate), instantané du jour. Renvoie l'état (null : on repart de zéro)
   et l'enregistre s'il a changé. Une erreur pendant la migration ne bloque jamais le démarrage : l'état est gardé tel quel
   (enregistré seulement s'il a été modifié sans erreur) et l'erreur part au journal (errLog). */
function bootState(s, store = true) {
  if (!s || typeof s !== "object" || !s.profile || typeof s.profile !== "object") return null;
  if (!SYSTEMS[s.profile.system]) return null; /* système masqué (France) : on repart de zéro */
  let changed = false, bak = null;
  try { bak = JSON.stringify(s); } catch (e) {}
  try {
    /* Voie MP gardée en revenant au CO (bug 14.11 : « 9e MP » sans critères de divisibilité, nombres premiers ni PGDC) : la voie n'existe qu'au sec. II. */
    if (s.profile.track === "mp" && s.profile.grade < 12) { s.profile.track = "college"; changed = true; }
    if (Engine.upgrade(s)) changed = true;
    if (Object.keys(s.notions).length && Engine.migrate(s)) changed = true;
    /* 24.11 (progression visible) : instantané du jour avant toute activité (ancien state : la semaine part d'aujourd'hui). */
    if (s.placed) { const k = (s.snaps || []).length; Engine.snap(s); if ((s.snaps || []).length !== k) changed = true; }
  } catch (e) {
    changed = false; errLog(e && e.message, "boot", 0, e && e.stack);
    try { if (bak) s = JSON.parse(bak); } catch (e2) {}
  }
  if (changed && store) Store.save(s);
  return s;
}
let state = bootState(Store.load());
const save = () => Store.save(state);
// Barre d'onglets du bas (19.11 : visible partout, même pendant une activité, pour pouvoir interrompre).
const navTabs = (cur, dots = {}) => `<nav class="tabs" aria-label="Sections"><div class="tabs-inner" role="tablist">${HOME_TABS.map(([id, label, ic]) => `<button class="tab" role="tab" data-tab="${id}" aria-selected="${id === cur}"><span class="tab-ic"><svg viewBox="0 0 24 24">${ic}</svg>${dots[id] && id !== cur ? '<i class="tab-dot"></i>' : ""}</span>${label}</button>`).join("")}</div></nav>`;
// Accueil à cases (22.11) : plus de barre d'onglets. Hors de l'accueil, le bouton retour du téléphone et le nom de
// l'app ramènent à l'accueil (confirmation si une activité est en cours).
const homeBusy = () => typeof session !== "undefined" && session && session.i < session.plan.length && session.answered > 0;
const goHome = () => { if (homeBusy() && !confirm("Interrompre l'activité en cours ?")) return false; homeTab = "today"; screenHome(); return true; };
const addTabs = () => {
  if (typeof state === "undefined" || !state || !state.placed) return;
  const br = app.querySelector(".brand");
  if (br && !app.querySelector(".hub")) { br.classList.add("brand-home"); br.title = "Accueil";
    /* 24.11 (« la bulle nous renvoie à l'accueil ») : seul le nom de l'app ramène à l'accueil, pas tout le bandeau ;
       un toucher à côté du 💬 (petit bouton logé dans le bandeau) ne quitte plus la page. */
    br.onclick = (e) => { if (e.target.closest("#fabc, #fabs") || !e.target.closest(".brand > b")) return; goHome(); }; }
  if (!app.querySelector(".hub") && !(history.state && history.state.m2m)) history.pushState({ m2m: 1 }, "");
};
window.addEventListener("popstate", () => {
  if (typeof state === "undefined" || !state || !state.placed || app.querySelector(".hub")) return;
  if (!goHome()) history.pushState({ m2m: 1 }, "");
});
// Commentaire depuis n'importe quel écran (20.11, demande de l'auteur) : bouton 💬 fixe ; le commentaire part avec le
// code de la question affichée, sinon le titre de l'écran (« page-… »).
// pageQ (20.11) : code de la question ou de la leçon affichée, connu dès l'affichage (le code visible n'apparaît
// qu'avec la correction : avant, le commentaire partait sans la question).
var pageQ = null;
function pageCode() {
  if (pageQ) return pageQ;
  const q = app.querySelector(".code"), t = app.querySelector("h2") || app.querySelector(".eyebrow");
  if (q && q.textContent.trim()) return q.textContent.trim();
  return "page-" + ((t && t.textContent) || "accueil").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}
function addFab() {
  if (document.getElementById("fabc")) return;
  /* 24.11 : le bouton, rangé dans l'en-tête, disparaît avec l'écran ; la fenêtre reste : on ne recrée que le bouton
     (avant, une nouvelle fenêtre s'ajoutait à chaque écran). */
  const old = document.getElementById("fabs"); if (old) old.remove();
  document.body.insertAdjacentHTML("beforeend", `<button type="button" id="fabc" class="fab-cmt" aria-label="Envoyer un commentaire sur cette page">💬</button>
  <div id="fabs" class="fab-sheet" hidden><div class="card stack"><div class="spread"><b>Un commentaire sur cette page ?</b><button type="button" class="btn-ghost small" id="fabx" aria-label="Fermer">✕</button></div>
  <div class="fab-sujet small" id="fabw" hidden>À propos de : <label><input type="radio" name="fabw" value="page" checked> <span id="fabwl">cette question</span></label> <label><input type="radio" name="fabw" value="app"> l'application en général</label></div>
  <textarea id="fabt" maxlength="500" rows="4" placeholder="Une erreur, une idée, une remarque générale… (n'écris pas ton nom)"></textarea>
  <div class="spread"><span class="small muted" id="fabo"></span><button type="button" class="btn-primary" id="fabg">Envoyer</button></div></div></div>`);
  const sheet = document.getElementById("fabs"), ta = document.getElementById("fabt"), ok = document.getElementById("fabo");
  // 23.11 : stopPropagation, sinon le clic remontait au bandeau (.brand → accueil) et la séance était quittée.
  // 24.11 (commentaire de l'auteur) : sur une question ou une leçon, on peut aussi commenter l'application en général.
  const sujet = document.getElementById("fabw");
  document.getElementById("fabc").onclick = (e) => { e.stopPropagation(); sheet.hidden = !sheet.hidden; ok.textContent = "";
    if (!sheet.hidden) { const c = pageCode(), surQ = !/^page-/.test(c); sujet.hidden = !surQ; sujet.querySelector('[value="page"]').checked = true; document.getElementById("fabwl").textContent = /^lecon-/.test(c) ? "cette leçon" : "cette question"; ta.focus(); } };
  document.getElementById("fabx").onclick = () => (sheet.hidden = true);
  document.getElementById("fabg").onclick = () => {
    const text = ta.value.trim(); if (!text) { ok.textContent = "Écris d'abord ton commentaire."; return; }
    const gen = !sujet.hidden && sujet.querySelector('[value="app"]').checked;
    comment(gen ? "app" : pageCode(), text); ta.value = ""; sheet.hidden = true; toast("Merci ! Ton commentaire est envoyé."); // 21.11 : fermeture immédiate (1,2 s paraissait long), la confirmation passe par le toast
  };
}
// Bouton 💬 dans l'en-tête, à droite du titre (20.11 : flottant, il recouvrait une touche du clavier de l'app) ;
// flottant seulement sur un écran sans en-tête. La fenêtre du commentaire s'ouvre alors en haut.
function placeFab() {
  const b = document.getElementById("fabc"), sh = document.getElementById("fabs"), br = app.querySelector(".brand");
  if (!b) return;
  if (br) br.appendChild(b); else document.body.appendChild(b);
  if (sh) sh.classList.toggle("top", !!br);
}
// Données en gras (21.11) : dans les énoncés à contexte (au moins 8 mots hors formules), les nombres sont en gras.
// Affichage seulement : le texte de la question (et son code) ne change pas.
const boldData = (html) => {
  const words = String(html).replace(/\\\(.*?\\\)/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter((w) => /[a-zà-ÿ]{2,}/i.test(w)).length;
  if (words < 8) return html;
  // Formules : un nombre seul (avec son unité) → \mathbf ; texte : nombres en <b>, hors balises et hors formules.
  /* 12.12 (enseignant, point B) : les nombres proposés en pastilles (.vals, engine.finalize) restent en maths, pas en gras ; 12.12 soir : séries statistiques (span.serie) non plus. */
  return String(html).split(/(<span class="vals">.*?<\/span><\/span>|<span class="serie">.*?<\/span>)/).map((blk, j) => j % 2 ? blk : blk.split(/(<[^>]+>|\\\(.*?\\\))/).map((t, i) => {
    if (i % 2) return t.replace(/^\\\((-?\d[\d{},']*(?:\\,\\%)?)((?:\\ |\\,)\\text\{[^}]*\})?\\\)$/, (m, n, u) => "\\(\\mathbf{" + n + "}" + (u || "") + "\\)");
    return t.replace(/(^|[\s(«'’])(-?\d+(?:[.,'’]\d+)*)(?=[\s).,;:!?»%]|$)/g, "$1<b>$2</b>");
  }).join("")).join("");
};

const h = (html) => { const tr = document.getElementById("tour"); if (tr) { tr.remove(); if (!state.tourDone) { state.tourDone = true; save(); } /* 15.12 (commentaire de l'auteur : la visite guidée revenait après un trésor caché) : quitter l'accueil pendant la visite la compte comme vue */ } sigClose(); pageQ = null; if (typeof Upd !== "undefined" && Upd) Upd.scr = ""; app.classList.remove("has-tabs"); app.innerHTML = html; ecranSplit(); addTabs(); addFab(); const sh = document.getElementById("fabs"); if (sh) sh.hidden = true; placeFab(); typeset(app); window.scrollTo(0, 0); bindLessonFeedback(app); bindLessonOpen(app); if (typeof bindDyn !== "undefined") bindDyn(app); seanceBar(); };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Textes de l'app (indices, erreurs typiques) : échappés, sauf <b>, <i>, <br> (16.11 : les balises s'affichaient telles quelles).
const escT = (s) => esc(s).replace(/&lt;(\/?)(b|i|br)&gt;/g, "<$1$2>");
/* 24.11 (audit ergonomie) : écrans longs (grades, réglages, compétences, curieux, histoire) : leur « Retour » n'était
   qu'en bas, après tout le défilement ; même bouton en haut, comme le « ← Accueil » des pages de l'accueil. */
const backTop = (id = "backtop") => `<button type="button" class="btn-ghost back-home" id="${id}">← Retour</button>`;
const gradeName = (p) => ((SYSTEMS_HIDDEN[p.system] || SYSTEMS[p.system] || { grades: [] }).grades.find(([g]) => g === p.grade) || [0, ""])[1]; /* 25.11 : profil d'un système masqué (France) ; 06.12 : liste COMPLÈTE d'abord (SYSTEMS.FR n'a que les classes prêtes, la Tle de l'aperçu n'avait plus de nom) */
/* 07.12 nuit (testeur collège FR) : classe envoyée avec les commentaires et les statistiques ; « 3e FR » ne se confond plus avec la 3e du Collège de Genève. */
const statNiveau = (p) => gradeName(p) + (p.track === "mp" ? " MP" : "") + (p.system === "FR" ? " FR" : "");
/* 26.11 : nom centralisé (src/curriculum.js). 27.11 : logo (pépite) devant le nom ; variante C du logo (tools/logo/) : la
   pépite tient lieu de ² (le ² reste lu par les lecteurs d'écran). */
/* 27.11 (décision de l'enseignant) : nom accessible APP_SPOKEN (nom dit) ; nom affiché + logo lus comme une image nommée (role img, pas d'élément sr-only : les tests de débordement le signaleraient). */
/* 06.12 (enseignant : « on aura des petits drapeaux à l'écran d'accueil ? » → « les deux ») : drapeaux dessinés, identiques sur
   tous les appareils (les emoji drapeaux s'affichent « CH » / « FR » sous Windows) ; au choix du système et dans l'en-tête. */
const FLAG = (k) => k === "FR"
  ? '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#002654"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE1126"/><rect width="30" height="20" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/></svg>'
  : '<svg class="flag flag-sq" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="3" fill="#DA291C"/><path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff"/></svg>';
const brand = '<div class="brand"><b role="img" aria-label="' + APP_SPOKEN + '">' + (LOGO_MARK.includes("logo-exp") ? APP_NAME.replace("²", "") + LOGO_MARK : LOGO_MARK + APP_NAME) + '</b><span>' + APP_TAGLINE + '</span></div>';
const PRAISE = ["Juste !", "Bien vu !", "Exact !", "Parfait.", "C'est ça !", "Bravo !"];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// Signe de division (14.11, décision de l'utilisateur) : « : » devient ÷ dans toutes les formules, au rendu.
// Restent « : » : le texte \text{…}, la ponctuation suivie de \; ou ;, et ce qui n'a pas d'espaces (échelle 1\,:\,200, f\colon).
/* 11.12 (auteur : « 𝒫 ÷ 6x + 2y − 3z − 38 », pourquoi un divisé après le P ?) : « : » qui NOMME une droite ou un plan en tête
   de formule (𝒫 : …, d : …, d_1 : …, (d) : …, Δ : …), suivi d'une équation, reste « : ». Seulement ces noms-là : « x : 4 = 7 »
   ou « t = d : v » restent des divisions. */
const DIV_NOM = /^(\s*\(?(?:\\mathcal\{[A-Z]\}|\\Delta|[dD](?:_\{?\w+\}?|[0-9'])?)\)?\s*) : (?=[^=]*=)/;
/* 13.12 (commentaire de l'auteur inter-1-5rikg5 : « e : y = −2x + 6 » rendu « ÷ ») : toute lettre qui nomme une droite ou une courbe
   (« e : y = … », « g : x = … », d′, h₁) garde son « : » ; « x : 4 = 3 » (division) n'est pas concerné (lettre suivie de y = ou x =). */
const DIV_NOM2 = /^(\s*\(?[a-wzA-Z](?:_\{?\w+\}?|[0-9']|\\prime)?\)?\s*) : (?=[xy]\s*=)/;
/* 14.12 (lecteurs de nuit : « f ÷ x ↦ … » en 11e et France 3e, « π ÷ 4x − 2y + z = 3 » en 3e Collège et Terminale) : un nom de
   fonction ou de plan (lettre, \\pi, (AB)) suivi de « x ↦ » ou d'une équation en x, y, z garde son « : ». « x : 4 = 3 » reste ÷. */
const DIV_NOM3 = /^(\s*\(?(?:\\pi|\\Pi|\\mathcal\{[A-Z]\}|[A-Z]{2}|[a-zA-Z](?:_\{?\w+\}?|[0-9']|\\prime)?)\)?\s*) : (?=\s*[a-z]\s*\\(?:long)?mapsto|[^=]*[xyz][^=]*=)/;
window.divSign = (t) => { const m = DIV_NOM.exec(t) || DIV_NOM2.exec(t) || DIV_NOM3.exec(t); if (m) return m[1] + " \\mathrel{:} " + window.divSign(t.slice(m[0].length));
  return frThou(t.replace(/(\\text\{[^}]*\})|( : (?!\\;|;))/g, (m, txt) => txt || " \\div ")); };
// Milliers par système (22.11, chantier seconde FR) : les générateurs écrivent 1\text{'}200 (usage suisse) ; pour un profil
// français, la formule devient 1\,200 (espace fine). Sans effet tant que la France est masquée (SYSTEMS.FR commenté).
// 25.11 (audit France) : toute la localisation des formules (frLocalPart, src/curriculum.js : milliers, CHF → €, PGCD…).
const isFR = () => !!(state && state.profile && state.profile.system === "FR");
function frThou(t) { return isFR() ? frLocalPart(t, true) : t; }
// 25.11 : textes hors questions (leçons, aide, écrans) d'un profil français : nœuds de texte localisés avant le rendu des formules.
// Sauf [data-noloc] (pages de présentation genevoises).
function frDom(el) {
  if (!isFR() || !el || !document.createTreeWalker) return;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode && (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) || (n.parentNode.closest && n.parentNode.closest("[data-noloc]"))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const ns = []; while (w.nextNode()) ns.push(w.currentNode);
  /* 26.11 (revue élèves : « ÉTAPE 2 SUR 2 × 1 SUR 8 ») : dans un titre d'écran (.eyebrow), le « · » est un séparateur, jamais un produit. */
  for (const n of ns) { const v = n.nodeValue; let r = n.parentNode.closest && n.parentNode.closest(".eyebrow") ? frWords(v) : frLocal(v); if (state.profile.grade >= 10 && typeof frZero === "function") r = frZero(r); /* 26.11 : racines (lycée) */
    else if (state.profile.grade >= 8 && typeof frZeroCol === "function") r = frZeroCol(r); /* 27.11, n° 18 : 4e–3e, « antécédent de 0 » */
    /* 26.11 (revue p3, n° 5 : « 4 · ? = 14 » dans la leçon proptab) : dans une leçon, un produit coupé par une balise
       (« 4 · » puis <b>?</b>, flèche « · 8 ») est aussi un produit. */
    if (n.parentNode.closest && n.parentNode.closest(".act-inline, .lesson-card, .act-out")) {
      const nx = n.nextSibling && n.nextSibling.nodeType === 1 ? n.nextSibling.textContent : "";
      if (/^[\d?(]/.test(nx)) r = r.replace(/(\d|\))\s·\s*$/, "$1 × ");
      if (/^\s*·\s\d/.test(r) && !n.previousSibling) r = r.replace(/^(\s*)·\s/, "$1× ");
      /* 04.12 après-midi (/contenu, leçons du collège français) : dans une leçon, « · » entre deux termes est toujours un produit
         (« base · hauteur ÷ 2 », « π · r² », « x² · x³ », « ⅓ · base », « 10³ · 10⁵ ») : en France, « × ». */
      /* 07.12 nuit (non-régression 6 : « ⋅ » à côté de « · » dans la leçon suisse pscal3d) : produit scalaire « u · v », « HP · u »,
         « AB · AC » gardé (comme frIdTxt), au lieu d'un point spécial dans la source. */
      r = r.replace(/([0-9A-Za-zÀ-ÿπ²³⁴⁵⁶⁷⁸⁹⁰¹ᵐⁿ⅓)?]) · (?=[0-9A-Za-zÀ-ÿπ⅓(?])/g, (m, a, o, all) => (/(?:^|[^A-Za-zÀ-ÿ'’])(?:[uvwn]|[A-Z]{2})$/.test(all.slice(Math.max(0, o - 2), o + 1)) && /^(?:[uvwn]|[A-Z]{2})(?![A-Za-zÀ-ÿ'’])/.test(all.slice(o + m.length, o + m.length + 3)) ? m : a + " × "));
    }
    if (r !== v) n.nodeValue = r; }
}
/* 26.11 soir (revue des élèves joués, n° 13 : « 3n + 3 = 3 · 10 + 3 » dans la figure « Manipule » de probeq, profil FR) : les
   figures des leçons actives se redessinent à chaque geste (innerHTML), après la localisation de l'écran ; on localise
   aussi ces mises à jour (liste des nœuds seulement : la modification du texte ne relance pas l'observateur). */
if (typeof MutationObserver !== "undefined" && app) new MutationObserver((ms) => { if (!isFR()) return; const seen = new Set();
  for (const m of ms) { const t = m.target && m.target.closest ? m.target.closest(".lesson-card, .act-inline") : null; if (t && !seen.has(m.target)) { seen.add(m.target); try { frDom(m.target); } catch (e) {} } } }).observe(app, { childList: true, subtree: true });
// Longues chaînes d'égalités (22.11, retour de l'auteur : la correction dépasse de l'écran sur téléphone) : MathJax ne
// coupe pas une formule en ligne. Avant le rendu, \( A = B = C \) devient \(A\) \(= B\) \(= C\) : le navigateur peut
// alors passer à la ligne entre deux morceaux. Seulement au niveau 0 (hors parenthèses, accolades, crochets, environnements).
function splitEq(tex) {
  if (tex.length < 26 || /\\begin|\\\\/.test(tex)) return null;
  const pos = [], semi = [], plus = []; let d2 = 0;
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === "\\") { const m = tex.slice(i).match(/^\\(approx|leq|geq|neq|iff|Rightarrow|Leftrightarrow|to)(?![a-zA-Z])/); if (m && d2 === 0) pos.push(i); i += m ? m[0].length - 1 : 1; continue; }
    if ("({[".includes(c)) d2++; else if (")}]".includes(c)) d2--;
    else if (d2 === 0 && (c === "=" || c === "<" || c === ">")) pos.push(i);
    /* 24.11 : listes « a ; b ; c » coupées après le point-virgule ; longues sommes coupées avant « + » (contrôle de largeur) */
    else if (d2 === 0 && c === ";") { const m = tex.slice(i + 1).match(/^\s*(\\[,;]\s*)?/); semi.push(i + 1 + m[0].length); }
    else if (d2 === 0 && c === "+") plus.push(i);
  }
  if (!pos.length && semi.length >= 4) pos.push(...semi.filter((_, k) => k % 3 === 2));
  if (!pos.length && plus.length >= 4 && tex.length >= 40) pos.push(...plus.filter((_, k) => k % 3 === 2));
  const P = pos.filter((i) => i > 0 && i < tex.length).sort((a, b) => a - b);
  if (!P.length) return null;
  const parts = []; let last = 0;
  for (const i of P) { parts.push(tex.slice(last, i).trim()); last = i; }
  parts.push(tex.slice(last).trim());
  return parts.filter((x) => x).map((x) => "\\(" + x + "\\)").join(" ");
}
function splitLongMath(el) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) if (w.currentNode.nodeValue.includes("\\(")) nodes.push(w.currentNode);
  for (const n of nodes) {
    if (n.parentNode && n.parentNode.closest && n.parentNode.closest("textarea, input, script, mjx-container")) continue;
    /* 13.12 (commentaire de l'auteur sys3-2-6fj95c : « une barre de défilement sur la question, pourquoi ? ») : un système
       \begin{cases} écrit dans la ligne élargit la ligne au-delà de 360 px. Tout système s'affiche centré, sur sa ligne. */
    const v = n.nodeValue.replace(/\\\((.+?)\\\)([.,](?!\d))?/gs, (m, t, p) => (/\\begin\{cases\}/.test(t) ? "\\[" + t + (p ? "\\," + p : "") + "\\]" : (splitEq(t) || m.slice(0, m.length - (p || "").length)) + (p || "")));
    if (v !== n.nodeValue) n.nodeValue = v;
  }
}
/* 28.11 (commentaire de l'auteur : « ne pas ouvrir des guillemets en fin de ligne pour poursuivre sur la ligne suivante ») :
   typographie française, espace insécable fine après « et avant » (et avant : ; ! ?, 05.12) : le guillemet reste
   collé à son mot. Sur les nœuds texte seulement (jamais dans les formules ni le code). */
function nbspQuotes(el) {
  if (!el || !document.createTreeWalker) return;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA|CODE|MJX-CONTAINER)$/i.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const L = []; for (let n = w.nextNode(); n; n = w.nextNode()) L.push(n);
  for (const n of L) if (/[«»]/.test(n.nodeValue)) { const v = n.nodeValue.replace(/«[ \u00a0]+/g, "«\u202f").replace(/[ \u00a0]+»/g, "\u202f»"); if (v !== n.nodeValue) n.nodeValue = v; }
  nobrPunct(el, true);
}
/* 05.12 (enseignant, sur l'accueil : « prêt·e⏎: bonne chance », « ça casse la lecture ») : « : ; ! ? » ne commencent
   jamais une ligne. Le texte n'est pas modifié (les comparaisons de texte restent valables) : le dernier mot et la
   ponctuation sont mis dans un <span class="nobr"> (nowrap), le tout dans un seul <span> (parent en flex : un seul élément).
   Jamais à l'intérieur d'une formule : avant MathJax, les nœuds qui contiennent du TeX sont laissés (sinon la formule est
   coupée en morceaux et s'affiche en TeX brut) ; ils sont traités après la mise en forme (typeset → nobrPunct(el, false)).
   05.12 soir (/app) : jamais dans un SVG : un <span> HTML dans un <text> n'est pas dessiné (« arbre : ? m » de #v-ombre,
   « f ∘ g : g d'abord » d'une leçon de 2e Collège… disparaissaient) ; un texte de SVG ne passe pas à la ligne de toute façon. */
function nobrPunct(el, avantTeX) {
  if (!el || !document.createTreeWalker) return;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => { const p = n.parentNode; return !p || /^(SCRIPT|STYLE|TEXTAREA|CODE)$/i.test(p.nodeName) || (p.closest && p.closest("mjx-container, .nobr, svg")) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
  const L = []; for (let n = w.nextNode(); n; n = w.nextNode()) L.push(n);
  for (const n of L) {
    if (!/\S[ \u00a0]+[:;!?]/.test(n.nodeValue) || (avantTeX && /\\[()[\]]|\$\$/.test(n.nodeValue))) continue;
    const parts = n.nodeValue.split(/(\S*[ \u00a0]+[:;!?]+)/g), f = document.createElement("span");
    parts.forEach((t, i) => { if (!t) return; if (i % 2) { const sp = document.createElement("span"); sp.className = "nobr"; sp.style.whiteSpace = "nowrap"; sp.textContent = t; f.appendChild(sp); } else f.appendChild(document.createTextNode(t)); });
    n.parentNode.replaceChild(f, n);
  }
}
function typeset(el) {
  try { frDom(el); } catch (e) {}
  try { nbspQuotes(el); } catch (e) {}
  try { splitLongMath(el); } catch (e) {}
  const go = () => window.MathJax && MathJax.typesetPromise ? MathJax.typesetPromise([el]).then(() => { glueDots(el); try { nobrPunct(el, false); } catch (e) {} }).catch(() => {}) : setTimeout(go, 150);
  go();
}
/* 26.11 soir (présentation, corrigé des monômes : point final seul sur une ligne) : une formule et la ponctuation qui la suit
   (« . », « , », « ; ») restent ensemble sur la ligne. */
function glueDots(el) {
  if (!el || !el.querySelectorAll) return;
  for (const c of el.querySelectorAll("mjx-container:not([display=true])")) {
    const t = c.nextSibling;
    /* 28.11 (commentaire de l'auteur, histoire du signe « = » : « Que vaut x » puis « ? » seul à la ligne) : aussi « ? ! : ) »,
       avec l'espace (insécable fine) qui les précède en français. */
    const m = t && t.nodeType === 3 ? /^(?:[.,;)\]]|[\s\u00a0\u202f]?[?!:»])/.exec(t.nodeValue) : null;
    /* 14.12 soir (commentaire de l'auteur, reduire-3 : « ( » seule en fin de ligne, « renvoyer à la ligne AVANT la parenthèse ») :
       « ( », « [ » ou « « » collés devant une formule restent avec elle. */
    const p = c.previousSibling, mp = p && p.nodeType === 3 ? /(?:[([]|«[\s\u00a0\u202f]?)$/.exec(p.nodeValue) : null;
    if ((!m && !mp) || (c.parentNode && c.parentNode.classList && c.parentNode.classList.contains("nobr"))) continue;
    const w = document.createElement("span"); w.className = "nobr"; w.style.whiteSpace = "nowrap";
    c.parentNode.insertBefore(w, c);
    if (mp) { w.appendChild(document.createTextNode(mp[0].replace(/[\s\u00a0]$/, "\u202f"))); p.nodeValue = p.nodeValue.slice(0, p.nodeValue.length - mp[0].length); }
    w.appendChild(c);
    if (m) { w.appendChild(document.createTextNode(m[0].replace(/^[\s\u00a0]/, "\u202f"))); t.nodeValue = t.nodeValue.slice(m[0].length); }
  }
}
const hash = (s) => { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x.toString(36).slice(-4); };

// ---------------- Entrée ----------------
// Voie non présélectionnée (20.11 : des élèves de MP2D restaient en « Collège » par défaut) : au sec. II, choix obligatoire.
let draft = { system: "CH", grade: 11, track: null, minutes: 5 };

// Accueil (18.11) : un exemple JOUABLE (réponse, correction, pas à pas) qui change de sujet à chaque visite,
// tiré parmi des notions au point (chapitres repris au standard) — pour goûter l'app avant de choisir son niveau.
// 21.11 (remarque de l'auteur : « fraction irréductible » pour un élève de début de 9e) : tant que l'élève n'a pas dit
// sa classe, l'exemple vient des bases accessibles à tous (DEMO_BASE, niveau 1) ; « Je suis en … » le tire parmi les
// notions DÉJÀ VUES à cette période de l'année (années précédentes + notions de l'année ouvertes par unlock) ;
// « Pas encore vu ça ? » en tire un autre, sans rien enregistrer. Le choix de classe pré-remplit l'étape 1.
const DEMO_BASE = ["prio", "decadd", "decmul", "prop"];
let demoGrade = null, demoSkip = [];
/* 26.11 (revue élèves : visiteur avec l'aperçu France, accueil en classes suisses et essai en CHF) : aperçu France
   activé sur l'appareil → classes françaises et question d'essai localisée (€, ×). */
let demoPick = null; /* 03.12 : système choisi sur l'accueil (sélecteur Suisse · France, quand la France est disponible) */
const demoSys = () => (state && state.profile ? (state.profile.system === "FR" ? "FR" : "CH") : demoPick === "FR" && SYSTEMS.FR ? "FR" : "CH"); /* élève inscrit : son système ; 03.12 (enseignant : « quand je lance le site je suis sur France ? ») : sans profil, toujours la Suisse, même avec l'aperçu France activé (la France se choisit ensuite, …/#france) */
const DEMO_GRADES = { CH: [[9, "9e"], [10, "10e"], [11, "11e"], [12, "Sec. II<small class=\"seg-sub\">Collège, MP</small>"]] /* 26.11 (revue d'un testeur : « Sec. II » obscur) */, FR: [[6, "6e"], [7, "5e"], [8, "4e"], [9, "3e"], [10, "Lycée"]] };
function demoPoolFor(grade) {
  if (!grade) return DEMO_BASE.map((id) => [id, 1]);
  const st = Engine.newState({ system: demoSys(), grade, track: "college", minutes: 5 });
  Engine.autoInit(st);
  const seen = Object.keys(st.notions).filter((id) => ["vu", "encours"].includes(st.notions[id].status) && GEN[id]);
  // Notions de l'année ouvertes : niveau 1 seulement ; années précédentes : niveau 1 ou 2.
  /* 27.11 (revue, n° 2 : « chiffre des dizaines de 82,596 », notion de 9e, proposée en Sec. II) : seulement les notions
     de l'année et de l'année précédente (les autres seulement s'il n'y en a aucune). */
  const all = seen.map((id) => { const pl = placeOf(NOTIONS.find((n) => n.id === id), st.profile); return [id, pl && pl[0] < grade ? 2 : 1, pl ? pl[0] : 0]; });
  const near = all.filter((x) => x[2] >= grade - 1);
  return (near.length ? near : all).map(([id, lv]) => [id, lv]);
}
const demoProfile = () => (demoSys() === "FR" ? { system: "FR", grade: demoGrade || 6 } : { system: "CH", grade: Math.min(demoGrade || 9, 11) }); /* 15.12 : aussi pour le libellé (nLabelP) */
function demoQuestion() {
  let pool = demoPoolFor(demoGrade).filter(([id]) => !demoSkip.includes(id));
  if (!pool.length) { demoSkip = []; pool = demoPoolFor(demoGrade); }
  const prof = { profile: demoProfile() };
  for (let k = 0; k < 40; k++) {
    const [id, maxLv] = pool[Math.floor(Math.random() * pool.length)];
    let q; try { q = Engine.build(id, maxLv > 1 && Math.random() < 0.4 ? 2 : 1, 1 + Math.floor(Math.random() * 46655), prof.profile); } catch (e) { continue; } /* 02.12 : avec le profil (formes de la classe) */
    if (q && prof.profile.system === "FR" && Engine.horsCO(prof, id, q)) continue; /* énoncé propre à la Suisse */
    if (q && q.spec && q.spec.kind === "value" && !q.parts && q.guide && q.guide.length) return Engine.finalize(prof, id, q); /* 25.11 : règle de la calculatrice valable à tous les niveaux */
  }
  return Engine.build("prio", 1, 7);
}
function screenWelcome() {
  const q = demoQuestion(), n = NOTIONS.find((x) => x.id === q.id), fine = window.matchMedia("(pointer: fine)").matches;
  h(`${brand}
  <div class="stack"><h1>${APP_TAGLINE_FUN_HTML}</h1>
  <p class="small muted app-spoken">${APP_NAME} se dit <i>${APP_SPOKEN}</i></p> <!-- 27.11 : nom dit, discret, au premier lancement -->
  <p class="muted"><b>Un peu chaque jour, à ton niveau.</b> Une question du jour choisie pour toi, une figure, une correction immédiate. Ton grade monte avec ton travail. Pas de compte, pas de nom : ta progression reste sur ton téléphone ; rien n'est envoyé sans ton accord, seulement des statistiques anonymes si tu dis oui (<a href="#" id="envoie-lien">ce que l'app envoie</a>).</p></div>
  <div class="row welcome-pz"><a class="btn-sec small" href="#decouvrir">▶ Découvrir l'app</a><a class="btn-ghost small" href="#parents">👪 Je suis parent</a></div> <!-- 25.11 soir (revue d'un testeur : présentations introuvables pour un nouveau visiteur) -->
  ${SYSTEMS.FR && !(state && state.profile) ? `<div class="seg small" id="dsys">${[["CH", FLAG("CH") + "Suisse"], ["FR", FLAG("FR") + "France"]].map(([k, l]) => `<button aria-pressed="${demoSys() === k}" data-s="${k}">${l}</button>`).join("")}</div>` : "" /* 03.12 : choix du système (Suisse par défaut) */}
  <div class="stack"><span class="small muted">Je suis en :</span><div class="seg" id="dgrade">${DEMO_GRADES[demoSys()].map(([g, l]) => `<button aria-pressed="${g === demoGrade}" data-v="${g}">${l}</button>`).join("")}</div></div>
  <div class="card tilt" id="demo"><div class="qmeta"><span class="chip">Essaie · ${n ? nLabelP(demoProfile(), n.id) : "exemple"}</span><span class="dots"><i class="on"></i><i></i><i></i></span></div>
  <div class="qtext">${q.q}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}
  <div class="answer"><input class="ans" id="dans" inputmode="${fine ? "text" : "none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
  <div class="preview" id="dprev"></div>${keypadHtml(q.spec.kind === "value" && !q.spec.sci && (Math.abs(q.spec.value) >= 1e-3 || q.spec.value === 0) && Math.abs(q.spec.value) < 1e7 ? { ...q.spec, final: true } : q.spec)}<div class="actions"><button class="btn-primary" id="dok">Vérifier</button></div></div>
  <div id="dfb" aria-live="polite"></div>
  <div class="spread"><span></span><button class="btn-ghost small" id="dskip">Pas encore vu ça ? Autre question</button></div>
  <p class="small muted">Un autre sujet à chaque visite. Tape ta réponse comme tu veux : fractions, racines, π… le calculateur comprend.</p></div>
  <button class="btn-primary btn-big" id="go">Commencer</button>
  <button class="btn-ghost" id="restore">J'ai déjà un code de sauvegarde</button>
  <button class="btn-ghost small" id="privacy">🔒 Ce que l'app envoie</button>
  <p class="small muted"><a href="#" id="legal-lien">Mentions légales et confidentialité</a></p>`);
  const inp = document.getElementById("dans"), prev = document.getElementById("dprev"), fb = document.getElementById("dfb");
  const show = () => previewOf(inp, prev, q.spec);
  inp.oninput = show;
  bindKeypad(() => inp, show);
  const done = (ok, msg) => {
    inp.disabled = true; const kp = document.getElementById("kp"); if (kp) kp.remove(); document.getElementById("dok").remove(); prev.remove();
    fb.innerHTML = `<div class="fb ${ok ? "ok" : "hint"} pop">${ok ? "✓ Juste !" : msg}</div><div class="sol">${q.sol}</div>
      <p class="small">${ok ? "C'est ça, chaque jour : une question adaptée, puis la suivante un peu plus loin." : "Chaque jour, l'app t'aide comme ça, étape par étape."} <b>Commencer</b> pour choisir ton niveau.</p>`;
    typeset(fb);
  };
  const go = () => {
    const v = inp.value.trim(); if (!v) return;
    const r = checkAnswer(q.spec, v);
    if (r.status === "correct") { done(true); return; }
    if (r.status === "invalid" || r.status === "form") { fb.innerHTML = `<div class="fb hint pop">${escT(r.message || "Écris un nombre.")}</div>`; typeset(fb); return; }
    const d = diagPlus(q, v); /* 25.11 : comme dans les séances, erreur typique nommée, sinon l'indice */
    /* 27.11 (petit défaut noté : après une erreur, « Réessayer » et « On le fait ensemble » pas clairs) : toujours le même
       ordre, Réessayer d'abord (le champ reste ouvert), puis On le fait ensemble, puis la solution. */
    fb.innerHTML = `<div class="fb hint pop">${d ? escT(d) : r.status === "close" ? escT(r.message || "Presque !") : "<b>Pas encore.</b>" + (q.hint ? " <b>Indice</b> · " + escT(q.hint) : "")}</div>
      <div class="actions"><button class="btn-sec" id="dretry">↺ Réessayer</button><button class="btn-primary" id="dguide">🪜 On le fait ensemble</button><button class="btn-ghost" id="dsol">Voir la solution</button></div><div id="dgbox"></div>`;
    typeset(fb);
    document.getElementById("dretry").onclick = () => { fb.innerHTML = ""; inp.value = ""; show(); inp.focus({ preventScroll: true }); };
    document.getElementById("dsol").onclick = () => done(false, "Voici la solution :");
    document.getElementById("dguide").onclick = () => { inp.disabled = true; const kp = document.getElementById("kp"); if (kp) kp.remove(); document.getElementById("dok").remove(); prev.remove();
      fb.querySelector(".actions").remove(); runGuide(q, document.getElementById("dgbox"), () => {}); };
  };
  document.getElementById("dok").onclick = go;
  inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
  /* 09.12 (rapport de testeur du 08.12 : Suisse / France demandé deux fois, sur l'accueil puis « Ton école ») : le pays choisi ici
     n'est plus redemandé (lien discret « Changer de pays ») ; sans classe choisie, classe du même âge que celle du brouillon. */
  document.getElementById("go").onclick = () => { if (document.getElementById("dsys")) { const s = demoSys(); if (draft.system !== s) { draft.grade = sameAge(draft.system, draft.grade, s); draft.system = s; } draft.sysAsked = true; } screenLevel(); };
  const redraw = () => { screenWelcome(); const d = document.getElementById("demo"); if (d && d.scrollIntoView) d.scrollIntoView({ block: "nearest" }); };
  document.getElementById("dskip").onclick = () => { demoSkip.push(q.id); redraw(); };
  app.querySelectorAll("#dsys button").forEach((b) => (b.onclick = () => { demoPick = b.dataset.s; demoGrade = null; demoSkip = []; screenWelcome(); }));
  app.querySelectorAll("#dgrade button").forEach((b) => (b.onclick = () => { demoGrade = +b.dataset.v; demoSkip = []; draft.system = demoSys(); draft.grade = demoGrade; draft.fromWelcome = demoGrade; redraw(); }));
  document.getElementById("privacy").onclick = () => screenPrivacy(screenWelcome);
  document.getElementById("envoie-lien").onclick = (e) => { e.preventDefault(); screenPrivacy(screenWelcome); };
  document.getElementById("legal-lien").onclick = (e) => { e.preventDefault(); screenLegal(screenWelcome); }; /* 24.11 : mentions légales, lien discret */ /* 24.11 : promesse exacte, lien vers le détail */
  document.getElementById("restore").onclick = () => screenRestore();
}

/* Nouvelle classe (choix au premier écran ou changement dans les réglages) : nouvel état, compétences, réglages de lecture et
   points de l'année gardés, puis positionnement. 27.11 (agent ordre) : fonction à part, aussi appelée au démarrage quand
   la page a été rechargée pour exécuter le code de la nouvelle classe (window.__reprise, chargeur de docs/index.html). */
function setProfile(prof) {
  const keep = state && state.comps, keepA = state && state.a11y, keepY = state && ypSync(state), keepN = state && state.gradeNo, keepM = state && state.mineraux;
  state = Engine.newState(prof);
  if (keepY) state.yp = keepY; /* 25.11 : points de l'année archivés par ypSync (autre classe → départ Prospecteur, retour → points rendus) */
  ypSync(state); /* nouvel élève : départ à 0, avant les questions du positionnement */
  if (keepN) state.gradeNo = keepN;
  if (keep) state.comps = keep; /* changement de classe : les notes des compétences restent */
  if (keepA) state.a11y = keepA; /* et les réglages de lecture */
  if (keepM) state.mineraux = keepM; /* 06.12 : un minéral trouvé ne se perd jamais, même au changement de classe */
  Engine.autoInit(state);
  save(); startPlacement();
}
/* 09.12 : classe du même âge dans un autre système (harmos : FR = CH − 2), la plus proche s'il n'y en a pas */
function sameAge(from, g, to) { const want = harmos(from, g) - (to === "FR" ? 2 : 0), G = (SYSTEMS[to] || SYSTEMS_HIDDEN[to] || SYSTEMS.CH).grades.map(([x]) => x);
  return G.reduce((a, x) => (Math.abs(x - want) < Math.abs(a - want) ? x : a), G[0]); }
/* 09.12 (rapport de testeur du 08.12 : « avertir que la progression repart au changement de pays ») : ce qui est gardé et ce qui
   repart, vérifié dans setProfile (nouvel état) et ypSync. Gardés : réglages de lecture, minéraux, notes de compétences, pépites
   de l'année MISES DE CÔTÉ par classe (rendues au retour dans cette classe la même année). Repartent à zéro : notions, filon,
   « À polir », badges, Mathélo, séances. Affiché pour un élève déjà inscrit qui change de pays ou de classe. */
function chgWarn() {
  if (!state || !state.profile || !state.placed) return "";
  const p = state.profile, pays = draft.system !== p.system, cl = pays || draft.grade !== p.grade || (draft.system === "CH" && draft.grade >= 12 && draft.track && draft.track !== p.track);
  if (!cl) return "";
  const pts = ypPts();
  return `<div class="card flat chg-warn" role="note"><b>${pays ? "Changer de pays" : "Changer de classe"} : ta progression repart de zéro.</b>
    <p class="small">« Je sais… » (Ma progression), filon, pépites à polir, facettes des minéraux et niveau recommencent.${pts ? ` Tes ${nbFmt(pts)} pépites de ${esc(classTag(p))} sont mises de côté : elles reviennent si tu reprends cette classe cette année.` : ""} Tes minéraux, tes réglages et tes notes de compétences sont gardés.</p></div>`;
}
function screenLevel() {
  /* 25.11 soir : profil France sur un appareil sans l'aperçu activé (SYSTEMS.FR masqué) : le système de l'élève reste disponible. */
  if (!SYSTEMS[draft.system] && typeof SYSTEMS_HIDDEN !== "undefined" && SYSTEMS_HIDDEN[draft.system]) SYSTEMS[draft.system] = SYSTEMS_HIDDEN[draft.system];
  if (!SYSTEMS[draft.system]) draft.system = "CH";
  const sys = SYSTEMS[draft.system];
  if (!sys.grades.some(([g]) => g === draft.grade)) draft.grade = sys.grades.some(([g]) => g === 11) ? 11 : sys.grades[0][0];
  // 24.11 : MP 3e et 4e ajoutées (src/ch_mp3.js, src/ch_mp4.js) : le choix de la voie est demandé de la 1re à la 4e
  // (avant : voie « Collège » imposée en 3e–4e). Ancien brouillon à voie imposée : le choix redevient obligatoire.
  if (draft.autoTrack) { draft.track = null; draft.autoTrack = false; }
  const sec2 = draft.system === "CH" && draft.grade >= 12;
  /* 25.11 (revue : classe demandée deux fois) : la classe choisie sur l'écran d'accueil (« Je suis en : ») n'est pas
     redemandée ; « Sec. II » : il reste la classe (1re à 4e) et la voie. */
  const fw = !draft.keepSys && draft.system === demoSys() ? draft.fromWelcome : null, top = draft.system === "FR" ? 10 : 12; /* 26.11 : aussi en France (« Lycée ») */
  const gList = fw === top ? sys.grades.filter(([g]) => g >= top) : sys.grades;
  const gBlock = fw && fw < top && draft.grade === fw ? `<p class="small" id="gradeknown">Ta classe : <b>${esc(gradeName({ system: draft.system, grade: fw }))}</b> <button type="button" class="btn-ghost small" id="gradechg">changer</button></p>`
    : `<h3>${fw === top && draft.system === "CH" ? "Ta classe au secondaire II (Collège, MP)" : "Ta classe cette année"}</h3><div class="seg" id="grade">${gList.map(([g, n]) => `<button aria-pressed="${g === draft.grade}" data-v="${g}">${n}</button>`).join("")}</div>`;
  h(`${brand}<div class="eyebrow">Étape 1 sur 2</div><h2>Où en es-tu ?</h2>
  <div class="card flat stack">${Object.keys(SYSTEMS).length > 1 && !draft.keepSys && !draft.sysAsked /* 09.12 : déjà demandé sur l'écran d'accueil */ ? `<h3>Ton école</h3><div class="seg" id="sys">${Object.entries(SYSTEMS).map(([k, v]) => `<button aria-pressed="${k === draft.system}" data-v="${k}">${v.label}</button>`).join("")}</div>` : ""}
  ${gBlock}
  ${sec2 ? `<h3>Ta voie</h3><p class="small muted">Important : choisis ton école, le programme n'est pas le même.</p><div class="seg track-seg" id="track"><button aria-pressed="${draft.track === "college"}" data-v="college">Collège (maturité gymnasiale)</button><button aria-pressed="${draft.track === "mp"}" data-v="mp">Maturité professionnelle (CFPT, école professionnelle…)</button></div><p class="small" id="trackerr" style="color:var(--bad, #c0392b)"></p>` : ""}
  ${sec2 && draft.track === "college" && draft.grade >= 12 ? `<h3>Ton niveau de maths</h3><div class="seg track-seg" id="niv"><button aria-pressed="${draft.niv === "N"}" data-v="N">MA1 · niveau normal</button><button aria-pressed="${draft.niv === "R"}" data-v="R">MA2 · niveau avancé</button></div><p class="small" id="niverr" style="color:var(--bad, #c0392b)"></p>` : ""}</div>
  <p class="small muted">Chaque jour, l'app te propose un programme différent (un défi, une série d'automatismes, des applications…), équilibré sur la semaine. Pas de chrono : l'important, c'est de venir chaque jour.</p>
  <p class="small muted">Ensuite : au plus 5 questions pour trouver ton point de départ. Tu peux t'arrêter, tu reprendras au même endroit.</p>
  ${chgWarn()}
  <button class="btn-primary btn-big" id="next">Continuer</button>${(draft.keepSys || draft.sysAsked) && Object.keys(SYSTEMS).length > 1 ? '<button class="btn-ghost small" id="chgpays">Changer de pays</button>' : ""}`);
  const bind = (id, key, num) => app.querySelectorAll("#" + id + " button").forEach((b) => (b.onclick = () => { draft[key] = num ? +b.dataset.v : b.dataset.v; screenLevel(); }));
  /* 09.12 (rapport de testeur du 08.12 : 11e suisse → France, « 1re » présélectionnée) : au changement de pays, la classe
     présélectionnée est celle du même âge (sameAge : 11e CH = 3e FR). */
  app.querySelectorAll("#sys button").forEach((b) => (b.onclick = () => { const to = b.dataset.v; if (to !== draft.system) { draft.grade = sameAge(draft.system, draft.grade, to); draft.system = to; draft.track = null; draft.fromWelcome = null; } screenLevel(); }));
  bind("grade", "grade", true); bind("track", "track"); bind("niv", "niv");
  const gc = document.getElementById("gradechg"); if (gc) gc.onclick = () => { draft.fromWelcome = null; screenLevel(); };
  /* 25.11 soir (séparation France / romand) : élève déjà inscrit : seules les classes de son système ; le pays se change
     par un lien discret. */
  const cp = document.getElementById("chgpays"); if (cp) cp.onclick = () => { draft.keepSys = false; draft.sysAsked = false; screenLevel(); };
  // Plus de questionnaire sur les notions : celles de l'année s'ouvrent dans l'ordre du référentiel.
  document.getElementById("next").onclick = () => {
    if (draft.system === "CH" && draft.grade >= 12 && !draft.track) { document.getElementById("trackerr").textContent = "Choisis d'abord ta voie : Collège ou maturité professionnelle."; document.getElementById("track").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    /* 25.11 soir : 3e–4e du Collège, niveau MA1 (normal) ou MA2 (renforcé) obligatoire. 06.12 (enseignant : « MA1 et MA2
       n'apparaissent qu'en 3e et 4e alors que c'est dès la 1re ») : demandé dès la 1re, libellé genevois « avancé » ; en 1re–2e,
       même programme (le catalogue ne distingue N / R qu'en 3e–4e, Engine.catalog). */
    const needNiv = draft.system === "CH" && draft.grade >= 12 && draft.track === "college";
    if (needNiv && !draft.niv) { document.getElementById("niverr").textContent = "Choisis ton niveau : MA1 (normal) ou MA2 (avancé)."; document.getElementById("niv").scrollIntoView({ block: "center" }); return; }
    const prof = { system: draft.system, grade: draft.grade, track: draft.system === "CH" && draft.grade >= 12 ? draft.track : "college", minutes: draft.minutes, ...(needNiv ? { niv: draft.niv } : {}), ...(draft.plusDefi ? { plusDefi: true } : {}) /* 06.12 : « Plus de défi » garde son réglage au changement de classe */ };
    const go = () => setProfile(prof);
    // 24.11 (chargement par niveau) : les notions de la classe choisie sont chargées d'abord si besoin (docs/ seulement).
    // 27.11 (agent ordre) : si le code exécuté n'est pas exactement celui de la classe, ensurePacks recharge la page avec
    // le bon code, dans l'ordre des sources, et le choix reprend au démarrage (window.__reprise, plus bas).
    if (typeof ensurePacks !== "function") return go();
    const b = document.getElementById("next"); b.disabled = true; b.textContent = "Chargement…";
    ensurePacks(prof, true).then(go, () => { b.disabled = false; b.textContent = "Réessayer"; toast("Pas de connexion : les notions de cette classe ne sont pas encore sur ton téléphone. Réessaie une fois connecté."); });
  };
}

// ---------------- Positionnement ----------------
// Reprise (21.11, signaux muets : élèves qui ferment l'onglet en plein positionnement et recommencent tout) :
// le plan et la position sont gardés dans state.placement ; au retour, on reprend à la question suivante.
function startPlacement() {
  if (!Chap.ok(null)) return Chap.need(null, startPlacement); /* 08.12 : chapitres à la demande (positionnement : toutes les notions) */
  if (!state.placement || !state.placement.plan || !state.placement.plan.length) { state.placement = { plan: Engine.placementPlan(state), i: 0 }; save(); }
  /* 29.11 : prise en main (4 cartes, passable) avant la première question du positionnement, une fois par appareil */
  if (!state.placement.i && !tutoSeen()) return screenTuto(startPlacement);
  const plan = state.placement.plan;
  let i = state.placement.i;
  const next = () => {
    state.placement.i = i; save();
    /* 26.11 (revue p4, n° 3 : 9e très faible, positionnement 7:19 puis séance 6:46 le premier jour) : 3 questions ratées ou
       « Je ne sais pas » suffisent à situer l'élève, le positionnement s'arrête là. */
    if (i >= plan.length || (state.placement.miss || 0) >= 3) { state.placeMiss = state.placement.miss || 0; state.placed = true; state.placedOn = day(); /* 26.11 soir : série d'automatismes courte ce jour-là (Engine.autoN) */ const pr = state.placement.n ? { n: state.placement.n, ok: state.placement.ok || 0, dk: state.placement.dk || 0 } : null; delete state.placement; Engine.snapPlaced(state); /* revue p5, n° 12 */ save(); return screenPlacementDone(pr); }
    const id = plan[i], q = Engine.placementMake(state, id, i); /* 27.11 (n° 29) : 1re question au niveau 1 ; 11.12 : deux au N1, questions courtes */
    renderQuestion(q, {
      eyebrow: "Étape 2 sur 2 · question " + (i + 1) + (plan.length - i > 1 ? "" : " · la dernière !") /* 12.12 (parcours d'un élève faible de 11e) : plus de « sur 5 · encore N après celle-ci · environ N min » : le positionnement s'arrête après 3 ratés, la promesse était fausse ; « au plus 5 questions (environ 5 minutes) » reste annoncé à l'étape 1, la barre montre l'avancée */ + `<span class="pbar" aria-hidden="true"><i style="width:${Math.round((i / plan.length) * 100)}%"></i></span>`, single: true, track: "positionnement",
      /* 26.11 (revue p4, n° 5) : les ratés du positionnement ne vont plus au carnet (l'écran de fin dit « ces questions
         servaient à te situer, pas à te noter » ; le carnet de l'élève très faible ne faisait que grossir). Avant : 24.11. */
      onDone: (res) => { Engine.placementResult(state, id, res.solved ? true : res.dontKnow ? null : false, q.d, q); if (!res.solved) state.placement.miss = (state.placement.miss || 0) + 1;
        /* 09.12 : réponses comptées pour la phrase de fin (« Ton point de départ ») ; gardées avec la position (reprise) */
        const P = state.placement; P.n = (P.n || 0) + 1; if (res.solved) P.ok = (P.ok || 0) + 1; else if (res.dontKnow) P.dk = (P.dk || 0) + 1; save(); },
      onNext: () => { i++; next(); },
      onNotYet: () => { Engine.notYet(state, id); save(); toast("Noté : cette notion reviendra plus tard."); i++; next(); },
    });
    /* 24.11 (revue d'un testeur) : la police plus lisible se découvre dès la première question, pas seulement dans les Réglages. */
    if (i === 0 && typeof a11yOf === "function") {
      const eb = app.querySelector(".eyebrow"), f = a11yOf(state).font; /* le réglage reste modifiable dans ⚙️ Réglages */
      if (eb) { eb.insertAdjacentHTML("afterend", `<button type="button" class="btn-ghost small font-hint" id="fonthint" aria-pressed="${!!f}">Aa ${f ? "Police habituelle" : "Lettres difficiles à lire ? Police plus lisible"}</button>`);
        document.getElementById("fonthint").onclick = (e) => { const on = !a11yOf(state).font; state.a11y = { ...a11yOf(state), font: on ? 1 : 0 }; save(); uiApply(); e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = "Aa " + (on ? "Police habituelle" : "Lettres difficiles à lire ? Police plus lisible"); }; }
    }
  };
  next();
}

// ---------------- Prise en main (29.11) ----------------
/* 29.11 (3 commentaires de l'auteur, 28.11 : « activité d'introduction où on manipule le pavé : tape √36, x² + 6x + 9,
   y = 3x + 5 » ; « certaines questions se résolvent en tapant un calcul, d'autres n'attendent qu'une valeur, irréductible si
   fraction » ; « présenter la zone brouillon : certaines questions se font de tête, d'autres demandent papier-crayon »).
   Décision de l'enseignant (29.11) : 3 cartes courtes (pavé : √36, x² + 6x + 9, y = 3x + 5 ; calcul ou valeur seule ; tête ou papier) (≈ 20 s chacune), au premier lancement
   AVANT le positionnement, toujours passables (« Passer » en haut, « Suivant » sans obligation), rejouables depuis
   Réglages (« 🧭 Prendre en main »). Vrai pavé (keypadHtml, bindKeypad), vraie saisie (checkAnswer) et vrai brouillon
   (scratchHtml). Vu une fois par appareil (UI.tuto, réglages m2m-ui), jamais pendant une séance. */
const tutoSeen = () => !!UI.tuto;
const tutoMark = () => { UI.tuto = 1; uiSave(); };
const tutoCards = () => {
  const fr = isFR(), cur = fr ? "€" : "fr.";
  /* 13.12 (enseignant : « primordial de travailler avec du papier/crayon à côté ; on saisit les réponses avec le téléphone mais on
     travaille souvent comme en classe ») : carte papier-crayon EN PREMIER (avant : dernière, « De tête ou sur papier ? », brouillon en avant) */
  return [
    { t: "Une feuille et un crayon à côté", paper: 1, intro: "Avant de commencer, prends <b>une feuille et un crayon</b>. Avec " + APP_NAME + ", on travaille comme en classe : tu cherches, tu fais un schéma, tu poses tes calculs <b>sur papier</b>. Le téléphone sert seulement à <b>taper ta réponse</b>.", tasks: [] },
    { t: "Le pavé de l'app", intro: "Tu réponds avec le pavé de l'app, comme sur une calculatrice. Essaie :", tasks: [
      { q: "Tape <b>√36</b> : touche √, puis 3 et 6.", spec: { kind: "value", value: 6 }, need: /√|sqrt/i, needMsg: "Bonne valeur ! Mais ici, on essaie la touche √ : tape √36.", ok: "✓ L'app comprend : \\(\\sqrt{36} = 6\\)." },
      { q: "Tape <b>x² + 6x + 9</b> : touche x, puis ^ (puissance) et 2, puis + 6x + 9.", spec: { kind: "expr", expr: "x^2+6*x+9" }, need: /\^|²/, needMsg: "Utilise la touche ^ pour le carré : x ^ 2.", ok: "✓ Sous le champ, l'aperçu montre ce que l'app a compris : vérifie-le avant de valider." },
      { q: "Tape l'équation de la droite <b>y = 3x + 5</b>.", spec: { kind: "expr", expr: "3*x+5" }, need: /=/, soft: 1, needMsg: "C'est juste ! Tu peux aussi taper « y = » devant (touches y et =).", ok: "✓ « y = 3x + 5 » ou « 3x + 5 » : les deux sont acceptés. Pas besoin du signe × entre 3 et x." }] },
    { t: "Calcul ou valeur seule ?", intro: "Deux sortes de questions. Le pavé te dit laquelle.", tasks: [
      { tag: "🧮 Ici, tu peux taper le calcul", q: `11 cahiers à 3,45 ${cur} pièce : tape le calcul \\(3{,}45 \\cdot 11\\).`, spec: { kind: "value", value: 37.95 }, need: /[*·×]/, soft: 1, needMsg: "C'est le bon prix ! Ici, tu peux aussi taper le calcul lui-même : 3,45 × 11.", ok: "✓ L'app a fait le calcul : 37,95. <b>Pavé avec ( ), × et ^</b> : le calcul tapé est accepté." },
      { tag: "🎯 Ici, on veut la valeur seule", q: "Écris \\(\\dfrac{10}{16}\\) sous forme de fraction irréductible.", spec: { kind: "value", value: 0.625, final: true, frac: true }, ok: "✓ \\(\\dfrac{5}{8}\\) : la valeur seule, et une fraction irréductible. <b>Pavé avec seulement des chiffres et « / »</b> : on attend le résultat, pas le calcul." }] },
  ];
};
function screenTuto(done, from = "premier") {
  const C = tutoCards(), N = C.length;
  let k = 0;
  const end = () => { tutoMark(); done(); };
  const card = () => {
    const c = C[k], last = k === N - 1;
    const dots = `<span class="dots" aria-hidden="true">${C.map((_, i) => `<i${i <= k ? ' class="on"' : ""}></i>`).join("")}</span>`;
    const body = c.paper ? `<p>${c.intro}</p>
      <div class="tuto-ex"><b>📝 Sur ta feuille</b><span>« Résous \\(3(x - 2) = 2x + 5\\) » : écris les étapes sur ta feuille, puis tape seulement la solution : \\(11\\). Pour un problème ou une figure, pareil : schéma et calculs sur papier.</span></div>
      <div class="tuto-ex"><b>🧠 De tête</b><span>« 25 % de 80 ? » Un quart de 80 : <b>20</b>. Les questions courtes se font de tête : tu tapes directement la réponse.</span></div>
      <p class="small">Pour un tout petit calcul en passant, sous chaque question : <b>✏️ Brouillon</b>, et tu écris avec le doigt. Il ne remplace pas ta feuille. Essaie :</p>${scratchHtml()}`
      : `<p>${c.intro}</p><div id="tutask"></div>`;
    h(`${brand}<div class="spread tuto-top"><div class="eyebrow">🧭 Prise en main · ${k + 1} sur ${N}</div><button type="button" class="btn-ghost small" id="tskip">Passer</button></div>
    <div class="card pop stack tuto-card"><div class="qmeta"><h2>${c.t}</h2>${dots}</div>${body}</div>
    <div class="actions tuto-nav">${k ? '<button type="button" class="btn-ghost" id="tprev">← Retour</button>' : ""}<button type="button" class="${last ? "btn-primary btn-big" : c.paper ? "btn-primary" : "btn-sec"}" id="tnext">${last ? (from === "premier" ? "C'est parti ! Trouvons ton point de départ" : "J'ai compris") : "Suivant →"}</button></div>`);
    document.getElementById("tskip").onclick = end;
    document.getElementById("tnext").onclick = () => { if (last) return end(); k++; card(); };
    if (k) document.getElementById("tprev").onclick = () => { k--; card(); };
    if (c.paper) { bindScratch(null); return; }
    let j = 0;
    const box = document.getElementById("tutask");
    const task = () => {
      const T = c.tasks[j], fine = window.matchMedia("(pointer: fine)").matches;
      box.innerHTML = `${T.tag ? `<div class="tuto-tag">${T.tag}</div>` : ""}<div class="qtext">${T.q}</div>
        <div class="answer"><input class="ans" id="tans" inputmode="${fine ? "text" : "none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
        <div class="preview" id="tprevw"></div>${keypadHtml(T.spec)}<div class="actions"><button type="button" class="btn-primary" id="tok">Vérifier</button></div></div><div id="tfb" aria-live="polite"></div>`;
      typeset(box);
      const inp = document.getElementById("tans"), prev = document.getElementById("tprevw"), fb = document.getElementById("tfb");
      const show = () => previewOf(inp, prev, T.spec);
      inp.oninput = show; bindKeypad(() => inp, show);
      const go = () => {
        const v = inp.value.trim(); if (!v) return;
        const r = checkAnswer(T.spec, v);
        if (r.status === "correct" && T.need && !T.need.test(v)) { fb.innerHTML = `<div class="fb hint pop"><span>${T.needMsg}</span></div>`; typeset(fb); if (!T.soft) return; } /* soft : bonne valeur sans le geste visé, acceptée avec le conseil */
        else if (r.status !== "correct") { fb.innerHTML = `<div class="fb hint pop">${r.message ? escT(r.message) : "Pas tout à fait : regarde l'aperçu sous le champ, puis réessaie."}</div>`; typeset(fb); return; }
        const more = j + 1 < c.tasks.length;
        inp.disabled = true; ["kp", "tok"].forEach((x) => { const e = document.getElementById(x); if (e) e.remove(); });
        fb.insertAdjacentHTML("beforeend", `<div class="fb ok pop"><span>${T.ok}</span></div>${more ? '<div class="actions"><button type="button" class="btn-primary" id="tmore">À toi : encore une →</button></div>' : ""}`);
        typeset(fb);
        if (!more) document.getElementById("tnext").className = last ? "btn-primary btn-big" : "btn-primary"; /* carte finie : « Suivant » devient le bouton principal */
        if (more) document.getElementById("tmore").onclick = () => { j++; task(); };
        fbInView(fb);
      };
      document.getElementById("tok").onclick = go; inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
    };
    task();
  };
  card();
}

/* 09.12 (décision 7 de l'enseignant du 08.12) : PLUS DE BARRES PAR THÈME à la fin du positionnement. Engine.themeLevels
   moyenne toutes les notions d'un thème, testées ou non : avec 3 à 5 questions, les barres restaient toujours au milieu,
   une mesure qui ne dépendait pas des réponses. À la place : une phrase vraie (réussites sur réponses, « Je ne sais pas »
   compris ; jamais « solides bases » après un « Je ne sais pas ») et les 2–3 notions de la première séance, nommées.
   La séance annoncée est celle qui sera servie (firstPlan, repris par startSession le même jour). Barres : Mon butin seulement.
   pr = { n, ok, dk } (compté pendant le positionnement) ; sans lui (ancien positionnement en cours), relu dans les notions
   marquées placed (placementResult : m = 0,75 réussie, 0,2 « Je ne sais pas », 0,3 ratée). */
let firstPlan = null;
function placementSentence(pr) {
  const { n, ok, dk } = pr, fail = n - ok - dk, q = (k) => k + " question" + (k > 1 ? "s" : "");
  if (!n) return "C'est fait ! L'app va apprendre à te connaître au fil des séances.";
  const head = ok === n ? (n === 1 ? "Tu as réussi la question" : `Tu as réussi les ${q(n)}`) : ok ? `Tu as réussi ${ok === 1 ? "une" : ok} question${ok > 1 ? "s" : ""} sur ${n}` : `Aucune réussite sur ${q(n)}`;
  const idk = dk ? ` ; tu as répondu « Je ne sais pas » à ${dk === 1 ? "une" : dk}${fail ? `, ${fail === 1 ? "une autre était fausse" : fail + " étaient fausses"}` : ""}` : fail && ok ? ` ; ${fail === 1 ? "une était fausse" : fail + " étaient fausses"}` : "";
  const end = ok === n ? " : de solides bases. On va pouvoir avancer vite vers les notions de ton année."
    : !ok ? ". Ces questions servaient à te situer, pas à te noter : on commence par les bases, à ton rythme, et ça va monter."
    : dk ? ". C'est noté : ce que tu ne sais pas encore passe en premier, sans pénalité."
    : ". L'app sait maintenant quoi consolider avec toi.";
  return head + idk + end;
}
function screenPlacementDone(pr) {
  if (!pr || !pr.n) { const P = Object.values(state.notions).filter((s) => s.placed); pr = { n: P.length, ok: P.filter((s) => s.m >= 0.75).length, dk: P.filter((s) => s.m < 0.25).length }; }
  const fmt = Engine.todayFormat(state), plan = Engine.planSession(state, fmt);
  firstPlan = { d: day(), fmt, plan, st: state }; /* st : seulement pour cet élève (pas après une restauration ou un autre profil) */
  h(`${brand}<h2>Ton <span class="mark">point de départ</span></h2>
  <p class="placement-cheer">${esc(placementSentence(pr))}</p>
  ${"" /* 16.12 (enseignant : « le texte lié à ma première séance n'est pas forcément exact, donc superflu ») : plus de carte « Ta première séance » (notions annoncées fausses dès que l'élève choisit En ce moment en classe, précise son chapitre ou revient un autre jour) */}
  <div class="card flat"><p class="small muted">Les notions de ton année s'ajoutent au fur et à mesure, dans l'ordre du programme. Si une question porte sur quelque chose que tu n'as pas encore vu en classe, touche « Pas encore vu en classe » : elle reviendra plus tard, sans pénalité.</p></div>
  <button class="btn-primary btn-big" id="go">Commencer</button>`);
  document.getElementById("go").onclick = screenHome;
}

// ---------------- Accueil ----------------
/* 28.11 (décision de l'enseignant, « pépites seul score ») : un seul score à poursuivre, les pépites (accueil, en-tête,
   bilan). Le Mathélo devient un indicateur de NIVEAU, visible seulement dans Mon butin : carte « Mon niveau », palier en
   mots, jauge, nombre en petit, évolution sur plusieurs semaines (pas séance par séance). Plus de Mathélo à la fin du
   positionnement ni dans Mes grades. Le moteur l'utilise comme avant (aucun calcul changé).
   Paliers (proposition, tools/pepite_ecrans.md) : écart au Mathélo typique de FIN d'année de la classe (ELO_REF, engine.js) ;
   une rentrée normale (départ = repère − 50) tombe sur « en bonne voie ». */
const NIVEAUX = [[-Infinity, "à consolider"], [-300, "en construction"], [-150, "en bonne voie"], [-40, "au niveau attendu"] /* 28.11 : validé par l'enseignant (« de fin d'année » → « au niveau attendu ») */, [60, "solide"], [200, "très solide"]];
function niveauOf(st) {
  const p = st.profile, h = harmos(p.system, p.grade), ref = (ELO_REF.find((x) => x[0] === h) || ELO_REF[ELO_REF.length - 1])[1];
  const r = st.elo.r, gap = r - ref, mot = NIVEAUX.filter(([at]) => gap >= at).pop()[1];
  return { r, mot, i: NIVEAUX.findIndex(([, m]) => m === mot), ref, titre: /^au /.test(mot) ? "A" + mot.slice(1) : "Niveau " + mot /* « Au niveau attendu », « Niveau solide » */, pct: Math.max(4, Math.min(100, Math.round(((gap + 450) / 750) * 100))) };
}
/* 15.12 : « Mon niveau » devient la fin de la carte « Ma semaine » (weekCard) : niveauBody = son contenu, sans carte. */
function niveauCard() { return `<div class="card flat stack niv-card" id="mon-niveau">${niveauBody()}</div>`; }
function niveauBody() {
  const e = state.elo, nv = niveauOf(state), log = e.log || [], today = day();
  const at = (d) => { const L = log.filter((x) => x[0] <= d); return L.length ? L[L.length - 1][1] : null; };
  /* une valeur par semaine, 8 semaines au plus (la courbe ne suit pas chaque séance) */
  const W = [7, 6, 5, 4, 3, 2, 1, 0].map((k) => (k ? at(addDays(today, -7 * k)) : e.r)).filter((v) => v !== null);
  let evo = "Ton évolution apparaîtra après deux semaines d'entraînement.", spark = "";
  if (W.length >= 3) {
    const n = Math.min(4, W.length - 1), d = e.r - W[W.length - 1 - n];
    evo = d >= 25 ? `↗ En hausse sur ${n} semaines.` : d <= -25 ? "↘ Un peu en baisse ces dernières semaines : les questions suivent ton niveau, la pratique le fait remonter." : `→ Stable sur ${n} semaines.`;
    const lo = Math.min(...W) - 15, hi = Math.max(...W) + 15, X = (i) => (i / (W.length - 1)) * 300, Y = (v) => 52 - ((v - lo) / (hi - lo)) * 48;
    const line = W.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ");
    spark = `<svg class="spark" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="${line} L300,56 L0,56 Z"/><path class="l" d="${line}"/></svg>`;
  }
  const prov = Engine.isProvisional(state) ? ` <span class="badge">se précise</span>` : "";
  /* 28.11 (enseignant : Mathélo trop discret, « en fin de phrase en gris ») : ligne à part, nombre surligné en jaune */
  return `<div class="eyebrow">📈 Mon niveau</div><h3>${esc(nv.titre)}${prov}</h3>
    <p class="niv-elo">Ton Mathélo actuel : <span class="mark">${e.r}</span></p>
    <span class="pbar niv-bar" role="img" aria-label="${esc(nv.titre)}"><i style="width:${nv.pct}%"></i></span>
    <p class="small">${evo}</p>${spark}
    <p class="small muted">Ton niveau suit tes réponses : il monte et descend, c'est normal. Ton grade, lui, monte avec tes pépites, qui ne se perdent jamais.</p>`;
}
// Grades de l'année (25.11, décision de l'enseignant « Progrès de l'année ») : l'échelle de ⛏️ Prospecteur (🌱 Pousse avant le 09.12, décision de l'enseignant du 08.12) à 🌟 Légende se
// parcourt PAR CLASSE et RECOMMENCE CHAQUE ANNÉE (rentrée au 15 août, ou changement de classe). On monte avec des points
// de l'année gagnés par le travail et la réussite ; le Mathélo (niveau, échelle continue) reste à part et ne change pas le grade.
// Avant le 25.11, le grade était dérivé du Mathélo (un nouvel élève de 11e démarrait « Stratège »).
// Paliers : 150 k + 15 k² arrondi à 50 (de plus en plus espacés). Simulation (tests/grades_annee.html, rentrée le 24.08,
// vacances genevoises) : élève régulier moyen (4 séances par semaine, 60 % de réussite) → Expert (milieu) vers la mi-mars ;
// très assidu et très bon → Légende vers la mi-juin ; en difficulté mais assidu → Bâtisseur à Noël, Expert en mai.
const GRADES = [[0, "⛏️", "Prospecteur"] /* 09.12 : ex-« 🌱 Pousse » (aucun numéro de collection au palier 0 : rien d'enregistré sous ce nom) */, [150, "✏️", "Apprenti"], [350, "📏", "Arpenteur"], [600, "🧮", "Calculateur"], [850, "📐", "Bâtisseur"],
  [1100, "🗺️", "Explorateur"], [1450, "🔦", "Enquêteur"], [1800, "🔭", "Chercheur"], [2150, "♟️", "Stratège"], [2550, "🦉", "Penseur"],
  [3000, "🥇", "Expert"], [3450, "🎓", "Érudit"], [3950, "🧪", "Savant"], [4500, "🏆", "Maître"], [5050, "🧬", "Inventeur"],
  [5600, "💎", "Virtuose"], [6250, "🪐", "Astronome"], [6900, "👑", "Génie"], [7550, "⚡", "Prodige"], [8250, "🌌", "Visionnaire"], [9000, "🌟", "Légende"]];
// Barème : question faite +1 ; réussie +2, du premier coup +1, niveau 2 à 4 : +1 à +3 ; partiellement juste +1 ;
// « Refaire avec d'autres valeurs » : 0 ; séance finie (3 questions au moins) +10, deux par jour au plus ; erreur effacée
// du carnet +5 ; plafond de 40 points par jour pour tout cela. Problème de la semaine réussi : +10, hors plafond, une fois par semaine.
const YP = { cap: 40, session: 10, carnet: 5, weekly: 30, /* 28.11 (commentaires de l'auteur : le problème rapportait moins qu'une séance) : 10 → 30 */ start: "08-15" };
const schoolYear = (d = day()) => +d.slice(0, 4) - (d.slice(5) >= YP.start ? 0 : 1);
const yearLabel = (y) => y + "-" + String(y + 1).slice(2);
// Classe dans le système de l'élève : « 11e », « 2e Coll. », « MP 1re », et pour un profil France « 4e », « 2nde », « Tle ».
function classTag(p) {
  if (!p) return "";
  if (p.system === "FR") return gradeName(p);
  const y = p.grade >= 12 ? (p.grade === 12 ? "1re" : p.grade - 11 + "e") : p.grade + "e";
  return p.grade < 12 ? y : p.track === "mp" ? "MP " + y : y + " Coll.";
}
const ypKey = (p, d) => schoolYear(d) + "|" + p.system + "|" + (p.track === "mp" ? "mp" : "co") + "|" + p.grade;
// Migration (25.11) : pour un état d'avant les grades de l'année, points reconstitués depuis state.history (jours de
// l'année scolaire en cours) : par jour, questions + 3 × score + une séance (10), plafonné à 40 comme le barème.
// Sans historique de l'année mais avec des questions déjà faites : petit bonus d'effort (1 point par question, 50 au plus).
function ypMigrate(s, k, d) {
  const from = schoolYear(d) + "-" + YP.start;
  const pd = (x) => Math.min(YP.cap, Math.round(x.n + 3 * (x.score || 0)) + YP.session), H = (s.history || []).filter((x) => x && x.date >= from && x.date <= d && x.n > 0);
  let pts = H.reduce((a, x) => a + pd(x), 0);
  if (!pts && s.elo && s.elo.n > 0) pts = Math.min(50, s.elo.n);
  const t = H.find((x) => x.date === d), dp = t ? pd(t) : 0; /* aujourd'hui déjà compté : le plafond du jour en tient compte */
  return { k, c: classTag(s.profile), pts, d, dp, ds: t ? 1 : 0, past: [], mig: d };
}
// Points de l'année, à jour de la date et de la classe : nouvelle année ou autre classe → archivés dans past (souvenir),
// départ à 0 (Prospecteur). Retour à une classe déjà suivie la même année (profil changé par erreur) : ses points reviennent.
function ypSync(s = state, d = day()) {
  if (!s || !s.profile) return null;
  const k = ypKey(s.profile, d);
  if (!s.yp) s.yp = ypMigrate(s, k, d);
  const y = s.yp;
  if (y.k !== k) {
    const past = (y.past || []).filter((x) => x.k !== y.k);
    /* 30.11 (commentaires de l'auteur : « problème de la semaine : 7 pépites seulement ») : le bonus de la semaine était
       retenu pour tout l'appareil ; gagné dans une classe, il était refusé dans la suivante. Il suit maintenant la classe. */
    if (y.pts > 0 || y.wk) past.push(Object.assign({ k: y.k, c: y.c, p: y.pts }, y.wk ? { w: y.wk } : {}));
    const back = past.find((x) => x.k === k);
    Object.assign(y, { k, c: classTag(s.profile), pts: back ? back.p : 0, wk: back ? back.w : undefined, d: null, dp: 0, ds: 0, past: past.filter((x) => x !== back).slice(-12) });
  }
  return y;
}
// Ajoute des points (kind : "s" séance, "w" problème de la semaine, sinon question ou carnet) ; renvoie les points comptés.
function ypAdd(s, n, kind, d = day()) {
  const y = ypSync(s, d);
  if (!y || !(n > 0)) return 0;
  if (kind === "w") { const w = Engine.weekOf(d); if (y.wk === w) return 0; y.wk = w; y.pts += n; return n; }
  if (y.d !== d) { y.d = d; y.dp = 0; y.ds = 0; }
  if (kind === "s") { if (y.ds >= 2) return 0; y.ds++; }
  const g = Math.max(0, Math.min(n, YP.cap - y.dp));
  y.dp += g; y.pts += g;
  return g;
}
// Points d'une réponse (avant plafond).
function ypPoints(d, res, redo) {
  if (redo || !res || res.dontKnow) return 0; /* 30.11 (commentaire de l'auteur : « je skip tout et je gagne quand même des pépites ») : question passée (« Je ne sais pas », « Voir le corrigé ») = 0 */
  return 1 + (res.solved ? 2 + (res.tries === 1 ? 1 : 0) + Math.max(0, Math.min(3, (d || 1) - 1)) : res.partial ? 1 : 0);
}
const ypPts = () => { const y = ypSync(); return y ? y.pts : 0; };
const nbFmt = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, isFR() ? "\u202f" : "'");
// Grades « collector » (22.11) : chaque grade atteint reçoit un numéro, le rang de l'appareil parmi ceux qui l'ont
// atteint (Apps Script, …/exec?grade=…&app=…). Gardé dans state.gradeNo ; demandé au passage du grade ou à l'ouverture de « Mes grades ».
// 25.11 (grades de l'année) : seuls les grades atteints cette année sont demandés et affichés. Le serveur redonne toujours
// le même numéro au même appareil : un numéro reçu avec l'ancien système (Mathélo) réapparaît quand le grade est atteint à nouveau.
function gradeNumbers(done) {
  if (!canSend()) return;
  const r = ypPts(), no = (state.gradeNo = state.gradeNo || {});
  const todo = GRADES.filter(([at, , name]) => at && r >= at && !no[name]).map(([, , name]) => name);
  todo.forEach((name) => fetch(VOTE_ENDPOINT + "?grade=" + encodeURIComponent(name) + "&app=" + encodeURIComponent(deviceId()))
    .then((x) => x.json()).then((j) => { if (j && j.n) { no[name] = j.n; save(); if (done) done(); } }).catch(() => {}));
}
function gradeCard(name) {
  const G = GRADES.find((x) => x[2] === name); if (!G) return;
  const au = isAuthor(), n = au ? 0 : (state.gradeNo || {})[name]; /* 22.11 : l'auteur est le numéro 0 */
  document.querySelectorAll(".collector-bg").forEach((x) => x.remove());
  document.body.insertAdjacentHTML("beforeend", `<div class="collector-bg" role="dialog" aria-label="Carte du grade ${name}"><div class="collector pop">
    <div class="eyebrow">Grade collector</div><div class="col-ic">${G[1]}</div><h2>${name}</h2>
    ${G[0] ? `<div class="col-no">${n != null ? "#" + n : "# …"}</div>` : ""}
    ${G[0] && au ? `<div class="col-exp">le créateur de l'app</div>` : G[0] && n ? `<div class="col-exp">${n === 1 ? "1<sup>er</sup>" : n + "<sup>e</sup>"} utilisateur à obtenir ce grade</div>` : ""}
    <p class="small muted">${!G[0] ? "Le grade de départ : tout le monde commence ici à la rentrée." : au ? "Avant tous les utilisateurs : le numéro 0." : n ? `Ton numéro de collection : le rang auquel tu as atteint le grade ${name}, parmi tous les utilisateurs de l'app.` : "Le numéro (ton rang parmi les utilisateurs qui ont atteint ce grade) arrive dès que l'app est en ligne."}</p>
    ${G[0] ? `<p class="small muted">Atteint à ${nbFmt(G[0])} pépites de l'année.</p>` : ""}
    <button type="button" class="btn-primary" id="colx">Fermer</button></div></div>`);
  const bg = document.querySelector(".collector-bg");
  bg.onclick = (e) => { if (e.target === bg || e.target.id === "colx") bg.remove(); };
}
// Grade pour un nombre de points de l'année ; title = nom et classe (« Explorateur · 11e » ; espace insécable avant le point :
// le filtre France (frThouPart) change « · » entouré d'espaces en « × »).
function gradeOf(r) {
  let i = 0; while (i + 1 < GRADES.length && r >= GRADES[i + 1][0]) i++;
  const [lo, ic, name] = GRADES[i], nx = GRADES[i + 1], c = state && state.profile ? classTag(state.profile) : "";
  return { i, ic, name, title: name + (c ? "\u00a0· " + c : ""), lo, next: nx ? { at: nx[0], ic: nx[1], name: nx[2] } : null, pct: nx ? Math.round(((r - lo) / (nx[0] - lo)) * 100) : 100 };
}
// Page « Mes grades » (21.11 ; 25.11 : grades de l'année) : grade et points de l'année, barème, échelle, années passées, courbe du Mathélo.
function screenGrades() {
  if (!state.eloSeen) { state.eloSeen = true; save(); }
  const y = ypSync(), r = y.pts, g = gradeOf(r);
  const past = (y.past || []).map((x) => { const G = GRADES.filter(([at]) => x.p >= at).pop(); return `<li>${esc(x.c)} · ${yearLabel(+x.k.split("|")[0])} : ${G[1]} ${G[2]} atteint</li>`; }).reverse().join("");
  h(`${brand}${backTop()}<div class="eyebrow">Grades de l'année\u00a0· ${esc(y.c)}</div><h2>Mes grades</h2>
  <div class="card stack grade-now"><div class="ic-row"><button type="button" class="ic grade-big grade-open" data-g="${g.name}" aria-label="Voir la carte du grade ${g.name}">${g.ic}</button><div><div class="eyebrow">Mon grade</div><h2>${esc(g.title)}</h2><div class="small muted"><span class="yp-gems">${NUG_IC} ${nbFmt(r)} ${r > 1 ? "pépites" : "pépite"}</span> trouvée${r > 1 ? "s" : ""} cette année : elles ne se perdent jamais.</div></div></div>
    ${g.next ? `<div class="stack" style="gap:4px"><span class="pbar"><i style="width:${g.pct}%"></i></span><span class="small">Prochain grade : <b>${g.next.ic} ${g.next.name}</b>, encore ${nbFmt(g.next.at - r)} pépites.</span></div>` : '<p class="small">Le plus haut grade : bravo !</p>'}</div>
  <div class="card flat stack yp-rules"><h3>Gagner des pépites</h3><p class="small">Question faite <b>+1</b>, réussie <b>+2</b>, du premier coup <b>+1</b>, difficile jusqu'à <b>+3</b> ; séance finie <b>+10</b> ; pépite polie <b>+5</b> ; problème de la semaine réussi <b>+${YP.weekly}</b>.</p>
    <p class="small muted">Au plus ${YP.cap} pépites par jour (hors problème de la semaine) ; « Refaire » ne rapporte rien. Tout le monde repart ⛏️ Prospecteur à la rentrée et au changement de classe.</p></div>
  <div class="card flat stack"><h3>L'échelle de l'année</h3><p class="small muted">Touche un grade atteint pour voir sa carte.</p>
    <ol class="grades">${GRADES.slice().reverse().map(([at, ic, name]) => { const st = r >= at ? (g.name === name ? "cur" : "ok") : "todo";
      const no = st !== "todo" && at && (isAuthor() ? "0" : (state.gradeNo || {})[name]);
      return `<li class="${st}"><span class="g-ic">${st !== "todo" && at ? `<button type="button" class="grade-open" data-g="${name}" aria-label="Voir la carte du grade ${name}">${ic}</button>` : ic}</span><span class="g-n">${name}${st === "cur" ? " <span class=\"badge\">toi</span>" : ""}${no ? ` <small class="g-no" title="${no}e utilisateur à obtenir ce grade">#${no}</small>` : ""}</span><span class="g-at">${at ? nbFmt(at) : "–"}</span></li>`; }).join("")}</ol></div>
  ${past ? `<div class="card flat stack yp-past"><h3>Souvenirs</h3><ul class="small">${past}</ul></div>` : ""}
  <button class="btn-primary btn-big" id="back">Retour</button>`);
  document.getElementById("back").onclick = screenHome; document.getElementById("backtop").onclick = screenHome;
  gradeNumbers();
  const cur = app.querySelector(".grades li.cur"); if (cur) cur.scrollIntoView({ block: "center" });
  window.scrollTo(0, 0);
}
// Bandeau Mathélo (14.11, demande de l'utilisateur : « on a envie de le voir monter ») : sur tous les cadres de l'accueil.
// 22.11 : bandeau compact sur une ligne (chiffre, grade, barre vers le grade suivant) ; la courbe est dans « Mes grades ».
// 25.11 : le grade est celui de l'année (points de l'année), le chiffre reste le Mathélo.
/* 26.11 (décision de l'enseignant) : Mathélo caché par défaut. L'accueil montre le grade et les points de l'année ; le
   Mathélo se consulte sur demande dans Progrès (« Mes grades »). Son calcul ne change pas. */
function eloBanner() {
  const r = ypPts(), g = gradeOf(r);
  return `<button type="button" class="elo-band elo-compact" id="eloband" aria-label="Grade ${g.title}, ${nbFmt(r)} pépites cette année, voir mes grades">
    <span class="eb-num"><b class="num">${nbFmt(r)}</b><span class="eb-unit">${r > 1 ? "pépites" : "pépite"}</span></span> <!-- 27.11 : unité sous le nombre, visible à toutes les largeurs -->
    <span class="eb-grade"><b><span class="eb-gic" aria-hidden="true">${g.ic}</span> ${esc(g.title)}</b>${g.next ? `<span class="pbar"><i style="width:${g.pct}%"></i></span><span class="eb-next">${g.next.ic} ${g.next.name} dans ${nbFmt(g.next.at - r)} ${NUG_IC}</span>` : ""}</span>
    <span class="eb-chev" aria-hidden="true">›</span></button>`;
}
/* 09.12 : themeBars retirée (seul usage : la fin du positionnement). Mon butin montre les thèmes par la carte de progression. */

// Accueil en cadres (14.11, principe du projet Etalon) : une barre d'onglets fixe en bas, un cadre par sujet
// qui tient sur un écran, passage d'un cadre à l'autre en glissant le doigt. Réglages derrière la roue dentée.
let homeTab = "today";
const weekKey = () => { const d = new Date(); return d.getFullYear() + "-" + Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 6048e5); };
const HOME_TABS = [
  // Calendrier avec le jour pointé (14.11 : l'ancien soleil à rayons rappelait, d'un coup d'œil, l'étoile de David).
  ["today", "Aujourd'hui", '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15.2" r="1.8" fill="currentColor" stroke="none"/>'],
  // Loupe avec « ? » (21.11 : l'étoile ne disait rien ; 🧩 🏔️ 🎯 💡 déjà pris ailleurs dans l'app).
  /* 27.11 (portes d'entrée de l'app, validées par l'enseignant) : « La mine » = une pioche (la loupe « ? » passe aux Trésors cachés). */
  ["prob", "La mine", '<path d="M14.2 8.6L4.5 20.5" stroke-width="2.6"/><path d="M6.8 3.4Q16.6 1.6 21 12.6" stroke-width="2.4"/><path d="M12.4 5.6l3.6 3.2"/>'],
  ["test", "Jour J", '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'],
  /* 27.11 (enseignant) : « Mon butin » = un coffre, simple dessin (aucune mécanique de butin). */
  ["prog", "Mon butin", '<path d="M4 10a8 5 0 0 1 16 0"/><rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M4 13h16"/><rect x="10.5" y="11.5" width="3" height="4" rx=".8" fill="currentColor" stroke="none"/><path d="M8 7.5v2.5M16 7.5v2.5"/>'],
];
// Série en jeu (21.11, amélioration UX 2 : 31 % des appareils reviennent un 2e jour) : rappel discret tant que la séance du jour n'est pas faite.
function streakNudge() {
  const s = state.streak, today = day();
  if (s.count && s.last === addDays(today, -2) && Engine.jokerFree(state)) return `<div class="streak-nudge small"><span>🛡️</span><span><b>Joker de filon</b> : tu as manqué hier, mais ton filon de ${s.count} jours continue si tu fais ta séance aujourd'hui (un joker par semaine).</span></div>`;
  if (!s.count || s.last === today || s.last !== addDays(today, -1)) return "";
  return `<div class="streak-nudge small"><span>🔥</span><span><b>Ton filon : ${s.count} ${s.count > 1 ? "jours" : "jour"}</b> · une séance aujourd'hui et tu passes à ${s.count + 1}${s.count + 1 > (s.best || 0) ? " (record !)" : ""}</span></div>`;
}
// Rappel de sauvegarde (21.11) : tout est sur le téléphone ; après 7 jours de pratique sans code de sauvegarde
// (ou un code de plus de 30 jours), une carte propose d'en faire un. « Plus tard » : de nouveau dans 7 jours.
function backupCard() {
  const days = (state.history || []).filter((x) => Engine.practiced(x)).length /* 09.12 */, last = UI.lastBackup, later = UI.backupLater;
  if (days < 7 || (last && addDays(last, 30) > day()) || (later && addDays(later, 7) > day())) return "";
  return `<div class="card flat stack backup-card"><div class="ic-row"><span class="ic">💾</span><div><b>Sauvegarde ta progression</b><div class="small muted">${days} jours de pratique, et tout est sur ce téléphone : un téléphone changé ou un cache vidé, et tout est perdu. Un code suffit pour tout récupérer.</div></div></div>
    <div class="row"><button class="btn-primary" id="bkgo">Faire mon code de sauvegarde</button><button class="btn-ghost small" id="bkno">Plus tard</button></div></div>`;
}
// Mathélo et grades expliqués (24.11, revue d'un testeur : « Mathélo », « Arpenteur »… ne disent rien au premier passage).
// Pour qui a passé la visite guidée avant la bulle du Mathélo : une petite carte, une seule fois, fermée par « Compris ».
function eloHintCard() {
  return ""; /* 26.11 : Mathélo caché par défaut (expliqué dans Progrès, « Mes grades ») */
  if (state.eloSeen || !state.tourDone) return "";
  const g = gradeOf(ypPts());
  return `<div class="card flat stack elo-hint"><p class="small"><b>📈 Mathélo</b> = ton niveau. Ton <b>grade</b>, lui, monte avec tes pépites de l'année (séances, réussites) : tu es ${g.ic} ${g.name}${g.next ? `, le prochain est ${g.next.ic} ${g.next.name}` : ""}.</p>
    <div class="row"><button class="btn-ghost small" id="elohok">Compris</button><button class="btn-ghost small" id="elohmore">Voir tous les grades</button></div></div>`;
}
/* 15.12 (enseignant : « une seule carte Ma semaine », même information à trois endroits) : la semaine dernière (jours,
   questions, régularité) est une ligne de « Ma semaine » (Mon butin), toute la semaine ; plus de carte sur l'accueil. */
function lastWeek() {
  const now = new Date(day() + "T12:00:00"), dow = (now.getDay() + 6) % 7, mon = addDays(day(), -dow), from = addDays(mon, -7), to = addDays(mon, -1);
  const H = (state.history || []).filter((x) => x.date >= from && x.date <= to && Engine.practiced(x));
  if (!H.length) return null;
  const n = H.reduce((a, x) => a + x.n, 0);
  return { days: H.length, n, msg: H.length >= 5 ? "Superbe régularité, continue comme ça !" : H.length >= 3 ? "Bonne régularité. Essaie d'ajouter un jour cette semaine." : "Chaque jour compte : vise 3 jours cette semaine." };
}
// Bilan de la semaine passée (21.11) : du lundi au mercredi, une fois par semaine, si l'élève a pratiqué.
// 15.12 : plus affiché (repris dans « Ma semaine », weekCard) ; gardé pour mémoire, inutilisé.
function weekRecapCard() {
  const now = new Date(day() + "T12:00:00"), dow = (now.getDay() + 6) % 7; // 0 = lundi
  if (dow > 2 || state.recapSeen === weekKey()) return "";
  const mon = addDays(day(), -dow), from = addDays(mon, -7), to = addDays(mon, -1);
  const H = (state.history || []).filter((x) => x.date >= from && x.date <= to && Engine.practiced(x)); /* 09.12 : jours avec essai */
  if (!H.length) return "";
  const n = H.reduce((a, x) => a + x.n, 0), log = (state.elo && state.elo.log) || [];
  const at = (d) => { const L = log.filter((x) => x[0] <= d); return L.length ? L[L.length - 1][1] : null; };
  const r1 = at(to), r0 = at(addDays(from, -1)) ?? (log.find((x) => x[0] >= from) || [])[1], dr = r1 !== null && r0 != null ? r1 - r0 : null;
  return `<div class="card flat stack recap-card"><div class="eyebrow">📅 Ta semaine dernière</div>
    <p><b>${H.length}</b> jour${H.length > 1 ? "s" : ""} de pratique · <b>${n}</b> question${n > 1 ? "s" : ""}</p>
    <p class="small muted">${H.length >= 5 ? "Superbe régularité, continue comme ça !" : H.length >= 3 ? "Bonne régularité. Essaie d'ajouter un jour cette semaine." : "Chaque jour compte : vise 3 jours cette semaine."}</p>
    <button class="btn-ghost small" id="recapok">OK</button></div>`;
}
// Visite guidée (21.11) : au premier accueil, une bulle par onglet.
// Visite guidée (21.11 ; 22.11 : adaptée à l'accueil à cases) : 3 bulles sur l'accueil, l'élément concerné surligné.
const TOUR = [
  [".sess-card", "▶ " + SEANCE_LABEL_TU /* 29.11 */, /* 27.11 : portes d'entrée de l'app */ "<b>En classe</b> : au rythme de ton cours (choisis ton chapitre). <b>Libre</b> : tous les sujets, à ton rythme. Quelques minutes suffisent." /* 02.12 (auteur) : rubriques en gras */],
  [".elo-band", "🏅 Ton grade de l'année", "<b>Prospecteur</b>, <b>Apprenti</b>… : ton grade monte avec les pépites que tu trouves cette année (séances, réussites). Touche-le pour voir l'échelle des grades."], /* 26.11 : Mathélo caché par défaut */
  [".doors", "🧭 Tes rubriques", "<b>La mine</b> (le grand problème de la semaine), les <b>trésors cachés</b> (maths cachées du quotidien), les <b>chercheurs d'or</b> (histoire des maths), <b>Jour J</b> (prépare ton évaluation), tes <b>pépites à polir</b> (tes erreurs à retenter) et <b>Mon butin</b> (ta progression chapitre par chapitre, grades, badges)."],
];
let tourK = 0, doorHintCounted = false;
function tourShow() {
  const old = document.getElementById("tour"); if (old) old.remove();
  if (homeTab !== "today") return;
  const [sel, title, text] = TOUR[tourK];
  if (sel === ".elo-band" && !state.eloSeen) { state.eloSeen = true; save(); } /* Mathélo expliqué : plus de carte « C'est quoi ? » */
  document.body.insertAdjacentHTML("beforeend", `<div id="tour" class="tour" role="dialog" aria-label="Visite guidée"><div class="tour-card"><div class="spread"><b>${title}</b><span class="small muted">${tourK + 1} / ${TOUR.length}</span></div><p class="small">${text}</p>
    <div class="row"><button class="btn-ghost small" id="tourskip">Passer</button><button class="btn-primary" id="tournext">${tourK + 1 < TOUR.length ? "Suivant" : "C'est parti !"}</button></div></div></div>`);
  app.querySelectorAll(".tour-hi").forEach((x) => x.classList.remove("tour-hi"));
  const el = app.querySelector(sel); if (el) el.classList.add("tour-hi");
  /* 25.11 (revue : « Suivant » changeait de place d'une bulle à l'autre, et un toucher à côté déclenchait ce qu'il y avait
     dessous) : une couche couvre l'écran et bloque les touchers ; la carte reste en bas, son bouton toujours au même
     endroit ; l'élément présenté défile au-dessus de la carte (marge en bas pendant la visite pour qu'il puisse monter). */
  const tw = document.getElementById("tour"), card = tw && tw.querySelector(".tour-card");
  if (tw) tw.addEventListener("click", (ev) => { if (!ev.target.closest(".tour-card")) { ev.preventDefault(); ev.stopPropagation(); card.classList.remove("tour-nudge"); void card.offsetWidth; card.classList.add("tour-nudge"); } });
  if (el && card) {
    document.body.style.paddingBottom = Math.round(card.getBoundingClientRect().height + 40) + "px";
    const ct = card.getBoundingClientRect().top, r = el.getBoundingClientRect();
    if (r.top < 8 || r.bottom > ct - 8) window.scrollBy(0, r.top - Math.max(8, (ct - r.height) / 2));
  }
  const end = () => { state.tourDone = true; save(); tourK = 0; document.body.style.paddingBottom = ""; app.querySelectorAll(".tour-hi").forEach((x) => x.classList.remove("tour-hi")); const t = document.getElementById("tour"); if (t) t.remove(); };
  document.getElementById("tourskip").onclick = end;
  document.getElementById("tournext").onclick = () => { if (++tourK >= TOUR.length) return end(); tourShow(); };
}
/* 28.11 (/app mine, décision de l'enseignant) : « Creuser encore » dans la mine, une fois le problème de la semaine fait :
   problèmes des semaines passées et grands problèmes des chapitres récents (Engine.digMore). Facultatif, hors séance (ni
   filon, ni séance du jour), pépites ordinaires dans le plafond du jour ; le bonus +30 reste au seul problème de la semaine. */
const DIG_SHOW = 4; /* lignes visibles ; le reste replié */
const digWeek = (w) => { const [y, k] = String(w || "").split("-").map(Number); if (!y || !(k >= 0)) return "";
  const d = new Date(y, 0, 1 + 7 * k); for (let i = 0; i < 6 && d.getDay() !== 1; i++) d.setDate(d.getDate() + 1);
  return "semaine du " + String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0"); };
/* début de l'énoncé, en texte simple (formules aplaties), pour reconnaître le problème dans la liste */
function digTitle(code) {
  let q = null; try { q = Engine.fromCode(code); } catch (e) { q = null; }
  if (!q) return "";
  const t = String(q.q).replace(/\\\((.*?)\\\)/g, (m, x) => x.replace(/\\text\{([^}]*)\}/g, "$1").replace(/\{,\}/g, ",").replace(/\\[,;: ]/g, " ").replace(/\\(?:cdot|times)/g, "×").replace(/_\{?(\d)\}?/g, (m, d) => "₀₁₂₃₄₅₆₇₈₉"[d]).replace(/\^\{?([23])\}?/g, (m, d) => (d === "2" ? "²" : "³")).replace(/\\[a-zA-Z]+/g, "").replace(/[{}_^]/g, ""))
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const s = (t.match(/^.*?[.!?:](?=\s|$)/) || [t])[0];
  return s.length <= 90 ? s : s.slice(0, 86).replace(/\s+\S*$/, "") + " …";
}
/* 12.12 : pas de durée affichée sur les lignes ni sur le problème de la semaine (décision du 30.11 : trop fluctuant) */
const digRow = (x) => `<button type="button" class="dig-row" data-code="${esc(x.code)}"><span class="dig-t">${esc(digTitle(x.code) || nLabel(x.id))}</span>
  <span class="dig-m small"><b>${esc(nLabel(x.id))}</b> · ${x.parts} parties</span>${x.kind === "semaine" || x.done ? `<span class="dig-tags small">${x.week ? `<span class="dig-wk">${digWeek(x.week)}</span>` : ""}${x.done ? '<span class="dig-done">déjà fait ✓</span>' : ""}</span>` : ""}</button>`;
function mineHtml(wp, wpDone) {
  if (!wp) return `<div class="card flat stack"><div class="eyebrow">⛏️ Problème de la semaine</div><h3>Pas encore de problème pour toi</h3><p class="small muted">Les problèmes arrivent avec les notions que tu as déjà travaillées. Fais quelques séances !</p></div>`;
  if (!wpDone) { const q = Engine.weeklyQuestion(state);
    return `<div class="card stack mine-hero"><div class="eyebrow">⛏️ Problème de la semaine</div><h2>${nLabel(wp)}</h2>
      <p class="muted">Un grand problème en plusieurs parties, avec des indices si tu bloques. Facultatif, et il rapporte gros.</p>
      <div class="row mine-info">${q && q.parts ? `<span class="small muted">${q.parts.length} parties</span>` : ""}<span class="mine-bonus">+${YP.weekly} ${NUG_MINI()} pépites</span></div>
      <button class="btn-primary btn-big" id="wp">Relever le défi</button>
      <p class="small muted">Un nouveau problème chaque semaine.</p></div>`; }
  const L = Engine.digMore(state, 8);
  return `<div class="card flat mine-found"><div class="spread"><div><div class="mine-ok">✓ Problème de la semaine trouvé</div><div class="small muted">${nLabel(wp)} · un nouveau problème arrive la semaine prochaine.</div></div><button type="button" class="btn-ghost small" id="wp">Le refaire</button></div></div>
    <div class="card stack mine-dig"><div class="eyebrow">⛏️ Creuser encore</div>
      ${L.length ? `<p class="small muted">D'autres grands problèmes, si tu en veux encore. Facultatif : pépites habituelles.</p>
      <div class="dig-list">${L.slice(0, DIG_SHOW).map(digRow).join("")}</div>
      ${L.length > DIG_SHOW ? `<details class="dig-more"><summary>${L.length - DIG_SHOW > 1 ? L.length - DIG_SHOW + " autres problèmes" : "Un autre problème"}</summary><div class="dig-list">${L.slice(DIG_SHOW).map(digRow).join("")}</div></details>` : ""}`
      : `<p class="small muted">Rien d'autre à creuser pour l'instant : de nouveaux problèmes arrivent avec tes chapitres.</p>`}</div>`;
}
function startDig(code) {
  const q = Engine.digQuestion(state, code);
  if (!q) { toast("Ce problème n'est plus disponible."); homeTab = "prob"; return screenHome(); }
  session = { plan: [q.id], i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), dig: code };
  nextQuestion();
}
/* « Refaire avec d'autres valeurs » d'un grand problème (semaine ou creusé) : le même problème (même forme), d'autres
   nombres, avec l'aide d'un élève faible ; null s'il n'y a pas d'autre version. Avant le 28.11 : un problème de niveau 4
   au hasard, souvent court. */
function probAgain(q0) {
  const f = (x) => x.ctx || qForm(x).slice(0, 60), f0 = f(q0), kd = Engine.probKind(state, q0.id, q0);
  for (let k = 0, s = 41 + Math.floor(Math.random() * 400); k < 120; k++, s += 7) {
    let q; try { q = Engine.build(q0.id, 4, s); } catch (e) { break; }
    if (q && q.parts && q.q !== q0.q && f(q) === f0 && (!kd || Engine.probKind(state, q0.id, q) === kd)) return Engine.weeklyAid(state, Engine.finalize(state, q0.id, q));
  }
  return null;
}
function screenHome() {
  if (!state) return screenWelcome();
  Badges.check(state);
  carnetSweep(); /* 29.11 (n° 3) : règle d'À polir passée à une réussite */
  const today = day(), done = state.history.find((x) => x.date === today && Engine.practiced(x)); /* 09.12 : « séance faite » = au moins un essai aujourd'hui (règle du filon) */
  const s = state.streak, alive = s.last === today || s.last === addDays(today, -1) || (s.last === addDays(today, -2) && Engine.jokerFree(state)), wp = Engine.weeklyProblem(state), fmt = Engine.todayFormat(state);
  const wpDone = wp && state.weeklyDone === weekKey(), prep = Engine.prepActive(state);
  const left = prep ? Math.round((new Date(state.prep.date) - new Date(today)) / 864e5) : null;
  const dots = { prob: !!wp && !wpDone, test: prep && left <= 3, prog: false /* 15.12 : plus de badges annoncés */ };
  save();
  const panels = {
    today: () => `${resumeCard()}${backupCard()}${streakNudge()}${prepTodayCard()}${carnetCard(false)}<div class="card stack mode-school"><div class="eyebrow">🎒 Mode scolaire · au rythme de ton cours en classe${done ? " · séance faite, tu peux en refaire une" : ""}</div>
      <div class="fmt-box stack"><div class="spread"><span class="eyebrow">Aujourd'hui</span><button class="btn-ghost small" id="other">🔁 Changer de format</button></div>
        <h3>${FORMATS[fmt].label}</h3><p class="small muted">${Engine.fmtText(state, fmt)}</p></div>
      <button class="btn-primary btn-big" id="go">${done ? "Encore une séance" : "C'est parti"}</button>${nowCard()}</div>
      ${freeCard()}`,
    prob: () => mineHtml(wp, wpDone), /* 28.11 (/app mine) : « Creuser encore » une fois le problème de la semaine fait */
    // 24.11 (chantier L) : parcours évaluation bilan de 11e (src/riche_11c.js) sous l'évaluation ; retiré de Progrès le 25.11 (sujets blancs : case Évaluation seulement).
    test: () => (prep ? prepPanel(left)
      : `<div class="card stack"><div class="eyebrow">Je prépare une évaluation</div><h2>Une évaluation approche ?</h2>
        <p class="muted">Dis-moi sa date et les notions : chaque jour, l'app te fait réviser juste ce qu'il faut, jusqu'au jour J. Tu pourras aussi t'entraîner sur un sujet de préparation, avec son corrigé.</p>
        <button class="btn-primary btn-big" id="prep">Je prépare une évaluation</button></div>`) + (typeof evacomCard === "function" && !prep ? evacomCard() : ""), /* 30.11 (revue des élèves Claude, n° 5) : pas sous le programme d'une évaluation en cours */
    prog: () => `${newBadgesCard()}${carnetCard(true)}${progCard()}`,
  };
  // 22.11 : accueil à cases (maquette design/maquette_accueil.html) ; chaque case ouvre une page « ← Accueil ».
  panels.carnet = () => carnetCard(true) || `<div class="card flat stack"><div class="eyebrow">✨ À polir</div><p class="small muted">Rien à polir : bravo ! Chaque question ratée devient une pépite brute, rangée ici : réussis-la plus tard et elle est polie.</p>${carnetWeekN() ? `<p class="small carnet-week">${carnetWeekTxt()}</p>` : ""}</div>`;
  // 22.11 : « Ma fiche » (src/fiche.js) : une fiche par chapitre derrière Progrès. Retirée le 23.11 (branche archive/fiche) : inactif sans fiche.js.
  panels.prog = () => `${weekCard()}<div class="card flat stack grades-go"><button type="button" class="btn-sec" id="gradesgo">🏅 Mes grades</button></div>${newBadgesCard()}${minCard()}${typeof ficheProgCard === "function" ? ficheProgCard() : ""}${progCard()}${typeof parentCard === "function" ? parentCard() : ""}`; /* 24.11 : espace parent (src/parents.js) */
  if (!panels[homeTab]) homeTab = "today";
  if (homeTab !== "today" && homeTab !== "carnet" && !Chap.ok(null)) return Chap.need(null, screenHome); /* 08.12 : La mine, Jour J, Mon butin (compétences) : tous les chapitres de la classe */
  const fc = flameChip; flameChip = false; /* 28.11 (animations, n° 4) : la flamme de l'en-tête grossit une fois après la hausse du filon */
  const head = `<div class="spread home-head">${brand}<span class="row" style="gap:6px">${SYSTEMS.FR && state.profile ? `<span class="home-flag" role="img" aria-label="${state.profile.system === "FR" ? "Profil France" : "Profil Suisse"}" title="${state.profile.system === "FR" ? "Profil France" : "Profil Suisse"}">${FLAG(state.profile.system)}</span>` : ""}<span class="streak-chip${fc && alive && s.count ? " flame-up" : ""}" title="${alive && s.count ? "Ton filon : jours d'affilée" : "une séance aujourd'hui et ton filon repart à 1"}${s.best > 1 ? " · record " + s.best : ""}">${alive && s.count ? '<span class="chip-fl" aria-hidden="true">🔥</span> <b>' + s.count + "</b> j" : "✏️" /* 27.11 (revue, n° 6) : série perdue : l'icône seule, plus de « 0 j » au-dessus de « Content de te revoir ! » */}</span><span class="small muted hh-cl" title="Ta classe"><span class="hh-w">Classe </span>${classTag(state.profile) /* 26.11 (revue élèves, B9 : « Classe 2e MP » et « MP 2e ») : même forme partout */}</span><button class="btn-ghost gear" id="settings" aria-label="Réglages">⚙️</button></span></div>`;
  if (homeTab !== "today") {
    const T = { prob: "La mine", test: "Jour J", carnet: "À polir", prog: "Mon butin" }; /* 27.11 : portes d'entrée de l'app */
    h(`${head}<button type="button" class="btn-ghost back-home" id="hb">← Accueil</button><h2 class="sub-title">${T[homeTab]}</h2>
    <div class="home-panel" data-tab="${homeTab}">${panels[homeTab]()}</div>`);
    if (homeTab === "prog") minBind();
    document.getElementById("hb").onclick = () => { homeTab = "today"; screenHome(); };
  } else {
    const mode = state.homeMode === "libre" ? "libre" : "classe", nC = (state.carnet || []).length;
    /* 24.11 (audit ergonomie) : séance interrompue à reprendre → le grand bouton n'annonce plus « Encore une séance »
       ni « séance faite ✓ » (la séance n'est pas finie ; « Reprendre ma séance » est juste au-dessus). */
    const paused = !!resumeCard();
    /* 27.11 (revue, n° 4 : « Défi du jour · séance faite ✓ » après la révision de l'évaluation, défi pas fait) : « séance faite »
       seulement si la séance du format a été faite ; sinon, séance du jour faite par la tâche de l'évaluation. */
    const evalDone = done && !paused && state.fmtDone !== today && !!(state.prep && (state.prep.log || {})[today]);
    const doneLab = done && !paused && !evalDone;
    // Une seule bannière ; le joker de série passe avant le bilan de la semaine (sinon la série est perdue le jour même).
    const nudge = streakNudge(), joker = /Joker/.test(nudge);
    /* 26.11 (revue d'un testeur, jours 4–5 : bannières empilées au-dessus du grand bouton, poussé sous le milieu de l'écran
       à 360 × 640) : au plus UNE carte au-dessus de la séance (séance à reprendre, ou joker de série le jour où il compte) ;
       les autres (évaluation du jour, bilan de la semaine, sauvegarde, statistiques) passent sous la séance. */
    const prepNow0 = prep && !paused && !(state.prep.log || {})[today] && prepKind() !== "mock";
    const banner = [resumeCard(), prepNow0 ? prepTodayCard() : "", joker ? nudge : ""].find((x) => x) || "";
    const ios = iosStoreCard(); /* 26.11 : stockage sur iPhone, à la place du rappel de sauvegarde (une seule carte) */
    const below = [prepNow0 ? "" : prepTodayCard(), ios || backupCard(), /* 15.12 : bilan de la semaine dernière → « Ma semaine » (Mon butin) */ joker ? "" : nudge, eloHintCard()].join("");
    /* Série perdue (26.11, même revue) : une phrase dans la carte de séance, le jour du retour seulement. */
    const lostK = s.count >= 1 && !alive && s.last ? s.last : null; /* 26.11 soir (revue d'un testeur : « 0 j » sans un mot après une absence) : dès 1 jour */
    if (lostK && (!state.lostSeen || state.lostSeen.k !== lostK)) { state.lostSeen = { k: lostK, d: today }; save(); }
    /* 27.11 (décision de l'enseignant, n° 31) : retour après une absence (3 jours ou plus) : « Content de te revoir ! » en tête
       de la phrase de série perdue (court, sans compter les jours manqués ; la phrase du 26.11 reste telle quelle). */
    const away = lostK && lostK <= addDays(today, -3), rec = Math.max(s.best || 0, s.count);
    /* 09.12 (décision 3 « élèves faibles » du 08.12, texte /app) : le retour commence par ce que l'élève a gardé (pépites de
       l'année, pépites à polir), avant le filon arrêté. Le retour en douceur (séance) est du ressort du moteur (/contenu). */
    const keptTxt = () => { const pts = ypPts(), k = (state.carnet || []).length;
      return pts || k ? `Tu as gardé ${pts ? `tes ${nbFmt(pts)} pépite${pts > 1 ? "s" : ""}` : ""}${pts && k ? " et " : ""}${k ? `${k} pépite${k > 1 ? "s" : ""} à polir` : ""}. ` : ""; };
    const lostLine = lostK && state.lostSeen && state.lostSeen.k === lostK && state.lostSeen.d === today ? `<p class="small streak-lost">${away ? "Content de te revoir ! " + keptTxt() : ""}Ton filon de ${s.count} ${s.count > 1 ? "jours" : "jour"} s'est arrêté. Fais une séance aujourd'hui : il repart à 1.${rec > 1 ? " Ton record : " + rec + " jours." : ""}</p>` : "";
    const nowLine = !Engine.nowActive(state) ? `<button type="button" class="btn-sec small" id="nowpick">📚 Choisir mon chapitre travaillé en classe</button>`
      : Engine.nowStale(state) ? `<div class="now-ask"><b>📚 Cette semaine en classe, tu travailles toujours :</b><span>${esc(nowLabel())} ?</span><div class="row now-ask-btns"><button type="button" class="btn-sec small" id="nowyes">Oui, toujours</button><button type="button" class="btn-sec small" id="nowpick">J'ai changé de chapitre</button></div></div>`
      : `<span class="small now-lab">📚 ${esc(nowLabel())}</span><button type="button" class="btn-ghost small" id="nowpick">changer</button>`;
    /* 25.11 soir (revue d'un testeur) : nom accessible explicite pour chaque case (lecteurs d'écran). */
    const DOOR_NAME = { prob: "La mine", cur: "Trésors cachés", hist: "Chercheurs d'or", test: "Jour J", carnet: "À polir", prog: "Mon butin" }; /* 27.11 : portes d'entrée de l'app (renommages seulement) */
    /* 26.11 (chantier « ergonomie », revue d'un testeur : « Problème, Curieux, Histoire : on ne sait pas ce que c'est ») :
       une demi-ligne sous chaque case sans indication, aux 3 premières ouvertures de l'app seulement (state.doorHints). */
    if (!doorHintCounted) { doorHintCounted = true; state.doorHints = (state.doorHints || 0) + 1; save(); }
    const DOOR_HINT = { prob: "le grand problème de la semaine", cur: "maths cachées\ndu quotidien" /* 02.12 (auteur) : « Maths cachées du quotidien », sur 2 lignes (.door-hint pre-line) */, hist: "histoire des maths", test: "prépare ton évaluation", carnet: "ton carnet d'erreurs", prog: "progression, grades, badges" }; /* 27.11 */
    const hintOn = true; /* 27.11 (enseignant) : noms imagés (La mine, Mon butin…) → sous-titres toujours affichés */
    const door = (id, ic, label, sub0, badge) => { const sub = sub0 || (hintOn ? DOOR_HINT[id] : ""), hint = !sub0 && !!sub; return `<button type="button" class="door" data-door="${id}" aria-label="${esc(DOOR_NAME[id] || label)}${sub ? " : " + esc(sub) : ""}${badge === "!" ? " (nouveau)" : ""}">${badge ? `<span class="door-badge">${badge}</span>` : ""}<span class="door-sq${DI[id] ? " dc" : ""}" style="${DI[id] ? "--c:var(--d-" + id + ")" : ""}">${DI[id] || ic}</span><b>${label}</b>${sub ? `<small${hint ? ' class="door-hint"' : ""}>${sub}</small>` : ""}</button>`; };
    const svgI = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, TI = Object.fromEntries(HOME_TABS.map(([k, , ic]) => [k, ic]));
    /* 28.11 (enseignant) : icônes des portes dessinées pour l'app (identiques sur tous les téléphones), sobres, une couleur
       par porte (--d-<porte>, style.css, variantes claires en mode sombre) + l'or en accent ; case teintée de sa couleur. */
    const dI = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`, GN = '<path class="G" d="M30 37.5l4.6-4 6.4.9 3.1 5.5-2.8 4.2-7.3.7-4.6-3.1z"/>';
    const DI = {
      prob: dI('<path class="S" d="M10 40 30 17" style="stroke-width:4"/><path class="F" d="M8.5 14.5c7-7.4 21.4-9.4 32.6 1.5 1 1 .3 2.4-1 2C29.7 13.5 19.5 13.2 10 16.8c-1.4.5-2.6-1.1-1.5-2.3z"/><rect class="F" x="26.5" y="12" width="7" height="6.5" rx="1.5" transform="rotate(40 30 15.2)"/>' + GN),
      cur: dI('<circle class="S" cx="20" cy="20" r="11.5"/><path class="S" d="M29 29l11 11" style="stroke-width:5"/><path class="G" d="M20 12.5l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"/>'),
      hist: dI('<path class="F" d="M14.5 24l3-11.5c.6-2.2 2.8-3 4.6-1.8L24 12l1.9-1.3c1.8-1.2 4-.4 4.6 1.8l3 11.5z"/><path class="F" d="M4 25.5c6 4 34 4 40 0-1.2-2.8-6-4.2-11.5-4.3h-17C10 21.3 5.2 22.7 4 25.5z"/><path class="G" d="M16.5 18.5h15v2.6h-15z"/><path class="G" d="M19 36.5l4-3.4 5.6.8 2.8 4.8-2.4 3.7-6.4.6-4-2.7z"/>'),
      test: dI('<rect class="S" x="8" y="11" width="32" height="29" rx="5"/><path class="F" d="M8 20v-4a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v4z"/><path class="S" d="M16 7v7M32 7v7"/><path class="G" d="M24 22.2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z"/>'),
      carnet: dI('<path class="G" d="M14 14h20l7.5 8.5L24 41 6.5 22.5z"/><path class="S" d="M6.5 22.5h35M19.5 14 16 22.5 24 41l8-18.5L28.5 14" style="stroke-width:2.4"/><path class="F" d="M41 4l1.3 3.2 3.2 1.3-3.2 1.3L41 13l-1.3-3.2-3.2-1.3 3.2-1.3z"/>'),
      prog: dI('<path class="F" d="M14 4h8l5 13h-8zM34 4h-8l-5 13h8z"/><circle class="G" cx="24" cy="30" r="13"/><circle class="S" cx="24" cy="30" r="8.6" style="stroke-width:2.2"/>') };
    /* 26.11 (revue élèves : deux grands boutons, évaluation et « Ma séance du jour », les élèves faisaient les deux, 15 à
       17 min) : évaluation active et tâche du jour pas encore faite → cette tâche EST la séance du jour (un seul bouton). */
    const prepNow = prep && !paused && !(state.prep.log || {})[today] && prepKind() !== "mock"; /* sujet de préparation : au choix, la séance reste */
    h(`<div class="hub">${head}
    ${eloBanner()}
    ${banner}
    ${prepNow ? lostLine : `<div class="card stack sess-card sess-first">${lostLine} <!-- 24.11 : « Séance d'abord » (choix de l'enseignant) : le bouton en premier, le reste discret -->
      <button class="btn-primary btn-big sess-go" id="${mode === "classe" ? "go" : "freego"}">▶ ${paused ? "Nouvelle séance" : done ? "Encore une séance" : SEANCE_LABEL /* 27.11 ; 29.11 : constante unique, mode classe et libre */}</button>
      ${mode === "classe" ? `<div class="sess-fmt"><span class="sess-fmt-t">${evalDone ? `<b class="fmt-lab">Séance du jour faite ✓ (évaluation)</b><span class="small muted fmt-txt">Pour en refaire une : ${FORMATS[fmt].label}</span>` : `<b class="fmt-lab">${FORMATS[fmt].label}</b><span class="small muted fmt-txt">${Engine.fmtText(state, fmt)}${doneLab ? " · séance faite ✓" : ""}</span>`}</span><button type="button" class="btn-sec small" id="other" aria-label="Changer de format">🔁<span class="chg-t"> Changer</span></button></div>
        <div class="now-line">${nowLine}</div>` : ""}
      <div class="sess-modes"><div class="seg sess-seg" role="tablist"><button type="button" data-m="classe" aria-pressed="${mode === "classe"}">🎒 En classe</button><button type="button" data-m="libre" aria-pressed="${mode === "libre"}">🧭 Libre</button></div><button type="button" class="btn-ghost small sess-info" id="sessinfo" aria-label="En classe ou Libre : explication" aria-expanded="false">ⓘ</button></div>
      <div class="small muted sess-sub sess-subs" hidden id="sessexp"><span class="${mode === "classe" ? "on" : ""}">Suit le chapitre que tu travailles en classe, avec des révisions.</span><span class="${mode === "libre" ? "on" : ""}">Tous les sujets de ton année, à ton rythme.</span></div>
    </div>`}
    ${below}${statsCard()}
    <div class="doors">
      ${door("prob", svgI(TI.prob), "La mine", "", dots.prob ? "!" : "")}
      ${door("cur", svgI('<circle cx="10" cy="10" r="7.6"/><path d="M15.6 15.6L21.5 21.5" stroke-width="2.6"/><path d="M7.7 8.3a2.4 2.4 0 1 1 3.3 2.2c-.6.3-1 .8-1 1.4v.5" stroke-width="2.1"/><circle cx="10" cy="14.6" r="1.15" fill="currentColor" stroke="none"/>'), "Trésors cachés", "", "") /* 27.11 : loupe « ? » (maths cachées à découvrir), ex-ampoule */}
      ${door("hist", svgI('<path d="M2 8.5c3 1.2 17 1.2 20 0"/><path d="M6.5 8.6 7.6 3.8c.3-1 1.2-1.3 2.1-.8l2.3 1.2 2.3-1.2c.9-.5 1.8-.2 2.1.8l1.1 4.8"/><circle cx="9" cy="12.3" r="1.9"/><circle cx="15" cy="12.3" r="1.9"/><path d="M10.9 12.3h2.2"/><path d="M6.3 12.5v2.2c0 4.3 2.6 7.3 5.7 7.3s5.7-3 5.7-7.3v-2.2"/><path d="M9.6 16.8c1.5.9 3.3.9 4.8 0"/>'), "Chercheurs d'or" /* 28.11 (idée de l'enseignant) : chercheur d'or, chapeau, lunettes, barbe (le parchemin ressemblait trop à Jour J) */, "", "")}
      ${door("test", svgI(TI.test), "Jour J", prep ? (left === 0 ? "aujourd'hui !" : left === 1 ? "demain" : "dans " + left + " j") : "", dots.test ? "!" : "")}
      ${door("carnet", svgI('<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M10 4l2 16 2-16"/>'), "À polir", "", nC || "") /* 02.12 (auteur) : le nombre est déjà sur la pastille de l'icône ; sous-titre « ton carnet d'erreurs » */}
      ${door("prog", svgI(TI.prog), "Mon butin", "", dots.prog ? "!" : "")}
    </div></div>`);
    // 22.11 : 6 cases, un sujet chacune ; Curieux et Histoire ouvrent directement leur écran.
    const backHome = () => { homeTab = "today"; screenHome(); };
    app.querySelectorAll(".door").forEach((b) => (b.onclick = () => {
      const d = b.dataset.door;
      if (d === "cur") return withX(() => openCur(backHome, "onglet"));
      if (d === "hist") return withX(() => openHist(backHome));
      homeTab = d; screenHome();
    }));
    app.querySelectorAll(".sess-seg button").forEach((b) => (b.onclick = () => { state.homeMode = b.dataset.m; save(); screenHome(); }));
  }
  const byId = (x) => document.getElementById(x), on = (x, f) => { if (byId(x)) byId(x).onclick = f; };
  on("settings", screenSettings);
  on("eloband", screenGrades);
  on("gradesgo", screenGrades);
  on("elohok", () => { state.eloSeen = true; save(); screenHome(); });
  on("elohmore", screenGrades);
  on("go", startSession);
  on("freego", startFree);
  // Changer de format (21.11, « l'écran saute ») : on ne remplace que le titre et le texte de l'encadré, sans redessiner l'accueil.
  on("other", () => {
    const f = Engine.otherFormat(state); save();
    const lab = app.querySelector(".fmt-lab"), txt = app.querySelector(".fmt-txt"), box = app.querySelector(".sess-fmt");
    if (!lab || !box) return screenHome();
    lab.textContent = FORMATS[f].label; if (txt) txt.textContent = Engine.fmtText(state, f);
    box.classList.remove("fmt-swap"); void box.offsetWidth; box.classList.add("fmt-swap");
  });
  if (homeTab === "today") bindNowCard();
  on("resgo", resumeSession);
  on("resno", () => { delete state.resume; save(); screenHome(); });
  on("bkgo", screenBackup);
  on("bkno", () => { UI.backupLater = day(); uiSave(); screenHome(); });
  bindIosStore();
  on("sessinfo", () => { const e = document.getElementById("sessexp"), b = document.getElementById("sessinfo"); if (!e) return; e.hidden = !e.hidden; b.setAttribute("aria-expanded", String(!e.hidden)); });
  on("statsoui", () => { statsSet(true); toast("Merci ! Tu peux changer d'avis dans les Réglages."); screenHome(); });
  on("statsnon", () => { statsSet(false); toast("C'est noté : rien n'est envoyé. Modifiable dans les Réglages."); screenHome(); });
  on("statsplus", () => screenPrivacy(screenHome));
  on("statslater", () => { UI.statsLater = day(); uiSave(); screenHome(); });
  on("recapok", () => { state.recapSeen = weekKey(); save(); screenHome(); });
  /* 09.12 (rapport de testeur du 08.12 : visite guidée enchaînée juste après le positionnement) : elle attend la 2e ouverture
     (positionnement fini un autre jour) ou la fin de la première séance (un jour avec essai). */
  if (!state.tourDone && (!state.placedOn || state.placedOn < day() || (state.history || []).some((x) => Engine.practiced(x)))) tourShow();
  on("wp", () => { session = { plan: [wp], i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), weekly: true }; nextQuestion(); });
  app.querySelectorAll(".dig-row").forEach((b) => (b.onclick = () => startDig(b.dataset.code))); /* 28.11 : Creuser encore, un geste */
  on("curgo", () => withX(() => openCur(() => { homeTab = "prob"; screenHome(); }, "onglet")));
  if (typeof Histoire !== "undefined") Histoire.bind(app, (k) => openHist(() => { homeTab = "prob"; screenHome(); }, k));
  on("comps", screenComps);
  on("prep", screenPrep); on("prepedit", screenPrep);
  if (typeof screenMock === "function") on("mock", screenMock);
  if (typeof screenQcm === "function") on("qcm", screenQcm);
  if (typeof evacomGo === "function") { on("evacom", () => evacomGo(() => screenEvacom())); on("evcbilan", () => evacomGo(() => screenEvacomResult())); } /* 02.12 : sujet blanc dans le paquet x (src/riche_11c.js) */
  on("prepgo", () => startPrepTask(prepKind()));
  on("preptask", () => startPrepTask(prepKind()));
  on("preptab", () => { homeTab = "test"; screenHome(); });
  on("prepauto", () => screenQcm());
  if (typeof screenFull === "function") on("prepfull", () => screenFull()); /* 29.11 : test complet du chapitre */
  if (typeof screenFiche === "function") { on("prepfiche", () => screenFiche({ test: true })); app.querySelectorAll("[data-fiche]").forEach((b) => (b.onclick = () => screenFiche({ chap: b.dataset.fiche }))); } // 22.11 : Ma fiche
  app.querySelectorAll(".pday").forEach((b) => (b.onclick = () => { app.querySelectorAll(".pday").forEach((x) => x.classList.toggle("sel", x === b)); const i = document.getElementById("pdayinfo"); if (i) i.innerHTML = b.dataset.info; }));
  on("carnetgo", () => startCarnet());
  document.querySelectorAll("[data-cp]").forEach((b) => { b.onclick = () => startCarnet(null, +b.dataset.cp); b.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } }; }); /* ligne entière : toucher la notion la polit */ /* 02.12 : polir une pépite choisie */
  updBanner("home"); /* 27.11 : nouvelle version prête */
}
// Glisser à gauche / à droite sur l'accueil : cadre suivant / précédent (pas sur un curseur ou un champ).
(() => {
  let x0 = null, y0 = 0;
  // Seulement sur l'accueil (.home-panel) : la barre d'onglets est aussi affichée pendant une activité, et un balayage
  // y renvoyait à l'accueil sans prévenir (commentaire du 22.11).
  app.addEventListener("touchstart", (e) => { x0 = !app.querySelector(".home-panel") || e.target.closest("input, select, textarea, .seg, details, svg") ? null : e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  app.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const ids = HOME_TABS.map((t) => t[0]), k = ids.indexOf(homeTab) + (dx < 0 ? 1 : -1);
    if (k >= 0 && k < ids.length) { homeTab = ids[k]; screenHome(); }
  }, { passive: true });
})();
// Activité en cours : le navigateur demande confirmation avant de recharger ou de quitter la page (22.11).
window.addEventListener("beforeunload", (e) => { if (typeof session !== "undefined" && session && session.i < session.plan.length && session.answered > 0) { e.preventDefault(); e.returnValue = ""; } });
// Réglages d'interface (21.11, propositions UI 8 et 10) : propres à l'appareil, gardés hors de la progression
// (vibration, installation) ; les réglages de lecture sont dans le state depuis le 24.11 (voir a11yOf).
const UI = (() => { let u = {}; try { u = JSON.parse(localStorage.getItem("m2m-ui") || "{}"); } catch (e) {} return Object.assign({ fs: 1, vib: true }, u); })();
const uiSave = () => { try { localStorage.setItem("m2m-ui", JSON.stringify(UI)); } catch (e) {} };
// Accessibilité (24.11, chantier O) : taille du texte, police plus lisible, contraste renforcé. Gardés dans le state
// (donc dans le code de sauvegarde) ; un state ancien sans « a11y » prend les valeurs par défaut. La taille passe par la
// variable CSS --fs (racine) : textes, formules MathJax (en em) et figures suivent.
const A11Y_FS = [[1, "Normale"], [1.15, "Grande"], [1.3, "Très grande"]];
const a11yOf = (s) => {
  const a = Object.assign({ fs: 1, font: 0, hc: 0 }, s && s.a11y), f = +a.fs || 1;
  return { fs: A11Y_FS.map((x) => x[0]).reduce((b, v) => (Math.abs(v - f) < Math.abs(b - f) ? v : b), 1), font: a.font ? 1 : 0, hc: a.hc ? 1 : 0 };
};
// Ancien réglage de taille propre à l'appareil (21.11, 1 / 1,12 / 1,25) : repris une fois dans le state.
if (state && !state.a11y && UI.fs && UI.fs !== 1) { state.a11y = a11yOf({ a11y: { fs: UI.fs } }); save(); }
const uiApply = () => {
  const a = a11yOf(state), r = document.documentElement;
  r.style.removeProperty("font-size"); document.body.style.removeProperty("font-size");
  r.style.setProperty("--fs", a.fs);
  if (a.font) r.dataset.font = "lisible"; else delete r.dataset.font;
  if (a.hc) r.dataset.hc = "1"; else delete r.dataset.hc;
};
uiApply();
/* 27.11 (agent écrans, décision de l'enseignant du 25.11) : trois affichages choisis automatiquement selon l'écran, avec
   un choix dans les Réglages (propre à l'appareil, UI.ecran : auto, tel, tab, ordi). Une classe sur <html> pilote le CSS
   (style.css, « Affichages tablette et ordinateur ») : ecran-tel (aucune règle : le téléphone ne change pas), ecran-tablette,
   ecran-ordi ; ecran-2col en plus quand la place permet l'écran de question en deux colonnes (énoncé et figure à gauche,
   réponse à droite). Automatique : tactile (pointer: coarse) dès 700 px = tablette ; souris dès 1024 px = ordinateur ;
   sinon téléphone (une fenêtre étroite sur ordinateur garde la colonne habituelle). */
const ECRANS = [["auto", "Automatique"], ["tel", "Téléphone"], ["tab", "Tablette"], ["ordi", "Ordinateur"]];
const ecranAuto = (w, coarse) => (w < 700 ? "tel" : coarse ? "tab" : w >= 1024 ? "ordi" : "tel");
function ecranApply() {
  const r = document.documentElement, w = window.innerWidth, hh = window.innerHeight;
  const coarse = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  const e = ECRANS.some((x) => x[0] === UI.ecran && x[0] !== "auto") ? UI.ecran : ecranAuto(w, coarse);
  const two = (e === "ordi" && w >= 900) || (e === "tab" && w >= 1000 && w > hh);
  const cls = ["ecran-" + (e === "tab" ? "tablette" : e)].concat(two ? ["ecran-2col"] : []);
  for (const c of [...r.classList]) if (c.startsWith("ecran-") && !cls.includes(c)) r.classList.remove(c);
  for (const c of cls) r.classList.add(c);
}
ecranApply();
window.addEventListener("resize", ecranApply);
/* Écran de question en deux colonnes (ecran-2col) : énoncé et figure dans .q-l, le reste (brouillon, rappel de cours,
   réponse, pavé, barre d'action, correction) dans .q-r ; la barre d'action passe sous la réponse, avant la correction.
   Seulement quand ecran-2col est là à l'affichage (le téléphone garde exactement le même document) ; si la fenêtre
   rétrécit ensuite, les deux colonnes passent en display: contents (une seule colonne, comme avant). */
function ecranSplit() {
  if (!document.documentElement.classList.contains("ecran-2col")) return;
  const card = app.querySelector(":scope > .card.pop"), bar = app.querySelector(":scope > .qbar");
  if (!card || !bar || !card.querySelector(":scope > .qtext") || !card.querySelector(":scope > .answer")) return;
  const L = document.createElement("div"), R = document.createElement("div");
  L.className = "q-l"; R.className = "q-r";
  for (const el of [...card.children]) (el.matches(".qmeta, .qtext, .exact-note, .figwrap, .scratch") /* 29.11 : brouillon agrandi dans la colonne de l'énoncé (place libre), le bouton reste à droite */ ? L : R).appendChild(el);
  R.insertBefore(bar, R.querySelector(":scope > #fb"));
  card.classList.add("q-2col"); card.append(L, R);
  /* 27.11 soir (revue écrans n° 1) : défilement de l'énoncé seulement s'il dépasse vraiment la hauteur maximale */
  const long = () => L.classList.toggle("q-long", L.scrollHeight > L.clientHeight + 8);
  long(); if (window.ResizeObserver) { const ro = new ResizeObserver(long); ro.observe(L); for (const el of L.children) ro.observe(el); }
}
/* 27.11 soir (revue écrans n° 3) : après la vérification, en deux colonnes, la barre (« Continuer »…) passe sous le
   retour (#fb) : l'élève lit « Pas cette fois » avant « Continuer ». Sans effet sur téléphone (barre fixe, hors carte). */
function ecranBarApres() {
  const bar = app.querySelector(".q-r > .qbar"), fb = app.querySelector(".q-r > #fb");
  if (bar && fb) fb.after(bar);
}
/* Bilan et Mes compétences (ecran-2col) : les cartes entre le titre et le bouton du bas, sur deux colonnes (.e-cols). */
function ecranCols() {
  if (!document.documentElement.classList.contains("ecran-2col")) return;
  const kids = [...app.children], i = kids.findIndex((el) => el.matches(".card, details")), end = kids.map((el) => el.matches("button.btn-big")).lastIndexOf(true);
  if (i < 0 || end <= i + 1) return;
  const box = document.createElement("div"); box.className = "e-cols";
  app.insertBefore(box, kids[i]); kids.slice(i, end).forEach((el) => box.appendChild(el));
}
// Vibration courte : une pour juste, deux pour faux (Android ; sans effet ailleurs).
const buzz = (ok) => { if (UI.vib && navigator.vibrate) try { navigator.vibrate(ok ? 35 : [40, 70, 40]); } catch (e) {} };
// ---- Installer l'app (21.11, faire revenir les élèves) ----
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; if (UI.installed) { UI.installed = false; uiSave(); } }); /* 29.11 (commentaire de l'auteur : « il n'y a plus l'option mettre sur l'écran d'accueil ») : le navigateur ne propose l'installation que si l'app n'est PAS installée ; une app désinstallée ne garde plus la carte cachée pour toujours */
window.addEventListener("appinstalled", () => { UI.installed = true; uiSave(); storagePersist(true); });
const isStandalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const installHow = () => isIOS() ? "Dans Safari : touche <b>Partager</b> (le carré avec la flèche ⬆️), puis <b>« Sur l'écran d'accueil »</b>." : "Dans le menu du navigateur (<b>⋮</b> en haut à droite) : <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b>.";
/* 05.12 (constat de l'enseignant sur Android : dans Opera, « Ajouter à l'écran d'accueil » ne crée qu'un raccourci avec le
   badge du navigateur ; la vraie installation, icône seule et plein écran, ne se fait que depuis Chrome) : sur Android, hors
   Chrome, Edge et Samsung Internet, la carte conseille d'ouvrir le site dans Chrome. Brave se présente d'ordinaire comme
   Chrome (UA identique) : il n'est reconnu que s'il s'annonce. Rien ne change pour iOS ni pour Chrome. */
const androidAutre = () => /android/i.test(navigator.userAgent) && /OPR\/|Firefox|FxiOS|DuckDuckGo|Brave/.test(navigator.userAgent);
const INSTALL_CHROME = "Pour une vraie icône d'app, ouvre ce site dans <b>Chrome</b>, puis menu <b>⋮</b> → <b>« Installer l'application »</b>. Ta progression ne suit pas d'un navigateur à l'autre : sauvegarde-la d'abord (Réglages → Sauvegarder ou transférer).";
function installCard(where) {
  if (isStandalone() || UI.installed) return "";
  return `<div class="card flat stack install-card"><div class="ic-row"><span class="ic">📲</span><div><b>Mets l'app sur ton écran d'accueil</b><div class="small muted">Un toucher et ta question du jour est là, comme une vraie application. Rien à télécharger d'un store.</div></div></div>
    ${installEvt ? '<button class="btn-primary" id="instgo">Installer</button>' : `<p class="small">${installHow()}</p>`}${androidAutre() ? `<p class="small install-chrome">${INSTALL_CHROME}</p>` : ""}${where === "bilan" ? '<button class="btn-ghost small" id="instno">Plus tard</button>' : ""}</div>`;
}
function bindInstall(after) {
  const g = document.getElementById("instgo"), n = document.getElementById("instno");
  if (g) g.onclick = async () => { const e = installEvt; installEvt = null; e.prompt(); try { const c = await e.userChoice; if (c && c.outcome === "accepted") { UI.installed = true; uiSave(); } } catch (x) {} after(); };
  if (n) n.onclick = () => { UI.installLater = day(); uiSave(); const c = n.closest(".install-card"); if (c) c.remove(); };
}
// Au bilan : installer l'app dès le 2e jour de pratique (reproposé après 7 jours). Le rappel par l'agenda (21.11)
// a été retiré le jour même (« trop compliqué ») : de vraies notifications viendront avec l'app installée (voir l'historique git).
function returnCard() {
  if (iosRisk()) return ""; /* 26.11 : sur iPhone / iPad (navigateur), la carte « stockage » de l'accueil la remplace (une seule des deux) */
  const days = (state.history || []).length;
  const later = (d, n) => !d || addDays(d, n) <= day();
  /* 26.11 (revue d'un testeur, jour 3 : la carte revenait à chaque fin de séance) : au plus une fois par semaine. */
  if (days >= 2 && !isStandalone() && !UI.installed && later(UI.installLater, 7) && later(UI.installShown, 7)) { UI.installShown = day(); uiSave(); return installCard("bilan"); }
  return "";
}
// ---- Stockage durable (26.11 ; voir tools/stockage.md) ----
// Séances terminées sur cet appareil (UI.sessN) ; un élève d'avant le compteur : ses jours de pratique.
const sessDone = () => Math.max(+UI.sessN || 0, (state && state.history || []).filter((x) => Engine.practiced(x)).length); /* 09.12 */
// Après la première séance terminée, une seule fois et sans message : stockage « persistant » demandé au navigateur
// (Chrome l'accorde ou le refuse sans rien afficher ; Safari selon ses propres critères). Firefox (hors iOS) affiche une
// demande d'autorisation : on s'abstient. Résultat gardé dans UI.persisted (1 accordé, 0 refusé, "na" sans objet).
/* inst : une fois de plus à l'installation (tools/stockage.md) */
function storagePersist(inst) {
  const encore = inst && UI.persisted !== 1 && !UI.persistInst;
  if (!encore && (UI.persistAsked || sessDone() < 1)) return;
  if (encore) UI.persistInst = day();
  UI.persistAsked = UI.persistAsked || day();
  const S = navigator.storage;
  if (!S || typeof S.persist !== "function" || (/firefox/i.test(navigator.userAgent) && !isIOS())) { UI.persisted = "na"; uiSave(); return; }
  uiSave();
  try { S.persist().then((g) => (typeof S.persisted === "function" ? S.persisted() : g)).then((p) => { UI.persisted = p ? 1 : 0; uiSave(); }, () => {}); } catch (e) {}
}
if (isStandalone()) setTimeout(() => { try { storagePersist(true); } catch (e) {} }, 6000);
// iPhone / iPad dans le navigateur (pas l'app installée) : Safari peut effacer les données d'un site après 7 jours sans
// visite. Dès la 2e séance terminée, une carte sous la séance (installer, ou garder son code), puis au plus toutes les 2 semaines.
const iosRisk = () => isIOS() && !isStandalone() && !UI.installed;
function iosStoreCard() {
  if (!state || !iosRisk() || sessDone() < 2) return "";
  const t = day(), recent = (d) => d && addDays(d, 14) > t;
  if (recent(UI.lastBackup) || recent(UI.iosLater) || (UI.iosShown !== t && recent(UI.iosShown))) return "";
  if (UI.iosShown !== t) { UI.iosShown = t; uiSave(); }
  const dev = /ipad/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "iPad" : "iPhone";
  return `<div class="card flat stack ios-store"><p class="small">📲 Sur ${dev}, installe l'app (Partager → Sur l'écran d'accueil) pour ne pas perdre ta progression, ou garde ton code de sauvegarde.</p>
    <p class="small" id="ioshow" hidden>${installHow()}</p>
    <div class="row"><button type="button" class="btn-sec small" id="iosinst">Comment installer</button><button type="button" class="btn-sec small" id="iosbk">Mon code de sauvegarde</button><button type="button" class="btn-ghost small" id="iosno">Plus tard</button></div></div>`;
}
function bindIosStore() {
  const g = (x) => document.getElementById(x);
  if (g("iosinst")) g("iosinst").onclick = () => { g("ioshow").hidden = false; g("iosinst").remove(); };
  if (g("iosbk")) g("iosbk").onclick = screenBackup;
  if (g("iosno")) g("iosno").onclick = () => { UI.iosLater = day(); uiSave(); const c = app.querySelector(".ios-store"); if (c) c.remove(); };
}
function screenSettings() {
  const A = a11yOf(state);
  /* 27.11 (agent écrans) : choix de la mise en page, sur tablette et ordinateur (ou s'il a été changé) ; l'écran d'un
     téléphone reste tel quel. */
  const ecranOpt = window.innerWidth >= 700 || (UI.ecran && UI.ecran !== "auto");
  h(`${brand}${backTop()}<h2>Réglages</h2><div class="stack">
  <div class="card flat stack"><h3>Affichage</h3>
    <span class="small muted" id="fs-l">Taille du texte</span><div class="seg" id="fs" role="group" aria-labelledby="fs-l">${A11Y_FS.map(([v, l]) => `<button aria-pressed="${A.fs === v}" data-v="${v}">${l}</button>`).join("")}</div>
    <span class="small muted" id="font-l">Police</span><div class="seg" id="font" role="group" aria-labelledby="font-l"><button aria-pressed="${!A.font}" data-v="0">Habituelle</button><button aria-pressed="${!!A.font}" data-v="1">Plus lisible</button></div>
    <span class="small muted" id="th-l">Thème</span><div class="seg" id="themeset" role="group" aria-labelledby="th-l">${[["auto", "Comme le téléphone"], ["light", "Clair"], ["dark", "Sombre"]].map(([v, l]) => `<button aria-pressed="${themeGet() === v}" data-v="${v}">${l}</button>`).join("")}</div>
    <span class="small muted" id="hc-l">Contraste</span><div class="seg" id="hc" role="group" aria-labelledby="hc-l"><button aria-pressed="${!A.hc}" data-v="0">Normal</button><button aria-pressed="${!!A.hc}" data-v="1">Renforcé</button></div>
    <span class="small muted" id="st-l">Statistiques anonymes pour améliorer l'app</span><div class="seg" id="statsset" role="group" aria-labelledby="st-l"><button aria-pressed="${statsOk()}" data-v="1">J'aide</button><button aria-pressed="${!statsOk()}" data-v="0">Ne rien envoyer</button></div>
    <span class="small muted">Vibrer à chaque réponse (téléphone)</span><div class="seg" id="vib"><button aria-pressed="${UI.vib}" data-v="1">Oui</button><button aria-pressed="${!UI.vib}" data-v="0">Non</button></div>${ecranOpt ? `
    <span class="small muted" id="ecran-l">Mise en page (cet appareil)</span><div class="seg" id="ecran" role="group" aria-labelledby="ecran-l">${ECRANS.map(([v, l]) => `<button aria-pressed="${(UI.ecran || "auto") === v}" data-v="${v}">${l}</button>`).join("")}</div>` : ""}</div>
  <div class="card flat stack"><h3>Mes questions</h3> <!-- 06.12 (décision de l'enseignant) : « Plus de défi », pour tous, éteint par défaut -->
    <span class="small muted" id="pd-l">Plus de défi</span><div class="seg" id="plusdefi" role="group" aria-labelledby="pd-l"><button aria-pressed="${!state.profile.plusDefi}" data-v="0">Non</button><button aria-pressed="${!!state.profile.plusDefi}" data-v="1">Oui</button></div>
    <p class="small muted" id="pd-x">Des questions un cran plus difficiles. Si ça coince, l'app redescend d'elle-même.</p></div>
  ${installCard("")}
  <button class="btn-sec" id="backup">💾 Sauvegarder ou transférer ma progression</button><button class="btn-sec" id="level">Changer de classe ou d'école</button><button class="btn-sec" id="tuto">🧭 Prendre en main (pavé, brouillon)</button><button class="btn-sec" id="present" onclick="location.hash='#decouvrir'">📣 Présenter l'app (élèves)</button><button class="btn-sec" onclick="location.hash='#parents'">👪 Présenter l'app (parents)</button><button class="btn-sec" id="privacy">🔒 Ce que l'app envoie</button><button class="btn-ghost small" id="legal">Mentions légales et confidentialité</button>
  ${isAuthor() ? '<button class="btn-primary" id="stats">📊 Statistiques d\'usage (auteur)</button><button class="btn-sec" id="hasard">🎲 Explorer au hasard (auteur)</button>' : ""}
  <div class="card flat stack about"><h3>À propos</h3><p class="small">${APP_NAME} se dit <i>${APP_SPOKEN}</i> : une pépite… au carré ! <button type="button" class="btn-ghost small" id="logoq">🔍 Le secret du logo</button></p></div> <!-- 27.11 -->
  <div class="confirm" id="reset"><button class="btn-ghost" id="r1">Tout effacer</button></div>
  <button class="btn-primary" id="back">Retour</button></div>`);
  document.getElementById("back").onclick = screenHome; document.getElementById("backtop").onclick = screenHome;
  bindInstall(screenSettings);
  const setA = (k, v) => { state.a11y = { ...a11yOf(state), [k]: v }; save(); uiApply(); screenSettings(); const f = document.querySelector(`#${k} button[data-v="${v}"]`); if (f) f.focus(); };
  app.querySelectorAll("#fs button").forEach((b) => (b.onclick = () => setA("fs", +b.dataset.v)));
  app.querySelectorAll("#font button").forEach((b) => (b.onclick = () => setA("font", +b.dataset.v)));
  app.querySelectorAll("#hc button").forEach((b) => (b.onclick = () => setA("hc", +b.dataset.v)));
  app.querySelectorAll("#ecran button").forEach((b) => (b.onclick = () => { UI.ecran = b.dataset.v; uiSave(); ecranApply(); screenSettings(); const f = document.querySelector(`#ecran button[data-v="${b.dataset.v}"]`); if (f) f.focus(); }));
  app.querySelectorAll("#vib button").forEach((b) => (b.onclick = () => { UI.vib = b.dataset.v === "1"; uiSave(); if (UI.vib) buzz(true); screenSettings(); }));
  app.querySelectorAll("#themeset button").forEach((b) => (b.onclick = () => { themeSet(b.dataset.v); screenSettings(); }));
  app.querySelectorAll("#plusdefi button").forEach((b) => (b.onclick = () => { const p = { ...state.profile }; if (b.dataset.v === "1") p.plusDefi = true; else delete p.plusDefi; state.profile = p; save(); screenSettings(); const f = document.querySelector(`#plusdefi button[data-v="${b.dataset.v}"]`); if (f) f.focus(); }));
  app.querySelectorAll("#statsset button").forEach((b) => (b.onclick = () => { statsSet(b.dataset.v === "1"); screenSettings(); }));
  document.getElementById("privacy").onclick = () => screenPrivacy(screenSettings);
  document.getElementById("legal").onclick = () => screenLegal(screenSettings);
  if (document.getElementById("stats")) document.getElementById("stats").onclick = () => screenStats(screenSettings);
  if (document.getElementById("hasard")) document.getElementById("hasard").onclick = () => withX(() => screenRandom(screenSettings)); /* 02.12 : tire aussi dans CURIEUX et HISTOIRE (paquet x) */
  document.getElementById("logoq").onclick = () => screenCurious(typeof Curieux !== "undefined" ? Curieux.build("logo") : null, screenSettings, "reglages"); /* 27.11 : « Le secret du logo » */
  document.getElementById("backup").onclick = screenBackup;
  document.getElementById("tuto").onclick = () => screenTuto(screenSettings, "reglages"); /* 29.11 : prise en main rejouable */
  document.getElementById("level").onclick = () => { draft = { ...state.profile, keepSys: true }; screenLevel(); };
  document.getElementById("r1").onclick = () => {
    document.getElementById("reset").innerHTML = '<span class="small">Effacer ta progression (pépites, grades, minéraux, Mathélo) ?</span><button id="r2">Oui, effacer</button><button class="btn-ghost" id="r3">Non</button>';
    document.getElementById("r2").onclick = () => { Store.clear(); try { localStorage.removeItem("m2m-device"); localStorage.removeItem("m2m-ping"); localStorage.removeItem(ERRLOG_KEY); localStorage.removeItem("m2m-stats"); /* 16.12 (enseignant : « repartir complètement de 0 ») : nouvel identifiant = la question des statistiques est reposée ; m2m-auteur, m2m-france, m2m-theme restent */ } catch (e) {} /* 16.12 (commentaire de l'auteur sur racprop-1 : « j'ai tout effacé, je n'ai pas eu de parcours qui explique la calculatrice ou mentionne le papier/crayon ») : les marques du parcours rangées dans m2m-ui (prise en main vue, séances, sauvegarde, carte des statistiques) repartent à zéro ; les préférences de l'appareil (taille, vibrations, police, installation) restent */ ["tuto", "sessN", "lastBackup", "backupLater", "statsSeen", "statsLater"].forEach((k) => delete UI[k]); uiSave(); state = null; uiApply(); screenWelcome(); };
    document.getElementById("r3").onclick = screenSettings;
  };
}

// ---------------- Mes compétences ----------------
/* 25.11 soir (séparation France / romand, décision de l'enseignant) : profil France = 4 niveaux du livret scolaire (LSU)
   au lieu de la note suisse 1–6. Seuils : < 40 % de réussite insuffisante (note < 3), 40–60 % fragile (3 à 4),
   60–85 % satisfaisante (4 à 5,5), ≥ 85 % très bonne (5,5 et plus). Le calcul interne reste le même. */
const LSU = ["Insuffisante", "Fragile", "Satisfaisante", "Très bonne"];
const lsuK = (n) => (n < 3 ? 0 : n < 4 ? 1 : n < 5.5 ? 2 : 3);
const noteCls = (n) => (n === null ? "none" : isFR() ? ["low", "frag", "ok", "good"][lsuK(n)] : n >= 5 ? "good" : n >= 4 ? "ok" : "low");
/* 30.11 (enseignant) : sous un 5, la règle du 6 en clair (pas pour la France : niveaux LSU) */
/* 30.11 soir (décision de l'enseignant) : plus de mention « MSN 3x » sous les compétences (r.per n'est plus affiché) */
const sixHint = (n) => (n === 5 && !isFR() && typeof SIX_TXT !== "undefined" ? `<small class="rper muted">${SIX_TXT}</small>` : "");
const noteTxt = (n) => (n === null ? (isFR() ? "pas encore" : "pas testé") : isFR() ? LSU[lsuK(n)] : String(n).replace(".", ","));
const avgTxt = (a) => (a === null ? "" : isFR() ? " · maîtrise " + LSU[lsuK(a)].toLowerCase() : " · moyenne " + String(Math.round(a * 10) / 10).replace(".", ","));
/* 25.11 : note d'un « Me tester » : compétence officielle (code, Collège) ou savoir-faire d'une notion (cid). */
const ctestNote = (ct) => { if (ct.row && ct.row.ref) return Referentiel.note(state, ct.row.ref); /* 09.12 : « Je sais… » validé */ const r = ct.code && typeof Referentiel !== "undefined" ? Referentiel.find(state.profile, ct.code) : null; return r ? Referentiel.note(state, r) : compNote((state.comps || {})[ct.cid]); };
const refOn = () => typeof Referentiel !== "undefined" && !!Referentiel.of(state.profile);
/* ---------------- Ma progression (09.12, décision de l'enseignant : « même moi je m'y perds ») ----------------
   UNE structure partout : les CHAPITRES de l'année (nowChapters : mêmes chapitres, même ordre, mêmes libellés que « En ce
   moment ») → les « JE SAIS… » → les questions. Une ligne « Je sais… » = une ligne de la grille du Jour J (jjPer, src/qcm.js) :
   compétence du référentiel au CO et en France (intitulé officiel, note, code en petit), technique ou savoir-faire de la
   notion au Collège et en MP (le référentiel officiel du chapitre y est replié sous les lignes). 4 états, mêmes mots partout
   (ETAT) : à découvrir · en cours · automatisme acquis · consolidé (Engine.autoAcquis, Engine.mastered : seuils du moteur
   inchangés). Remplace « Ma carte de progression » (cases colorées) et « Mes compétences » (screenComps, screenCompsRef). */
const ETAT = { dec: "à découvrir", cours: "en cours", auto: "automatisme acquis", cons: "consolidé" }, ETAT_K = ["dec", "cours", "auto", "cons"];
/* Lignes « Je sais… » d'un ensemble de notions (un chapitre) : celles de la grille du Jour J, dans le même ordre. */
function jsRows(ids) {
  const seen = new Set(), L = typeof jjPer === "function" ? jjPer(ids).flat() : ids.flatMap((id) => compsOf(id).map((c) => ({ cid: c.cid, id, lv: c.i + 1, label: c.label })));
  return L.filter((r) => !seen.has(r.cid) && seen.add(r.cid));
}
const jsIds = (r) => (r.pairs ? [...new Set(r.pairs.map(([i]) => i))] : [r.id]).filter((id) => state.notions[id]);
const nEtat = (s) => (!s ? "dec" : Engine.mastered(s) ? "cons" : Engine.autoAcquis(s) ? "auto" : s.seen > 0 || (Array.isArray(s.att) && s.att.length) ? "cours" : "dec");
/* État d'une ligne : celui de ses notions (toutes consolidées → consolidé ; toutes au moins automatisme → automatisme acquis ;
   une seule commencée → en cours ; aucune → à découvrir). ids : restreindre aux notions d'un chapitre. */
function jsEtat(r, ids) {
  const I = ids || jsIds(r), K = I.map((id) => ETAT_K.indexOf(nEtat(state.notions[id])));
  if (!K.length) return "dec";
  const lo = Math.min(...K), hi = Math.max(...K);
  return lo >= 2 ? ETAT_K[lo] : hi >= 1 ? "cours" : "dec";
}
/* Ce qui manque encore (la notion la moins avancée de la ligne), en une phrase ; « » si consolidé ou à découvrir. */
function jsManque(r, ids) {
  const S = (ids || jsIds(r)).map((id) => state.notions[id]).filter((s) => s && !Engine.mastered(s) && nEtat(s) !== "dec");
  if (!S.length) return "";
  const g = S.map((s) => Engine.masteryGap(s)).sort((a, b) => b.ok - a.ok || b.days - a.days)[0];
  if (g.ok) return (g.ok === 1 ? "encore 1 réussite" : "encore " + g.ok + " réussites") + " du premier coup";
  if (g.days) return "réussis-le encore un autre jour (pour vérifier que c'est retenu)"; /* 15.12 (commentaire de l'auteur : « encore 1 réussite, un autre jour » pas clair) */
  if (g.hi) return "encore 1 réussite au niveau 2";
  if (!g.clean) return "encore 1 réussite pour effacer l'erreur récente";
  return "encore 1 réussite";
}
const jsRef = (r) => (r.cid.startsWith("ref:") && typeof Referentiel !== "undefined" ? Referentiel.find(state.profile, r.cid.slice(4)) : null);
const jsNote = (r) => { if (r.ref) return r.test ? Referentiel.note(state, r.ref) : null; /* 09.12 : « Je sais… » validé (codes et notions réunis) */ const R = jsRef(r); return R ? Referentiel.note(state, R) : r.lv ? compNote((state.comps || {})[r.cid]) : null; };
const etatHtml = (k) => `<span class="etat etat-${k}">${ETAT[k]}</span>`;
/* Chapitre d'une autre année (« 10e · … », « 4e · … ») : replié à part, comme dans « En ce moment » (screenNow). */
/* 15.12 (auteur : « enlever la numérotation des chapitres, puisqu'on adopte un rangement par grands thèmes ») : titres de
   chapitre affichés sans numéro (« 8. … », « 10e · 3. … ») ; les libellés internes (tri, tests) gardent le leur. */
const chNu = (s) => String(s).replace(/(^|· )\d+\.\s*/, "$1");
const chOlder = (c) => /^(CO )?\d+e · |^(2nde|1re|Tle|Collège) · /.test(c.label);
/* 15.12 (commentaire de l'auteur : « Ma progression » et « Ça ressemble à quoi en classe » rangés par GRANDS THÈMES, puis les
   chapitres repliés dedans). Thème d'un chapitre de l'année = domaine majoritaire des codes officiels de ses « Je sais… »
   (maquette jsSpec ; égalité : le premier code) :
   - CO 9e–11e : domaines du plan d'études romand, par le préfixe du code (9NO…, 10GM…, 11FA…, ES, DO) ;
   - Collège : thèmes du référentiel (REF_MATU), « Algèbre » et « Fonctions » réunis (« Degrés 0 et 1 » et « Degré 2 » mêlent
     les deux codes) ; chapitre sans code (1re : Nombres, Ensembles, Argumenter) : « Nombres et raisonnement » ;
   - France : domaines du programme (REF_FR : Nombres et calculs, Organisation et gestion de données, fonctions…) ; les
     automatismes ne votent pas (sauf chapitre fait seulement d'automatismes : thème « Automatismes ») ;
   - MP, et toute classe de moins de 8 chapitres (Collège 3e–4e) : pas de regroupement (un thème par chapitre : la liste reste).
   Chapitre sans code ailleurs : thème de ses notions (domaines du PER au CO). */
const CO_DOM = { NO: "Nombres et opérations", GM: "Grandeurs et mesures", FA: "Fonctions et algèbre", ES: "Espace", DO: "Données et probabilités" };
function chTheme(c, p, S) {
  p = p || state.profile; S = S === undefined ? jsSpec(p) : S;
  const sc = S && S.chs.find((x) => x.label === c.label && !x.rev), codes = sc ? sc.rows.flatMap((r) => r.codes || []) : [];
  const co = p.system === "CH" && p.track !== "mp" && p.grade <= 11, vote = {};
  for (const k of codes) {
    let t = null;
    if (co) { const m = /^\d+(NO|GM|FA|ES|DO)\d/.exec(k); t = m ? CO_DOM[m[1]] : null; }
    else { const r = typeof Referentiel !== "undefined" ? Referentiel.find(p, k) : null; t = r && r.theme ? String(r.theme) : null; }
    if (t && p.system === "CH" && /^(Algèbre|Fonctions)$/.test(t)) t = "Algèbre et fonctions";
    if (t) vote[t] = (vote[t] || 0) + (t === "Automatismes" ? 0.001 : 1);
  }
  if (/^Automatismes/.test(c.label)) return "Automatismes";
  const best = Object.keys(vote).sort((a, b) => vote[b] - vote[a])[0]; /* ordre d'insertion à égalité : le premier code */
  /* 15.12 (décision de l'enseignant) : en France, un chapitre qui porte le nom d'un théorème de géométrie (4e « Théorème de
     Pythagore » : 5 codes NC des racines carrées, 2 codes EG) est rangé sous Espace et géométrie, comme dans le programme du cycle 4 */
  const EG = p.system === "FR" && typeof FR_DOMAINS !== "undefined" ? FR_DOMAINS.EG : null;
  if (EG && vote[EG] && /Pythagore|Thalès/.test(c.label)) return EG;
  if (best && best !== "Automatismes") return best;
  /* sans code (ou automatismes seulement : 2nde « Triangles : Pythagore, Thalès… ») : thème majoritaire de ses notions */
  const th = {}; (c.ids || []).forEach((id) => { const n = NOTIONS.find((x) => x.id === id); if (n && n.theme) th[n.theme] = (th[n.theme] || 0) + 1; });
  const t0 = Object.keys(th).sort((a, b) => th[b] - th[a])[0], geo = t0 === "es" || t0 === "gm";
  if (p.system === "CH" && p.grade >= 12) return geo ? "Géométrie" : "Nombres et raisonnement";
  if (p.system === "FR") return p.grade >= 10 ? (geo ? "Géométrie" : "Nombres et calculs") : typeof FR_DOMAINS !== "undefined" ? FR_DOMAINS[{ gm: "GM", es: "EG" }[t0] || "NC"] : "Nombres et calculs";
  return (t0 && FREE_THEMES[t0]) || CO_DOM.NO;
}
/* Grands thèmes d'une liste de chapitres de l'année : [{ name, chs }] (ordre : CO = ordre du plan d'études ; ailleurs, ordre
   d'apparition du premier chapitre). null = pas de regroupement (MP, moins de 8 chapitres, un seul thème). */
function chThemes(chs, p) {
  p = p || state.profile;
  if (!chs.length || (p.system === "CH" && p.track === "mp") || chs.length < 8) return null;
  const S = jsSpec(p), G = new Map();
  for (const c of chs) { const t = chTheme(c, p, S); if (!G.has(t)) G.set(t, []); G.get(t).push(c); }
  if (G.size < 2 || G.size >= chs.length) return null;
  const L = [...G.entries()].map(([name, l]) => ({ name, chs: l })), CO = Object.values(CO_DOM);
  if (p.system === "CH" && p.grade <= 11) L.sort((a, b) => (CO.indexOf(a.name) + 1 || 99) - (CO.indexOf(b.name) + 1 || 99));
  return L;
}
/* Chapitres de « Ma progression » : { label, ids, rows, older, now }. Années précédentes : reprises (chOlder) puis notions des
   années précédentes qui ne sont plus au programme (par chapitre de leur année). */
function progChapters() {
  const S = jsSpec();
  if (S) { /* 09.12 : « Je sais… » validés : chapitres de la maquette (année), puis la révision (repliée) ; chapitre de l'app sans
     maquette (ne devrait pas arriver) : gardé, avec ses lignes d'avant */
    const act = Engine.nowActive(state) ? new Set(state.now.ids) : null, NC = nowChapters(), labs = new Set(S.chs.map((c) => c.label));
    const L = S.chs.filter((c) => !c.rev).map((c) => ({ label: c.label, ids: c.ids, rows: c.rows, older: false, spec: true }));
    NC.filter((c) => !chOlder(c) && !labs.has(c.label)).forEach((c) => L.push({ label: c.label, ids: c.ids, rows: jsRows(c.ids), older: false }));
    S.chs.filter((c) => c.rev).forEach((c) => L.push({ label: c.label.split(" — ")[0], ids: [], rows: c.rows, older: true, rev: true, spec: true }));
    return L.map((c) => ({ ...c, now: !!(act && c.ids.some((id) => act.has(id))) }));
  }
  const p = state.profile, act = Engine.nowActive(state) ? new Set(state.now.ids) : null;
  const L = nowChapters().map((c) => ({ label: c.label, ids: c.ids, older: chOlder(c) }));
  const old = Engine.catalog(p).filter((c) => !c.current && state.notions[c.id] && GEN[c.id] && !isPrimId(c.id));
  Engine.themeOrder(old, p).forEach((th) => { const ids = old.filter((c) => c.theme === th).sort((a, b) => Engine.rank(p, a.id) - Engine.rank(p, b.id)).map((c) => c.id); const lab = Engine.themeLabel(th, p);
    /* séparation : au Collège et en MP, pas de chapitres du CO (domaines du PER) ; les notions restent dans l'état */
    if (ids.length && !(p.system === "CH" && p.grade >= 12 && /^CO |Nombres et opérations|Fonctions et algèbre/.test(lab))) L.push({ label: lab, ids, older: true }); });
  return L.map((c) => ({ ...c, rows: jsRows(c.ids), now: !!(act && c.ids.some((id) => act.has(id))) }));
}
/* Bilan d'une liste de chapitres : lignes distinctes (une ligne du référentiel peut servir deux chapitres : notions réunies). */
function progCount(chs) {
  const by = new Map();
  for (const c of chs) for (const r of c.rows) { if (c.spec && !r.test) continue; /* 09.12 : « bientôt » / « en classe » hors décompte */ const I = c.spec ? jsIds(r) : jsIds(r).filter((id) => c.ids.includes(id)); by.set(r.cid, [...new Set([...(by.get(r.cid) || []), ...I])]); }
  const E = [...by.entries()].map(([cid, I]) => jsEtat({ cid }, I));
  return { n: E.length, cons: E.filter((e) => e === "cons").length, auto: E.filter((e) => e === "auto").length, dec: E.filter((e) => e === "dec").length };
}
const progBar = (t) => `<span class="pg-bar" aria-hidden="true"><i class="pg-cons" style="width:${t.n ? Math.round((100 * t.cons) / t.n) : 0}%"></i><i class="pg-auto" style="width:${t.n ? Math.round((100 * t.auto) / t.n) : 0}%"></i></span>`;
const progSum = (t) => (t.dec === t.n ? ETAT.dec : `${t.cons} / ${t.n} consolidé${t.cons > 1 ? "s" : ""}`);
/* Carte de Mon butin : un résumé et l'entrée vers « Ma progression » (remplace la carte de cases et « Mes compétences »). */
function progCard() {
  if (!state.notions || !Object.keys(state.notions).length) return "";
  const chs = progChapters(), year = chs.filter((c) => !c.older), t = progCount(year), cur = chs.find((c) => c.now && !c.older), tc = cur && progCount([cur]);
  return `<div class="card stack prog-card"><div class="spread"><div class="eyebrow">📈 Ma progression</div><b>${t.cons} / ${t.n}</b></div>
  <p class="small muted">« Je sais… » consolidés cette année${t.auto ? ` · ${t.auto} en automatisme acquis` : ""}</p>${progBar(t)}
  ${cur ? `<p class="small">En ce moment : <b>${esc(chNu(cur.label))}</b> · ${progSum(tc)}</p>` : ""}
  <button class="btn-primary" id="comps">Voir ma progression</button></div>`;
}
/* Ligne du référentiel officiel sans ligne « Je sais… » propre (Collège, MP : sous le chapitre ; partout : « Autres ») */
const refLine = (r) => {
  const fr = isFR(), n0 = Referentiel.hasQuestions(r) ? Referentiel.note(state, r) : null;
  const lab = `<span title="${r.code}"><span class="rl">${esc(r.label)}</span> <small class="js-code">${r.code}</small>${sixHint(n0)}</span>`;
  if (!Referentiel.hasQuestions(r) || !Referentiel.plan(state.profile, r).length) return `<div class="comp rcomp">${lab}<span class="comp-r"><span class="tag">${fr ? "travaillé en classe" : "travaillée en classe"}</span></span></div>`;
  return `<div class="comp rcomp">${lab}<span class="comp-r"><button type="button" class="ctest rtest" data-code="${r.code}" title="3 questions">Me tester</button>${n0 !== null ? `<span class="note ${noteCls(n0)}">${noteTxt(n0)}</span>` : ""}</span></div>`;
};
function screenProgress(openLabel) {
  if (!Chap.ok(null)) return Chap.need(null, () => screenProgress(openLabel)); /* 08.12 : chapitres à la demande */
  const p = state.profile, ref = refOn(), fr = isFR(), chs = progChapters(), year = chs.filter((c) => !c.older), olds = chs.filter((c) => c.older);
  const tY = progCount(year), refRows = ref && !!jjRefRows([]), THM = jsSpec() ? chThemes(year, p) : null; /* lignes = référentiel (CO, France) ; 15.12 : grands thèmes (null : liste) */
  /* sans chapitre « en ce moment » : le premier chapitre de l'année déjà travaillé (sinon le premier) est ouvert */
  if (openLabel === undefined && !chs.some((c) => c.now)) { const w = year.find((c) => c.ids.some((id) => state.notions[id] && state.notions[id].seen > 0)) || year[0]; if (w) openLabel = w.label; }
  const ROWS = []; /* lignes affichées, pour « Me tester » */
  /* 12.12 (/app, (c)) : 🎬 sur une ligne « Je sais… » dont une notion a une visualisation : plein écran (visuFull) */
  const vzBtn = (I) => { const L = (I || []).filter((x) => visuOf(x)), id = L.find((x) => [].concat(visuOf(x)).includes("prison")) || L[0]; /* 16.12 : la notion des racines avant celle du pommier */ return id ? `<button type="button" class="ctest vz-open vz-js" data-vid="${id}" aria-label="Voir la visualisation" title="Visualisation">🎬</button>` : ""; };
  const row = (r, c) => {
    if (c.spec) { /* 09.12 : « Je sais… » validé : codes officiels en petit ; « bientôt » / « en classe » en gris, sans test */
      const cod = r.codes.map((x) => `<small class="js-code" title="${x}">${x}</small>`).join(" ");
      if (!r.test) return `<div class="js-row js-off-row"><div class="js-l"><span class="jl">${esc(r.label)}</span> ${cod}</div><div class="js-r"><span class="tag">${r.st === "c" ? "en classe" : "bientôt"}</span></div></div>`;
      const I = jsIds(r), k = jsEtat(r, I), n = jsNote(r), m = k === "cours" || k === "auto" ? jsManque(r, I) : "";
      ROWS.push([r, c.label]);
      return `<div class="js-row"><div class="js-l"><span class="jl">${esc(r.label)}</span> ${cod}</div>
      <div class="js-r">${etatHtml(k)}${n !== null ? `<span class="note ${noteCls(n)}" title="${fr ? "Niveau de maîtrise" : "Note"}">${noteTxt(n)}</span>` : ""}</div>
      ${m ? `<div class="small muted js-m">${m}</div>` : ""}
      <div class="js-t"><button type="button" class="ctest jstest" data-k="${ROWS.length - 1}" data-id="${r.id}" title="3 questions">Me tester</button>${vzBtn(I)}</div></div>`;
    }
    const I = jsIds(r).filter((id) => c.ids.includes(id)), k = jsEtat(r, I), n = jsNote(r), R = jsRef(r), m = k === "cours" || k === "auto" ? jsManque(r, I) : "";
    ROWS.push([r, c.label]);
    return `<div class="js-row"><div class="js-l"><span class="jl">${jjLabel(r)}</span>${R ? ` <small class="js-code" title="${R.code}">${R.code}</small>` : ""}</div>
      <div class="js-r">${etatHtml(k)}${n !== null ? `<span class="note ${noteCls(n)}" title="${fr ? "Niveau de maîtrise" : "Note"}">${noteTxt(n)}</span>` : ""}</div>
      ${m ? `<div class="small muted js-m">${m}</div>` : ""}
      <div class="js-t"><button type="button" class="ctest jstest" data-k="${ROWS.length - 1}" data-id="${r.id}" title="3 questions">Me tester</button>${vzBtn(I)}</div></div>`;
  };
  const offRefs = (c) => { if (!ref || refRows || c.spec) return ""; const ids = new Set(c.ids), L = Referentiel.list(p).filter((r) => Referentiel.plan(p, r).some(([id]) => ids.has(id)));
    return L.length ? `<details class="js-off"><summary class="small">Compétences officielles du chapitre (${L.length})</summary>${L.map(refLine).join("")}</details>` : ""; };
  const chOpen = (c) => c.label === openLabel || (openLabel === undefined && c.now);
  const chap = (c, i, seul) => { const t = progCount([c]);
    return `<details class="card flat pg-ch${seul ? " pg-seul" : ""}"${seul || chOpen(c) ? " open" : ""} data-i="${i}"><summary><span class="pg-h"><b>${esc(chNu(c.label))}</b>${c.now ? '<span class="small pg-now">en ce moment</span>' : ""}</span><span class="pg-s">${progBar(t)}<span class="small muted">${progSum(t)}</span></span></summary>
      <div class="pg-in"><div class="eyebrow js-head">Je sais…</div>${c.rows.length ? c.rows.map((r) => row(r, c)).join("") : '<p class="small muted">Rien à tester ici : ce chapitre se travaille en classe.</p>'}${offRefs(c)}
      ${c.older || (c.spec && !c.rows.some((r) => r.test)) || !c.ids.length ? "" : `<button type="button" class="btn-sec pg-prep" data-i="${i}">📅 Préparer mon évaluation</button>`}</div></details>`; };
  /* compétences de l'année qu'aucun chapitre ne reprend (constructions, démonstrations… ou notions hors des chapitres) */
  const used = new Set(year.flatMap((c) => c.rows.map((r) => r.cid)));
  const others = jsSpec() ? [] /* 09.12 : chaque code est dans un « Je sais… » (maquette) */ : ref && refRows ? Referentiel.list(p).filter((r) => !used.has("ref:" + r.code)) : ref ? Referentiel.list(p).filter((r) => !Referentiel.plan(p, r).some(([id]) => year.some((c) => c.ids.includes(id)))) : [];
  const legend = ETAT_K.map(etatHtml).join(" ");
  Badges.check(state); state.badgesNew = []; save();
  h(`${brand}${backTop()}<h2>Ma <span class="mark">progression</span></h2>
  <div class="card flat stack pg-top"><div class="spread"><span>${(ref ? Referentiel.yearLabel(p, Referentiel.year(p)) + (Referentiel.track(p) ? " · " + Referentiel.track(p) : "") : classTag(p)) || "Cette année"}</span><b>${tY.cons} / ${tY.n} consolidés cette année</b></div>${progBar(tY)}
    <p class="small pg-legend">${legend}</p>
    <details class="pg-how"><summary class="small">Comment ça marche ?</summary><p class="small muted">Chaque chapitre de ton année, et pour chacun ce que tu sais faire (« Je sais… »). <b>Automatisme acquis</b> : réussi du premier coup au niveau 1, sur 2 jours. <b>Consolidé</b> : 3 réussites du premier coup, sur 2 jours au moins, dont une au niveau 2. ${fr ? "En petit à droite, ton niveau de maîtrise (insuffisante, fragile, satisfaisante, très bonne), dès 3 réponses : il suit tes 8 dernières réponses." : "En petit à droite, ta note de 1 à 6, dès 3 réponses : elle suit tes 8 dernières réponses. " + SIX_TXT + "."}</p></details></div>
  ${THM ? THM.map((T) => { const t = progCount(T.chs), op = T.chs.some(chOpen), nw = T.chs.some((c) => c.now); /* 15.12 : grands thèmes, repliés sauf celui du chapitre en cours */
    return `<details class="card flat pg-th"${op ? " open" : ""}><summary><span class="pg-h"><b>${esc(T.name)}</b>${nw ? '<span class="small pg-now">en ce moment</span>' : ""}</span><span class="pg-s">${progBar(t)}<span class="small muted">${T.chs.length > 1 ? T.chs.length + " chapitres · " : ""}${progSum(t)}</span></span></summary>
      <div class="pg-thin">${T.chs.length === 1 ? chap(T.chs[0], chs.indexOf(T.chs[0]), true) /* thème d'un seul chapitre : chapitre ouvert dans le thème (un geste) */ : T.chs.map((c) => chap(c, chs.indexOf(c))).join("")}</div></details>`; }).join("") : year.map((c) => chap(c, chs.indexOf(c))).join("")}
  ${others.length ? `<details class="card flat pg-others"><summary class="small"><b>${fr ? "Autres attendus du programme" : "Autres compétences du programme"}</b> (${others.length})</summary><p class="small muted">${fr ? "Travaillés en classe (constructions, démonstrations, programmation…) ou hors des chapitres de l'app." : "Travaillées en classe (démonstrations, constructions, représentations…) ou hors des chapitres de l'app."}</p>${others.map(refLine).join("")}</details>` : ""}
  ${olds.length ? `<details class="olds pg-olds${olds[0].rev ? " pg-rev" : ""}"${olds.some((c) => c.now || c.label === openLabel) ? " open" : ""}><summary>${olds[0].rev ? `Révision : ce que tu as appris avant (${olds.reduce((a, c) => a + c.rows.length, 0)} « Je sais… »)<span class="small muted pg-rev-n">Pas compté dans ton année.</span>` : `Chapitres des années précédentes (${olds.length})`}</summary>${olds.map((c) => chap(c, chs.indexOf(c))).join("")}</details>` : ""}
  <button class="btn-primary btn-big" id="back">Retour</button>`); /* 15.12 : « Mes badges » fondus dans les minéraux (facettes, géodes : vitrine de Mon butin) */
  ecranCols();
  app.querySelectorAll(".jstest").forEach((b) => (b.onclick = () => jsTest(...ROWS[+b.dataset.k])));
  app.querySelectorAll(".rtest").forEach((b) => (b.onclick = () => { const r = Referentiel.find(p, b.dataset.code), ps = Referentiel.plan(p, r); if (ps.length) jsTestPlan(ps, { label: r.label, code: r.code, cid: Referentiel.cids(r)[0], before: Referentiel.note(state, r), forms: r.forms || null }); }));
  app.querySelectorAll(".pg-prep").forEach((b) => (b.onclick = () => prepChapter(chs[+b.dataset.i])));
  document.getElementById("back").onclick = screenHome; document.getElementById("backtop").onclick = screenHome;
}
const screenComps = screenProgress, screenCompsRef = screenProgress; /* anciens noms (pages de test, liens) */
/* 09.12 : forme acceptée par « Me tester » (technique du Jour J : « divbank-* » = toutes les formes qui commencent ainsi) */
const ctxOk = (F, c) => (typeof ctxIn === "function" ? ctxIn(F, c) : F.includes(c));
/* « Me tester » d'une ligne « Je sais… » : 3 questions de la ligne (référentiel : couples notion-niveau et formes ; technique :
   formes de la technique ; savoir-faire : niveaux qui portent le même libellé). */
function jsTestPlan(ps, ct) {
  const order = ps.slice().sort(() => Math.random() - 0.5), pick = [0, 1, 2].map((k) => order[k % order.length]).sort((u, v) => (u[1] || 1) - (v[1] || 1)); /* 15.12 (commentaire de l'auteur) : « Me tester » du plus facile au plus difficile */
  session = { plan: pick.map(([id, d]) => id + "|" + d), i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), prep: true, ctest: ct };
  nextQuestion();
}
function jsTest(r, back) {
  const ct = { label: r.label, cid: r.cid, row: r, before: jsNote(r), etat0: jsEtat(r), back }, R = jsRef(r);
  if (r.pairs) { const ps = R ? Referentiel.plan(state.profile, R).filter(([id]) => r.pairs.some(([i]) => i === id)) : []; return jsTestPlan(ps.length ? ps : r.pairs, { ...ct, code: R ? R.code : null, forms: r.forms || null }); }
  if (r.ctx) return jsTestPlan([[r.id, 1], [r.id, 2], [r.id, 3]], { ...ct, forms: { [r.id]: r.ctx } });
  const lab = (COMPS[r.id] || [])[r.lv - 1], lvls = lab ? COMPS[r.id].map((x, j) => (x === lab ? j + 1 : 0)).filter(Boolean) : [r.lv || 1];
  jsTestPlan(lvls.map((d) => [r.id, d]), ct);
}
/* « Préparer mon évaluation » d'un chapitre : le Jour J de ce chapitre s'il est déjà en cours, sinon « Je prépare une
   évaluation » avec ce chapitre coché (il reste la date). */
function prepChapter(c) {
  const same = Engine.prepActive(state) && c.ids.every((id) => state.prep.ids.includes(id)) && state.prep.ids.every((id) => c.ids.includes(id));
  if (same) { homeTab = "test"; return screenHome(); }
  screenPrep(c.ids);
}

// ---------------- Minéraux (06.12, src/mineraux.js) ----------------
/* Vitrine dans Mon butin : le dessin est dans le paquet « x » (chargé après le premier écran) ; s'il n'est pas encore là,
   une place réservée, remplie à son arrivée. Sans src/mineraux.js (pages de test partielles) : rien. */
function minCard() {
  if (typeof Mineraux === "undefined") return "";
  return typeof MinVue !== "undefined" ? MinVue.section(state) : '<div id="minslot"></div>';
}
function minBind() {
  if (typeof Mineraux === "undefined") return;
  if (typeof MinVue !== "undefined") { const r = document.querySelector(".min-sec"); if (r) MinVue.bind(r); return; }
  if (typeof window.loadPack === "function") window.loadPack("x").then(() => { const sl = document.getElementById("minslot"); if (sl && typeof MinVue !== "undefined") { sl.outerHTML = MinVue.section(state); MinVue.bind(document.querySelector(".min-sec")); } }, () => {});
}
/* Fin de séance : compteur du problème de la semaine, minéraux gagnés, un seul message bref par séance
   (jamais une fenêtre qui bloque). Le message attend le paquet « x » s'il n'est pas encore chargé. */
function minAward() {
  if (typeof Mineraux === "undefined" || !state || !session || session.minDone) return;
  session.minDone = true;
  if (session.weekly) Mineraux.onWeekly(state, weekKey());
  const fresh = Mineraux.check(state); save();
  session.minFresh = fresh.length; /* 12.12 : moment de fierté (bilan : « Envoyer l'app à un copain ») */
  /* 15.12 : facettes gagnées notées en fin de séance (jamais perdues ; silencieuses : visibles dans la vitrine) */
  const fac = () => { try { Badges.check(state); const c = Mineraux.ctx(state); Mineraux.L.forEach((x) => MinVue.facets(state, x, c)); save(); } catch (e) {} };
  if (typeof MinVue !== "undefined") fac(); else if (typeof window.loadPack === "function") window.loadPack("x").then(fac, () => {});
  if (!fresh.length) return;
  const go = () => setTimeout(() => MinVue.toast(fresh), 900);
  if (typeof MinVue !== "undefined") go(); else if (typeof window.loadPack === "function") window.loadPack("x").then(go, () => {});
}

// ---------------- Badges ----------------
/* 15.12 (enseignant : badges fondus dans les minéraux, « cristal qui pousse ») : plus de carte « Nouveau badge » ni de point sur
   Mon butin ; les badges restent calculés (Badges.check, state.badges) : ce sont les premières facettes des minéraux communs
   et les cristaux des géodes (src/mineraux.js, MinVue.facets / geodes). Aucune notification à chaque facette. */
function newBadgesCard() { if ((state.badgesNew || []).length) { state.badgesNew = []; save(); } return ""; }
function newBadgesCardAvant() {
  const ids = (state.badgesNew || []).filter((id, i, a) => a.indexOf(id) === i), L = Badges.list(state);
  if (!ids.length) return "";
  state.badgesNew = []; save();
  const xs = ids.map((id) => L.find((x) => x.id === id)).filter(Boolean);
  return `<div class="card pop stack bdg-new"><div class="eyebrow">${xs.length > 1 ? "Nouveaux badges" : "Nouveau badge"} !</div>
  ${xs.map((x) => `<div class="bdg-row">${Badges.icon(x, true, 64)}<div><b>${x.name}</b><div class="small muted">${x.crit}</div></div></div>`).join("")}</div>`;
}
function badgesSection() {
  const got = state.badges || {}, b = Badges.bc(state), L = Badges.list(state);
  const fmt = (d) => ddmm(d);
  /* 26.11 (revue p5, n° 11 : 19–21 badges, 1,5 écran à 360 px, avant le premier objectif) : badges repliés, après les compétences */
  return `<details class="card flat stack bdg-sec bdg-fold"><summary class="spread"><h3>🏅 Mes badges</h3><b>${Object.keys(got).length} / ${L.length}</b></summary>
  ${Object.entries(BADGE_FAM).map(([f, label]) => `<div class="eyebrow">${label}</div><div class="bdg-grid">${L.filter((x) => x.fam === f).map((x) => {
    const on = !!got[x.id], p = x.prog(state, b);
    const info = on ? "Gagné le " + fmt(got[x.id]) + ". " + x.crit : x.crit + (p[1] > 1 ? ` Où tu en es : ${p[0]} / ${p[1]}.` : "");
    return `<button type="button" class="bdg${on ? "" : " off"}" data-info="${esc(x.name + " · " + info)}">${Badges.icon(x, on, 48)}<span class="bdg-n">${x.name}</span><span class="small muted">${on ? fmt(got[x.id]) : p[1] > 1 ? p[0] + " / " + p[1] : "à gagner"}</span></button>`;
  }).join("")}</div>`).join("")}
  <p class="small muted bdg-info" aria-live="polite">Touche un badge pour savoir comment le gagner.</p></details>`;
}
function bindBadges(root) {
  const info = root.querySelector(".bdg-info");
  root.querySelectorAll(".bdg[data-info]").forEach((x) => (x.onclick = () => { info.textContent = x.dataset.info; root.querySelectorAll(".bdg").forEach((y) => y.setAttribute("aria-pressed", y === x)); }));
}
// Leçon active arrivée après l'affichage (24.11 : 29 leçons de 10e sont dans les paquets 11–12, chargés en arrière-plan) :
// à l'ouverture du rappel, ou quand un paquet arrive pendant qu'il est ouvert, le rappel passe à sa version active.
/* 12.12 (/app, (n)) : le rappel n'a plus de « Manipule » ; une table de visualisations arrivée après l'affichage (paquet de la
   classe) ajoute le bouton 🎬 (le rappel propre à la forme, rappel-ctx, est gardé). */
function upgradeLesson(d) {
  const id = d.dataset.id, box = d.querySelector(":scope > .stack");
  if (!box || box.querySelector(".lc-open") || !lessonPlus(id)) return; /* 15.12 soir : lien vers la leçon complète */
  const ctx = box.querySelector(".rappel-ctx");
  box.innerHTML = (ctx ? ctx.outerHTML : "") + lessonBody(id, true); typeset(box); bindLessonFeedback(box); bindComment(box, "lecon-" + id); bindVisuOpen(box);
}
window.addEventListener("m2m-pack", () => document.querySelectorAll("details.lesson[data-id][open]").forEach(upgradeLesson));
function bindLessonOpen(root) {
  root.querySelectorAll("details.lesson[data-id]").forEach((d) => d.addEventListener("toggle", () => { if (d.open && state) { Badges.onLesson(state, d.dataset.id); Badges.check(state); save(); } if (d.open) upgradeLesson(d); if (d.open) startInlineAct(d); }));
  bindVisuOpen(root);
}
// ---------------- Visualisation en plein écran (12.12, /app « visualisations au centre ») ----------------
/* Comme dans la vidéo de présentation : on ne voit QUE la visualisation (titre, phrase, figure manipulable). Ouverte par la
   séance « 🎬 Visualisation » (page de la séance), par le 🎬 du « Rappel de cours » et par le 🎬 des lignes « Je sais… » de
   « Ma progression » (calque par-dessus l'écran, qui reste intact dessous). Chaque visualisation vue est notée
   (state.visus[nom] = jour) : la séance choisit la moins récemment vue (Engine.visuPick). */
const visuOf = (id) => { try { return typeof VISU !== "undefined" ? VISU.lesson[id] || null : null; } catch (e) { return null; } };
function visuSeen(k) { if (!state || !k) return; const v = (state.visus = state.visus && typeof state.visus === "object" ? state.visus : {}); if (v[k] !== day()) { v[k] = day(); save(); } }
function visuHtml(v, o) {
  const k0 = Array.isArray(v) ? v[0] : v;
  return `${o.page ? brand : ""}<div class="eyebrow">${o.eyebrow || "🎬 Visualisation"}</div><div class="card stack vz-screen lesson-card"><h2 class="vz-titre">${VISU.TITRES[k0] || ""}</h2><div class="act-step vz-step"><div class="stack vz-box"></div></div></div>
  ${o.go ? `<button type="button" class="btn-primary btn-big vz-go">${o.go}</button>` : `<button type="button" class="btn-sec vz-close">Fermer</button>`}`;
}
function visuMount(root, v) {
  const box = root.querySelector(".vz-box"), t = root.querySelector(".vz-titre");
  VISU.mount(box, v); visuSeen(Array.isArray(v) ? v[0] : v);
  /* France : textes localisés comme dans la leçon (CHF → €, milliers, « · » → « × ») ; le calque est hors de #app (observateur propre) */
  if (isFR()) { try { frDom(root); } catch (e) {} if (root !== app && typeof MutationObserver !== "undefined") new MutationObserver((ms) => { for (const m of ms) try { frDom(m.target); } catch (e) {} }).observe(root, { childList: true, subtree: true }); }
  /* plusieurs visualisations (choix en tête, VISU.mount) : le titre suit celle qui est affichée */
  box.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest(".vz-quel button"); if (b && b.dataset.v) { if (t) t.textContent = VISU.TITRES[b.dataset.v] || ""; visuSeen(b.dataset.v); } });
}
/* o.page : écran de la séance (h), o.go = libellé du bouton, o.onGo ; sinon calque (Fermer, Échap, retour au même endroit). */
function visuFull(v, o = {}) {
  if (!v || typeof VISU === "undefined") return;
  if (o.page) { h(visuHtml(v, o)); visuMount(app, v); app.querySelector(".vz-go").onclick = o.onGo; window.scrollTo(0, 0); return; }
  document.querySelectorAll(".vz-full").forEach((x) => x.remove());
  const prev = document.activeElement, bg = document.createElement("div");
  bg.className = "vz-full"; bg.setAttribute("role", "dialog"); bg.setAttribute("aria-modal", "true"); bg.setAttribute("aria-label", "Visualisation");
  bg.innerHTML = `<div class="vz-full-in stack">${visuHtml(v, o)}</div>`;
  document.body.appendChild(bg); document.documentElement.classList.add("vz-on");
  visuMount(bg, v);
  const close = () => { bg.remove(); document.documentElement.classList.remove("vz-on"); document.removeEventListener("keydown", esc_); if (prev && prev.focus) prev.focus(); };
  const esc_ = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", esc_);
  bg.querySelector(".vz-close").onclick = close; bg.querySelector(".vz-close").focus({ preventScroll: true });
}
/* 16.12 (commentaire de l'auteur, Visualisation · Racines : propriétés : « dans le Je sais, renvoyer par défaut la prison plutôt
   que le pommier, sinon ça peut prêter à confusion ») : depuis une ligne « Je sais… » (vz-js), la prison d'abord (le pommier reste
   proposé à côté) ; dans la leçon, l'ordre du 05.12 (pommier puis prison) ne change pas. */
const vzJsFirst = (b, v) => (b.classList.contains("vz-js") && Array.isArray(v) && v.includes("prison") ? ["prison", ...v.filter((x) => x !== "prison")] : v);
function bindVisuOpen(root) { (root || app).querySelectorAll(".vz-open[data-vid]").forEach((b) => { if (!b.dataset.on) { b.dataset.on = 1; b.onclick = () => visuFull(vzJsFirst(b, visuOf(b.dataset.vid)), { eyebrow: "🎬 Visualisation · " + esc(nLabel(b.dataset.vid)) }); } }); }
// ---------------- Leçon complète en calque (15.12 soir) ----------------
/* Décision de l'enseignant du 15.12 (« les blocs Manipule en rappel au milieu d'un exercice : on s'y perd ») : la manipulation
   n'a lieu que dans la leçon ; dans une question, le rappel ne donne que la théorie ; si l'élève bloque (réponse fausse) ou
   veut revoir (À polir), un lien ouvre la leçon complète (défis, visualisation) en calque par-dessus l'écran, qui reste
   intact dessous (réponse tapée, indices) ; « ← Retour à ma question » ferme le calque. */
const lessonPlus = (id) => { try { return !!lessonOf(id) && (activeOf(id) || !!visuOf(id)); } catch (e) { return false; } };
const lcLink = (id, t, cls) => { try { return lessonOf(id) ? `<button type="button" class="${cls || "btn-ghost small"} lc-open" data-lid="${id}">${t || "📖 Revoir la leçon complète"}</button>` : ""; } catch (e) { return ""; } };
function lessonFull(id) {
  const L = lessonOf(id);
  if (!L) return;
  document.querySelectorAll(".vz-full").forEach((x) => x.remove());
  const prev = document.activeElement, bg = document.createElement("div"), v = visuOf(id); /* leçon complète : la visualisation (si elle existe), puis la manipulation, puis le Retiens */
  const back = document.getElementById("check") ? "← Retour à ma question" : "← Retour";
  bg.className = "vz-full lc-full"; bg.setAttribute("role", "dialog"); bg.setAttribute("aria-modal", "true"); bg.setAttribute("aria-label", "Leçon");
  bg.innerHTML = `<div class="vz-full-in stack"><button type="button" class="btn-ghost small lc-close lc-top">${back}</button><div class="eyebrow">📖 Leçon · ${esc(nLabel(id))}</div><div class="card stack lesson-card"><h2>${L.titre || ""}</h2>${v ? lessonBody(id).replace("</p>", '</p><div class="stack vz-box"></div>') : lessonBody(id)}</div><button type="button" class="btn-primary lc-close">${back}</button></div>`;
  document.body.appendChild(bg); document.documentElement.classList.add("vz-on");
  if (v) { try { VISU.mount(bg.querySelector(".vz-box"), v); visuSeen(Array.isArray(v) ? v[0] : v); } catch (e) {} }
  if (isFR()) { try { frDom(bg); } catch (e) {} if (typeof MutationObserver !== "undefined") new MutationObserver((ms) => { for (const m of ms) try { frDom(m.target); } catch (e) {} }).observe(bg, { childList: true, subtree: true }); }
  typeset(bg); startInlineAct(bg); bindLessonFeedback(bg); bindComment(bg, "lecon-" + id);
  if (state) { Badges.onLesson(state, id); save(); }
  const close = () => { bg.remove(); document.documentElement.classList.remove("vz-on"); document.removeEventListener("keydown", esc_); if (prev && prev.focus) prev.focus({ preventScroll: true }); };
  const esc_ = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", esc_);
  bg.querySelectorAll(".lc-close").forEach((x) => (x.onclick = close)); bg.querySelector(".lc-close").focus({ preventScroll: true }); /* retour en haut ET en bas (leçons longues) */
}
document.addEventListener("click", (e) => { const b = e.target && e.target.closest && e.target.closest(".lc-open[data-lid]"); if (b) { e.preventDefault(); e.stopPropagation(); lessonFull(b.dataset.lid); } });

// Manipulation dans le rappel de cours (14.11) : les défis de la leçon active, lancés à l'ouverture.
function startInlineAct(root) {
  root.querySelectorAll(".act-inline[data-act]").forEach((el) => {
    if (el.dataset.on) return;
    const A = actOf(el.dataset.act); if (!A) return;
    el.dataset.on = 1;
    const X = actPrep(A), goal = el.querySelector(".act-goal"), fb = el.querySelector(".act-fb"), h = el.querySelector(".act-h");
    if (h) h.innerHTML = '<span class="act-n">' + (X.mode === "manip" ? "🖐️" : "✍️") + "</span> " + X.titre; /* 15.12 : la main seulement s'il y a un geste */
    const setG = (t) => { if (t.includes("\\(")) { goal.innerHTML = t; typeset(goal); } else goal.textContent = t; };
    setG(X.lab(0) + " · " + X.defis[0]);
    if (fb && goal && goal.previousElementSibling !== fb) goal.before(fb); /* 25.11 soir : retour au-dessus de la consigne, en vue */
    /* 16.12 (enseignant : « une question en écrase une autre, c'est un problème général ») : comme dans la leçon active
       (active.js), jamais de consigne remplacée sur place : message de réussite à la place de la consigne, zone de jeu
       masquée, puis UN bouton « Défi suivant → » qui fait apparaître la consigne suivante. */
    const box = el.querySelector(".act-box");
    X.play(box, (k, msg) => {
      goal.hidden = true;
      const more = k + 1 < X.defis.length;
      fb.innerHTML = `<div class="fb ok">✓ ${msg}</div>${more ? `<button type="button" class="btn-primary act-next">${X.lab(k + 1)} →</button>` : ""}`;
      if (!more) return;
      box.hidden = true;
      fb.querySelector(".act-next").onclick = () => { fb.innerHTML = ""; box.hidden = false; goal.hidden = false; setG(X.lab(k + 1) + " · " + X.defis[k + 1]); goal.classList.remove("act-new"); void goal.offsetWidth; goal.classList.add("act-new"); };
    });
  });
}

// Carte d'accord (24.11) : une seule fois, en tête de l'accueil, tant que l'élève n'a pas répondu.
/* 25.11 soir (revue d'un testeur : l'encart prenait la moitié de l'accueil et repoussait la séance) : une ligne compacte ;
   le détail reste à un toucher (« ? »). */
/* 25.11 (revue : demande affichée dès le tout premier accueil) : seulement après la première séance terminée. */
/* 26.11 (revues de testeurs) : la carte passe sous la séance du jour (accueil) ; « Plus tard » la masque 4 jours ; ignorée
   (ni Oui ni Non) sur 3 jours d'accueil, elle ne revient plus sur l'accueil (le choix reste dans les Réglages). « Non » : définitif. */
const statsCard = () => {
  if (statsAsked() || !(state && (state.firstDone || (state.history || []).length >= 2))) return "";
  const t = day(), seen = UI.statsSeen || [];
  /* 27.11 (revue, n° 6 : carte affichée chaque jour) : 2 jours au plus (3 depuis le 30.11), « Plus tard » = une semaine, « Non » = définitif ;
     ensuite, seulement dans les Réglages. Toujours sous la séance. */
  if (UI.statsLater && addDays(UI.statsLater, 7) > t) return "";
  if (!seen.includes(t)) { if (seen.length >= 2) return ""; UI.statsSeen = [...seen, t]; uiSave(); } /* 01.12 (enseignant, revue D6) : 2 jours au plus (3 le 30.11) */
  return `<div class="card flat stats-line" id="statscard"><span class="small">📊 Envoyer des statistiques <b>anonymes</b> pour améliorer l'app ?</span>
  <span class="row stats-btns"><button class="btn-primary small" id="statsoui">Oui</button><button class="btn-sec small" id="statsnon">Non</button><button class="btn-ghost small" id="statslater">Plus tard</button><button class="btn-ghost small" id="statsplus" aria-label="Le détail de ce qui est envoyé">?</button></span></div>`;
};

// ---------------- Ce que l'app envoie (13.11) ----------------
/* 25.11 soir (séparation France / romand) : exemple de classe dans le système de l'élève. */
const exClasse = () => (state && state.profile && state.profile.system === "FR" ? "4e" : "10e");
function screenPrivacy(back) {
  h(`${brand}<h2>Ce que l'app <span class="mark">envoie</span></h2>
  <p class="muted">Pas de compte, pas de nom, pas d'adresse e-mail. Ta progression reste sur ton appareil.</p>
  <div class="card flat"><b>Ton choix :</b> ${statsAsked() ? (statsOk() ? "tu aides à améliorer l'app (statistiques anonymes envoyées)." : "rien n'est envoyé (sauf les commentaires 💬 que tu écris toi-même).") : "pas encore choisi : rien n'est envoyé tant que tu n'as pas dit oui."} Modifiable dans les Réglages.</div>
  <div class="card flat stack"><b>Ce qui reste sur ton appareil</b>
  <ul class="plain"><li>Ta progression : tes pépites et ton grade, tes « Je sais… » et ${isFR() ? "tes niveaux de maîtrise" : "tes notes"}, tes minéraux, ton Mathélo, l'historique de tes réponses.</li>
  <li>Un journal des 3 dernières erreurs techniques de l'app (message court, endroit dans le code, version, jour ; rien sur toi) : il ne part avec les statistiques que si tu as dit oui.</li>
  <li>Rien de tout cela n'est envoyé (sauf ce qui est décrit ci-dessous, question par question, sans rien qui te désigne). Le code de sauvegarde, lui aussi, n'est envoyé nulle part : c'est toi qui le gardes.</li></ul></div>
  <div class="card flat stack"><b>Ce qui est envoyé, de façon anonyme</b>
  <span class="small muted">Vers un tableau tenu par l'auteur de l'app (Google Sheets), pour l'améliorer pendant la phase de test :</span>
  <ul class="plain"><li><b>Un signal d'ouverture</b> (au plus une fois par jour) et <b>un signal de fin de séance</b>, avec la date et un identifiant tiré au hasard, propre à cet appareil. Il sert seulement à compter combien de personnes testent l'app.</li>
  <li><b>Le début et la fin de chaque séance</b>, avec ta classe et le format ; à la fin, le nombre de questions, le score et la durée en minutes. Ça sert à savoir si les séances sont trop longues ou trop difficiles.</li>
  <li><b>Pour chaque question et chaque rappel de cours</b> : le code de la question, si tu as trouvé (du premier coup ou non), si tu as quitté avant de répondre, le temps passé, l'aide utilisée (pas à pas, correction) et ta première réponse fausse (un nombre ou un calcul ; si tu as écrit des mots, seulement « [texte] »), avec le même identifiant. Ça sert à repérer les questions mal posées, trop dures, ou que l'app corrige mal.</li>
  <li><b>Tes avis</b> 👍 / 👎, « trop facile » et « pas compris », avec le code de la question ou du rappel et le même identifiant.</li>
  <li><b>Tes commentaires</b>, si tu en écris, avec ta classe (par exemple « ${exClasse()} ») et le même identifiant. N'y écris pas ton nom.</li>
  <li><b>Tes grades de l'année</b>, quand tu en atteins un : le nom du grade et le même identifiant, pour te donner ton numéro de « collector ».</li>
  <li><b>Ton chapitre du moment</b>, si tu en choisis un : les notions, ta classe et le mois, sans identifiant. Ça sert à proposer les notions dans l'ordre où elles se font vraiment en classe.</li>
  <li><b>Les erreurs techniques</b> de l'app, si elle plante : le message d'erreur, l'endroit dans le code, la version de l'app, l'écran ou le code de la question, ta classe et le même identifiant (au plus 5 par jour). Ça sert à réparer les bugs qu'on ne voit pas.</li></ul></div>
  <p class="small muted">Identifiant tiré au hasard pour cet appareil : <code>${esc(deviceId() || "—")}</code></p>${isAuthor() ? '<p class="small"><b>Appareil de l\'auteur</b> : rien n\'est envoyé depuis cet appareil, sauf les commentaires 💬 (marqués « auteur »).</p>' : ""}
  <div class="card flat stack"><b>À savoir</b>
  <ul class="plain"><li>L'identifiant ne permet pas de savoir qui tu es : il n'est lié à aucun nom ni compte.</li>
  <li>Comme pour tout site, GitHub, qui héberge l'app, voit passer la connexion (adresse IP, type de navigateur) ; Google aussi, à chaque envoi vers le tableau. L'auteur de l'app n'a pas accès à ces adresses, et elles ne sont pas inscrites dans le tableau.</li>
  <li>Les polices et les formules mathématiques sont fournies par le site de l'app lui-même : aucun autre service n'est contacté.</li>
  <li>« Tout effacer » (dans les Réglages) supprime ta progression et l'identifiant de cet appareil. Ce qui a déjà été envoyé reste dans le tableau : pour le faire effacer, note d'abord ton identifiant (voir les mentions légales).</li></ul></div>
  <button class="btn-ghost small" id="legal">Mentions légales et confidentialité</button>
  <button class="btn-primary btn-big" id="back">Retour</button>`);
  document.getElementById("back").onclick = back;
  document.getElementById("legal").onclick = () => screenLegal(() => screenPrivacy(back));
}

/* ---------------- Mentions légales et confidentialité (24.11, projet à faire valider) ----------------
   Les champs [À COMPLÉTER] sont à remplir par l'enseignant (responsable, base légale, durée) : aucune donnée personnelle
   ici. Accès : Réglages, écran d'entrée (lien discret), « Ce que l'app envoie », lien direct …/#confidentialite. */
const AC = (t) => `<mark>[À COMPLÉTER par l'enseignant : ${t}]</mark>`;
function screenLegal(back) {
  let id = "";
  try { id = localStorage.getItem("m2m-device") || ""; } catch (e) {}
  const sec = (titre, corps) => `<div class="card flat stack"><h3>${titre}</h3>${corps}</div>`;
  h(`${brand}<h2>Mentions légales <span class="mark">et confidentialité</span></h2>
  <div class="card flat stack"><b>Projet — à faire valider</b><span class="small muted">Ce texte est une première version. Les parties marquées « À COMPLÉTER » doivent encore être remplies et le tout vérifié avant une diffusion large.</span></div>
  <p class="muted">« ${APP_NAME} » (« ${APP_TAGLINE} ») est une application d'exercices de mathématiques, gratuite, sans compte et sans publicité. Cette page explique, pour les élèves et leurs parents, quelles données elle utilise, pourquoi, et comment exercer vos droits.</p>
  ${sec("1. Qui est responsable ?", `<ul class="plain"><li>Éditeur de l'app et responsable du traitement des données : ${AC("nom")}.</li>
  <li>Adresse : ${AC("adresse postale")}.</li>
  <li>Contact pour toute question ou demande sur les données : ${AC("adresse e-mail de contact")}.</li>
  <li>Cadre : ${AC("projet personnel ou projet lié à un établissement scolaire")}.</li></ul>`)}
  ${sec("2. À quoi servent les données ?", `<p>Uniquement à améliorer l'app pendant sa phase de test : compter combien de personnes l'utilisent, repérer les questions mal posées, trop difficiles ou mal corrigées, ajuster la durée des séances, réparer les erreurs techniques, proposer les notions dans l'ordre où elles se font en classe.</p>
  <p class="small muted">Pas de publicité, pas de revente, pas d'évaluation des élèves : les données ne servent pas à noter ni à juger qui que ce soit.</p>`)}
  ${sec("3. Quelles données ?", `<p><b>Jamais demandé :</b> nom, prénom, adresse e-mail, numéro de téléphone, école, compte. Il n'y a pas d'inscription.</p>
  <p><b>Gardé seulement sur l'appareil</b> (stockage local du navigateur) : la progression (pépites et grades, « Je sais… » et notes, minéraux, Mathélo, historique des réponses), les réglages d'affichage, et un identifiant tiré au hasard, propre à l'appareil.</p>
  <p><b>Envoyé vers un tableau tenu par l'éditeur</b> (Google Sheets), avec cet identifiant :</p>
  <ul class="plain"><li>l'ouverture de l'app (au plus une fois par jour), le début et la fin de chaque séance, avec la date, la classe (par exemple « ${exClasse()} »), le format, le nombre de questions, le score et la durée ;</li>
  <li>pour chaque question ou rappel de cours : son code, le résultat (trouvé ou non, du premier coup ou non, quitté), le temps passé, l'aide utilisée et la première réponse fausse (un nombre ou un calcul ; des mots sont remplacés par « [texte] ») ;</li>
  <li>les avis (👍 / 👎, « trop facile », « pas compris ») et les commentaires écrits librement (500 caractères au plus ; il est demandé de ne pas y écrire de nom) ;</li>
  <li>les grades de l'année atteints ;</li>
  <li>les erreurs techniques de l'app (message, endroit dans le code, version, écran), 5 par jour au plus.</li></ul>
  <p>Envoyé <b>sans identifiant</b> : le chapitre du moment choisi par l'élève (notions, classe, mois).</p>
  <p class="small muted">Le détail, écran par écran, est dans « Ce que l'app envoie ». Ces données ne permettent pas, à elles seules, de savoir qui est l'élève. Elles concernent toutefois un appareil précis : elles sont donc traitées comme des données personnelles.</p>`)}
  ${sec("4. Sur quelle base ?", `<p>Base légale du traitement : ${AC("par exemple intérêt légitime à améliorer un outil pédagogique, consentement, ou mission d'intérêt public si l'app est utilisée dans le cadre de l'école ; à déterminer avec l'établissement")}.</p>
  <p class="small muted">Lois applicables : loi fédérale suisse sur la protection des données (LPD) ; règlement européen (RGPD) pour les utilisateurs de l'Union européenne ; ${AC("loi cantonale, si l'app est utilisée par une école publique")}.</p>`)}
  ${sec("5. Combien de temps ?", `<ul class="plain"><li>Données envoyées : conservées ${AC("durée, par exemple jusqu'à la fin de la phase de test et au plus 12 mois")}, puis effacées ou rendues entièrement anonymes (totaux sans identifiant).</li>
  <li>Données sur l'appareil : jusqu'à ce que l'élève les efface (Réglages → « Tout effacer ») ou vide les données du site dans son navigateur.</li></ul>`)}
  ${sec("6. Qui reçoit les données ?", `<ul class="plain"><li>L'éditeur de l'app, seul à avoir accès au tableau.</li>
  <li><b>Google LLC</b> (États-Unis), qui fournit le tableau (Google Sheets) et le petit programme qui reçoit les envois (Google Apps Script) : il agit comme sous-traitant. Les données sont donc stockées <b>hors de Suisse et de l'Union européenne</b>. Garanties pour ce transfert : ${AC("par exemple certification Data Privacy Framework de Google, clauses contractuelles types")}.</li>
  <li><b>GitHub</b> (GitHub Inc., filiale de Microsoft, États-Unis) héberge l'app (GitHub Pages) : comme tout hébergeur, il reçoit l'adresse IP et le type de navigateur des visiteurs pour leur servir les pages, et peut les garder dans ses journaux techniques.</li>
  <li>Les polices de caractères et l'outil d'affichage des formules (MathJax) sont fournis par le site de l'app lui-même : aucun autre service n'est contacté.</li>
  <li>Aucune donnée n'est vendue ni transmise à des fins publicitaires.</li></ul>`)}
  ${sec("7. Vos droits", `<p>Vous pouvez demander à consulter les données envoyées depuis un appareil, à les faire corriger ou effacer, ou vous opposer à leur envoi.</p>
  <p><b>Comment :</b> écrire à ${AC("adresse e-mail de contact")} en indiquant l'identifiant de l'appareil. C'est le seul moyen de retrouver ses données, puisqu'elles ne sont liées à aucun nom. Les données envoyées sans identifiant (chapitre du moment) ne peuvent pas être retrouvées.</p>
  <p>Identifiant de cet appareil : ${id ? `<code>${esc(id)}</code>` : "aucun pour l'instant (rien n'a encore été envoyé depuis cet appareil)"}</p>
  <p class="small muted">Notez cet identifiant <b>avant</b> d'utiliser « Tout effacer » : l'effacement supprime la progression et l'identifiant sur l'appareil, mais pas ce qui a déjà été envoyé. En cas de désaccord, vous pouvez vous adresser à ${AC("autorité de protection des données compétente, par exemple le Préposé fédéral à la protection des données et à la transparence (PFPDT)")}.</p>`)}
  ${sec("8. Élèves mineurs", `<p>L'app s'adresse à des élèves, en général mineurs. C'est pourquoi elle ne demande aucune donnée qui permette de les identifier, ne montre pas de publicité et ne contient pas de messagerie. Les parents peuvent exercer les droits décrits ci-dessus pour leur enfant.</p>
  <p class="small muted">${AC("préciser si un accord des parents ou de l'établissement est demandé avant l'utilisation en classe")}</p>`)}
  ${sec("9. Cookies et stockage local", `<p>L'app n'utilise <b>aucun cookie</b> ni traceur publicitaire. Elle utilise le stockage local du navigateur pour garder la progression, les réglages et l'identifiant de l'appareil, ainsi qu'un cache hors ligne (pour fonctionner sans connexion). Ces informations restent sur l'appareil, sauf les envois décrits au point 3.</p>`)}
  ${sec("10. Hébergement et licences", `<ul class="plain"><li>Hébergement : GitHub Pages, GitHub Inc., San Francisco, États-Unis.</li>
  <li>Composants libres inclus : MathJax (licence Apache 2.0) ; polices Atkinson Hyperlegible, Bricolage Grotesque et JetBrains Mono (licence SIL Open Font License 1.1). <a href="vendor/LICENCES.txt" target="_blank" rel="noopener">Textes des licences</a>.</li></ul>`)}
  <p class="small muted">Version du ${AC("date de validation")}.</p>
  <button class="btn-primary btn-big" id="back">Retour</button>`);
  document.getElementById("back").onclick = back;
  try { window.scrollTo(0, 0); } catch (e) {}
}

// ---------------- Sauvegarde ----------------
async function screenBackup() {
  h(`${brand}<h2>Sauvegarder <span class="mark">ma progression</span></h2><p class="muted">Préparation du code…</p>`);
  let code;
  try { code = await Backup.encode(state); } catch (e) { code = null; }
  if (!code) { h(`${brand}<div class="card flat"><p>Impossible de créer le code sur ce navigateur.</p></div><button class="btn-primary btn-big" id="back">Retour</button>`); document.getElementById("back").onclick = screenHome; return; }
  const url = Backup.url(code), qr = url.length <= 2000 ? QR.svg(url) : "";
  h(`${brand}<h2>Sauvegarder <span class="mark">ma progression</span></h2>
  <p class="muted">Ce code contient toute ta progression : pépites et grade, « Je sais… » et notes, minéraux, Mathélo. Rien n'est envoyé sur Internet. Garde-le pour changer de téléphone ou continuer sur un ordinateur.</p>
  ${qr ? `<div class="card flat stack center"><b>Sur un autre appareil</b><span class="small muted">Scanne ce QR code avec l'appareil photo : l'app s'ouvre et propose de reprendre ta progression.</span><div class="qrwrap">${qr}</div></div>` : ""}
  <div class="card flat stack"><b>Ou garde le code</b><span class="small muted">Envoie-le-toi (message, mail) ou colle-le dans tes notes. Le code d'aujourd'hui remplace les anciens.</span>
  <textarea class="code-box" readonly rows="4">${code}</textarea>
  <div class="row"><button class="btn-primary" id="copy">Copier le code</button>${navigator.share ? '<button class="btn-sec" id="share">Envoyer…</button>' : ""}</div><span class="small muted" id="msg"></span></div>
  <div class="card flat stack"><b>Reprendre une progression</b><span class="small muted">Tu as un code d'un autre appareil ?</span><button class="btn-primary" id="restore">J'ai un code de sauvegarde</button></div>
  <button class="btn-primary btn-big" id="back">Retour</button>`);
  const msg = document.getElementById("msg"), ta = app.querySelector(".code-box");
  // Code affiché, copié ou envoyé : sauvegarde faite (rappel de sauvegarde remis à zéro).
  const marked = () => { UI.lastBackup = day(); uiSave(); };
  app.querySelector(".code-box").addEventListener("copy", marked);
  document.getElementById("copy").onclick = async () => { marked();
    try { await navigator.clipboard.writeText(code); msg.textContent = "Code copié."; } catch (e) { ta.select(); msg.textContent = "Sélectionne le code et copie-le."; }
  };
  if (document.getElementById("share")) document.getElementById("share").onclick = () => marked() || navigator.share({ title: "Ma progression " + APP_NAME, text: "Mon code de sauvegarde " + APP_NAME + " (ouvre ce lien sur l'autre appareil) :", url }).catch(() => {});
  document.getElementById("restore").onclick = () => screenRestore();
  document.getElementById("back").onclick = screenHome;
}
function screenRestore(code) {
  h(`${brand}<h2>Reprendre <span class="mark">ma progression</span></h2>
  <p class="muted">Colle ici ton code de sauvegarde (ou le lien qui le contient).</p>
  <textarea class="code-box" id="code" rows="4" placeholder="1x…">${code ? esc(code) : ""}</textarea>
  <div id="prev" class="stack"></div>
  <button class="btn-primary btn-big" id="check">Vérifier le code</button>
  <button class="btn-ghost" id="back">Annuler</button>`);
  const back = () => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); };
  document.getElementById("back").onclick = back;
  const check = async () => {
    const box = document.getElementById("prev");
    let s;
    try { s = await Backup.decode(document.getElementById("code").value); } catch (e) { box.innerHTML = '<div class="card flat"><b>Code illisible.</b><p class="small muted">Vérifie qu\'il est complet (copie-le en entier).</p></div>'; return; }
    const nb = Object.keys((s.mineraux && s.mineraux.got) || {}).length, days /* 15.12 : minéraux (les badges sont des facettes) */ = s.bc ? s.bc.days : s.history.length;
    box.innerHTML = `<div class="card flat stack"><b>Progression trouvée</b><span>${SYSTEMS[s.profile.system].label} · ${gradeName(s.profile)} ${s.yp && s.yp.pts ? ` · ${NUG_IC} ${nbFmt(s.yp.pts)} pépite${s.yp.pts > 1 ? "s" : ""}` : ""} · Mathélo ${s.elo.r} · ${days} jour${days > 1 ? "s" : ""} d'entraînement · ${nb} minéra${nb > 1 ? "ux" : "l"}</span>
    ${state && state.placed ? '<span class="small">Elle remplacera la progression de cet appareil.</span>' : ""}<button class="btn-primary" id="ok">Reprendre cette progression</button></div>`;
    document.getElementById("check").style.display = "none";
    document.getElementById("ok").onclick = () => { if (!s.a11y && state && state.a11y) s.a11y = state.a11y; state = s; save(); uiApply(); history.replaceState(null, "", location.pathname); toast("Progression reprise."); screenHome(); };
  };
  document.getElementById("check").onclick = check;
  if (code) check();
}
function restoreFromHash() {
  // 22.11 : …/#auteur-cle=CLÉ enregistre la clé de lecture des statistiques sur l'appareil de l'auteur (jamais dans le dépôt),
  // et le marque comme appareil de l'auteur. Ouvre ensuite l'écran des statistiques.
  const ck = /^#auteur-cle=([A-Za-z0-9_-]{6,80})$/.exec(location.hash);
  if (ck) {
    try { localStorage.setItem("m2m-auteur", "1"); localStorage.setItem("m2m-cle", ck[1]); } catch (e) {}
    history.replaceState(null, "", location.pathname);
    screenStats(() => (state && state.placed ? screenHome() : screenWelcome()));
    return true;
  }
  const au = /^#auteur(-off)?$/.exec(location.hash);
  if (au) {
    try { if (au[1]) localStorage.removeItem("m2m-auteur"); else localStorage.setItem("m2m-auteur", "1"); } catch (e) {}
    history.replaceState(null, "", location.pathname);
    h(`${brand}<div class="card stack"><div class="eyebrow">${au[1] ? "Appareil ordinaire" : "Appareil de l'auteur"}</div>
      <h2>${au[1] ? "Cet appareil compte de nouveau dans les statistiques" : "Cet appareil n'est plus compté dans les statistiques"}</h2>
      <p class="muted">${au[1] ? "Visites, séances, signaux et votes sont de nouveau envoyés, comme pour un élève." : "Plus de visites, séances, signaux muets ni votes envoyés depuis cet appareil. Tes commentaires 💬 arrivent toujours, marqués « auteur ». Pour annuler : …/#auteur-off."}</p>
      <button class="btn-primary btn-big" id="aok">Continuer</button></div>`);
    document.getElementById("aok").onclick = () => (state && state.placed ? screenHome() : screenWelcome());
    return true;
  }
  const m = /^#r=(.+)$/.exec(location.hash);
  if (!m) return false;
  screenRestore(m[1]);
  return true;
}

// ---------------- Statistiques d'usage, appareil de l'auteur (22.11) ----------------
// Mêmes sources que le point du jour (Apps Script) : testeurs (public) et activité (clé de lecture,
// gardée seulement sur l'appareil de l'auteur). Les appareils de l'auteur n'envoient rien : ils ne sont pas comptés.
function appareilStock() {
  const p = UI.persisted, txt = p === 1 ? "accordé" : p === 0 ? "refusé" : p === "na" ? "sans objet (navigateur)" : "pas encore demandé";
  return `<h3>Cet appareil</h3><p class="small">Stockage durable : <b id="st-pers">${txt}</b>${UI.persistAsked ? ` (demandé le ${ddmm(UI.persistAsked)}${UI.persistInst ? `, redemandé à l'installation le ${ddmm(UI.persistInst)}` : ""})` : ""}</p>
    <p class="small">Réponse actuelle du navigateur : <b id="st-pnow">…</b></p><p class="small">App installée : <b>${isStandalone() ? "oui" : UI.installed ? "oui (ouverte ici dans le navigateur)" : "non"}</b>${isIOS() ? " ; iPhone / iPad" : ""}</p>`;
}
function screenStats(back) {
  const cle = (() => { try { return localStorage.getItem("m2m-cle") || ""; } catch (e) { return ""; } })();
  const get = (q) => fetch(VOTE_ENDPOINT + "?" + q).then((r) => r.json());
  const tile = (n, l) => `<div class="st-tile"><b>${n}</b><span class="small muted">${l}</span></div>`;
  const fr = (d) => ddmm(d);
  h(`${brand}<div class="eyebrow">Appareil de l'auteur</div><h2>Statistiques d'usage</h2>
  <div class="card flat stack" id="st0">${appareilStock()}</div>
  <div class="card stack" id="st1"><p class="small muted">Chargement…</p></div>
  <div class="card stack" id="st2" ${cle ? "" : 'style="display:none"'}></div><div class="card stack" id="st4" ${cle ? "" : 'style="display:none"'}></div>
  ${cle ? "" : '<div class="card flat"><p class="small">Pour voir l\'activité par jour, ouvre une fois le lien <code>…/#auteur-cle=CLÉ</code> sur cet appareil (clé de lecture de l\'Apps Script).</p></div>'}
  <button class="btn-sec" id="streload">Actualiser</button><button class="btn-primary btn-big" id="stback">Retour</button>`);
  const $ = (x) => document.getElementById(x);
  $("stback").onclick = back; $("streload").onclick = () => screenStats(back);
  { const S = navigator.storage, put = (t) => { if ($("st-pnow")) $("st-pnow").textContent = t; };
    if (S && typeof S.persisted === "function") S.persisted().then((v) => put(v ? "persistant" : "au mieux (peut être vidé)"), () => put("inconnue")); else put("fonction absente"); }
  if (!VOTE_ENDPOINT) { $("st1").innerHTML = "<p>Pas de point de collecte configuré.</p>"; return; }
  get("testeurs=1").then((t) => {
    $("st1").innerHTML = `<h3>Testeurs</h3><div class="st-tiles">${tile(t.testeurs_total, "appareils en tout")}${tile(t.actifs_7_jours, "actifs sur 7 jours")}${tile(t.actifs_aujourdhui, "aujourd'hui")}${tile(t.seances_terminees, "séances terminées")}</div>`;
  }).catch(() => { $("st1").innerHTML = '<p class="small">Statistiques indisponibles (réseau ?).</p>'; });
  if (!cle) return;
  get("activite=" + encodeURIComponent(cle)).then((a) => {
    if (a.erreur) { $("st2").innerHTML = `<p class="small">Clé refusée : ${esc(a.erreur)}</p>`; return; }
    const J = (a.jours || []).slice(-14).reverse(), cl = {};
    (a.jours || []).slice(-7).forEach((j) => Object.entries(j.classes || {}).forEach(([k, n]) => (cl[k] = (cl[k] || 0) + n)));
    const pct = (x) => (x == null ? "–" : Math.round(x * 100) + " %"), mn = (x) => (x == null ? "–" : String(Math.round(x * 10) / 10).replace(".", ",") + " min");
    $("st2").innerHTML = `<h3>Activité (14 derniers jours)</h3>
      <div class="st-tiles">${tile(a.retention ? a.retention["2_jours_ou_plus"] : "–", "revenus 2 jours ou plus")}${tile(a.retention ? a.retention["5_jours_ou_plus"] : "–", "revenus 5 jours ou plus")}${tile(a.trop_facile ?? "–", "« trop facile »")}</div>
      <table class="st-table"><thead><tr><th>Jour</th><th>Appareils</th><th>Séances</th><th>Réussite</th><th>Durée</th></tr></thead><tbody>
      ${J.map((j) => `<tr><td>${fr(j.jour)}</td><td>${j.appareils}</td><td>${j.seances_terminees}/${j.seances_commencees}</td><td>${pct(j.reussite_moy)}</td><td>${mn(j.minutes_moy)}</td></tr>`).join("")}</tbody></table>
      <p class="small muted">Séances : terminées / commencées. Classes sur 7 jours : ${Object.entries(cl).sort((x, y) => y[1] - x[1]).map(([k, n]) => esc(k) + " " + n).join(", ") || "aucune"}.</p>`;
  }).catch(() => { $("st2").innerHTML = '<p class="small">Activité indisponible.</p>'; });
  // 22.11 : grades atteints sur tous les appareils (Apps Script, …?gradescomptes=CLÉ ; feuille « grades » des numéros collector).
  get("gradescomptes=" + encodeURIComponent(cle)).then((g) => {
    if (!g || !Array.isArray(g.grades)) { $("st4").innerHTML = `<h3>Grades atteints</h3><p class="small">Indisponible${g && g.erreur ? " : " + esc(g.erreur) : " : redéploie l'Apps Script (tools/votes.gs)"}.</p>`; return; }
    const L = g.grades.filter(([, n]) => n > 0), max = Math.max(1, ...L.map(([, n]) => n)), ic = Object.fromEntries(GRADES.map(([, i, name]) => [name, i]));
    $("st4").innerHTML = `<h3>Grades atteints (appareils)</h3>${L.length ? `<table class="st-table"><tbody>${L.map(([name, n]) => `<tr><td>${ic[name] || ""} ${esc(name)}</td><td><span class="st-bar" style="width:${Math.round((n / max) * 100)}%"></span></td><td>${n}</td></tr>`).join("")}</tbody></table>` : '<p class="small muted">Aucun grade enregistré pour l\'instant.</p>'}
      <p class="small muted">Depuis le 25.11, grades de l'année (pépites, remises à zéro à la rentrée), et non plus le Mathélo. Comptés depuis la mise en place des numéros collector : un grade atteint avant est enregistré quand l'élève ouvre « Mes grades » ou passe un nouveau grade. Tes appareils ne sont pas comptés.</p>`;
  }).catch(() => { $("st4").innerHTML = '<h3>Grades atteints</h3><p class="small">Indisponible (réseau ?).</p>'; });
  // 22.11 : les commentaires ne s'affichent plus ici (demande de l'auteur) : onglet Commentaires du tableau de suivi (tools/suivi.py).
}

// ---------------- En ce moment en classe (13.11) ----------------
const nLabel = (id) => nLabelP(typeof state !== "undefined" && state && state.profile, id); /* 15.12 : règle unique (nLabelP, src/engine.js) : libellé propre à la classe (TXT_CO, 12.12), labelG / labelFR (France, 26.11 et 04.12), sinon le libellé général */
function nowCard() {
  if (!Engine.nowActive(state)) return `<div class="stack now-in"><div class="eyebrow">📚 En ce moment en classe</div>
    <p class="small">Dis-moi ce que tu étudies en classe en ce moment : tes séances s'y concentreront.</p><button class="btn-primary btn-big" id="nowpick">Choisir mon chapitre</button></div>`;
  const labels = nowLabel();
  if (Engine.nowStale(state)) return `<div class="stack now-in"><div class="eyebrow">📚 En ce moment en classe</div>
    <h3>Toujours sur ce chapitre ?</h3><p class="small muted">${labels}</p>
    <div class="row"><button class="btn-primary" id="nowyes">Oui, toujours</button><button class="btn-sec" id="nowpick">On est passés à autre chose</button></div></div>`;
  return `<div class="stack now-in"><div class="spread"><div class="eyebrow">📚 En ce moment en classe</div><button class="btn-ghost small" id="nowpick">Changer</button></div>
    <h3>${labels}</h3><p class="small muted">Environ 2 questions sur 3 de tes séances portent dessus.</p></div>`;
}
function bindNowCard() {
  const b = document.getElementById("nowpick"), y = document.getElementById("nowyes");
  if (b) b.onclick = screenNow;
  if (y) y.onclick = () => { state.now.since = day(); save(); screenHome(); };
}
// 25.11 (doute de l'enseignant : « l'élève est-il capable de dire ce qu'il travaille en classe ? cocher des notions n'est
// pas accessible à tous ») : l'élève reconnaît son chapitre à un exercice typique plutôt qu'à un nom. Pas de devinette
// d'après la date (25.11, l'enseignant : « les plans de cheminement peuvent différer »). Notion par notion en « avancé ».
/* 09.12 (Ma progression : une seule structure) : ce qui est « en ce moment en classe », dit par son CHAPITRE (libellé de
   nowChapters, sans numéro), au lieu de la liste des notions ; affinage (une partie du chapitre) : « (en partie) ». */
function nowLabel() {
  const ids = Engine.nowActive(state) ? state.now.ids : [], C = nowChapters().filter((c) => ids.some((id) => c.ids.includes(id)));
  if (!C.length) return ids.map(nLabel).join(" · ");
  return C.map((c) => c.label.replace(/^\d+\.\s*/, "") + (c.ids.filter((id) => ids.includes(id)).length < nowPickIds(c).length ? " (en partie)" : "")).join(" · "); /* sans jsRows : accueil léger, aucun chapitre à charger */
}
function nowChapters() {
  const p = state.profile, cur = Engine.catalog(p).filter((c) => c.current && state.notions[c.id]);
  return Engine.themeOrder(cur, p).map((th) => ({ th, label: Engine.themeLabel(th, p), ids: cur.filter((c) => c.theme === th).sort((a, b) => Engine.rank(p, a.id) - Engine.rank(p, b.id)).map((c) => c.id) })).filter((c) => c.ids.length);
}
/* Exercice typique d'un chapitre : une notion du milieu du chapitre, niveau 2, graine fixe (même aperçu d'une fois à l'autre). */
function nowSample(ch) {
  const own = ch.ids.filter(nowOwn), L = own.length ? own : ch.ids, id = L[Math.floor((L.length - 1) / 2)]; /* 26.11 (revue p4, n° 1) : exemple pris dans les notions de la classe */
  let q = null; try { q = Engine.make(state, id, 2, 7); } catch (e) {}
  if (!q || !q.q) return "";
  return `<div class="now-sample"><div class="qtext">${q.q}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}</div>`;
}
/* 26.11 (revue des élèves joués p4, n° 1, grave : chapitres français = thèmes de cycle, 16 notions de la 6e à la 3e ; les 5
   premières ouvertes étaient les plus anciennes, un élève de 3e recevait prop, pct, statfreq…) : notions de la classe de
   l'élève d'abord (placeOf), celles des années précédentes seulement s'il en manque. Même règle au Collège et en MP. */
const nowOwn = (id) => { const n = NOTIONS.find((x) => x.id === id), pl = n && placeOf(n, state.profile); return !!(pl && pl[0] === state.profile.grade) || !!(n && state.profile.system === "CH" && (n.ownCH || []).includes(state.profile.grade)); }; /* 16.12 : ownCH = reprise qui apporte du nouveau dans cette classe (distrib en 11e) */
/* 08.12 (décision de l'enseignant, 2e série n° 4) : notion du programme de la classe (nowOwn) dont le chapitre vient APRÈS le
   chapitre en classe (state.now) : « pas encore vu en classe » dans la séance. Ce n'est pas une notion hors programme. Catalogue
   et registres du socle seulement : aucun chapitre à charger (chapitres à la demande), aucune attente. */
/* 10.12 (commentaires de l'enseignant sur pow9 en 2nde et structexpr en Tle : « difficulté 3 ?? » ; décision du soir) : les
   gemmes disent le niveau DANS la notion ; pour une notion d'une année précédente (hors notion reprise au programme de
   l'année), elles trompaient (3 gemmes sur un calcul de 5e servi en 2nde) → « Rappel de 5e » à la place. */
const rappelDe = (n) => { const pf = state && state.profile, pl = n && pf && placeOf(n, pf); /* sans profil (lien #q-…, test) : gemmes */ if (!pl || pl[0] >= pf.grade || Engine.reprise(pf, n)) return "";
  const g = gradeName({ system: pf.system, grade: pl[0] }).replace(/ \(.*\)$/, ""); return `<span class="rappelde" title="notion d'une année précédente">Rappel${g ? " de " + g : ""}</span>`; };
const pasVu = (id) => { if (!Engine.nowActive(state) || !nowOwn(id)) return false; const c = nowChapters(), k = (x) => c.findIndex((h) => h.ids.includes(x)), i = k(id); return i >= 0 && i > Math.max(...state.now.ids.map(k)); };
function nowPickIds(ch) {
  const open = ch.ids.filter((id) => !Engine.mastered(state.notions[id])); /* 29.11 : même règle de maîtrise partout */
  const L = open.length ? open : ch.ids, pick = new Set([...L.filter(nowOwn), ...L.filter((id) => !nowOwn(id))].slice(0, 5));
  return ch.ids.filter((id) => pick.has(id));
}
/* 06.12 (enseignant : « on choisit un chapitre, est-ce qu'on pourrait quand même faire affiner à l'élève son choix avec des
   sous-thèmes toujours présentés sous forme d'exercices types ? ») : après le chapitre, un écran facultatif — « Tout le
   chapitre » en un geste (comme avant), ou les exercices types des notions du chapitre à toucher (5 au plus). Remplace la
   liste de cases « notion par notion » (des noms de notions, peu accessibles : doute du 25.11). Pas pour le Jour J
   (tout le plan d'études, décision du 28.11). */
function nowSampleId(id) {
  let q = null; try { q = Engine.make(state, id, 2, 7); } catch (e) {}
  if (!q || !q.q) try { q = Engine.make(state, id, 1, 7); } catch (e) {}
  return q && q.q ? `<div class="now-sample"><div class="qtext">${q.q}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}</div>` : "";
}
function screenNowRefine(ch, fromList) {
  if (!Chap.ok(null)) return Chap.need(null, () => screenNowRefine(ch, fromList)); /* 08.12 : exemples de chaque chapitre */
  const own = ch.ids.filter(nowOwn), older = ch.ids.filter((id) => !nowOwn(id));
  const act = Engine.nowActive(state) ? state.now.ids.filter((id) => ch.ids.includes(id)) : [];
  const sel = new Set(act.length && act.length < ch.ids.length ? act : []);
  /* 09.12 (Ma progression) : chaque carte porte son « Je sais… » (la 1re ligne de Ma progression qui travaille la notion), puis un exemple */
  const JS = jsRows(ch.ids), jsOf = (id) => { const r = JS.find((x) => jsIds(x).includes(id)); return r ? r.label : nLabel(id); };
  const card = (id) => { const smp = nowSampleId(id); return smp ? `<button type="button" class="card now-card-pick now-sub${sel.has(id) ? " on" : ""}" data-id="${id}" aria-pressed="${sel.has(id)}" aria-label="Je sais… ${esc(jsOf(id))}"><span class="small muted js-head">Je sais…</span><b class="now-js">${jsOf(id)}</b>${smp}</button>` : ""; };
  /* tout le chapitre visible (notions de la classe d'abord) : en 11e, « Nombres et opérations » reprend surtout des notions
     placées en 9e–10e, les replier n'en laissait voir qu'une (capture du 06.12) */
  const A = [...older, ...own].map(card).join(""), B = ""; /* 16.12 (commentaire page-et-en-ce-moment-plutot-quoi) : compétences antérieures en tête, puis celles de la classe */
  h(`${brand}<h2>Et en ce moment, <span class="mark">plutôt quoi</span>&nbsp;?</h2>
  <p class="muted">${esc(ch.label.replace(/^\d+\.\s*/, ""))}</p>
  <button class="btn-primary btn-big" id="nowall">Tout le chapitre</button>
  <p class="small muted">Ou touche les « Je sais… » que tu travailles en classe (5 au plus) : chaque carte montre un exemple d'exercice.</p>
  ${A}${B ? `<details class="now-older"${older.some((id) => sel.has(id)) ? " open" : ""}><summary class="btn-ghost small">Années précédentes (${older.length})</summary>${B}</details>` : ""}
  <p class="small muted" id="nerr"></p>
  <button class="btn-sec btn-big save-sticky" id="nowsave"${sel.size ? "" : " disabled"}>C'est ça${sel.size ? " (" + sel.size + ")" : ""}</button>
  <div class="row"><button class="btn-ghost" id="back">${fromList ? "Annuler" : "Retour aux chapitres"}</button></div>`);
  const save_ = document.getElementById("nowsave"), err = document.getElementById("nerr");
  const upd = () => { save_.disabled = !sel.size; save_.textContent = "C'est ça" + (sel.size ? " (" + sel.size + ")" : ""); save_.className = (sel.size ? "btn-primary" : "btn-sec") + " btn-big save-sticky"; };
  app.querySelectorAll(".now-sub").forEach((b) => (b.onclick = () => {
    const id = b.dataset.id;
    if (sel.has(id)) sel.delete(id); else if (sel.size >= 5) { err.textContent = "5 au plus : retire d'abord une carte."; return; } else sel.add(id);
    err.textContent = ""; b.classList.toggle("on", sel.has(id)); b.setAttribute("aria-pressed", sel.has(id)); upd();
  }));
  document.getElementById("nowall").onclick = () => nowChoose(ch);
  save_.onclick = () => {
    const ids = ch.ids.filter((id) => sel.has(id)); if (!ids.length) return;
    Engine.setNow(state, ids); save(); sendNow(ids); toast("Noté : tes séances se concentrent sur ces « Je sais… »."); screenHome();
  };
  document.getElementById("back").onclick = fromList ? screenHome : screenNow;
}
function nowChoose(ch) { const ids = nowPickIds(ch); Engine.setNow(state, ids); save(); sendNow(ids); toast("Noté : tes séances se concentrent sur « " + ch.label.replace(/^\d+\.\s*/, "") + " »."); screenHome(); }
function screenNow() {
  if (!Chap.ok(null)) return Chap.need(null, screenNow);
  const chs = nowChapters();
  if (chs.length < 2) return chs.length ? screenNowRefine(chs[0], true) : screenNowList();
  const act = Engine.nowActive(state) ? new Set(state.now.ids) : null;
  const isCur = (c) => act && c.ids.some((id) => act.has(id));
  h(`${brand}<h2>Ça ressemble à <span class="mark">quoi</span> en classe ?</h2>
  <p class="muted">${chThemes(chs.filter((c) => !chOlder(c))) ? "Ouvre le grand thème, puis touche ton chapitre en classe" : "Touche ton chapitre en classe"} : chaque carte montre un exemple d'exercice. Ce sont les mêmes chapitres que dans « Ma progression ».</p>
  <p class="small muted">Pas sûr ? Regarde ton cahier ou ta dernière fiche d'exercices.</p>
  ${((card) => { /* 26.11 soir (revue des élèves joués, n° 14 : 11e, 15 chapitres dont 3 de 10e, ≈ 50 s de défilement) : chapitres
     d'une autre année repliés (ouverts si le chapitre actuel en fait partie) */
    const older = chOlder, L = chs.map((c, i) => [c, i]), A = L.filter(([c]) => !older(c)), B = L.filter(([c]) => older(c));
    /* 15.12 (commentaire de l'auteur) : chapitres de l'année rangés par grands thèmes, comme « Ma progression » (chThemes) ;
       thèmes repliés, sauf celui du chapitre actuel */
    const TH = chThemes(A.map(([c]) => c)), AA = !TH ? A.map(card).join("") : TH.map((T) => { const cur = T.chs.some(isCur), LL = A.filter(([c]) => T.chs.includes(c));
      return `<details class="card flat pg-th now-th"${cur ? " open" : ""}><summary><span class="pg-h"><b>${esc(T.name)}</b>${cur ? '<span class="small pg-now">ton chapitre actuel</span>' : ""}</span>${LL.length > 1 || chNu(LL[0][0].label) !== T.name ? `<span class="small muted">${LL.map(([c]) => esc(chNu(c.label))).join(" · ")}</span>` : ""}</summary><div class="pg-thin">${LL.map(card).join("")}</div></details>`; }).join("");
    if (!A.length || !B.length) return AA + B.map(card).join("");
    return AA + `<details class="now-older"${B.some(([c]) => isCur(c)) ? " open" : ""}><summary class="btn-ghost small">Chapitres des années précédentes (${B.length})</summary>${B.map(card).join("")}</details>`;
  })(([c, i]) => `<button type="button" class="card now-card-pick${isCur(c) ? " now-was" : ""}" data-i="${i}"><b>${esc(chNu(c.label))}</b>${isCur(c) ? '<span class="small muted">Ton chapitre actuel</span>' : ""}${nowSample(c)}</button>`)}
  <div class="row"><button class="btn-ghost" id="back">Annuler</button>${act ? '<button class="btn-ghost" id="none">Rien de particulier en ce moment</button>' : ""}</div>`);
  app.querySelectorAll(".now-card-pick").forEach((b) => (b.onclick = () => { const ch = chs[+b.dataset.i]; return ch.ids.length > 1 ? screenNowRefine(ch) : nowChoose(ch); }));
  document.getElementById("back").onclick = screenHome;
  const none = document.getElementById("none");
  if (none) none.onclick = () => { Engine.setNow(state, []); save(); screenHome(); };
}
function screenNowList() {
  if (!Chap.ok(null)) return Chap.need(null, screenNowList);
  const p = state.profile, cur = Engine.catalog(p).filter((c) => c.current && state.notions[c.id]);
  const chosen = new Set(Engine.nowActive(state) ? state.now.ids : []);
  const box = (c) => `<label class="check"><input type="checkbox" value="${c.id}" ${chosen.has(c.id) ? "checked" : ""}> <span>${chNu(c.label)}</span></label>`;
  const groups = Engine.themeOrder(cur, state.profile).map((th) => [th, cur.filter((c) => c.theme === th).sort((a, b) => Engine.rank(p, a.id) - Engine.rank(p, b.id))]).filter(([, l]) => l.length);
  h(`${brand}<h2>En ce moment <span class="mark">en classe</span></h2>
  <p class="muted">Choisis 1 à 5 parties de chapitre que tu travailles en classe en ce moment. Tes séances s'y concentreront, avec le rappel de cours la première fois.</p>
  ${groups.map(([th, l]) => `<div class="card flat"><h3>${chNu(Engine.themeLabel(th, state.profile))}</h3><div class="checks">${l.map(box).join("")}</div></div>`).join("")}
  <p class="small muted" id="nerr"></p>
  <button class="btn-primary btn-big save-sticky" id="save">C'est ça</button>
  <div class="row"><button class="btn-ghost" id="back">Annuler</button>${chosen.size ? '<button class="btn-ghost" id="none">Rien de particulier en ce moment</button>' : ""}</div>`);
  const inputs = [...app.querySelectorAll(".check input")];
  inputs.forEach((i) => (i.onchange = () => {
    // Une même notion peut apparaître une seule fois ; au plus 5 cochées.
    // 20.11 : une notion suggérée figure aussi dans son chapitre (deux cases) : on les garde synchronisées.
    inputs.filter((x) => x !== i && x.value === i.value).forEach((x) => (x.checked = i.checked));
    const on = [...new Set(inputs.filter((x) => x.checked).map((x) => x.value))];
    // 5 notions au plus (20.11, demande de l'auteur ; avant : 3).
    if (on.length > 5) { inputs.filter((x) => x.value === i.value).forEach((x) => (x.checked = false)); document.getElementById("nerr").textContent = "5 au plus : décoche-en une d'abord."; } else document.getElementById("nerr").textContent = "";
  }));
  document.getElementById("save").onclick = () => {
    const ids = [...new Set(inputs.filter((x) => x.checked).map((x) => x.value))];
    if (!ids.length) { document.getElementById("nerr").textContent = "Coche au moins une case."; return; }
    Engine.setNow(state, ids); save(); sendNow(ids); toast("Noté : tes séances se concentrent sur ce chapitre."); screenHome();
  };
  document.getElementById("back").onclick = screenHome;
  const none = document.getElementById("none");
  if (none) none.onclick = () => { Engine.setNow(state, []); save(); screenHome(); };
}
// Chapitre du moment, anonyme (sans identifiant d'appareil) : notions, classe, mois. Sert à recaler l'ordre des notions.
function sendNow(ids) {
  try {
    if (!canSend()) return;
    const p = state.profile, niveau = statNiveau(p);
    collect({ ev: "now", ids: ids.join(","), niveau, mois: day().slice(0, 7) });
  } catch (e) {}
}

// ---------------- Je prépare mon test ----------------
function screenPrep(pre) {
  if (!Chap.ok(null)) return Chap.need(null, () => screenPrep(pre));
  pre = Array.isArray(pre) ? pre : null; /* 09.12 : « Préparer mon évaluation » d'un chapitre (Ma progression) : ce chapitre coché */ /* 08.12 : préparation d'évaluation, Jour J (plusieurs chapitres) */
  const cat = Engine.catalog(state.profile).filter((c) => state.notions[c.id]);
  const chosen = new Set(pre || (state.prep && Engine.prepActive(state) ? state.prep.ids : []));
  // On ne demande que les notions de l'année : celles des années précédentes sont vues, sans poser la question.
  const groups = {};
  /* 26.11 (revue p4, n° 1) : dans chaque chapitre, les notions de la classe de l'élève d'abord (le sujet de préparation suit cet ordre) */
  /* 15.12 (commentaire de l'auteur : « un chapitre de 10e ne peut pas être en soi le champ d'une évaluation de 11e ») : seuls les chapitres de
     l'année de l'élève sont proposés ; les notions des années précédentes reviennent en rappel dans la préparation, si besoin. */
  Engine.themeOrder(cat.filter((c) => c.current), state.profile).filter((th) => !chOlder({ label: Engine.themeLabel(th, state.profile) })).forEach((th) => { const l = cat.filter((c) => c.current && c.theme === th); if (l.length) groups[th] = [...l.filter((c) => nowOwn(c.id)), ...l.filter((c) => !nowOwn(c.id))]; });
  const date = state.prep && Engine.prepActive(state) ? state.prep.date : addDays(day(), 7);
  /* 26.11 (revue élèves : 50 à 80 notions à parcourir pour en cocher trois) : par défaut, le chapitre travaillé en classe
     et les chapitres récents (notion en cours, déjà travaillée ou cochée) ; les autres chapitres de l'année sont repliés. */
  const nowIds = Engine.nowActive(state) ? state.now.ids : [];
  /* 26.11 soir (revue des élèves testeurs, n° 8 : 9 chapitres dépliés en 1re du Collège après le positionnement) : déplié =
     le chapitre en classe, ceux où une notion est cochée, et le dernier chapitre travaillé (date de la dernière réponse,
     state.comps ; à égalité, le plus avancé dans l'année) ; sans rien de cela, le premier chapitre en cours. Le reste est replié. */
  const lastOf = (id) => Object.entries(state.comps || {}).reduce((a, [k, r]) => k.split(":")[0] === id && r.last > a ? r.last : a, "");
  const G0 = Object.entries(groups), lastD = (l) => l.reduce((a, c) => (state.notions[c.id].seen > 0 && lastOf(c.id) > a ? lastOf(c.id) : a), "");
  const pinned = new Set(G0.filter(([, l]) => l.some((c) => nowIds.includes(c.id) || chosen.has(c.id))).map(([th]) => th));
  { let best = null; G0.forEach(([th, l]) => { const d = lastD(l); if (d && (!best || d >= best[1])) best = [th, d]; });
    if (best) pinned.add(best[0]); else if (!pinned.size) { const e = G0.find(([, l]) => l.some((c) => state.notions[c.id].status === "encours")); if (e) pinned.add(e[0]); } }
  const recentG = (l) => G0.some(([th, l2]) => l2 === l && pinned.has(th));
  /* 27.11 (revue, n° 3 : MP 2e « Fonctions affines ⏎ Fonctions affines ⏎ Zéro et signe… ») : une notion qui porte le nom de son
     chapitre est présentée par son contenu (« Les bases : f(x) = ax + b »). */
  /* 28.11 (commentaires de l'auteur, Thalès et trigonométrie) : la formule est composée par \( … \), elle s'affichait en TeX brut. */
  const prepLab = (c, thL) => { const bare = (s) => String(s).replace(/^.*·\s*/, "").replace(/^\d+\.\s*/, "").trim().toLowerCase(); return bare(c.label) === bare(thL) ? "Les bases" + (c.ex ? " : \\(" + esc(c.ex) + "\\)" : " du chapitre") : c.label; };
  /* 29.11 (mission Jour J, décision de l'enseignant) : un chapitre qui se teste en plusieurs fois (JJ_SUB, défini dans le
     paquet de la classe : « Calcul littéral 1 » et « 2 » en 11e) est présenté en sous-groupes, chacun avec « Tout cocher »,
     dans l'ordre du cours ; les autres notions du chapitre (années précédentes) suivent. */
  const subs = (th) => null; /* 15.12 (commentaire de l'auteur : « ne pas distinguer calcul littéral 1 et 2 ») : plus de sous-groupes JJ_SUB ici */
  const chk = (c, thL) => `<label class="check"><input type="checkbox" value="${c.id}" ${chosen.has(c.id) ? "checked" : ""}> <span>${prepLab(c, thL)}</span></label>`;
  const grp = ([th, list]) => { const thL = Engine.themeLabel(th, state.profile), S = subs(th);
    if (S) { const inS = new Set(S.flatMap((s) => s.ids)), rest = list.filter((c) => !inS.has(c.id));
      return `<div class="card flat"><div class="spread"><h3>${chNu(thL)}</h3><button type="button" class="btn-ghost small all-ch">Tout le chapitre</button></div>${S.map((s) => { const L = s.ids.map((id) => list.find((c) => c.id === id)).filter(Boolean); return L.length ? `<div class="prep-sub"><div class="spread"><span><b>${esc(s.label)}</b>${s.sub ? ` <span class="small muted">${esc(s.sub)}</span>` : ""}</span><button type="button" class="btn-ghost small all-sub">${L.every((c) => chosen.has(c.id)) ? "Tout décocher" : "Tout cocher"}</button></div><div class="checks">${L.map((c) => chk(c, thL)).join("")}</div></div>` : ""; }).join("")}${rest.length ? `<div class="checks">${rest.map((c) => chk(c, thL)).join("")}</div>` : ""}</div>`; }
    return `<div class="card flat"><div class="spread"><h3>${chNu(thL)}</h3>${list.length > 1 ? '<button type="button" class="btn-ghost small all-ch">Tout le chapitre</button>' : ""}</div><div class="checks">${list.map((c) => chk(c, thL)).join("")}</div></div>`; };
  h(`${brand}<h2>Je prépare <span class="mark">une évaluation</span></h2>
  <p class="muted">Choisis le chapitre de ton évaluation (ou les parties qu'elle couvre) et sa date. Jusqu'à ce jour-là, tes séances porteront surtout dessus ; la grille du Jour J reprend les « Je sais… » du chapitre.</p>
  <div class="card flat stack"><label for="pdate"><h3>Date de l'évaluation</h3></label><input type="date" id="pdate" value="${date}" min="${day()}" class="datein"></div>
  ${Object.keys(groups).length ? "" : '<div class="card flat"><p class="muted">Rien à cocher : tout ce qui te concerne vient des années précédentes.</p></div>'}
  ${((G) => G.filter(([, l]) => recentG(l)).map(grp).join("") + (G.some(([, l]) => !recentG(l)) ? `<details class="card flat prep-more"${G.some(([, l]) => recentG(l)) ? "" : " open"}><summary>Autres chapitres de l'année (${G.filter(([, l]) => !recentG(l)).length})</summary>${G.filter(([, l]) => !recentG(l)).map(grp).join("")}</details>` : ""))(Object.entries(groups))}
  <p class="small muted" id="perr"></p>
  <button class="btn-primary btn-big save-sticky" id="save">Enregistrer mon évaluation</button>
  <div class="row"><button class="btn-ghost" id="back">Annuler</button>${chosen.size ? '<button class="btn-ghost" id="del">Supprimer cette évaluation</button>' : ""}</div>`);
  /* 28.11 (commentaire de l'auteur : « le choix se fait par liste à cocher ? ») : un geste pour tout un chapitre
     (une évaluation porte souvent sur un chapitre entier) ; second appui = tout décocher. */
  for (const bt of app.querySelectorAll(".all-ch")) bt.onclick = () => { const bx = [...bt.closest(".card").querySelectorAll(".check input")], on = !bx.every((x) => x.checked); bx.forEach((x) => (x.checked = on)); bt.textContent = on ? "Tout décocher" : "Tout le chapitre"; };
  for (const bt of app.querySelectorAll(".all-sub")) bt.onclick = () => { const bx = [...bt.closest(".prep-sub").querySelectorAll(".check input")], on = !bx.every((x) => x.checked); bx.forEach((x) => (x.checked = on)); bt.textContent = on ? "Tout décocher" : "Tout cocher"; };
  document.getElementById("save").onclick = () => {
    /* 09.12 : textes alignés sur Ma progression (chapitre, « Je sais… »). Notions rangées dans l'ordre des chapitres (Ma progression) : la grille du Jour J suit le même ordre */
    const pos = new Map(nowChapters().flatMap((c) => c.ids).map((id, i) => [id, i])), at = (id) => (pos.has(id) ? pos.get(id) : 1e9);
    const ids = [...new Set([...app.querySelectorAll(".check input:checked")].map((i) => i.value))].sort((a, b) => at(a) - at(b)), dt = document.getElementById("pdate").value;
    if (!ids.length) { document.getElementById("perr").textContent = "Coche au moins une case."; return; }
    if (!dt || dt < day()) { document.getElementById("perr").textContent = "Choisis une date à partir d'aujourd'hui."; return; }
    state.prep = { ids, date: dt, start: state.prep && state.prep.date === dt && state.prep.start ? state.prep.start : day() };
    for (const id of ids) { const n = state.notions[id]; if (n.status !== "vu" && n.status !== "encours") Object.assign(n, { status: "encours", m: Math.max(0.4, n.m), due: day() }); }
    save(); screenHome();
  };
  document.getElementById("back").onclick = screenHome;
  const del = document.getElementById("del");
  if (del) del.onclick = () => { state.prep = null; save(); screenHome(); };
}

// ---------------- Mini-leçons ----------------
// Découpe un texte en phrases (hors des formules \( … \)) : une phrase par ligne, plus lisible.
function sentences(t) {
  const out = []; let cur = "", math = 0;
  for (let i = 0; i < t.length; i++) {
    if (t.startsWith("\\(", i)) math++;
    if (t.startsWith("\\)", i)) math = Math.max(0, math - 1);
    cur += t[i];
    // fin de phrase hors formule : « . » suivi d'une majuscule, d'un chiffre ou d'une formule ; « ; » suivi d'une majuscule
    const next = t.slice(i + 1, i + 4);
    const endDot = t[i] === "." && /^ (?:[A-ZÀÂÉÈÊÎÔÛÇ0-9«]|\\\()/.test(next);
    const endSemi = t[i] === ";" && /^ [A-ZÀÂÉÈÊÎÔÛÇ]/.test(next);
    const listOfFormulas = t[i] === "," && cur.endsWith("\\),") && next.startsWith(" \\("); // « \(a\), \(b\) » : une formule par ligne
    if (!math && (endDot || endSemi || listOfFormulas)) { out.push(cur.trim().replace(/,$/, "")); cur = ""; }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
/* 26.11 (revue élèves : leçon « Étendue et quartiles » en 4e France ; programme du collège : médiane et étendue) :
   leçon du collège français pour une notion dont le libellé change avant la 2nde (labelFR, src/fr_couv.js). */
const LESSON_FR_COL = { quartiles: L_("Étendue et médiane", "Deux nombres pour résumer une série.", "Trie d'abord la série. Étendue : la plus grande valeur moins la plus petite. Médiane : la valeur du milieu ; avec un effectif pair, la moyenne des deux valeurs centrales.",
  ["2, 3, 5, 8, 9 : étendue \\(9 - 2 = 7\\), médiane \\(5\\)", "4, 6, 9, 13 : médiane \\(\\frac{6 + 9}{2} = 7{,}5\\)"], "Chercher la médiane sans avoir trié la série.") };
/* 04.12 après-midi (/contenu, restes du collège français) : leçons écrites pour une classe du collège français, quand la leçon
   commune est écrite à la suisse ou hors programme de la classe (angles inscrits en 5e ; f(x), « zéros », variations en 4e ;
   « pente » en 3e ; racine simplifiée 2√5 en 4e–3e). LESSON_FR_G[id] = [{ g: classes FR, L: leçon, act: garder la leçon
   active (Manipule), écrite sans ces mots }]. Sans l'entrée act, ni leçon active ni figure de la leçon commune. Suisse et
   autres classes françaises inchangées. */
const frG = (id) => { const E = typeof LESSON_FR_G !== "undefined" && LESSON_FR_G[id], p = state && state.profile; return (E && p && p.system === "FR" && E.find((e) => e.g.includes(p.grade))) || null; };
const frCol = (id) => { const n = LESSON_FR_COL[id] && state && state.profile && state.profile.system === "FR" && NOTIONS.find((x) => x.id === id); return !!(n && n.labelFR && state.profile.grade < n.labelFR[0]); };
const lessonOf = (id) => (frCol(id) ? LESSON_FR_COL[id] : frG(id) ? frG(id).L : LESSONS[id]);
const frNoAct = (id) => frCol(id) || !!(frG(id) && !frG(id).act);
const activeOf = (id) => typeof ACTIVE !== "undefined" && !!ACTIVE[id] && !frNoAct(id);
/* 07.12 (/contenu, secteur de disque hors programme avant la 3e française) : LESSON_FR_G[id].act = { defis: [indices] } garde
   seulement ces défis de la leçon active (figure, coup de pouce et réponses réindexés). France seulement : en Suisse, frG est nul. */
const actOf = (id) => { const A = typeof ACTIVE !== "undefined" && ACTIVE[id], g = A && frG(id), k = g && g.act && Array.isArray(g.act.defis) ? g.act.defis : null;
  if (!k) return A; const P = A.play, o = P && P.o;
  if (!o || !P.mk) return Object.assign({}, A, { defis: k.map((i) => A.defis[i]) });
  const o2 = Object.assign({}, o, { wins: k.map((i) => o.wins[i]), show: (x, s) => o.show(x, k[s]), blank: o.blank ? (s) => o.blank(k[s]) : undefined });
  if (typeof o.label === "function") o2.label = (s) => o.label(k[s]);
  return Object.assign({}, A, { defis: k.map((i) => A.defis[i]), play: Object.assign(P.mk(o2), { o: o2, mk: P.mk }) }); };
/* 15.12 soir : le bouton 🎬 du rappel est remplacé par « 📖 Voir la leçon complète » (lessonFull). */
/* 12.12 (/app, décision de l'enseignant (n)) : rappel = true (« 📖 Rappel de cours » d'une question) : Retiens + bouton 🎬 vers la
   visualisation en plein écran (visuFull), sans le défi « Manipule » de la leçon active (qui reste dans la leçon). */
function lessonBody(id, rappel) {
  const L = lessonOf(id);
  if (!L) return "";
  const fig = typeof LESSON_FIGS !== "undefined" && LESSON_FIGS[id] && !frNoAct(id) ? `<div class="figwrap">${LESSON_FIGS[id]()}</div>` : "";
  const act = !rappel && activeOf(id) ? `<div class="act-inline stack" data-act="${id}"><div class="act-h"><span class="act-n">✍️</span> À toi</div><p class="act-goal"></p><div class="act-box stack"></div><div class="act-fb"></div></div>` : "";
  /* 15.12 soir (décision de l'enseignant) : dans le rappel d'une question, plus de 🎬 (une autre activité au milieu de la question) ;
     un lien vers la leçon complète, en calque, si elle a plus que le rappel (défis ou visualisation). */
  const vz = rappel && lessonPlus(id) ? lcLink(id, "📖 Voir la leçon complète", "btn-sec") : "";
  return `<p>${L.intro}</p>${act || fig}${vz}${retiensHtml(L)}
  <div class="lfb" data-id="${id}"><span class="small muted">Ce rappel est…</span><button class="small" data-v="up">👍 clair</button><button class="small" data-v="down">🤔 pas compris</button><span class="small muted lfb-msg"></span></div>
  ${commentBox("💬 Un commentaire sur ce rappel ?", "Ce qui n'est pas clair, un exemple qui manque… (n'écris pas ton nom)", "lecon-" + id)}`;
}
/* 26.11 (chantier « ergonomie de la question », revue d'un testeur) : carte « Retiens » (leçons actives et rappels) :
   la règle seule d'abord ; les exemples et le piège se déplient à la demande (contenu inchangé). */
/* 08.12 (commentaire valnum-3-19f, 2nde FR : « dans Voir des exemples, revenir à la ligne après : ») : dans un exemple, retour à
   la ligne après le premier deux-points hors formule (« Pour x = −2 :<br>3x² − 6x = 24 »). */
function exBr(e) {
  const t = String(e || ""); let depth = 0;
  for (let i = 0; i < t.length - 2; i++) {
    if (t.startsWith("\\(", i)) depth++; else if (t.startsWith("\\)", i)) depth = Math.max(0, depth - 1);
    else if (!depth && t.startsWith(" : ", i) && !/<br>\s*$/.test(t.slice(0, i)) && t.slice(i + 3).trim()) return t.slice(0, i) + "&nbsp;:<br>" + t.slice(i + 3);
  }
  return t;
}
function retiensHtml(L) {
  const ss = sentences(L.regle || ""), rule = ss.length > 1 ? "<ul>" + ss.map((x) => "<li>" + x + "</li>").join("") + "</ul>" : " · " + (L.regle || "");
  const ex = L.exemple || [];
  return `<div class="rule"><b>À retenir</b>${rule}</div>${ex.length ? `<details class="lx lx-ex"><summary>${ex.length > 1 ? "Voir des exemples" : "Voir un exemple"}</summary><div class="ex-list">${ex.map((e) => `<div>${exBr(e)}</div>`).join("")}</div></details>` : ""}${L.piege ? `<details class="lx lx-trap"><summary>Le piège</summary><div class="trap"><b>Piège</b> · ${L.piege}</div></details>` : ""}`;
}
/* 06.12 (commentaires de l'auteur, racprop-1-zni et lecon-racprop : « Rappel pas adapté : ici on doit ENCADRER une racine, pas
   travailler avec les propriétés » ; « il faut donner une méthode pour encadrer ») : rappel PROPRE À LA FORME, en tête du rappel de
   cours de la notion, choisi par le ctx de la question (1re expression régulière qui convient). Méthode + exemple, jamais la réponse. */
const RAPPEL_CTX = {
  racprop: [[/^encadrer-cubique/, "<b>Pour cette question : encadrer une racine cubique.</b><ol class=\"small\"><li>Repère les cubes : 1 ; 8 ; 27 ; 64 ; 125 ; 216 ; 343 ; 512 ; 729 ; 1'000 ; et \\(10^3 = 1\\text{'}000\\), \\(20^3 = 8\\text{'}000\\), \\(30^3 = 27\\text{'}000\\).</li><li>Cherche les deux cubes d'entiers <b>consécutifs</b> qui entourent le nombre : \\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(4 < \\sqrt[3]{100} < 5\\).</li><li>Nombre négatif : encadre d'abord son opposé, puis remets le signe <b>et inverse l'ordre</b> : \\(-5 < \\sqrt[3]{-100} < -4\\).</li></ol>"]],
};
/* 06.12 soir (/contenu) : + rappels de technique écrits côté contenu (globalThis.RAPPEL_X, src/lessons2.js) ; 3e élément = système (CH / FR), séparation France / Suisse */
const rappelCtx = (id, q) => { const sys = state && state.profile ? state.profile.system || "CH" : "CH", T = (RAPPEL_CTX[id] || []).concat((globalThis.RAPPEL_X && globalThis.RAPPEL_X[id]) || []);
  const L = q && q.ctx && T.find(([r, , s]) => r.test(q.ctx) && (!s || s === sys)); return L ? `<div class="card flat rappel-ctx">${frLocalSafe(L[1])}</div>` : ""; };
const frLocalSafe = (t) => (typeof frLocal === "function" && state && state.profile && state.profile.system === "FR" ? frLocal(t) : t); /* milliers : \\text{'} en Suisse, espace fine en France */
const lessonDetails = (id, q) => (LESSONS[id] ? `<details class="lesson" data-id="${id}"><summary>📖 Rappel de cours</summary><div class="stack">${rappelCtx(id, q)}${lessonBody(id, true)}</div></details>` : "");
// review : leçon rouverte depuis « Mes compétences » (pas une nouvelle notion), retour à cet écran.
// track = false : consultation par lien (#l-…, contrôle de l'auteur), rien n'est envoyé.
// opts (25.11, séance de 5 minutes) : { short: défis facultatifs (Devine puis Retiens), eyebrow: étape de la séance }.
function screenLesson(id, cont0, review, track = true, opts = {}) {
  if (!Chap.ok([id])) return Chap.need([id], () => screenLesson(id, cont0, review, track, opts)); /* 08.12 : chapitre de la leçon */
  const L = lessonOf(id);
  if (state) { Badges.onLesson(state, id); save(); }
  let S = null;
  const cont = () => { if (S) { S.issue = "lue"; S.sec = sigSec(S); } cont0(); };
  const open = () => { pageQ = "lecon-" + id; if (track) S = sigOpen({ ev: "lecon", code: "lecon-" + id, fmt: review ? "revue" : "nouvelle", kind: typeof ACTIVE !== "undefined" && ACTIVE[id] ? "active" : "rappel" }); };
  if (activeOf(id)) { const r = activeLesson(id, L, cont, review, opts); open(); return r; }
  const inSess = !review && track && session && session.plan && session.i < session.plan.length; /* 29.11 : leçon au milieu d'une séance : même sortie */
  h(`${brand}${inSess ? sessStopHtml("lstop") : ""}<div class="eyebrow">${review ? "Leçon" : opts.eyebrow || "Nouvelle notion · 30 secondes de cours"}</div>
  <div class="card pop lesson-card"><h2>${L.titre}</h2>${lessonBody(id)}</div>
  <button class="btn-primary btn-big" id="go">${review ? "Retour" : "J'ai compris, à moi !"}</button>`);
  open();
  document.getElementById("go").onclick = cont;
  if (inSess) document.getElementById("lstop").onclick = sessStop;
}

// ---------------- Séance ----------------
let session = null;
// Mode « progression libre » (18.11) : deux portes égales sur l'accueil ; l'élève choisit le périmètre.
const FREE_THEMES = { no: "Nombres et opérations", fa: "Fonctions et algèbre", gm: "Grandeurs et mesures", es: "Espace" }; /* domaines du PER (MSN 31–34), CO seulement */
// ---------------- Carnet d'erreurs (20.11, idée retenue par l'auteur) ----------------
// Chaque question ratée en séance entre dans le carnet (une entrée par notion et niveau). « Effacer mes erreurs » la
// repose avec d'autres nombres ; elle sort après deux réussites de suite du premier coup, un échec remet le compteur à 0.
const CARNET_MAX = 40, CARNET_OK = 2;
/* 27.11 (décision de l'enseignant, n° 28 ; tools/archive/eleves_faibles_26-11.md, proposition 2 : à 30 % de réussite, deux
   réussites de suite = 9 % de chances par essai, un carnet qui ne fait que grossir) : carnet à la portée de l'élève en
   grande difficulté (Engine.struggling) : une réussite du premier coup efface l'erreur, et une réussite du premier coup
   sur la même notion (même niveau ou au-dessus) dans une séance ordinaire compte aussi. Autres élèves : règle inchangée. */
const carnetNeed = () => (state && Engine.struggling(state) ? 1 : CARNET_OK);
const carnetRule = () => (carnetNeed() === 1 ? "une réussite du premier coup, ici ou dans tes séances" : "2 réussites de suite, du premier coup");
// Erreurs effacées ces 7 derniers jours (state.carnetOut : une date par erreur effacée).
const carnetWeekN = () => (Array.isArray(state && state.carnetOut) ? state.carnetOut : []).filter((d) => d >= addDays(day(), -6)).length;
const carnetWeekTxt = () => { const n = carnetWeekN(); return n ? `✨ ${n} polie${n > 1 ? "s" : ""} cette semaine` : ""; };
// 22.11 : m = erreur reconnue (diagnostic), a = réponse donnée : affichées dans « Ma fiche ».
/* 27.11 (coordination avec les automatismes de fin de primaire, src/primaire.js) : une erreur sur une notion de primaire
   n'entre pas au carnet (elle resterait visible une fois l'élève revenu au niveau de sa classe, où ces notions ne sont plus
   servies) ; la notion revient d'elle-même tant que l'élève en a besoin (PRIM.inject). */
const isPrimId = (id) => typeof PRIM !== "undefined" && PRIM.isPrim(id);
function carnetAdd(id, d, code, m, a, ck) {
  if (!state || !id || !d || d > 3 || isPrimId(id)) return false;
  const c = (state.carnet = state.carnet || []), e = c.find((x) => x.id === id && x.d === d);
  if (e) { e.ok = 0; e.code = code; e.date = day(); } else c.push({ id, d, code, date: day(), ok: 0 });
  { const x = c.find((y) => y.id === id && y.d === d); if (m) { x.m = String(m).slice(0, 300); x.a = a ? String(a).slice(0, 60) : undefined; } else { delete x.m; delete x.a; } if (x.ck !== ck) { delete x.cq; if (ck) x.ck = ck; else delete x.ck; } } // 22.11 ; 16.12 : ck, cause (pilote 3)
  state.carnet = c.slice(-CARNET_MAX);
  return true;
}
function carnetResult(id, d, firstTry) {
  const c = state.carnet || [], e = c.find((x) => x.id === id && x.d === d);
  if (!e) return null;
  e.ok = firstTry ? e.ok + 1 : 0;
  if (e.ok >= carnetNeed()) {
    state.carnet = c.filter((x) => x !== e);
    // 24.11 : dates des erreurs effacées (carte « Ma semaine »), 7 derniers jours seulement.
    state.carnetOut = [...(Array.isArray(state.carnetOut) ? state.carnetOut : []).filter((d) => d >= addDays(day(), -6)), day()];
    return "efface";
  }
  return firstTry ? "encore" : "rate";
}
/* 27.11 (n° 28) : élève en grande difficulté : une réussite du premier coup en séance ordinaire efface les erreurs de la
   même notion rangées au même niveau ou en dessous. Renvoie le nombre d'erreurs effacées. */
function carnetSessionOk(id, d) {
  if (!state || carnetNeed() !== 1) return 0;
  let k = 0;
  for (const e of (state.carnet || []).filter((x) => x.id === id && x.d <= d)) if (carnetResult(e.id, e.d, true) === "efface") k++;
  return k;
}
/* 29.11 (revue des élèves Claude, n° 3 : Léa passée en « grande difficulté » au jour 2 : règle affichée « une réussite du
   premier coup … » mais toujours « 1 à polir, presque polie (encore 1 réussite) » pour une erreur déjà réussie du premier
   coup la veille) : quand la règle passe à une réussite (carnetNeed() = 1), les erreurs qui en ont déjà une sont polies.
   Appelé à l'accueil, au départ d'une séance À polir et au bilan. Renvoie le nombre d'erreurs polies. */
function carnetSweep() {
  if (!state || !Array.isArray(state.carnet) || carnetNeed() !== 1) return 0;
  const k = state.carnet.filter((x) => x.ok >= 1).length;
  if (!k) return 0;
  state.carnet = state.carnet.filter((x) => !(x.ok >= 1));
  state.carnetOut = [...(Array.isArray(state.carnetOut) ? state.carnetOut : []).filter((d) => d >= addDays(day(), -6)), ...Array(k).fill(day())];
  save();
  return k;
}
// Plan d'une séance « carnet » : d'abord celles à moitié effacées, puis les plus anciennes ; filtre optionnel de notions.
function carnetPlan(n = 5, only) {
  const c = (state.carnet || []).filter((x) => !only || only.includes(x.id));
  /* 30.11 : 4e champ = code de la question ratée (carnetJumelle : même forme, autres nombres) */
  return c.map((x, i) => [x, i]).sort((a, b) => b[0].ok - a[0].ok || a[1] - b[1]).slice(0, n).map(([x]) => x.id + "|" + x.d + "|carnet" + (x.code ? "|" + x.code : ""));
}
/* 30.11 (commentaire de l'auteur sur fracops-3-u3h, « À polir : les valeurs restent identiques ? il suffit de faire faux puis de
   refaire avec les valeurs précédentes ? j'ai vraiment eu le cas ») : la question à polir reprend la MÊME FORME (ctx) et le
   même niveau que l'erreur, avec des nombres OBLIGATOIREMENT différents (énoncé et réponse comparés à ceux de l'erreur ;
   avant : n'importe quelle question de la notion, et l'anti-répétition d'Engine.make ne voyait pas les questions rejouées). */
function carnetJumelle(code, id, d, fallback) {
  let e = null; try { e = Engine.fromCode(code, state && state.profile); } catch (err) { e = null; }
  if (!e || e.id !== id) return fallback;
  const sig = (x) => String(x.q).replace(/\s+/g, " ") + "#" + JSON.stringify(x.spec && (x.spec.value !== undefined ? x.spec.value : x.spec));
  let eF = e; try { eF = Engine.finalize(state, id, { ...e }); } catch (err) {}
  const bad = new Set([sig(e), sig(eF)]), lv = +String(code).split("-")[1] || d;
  const ok = (x) => x && !x.parts === !e.parts && x.spec && !bad.has(sig(x)) && !(Engine.horsCO && Engine.horsCO(state, id, x));
  for (let t = 0; t < 150; t++) {
    let x = null; try { x = Engine.finalize(state, id, Engine.build(id, lv, undefined, state.profile)); } catch (err) { x = null; }
    if (ok(x) && (!e.ctx || x.ctx === e.ctx)) { x.d = d; return x; }
  }
  /* forme introuvable avec d'autres nombres : une autre question de la notion, jamais identique à l'erreur */
  for (let t = 0; t < 30 && fallback && bad.has(sig(fallback)); t++) fallback = Engine.make(state, id, d);
  return fallback;
}
/* 27.11 (revue, n° 7 : Lucie, « Effacer mes erreurs (5 questions) » en 7:05 après une séance de 5:06) : élève en grande
   difficulté (Engine.struggling) : 3 questions au plus ; sinon 5. */
const carnetMax = () => (state && Engine.struggling(state) ? 3 : 5);
/* 16.12 (pilote 3, décision du 15.12 soir : « une question = une tâche ») : pépite dont la cause est reconnue (ck) : une question éclair sur
   le prérequis, « D'où venait ton erreur », juste avant elle ; une par séance, une fois par erreur, prérequis déjà vu (remobilisation). */
function carnetCause(plan, n) {
  for (let i = 0; i < plan.length; i++) {
    const [id, d] = plan[i].split("|"), x = (state.carnet || []).find((y) => y.id === id && y.d === +d), K = x && !x.cq && CAUSES[x.ck];
    if (!K || (K[4] === id && +d < 2) || !Engine.vuMix(state, K[4])) continue;
    const p = plan.slice(); p.splice(i, 0, K[4] + "|1|cause|" + x.ck);
    if (p.length > n) p.splice(i + 2 === p.length ? i - 1 : p.length - 1, 1);
    return p;
  }
  return plan;
}
function startCarnet(only, pick) {
  { const ids = (state.carnet || []).map((x) => x.id); if (!Chap.ok(ids)) return Chap.need(ids, () => startCarnet(only, pick)); } /* 08.12 : chapitres des erreurs à polir */
  const x = pick != null ? (state.carnet || [])[pick] : null; /* lu avant le ménage (carnetSweep peut décaler les indices) */
  carnetSweep(); /* 29.11 (n° 3) */
  const plan = carnetCause(x ? [x.id + "|" + x.d + "|carnet" + (x.code ? "|" + x.code : "")] /* 02.12 : une pépite choisie */ : carnetPlan(carnetMax(), only), x ? 2 : carnetMax());
  if (!plan.length) return screenHome();
  session = { carnet: true, plan, i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set() };
  nextQuestion();
  toast("✨ Pour polir une pépite : " + carnetRule() + ".", 4000); /* 22.11 : règle expliquée au départ ; 27.11 : selon l'élève (n° 28) */
}
const nLab = (id) => nLabel(id); /* 26.11 (revue p5, n° 7) : libellé du collège français (labelFR) aussi au bilan et au carnet */
/* 26.11 soir (revue des élèves testeurs, n° 6 : « 3 à effacer » après une bonne séance, aucun progrès visible) : les
   erreurs à une réussite de la sortie sont dites « presque effacées ». */
function carnetLeft(c) {
  const near = c.filter((x) => x.ok >= carnetNeed() - 1 && x.ok > 0).length;
  return c.length + " à polir" + (near ? (near === c.length ? (near > 1 ? ", toutes presque polies" : ", presque polie") : ", dont " + near + " presque polie" + (near > 1 ? "s" : "")) + " (encore 1 réussite)" : "");
}
function carnetCard(full) {
  const c = state.carnet || [];
  if (!c.length) return full ? `<div class="card flat stack"><div class="eyebrow">✨ À polir</div><p class="small muted">Rien à polir : bravo ! Chaque question ratée devient une pépite brute, rangée ici : réussis-la plus tard et elle est polie.</p>${carnetWeekN() ? `<p class="small carnet-week">${carnetWeekTxt()}</p>` : ""}</div>` : "";
  /* 02.12 (auteur : « donner la possibilité de sélectionner quelle pépite polir ») : toucher la ligne de la notion la polit (startCarnet(null, index)) */
  const rows = full ? `<ul class="carnet-list">${c.slice().reverse().map((x, j) => `<li class="cp-li"><div role="button" tabindex="0" class="cp-row" data-cp="${c.length - 1 - j}" aria-label="Polir cette pépite : ${esc(nLab(x.id))}"><span>${nLab(x.id)} <span class="dots small">${[1, 2, 3].map((k) => `<i class="${k <= x.d ? "on" : ""}"></i>`).join("")}</span></span><span class="small muted">${x.ok && carnetNeed() > 1 ? "✓ 1 sur 2" : "à refaire"}</span><span class="cp-go" aria-hidden="true">✨</span></div>${lcLink(x.id, "📖", "btn-ghost small cp-lc").replace('class="btn-ghost', 'aria-label="Revoir la leçon : ' + esc(nLab(x.id)) + '" class="btn-ghost')}</li>`).join("")}</ul>` /* 15.12 soir : 📖 = revoir la leçon avant de polir, au choix */ : "";
  return `<div class="card stack carnet-card"><div class="eyebrow">✨ À polir</div><h3>${c.length} pépite${c.length > 1 ? "s" : ""} à polir</h3>${carnetWeekN() ? `<p class="small carnet-week">${carnetWeekTxt()}</p>` : ""}${c.some((x) => x.ok > 0) && carnetNeed() > 1 ? `<p class="small">${esc(carnetLeft(c).replace(/^\d+ à polir, (dont )?/, "").replace(/^./, (m) => m.toUpperCase()))}.</p>` : ""}
    <p class="small muted">Refais-les avec d'autres nombres : ${carnetNeed() === 1 ? "une réussite du premier coup, ici ou dans tes séances, et elle est polie" : "deux réussites de suite du premier coup, et elle est polie"}.</p>${rows}
    <button class="btn-primary" id="carnetgo">✨ Polir mes pépites (${Math.min(carnetMax(), c.length)} question${Math.min(carnetMax(), c.length) > 1 ? "s" : ""})</button></div>`;
}

// ---------------- Programme jusqu'au test (20.11) ----------------
// Programme jusqu'au test, en parcours guidé (21.11, « la page Test n'est pas intuitive ») :
// 1er jour : autoévaluation (où en es-tu ?) ; puis révisions ciblées ; J−2 : sujet de préparation (au choix) ;
// J−1 : tes erreurs (décision de l'enseignant du 26.11, n° 11 : « J−2 sujet, J−1 erreurs » ; avant : test rapide refait,
// qui reste dans l'onglet Test) ; jour J : échauffement.
const PREP_TASK = {
  autoeval: { ic: "📋", label: "Autoévaluation", text: "Où en es-tu ? Coche ce que tu sais faire, puis un test rapide te dira si tu avais raison." },
  revision: { ic: "🎯", label: "Révision ciblée", text: "4 questions sur les notions qui te posent le plus de difficultés." },
  mock: { ic: "📝", label: "Sujet de préparation", text: "Au choix, si tu as du temps : un sujet comme le vrai, sur une feuille, puis tu te corriges avec le corrigé." },
  complet: { ic: "🧪", label: "Test complet de l'évaluation", text: "Aujourd'hui, 5 questions au plus : une par compétence de ton évaluation, au niveau d'une vraie évaluation. La suite du test quand tu veux." }, /* 05.12 (revue n° 5) : 5 questions au plus dans la journée */ /* 29.11 (validé 28.11 : conseillé une fois à J−3) */
  apres: { ic: "📋", label: "Test rapide final", text: "Où en es-tu maintenant ? Refais le test rapide : ta grille compare avec le début. Puis révise ce qui coince encore." },
  tour: { ic: "✨", label: "Tes pépites à polir, une dernière fois" /* 28.11 (enseignant) */, text: "4 questions : tes erreurs sur ces notions, puis ce qui reste à consolider, avec d'autres nombres." },
  jourj: { ic: "✏️", label: "Échauffement, puis l'évaluation", text: "3 questions pour te mettre en route. À toi de jouer : bonne chance !" },
};
/* 26.11 (revue élèves : « Test rapide final … compare avec le début » sans autoévaluation de départ) : sans grille de
   départ, la tâche de la veille est l'autoévaluation (c'est d'ailleurs ce que lance startPrepTask). */
/* 26.11 (revue p3, n° 2 : « 4 questions … ce que ton test rapide a raté » pour une séance de 3 questions, sans test rapide
   fait) : texte de la veille calculé d'après le plan réel (tourPlan) et le test rapide seulement s'il a été fait. */
const prepTask = (kind) => {
  if (kind === "apres" && !(typeof atState === "function" && atState().runs.length)) return PREP_TASK.autoeval;
  /* 29.11 (rotation de la grille) : des compétences pas encore testées : le test rapide de la veille les fait passer d'abord */
  if (kind === "apres" && typeof atUntested === "function") { const u = atUntested(atState()).length; if (u) return { ...PREP_TASK.apres, text: "Encore " + u + " compétence" + (u > 1 ? "s" : "") + " de ton évaluation pas testée" + (u > 1 ? "s" : "") + " : un test rapide les fait passer, puis tu révises ce qui coince." }; }
  if (kind === "tour" && state && state.prep) { let n = 4, at = false; try { const T = tourPlan(); n = T.plan.length; at = T.rat; } catch (e) { /* plan indisponible : texte générique */ }
    return { ...PREP_TASK.tour, text: n + " question" + (n > 1 ? "s" : "") + " : tes erreurs sur cette évaluation" + (at ? ", puis ce que ton test rapide a raté" : ", puis ce qui reste à consolider") + ", avec d'autres nombres." }; }
  return PREP_TASK[kind];
};
const prepLeft = (date, from = day()) => Math.round((new Date(date) - new Date(from)) / 864e5);
const prepStart = () => state.prep.start || Object.keys(state.prep.log || {}).sort()[0] || day();
// Tâche d'un jour donné (par défaut aujourd'hui).
function prepKindOn(dt = day()) {
  const L = prepLeft(state.prep.date, dt);
  if (L <= 0) return "jourj";
  if (L === 1) return "tour";
  if (L === 2) return "mock";
  if (dt === prepStart() && L >= 3) return "autoeval";
  if (L === 3 && typeof screenFull === "function") return "complet"; /* 29.11 : test complet du chapitre, une fois à J−3 */
  return "revision";
}
const prepKind = () => prepKindOn(day());
// Jours du programme, du début de la préparation au test (au plus 8 affichés : début, …, 6 derniers jours).
function prepDays() {
  const start = prepStart() < day() ? prepStart() : day(), n = prepLeft(state.prep.date, start), out = [];
  for (let k = 0; k <= n; k++) { const dt = addDays(start, k); out.push({ dt, kind: prepKindOn(dt), done: !!(state.prep.log || {})[dt] }); }
  if (out.length > 8) { const keep = out.slice(0, 1).concat([{ gap: out.length - 7 }], out.slice(-6)); return keep; }
  return out;
}
/* 26.11 (revue p3, n° 8) : à J−2 et à J−1, la tâche de l'évaluation remplace la séance du lendemain : le bilan l'annonce. */
/* 29.11 (revue des élèves Claude, n° 1 : « Demain : ⚡ Série d'automatismes » à J−3 alors que « Mon programme » annonce
   📝 Sujet de préparation pour J−2) : évaluation active → le bilan annonce TOUJOURS l'étape du programme du lendemain
   (même libellé et même numéro d'étape que la page Test), plus le format du jour ordinaire. */
function tomorrowLabel() {
  const tm = addDays(day(), 1);
  if (Engine.prepActive(state) && prepLeft(state.prep.date, tm) >= 0) {
    const k = prepKindOn(tm), t = prepTask(k);
    if (k === "jourj") return "jour J : " + t.ic + " " + t.label;
    const steps = prepDays().filter((x) => !x.gap), i = steps.findIndex((x) => x.dt === tm) + 1;
    return t.ic + " " + t.label + (i ? " (évaluation : étape " + i + " sur " + steps.length + ")" : "");
  }
  return FORMATS[Engine.tomorrowFormat(state)].label;
}
function prepMark(kind) {
  if (!state || !Engine.prepActive(state)) return;
  if (prepKind() !== kind) return;
  (state.prep.log = state.prep.log || {})[day()] = kind; save();
}
/* 16.12 (entrelacement, Engine.mixOrder) : Révision du jour, Révision ciblée et dernier tour du Jour J */
const mixOn = () => !!session && !session.ctest && state.profile.system === "CH" && (session.fmt === "revision" || session.prepKind === "revision" || session.prepKind === "tour");
function startPrepTask(kind) {
  if (!Chap.ok(null)) return Chap.need(null, () => startPrepTask(kind));
  const ids = state.prep.ids.filter((id) => state.notions[id]);
  if (kind === "autoeval") return screenQcm();
  if (kind === "apres") { const A = typeof atState === "function" ? atState() : null; return A && A.runs.length ? atTest() : screenQcm(); }
  if (kind === "mock") return typeof screenMock === "function" ? screenMock() : screenHome();
  if (kind === "complet") return typeof screenFull === "function" ? screenFull(true) : screenHome(); /* 05.12 : tâche du jour = FT_DAY questions au plus (qcm.js) */
  let plan;
  if (kind === "revision") { const c = carnetPlan(2, ids); plan = c.concat(Engine.planPrep(state).slice(c.length)); } // erreurs du carnet sur le test en tête (ex-« dernier tour »)
  else if (kind === "tour") plan = tourPlan().plan;
  if ((kind === "revision" || kind === "tour") && state.profile.system === "CH") plan = Engine.mixOrder(plan);
  else plan = [...ids].sort((a, b) => state.notions[b].m - state.notions[a].m).slice(0, 3).map((id) => id + "|1");
  session = { plan, i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), prep: true, prepKind: kind };
  nextQuestion();
}
/* J−1 = erreurs (26.11) : erreurs du carnet sur le test, puis compétences ratées au dernier test rapide, puis les notions
   les plus fragiles ; 4 questions, une par notion si possible. rat : le test rapide a été fait et a raté quelque chose. */
function tourPlan() {
  const ids = state.prep.ids.filter((id) => state.notions[id]);
  const A = state.autotest && state.autotest.key === state.prep.ids.join() && Array.isArray(state.autotest.rows) ? state.autotest : null, last = A && A.runs.length ? A.runs[A.runs.length - 1].r : {};
  const rat = A ? A.rows.filter((r) => last[r.cid] === 0 && state.notions[r.id]).map((r) => r.id + "|" + Math.min(3, r.lv || 1)) : [];
  const weak = [...ids].sort((a, b) => state.notions[a].m - state.notions[b].m).map((id) => id + "|" + Math.max(state.notions[id].m < 0.6 ? 1 : 2, Engine.minLevel(state, id))); /* 26.11 (n° 13) */
  const plan = carnetPlan(4, ids);
  for (const e of [...rat, ...weak]) if (plan.length < 4 && !plan.some((x) => x.split("|")[0] === e.split("|")[0])) plan.push(e);
  return { plan, rat: rat.length > 0 };
}
// Carte « test » de l'accueil (21.11) : même forme que les modes scolaire et libre, bande rouge à gauche.
function prepTodayCard() {
  if (!Engine.prepActive(state)) return "";
  const L = prepLeft(state.prep.date), kind = prepKind(), t = prepTask(kind), done = (state.prep.log || {})[day()];
  return `<div class="card stack mode-test"><div class="eyebrow">📝 Jour J · ${L === 0 ? "aujourd'hui" : L === 1 ? "demain" : "dans " + L + " jours"}${done ? " · étape du jour faite ✓" : ""}</div>
    <h2>${t.ic} ${t.label}</h2><p class="muted">${t.text}</p>
    <button class="${done ? "btn-ghost small" : kind === "mock" ? "btn-sec" : "btn-primary btn-big"}" id="preptask">${done ? "Refaire" : "C'est parti"}</button>
    <button class="btn-ghost small" id="preptab">Voir mon programme</button></div>`;
}
const prepJ = (dt, short) => { const d = new Date(dt + "T12:00:00"); return (short ? ["di", "lu", "ma", "me", "je", "ve", "sa"] : ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."])[d.getDay()] + (short ? "" : " " + d.getDate() + (isFR() ? "/" : ".") + String(d.getMonth() + 1).padStart(2, "0")); }; /* 03.12 (revue n° 4) : 16/04 en France */
// Page Test en parcours guidé : en-tête, une seule action du jour, frise des jours, outils en plus.
function prepPanel(left) {
  const kind = prepKind(), t = prepTask(kind), done = (state.prep.log || {})[day()], days = prepDays(), steps = days.filter((x) => !x.gap);
  const k = steps.findIndex((x) => x.dt === day()) + 1, nxt = steps.find((x) => x.dt > day());
  const A = state.autotest && state.autotest.key === state.prep.ids.join() ? state.autotest : null, R0 = A && A.runs.length ? A.runs[A.runs.length - 1].r : null;
  /* 29.11 (rotation) : dernier résultat de chaque compétence testée, sur tous les tests rapides */
  const LA = A && typeof atLatest === "function" ? Object.values(atLatest(A)).map((x) => x.v) : R0 ? Object.values(R0) : [];
  const okA = LA.filter((x) => x === 1).length, nA = LA.length;
  const FT = state.fullTest && state.fullTest.key === state.prep.ids.join() ? state.fullTest : null, ftOk = FT ? Object.values(FT.res).filter((x) => x === 1).length : 0;
  const mk = state.mock && state.mock.done && state.mock.ids.join() === state.prep.ids.join() ? state.mock.done : null;
  const info = (x) => esc(prepJ(x.dt) + " · " + prepTask(x.kind).ic + " " + prepTask(x.kind).label + (x.dt === day() ? " (aujourd'hui)" : x.done ? " · fait ✓" : ""));
  return `<div class="card stack prep-head"><div class="spread"><div class="eyebrow">📝 Mon évaluation</div><button class="btn-ghost small" id="prepedit">Modifier</button></div>
    <h2>${left === 0 ? "Aujourd'hui !" : left === 1 ? "Demain, " : prepJ(state.prep.date) + " · "}${left > 1 ? "dans " + left + " jours" : left === 1 ? prepJ(state.prep.date) : ""}</h2>
    <div class="chips">${state.prep.ids.map((id) => `<span class="chip">${esc(nLabel(id))}</span>`).join("")}</div></div>
  <div class="card stack prep-now"><div class="eyebrow">Aujourd'hui${k ? " · étape " + k + " sur " + steps.length : ""}${done ? " · fait ✓" : ""}</div>
    <h2>${t.ic} ${t.label}</h2><p class="small muted">${t.text}</p>
    <button class="btn-primary btn-big" id="prepgo">${done ? "Refaire" : "Commencer"}</button>
    ${done && nxt ? `<p class="small muted">Bravo ! Demain : ${prepTask(nxt.kind).ic} ${prepTask(nxt.kind).label}.</p>` : ""}</div>
  <div class="card flat stack"><h3>Mon programme</h3>
    <div class="pdays">${days.map((x) => x.gap ? `<span class="pgap" title="${x.gap} jours de révision ciblée">…</span>` : `<button type="button" class="pday${x.dt === day() ? " today sel" : ""}${x.done ? " done" : ""}" data-info="${info(x)}"><span class="pd-d">${prepJ(x.dt, true)}</span><span class="pd-i">${x.done ? "✓" : prepTask(x.kind).ic}</span></button>`).join("")}</div>
    <p class="small" id="pdayinfo">${info(days.find((x) => x.dt === day()) || steps[0])}</p>
    <p class="small muted">Touche un jour pour voir ce qu'on y fait.</p></div>
  <div class="card flat stack"><h3>En plus, quand tu veux</h3>
    <div class="tools2"><button class="btn-sec" id="prepauto">📋 ${A && A.runs.length ? "Ma grille" : "Autoévaluation"}<span class="small muted">${R0 ? okA + " juste" + (okA > 1 ? "s" : "") + " sur " + nA : "pas encore faite"}</span></button>
    ${typeof screenFull === "function" ? `<button class="btn-sec" id="prepfull">🧪 Test complet<span class="small muted">${FT ? (FT.done ? ftOk + " juste" + (ftOk > 1 ? "s" : "") + " sur " + FT.rows.length : "en pause : " + FT.i + " sur " + FT.rows.length) : "une question par compétence"}</span></button>` : ""}
    <button class="btn-sec" id="mock">📝 Sujet de préparation<span class="small muted">${mk ? (mk.n ? mk.juste + " juste" + (mk.juste > 1 ? "s" : "") + " sur " + mk.n : "fait") : "avec corrigé"}</span></button>${typeof screenFiche === "function" ? '<button class="btn-sec fiche-btn" id="prepfiche">🗺️ Ma fiche<span class="small muted">carte et règles de l\'évaluation</span></button>' : ""}</div></div>`; /* 22.11 : Ma fiche */
}

function freeCard() {
  return `<div class="card stack mode-free"><div class="eyebrow">🧭 Mode libre · mon défi du jour</div><h2>Tous les sujets, à ton rythme</h2>
    <p class="muted">Un parcours qui s'adapte à toi : si tout va bien, tu avances vite vers des notions nouvelles et plus difficiles ; si ça coince, on reprend d'abord les bases. Sans programme ni note : juste progresser.</p>
    <button class="btn-primary btn-big" id="freego">Relever le défi</button></div>`;
}
function startFree() {
  /* 25.11 (séance de 5 minutes) : 5 questions (6 avant) ; une seule notion à leçon, qui prend la place d'une question. */
  let plan = Engine.oneLesson(state, Engine.freePlan(state, "annee", 8), 5);
  /* un seul problème (niveau 4) par séance, et une durée estimée de 5 min 30 au plus (leçon 60 s, problème 180 s, question 50 s) */
  /* 26.11 (revue p4, n° 2) : le problème du défi est un problème de l'année (notion du catalogue de l'année) */
  const yearSet = new Set(Engine.catalog(state.profile).filter((c) => c.current).map((c) => c.id));
  let p4 = 0; plan = plan.map((e) => { const x = e.split("|"); if (+x[1] === 4 && (!yearSet.has(x[0]) || p4++)) x[1] = "3"; return x.join("|"); });
  const est = () => (lessonAtStart(plan) === 0 ? 60 : 0) + plan.reduce((t, e) => t + (+e.split("|")[1] === 4 ? 180 : 50), 0);
  while (plan.length > 2 && est() > 330) plan.splice(plan.length - 1 - (+plan[plan.length - 1].split("|")[1] === 4 ? 1 : 0), 1);
  plan = Engine.firstDayCap(state, plan); /* 27.11 (revue, n° 5) : jour du positionnement, 2 questions de niveau 2 au plus */
  if (!plan.length) return startSession();
  if (state.freeRecent && state.freeRecent.length) state.freeRecent[state.freeRecent.length - 1] = plan.map((x) => x.split("|")[0]);
  session = { free: true, plan, i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), lessonAt: lessonAtStart(plan) };
  nextQuestion();
}
/* 09.12 : « Ma carte de progression » (cases colorées, themeMapCard) remplacée par « Ma progression » (screenProgress, progCard). */
function startSession() {
  /* 09.12 (/entretien, chapitres à la demande France) : le programme de la séance essaie des questions des notions ouvertes
     (Engine.drillable, mis en cache) : leurs chapitres d'abord, sinon programme et cache différents de ceux des sources
     (3e française : formes de reprise des notions de 4e–5e dans un chapitre). */
  { const el = Engine.eligible(state); if (!Chap.ok(el)) return Chap.need(el, startSession); }
  let fmt = Engine.todayFormat(state), plan;
  /* 09.12 : la séance annoncée à la fin du positionnement (firstPlan) est celle qui est servie, le même jour et au même format */
  if (firstPlan && firstPlan.st === state && firstPlan.d === day() && firstPlan.fmt === fmt && !(state.history || []).some((x) => x.date === day() && Engine.practiced(x))) plan = firstPlan.plan;
  else plan = Engine.planSession(state, fmt);
  firstPlan = null;
  Engine.logFormat(state, fmt); save();
  session = { fmt, plan, i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), lessonAt: fmt === "auto" || plan.noLesson ? null : lessonAtStart(plan), noLesson: !!plan.noLesson }; /* 26.11 : pas de leçon en automatismes ; soir (n° 1) : ni en Révision / Défi du jour quand le chapitre en classe y est servi sans leçon */
  /* 12.12 (/app) : séance « 🎬 Visualisation » : la visualisation en plein écran compte comme la 1re étape (comme une leçon) */
  if (plan.visu) { session.visu = plan.visu; session.lessonAt = 0; state.visuLast = plan.visu.anim; save(); }
  nextQuestion();
}
/* 26.11 (revue élèves : « Nouvelle notion » sur Pythagore en 11e, Thalès en 1re, les priorités en MP 2e) : libellé réservé
   aux notions de l'année jamais travaillées ; une notion d'une année précédente a un « Rappel de cours ». */
const newNotion = (id) => { const ns = state.notions[id], n = NOTIONS.find((x) => x.id === id), pl = n && placeOf(n, state.profile); return !!(ns && !ns.seen && pl && pl[0] === state.profile.grade); };
// 25.11 (séance de 5 minutes) : la leçon prévue en tête compte comme une étape (« étape 1 sur 4 » = leçon + 3 questions).
/* 27.11 (revue, n° 8 : Jade, leçon « Échelle » après deux questions de la séance) : la leçon due passe d'abord. La première
   question du programme dont la leçon est à voir vient en tête (sa leçon ouvre la séance) ; le total « n sur N » est fixé dès
   le départ. Sans leçon due : null. */
const lessonAtStart = (plan) => {
  const j = plan.findIndex((e) => !String(e).startsWith("PROB:") && Engine.lessonDue(state, String(e).split("|")[0]));
  if (j < 0) return null;
  if (j > 0) plan.unshift(plan.splice(j, 1)[0]);
  return 0;
};
function sessStep(s) { const L = s.lessonAt != null ? 1 : 0; return { pos: s.i + 1 + (L && s.lessonAt <= s.i ? 1 : 0), total: s.plan.length + L }; }
// Nombres de la leçon (Devine, défis, exemples) : la question qui suit la leçon n'en reprend pas les mêmes (revue du 25.11).
const numsOf = (t) => new Set((String(t).replace(/<[^>]*>/g, " ").replace(/\\[a-z]+/gi, " ").match(/\d+(?:[.,]\d+)?/g) || []).map((x) => x.replace(",", ".")).filter((x) => x !== "0" && x !== "1"));
function lessonEcho(id, q) {
  const A = typeof ACTIVE !== "undefined" && ACTIVE[id], L = LESSONS[id] || {}, R = A && A.retiens && typeof A.retiens === "object" ? A.retiens : {};
  const items = [A && A.predict && A.predict.q, ...((A && A.defis) || []), ...((A && Array.isArray(A.plus) && A.plus.map((x) => x.d)) || []), ...(R.exemple || []), ...(L.exemple || [])].filter(Boolean);
  const plain = (t) => String(t).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(), Q = numsOf(q.q);
  const last = A && A.defis && A.defis.length ? plain(A.defis[A.defis.length - 1]) : null;
  if (last && plain(q.q) === last) return true;
  return Q.size >= 2 && items.some((t) => { const T = numsOf(t); return [...Q].every((x) => T.has(x)); });
}
// Brouillon au doigt (21.11) : une zone pour poser ses calculs sur le téléphone, effacée à chaque question.
const scratchHtml = () => `<button type="button" class="btn-ghost small scratch-btn" id="scrbtn">✏️ Brouillon</button>
  <div class="scratch" id="scr" hidden><canvas aria-label="Brouillon : écris avec le doigt"></canvas><div class="row"><button type="button" class="btn-ghost small" id="scrclr">Effacer</button><button type="button" class="btn-ghost small" id="scrclose">Fermer</button></div></div>`;
function bindScratch(S) {
  const btn = document.getElementById("scrbtn"), box = document.getElementById("scr");
  if (!btn || !box) return;
  const cv = box.querySelector("canvas"); let ctx = null, down = false, used = false;
  const setup = () => {
    const r = cv.getBoundingClientRect(), k = window.devicePixelRatio || 1;
    cv.width = r.width * k; cv.height = r.height * k; ctx = cv.getContext("2d"); ctx.scale(k, k);
    ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = getComputedStyle(document.body).color;
  };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.1, y + 0.1); ctx.stroke(); if (!used && S) { used = true; sigAide(S, "b"); } });
  cv.addEventListener("pointermove", (e) => { if (!down) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); });
  ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => (down = false)));
  btn.onclick = () => { box.hidden = !box.hidden; btn.textContent = box.hidden ? "✏️ Brouillon" : "✏️ Cacher le brouillon"; if (!box.hidden && !ctx) setup(); };
  document.getElementById("scrclr").onclick = () => { if (ctx) ctx.clearRect(0, 0, cv.width, cv.height); };
  document.getElementById("scrclose").onclick = () => btn.onclick();
}
// Reprise d'une séance interrompue (21.11) : la séance est gardée à chaque question ; à l'accueil, « Reprendre ».
function sessionKeep() {
  if (!session || session.weekly || session.dig) return; /* 28.11 : un problème creusé ne se reprend pas */
  state.resume = { date: day(), s: { ...session, ids: [...(session.ids || [])], remed: [...(session.remed || [])] } }; save();
}
function resumeCard() {
  const r = state.resume;
  if (!r || r.date !== day() || !r.s || !r.s.answered || r.s.i >= r.s.plan.length) return "";
  return `<div class="card stack resume-card"><div class="eyebrow">⏸ Séance en cours</div><p>Ta séance s'était arrêtée à l'étape <b>${sessStep(r.s).pos} sur ${sessStep(r.s).total}</b>.</p>
    <div class="row"><button class="btn-primary" id="resgo">Reprendre ma séance</button><button class="btn-ghost small" id="resno">Abandonner</button></div></div>`;
}
function resumeSession() {
  const r = state.resume; if (!r) return;
  session = { ...r.s, ids: new Set(r.s.ids || []), remed: new Set(r.s.remed || []), start: Date.now(), pinged: true };
  nextQuestion();
}
function nextQuestion(redo) {
  if (!redo) sessionKeep();
  if (!redo && session.i === 0 && !session.pinged) { session.pinged = true; ping("start", sessionInfo()); }
  // Pas de chrono : la séance finit quand le programme du jour est fait.
  if (!redo && session.i >= session.plan.length) return screenSummary();
  const raw = redo ? redo.id : session.plan[session.i], forceProb = String(raw).startsWith("PROB:");
  const parts = String(raw).split("|"), id = forceProb ? raw.slice(5) : parts[0], kind = redo ? redo.kind : parts[2];
  /* 08.12 (/entretien, chapitres à la demande) : chapitres des notions qui restent au programme de la séance, chargés en une fois */
  if (!Chap.ok([id])) return Chap.need([id].concat(redo ? [] : session.plan.slice(session.i).map((e) => String(e).replace(/^PROB:/, "").split("|")[0])), () => nextQuestion(redo));
  /* 26.11 (décision de l'enseignant, n° 12) : un automatisme est toujours de niveau 1, même dans un programme gardé (reprise). */
  const level = parts[2] === "drill" ? 1 : parts[1] ? +parts[1] : undefined;
  const ns = state.notions[id];
  /* 12.12 (/app, séance « 🎬 Visualisation ») : d'abord la visualisation seule, en plein écran, puis les questions de sa notion */
  if (!redo && session.visu && !session.visuDone && session.i === 0) {
    session.visuDone = true; const st = sessStep(session), nq = session.plan.length;
    return visuFull(session.visu.anim, { page: true, eyebrow: "🎬 Visualisation · étape 1 sur " + st.total + `<span class="pbar" aria-hidden="true"><i style="width:0%"></i></span>`,
      go: "À moi : " + plur(nq, "question", "questions"), onGo: () => nextQuestion() });
  }
  // Écran de leçon : seulement la première fois, et pour une notion en cours en classe ou encore fragile.
  // Pas dans « Me tester » (14.11, retour de l'utilisateur) : on y attend 3 questions sur la compétence choisie ;
  // le rappel de cours reste ouvrable dans chaque question.
  /* 25.11 (revue : une séance enchaînait 4 leçons complètes, bien plus que 5 minutes) : au plus une leçon par séance,
     défis facultatifs ; une notion nouvelle qui arrive après (remédiation) attend la séance suivante. */
  /* 26.11 (revue élèves, compteur « 5 sur 7 » → « étape 6 sur 8 ») : jamais de leçon dans le Carnet ni dans « Mon
     évaluation » (le rappel de cours reste ouvrable dans la question) ; le compteur ne change plus en cours de séance. */
  const due = !redo && !session.ctest && !session.carnet && !session.prep && !forceProb && session.fmt !== "auto" /* 26.11 : jamais de leçon dans une série d'automatismes */ && !session.noLesson && ns && Engine.lessonDue(state, id)
    /* 26.11 (revue p5, n° 4 : « Nouvelle notion · étape 1 sur 2 » avant le Problème de la semaine, notion du chapitre en classe ou
       réussie 5 minutes plus tôt) : problème de la semaine, leçon seulement pour une notion jamais travaillée, hors chapitre en classe */
    /* 26.11 (revue p6, n° 2) : plus jamais de leçon avant le Problème de la semaine (notion déjà travaillée ou du chapitre). */
    && !session.weekly && !session.dig;
  if (due && !session.lessonDone && (session.lessonAt == null || session.lessonAt === session.i)) {
    state.notions[id].lessonSeen = true; session.lessonDone = true; session.lessonAt = session.i; save();
    const st = sessStep(session);
    return screenLesson(id, () => { session.lessonShown = id; nextQuestion(); }, false, true, { short: true,
      eyebrow: (newNotion(id) ? "Nouvelle notion" : "Leçon" /* 15.12 (enseignant) : « Leçon » en tête de séance ; « Rappel de cours » est réservé au rappel dans une question */) + " · étape " + (session.lessonAt + 1) + " sur " + st.total + `<span class="pbar" aria-hidden="true"><i style="width:${Math.round((session.lessonAt / st.total) * 100)}%"></i></span>` });
  }
  /* 26.11 : une 2e notion à leçon n'est plus retirée (le total changeait : « 2 sur 3 » puis fin) ; elle est remplacée par
     une notion déjà travaillée (Engine.swapLesson), sinon posée au niveau 1 sans leçon. */
  if (due && session.lessonDone && Engine.lessonFirst(state, id) && !ns.seen) { const sw = Engine.swapLesson(state, session.plan, session.i); if (sw) { session.plan[session.i] = sw; return nextQuestion(); } }
  // Juste après une nouvelle leçon (22.11, retour de l'auteur : « développer deux carrés puis réduire » dès la première
  // application, pente trop raide) : la première question sur cette notion est toujours de niveau 1.
  const easy = !redo && !session.weekly && !session.dig && !forceProb && session.lessonShown === id && !session.eased;
  if (easy) session.eased = true;
  /* 24.11 (ergonomie) : le type de question n'est rappelé que s'il change dans la séance (« Révision · 1 sur 4 · Révision » doublait le titre). */
  /* 28.11 (/app mine) : problème creusé = Engine.digQuestion ; « Refaire » d'un grand problème (semaine, creusé) = le même
     problème avec d'autres valeurs (probAgain), plus un problème de niveau 4 au hasard. */
  const bigRedo = !!(redo && redo.parts && (session.weekly || session.dig));
  let q = bigRedo ? probAgain(redo) : redo ? Engine.make(state, id, redo.d === 4 ? 4 : Math.max(1, redo.d - 1)) : (session.dig && Engine.digQuestion(state, session.dig)) || Engine.make(state, id, session.weekly || session.dig || forceProb ? 4 : easy ? 1 : level, undefined, !session.weekly && !session.dig && !forceProb);
  /* 09.12 (rapport de testeur du 08.12 : « Série d'automatismes » qui servait des questions longues) : créneau d'automatisme =
     niveau 1 (level) ET question rapide (Engine.isDrill : courte, sans figure ni arrondi ni calculatrice) ; drillable ne garantit
     que 4 tirages rapides sur 8 : on retire au plus 20 fois. */
  if (!redo && kind === "drill") for (let k = 0; k < 20 && q && !Engine.isDrill(q); k++) q = Engine.make(state, id, 1, undefined, true);
  /* 26.11 (revue p5, n° 2) : « Me tester » d'un objectif : seulement les formes de la notion rattachées à CET objectif */
  if (!redo && kind === "carnet" && parts[3]) q = carnetJumelle(parts[3], id, level || q.d, q); /* 30.11 : même forme, autres nombres */
  if (!redo && kind === "cause") { const re = (CAUSES[parts[3]] || [])[5]; for (let k = 0; k < 40 && re && q && !re.test(q.ctx || ""); k++) q = Engine.make(state, id, 1); } /* 16.12 (pilote 3) : la forme qui travaille la cause */
  if (!redo && session.ctest && session.ctest.forms && session.ctest.forms[id]) { const F = session.ctest.forms[id]; for (let k = 0; k < 60 && q && !ctxOk(F, q.ctx); k++) q = Engine.make(state, id, level); }
  /* 26.11 (revue p6, n° 12 : « Me tester » 9e, deux fois le même parallélogramme, « le triple » puis « le quadruple de son
     voisin ») : une forme au plus une fois par test (ctx, sinon l'énoncé sans ses nombres ni son multiple). */
  if (!redo && session.ctest && q) {
    const F = session.ctest.forms && session.ctest.forms[id], key = (x) => id + "|" + (x.ctx || qForm(x).replace(/\b(?:double|triple|quadruple|quintuple|moitié|tiers|quart)\b/g, "#"));
    const used = (session.ctest.used = session.ctest.used || []);
    for (let k = 0; k < 40 && used.includes(key(q)); k++) { const q2 = Engine.make(state, id, level); if (q2 && (!F || ctxOk(F, q2.ctx))) q = q2; }
    used.push(key(q));
  }
  /* 26.11 (revue p4, n° 6) : problème de la semaine : un vrai problème (niveau 4), quitte à retirer plusieurs fois */
  /* 28.11 (décision de l'enseignant) : le problème de la semaine est un code fixe (un grand problème), avec l'aide des
     élèves faibles (Engine.weeklyQuestion) ; repli sur l'ancien tirage si le moteur n'en donne pas. */
  if (!redo && session.weekly) { const wq = Engine.weeklyQuestion(state); if (wq && wq.id === id) q = wq; }
  if (!redo && session.weekly) for (let k = 0; k < 20 && q && q.d !== 4; k++) q = Engine.make(state, id, 4, undefined, false);
  /* 25.11 : pas les nombres de la leçon. 27.11 (test instable, réciproque de Pythagore : peu de triplets au niveau 1) : toute
     question de la notion qui suit sa leçon dans la séance, et 40 essais au lieu de 12. */
  if (!redo && session.lessonShown === id) { const lv = q && q.d ? q.d : easy ? 1 : level; for (let k = 0; k < 40 && q && lessonEcho(id, q); k++) q = Engine.make(state, id, lv); }
  if (!redo && mixOn()) for (let k = 0; k < 30 && q && Engine.mixHint(q); k++) q = Engine.make(state, id, q.d); /* 16.12 : entrelacement, pas d'indice de méthode */
  /* 25.11 soir (revue d'un testeur : « Refaire avec d'autres valeurs » redonnait le même problème, valeurs fixes) :
     on retire tant que l'énoncé est identique ; sans autre version, on passe à la suite. */
  /* 26.11 soir (revue des élèves joués, n° 16 : « Une plus facile » après un problème de fractions de chansons donnait « la somme
     de 4 nombres pairs consécutifs », pas plus facile) : au niveau inférieur, la question la plus proche de la forme ratée
     (même contexte, sinon le plus de mots en commun), parmi 10 tirages. */
  if (redo && redo.d > 1 && redo.d < 4 && q) {
    const W = (t) => new Set((String(t).replace(/\\\(.*?\\\)|<[^>]*>/g, " ").toLowerCase().match(/\p{L}{4,}/gu) || []));
    const R0 = W(redo.q), near = (x) => (x.ctx && x.ctx === redo.ctx ? 100 : 0) + [...W(x.q)].filter((w) => R0.has(w)).length;
    for (let k = 0, best = near(q); k < 9 && best < 100; k++) { const c = Engine.make(state, id, redo.d - 1); if (c && c.q !== redo.q && near(c) > best) { q = c; best = near(c); } }
  }
  /* 27.11 (n° 27) : question rejouée (Engine.replayNext) : d'autres nombres que la question ratée, la forme la plus proche
     (même contexte si possible) parmi 10 tirages. */
  /* 08.12 (décision de l'enseignant, 2e série n° 5 : « même forme, nombres plus simples, puis pas à pas ») : MÊME contexte d'abord
     (tirages à graine, hors mémoire anti-répétition : Engine.make écartait justement le contexte qui vient d'être vu), puis les
     nombres les plus simples (le moins de chiffres dans l'énoncé), jamais plus de chiffres que la question ratée ; sans la même
     forme au niveau inférieur, la même forme au niveau de la question ratée, sans plus de chiffres. Le pas à pas reste proposé
     après une erreur sur cette question. */
  if (!redo && q && session.replayQ && session.replayAt === session.i) {
    const R = session.replayQ, nb = (x) => (String(x.q).replace(/<[^>]*>/g, "").match(/\d/g) || []).length, n0 = nb(R),
      sc = (x) => (x.q === R.q || x.parts ? -1e4 : (x.ctx && x.ctx === R.ctx ? 1e3 : 0) - nb(x) + (nb(x) <= n0 ? 100 : 0));
    let best = sc(q);
    for (const lv of [level, R.d]) for (let k = 0; k < 12 && best < 1e3 && lv; k++) { let c = null; try { c = Engine.make(state, id, lv, 1 + Math.floor(Math.random() * 999983)); } catch (e) {} if (c && sc(c) > best && (lv === level || nb(c) <= n0)) { q = c; best = sc(c); } }
    for (let k = 0; k < 12 && best >= 1e3; k++) { let c = null; try { c = Engine.make(state, id, q.d, 1 + Math.floor(Math.random() * 999983)); } catch (e) {} if (c && sc(c) > best) { q = c; best = sc(c); } }
  }
  if (redo) { for (let k = 0; k < 12 && !bigRedo && q && q.q === redo.q; k++) q = Engine.make(state, id, redo.d === 4 ? 4 : Math.max(1, redo.d - 1));
    if (!q || q.q === redo.q) { toast("Pas d'autre version de ce problème pour l'instant : on continue."); session.i++; return nextQuestion(); } }
  /* 26.11 (revue d'un testeur, jour 3) : un créneau « automatisme » ne pose qu'un vrai automatisme (Engine.isDrill) ;
     sinon on retire, puis on change de notion (8 fois au plus par séance). */
  if (!redo && !forceProb && kind === "drill" && !Engine.isDrill(q)) {
    const q2 = Engine.makeDrill(state, id);
    if (q2) q = q2;
    /* 11.12 (/contenu, test court : leçon de litinterp puis automatisme de fracadd) : jamais d'échange juste après la leçon
       de la notion, la question qui suit une leçon porte sur cette notion. */
    else if (session.lessonShown !== id && (session.drillSwap = (session.drillSwap || 0) + 1) <= 8) {
      const ex = new Set([...session.plan.map((e) => String(e).split("|")[0]), id]), sw = Engine.planSlots(state, ["drill"], { exclude: ex })[0];
      if (sw) { session.plan[session.i] = sw; return nextQuestion(); }
    }
  }
  /* 26.11 soir (revue des élèves joués, n° 5 : « Défi du jour · Un seul problème » réduit à une question de niveau 3 quand
     le contexte du problème a été vu dans les 7 jours, séance de 0:58) : on prend le problème d'une autre notion (4 au plus). */
  if (!redo && !forceProb && session.fmt === "defi" && level === 4 && q && q.d !== 4 && (session.defiSkip = [...(session.defiSkip || []), id]).length <= 4) {
    const sw = Engine.planSlots(state, ["defi4"], { exclude: new Set(session.defiSkip) })[0];
    if (sw && sw.split("|")[1] === "4") { session.plan[session.i] = sw; return nextQuestion(); }
  }
  /* 26.11 (test court instable : pythrec, f2) : la question peut être remplacée après le premier contrôle (automatisme, défi) ;
     dernier contrôle juste avant l'affichage, au même niveau puis au niveau au-dessus si la notion a peu de valeurs. */
  if (!redo && q && session.lessonShown === id && lessonEcho(id, q)) {
    for (let k = 0; k < 60; k++) {
      const c = kind === "drill" && k < 20 ? Engine.makeDrill(state, id) : Engine.make(state, id, Math.min(4, (q.d || level) + (k >= 40 ? 1 : 0)));
      if (c && !lessonEcho(id, c)) { q = c; break; }
    }
  }
  /* 16.12 (enseignant : multiplications de relatifs après le tir à la corde) : séance « 🎬 Visualisation » : niveau parmi ceux qui ont
     des questions sur ce que montre l'animation (Engine.visuLevels), puis une forme conforme (Engine.visuFit), au hasard puis par graine.
     Dernier contrôle, après tous les remplacements (entrelacement, « Refaire », automatisme…). */
  if (session.visu && session.visu.id === id && q && !(redo && redo.parts)) { /* « Refaire » compris */
    const va = session.visu.anim, Lv = Engine.visuLevels(state, id, va);
    if (!Engine.visuFit(va, id, q) && Lv.length) {
      const lv = Lv.includes(q.d) ? q.d : Lv.reduce((a, b) => (Math.abs(b - (q.d || 1)) < Math.abs(a - (q.d || 1)) ? b : a));
      for (let k = 0; k < 40 && !Engine.visuFit(va, id, q); k++) q = Engine.make(state, id, lv);
      for (let s = 1; s <= 40 && !Engine.visuFit(va, id, q); s++) { const q2 = Engine.make(state, id, lv, s); if (Engine.visuFit(va, id, q2)) q = q2; }
    }
  }
  q.kind = kind;
  const ST = sessStep(session), nTxt = ST.pos + " sur " + ST.total;
  /* 04.12 (revue des élèves Claude, n° 6 : « Nouvelle notion · 2 sur 4 » → « 🧠 Révision · 2 sur 4 · nouvelles valeurs » pour
     la même question reprise : newNotion devient faux dès la première réponse) : la notion de la leçon garde « Nouvelle
     notion » pour toute la séance (question reprise, question rejouée juste après). */
  if (session.lessonShown === id && newNotion(id)) session.newLab = id;
  const fmtLab = session.fmt && FORMATS[session.fmt] ? (session.lessonShown === id && session.newLab === id /* 26.11 (lot) : seulement avec sa leçon (l'accueil annonçait « Révision ») */ ? "Nouvelle notion" : FORMATS[session.fmt].label) /* 26.11 : notion d'une année précédente jamais travaillée : pas « Nouvelle notion ». 26.11 soir (revue des élèves testeurs, n° 3 : « 1 sur 4 » seul) : la séance Révision garde son libellé, comme les autres formats ; il nomme la séance, pas la notion. */ : "";
  const qOpt = {
    track: sessionInfo().fmt || "seance", redo: !!redo,
    /* 26.11 (revue p4, n° 3 et 4 : reprises en chaîne, 3 fois la même erreur au carnet ; série d'automatismes de 6 créneaux
       devenue 7 questions) : pas de « À toi » sur une question déjà reprise (« nouvelles valeurs »), ni dans une série
       d'automatismes (une question par créneau) ; « Continuer » en bouton principal. */
    /* Élève en grande difficulté (Engine.struggling) : pas de reprise non plus (Kevin, Révision de 4 devenue 6 questions, 9:25) ;
       le pas à pas reste, et l'erreur va au carnet. */
    noRedo: !!redo || session.fmt === "auto" || Engine.struggling(state),
    mix: mixOn(), /* 16.12 : étiquette « 🧠 Révision » jusqu'à la réponse */
    sub: session.ctest ? session.ctest.label : "", /* revue p5, n° 11 : intitulé de l'objectif en texte normal sous l'en-tête */
    /* 25.11 (revue) : compteur qui compte aussi l'étape leçon ; « Nouvelle notion » (et non « Révision ») pour la question
       qui suit la leçon ou pour une notion encore jamais travaillée. */
    eyebrow: ((s) => s + (ST.total > 1 && !session.weekly ? `<span class="pbar" aria-hidden="true" data-done="${Math.round((Math.min(ST.pos, ST.total) / ST.total) * 100)}"><i style="width:${Math.round((Math.min(ST.pos - 1, ST.total) / ST.total) * 100)}%"></i></span>` /* 28.11 (animations) : data-done = largeur après la réponse (seanceBarDone) */ : ""))((session.carnet ? "À polir · " + nTxt : session.free ? SEANCE_LABEL + " · " + nTxt : session.dig ? "⛏️ La mine · creuser encore" /* 28.11 */ : session.weekly ? "⛏️ La mine · problème de la semaine" /* 27.11 */ : session.ctest ? "Me tester · " + nTxt /* 26.11 (revue p5, n° 11 : intitulé en majuscules sur 4 lignes à 360 px) : intitulé en dessous (sub) */ : session.prep ? "Révision de l'évaluation · " + nTxt : ST.total === 1 ? (fmtLab || "Question du jour") : (fmtLab ? fmtLab + " · " : "") + nTxt) + (kind && KIND_LABEL[kind] && !(session.fmt && FORMATS[session.fmt] && FORMATS[session.fmt].slots.every((x) => x.replace(/\d+$/, "") === kind)) ? " · " + KIND_LABEL[kind] : "") + (ns && !session.prep && kind !== "cause" && !Engine.isRecent(state, id) ? " · 🔙 Rappel" : "") + (redo || (session.replayQ && session.replayAt === session.i) ? " · nouvelles valeurs" : "")),
    /* 26.11 : pas à pas réussi jusqu'au bout (étapes toutes justes) : moitié de la perte de Mathélo rendue, +1 point de
       l'année (dans le plafond du jour), et le bilan le dit. Rien si une étape est fausse, ni en « Refaire ». */
    onGuided: (delta) => {
      if (redo || session.weekly) return;
      const back = Engine.eloRefund(state, delta), yp = ypAdd(state, 1);
      session.ypg = (session.ypg || 0) + yp; session.rebuilt = (session.rebuilt || 0) + 1; save();
      if (back || yp) toast("🪜 Tu as reconstruit la solution" + (yp ? " : +1 pépite" : "") + "." /* 28.11 : « point de l'année » → pépite */);
    },
    onDone: (res) => {
      const sc = Engine.record(state, id, q.d, res.tries, res.solved, res.partial, q); /* 29.11 : q = forme de la question (règle de maîtrise) */
      // Carnet d'erreurs (20.11) : séance « carnet » → progression ; ailleurs, une question ratée y entre.
      if (kind === "cause") { if (!redo) (state.carnet || []).forEach((x) => { if (x.ck === parts[3]) x.cq = 1; }); } /* 16.12 (pilote 3) : question éclair, sans effet sur À polir */
      else if ((session.carnet || kind === "carnet") && !redo) { const r = carnetResult(id, q.d, res.solved && res.tries === 1); if (r === "efface") { session.fixedN = (session.fixedN || 0) + 1; session.ypg = (session.ypg || 0) + ypAdd(state, YP.carnet); toast("✨ Polie ! Une pépite de plus ✓", 2200, "shine"); } else if (r === "encore") toast("✨ 1 réussite sur 2 : encore une, du premier coup, et elle est polie.", 4000); else if (r === "rate") toast("✨ Pas encore polie : il faut " + carnetRule() + ".", 4000); } /* 28.11 : messages du carnet d'erreurs → « À polir » */
      else if (!res.solved && !q.parts && !session.weekly && carnetAdd(id, q.d, q.code, res.diag, res.ans, res.ck) && (session.carnetNew = [...(session.carnetNew || []), id])) toast("✨ Pépite brute : rangée dans « À polir », tu pourras la refaire.");
      /* 27.11 (n° 28) : élève en grande difficulté : une réussite du premier coup en séance efface les erreurs de la notion */
      /* 04.12 (revue des élèves Claude, n° 3 : pépite « polie » par la question rejouée juste après l'erreur, puis ratée de
         nouveau) : ni la reprise (« nouvelles valeurs ») ni la question rejouée, ni une erreur rangée pendant cette séance. */
      else if (res.solved && res.tries === 1 && !q.parts && !session.weekly && !redo && !(session.replayQ && session.replayAt === session.i) && !(session.carnetNew || []).includes(id)) { const k = carnetSessionOk(id, q.d); if (k) { session.fixedN = (session.fixedN || 0) + k; session.ypg = (session.ypg || 0) + ypAdd(state, YP.carnet * k); toast("✨ Polie ! " + (k > 1 ? k + " pépites polies" : "Une pépite de plus") + " ✓", 2200, "shine"); } }
      /* 27.11 (décision de l'enseignant, n° 27) : rejouer au lieu d'ajouter (Engine.replayNext) : élève en grande difficulté,
         question pas réussie du premier coup → la suivante prévue devient la même notion, d'autres nombres, un niveau en
         dessous ; une fois par séance ; le total « n sur N » ne change pas. Elle passe avant la remédiation et l'allègement. */
      const replay = !redo && !session.replayUsed && !session.weekly && !session.prep && !session.carnet && !session.ctest && session.fmt !== "auto" && !q.parts && !(res.solved && res.tries === 1)
        && Engine.replayNext(state, session.plan, session.i, id, q.d, kind, session);
      if (replay) { session.replayWas = session.plan[session.i + 1]; session.plan[session.i + 1] = replay; session.replayUsed = true; session.replayAt = session.i + 1; session.replayQ = { q: q.q, ctx: q.ctx, d: q.d }; }
      // Deux échecs de suite : on glisse juste après une question sur une notion de base (une fois par notion et par séance).
      if (!replay && !session.weekly && !session.prep && !session.carnet && sc < 0.5) {
        session.remed = session.remed || new Set();
        /* 26.11 : la notion de base prend la place de la question suivante (le total « n sur N » ne change pas) */
        const p = !session.remed.has(id) && !session.visu /* 16.12 : la séance Visualisation reste sur sa notion */ && session.i + 1 < session.plan.length && Engine.remediation(state, id);
        if (p) { session.remed.add(id); session.plan[session.i + 1] = p + "|1|rem"; }
      }
      /* 26.11 (adaptivité, tools/archive/adaptivite_26-11.md) : deux échecs de suite dans la séance → la question suivante est plus
         facile (Engine.easeNext), jamais plus dure ; le total « n sur N » ne change pas. Décision de l'enseignant (26.11,
         n° 2) : une question allégée par séance au plus (session.easeUsed). */
      if (!redo) session.failRun = res.solved && res.tries === 1 ? 0 : (session.failRun || 0) + 1;
      if (!redo && !replay && !session.easeUsed && !session.weekly && !session.prep && !session.carnet && !session.ctest && session.failRun >= 2 && session.i + 1 < session.plan.length) { const e2 = Engine.easeNext(state, session.plan, session.i, id, q.d); if (e2 && !(session.visu && e2.split("|")[0] !== session.visu.id)) { session.plan[session.i + 1] = e2; session.easeUsed = true; } }
      /* 25.11 soir (revue d'un testeur) : « Refaire » ne rapporte plus de Mathélo (on pouvait monter son score en répétant) ;
         « Je ne sais pas » compte à 40 % (−38 décourageait d'avouer qu'on ne sait pas, plus que le gain d'une bonne réponse). */
      const w = redo ? 0 : res.dontKnow ? 0.4 : 1; /* 40 % validé par l'enseignant le 25.11 */
      res.delta = w ? Engine.updateElo(state, id, q.d, sc, w) : 0;
      /* 25.11 : points de l'année (grades) ; rien en « Refaire » ; problème de la semaine réussi : bonus hors plafond. */
      session.ypg = (session.ypg || 0) + ypAdd(state, ypPoints(q.d, res, !!redo));
      if (session.weekly && res.solved && !redo) { const wb = ypAdd(state, YP.weekly, "w"); session.ypg += wb; session.wkBonus = wb ? "ok" : "deja"; } /* 30.11 : bilan explicite */
      session.score += sc; session.answered++; if (!res.dontKnow) session.tried = (session.tried || 0) + 1; session.ids.add(id); if (res.solved) session.solvedN = (session.solvedN || 0) + 1; /* 27.11 : bilan des réussites (n° 31) */ if (res.solved && res.tries === 1) session.firstN = (session.firstN || 0) + 1; /* 29.11 : réussites du premier coup (titre du bilan) */
      if (res.parts) { session.parts = [(session.parts ? session.parts[0] : 0) + res.parts[0], (session.parts ? session.parts[1] : 0) + res.parts[1]]; session.nP = (session.nP || 0) + 1; } /* 26.11 soir : bilan d'un problème en parties */
      session.res = session.res || {}; const rr = (session.res[id] = session.res[id] || { n: 0, ok: 0 }); rr.n++; if (res.solved) rr.ok++;
      const fil0 = (state.streak && state.streak.count) || 0; /* 28.11 (animations, n° 4) : filon qui augmente → flamme qui grossit (bilan, en-tête) */
      if (session.dig && !redo) Engine.digNote(state, session.dig); /* 28.11 : problème creusé, fini */
      if (!session.dig /* 28.11 : hors séance, ni filon ni séance du jour */ && Engine.finishDay(state, 1, sc, !res.dontKnow || res.tries > 0 /* 08.12 : essai fait avant « Je ne sais pas » = compte */) === "joker") toast("🛡️ Joker de filon utilisé : ton filon continue !"); save();
      if (((state.streak && state.streak.count) || 0) > fil0) { session.filonUp = true; flameChip = true; }
      return res.delta;
    },
    onNext: (wantRedo) => {
      /* 27.11 (n° 27) : l'élève a choisi « Refaire » : c'est sa reprise ; la question rejouée prévue rend sa place (pas deux reprises du même raté) */
      if (wantRedo && !redo && session.replayQ && session.replayAt === session.i + 1) { session.plan[session.i + 1] = session.replayWas; session.replayQ = null; }
      if (wantRedo) return nextQuestion(q); session.i++; nextQuestion(); },
    // « Pas encore vu en classe » : pas en préparation de test (l'élève a choisi ses notions) ni pour le problème de la semaine.
    onNotYet: session.weekly || session.dig || session.prep || session.carnet ? null : () => { Engine.notYet(state, id); save(); toast("Noté : cette notion reviendra dans quelques semaines."); session.i++; nextQuestion(); },
    // « Trop facile » : au plus 3 par séance, pas en préparation de test ni pour le problème de la semaine.
    onEasy: session.weekly || session.dig || session.carnet || (session.skips || 0) >= 3 ? null : () => {
      session.skips = (session.skips || 0) + 1;
      const r = Engine.tooEasy(state, id, q.d, kind);
      vote(q.code, "facile");
      session.ids.add(id);
      if (r.next && !redo) session.plan[session.i] = r.next; else session.i++;
      save();
      toast(r.next ? "Noté : on monte d'un cran." : "Noté, on passe à la suite.");
      nextQuestion();
    },
  };
  /* 30.11 (file n° 6, décision de l'enseignant du 28.11) : exemples résolus en 3 paliers (Engine.exampleStep) : élève faible,
     notion nouvelle ou ratée → exemple jumeau résolu (palier 1) ou à finir (palier 2) AVANT la question ; palier suivant
     selon la réponse (Engine.exampleResult). « 📖 Voir un exemple » dans la question pour tous, sauf en test. */
  const exCtx = { kind, fmt: session.fmt, weekly: !!session.weekly, ctest: !!session.ctest, prep: !!session.prep, redo: !!redo, shown: session.exN || 0, lessonShown: session.lessonShown, replay: !redo && session.replayAt === session.i && !!session.replayQ };
  let exStep = Engine.exampleStep(state, id, q, exCtx);
  const twin = exStep ? Engine.exampleTwin(state, id, q) : null;
  if (!twin) exStep = 0; else if (exStep === 2 && !Engine.exampleCut(twin)) exStep = 1; /* réponse non repérable dans les étapes : exemple résolu */
  if (!exCtx.weekly && !exCtx.ctest && !exCtx.prep && !q.parts && q.sol) qOpt.example = () => Engine.exampleTwin(state, id, q);
  const od = qOpt.onDone;
  qOpt.onDone = (res) => { const r = od(res); Engine.exampleResult(state, id, exStep, !!(res.solved && res.tries === 1), exCtx); save(); return r; };
  if (exStep) { session.exN = (session.exN || 0) + 1; qOpt.sub = "À toi, avec d'autres nombres."; qOpt.exStep = exStep; return screenExample(twin, exStep, qOpt.eyebrow, () => renderQuestion(q, qOpt)); }
  renderQuestion(q, qOpt);
}

// Clavier mathématique partagé : écrit dans le champ actif.
// Clavier 7 colonnes : y et = ajoutés (13.11) ; 0 et ⌨ prennent deux cases.
const KEYS = ["7", "8", "9", "/", "(", ")", "⌫", "4", "5", "6", "*", "^", "√", "π", "1", "2", "3", "-", "x", "y", "=", "0", ",", "+", ";", "⌨"];
// Réponse exacte non décimale sans arrondi demandé (audit 13.11) : on le dit à l'élève, sauf si l'énoncé le précise déjà.
/* 26.11 : écriture décimale finie (8 décimales au plus), y compris les très petits nombres (3,2 · 10⁻⁷ comptait comme non fini) */
/* 28.11 : 15 chiffres significatifs (12 faisaient passer 400π ≈ 1256,637… ou 8√5 pour des décimaux finis : touches π / √ absentes) */
const isTerm = (v) => { const m = String(+(+v).toPrecision(15)).match(/^-?\d+(?:\.(\d+))?(?:e([+-]\d+))?$/); return !!m && (m[1] || "").length - (+m[2] || 0) <= 8; };
function exactNote(spec, text) {
  if (!spec) return "";
  const t = text || "", notes = [];
  // Consigne de saisie quand l'énoncé ne la donne pas (audit 13.11).
  if (spec.kind === "set" && !/« ; »|sépare/i.test(t)) notes.push("Plusieurs solutions : sépare-les par « ; ».");
  /* 25.11 : dire partout comment écrire « pas de solution » (sur toutes les listes de solutions, pour ne rien trahir). */
  if ((spec.kind === "set" || spec.kind === "solset") && !/∅/.test(t) && !notes.some((n) => /∅/.test(n))) notes.push(/aucune/i.test(t) ? "« aucune » : touche ∅ du clavier." : "Pas de solution : touche ∅ (ou écris « aucune »).");
  if (spec.kind === "solset" && !/intervalle|« x|aucune|∅/i.test(t)) notes.push(notes.some((n) => /∅/.test(n)) /* 26.11 (revue p6, n° 14 : consigne ∅ en double) */ ? "Réponds avec des intervalles (par exemple ]-∞ ; 2] ∪ [5 ; +∞[) ou « x ≥ 3 »." : "Réponds avec des intervalles (par exemple ]-∞ ; 2] ∪ [5 ; +∞[), « x ≥ 3 », ou ∅ (« aucune ») s'il n'y a pas de solution.");
  // Commentaire testeur du 20.11 (« comment on tape infini ? ») : la touche ∞ existait, mais rien ne la signalait.
  if (spec.kind === "solset" && spec.ivs.some(([lo, , hi]) => !isFinite(lo) || !isFinite(hi))) notes.push("Infini : touche ∞ du clavier de l'app (−∞ : touche − puis ∞), ou tape « inf ».");
  /* 26.11 (revue d'un testeur) : jamais pour la notation scientifique (valeur comme 3,2 · 10⁻⁷, pas une fraction ni une racine) */
  if (!spec.round && !spec.plain && !spec.sci && !spec.pow && !/exact|fraction|arrondi|au centième|au dixième|notation scientifique|puissance de 10/i.test(t)) {
    const vals = spec.kind === "value" ? [spec.value] : spec.kind === "set" || spec.kind === "pair" ? spec.values : [];
    if (vals.some((v) => isFinite(v) && !isTerm(v))) notes.push(vals.some((v) => isFinite(v) && !isTerm(v) && niceQ(v / Math.PI)) ? "Réponse exacte attendue (avec la touche π), pas d'arrondi." : "Réponse exacte attendue : fraction ou racine, pas d'arrondi.");
  }
  return notes.join(" ");
}
// Clavier « intervalles » (13.11) : domaines, inéquations, ensembles de solutions. « | » = place du curseur après insertion.
const SET_KEYS = ["7", "8", "9", "-", "+", "/", "⌫", "4", "5", "6", "[", "]", ";", "∞", "1", "2", "3", "x", "<", ">", "∪",
  "0", ",", "≤", "≥", "≠", "=", "ℝ \\ {|}", "ℝ", "∅", "√", "⌨"];
const KEY_LABEL = { "sin(|)": "sin", "cos(|)": "cos", "tan(|)": "tan", "sin⁻¹(|)": "sin<sup>−1</sup>", "cos⁻¹(|)": "cos<sup>−1</sup>", "tan⁻¹(|)": "tan<sup>−1</sup>", "*": "×", "ℝ \\ {|}": "ℝ∖{ }", "ln(|)": "ln", "e^(|)": "e<sup>x</sup>", "log(|)": "log", "10^(|)": "10<sup>x</sup>" };
// 21.11 (amélioration UX 4) : « / » et « ⌨ » n'étaient pas compris ; petite légende sous ces touches, nom complet au survol et pour les lecteurs d'écran.
const KEY_SUB = { "/": "fraction", "⌨": "clavier", "^": "puissance" };
const KEY_NAME = { "sin(|)": "sinus d'un angle en degrés", "cos(|)": "cosinus d'un angle en degrés", "tan(|)": "tangente d'un angle en degrés", "sin⁻¹(|)": "angle dont on connaît le sinus, en degrés", "cos⁻¹(|)": "angle dont on connaît le cosinus, en degrés", "tan⁻¹(|)": "angle dont on connaît la tangente, en degrés", "ln(|)": "logarithme naturel", "e^(|)": "exponentielle", "log(|)": "logarithme de base 10", "10^(|)": "puissance de 10", "∛": "racine cubique", "/": "barre de fraction", "⌨": "afficher le clavier du téléphone", "^": "puissance", "⌫": "effacer", "%": "pour cent", "√": "racine carrée", "*": "fois", ";": "séparer deux réponses", "∪": "union", "∞": "infini", "∅": "aucune solution",
  /* 27.11 (accessibilité) : nom lu par les lecteurs d'écran pour chaque touche-symbole (tests/a11y.html) */
  "-": "moins", "+": "plus", "(": "parenthèse ouvrante", ")": "parenthèse fermante", "[": "crochet ouvrant", "]": "crochet fermant", "<": "plus petit que", ">": "plus grand que",
  "≤": "plus petit ou égal", "≥": "plus grand ou égal", "≠": "différent de", "=": "égal", "π": "pi", "ℝ": "ensemble des réels", "ℝ \\ {|}": "réels privés de", ",": "virgule" };
/* 06.12 nuit (enseignant : « sous ^, puissance est coupé ») : version courte du sous-titre pour le clavier à 7 colonnes des petits écrans (CSS .ks-c) */
const KEY_SUB_C = { "^": "puiss." };
const keyIn = (k) => (KEY_LABEL[k] || k) + (KEY_SUB[k] ? `<small class="k-sub">${KEY_SUB_C[k] ? `<span class="ks-l">${KEY_SUB[k]}</span><span class="ks-c">${KEY_SUB_C[k]}</span>` : KEY_SUB[k]}</small>` : "");
const keyAttr = (k) => { const n = KEY_NAME[k] && (isFR() ? frWords(KEY_NAME[k]) : KEY_NAME[k]); return n ? ` title="${n}" aria-label="${n}"` : ""; }; /* 07.12 : « logarithme népérien » en France */
const keyBtn = (k, narrowKb) => `<button type="button" class="${/^[\d,]$/.test(k) ? "" : "k-op"}${k === "0" || (k === "⌨" && !narrowKb) || k === "ℝ \\ {|}" ? " k-wide" : ""}" data-k="${esc(k)}"${keyAttr(k)}>${keyIn(k)}</button>`;
const isSetSpec = (spec) => !!spec && (spec.kind === "solset" || spec.kind === "ineq");
// Clavier « résultat » (14.11) : chiffres seulement, pas de calculatrice ; √ si la réponse exacte en a besoin.
// 19.11 (urgent, testeur) : touche π quand la réponse exacte est un multiple simple de π (volumes « en fonction de π »).
const niceQ = (x) => { if (!isFinite(x) || Math.abs(x) < 1e-3) return false; for (let d = 1; d <= 12; d++) if (Math.round(x * d) !== 0 && Math.abs(x * d - Math.round(x * d)) < 1e-6) return true; return false; };
/* 28.11 (commentaire de l'auteur sur racprop-4-7 c) : pas de touche √ pour 8√5) : 8√5 = 17,888543819998… arrondi à 12 chiffres
   = 17,88854382 (8 décimales) passait pour un décimal fini (isTerm) → touche √ retirée. Racine ou π attendus : jamais ce test. */
const exactKeys = (spec) => { const v = spec.value; if (!isFinite(v) || (!spec.radical && !spec.pi && isTerm(v))) return []; if (!spec.radical && !spec.pi && niceQ(v)) return []; /* fraction : chiffres et / suffisent */ const pi = spec.pi || niceQ(v / Math.PI), root = spec.radical || !pi; return [...(root ? ["√"] : []), ...(pi ? ["π"] : [])]; };
const numKeys = (spec) => { const ex = exactKeys(spec).concat(spec.pow ? ["^"] : [], spec.pctOk || spec.pctIn ? ["%"] : []); /* 01.12 : % (probabilités) ; 09.12 : aussi pctIn */ /* 25.11 : ^ si la consigne demande une puissance */ return ["7", "8", "9", "⌫", "4", "5", "6", "-", "1", "2", "3", "/", "0", ",", ...ex, "⌨"]
  .map((k) => `<button type="button" class="${/^[\d,]$/.test(k) ? "" : "k-op"}${k === "0" && !ex.length ? " k-wide" : ""}" data-k="${esc(k)}"${keyAttr(k)}>${keyIn(k)}</button>`).join(""); };
// Lettres du clavier (15.11) : celles de l'expression attendue (a, b, n…) remplacent x et y ; une 3e lettre prend la place de « = ».
/* 13.12 (commentaire de l'auteur formule-2-ezi1mh : « sur le pad, m est en minuscule. remplacer M dans la formule ? ») : l'analyseur
   rend les lettres en minuscules (il lit « 2M − a » comme « 2m − a ») ; une touche de lettre prend la casse de la question en cours
   (KP_TXT, posé par renderQuestion) quand ses formules n'écrivent cette lettre qu'en majuscule (M = (a + b) ÷ 2, P = R · I²). */
let KP_TXT = "";
const keyCase = (v) => { if (!/^[a-z]$/.test(v)) return v; const m = (KP_TXT.match(/\\\(.*?\\\)/g) || []).join(" ").replace(/\\[a-zA-Z]+/g, " "), has = (c) => new RegExp("(^|[^A-Za-z])" + c + "(?![A-Za-z])").test(m);
  return has(v.toUpperCase()) && !has(v) ? v.toUpperCase() : v; };
/* 16.12 (commentaire de l'auteur formule-2 : « on peut pas écrire t ») : « exprime t en fonction… (Écris par exemple « t = … ») » :
   la lettre isolée n'est pas dans la réponse (d/v), donc pas sur le pavé. Elle est ajoutée (place de « ; », « = » gardé). */
const keyTarget = () => { const m = KP_TXT.match(/Écris par exemple « ?\\?\(?\s*([A-Za-z])\s*\\?\)?\s*= …/) || KP_TXT.match(/[Ee]xprime \\\(([A-Za-z])\\\) en fonction/); return m ? keyCase(m[1]) : null; };
const keyLetters = (spec) => { let L = []; try { if (spec && spec.kind === "expr") L = [...Expr.vars(Expr.parse(spec.expr))].sort().map(keyCase); } catch (e) {} const T = spec && spec.kind === "expr" ? keyTarget() : null, addT = (k) => { if (T && !k.includes(T) && !L[3]) k[k.indexOf(";")] = T; return k; }; if (!L.length || (L.length <= 2 && L.every((v) => v === "x" || v === "y"))) return addT(KEYS.slice()); const k = KEYS.slice(); k[k.indexOf("x")] = L[0]; k[k.indexOf("y")] = L[1] || (L[0] === "x" ? "y" : "x"); if (L[2]) k[k.indexOf("=")] = L[2]; if (L[3]) k[k.indexOf(";")] = L[3]; /* 13.12 : 4e lettre (Q = m·c·(f − i), pV = nRT) à la place de « ; » */ return addT(k); };
/* 25.11 (commentaire de l'enseignant : « comment j'écris aucune ? ») : touche ∅ sur le clavier des listes de solutions
   (kind "set", classe k-list) ; « ⌨ » y prend une seule case pour lui faire place. */
/* 26.11 (chantier « ergonomie de la question », revue d'un testeur : clavier trop chargé) : une réponse NOMBRE dont le calcul
   tapé est permis (spec.value sans final) a un clavier de calcul sans lettres ni « = » ni « ; » (classe k-calc, 6 colonnes) ;
   x, y, =, ; restent pour les expressions, les listes de solutions, les couples (et les intervalles). Test : tests/ergo.html. */
const CALC_KEYS = ["7", "8", "9", "/", "(", ")", "4", "5", "6", "*", "^", "⌫", "1", "2", "3", "-", "√", "π", "0", ",", "+", "⌨"];
const isCalcSpec = (spec) => !!spec && spec.kind === "value" && !spec.final;
/* 27.11 (petit défaut noté : pavé complet pour une question à choix numérotés) : touches 1 à n (q.choix) et ⌫ seulement. */
const choixKeys = (n, z) => [...Array(n).keys()].map((i) => String(z ? i : i + 1)).concat(["⌫"]).map((k) => `<button type="button" class="${k === "⌫" ? "k-op" : ""}" data-k="${k}"${keyAttr(k)}>${keyIn(k)}</button>`).join("");
/* 08.12 (commentaire de l'auteur sur cur-pise, 4e Collège : « ajouter des touches cos, sin etc. ») : calcul tapé permis dans une
   question de trigonométrie en degrés (spec.trigKeys, Engine.finalize ; trésors cachés qui utilisent la trigonométrie) : une
   rangée sin, cos, tan, sin⁻¹, cos⁻¹, tan⁻¹ en tête du pavé de calcul ; angles en degrés (Expr.parse, o.deg). */
const TRIG_KEYS = ["sin(|)", "cos(|)", "tan(|)", "sin⁻¹(|)", "cos⁻¹(|)", "tan⁻¹(|)"];
const keysFor = (spec) => (spec && spec.trigKeys && isCalcSpec(spec) && !spec.choix ? TRIG_KEYS.map((k) => keyBtn(k, true).replace('class="k-op', 'class="k-op k-trig')).join("") : "")
  + keysCalc(spec);
const keysCalc = (spec) => (spec && spec.choix ? choixKeys(spec.choix, spec.choix0) : spec && spec.final ? numKeys(spec) : isSetSpec(spec) ? SET_KEYS.map((k) => keyBtn(k)).join("")
  : isCalcSpec(spec) ? (spec.lnKeys || spec.logKeys ? CALC_KEYS.slice(0, -1).map((k) => (spec.lnKeys && spec.logKeys && k === "π" ? "e^(|)" : k)).concat(spec.lnKeys && spec.logKeys ? ["ln(|)", "log(|)", "⌨"] : spec.logKeys ? ["log(|)", "10^(|)", "⌨"] : ["ln(|)", "e^(|)", "⌨"]).map((k) => keyBtn(k, true).replace(" k-wide", "")) /* 02.12 : log et 10ˣ (logKeys) ; ln et log ensemble : eˣ à la place de π */ /* 01.12 : ln et eˣ (Engine.finalize, lnKeys) dans la dernière rangée : 0 , + ln eˣ ⌨ */ : spec.pctOk ? CALC_KEYS.slice(0, -1).concat(["%", "⌨"]).map((k) => keyBtn(k, true)) /* 01.12 : touche % (probabilités, spec.pctOk) : 0 , + % ⌨ */ : CALC_KEYS.map((k) => keyBtn(k))).join("")
  : spec && spec.kind === "set" ? keyLetters(spec).flatMap((k) => (k === "⌨" ? ["∅", k] : [k])).map((k) => keyBtn(k, true)).join("") : cubeKeys(spec, keyLetters(spec)).map((k) => (spec && spec.lnKeys ? { "π": "e^(|)", "y": "ln(|)" }[k] || k : spec && spec.logKeys ? { "π": "10^(|)", "y": "log(|)" }[k] || k : k))
    /* 15.12 (commentaire de l'auteur primitives-1-kc1 : « pas de touche sin ») : expression attendue avec sin, cos, tan (spec.fnTrig, Engine.finalize) :
       sin, cos à la place de « = » et « ; », tan à la place de y (si y n'est pas déjà ln ou log) ; fonctions de x, en radians */
    .map((k) => (spec && spec.fnTrig ? { "=": "sin(|)", ";": "cos(|)", ...(spec.lnKeys || spec.logKeys ? {} : { "y": "tan(|)" }) }[k] || k : k))
    .map((k) => (spec && spec.fnTrig && /^(sin|cos|tan)\(/.test(k) ? keyBtn(k).replace('class="', 'class="k-trig ').replace(/ d'un angle en degrés/, "") : keyBtn(k))).join("")); /* 02.12 : expression avec ln ou e (lnKeys) : eˣ à la place de π, ln à la place de y */
/* 29.11 (décision de l'enseignant, lot Équations 1 : rayon d'une boule à partir du volume) : touche ∛ à la place de √ quand
   l'expression attendue est une racine cubique (Expr lit « ∛ » : fonction cbrt). */
function cubeKeys(spec, K) { return spec && spec.kind === "expr" && /\^\(1\/3\)|cbrt|∛/.test(String(spec.expr || "")) ? K.map((k) => (k === "√" ? "∛" : k)) : K; }
const kpKind = (spec) => (spec && spec.choix ? "k-choix" : spec && spec.final ? "k-num" : isSetSpec(spec) ? "k-set" : isCalcSpec(spec) ? "k-calc" : spec && spec.kind === "set" ? "k-list" : "");
const kpKey = (spec) => { const kind = kpKind(spec); return kind + (spec && spec.trigKeys && isCalcSpec(spec) ? "t" : "") + (spec && spec.fnTrig ? "f" : "") + (spec && spec.lnKeys ? "l" : "") + (spec && spec.logKeys ? "g" : "") + (spec && spec.pctOk ? "%" : "") + (spec && spec.choix ? spec.choix + (spec.choix0 ? "z" : "") : "") + (kind === "k-num" && exactKeys(spec).length ? "r" : "") + (kind === "k-num" && spec.pow ? "p" : ""); };
/* 30.11 (commentaire de l'auteur, volcone-2-91w : « comme dans la présentation du pavé, pour chaque question le symbole calcul accepté
   ou valeur exacte attendue ») : mode de saisie dit au-dessus du clavier, pour toute réponse numérique. */
const kpMode = (spec) => { if (!spec || spec.kind !== "value" || spec.choix) return "";
  const m = spec.final ? "🔢 Résultat seul (pas d'opérations)" : "🧮 Calcul accepté", x = spec.exact ? " · valeur exacte" : spec.trigKeys && !spec.final ? " · angles en degrés" : "";
  return `<p class="kp-mode small muted">${m}${x}</p>`; };
const keypadHtml = (spec) => { const kind = kpKind(spec); return `${kpMode(spec)}<div class="keypad${kind ? " " + kind : ""}" id="kp" data-kind="${kpKey(spec)}">${keysFor(spec)}</div>`; };
// Insère une touche dans le champ (avec « | » : place du curseur), ou efface.
function typeKey(inp, k) {
  const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? inp.value.length;
  if (k === "⌫") { const a = s === e ? Math.max(0, s - 1) : s; inp.value = inp.value.slice(0, a) + inp.value.slice(e); inp.setSelectionRange(a, a); return; }
  const at = k.indexOf("|"), t = k.replace("|", ""), c = s + (at >= 0 ? at : t.length);
  inp.value = inp.value.slice(0, s) + t + inp.value.slice(e); inp.setSelectionRange(c, c);
}
// Aperçu d'une réponse : ensemble (intervalles, ℝ \ {…}, x ≥ …) pour les questions d'ensemble, sinon calcul.
function previewHtml(v, spec) {
  if (isSetSpec(spec)) {
    const ivs = SolSet.parse(v).slice().sort((x, y) => x[0] - y[0]);
    // ℝ privé de points : ]-∞ ; a[ ∪ ]a ; b[ ∪ … ∪ ]z ; +∞[
    const holes = ivs.length && ivs[0][0] === -Infinity && ivs[ivs.length - 1][2] === Infinity && ivs.every((x, i) => !x[1] && !x[3] && (i === 0 || x[0] === ivs[i - 1][2])) ? ivs.slice(1).map((x) => x[0]) : null;
    const nt = (x) => SolSet.show([[x, true, x, true]]).replace(/^\\\{|\\\}$/g, "");
    return "\\(S = " + (holes ? "\\mathbb{R}" + (holes.length ? " \\setminus \\{" + holes.map(nt).join(" ; ") + "\\}" : "") : SolSet.show(ivs)) + "\\)";
  }
  /* 25.11 : liste de solutions vide (∅, « aucune », { }) */
  if (spec && spec.kind === "set" && NONE_RE.test(v)) return "\\(S = \\varnothing\\)";
  const t = Expr.parse(spec && spec.kind === "set" ? setInput(v) : v, spec && spec.trigKeys ? { deg: true } : undefined), val = Expr.vars(t).size || t.t === "list" ? "" : Expr.evaluate(t);
  /* 25.11 soir (revue d'un testeur) : pas de « ≈ 20 » sous un simple nombre. */
  const plain = /^-?\d+([.,]\d+)?$/.test(v.replace(/\s|'/g, ""));
  return "\\(" + Expr.tex(t) + "\\)" + (val !== "" && isFinite(val) && !plain && !(spec && (spec.final || spec.sci || spec.arr)) /* 16.12 : arrondi exigé (spec.arr) : l'aperçu ne donne pas la réponse */ ? `<span class="val">≈ ${String(+val.toPrecision(8)).replace(".", ",")}</span>` : "");
}
function previewOf(inp, prev, spec) {
  const v = inp.value.trim();
  if (!v) { prev.innerHTML = ""; return; }
  /* 26.11 soir (enseignant, sur téléphone : « si on répond 12, on a l'impression qu'il apparaît une fois de trop ») : un
     simple nombre n'a pas besoin d'aperçu ; l'aperçu reste pour un calcul (3*7/4), une fraction, une puissance, une lettre. */
  if (/^-?\d+([.,]\d+)?$/.test(v.replace(/\s|'/g, "")) && !isSetSpec(spec)) { prev.innerHTML = ""; return; }
  try { prev.innerHTML = previewHtml(v, spec); typeset(prev); } catch (e) { prev.innerHTML = `<span class="err">${esc(e.message)}</span>`; }
}
/* 25.11 soir (revue d'un testeur : « le pavé se décale à l'affichage, mon premier clic est tombé sur la mauvaise touche ») :
   l'énoncé se met en page (formules, figure) après l'affichage du clavier, qui glisse. On surveille la position du clavier
   pendant ses premières secondes ; un toucher qui arrive moins de 350 ms après un déplacement visait une autre touche :
   il est ignoré. */
const KP_GUARD = { moved: 0 };
window.addEventListener("scroll", () => { if (app.querySelector("#kp")) KP_GUARD.moved = performance.now(); }, { passive: true });
function kpWatch() {
  const kp = app.querySelector("#kp"); if (!kp || !window.requestAnimationFrame) return;
  /* Position À L'ÉCRAN (le défilement automatique au toucher d'un champ déplace aussi le clavier sous le doigt). */
  let y = kp.getBoundingClientRect().top, t0 = performance.now();
  const tick = () => {
    if (!kp.isConnected || performance.now() - t0 > 4000) return;
    const y2 = kp.getBoundingClientRect().top;
    if (Math.abs(y2 - y) > 2) { KP_GUARD.moved = performance.now(); y = y2; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function bindKeypad(getInput, after) {
  let mode = window.matchMedia("(pointer: fine)").matches ? "text" : "none";
  app.querySelectorAll("input.ans").forEach((i) => i.setAttribute("inputmode", mode));
  KP_GUARD.moved = 0; kpWatch();
  app.querySelectorAll("#kp button").forEach((b) => (b.onclick = (e) => {
    const inp = getInput(), k = b.dataset.k;
    if (!inp || inp.disabled) return;
    if (e && e.isTrusted && KP_GUARD.moved && performance.now() - KP_GUARD.moved < 350) return; /* vrais touchers seulement */
    if (k === "⌨") { mode = mode === "none" ? "text" : "none"; app.querySelectorAll("input.ans").forEach((i) => i.setAttribute("inputmode", mode)); inp.blur(); inp.focus(); return; }
    typeKey(inp, k);
    after(inp);
  }));
}

// Indice après une erreur (24.11, audit ergonomie) : sur un téléphone, il s'affichait sous le clavier et les boutons,
// hors de l'écran ; l'élève ne voyait pas « Pas encore. Réessaie ! ». On défile juste assez pour le montrer.
function fbInView(el, ms = 60) {
  setTimeout(() => { if (!el || !el.isConnected) return; const r = el.getBoundingClientRect(); if (r.height && r.bottom > innerHeight - qbarH()) el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, ms);
}
// Champ de réponse toujours visible au clavier de l'app (24.11, revue d'un testeur, écran 360 × 640) : au toucher du champ,
// on montre d'un coup le champ, le clavier et « Vérifier » s'ils tiennent dans l'écran ; à chaque touche, le champ revient
// à l'écran s'il en était sorti (défilement pendant la saisie).
function ansInView(inp, all) {
  if (!inp || !inp.isConnected) return;
  const vh = (window.visualViewport ? visualViewport.height : innerHeight) - qbarH(), r = inp.getBoundingClientRect(); /* 26.11 : barre d'action fixe en bas */
  if (all && imOf(inp) === "none") {
    const box = inp.closest(".answer"), b = box ? box.getBoundingClientRect() : r;
    /* 26.11 soir (constat de l'enseignant sur téléphone : dernière ligne du pavé cachée par la barre « Vérifier ») : on
       remonte autant que possible pour montrer tout le pavé, sans faire sortir le champ par le haut. */
    const rc0 = document.getElementById("qrecap"), top0 = rc0 && !rc0.hidden ? rc0.getBoundingClientRect().bottom : 0;
    if (b.bottom > vh - 4) { const d = Math.min(b.bottom - vh + 12, r.top - top0 - 8); if (d > 4) { window.scrollBy({ top: d, behavior: "smooth" }); return; } }
  }
  const rc = document.getElementById("qrecap"), top = rc && !rc.hidden ? rc.getBoundingClientRect().bottom : 0; /* rappel d'énoncé collé en haut */
  if (r.top < top + 4) window.scrollBy({ top: r.top - top - 12, behavior: "smooth" });
  else if (r.bottom > vh - 4) inp.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
const imOf = (inp) => inp.getAttribute("inputmode") || "text";
// Clavier du téléphone ouvert (⌨, ou appareil sans clavier de l'app) : la fenêtre visible rétrécit ; si le champ de
// réponse passe dessous, on le recentre (24.11, revue d'un testeur, écran 360 × 640).
if (window.visualViewport) visualViewport.addEventListener("resize", () => {
  const a = document.activeElement;
  if (!a || !a.matches || !a.matches("input.ans, input#ans, textarea")) return;
  const r = a.getBoundingClientRect(), vh = visualViewport.height - qbarH();
  if (r.bottom > vh - 8 || r.top < 0) a.scrollIntoView({ block: "center", behavior: "smooth" });
});
// Corrigé progressif (24.11) : étapes de splitSol dévoilées une à une sous un bouton « Voir l'étape suivante ».
// onStep(k) est appelé avant d'afficher l'étape k (0 = affichée d'office) ; onEnd quand tout est affiché.
function solStepper(box, btn, steps, onStep, onEnd) {
  let k = 0;
  const show = () => {
    if (onStep) onStep(k);
    box.insertAdjacentHTML("beforeend", `<div class="gstep"><span class="small muted">Étape ${k + 1} sur ${steps.length}</span><div class="sol">${steps[k]}</div></div>`);
    typeset(box); k++;
    if (k < steps.length) { btn.textContent = "Voir l'étape suivante (" + (k + 1) + " sur " + steps.length + ")"; if (k > 1) fbInView(btn, 120); }
    else { btn.remove(); if (onEnd) onEnd(); }
  };
  btn.onclick = show; show(); btn.focus({ preventScroll: true });
}
// Problème en plusieurs parties (24.11, revue d'un testeur) : quand l'énoncé est sorti de l'écran (en bas, parties b, c…),
// un rappel compact sur deux lignes reste collé en haut ; le toucher le déplie (le toucher encore le replie).
function bindRecap() {
  const rc = document.getElementById("qrecap"), qt = app.querySelector(".qtext"), card = app.querySelector(".card");
  if (!rc || !qt || !card) return;
  const upd = () => {
    if (!rc.isConnected) { removeEventListener("scroll", onScroll); return; }
    const on = qt.getBoundingClientRect().bottom < 0 && card.getBoundingClientRect().bottom > 90;
    if (rc.hidden === !on) return;
    rc.hidden = !on; if (!on) { rc.classList.remove("open"); rc.setAttribute("aria-expanded", "false"); }
  };
  const onScroll = () => upd(); /* deux mesures par défilement : léger, et sûr même sans images (rAF) */
  addEventListener("scroll", onScroll, { passive: true });
  rc.onclick = () => { const o = !rc.classList.contains("open"); rc.classList.toggle("open", o); rc.setAttribute("aria-expanded", String(o)); };
}
/* 26.11 (chantier « ergonomie de la question », revue d'un testeur) : barre d'action fixe en bas de l'écran pendant une
   question ou un problème. À droite toujours le bouton principal, au même endroit : « Vérifier », puis « Continuer » (ou
   « Suivant ») après la correction ; à gauche « Je ne sais pas » (puis « Refaire… »). « Pas encore vu en classe » et
   « Trop facile ⏭ » sont rangés derrière « ⋯ » : un toucher égaré n'ouvre que ce petit menu. La place de la barre est
   réservée en bas de la page (#app:has(> .qbar), style.css), et qbarH() la retire de la hauteur utile des calculs de
   défilement (champ, clavier de l'app, indice) pour que rien ne passe dessous. */
const qbarHtml = (left, right, more) => `<div class="qbar" id="qbar"><div class="qbar-in"><div class="qbar-l">${more ? `<div class="qmore"><button type="button" class="btn-ghost qmore-b" id="qmore" aria-label="Autres choix : pas encore vu, trop facile" aria-haspopup="true" aria-expanded="false">⋯</button><div class="qmenu" id="qmenu" hidden>${more}</div></div>` : ""}${left}</div><div class="qbar-r">${right}</div></div></div>`;
function qbarSet(left, right) { const b = document.getElementById("qbar"); if (!b) return; b.querySelector(".qbar-l").innerHTML = left; b.querySelector(".qbar-r").innerHTML = right; }
const qbarH = () => { const b = document.getElementById("qbar"); return b && b.isConnected && b.getClientRects().length && getComputedStyle(b).position !== "static" ? b.getBoundingClientRect().height : 0; }; /* 27.11 : sur ordinateur, collée au bas de la colonne de réponse (sticky) */
const qmenuShow = (on) => { const m = document.getElementById("qmenu"), b = document.getElementById("qmore"); if (!m || !b) return; m.hidden = !on; b.setAttribute("aria-expanded", String(on)); };
function bindQmore() { const b = document.getElementById("qmore"); if (b) b.onclick = (e) => { e.stopPropagation(); qmenuShow(document.getElementById("qmenu").hidden); }; }
/* Plus rien dans le menu (les deux choix ne valent qu'avant le premier essai) : « ⋯ » disparaît. */
function qmoreTidy() { const m = app.querySelector(".qmore"); if (m && !m.querySelector("#notyet, #easy")) m.remove(); }
document.addEventListener("click", (e) => { if (e.target.closest && !e.target.closest(".qmore")) qmenuShow(false); });
/* Après une question : une seule icône 💬 discrète ; elle ouvre 👍 / 👎 et le commentaire (mêmes envois qu'avant :
   vote(code, …) et comment(code, …) ; identifiant de la question visible en mode auteur). */
const avisHtml = (code, lab, up, down) => `<div class="qfb"><span class="code" title="Code de la question">${code}</span><details class="cmt qfb-d"><summary aria-label="Ton avis : 👍, 👎 ou un commentaire" title="Ton avis sur cette question">💬</summary>
  <div class="vote"><span>${lab} <button data-v="up" aria-label="${up}">👍</button> <button data-v="down" aria-label="${down}">👎</button></span></div>
  <textarea class="cmt-t" maxlength="500" rows="3" placeholder="Un commentaire ? Une erreur, une consigne pas claire, une idée… (n'écris pas ton nom)" aria-label="Ton commentaire"></textarea>
  <div class="spread"><span class="small muted cmt-ok"></span><button class="small cmt-s">Envoyer</button></div></details></div>`;
// Problème en plusieurs parties : 3 essais, indices progressifs (outil, puis calcul), score partiel.
function renderProblem(q, opt) {
  const notion = NOTIONS.find((n) => n.id === q.id);
  const code = q.code;
  let tries = 0, finished = false, active = null, hintsShown = [];
  const ok = q.parts.map(() => false);
  /* 28.11 (commentaire de l'auteur sur racprop-4-pfo : « on ne peut pas arrêter et revenir à l'accueil ici ») : sortie comme
     dans les questions : « Terminer ici » (bilan) si la séance a déjà des réponses, sinon « ← Accueil » (mine pour le
     problème de la semaine / creusé). */
  const stopHtml = session && !opt.single ? sessStopHtml("pstop") : ""; /* 29.11 : sortie commune (sessStopHtml) */
  setTimeout(() => { const b = document.getElementById("pstop"); if (b) b.onclick = sessStop; }, 0);
  h(`<div class="spread">${brand}</div>${stopHtml}<div class="eyebrow">${opt.eyebrow}</div>
  <div class="card pop"><div class="qmeta"><span class="chip">Problème · ${nLabel(notion.id)}</span><span class="tag tag-feuille" title="question à chercher sur papier">📝 Sur ta feuille</span>${"" /* 13.12 (enseignant : « oui aussi sur les défis ») */}<span class="dots" title="difficulté"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span></div>
  <div class="qtext">${boldData(q.q)}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}
  ${scratchHtml()}
  ${lessonDetails(q.id, q)}
  ${q.aid ? `<p class="small aid-plan">🪜 ${escT(q.aid.plan)}</p>` /* 28.11 : aide des élèves faibles (Engine.weeklyAid) */ : ""}
  ${q.parts.map((p, i) => `<div class="answer part" data-i="${i}"><label for="p${i}"><b>${p.label}</b>${exactNote(p.spec, p.label) ? ` <span class="small muted">${p.spec.kind === "set" ? "(« ; » entre les solutions, ∅ s'il n'y en a pas)" : "(valeur exacte)"}</span>` : ""} <span class="mk" id="mk${i}"></span></label>${q.aid && q.aid.parts[i] ? `<details class="aid small"><summary>Coup de pouce</summary>${escT(q.aid.parts[i])}</details>` : ""}
    <input id="p${i}" class="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" enterkeyhint="${i < q.parts.length - 1 ? "next" : "done"}"><div class="preview" id="pv${i}"></div>${i < q.parts.length - 1 ? `<button type="button" class="btn-ghost small next-part" data-i="${i}">partie suivante ↓</button>` : ""}</div>`).join("")}
  ${keypadHtml(q.parts[0].spec)}
  <div id="fb" aria-live="polite"></div></div>
  ${qbarHtml('<button class="btn-sec" id="idk">Voir le corrigé</button>', '<button class="btn-primary" id="check">Vérifier</button>')}
  <button type="button" class="qrecap" id="qrecap" hidden aria-expanded="false"><span class="qr-tag">📌 Énoncé</span><span class="qr-txt">${boldData(q.q)}</span></button>`);
  bindRecap();
  const S = opt.track ? sigOpen({ ev: "q", code, d: q.d, kind: q.kind || "", fmt: opt.track, redo: opt.redo ? 1 : 0 }) : null;
  sigWatchLesson(S); pageQ = code; bindScratch(S);
  const fb = document.getElementById("fb");
  q.parts.forEach((p, i) => {
    const inp = document.getElementById("p" + i), pv = document.getElementById("pv" + i);
    // Clavier adapté à la partie active (intervalles ou calcul).
    inp.onfocus = () => {
      active = inp;
      const kp = document.getElementById("kp"), kind = kpKind(p.spec);
      if ((kp.dataset.kind || "") !== kpKey(p.spec)) {
        kp.classList.remove("k-set", "k-num", "k-list", "k-calc", "k-choix"); if (kind) kp.classList.add(kind);
        kp.dataset.kind = kpKey(p.spec); kp.innerHTML = keysFor(p.spec); bindKp(); }
      /* 01.12 (agent /contenu, utemps-4) : le libellé « Calcul accepté / Résultat seul » suit la partie active (avant : celui de la 1re partie) */
      { const pm = kp.previousElementSibling, mh = kpMode(p.spec), old = pm && pm.classList.contains("kp-mode") ? pm : null;
        if (old && !mh) old.remove(); else if (old) old.outerHTML = mh; else if (mh) kp.insertAdjacentHTML("beforebegin", mh); }
      placeKp(inp);
    };
    let tm; inp.oninput = () => { clearTimeout(tm); tm = setTimeout(() => previewOf(inp, pv, p.spec), 180); };
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); goNext(i); } };
  });
  /* 26.11 (revue d'un testeur : sur téléphone, la partie b) passait sous le clavier de l'app) : Entrée, ou « partie
     suivante ↓ », amène la partie suivante non remplie, visible, avec le clavier juste en dessous ; sur la dernière partie
     (ou si tout est rempli), Entrée = Vérifier. Le déplacement du clavier arme la garde anti-toucher égaré (KP_GUARD). */
  const goNext = (i) => {
    if (finished) return;
    const n = q.parts.length, L = [...Array(n - 1)].map((_, k) => (i + 1 + k) % n), j = L.find((k) => !ok[k] && !document.getElementById("p" + k).value.trim());
    if (j === undefined || (i === n - 1 && j < i)) return check();
    const inp = document.getElementById("p" + j); active = inp;
    try { inp.focus({ preventScroll: true }); } catch (e) {}
    inp.onfocus();
    setTimeout(() => { const part = inp.closest(".part"), kp = document.getElementById("kp"); if (!part) return; const top = part.getBoundingClientRect().top, bot = (kp || part).getBoundingClientRect().bottom, vh = (window.visualViewport ? visualViewport.height : innerHeight) - qbarH();
      if (top < 8 || bot > vh - 4) { window.scrollBy(0, top < 8 || bot - top > vh - 16 ? top - 8 : bot - vh + 12); KP_GUARD.moved = performance.now(); } }, 60);
  };
  app.querySelectorAll(".next-part").forEach((b) => (b.onclick = () => goNext(+b.dataset.i)));
  // Clavier sous la case active (20.11, demande de l'auteur) : il suit la réponse en cours, plus besoin de défiler.
  const placeKp = (inp) => { const kp = document.getElementById("kp"), part = inp.closest(".part"); if (!kp || !part) return; const lab = kp.previousElementSibling && kp.previousElementSibling.classList.contains("kp-mode") ? kp.previousElementSibling : null; /* 01.12 : le libellé de saisie suit le pavé */ if (part.nextElementSibling === (lab || kp)) return; if (lab) part.after(lab, kp); else part.after(kp); KP_GUARD.moved = performance.now(); kpWatch(); setTimeout(() => kp.scrollIntoView({ behavior: "smooth", block: "nearest" }), 40); };
  active = document.getElementById("p0");
  placeKp(active);
  if (window.matchMedia("(pointer: fine)").matches) setTimeout(() => { if (active && active.isConnected) active.focus({ preventScroll: true }); }, 30);
  const bindKp = () => bindKeypad(() => active, (inp) => { previewOf(inp, document.getElementById("pv" + inp.id.slice(1)), q.parts[+inp.id.slice(1)].spec); ansInView(inp); });
  bindKp();
  const end = (giveUp) => {
    finished = true;
    app.querySelectorAll("input.ans, #kp button, #check, #idk").forEach((b) => (b.disabled = true));
    app.querySelectorAll(".next-part").forEach((b) => b.remove());
    { const kp = document.getElementById("kp"); if (kp) kp.style.display = "none"; app.querySelectorAll(".card .preview").forEach((x) => (x.style.display = "none")); }
    const frac = ok.filter(Boolean).length / q.parts.length, factor = [1, 1, 2 / 3, 1 / 3][Math.min(tries, 3)] || 1 / 3;
    const score = giveUp && tries === 0 ? 0 : Math.round(frac * factor * 100) / 100;
    if (S) { S.issue = frac === 1 ? (tries === 1 ? "ok1" : "ok2") : giveUp && tries === 0 ? "idk" : ok.some(Boolean) ? "partiel" : "faux"; S.essais = tries; S.sec = sigSec(S); }
    buzz(frac === 1);
    const yp0 = ypPts(); /* 28.11 (animations, n° 1) */
    const delta = opt.onDone({ solved: frac === 1, tries, partial: score, dontKnow: !!(giveUp && tries === 0), parts: [ok.filter(Boolean).length, q.parts.length] });
    if (frac === 1) nugFly(active || app.querySelector(".card input.ans") || document.getElementById("check"), ypPts() - yp0);
    seanceBarDone();
    const d = ""; /* 26.11 : Mathélo caché pendant les questions */
    const pSteps = frac < 1 && splitSol(q.sol); /* 24.11 : corrigé progressif aussi pour les problèmes */
    /* 25.11 soir (revue d'un testeur : « le corrigé n'affiche que la partie c, l'élève ne voit jamais la bonne réponse de a ») :
       la réponse attendue de chaque partie ratée, toujours. */
    const pAns = (sp) => AnsShow.html(sp); /* 01.12 : formules composées, tous les types de réponse (src/expr.js, AnsShow) */
    const missed = q.parts.map((p, i) => [p, i]).filter(([, i]) => !ok[i]).map(([p, i]) => { const a = pAns(p.spec); return a ? `<li>${p.label.replace(/\s*\([^()\\]*\)\s*$/, "") /* 01.12 (commentaires de l'auteur translin-4, « formules passent mal en correction rouge ») : on retire seulement une parenthèse finale en texte (« (en cm) ») ; avant, « .*? » partait du \( d'une formule et coupait le libellé à « Abscisse de \ » */} <span aria-hidden="true">➜</span> <b>${a}</b></li>` : ""; }).join("");
    fb.innerHTML = `<div class="fb ${frac === 1 ? "ok" : giveUp && tries === 0 ? "idk" : "bad"} pop"><div class="spread"><b>${frac === 1 ? (tries === 1 ? "Problème résolu du premier coup !" : "Problème résolu.") : ok.filter(Boolean).length + " partie(s) juste(s) sur " + q.parts.length + "."}</b>${d}</div>${missed ? `<div class="small"><b>Les bonnes réponses</b><ul class="plain p-ans">${missed}</ul></div>` : ""}${pSteps ? `<div id="ssteps" class="stack"></div><button class="btn-primary" id="solstep">Voir l'étape suivante</button><details class="solfull"><summary>Voir directement la correction</summary><div class="sol">${q.sol}</div></details>` : `<div class="sol">${q.sol}</div>`}</div>
      ${avisHtml(code, "Ce problème était…", "Bon problème", "Problème à revoir")}`;
    qbarSet(frac === 1 || opt.noRedo ? "" : '<button class="btn-sec" id="redo">Refaire avec d\'autres valeurs</button>', '<button class="btn-primary" id="nx">Continuer</button>');
    typeset(fb);
    fb.querySelectorAll(".vote button").forEach((b) => (b.onclick = () => { vote(code, b.dataset.v); fb.querySelectorAll(".vote button").forEach((x) => x.setAttribute("aria-pressed", x === b)); }));
    bindComment(fb, code);
    { const t0 = performance.now(); document.getElementById("nx").onclick = (e) => { if (e && e.isTrusted && performance.now() - t0 < 400) return; opt.onNext(false); }; } /* 25.11 soir : la touche Entrée qui valide ne passe plus aussitôt à la suite */
    const r = document.getElementById("redo"); if (r) r.onclick = () => { sigAide(S, "x"); opt.onNext(true); };
    if (pSteps) { const sf = fb.querySelector("details.solfull"); if (sf) sf.addEventListener("toggle", () => { if (sf.open) sigAide(S, "s"); }); solStepper(document.getElementById("ssteps"), document.getElementById("solstep"), pSteps, (k) => { if (k > 0) sigAide(S, "e"); }, () => { const sf2 = fb.querySelector("details.solfull"); if (sf2) sf2.remove(); document.getElementById("nx").focus({ preventScroll: true }); }); }
  };
  const check = () => {
    if (finished) return;
    let invalid = "";
    q.parts.forEach((p, i) => {
      if (ok[i]) return;
      const v = document.getElementById("p" + i).value.trim();
      if (!v) return;
      const r = checkAnswer(p.spec, v);
      if (r.status === "invalid" || r.status === "form") invalid = r.message || "Réponse illisible.";
      else ok[i] = r.status === "correct";
      if (S && !S.rep1 && !ok[i] && r.status !== "invalid" && r.status !== "form") S.rep1 = "p" + (i + 1) + ":" + sigRep(v);
    });
    if (invalid) { if (S) S.illis = (S.illis || 0) + 1; fb.innerHTML = `<div class="fb hint pop"><b>Je n'arrive pas à lire une réponse</b><span>${esc(invalid)}</span></div>`; fbInView(fb); return; }
    tries++;
    q.parts.forEach((p, i) => {
      document.getElementById("mk" + i).textContent = ok[i] ? "✓" : "✗";
      if (ok[i]) document.getElementById("p" + i).disabled = true;
    });
    if (ok.every(Boolean) || tries >= (q.maxTries || 3)) return end(false); /* 28.11 : 4 essais avec l'aide (Engine.weeklyAid) */
    const nx = ok.findIndex((v) => !v); if (nx >= 0) { active = document.getElementById("p" + nx); placeKp(active); }
    /* 25.11 soir (revue d'un testeur : indice de la partie c alors que la partie a était fausse) : indice de la première partie
       fausse s'il est marqué « a) », « b) »… ; un indice non marqué n'est donné que pour la dernière partie ; sinon, relance. */
    const L = String.fromCharCode(97 + nx), H = (q.hints || []).map((x) => String(x));
    const tagged = H.find((x) => x.trim().startsWith(L + ")")), free = H.filter((x) => !/^[a-h]\)/.test(x.trim()));
    /* 26.11 (revue des élèves testeurs, n° 1 : indice générique vide) : sans indice marqué pour cette partie, l'indice de la
       notion (HINTS, le même qu'aux questions simples) ; la phrase générique ne reste que si la notion n'en a pas. */
    let nHint = typeof HINTS !== "undefined" && HINTS[q.id] ? plainTeX(HINTS[q.id]) : "";
    /* 26.11 (revue p5, n° 7) : profil français, indice de notion hors programme de la classe (quartiles en 4e) : version du collège ou rien */
    if (nHint && state.profile.system === "FR" && horsFRTexte(state.profile.grade, nHint)) nHint = typeof HINTS_FR_COL !== "undefined" && HINTS_FR_COL[q.id] ? plainTeX(HINTS_FR_COL[q.id]) : "";
    /* 14.12 soir (commentaire de l'auteur, divcrit-4 : « trompé au c), j'ai eu un indice pour le b) ») : pour la dernière partie,
       parmi les indices non marqués, celui qui partage le plus de termes avec la consigne de la partie (nombres, mots ≥ 5 lettres),
       s'il se détache ; sinon l'ordre habituel. */
    const mots = (t) => new Set((plainTeX(String(t)).toLowerCase().match(/\d{2,}|[a-zàâçéèêëîïôûùüœ]{5,}/g) || []));
    const vise = (() => { if (nx !== q.parts.length - 1 || free.length < 2) return null; const P = mots(q.parts[nx].label);
      const sc = free.map((x) => [...mots(x)].filter((w) => P.has(w)).length), m = Math.max(...sc);
      return m > 0 && sc.filter((v) => v === m).length === 1 ? free[sc.indexOf(m)] : null; })();
    let hint = tagged || (vise && !hintsShown.includes(vise) ? vise : nx === q.parts.length - 1 && free.length ? free[Math.min(tries - 1, free.length - 1)] : nHint ? nHint /* 26.11 (revue p6, n° 10 : « Partie b) · » devant l'indice général de la notion, sans rapport avec b) : plus de « Partie b) » sans indice propre à la partie) */ : "Partie " + L + ") : relis bien ce qui est demandé, et fais un calcul à la fois. Les données utiles sont dans l'énoncé.");
    /* 26.11 (revue p3, n° 9 : « Indice 2 · Partie a) · » identique à l'indice 1) : un indice déjà donné n'est pas renuméroté ;
       on passe à un indice de l'énoncé qui ne vise pas une autre partie, sinon on le donne comme rappel. */
    let rappel = false;
    if (hintsShown.includes(hint)) { const alt = H.filter((x) => !/^[a-h]\)/.test(x.trim()) && !/(^|\s)[a-h]\)/.test(x.replace(new RegExp("(^|\\s)" + L + "\\)"), "")) && !hintsShown.includes(x)).concat(H.filter((x) => x.trim().startsWith(L + ")") && !hintsShown.includes(x)))[0];
      if (alt) hint = alt; else rappel = true; }
    if (!rappel) hintsShown.push(hint);
    const hNum = hintsShown.length;
    fb.innerHTML = `<div class="fb hint pop"><b>${ok.some(Boolean) ? "En partie juste. Continue !" : "Pas encore."}</b><span><b>${rappel ? "Rappel de l'indice" : "Indice " + hNum}</b> · ${escT(hint)}</span>${lcLink(q.id) /* 15.12 soir */}</div>`; fbInView(fb, 120);
  };
  document.getElementById("check").onclick = check;
  document.getElementById("idk").onclick = () => { if (!finished) end(true); };
}

/* 29.11 (commentaire de l'auteur sur factor-2-sel ; 28.11 : même défaut sur les problèmes, commit 848364d) : sortie de
   séance commune aux questions, problèmes et leçons de séance. Après au moins une réponse : « Terminer ici » (bilan) ;
   avant : « ← Accueil » (« ← La mine » pour le problème de la semaine / creusé), sans bilan vide. */
const sessStopHtml = (id) => `<div class="spread"><span></span><button type="button" class="btn-ghost small sess-stop" id="${id}">${session.answered > 0 ? "Terminer ici" : "← " + (session.weekly || session.dig ? "La mine" : "Accueil")}</button></div>`;
function sessStop() {
  if (session && session.answered > 0) { session.stopped = true; screenSummary(); return; }
  homeTab = session && (session.weekly || session.dig) ? "prob" : "today"; session = null; screenHome();
}
// Affiche une question ; feedback Moodle : indice au 1er échec, corrigé au 2e.
function renderQuestion(q, opt) {
  KP_TXT = String((q && q.q) || "") + " " + ((q && q.parts) || []).map((x) => x.label || "").join(" "); /* 13.12 : casse des lettres du pavé (keyCase) */
  if (q.parts) return renderProblem(q, opt);
  const notion = NOTIONS.find((n) => n.id === q.id);
  const code = q.code;
  let tries = 0, refus = 0, finished = false, inputMode = "none";
  h(`<div class="spread">${brand}</div>
  ${session && !opt.single ? sessStopHtml("stop") /* 29.11 (commentaire de l'auteur sur factor-2-sel : « pas possible de stopper et de revenir à l'accueil ») : sortie dès la 1re question (« ← Accueil »), plus seulement après une réponse */ : ""}
  ${opt.pause ? '<button type="button" class="btn-ghost small" id="qpause">Faire une pause (je reprendrai plus tard)</button>' : "" /* 29.11 : test complet du chapitre, interruptible */}
  <div class="eyebrow">${opt.eyebrow}</div>${opt.sub ? `<p class="small eb-sub">${esc(opt.sub)}</p>` : ""}
  <div class="card pop"><div class="qmeta"><span class="chip" id="qchip">${opt.mix ? "🧠 Révision" : nLabel(notion.id)}</span>${q.d >= 3 ? '<span class="tag tag-feuille" title="question à chercher sur papier">📝 Sur ta feuille</span>' : "" /* 13.12 (enseignant : papier-crayon primordial ; « oui fais le rappel 📝 sur les N3 ») : niveau 3 = vrai problème ; dans la ligne d'en-tête (une ligne de plus faisait défiler en 1024 × 768) */}${rappelDe(notion) || `<span class="dots" title="difficulté">${[1, 2, 3].map((k) => `<i class="${k <= q.d ? "on" : ""}"></i>`).join("")}</span>`}</div>${session && opt.onNotYet && pasVu(notion.id) ? '<div class="pasvu"><span class="tag tag-pasvu">pas encore vu en classe</span></div>' : ""}
  <div class="qtext">${boldData(q.q)}</div>${exactNote(q.spec, q.q) ? `<p class="small muted exact-note">${exactNote(q.spec, q.q)}</p>` : ""}${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}
  ${scratchHtml()}
  ${opt.single ? "" : lessonDetails(q.id, q)}
  ${opt.example && !opt.single ? '<div class="ex-inline"><button type="button" class="btn-ghost small ex-btn" id="exbtn">📖 Voir un exemple</button><div id="exbox"></div></div>' : "" /* 30.11 : exemple résolu, pour tous */}
  <div class="answer"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="none" placeholder="Ta réponse…" aria-label="Ta réponse">
  <div class="preview" id="prev"></div>
  ${keypadHtml(q.choix > 1 && q.choix <= 9 && q.spec.kind === "value" ? { ...q.spec, choix: q.choix, choix0: !!q.choix0 } : q.spec)}</div>
  <div id="fb" aria-live="polite"></div></div>
  ${qbarHtml('<button class="btn-sec" id="idk">Je ne sais pas</button>', '<button class="btn-primary" id="check">Vérifier</button>', opt.onNotYet || opt.onEasy ? (opt.onNotYet ? '<button type="button" class="btn-sec notyet" id="notyet">Pas encore vu en classe</button>' : "") + (opt.onEasy ? '<button type="button" class="btn-sec easy" id="easy" title="Passer cette question et monter d\'un cran">Trop facile ⏭</button>' : "") : "")}`);
  const S = opt.track ? sigOpen({ ev: "q", code, d: q.d, kind: q.kind || "", fmt: opt.track, redo: opt.redo ? 1 : 0 }) : null;
  sigWatchLesson(S); pageQ = code; bindScratch(S);
  if (opt.exStep) sigAide(S, String(opt.exStep)); /* 30.11 : exemple automatique vu avant la question (palier 1 ou 2) */
  { const xb = document.getElementById("exbtn"); if (xb) xb.onclick = () => {
    const t = opt.example(), box = document.getElementById("exbox");
    if (!t) { xb.outerHTML = '<p class="small muted">Pas d\'autre exemple pour cette question : essaie, le pas à pas t\'aidera.</p>'; return; }
    sigAide(S, "v"); xb.remove();
    box.innerHTML = `<div class="ex-card ex-mini"><div class="ex-head">📖 <b>Exemple</b> <span class="small muted">avec d'autres nombres</span></div>${exampleCard(t)}</div>`;
    typeset(box);
  }; }
  if (opt.pause) document.getElementById("qpause").onclick = () => opt.pause();
  const inp = document.getElementById("ans"), prev = document.getElementById("prev"), fb = document.getElementById("fb");
  /* 25.11 soir (revue d'un testeur : focus perdu entre deux questions) : sur ordinateur, le champ reçoit le focus ;
     pas sur téléphone (le clavier du système s'ouvrirait par-dessus celui de l'app). */
  if (window.matchMedia("(pointer: fine)").matches) setTimeout(() => { if (inp.isConnected && !inp.disabled) inp.focus({ preventScroll: true }); }, 30);
  if (window.matchMedia("(pointer: fine)").matches) { inp.setAttribute("inputmode", "text"); inputMode = "text"; inp.focus(); }
  let tm;
  const showPreview = () => {
    clearTimeout(tm);
    tm = setTimeout(() => {
      const v = inp.value.trim();
      if (!v) { prev.innerHTML = ""; return; }
      try {
        prev.innerHTML = previewHtml(v, q.spec);
        typeset(prev);
      } catch (e) { prev.innerHTML = `<span class="err">${esc(e.message)}</span>`; }
    }, 180);
  };
  inp.oninput = showPreview;
  inp.onkeydown = (e) => { if (e.key === "Enter") check(); };
  app.querySelectorAll("#kp button").forEach((b) => (b.onclick = () => {
    const k = b.dataset.k;
    if (k === "⌨") { inputMode = inputMode === "none" ? "text" : "none"; inp.setAttribute("inputmode", inputMode); inp.blur(); inp.focus(); return; }
    typeKey(inp, k);
    showPreview(); ansInView(inp);
  }));
  if (!window.matchMedia("(pointer: fine)").matches) inp.addEventListener("focus", () => ansInView(inp, true));
  const stopBtn = document.getElementById("stop");
  if (stopBtn) stopBtn.onclick = sessStop; /* 26.11 : séance interrompue (bilan adapté) ; 29.11 : sans réponse, retour à l'accueil */

  let lastDiag = null, lastAns = null, lastCk = null; // 22.11 : lastAns pour le carnet ; 16.12 : lastCk, cause de l'erreur (pilote 3)
  const end = (solved, dontKnow) => {
    finished = true;
    if (opt.mix) document.getElementById("qchip").innerHTML = nLabel(notion.id); /* 16.12 : la méthode nommée après la réponse */
    inp.disabled = true;
    app.querySelectorAll("#kp button, #check, #idk, #notyet").forEach((b) => (b.disabled = true));
    { const xb = document.getElementById("exbtn"); if (xb) xb.remove(); } /* 30.11 : plus d'exemple une fois la question finie */
    // Proposition UI 1 (21.11) : clavier et aperçu repliés, la correction prend leur place sans défiler.
    ["kp", "prev"].forEach((x) => { const el = document.getElementById(x); if (el) el.style.display = "none"; });
    buzz(solved);
    setTimeout(() => { const f = document.getElementById("fb"); if (f && f.getBoundingClientRect().top > innerHeight * 0.75) f.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
    const res = { solved, tries, dontKnow, diag: solved ? null : lastDiag, ans: solved ? null : lastAns, ck: solved ? null : lastCk }; // 22.11 : diag et réponse pour le carnet (Ma fiche)
    if (S) { S.issue = solved ? (tries === 1 ? "ok1" : "ok2") : dontKnow ? "idk" : "faux"; S.essais = tries; S.sec = sigSec(S); }
    const yp0 = ypPts(); /* 28.11 (animations, n° 1) : pépites gagnées par cette question → pépite qui s'envole */
    const delta = opt.onDone(res);
    if (solved) nugFly(inp, ypPts() - yp0);
    seanceBarDone();
    if (opt.single) {
      fb.innerHTML = `<div class="fb ${solved ? "ok" : dontKnow ? "idk" : "bad"} pop"><b>${solved ? "✓ Juste ! " + pick(PRAISE.filter((x) => x !== "Juste !")) : dontKnow ? "D'accord, on s'en occupera. Voici la solution :" : "✗ Pas tout à fait. Voici la solution :"}</b>${solved ? (q.sol ? '<details class="solfull"><summary>Voir la correction</summary><div class="sol">' + q.sol + "</div></details>" : "") /* 26.11 soir (n° 15 : « Bien vu ! » sans explication au positionnement) : correction repliée */ : '<span class="sol">' + q.sol + "</span>"}</div>`;
      qbarSet("", '<button class="btn-primary" id="nx">Suivant</button>'); /* 26.11 : barre fixe, même place que « Vérifier » */
      ecranBarApres();
      typeset(fb);
      { const t0 = performance.now(); document.getElementById("nx").onclick = (e) => { if (e && e.isTrusted && performance.now() - t0 < 400) return; opt.onNext(); }; }
      document.getElementById("nx").focus();
      return;
    }
    const d = ""; /* 26.11 : Mathélo caché pendant les questions */
    // Élève en difficulté (13.11) : erreur reconnue, et « on le fait ensemble » (sous-questions guidées) avant la correction complète.
    const guided = !solved && q.guide && q.guide.length;
    // Sans guide interactif : correction dévoilée étape par étape (étape 0, 14.11).
    const solSteps = !solved && !guided && splitSol(q.sol);
    fb.innerHTML = `<div class="fb ${solved ? "ok" : dontKnow ? "idk" : "bad"} pop"><div class="spread"><b>${solved ? (tries === 1 ? pick(PRAISE) : "Juste au deuxième essai.") : dontKnow ? "Voici la méthode." : "Pas cette fois."}</b>${d}</div>
      ${!solved && lastDiag ? `<div class="diag">🔎 ${escT(lastDiag) /* 26.11 soir (n° 3) : <br> de colonBreak affichés en clair avec esc */}${lastCk ? `<div class="small">Ça vient de : ${esc(CAUSES[lastCk][3])} ${lcLink(CAUSES[lastCk][2], "📖 Leçon")}</div>` : "" /* 16.12 (pilote 3) */}</div>` : ""}
      ${guided ? `<button class="btn-primary" id="guide">🪜 On le fait ensemble, pas à pas</button><div id="gsteps" class="stack"></div><details class="solfull"><summary>Voir directement la correction</summary><div class="sol">${q.sol}</div></details>` : solSteps ? `<div id="ssteps" class="stack"></div><button class="btn-primary" id="solstep">Voir l'étape suivante</button><details class="solfull"><summary>Voir directement la correction</summary><div class="sol">${q.sol}</div></details>` : `<div class="sol">${q.sol}</div>`}</div>
      ${avisHtml(code, "Cette question était…", "Bonne question", "Question à revoir")}`;
    /* 26.11 : « Continuer » dans la barre fixe, à la place de « Vérifier » ; « Refaire » à la place de « Je ne sais pas ». */
    qbarSet(solved || opt.noRedo ? "" : `<button id="redo" class="${!guided && !solSteps ? "btn-primary" : "btn-sec"}">${q.d > 1 && q.d < 4 ? "💪 Une plus facile pour repartir" : "Refaire avec d'autres valeurs"}</button>`, `<button class="${solved || opt.noRedo ? "btn-primary" : "btn-sec"}" id="nx">Continuer</button>`);
    ecranBarApres();
    typeset(fb);
    fb.querySelectorAll(".vote button").forEach((b) => (b.onclick = () => { vote(code, b.dataset.v); fb.querySelectorAll(".vote button").forEach((x) => x.setAttribute("aria-pressed", x === b)); }));
    bindComment(fb, code);
    { const t0 = performance.now(); document.getElementById("nx").onclick = (e) => { if (e && e.isTrusted && performance.now() - t0 < 400) return; opt.onNext(false); }; } /* 25.11 soir : la touche Entrée qui valide ne passe plus aussitôt à la suite */
    const r = document.getElementById("redo");
    if (r) r.onclick = () => { sigAide(S, "x"); opt.onNext(true); };
    const sf = fb.querySelector("details.solfull"); if (sf) sf.addEventListener("toggle", () => { if (sf.open) sigAide(S, "s"); });
    // Pas à pas (demande du 15.11) : tout ce qui sépare l'énoncé des étapes est replié (réponse, clavier, rappel,
    // diagnostic), pour garder l'énoncé en lecture directe juste au-dessus des étapes ; un bouton le rouvre.
    const fold = (box) => {
      const els = [app.querySelector(".card .answer"), fb.querySelector(".fb > .spread"), fb.querySelector(".diag")].filter(Boolean);
      els.forEach((e) => (e.style.display = "none"));
      app.querySelectorAll(".card details:not(.solfull)").forEach((d) => (d.open = false));
      const lesson = app.querySelector(".card details.lesson, .card .lesson-details"); if (lesson) lesson.style.display = "none";
      const tg = document.createElement("button");
      tg.type = "button"; tg.className = "btn-ghost small fold-toggle"; tg.textContent = "Afficher ma réponse";
      tg.onclick = () => { const show = els[0] && els[0].style.display === "none"; els.forEach((e) => (e.style.display = show ? "" : "none")); if (lesson) lesson.style.display = show ? "" : "none"; tg.textContent = show ? "Replier ma réponse" : "Afficher ma réponse"; };
      box.parentNode.insertBefore(tg, box);
      const qt = app.querySelector(".qtext"); if (qt) qt.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const gb = document.getElementById("guide");
    if (gb) { gb.onclick = () => { sigAide(S, "g"); gb.remove(); fold(document.getElementById("gsteps")); runGuide(q, document.getElementById("gsteps"), (full) => { if (full && opt.onGuided) opt.onGuided(delta); const rd = document.getElementById("redo"); if (rd) { rd.classList.add("btn-primary"); rd.textContent = q.d > 1 && q.d < 4 ? "À toi : la même, un cran plus facile" : "À toi : une question du même type"; rd.focus(); } }); }; gb.focus(); }
    else if (solSteps) {
      const sb = document.getElementById("solstep"), box = document.getElementById("ssteps");
      /* 24.11 (revue d'un testeur) : corrigé progressif. La 1re étape s'affiche tout de suite, sans rien replier ;
         « Voir l'étape suivante » dévoile les autres (l'énoncé remonte alors au-dessus des étapes). */
      let folded = false;
      solStepper(box, sb, solSteps, (k) => { if (k > 0 && !folded) { folded = true; fold(box); } if (k > 0) sigAide(S, "e"); }, () => { const sf2 = fb.querySelector("details.solfull"); if (sf2) sf2.remove(); const rd = document.getElementById("redo"); if (rd) { rd.classList.add("btn-primary"); rd.textContent = q.d > 1 && q.d < 4 ? "À toi : la même, un cran plus facile" : "À toi : une question du même type"; rd.focus(); } });
    }
    else document.getElementById("nx").focus();
  };

  const check = () => {
    if (finished) return;
    const v = inp.value.trim();
    if (!v) return;
    const r = checkAnswer(q.spec, v);
    if (r.status === "correct") { tries++; return end(true); }
    if (r.status === "invalid" || r.status === "form") {
      if (S) S.illis = (S.illis || 0) + 1;
      /* 14.12 soir (commentaire de l'auteur : « après plusieurs clics de Vérifier consécutifs, donner la réponse, pour ne pas rester
         bloqué ») : un refus de forme ou de lecture ne compte pas comme essai, mais au 3e refus sur la même question il en compte un
         (au 2e essai, la correction s'affiche comme d'habitude) : l'élève ne tourne plus en rond. */
      if (++refus >= 3) { refus = 0; tries++; if (opt.single || tries >= 2) return end(false); }
      fb.innerHTML = `<div class="fb hint pop"><b>${r.calc ? "Le résultat, pas le calcul" : r.status === "form" ? "Presque" : "Je n'arrive pas à lire ta réponse"}</b><span>${esc(r.message || "")}</span></div>`;
      fbInView(fb); return;
    }
    tries++;
    const ez = document.getElementById("easy"); if (ez) ez.remove();
    const ny = document.getElementById("notyet"); if (ny) ny.remove();
    qmoreTidy();
    const diag = r.status === "wrong" || (r.status === "close" && q.spec.kind === "set") ? diagnose(q, v) : null;
    lastDiag = diag; if (diag) lastAns = v; lastCk = (diag && diagnose.t && CAUSES[diagnose.t.ck] && diagnose.t.ck) || null;
    if (S && !S.rep1) { S.rep1 = sigRep(v); S.diag = diag ? 1 : 0; }
    if (opt.single || tries >= 2) return end(false);
    buzz(false);
    /* 07.12 nuit (testeur FR ronde 6, n° 6 : « Vérifie : 28 × 0,5 = 14 », « Un carré a 4 axes », « √64 = 8 » au 1er essai) : avant le
       2e essai, le diagnostic s'arrête avant la phrase qui écrit la réponse attendue ; le message complet reste pour la fin. */
    const diag1 = diag && hideAns(diag, q.spec);
    fb.innerHTML = `<div class="fb hint pop"><b>${r.status === "close" ? "Presque !" : "Pas encore. Réessaie !"}</b><span>${escT(diag1 || r.message || "")}</span><span><b>Indice</b> · ${escT(q.hint)}</span>${lcLink(q.id) /* 15.12 soir : si l'élève bloque, la leçon complète en calque */}</div>`;
    typeset(fb);
    inp.select(); fbInView(fb);
  };
  document.getElementById("check").onclick = check;
  document.getElementById("idk").onclick = () => { if (!finished) end(false, true); };
  bindQmore();
  const ny = document.getElementById("notyet");
  if (ny) ny.onclick = () => { if (!finished && tries === 0) { finished = true; if (S) { S.issue = "pasvu"; S.sec = sigSec(S); } opt.onNotYet(); } };
  const ez = document.getElementById("easy");
  if (ez) ez.onclick = () => { if (!finished && tries === 0) { finished = true; if (S) { S.issue = "facile"; S.sec = sigSec(S); } opt.onEasy(); } };
}

/* 25.11 (revue : « Pas tout à fait » générique sur la question d'essai de l'accueil, ex. 225 au lieu de 289 quand on
   oublie 8²) : diagnostic des erreurs typiques (diagnose), puis un nombre de l'énoncé recopié au lieu du calcul complet. */
function diagPlus(q, v, text) {
  const d = diagnose(q, v); if (d) return d;
  if (!q.spec || q.spec.kind !== "value" || q.choix || q.compte) return null; /* 05.12 (lecteur ch. 2, n° 3) : un numéro de choix ou un comptage n'est pas un « nombre de départ » recopié */
  let x; try { x = Expr.evaluate(Expr.parse(String(v))); } catch (e) { return null; }
  /* 05.12 (lecteur critique, calibrage ch. 1, n° 8 : « 7 est un des nombres de départ » pour le 7 de 2,7, de 10^{-7} ou pour
     4 + 3 = 7, résultat intermédiaire juste) : on compare à des NOMBRES ENTIERS de l'énoncé, jamais à des morceaux.
     Décimaux TeX (2{,}7) et milliers (6\text{'}000) recollés ; exposants, fractions et racines ôtés (leurs nombres ne sont pas
     « de départ ») ; dans une citation « … » (calcul d'un élève fictif), seul ce qui précède le premier « = » compte ; le signe
     collé au nombre est gardé (-7 n'est pas 7). */
  const src = String(text || q.q || "").replace(/<[^>]*>/g, " ").replace(/\{,\}/g, ",").replace(/(\d)(?:\\text\{['’]\}|['’])(?=\d{3})/g, "$1")
    .replace(/«([^»]*)»/g, (m, c) => " " + c.split("=")[0] + " ")
    .replace(/\\d?frac\{[^{}]*\}\{[^{}]*\}/g, " ").replace(/\\sqrt(?:\[\d+\])?\{[^{}]*\}/g, " ").replace(/\^\{[^{}]*\}|\^-?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, " ").replace(/\d+\s*\/\s*\d+/g, " ");
  const nums = [], re = /(^|[^\d,.])([-−]?)(\d+(?:[.,]\d+)?)(?!\d)/g; let m;
  while ((m = re.exec(src))) nums.push((m[2] && !/[\p{L}\d)\]}]/u.test(m[1]) ? -1 : 1) * +m[3].replace(",", ".")); /* « −7 » unaire (après espace, « ( », « ; ») : négatif ; « x-2 » : 2 */
  /* 14.12 (lectures de nuit, b6 : message dans 51 chapitres, souvent faux — quartiles, combinatoire, « nombre de départ » = l'inconnue) :
     seulement si le résultat attendu est vraiment une SOMME de termes de l'énoncé, dont le nombre recopié (x + 1 ou 2 autres
     nombres de l'énoncé = réponse) ; sinon pas de message générique (le « Pas tout à fait » ordinaire suit). Sonde tests/_pieges.html (8 graines,
     toutes notions) : 1'487 cas sur des réponses quelconques avant, 114 avec la seule somme. */
  const i0 = nums.findIndex((n) => Math.abs(n - x) < 1e-9);
  if (!isFinite(x) || Math.abs(x - q.spec.value) <= 1e-9 || i0 < 0) return null;
  const rest = nums.filter((n, i) => i !== i0), r = q.spec.value - x, eq = (u) => Math.abs(u - r) < 1e-9;
  const somme = nums.length <= 5 && rest.some((n, i) => eq(n) || rest.some((p, j) => j > i && eq(n + p))); /* énoncé chargé (tableau, série, liste) : sommes fortuites, pas de message */
  return somme ? "Il manque une partie du calcul : " + String(x).replace(".", ",") + " est un des nombres de l'énoncé, pas le résultat (n'oublie aucun terme)." : null;
}
// « On le fait ensemble » : une sous-question à la fois ; juste ou non, on montre l'étape et on continue.
/* 07.12 nuit : la réponse attendue (valeur) écrite dans un message ? On coupe le message avant la phrase qui la contient. */
function hideAns(msg, spec) {
  if (!spec || spec.kind !== "value" || !isFinite(spec.value)) return msg;
  /* ronde 7, n° 3 : réponse 0, 1 ou 2 écrite en mots (« une seule solution ») */
  const W = { 0: /\b(aucune|pas de) solution|\bn'a pas de solution/i, 1: /\bune (seule|unique) solution|\bsolution unique|\bune seule racine/i, 2: /\bdeux solutions|\bdeux racines/i }[spec.value];
  if (W && W.test(msg)) { const keep = String(msg).split(/(?<=[.!?])\s+/).filter((p) => !W.test(p)).join(" "); return keep.trim() || "Ce n'est pas le bon nombre : refais le calcul étape par étape."; }
  if (Number.isInteger(+spec.value) && Math.abs(spec.value) < 10) return msg; /* non-régression 7, n° 3 : 80 % de faux positifs sur les petits entiers (opérandes, seuils, « par 2 ») */
  const v = +(+spec.value).toPrecision(10), A = [String(v), String(v).replace(".", ","), String(Math.abs(v)).replace(".", ",")];
  const plain = (t) => String(t).replace(/<[^>]+>/g, " ").replace(/\\[()]/g, " ").replace(/\{,\}/g, ",").replace(/(\d)[\s\u202f'’](?=\d{3}(?!\d))/g, "$1").replace(/\\(?:,|;|!| )/g, " ");
  const has = (t) => A.some((a) => new RegExp("(^|[^\\d,.])" + a.replace(/[.,]/g, "\\$&") + "(?![\\d]|[.,]\\d)").test(plain(t)));
  if (!has(msg)) return msg;
  const parts = String(msg).split(/(?<=[.!?:;])\s+(?=[A-ZÀ-Ý«(\\])|\s:\s/); let keep = "";
  for (const p of parts) { if (has(keep + " " + p)) break; keep = keep ? keep + " " + p : p; }
  return keep.trim() && !has(keep) ? keep.replace(/\s*:?\s*$/, ".").replace(/\.\.$/, ".") : "Ce n'est pas la valeur attendue : refais le calcul étape par étape.";
}
function runGuide(q, box, done) {
  let k = 0, nOk = 0;
  /* 07.12 nuit (testeur FR ronde 6, n° 1 : « Étape 1 sur 1 · Dénominateur commun ? » puis « Bravo, tu as reconstruit la solution »
     sans avoir calculé le résultat ; 19 % des questions de 5e) : si la dernière étape n'est pas la réponse de la question, une
     étape finale « Et le résultat ? » la demande, pour que le pas à pas aille jusqu'au bout. */
  const last = q.guide && q.guide[q.guide.length - 1];
  /* rondes 7 (FR n° 2, non-régression n° 1 : 1'162 étapes finales en trop, polyop, factor2, f'(x)…) : la dernière étape est déjà la
     réponse si sa valeur attendue est acceptée par la vérification de la question (équivalence, pas comparaison de texte). */
  const ansOf = (sp) => sp.kind === "value" && isFinite(sp.value) ? String(+(+sp.value).toPrecision(12)).replace(".", ",") : sp.kind === "expr" && sp.expr ? String(sp.expr) : (sp.kind === "set" || sp.kind === "pair") && Array.isArray(sp.values) && sp.values.length ? sp.values.map((x) => String(+(+x).toPrecision(12)).replace(".", ",")).join(" ; ") : null;
  const sameSpec = (a, b) => { if (!a || !b) return false; if (typeof guideFinale === "function" && guideFinale(a, b)) return true; const s = ansOf(a); if (s == null) return JSON.stringify(a) === JSON.stringify(b);
    try { const r = checkAnswer(b, s); return r.status === "correct" || r.status === "form" || (r.status === "close" && b.kind === "value"); } catch (e) { return false; } };
  if (last && q.spec && !q.parts && /^(value|set|expr|pair|ineq)$/.test(q.spec.kind) && !sameSpec(last.spec, q.spec))
    q = { ...q, guide: q.guide.concat([{ ask: "Et maintenant, le résultat de la question ?", spec: q.spec, sol: "", traps: q.traps }]) };
  const step = () => {
    /* 26.11 (revue élèves : « Bravo, tu as reconstruit la solution » même quand toutes les étapes sont fausses) : message selon le résultat. */
    const fin = nOk === q.guide.length ? "Bravo, tu as reconstruit la solution." : nOk ? "Voici la solution complète (" + nOk + " étape" + (nOk > 1 ? "s" : "") + " juste" + (nOk > 1 ? "s" : "") + " sur " + q.guide.length + ")." : "Voici la solution complète : relis-la, étape par étape.";
    if (k >= q.guide.length) { box.insertAdjacentHTML("beforeend", `<div class="gstep${nOk === q.guide.length ? " ok" : ""}"><b>${fin}</b><div class="sol">${q.sol}</div></div>`); typeset(box); done(nOk === q.guide.length); return; }
    const g = q.guide[k], id = "gs" + k;
    // Saisie de l'étape (15.11) : comme la question principale — champ large, aperçu, clavier de l'app (repliée au-dessus).
    const fine = window.matchMedia("(pointer: fine)").matches, ks = g.spec.kind === "value" && !g.spec.sci && !g.spec.trigKeys ? { ...g.spec, final: true } : g.spec; // notation scientifique : clavier avec puissances ; 09.12 : étape de trigonométrie en degrés (spec.trigKeys, Engine.finalize) : pavé de calcul avec sin, cos, tan
    box.insertAdjacentHTML("beforeend", `<div class="gstep" id="${id}"><span class="small muted">Étape ${k + 1} sur ${q.guide.length}</span><div>${g.ask}</div>
      <div class="answer gans"><input class="ans gin" inputmode="${fine ? "text" : "none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Réponse de l'étape">
      <div class="preview gprev"></div>${keypadHtml(ks).replace(' id="kp"', "").replace(/<p class="kp-mode[^>]*>.*?<\/p>/, "") /* 30.11 soir : pas de libellé de saisie dans le pas à pas (place sur tablette) */}
      <div class="actions"><button class="btn-primary gok">Vérifier l'étape</button></div></div><div class="gfb"></div></div>`);
    typeset(box);
    const el = document.getElementById(id), inp = el.querySelector("input"), fbk = el.querySelector(".gfb"), gprev = el.querySelector(".gprev");
    let gmode = fine ? "text" : "none";
    const gshow = () => previewOf(inp, gprev, g.spec);
    inp.oninput = gshow;
    el.querySelectorAll(".keypad button").forEach((b) => (b.onclick = () => {
      if (inp.disabled) return;
      const kk = b.dataset.k;
      if (kk === "⌨") { gmode = gmode === "none" ? "text" : "none"; inp.setAttribute("inputmode", gmode); inp.blur(); inp.focus(); return; }
      typeKey(inp, kk); gshow();
    }));
    const go = () => {
      const v = inp.value.trim(); if (!v) return;
      const r = checkAnswer(g.spec, v);
      if (r.status === "invalid" || r.calc || r.status === "form") /* ronde 7 : bonne valeur, autre forme (exacte, notation scientifique) : on redemande avec le message */ { fbk.innerHTML = `<span class="small">${esc(r.message || "Réponse illisible.")}</span>`; return; } /* 25.11 : calcul au lieu du résultat = on redemande */
      inp.disabled = true; el.querySelector(".gok").remove(); const kp = el.querySelector(".keypad"); if (kp) kp.remove(); gprev.remove();
      if (r.status === "correct") nOk++;
      const dg = r.status === "correct" ? "" : diagPlus({ spec: g.spec, traps: g.traps }, v, g.ask); /* 25.11 : erreur typique nommée */
      /* 26.11 (revue élèves, A8 : « Pas tout à fait. 5 ou plus : on monte » sans la valeur) : la valeur attendue est donnée
         quand l'explication de l'étape ne la contient pas. */
      const gv = g.spec.kind === "value" && isFinite(g.spec.value) ? (g.spec.round ? (+g.spec.value).toFixed(Math.max(0, Math.round(-Math.log10(g.spec.round)))) : String(+(+g.spec.value).toPrecision(10))).replace(".", ",").replace("-", "−") : "";
      const solTxt = String(g.sol || "").replace(/<[^>]+>/g, " ").replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'").replace(/-/g, "−");
      /* 07.12 nuit (testeur FR ronde 6, n° 5 : « Réponse de l'étape : 0,166666667 » alors que le corrigé écrit 1/6) : une valeur
         fractionnaire s'écrit en fraction ; rien n'est ajouté si le corrigé de l'étape a une fraction, une racine ou π. */
      const fr = g.spec.kind === "value" && !g.spec.round && isFinite(g.spec.value) && /\.\d{5,}/.test(String(+g.spec.value)) && Math.abs(+g.spec.value) >= 1e-4 && Math.abs(+g.spec.value - Math.round(+g.spec.value)) > 1e-7 ? (() => { const x = +g.spec.value; for (let d = 2; d <= 60; d++) { const n = Math.round(x * d); if (n && Math.abs(n / d - x) < 1e-9 * Math.max(1, Math.abs(x))) return (n < 0 ? "−" : "") + Math.abs(n) + "/" + d; } return ""; })() : "";
      const shown = !gv || /\\(?:frac|sqrt|pi)/.test(String(g.sol || "")) || new RegExp("(^|[^\\d,])" + gv.replace(/[,.]/g, "\\$&") + "(?![\\d]|,\\d)").test(solTxt);
      const gvShow = fr || gv;
      fbk.innerHTML = `<div class="${r.status === "correct" ? "gok-msg" : "gno-msg"}">${r.status === "correct" ? "✓ Oui." : dg ? escT(dg) : "Pas tout à fait."}${r.status !== "correct" && !shown ? ` Réponse de l'étape : <b>${esc(gvShow)}</b>.` : ""} ${g.sol}</div>`;
      typeset(fbk); k++; step();
    };
    el.querySelector(".gok").onclick = go;
    inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
    inp.focus({ preventScroll: true });
    if (k > 0) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  step();
}

/* 30.11 (file n° 6, décision de l'enseignant du 28.11) : exemples résolus pour l'élève en difficulté, 3 paliers qui
   s'effacent (Engine.exampleStep / exampleResult / exampleTwin). L'exemple est une question jumelle (même notion, même
   niveau, autres nombres) dont le corrigé est montré étape par étape (splitSol, comme la correction pas à pas). */
const exSteps = (t) => splitSol(t.sol) || [t.sol];
function exampleCard(t, upto) {
  const st = exSteps(t), n = upto == null ? st.length : upto;
  return `<div class="qtext ex-q">${boldData(t.q)}</div>${t.fig ? `<div class="figwrap">${t.fig}</div>` : ""}
    <div class="stack ex-steps">${st.slice(0, n).map((x, k) => `<div class="gstep">${st.length > 1 ? `<span class="small muted">Étape ${k + 1} sur ${st.length}</span>` : ""}<div class="sol">${x}</div></div>`).join("")}</div>`;
}
/* Écran d'exemple avant la question : palier 1 = tout résolu, « J'ai compris → à moi » ; palier 2 = les étapes qui
   précèdent la réponse (Engine.exampleCut), l'élève donne la réponse de l'exemple, puis « À moi ». Une seule tentative. */
function screenExample(t, step, eyebrow, go) {
  const st = exSteps(t), cut = step === 2 ? Engine.exampleCut(t) : 0, two = cut > 0;
  h(`<div class="spread">${brand}</div>${sessStopHtml("stop")}<div class="eyebrow">${eyebrow}</div>
  <div class="card pop ex-card"><div class="ex-head">📖 <b>${two ? "Un exemple à finir" : "Un exemple résolu"}</b></div>
  <p class="small muted ex-lead">${two ? "Le début est fait : à toi de trouver la réponse." : "Lis-le étape par étape : ensuite, c'est ton tour."}</p>
  ${exampleCard(t, two ? cut : st.length)}
  ${two ? `<div class="gstep ex-fin"><span class="small muted">Étape ${cut + 1} sur ${st.length} : à toi, trouve la réponse</span><div class="answer gans"><input class="ans gin" id="exans" inputmode="${window.matchMedia("(pointer: fine)").matches ? "text" : "none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Réponse de l'exemple…" aria-label="Réponse de l'exemple"><div class="preview gprev" id="exprev"></div>${keypadHtml(t.spec.kind === "value" && !t.spec.sci ? { ...t.spec, final: true } : t.spec).replace(' id="kp"', "")}</div><div class="gfb" id="exfb"></div></div>` : ""}</div>
  ${qbarHtml(two ? '<button class="btn-sec" id="exidk">Je ne sais pas</button>' : "", two ? '<button class="btn-primary" id="exok">Vérifier</button>' : '<button class="btn-primary" id="exgo">J\'ai compris → à moi</button>')}`);
  const stop = document.getElementById("stop"); if (stop) stop.onclick = sessStop;
  const bindGo = () => { const b = document.getElementById("exgo"); const t0 = performance.now(); b.onclick = (e) => { if (e && e.isTrusted && performance.now() - t0 < 400) return; go(); }; b.focus({ preventScroll: true }); };
  if (!two) return bindGo();
  const inp = document.getElementById("exans"), prev = document.getElementById("exprev"), fbk = document.getElementById("exfb"), card = app.querySelector(".ex-fin");
  let done = false;
  inp.oninput = () => previewOf(inp, prev, t.spec);
  card.querySelectorAll(".keypad button").forEach((b) => (b.onclick = () => { if (inp.disabled) return; const k = b.dataset.k; if (k === "⌨") { inp.setAttribute("inputmode", inp.getAttribute("inputmode") === "none" ? "text" : "none"); inp.blur(); inp.focus(); return; } typeKey(inp, k); previewOf(inp, prev, t.spec); }));
  const fin = (r) => {
    if (done) return; done = true; inp.disabled = true;
    const kp = card.querySelector(".keypad"); if (kp) kp.remove(); prev.remove();
    fbk.innerHTML = `<div class="${r === "ok" ? "gok-msg" : "gno-msg"}">${r === "ok" ? "✓ Oui, c'est ça." : r === "idk" ? "Voici la fin :" : "Pas tout à fait. Voici la fin :"}</div>${st.slice(cut).map((x) => `<div class="sol">${x}</div>`).join("")}`;
    typeset(fbk); if (r === "ok") buzz(true);
    qbarSet("", '<button class="btn-primary" id="exgo">J\'ai compris → à moi</button>'); bindGo();
    fbInView(fbk);
  };
  const ok = () => { const v = inp.value.trim(); if (!v || done) return; const r = checkAnswer(t.spec, v);
    if (r.status === "invalid" || r.status === "form" || r.calc) { fbk.innerHTML = `<span class="small">${esc(r.message || "Réponse illisible.")}</span>`; return; }
    fin(r.status === "correct" ? "ok" : "faux"); };
  document.getElementById("exok").onclick = ok;
  document.getElementById("exidk").onclick = () => fin("idk");
  inp.onkeydown = (e) => { if (e.key === "Enter") ok(); };
}

/* ---- 28.11 (décision de l'enseignant, « d'autres animations, pas trop, juste pour dynamiser », n° 1 à 5) ----
   Des retours, pas un décor : chacune < 0,5 s (défilement des pépites : 0,6 s), aucune n'attend ni ne bloque (pointer-events
   none, rien n'est désactivé pendant), éléments décoratifs aria-hidden, textes réels inchangés dans le DOM. Rien si
   « réduire les animations » (système ; l'app n'a pas de réglage propre). Pas de tremblement sur une erreur (refusé :
   vécu comme une sanction). Style : celui de l'écran d'ouverture (.splash). GIF : tests/_shots/app/animations/. */
const NUG_MINI = () => (typeof NUG_IC === "string" ? NUG_IC : '<i class="nug-dot"></i>'); /* même icône que les compteurs (NUG_IC, src/curriculum.js) */
// n° 1 : bonne réponse → une petite pépite et « +N » partent de la zone de réponse vers le compteur de pépites s'il est
// visible, sinon vers le haut, et s'effacent (≈ 1,1 s ; 28.11 : d'abord 0,45 s puis 0,7 s, pas assez visible).
function nugFly(from, n) {
  if (!(n > 0) || reducedMotion()) return;
  const r = [from, document.getElementById("check"), app.querySelector(".card.pop")].map((e) => e && e.getBoundingClientRect && e.getBoundingClientRect()).find((b) => b && b.width && b.bottom > 0 && b.top < innerHeight);
  if (!r) return;
  const f = document.createElement("div"); f.className = "nugfly"; f.setAttribute("aria-hidden", "true");
  /* 29.11 (commentaire de l'auteur : « on distingue mal l'envolée de pépites ») : pépite et « +N » plus grands, halo doré
     derrière, 4 étincelles qui jaillissent au départ, temps d'arrêt lisible (≈ 0,35 s) avant la montée ; 1,1 s en tout
     (avant 0,7 s). Ne bloque rien (pointer-events: none) : la séance n'est pas rallongée. */
  f.innerHTML = `<i class="nugfly-halo"></i><span class="nugfly-ic">${NUG_MINI()}</span><b>+${n}</b>${[0, 1, 2, 3].map((i) => `<i class="nugfly-spk s${i}">✦</i>`).join("")}`;
  const x0 = Math.min(innerWidth - 128, Math.max(8, r.left + r.width / 2 - 60)), y0 = Math.max(8, r.top + Math.min(r.height, 60) / 2 - 26);
  f.style.left = x0 + "px"; f.style.top = y0 + "px";
  document.body.appendChild(f);
  const tg = [...document.querySelectorAll(".eb-unit, .yp-gems, .yp-row .yp-n")].map((e) => e.getBoundingClientRect()).find((b) => b.width && b.bottom > 0 && b.top < innerHeight);
  const dx = tg ? tg.left + tg.width / 2 - (x0 + 60) : 26, dy = tg ? tg.top + tg.height / 2 - (y0 + 26) : -Math.min(170, y0 + 10);
  const a = f.animate([{ transform: "translate(0,6px) scale(.5)", opacity: 0 }, { transform: "translate(0,-6px) scale(1.3)", opacity: 1, offset: 0.14 },
    { transform: "translate(0,-10px) scale(1.12)", opacity: 1, offset: 0.26 }, { transform: "translate(0,-12px) scale(1.12)", opacity: 1, offset: 0.42 },
    { transform: `translate(${dx * 0.3}px,${dy * 0.55 - 12}px) scale(1.02)`, opacity: 1, offset: 0.7 },
    { transform: `translate(${dx}px,${dy}px) scale(${tg ? 0.55 : 0.9})`, opacity: 0 }], { duration: 1100, easing: "cubic-bezier(.35,.6,.45,1)", fill: "forwards" });
  a.onfinish = () => f.remove(); setTimeout(() => f.remove(), 1600);
}
// n° 2 : bilan → le nombre de pépites gagnées défile de 0 à N (0,6 s). Le texte réel reste « +N » dans le DOM : le chiffre
// affiché pendant le défilement est un compteur CSS (@property --ypc, style.css) ; sans @property, rien ne défile.
function ypCount() {
  const c = app.querySelector(".yp-cnt"); if (!c || reducedMotion() || !(+c.style.getPropertyValue("--n") > 1) || !(window.CSS && CSS.registerProperty)) return;
  c.classList.add("cnt"); setTimeout(() => c.classList.remove("cnt"), 800);
}
// n° 5 : barre de la séance qui se remplit en glissant : à la réponse (seanceBarDone : largeur « après »), puis d'un écran au
// suivant depuis la dernière largeur affichée (seanceBar, appelée par h()). Jamais à reculons (« Refaire » garde la largeur).
function seanceBar() {
  const i = app.querySelector(".eyebrow .pbar > i"); if (!i || !session) { if (!i) sbLast = null; return; }
  const to = parseFloat(i.style.width) || 0, from = sbLast && sbLast.s === session ? sbLast.w : null;
  if (from !== null && from > to) i.style.width = from + "%";
  sbLast = { s: session, w: Math.max(to, from || 0) };
  if (from === null || from >= to || reducedMotion()) return;
  i.style.transition = "none"; i.style.width = from + "%"; void i.offsetWidth; i.style.transition = ""; i.style.width = to + "%";
}
function seanceBarDone() {
  const p = app.querySelector(".eyebrow .pbar[data-done]"), i = p && p.firstElementChild; if (!i || !session) return;
  const w = Math.max(+p.dataset.done || 0, parseFloat(i.style.width) || 0);
  i.style.width = w + "%"; sbLast = { s: session, w };
}

// Petit message éphémère.
function toast(msg, ms = 2200, cls) {
  const t = document.createElement("div");
  t.className = "toast pop" + (cls ? " " + cls : ""); /* 28.11 (animations, n° 3) : « shine » = éclat doré (pépite polie) */ t.setAttribute("role", "status"); t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

/* 28.11 (enseignant, GIF du bilan : la gerbe de symboles π √ ∞ partait en pile au centre et faisait une tache bleue) :
   gerbe d'ÉTINCELLES DORÉES ✦ (style de l'écran d'ouverture), en éventail depuis le haut de la carte concernée, ≈ 0,8 s,
   décorative, rien en mouvement réduit. Réservée aux GRANDS MOMENTS (nouveau grade, nouveau badge, « Ton niveau monte ! ») :
   plus de gerbe à chaque bonne réponse (la pépite qui s'envole suffit). burst() sans carte (leçons actives, QCM, sujet,
   exercices riches) ne fait plus rien. */
function burst(el) {
  if (!el || !el.getBoundingClientRect || reducedMotion()) return;
  const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
  const b = document.createElement("div"); b.className = "burst"; b.setAttribute("aria-hidden", "true");
  // carte : éventail vers le haut depuis son bord supérieur ; élément près du haut de l'écran (titre) : tout autour, aplati
  const top = r.top < 140, cx = r.left + Math.min(r.width, 300) / 2 + (top ? 0 : (r.width - Math.min(r.width, 300)) / 2), cy = top ? r.top + r.height / 2 : Math.max(12, r.top + 18), N = 16;
  for (let i = 0; i < N; i++) {
    const s = document.createElement("span"), a = top ? 2 * Math.PI * (i / N) + (Math.random() - 0.5) * 0.3 : Math.PI * (1.08 + 0.84 * (i / (N - 1))) + (Math.random() - 0.5) * 0.12, d = (70 + Math.random() * 90) * (top ? 1.1 : 1);
    s.textContent = "✦"; s.className = i % 3 ? "" : "deep";
    s.style.left = cx + (Math.random() - 0.5) * Math.min(r.width * 0.5, 160) + "px"; s.style.top = cy + "px"; s.style.fontSize = 10 + Math.random() * 14 + "px";
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d * (top ? 0.55 : 1) + "px"); s.style.setProperty("--r", (Math.random() * 90 - 45) + "deg");
    s.style.animationDelay = Math.round(Math.random() * 90) + "ms";
    b.appendChild(s);
  }
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 1000);
}
// La carte est souvent sous le pli au téléphone (360 × 640) : sinon, les étincelles partent du titre du bilan.
const bigMoment = () => { const c = app.querySelector(".grade-up, .bdg-new"), v = c && c.getBoundingClientRect(); burst(v && v.top < innerHeight - 40 && v.bottom > 0 ? c : app.querySelector("h2") || c); };

// Identifiant anonyme de l'appareil (aléatoire, sans lien avec une personne) : sert uniquement à compter les testeurs.
function deviceId() {
  try {
    let id = localStorage.getItem("m2m-device");
    if (!id) { id = Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4); localStorage.setItem("m2m-device", id); }
    return id;
  } catch (e) { return ""; }
}
function ping(ev, extra = {}) {
  try {
    if (!VOTE_ENDPOINT || location.protocol !== "https:" || /claude/.test(location.hostname) || isAuthor() || location.hash === "#auteur" || /^#parent/.test(location.hash) || !statsOk()) return; /* 24.11 : rien depuis l'espace parent */
    if (ev === "open") { if (localStorage.getItem("m2m-ping") === day()) return; localStorage.setItem("m2m-ping", day()); errFlush(); /* 27.11 : journal d'erreurs */ }
    /* 12.12 (/app, (l)) : arrivée par un lien partagé (?p=1) : dite une seule fois, avec le « open » ; aucun autre identifiant */
    if (ev === "open" && UI.viaP === 1) { extra = { ...extra, via: "partage" }; UI.viaP = 2; uiSave(); }
    collect({ ev, dev: deviceId(), date: day(), ...extra });
  } catch (e) {}
}

// Signaux muets (20.11) : ce que les élèves font sans le dire, pour repérer les questions qui posent problème.
// Une ligne anonyme par question jouée (issue, essais, réponses illisibles, durée, aide utilisée, 1re réponse fausse)
// et par leçon (durée, devine / défis / passé). Rien de nominatif ; un mot tapé à la place d'un calcul est remplacé par
// « [texte] ». La ligne part quand l'élève quitte l'écran ; un instantané part aussi si l'app passe en arrière-plan
// (même uid : l'analyse garde la dernière). Consultation par lien (#q-…, #l-…) et démo de l'accueil : rien n'est envoyé.
// Codes : issue ok1 / ok2 / faux / partiel / idk (je ne sais pas) / facile / pasvu / quitte (écran quitté sans répondre) / lue ;
// aide : r rappel ouvert, g pas à pas guidé, e une étape de correction (répété), s correction complète, x refaire ;
// 30.11 : v « Voir un exemple » touché, 1 / 2 exemple automatique avant la question (résolu / à finir) ;
// leçon active : D devine juste / d devine faux, f un défi réussi (répété), P défis passés.
var sig = null;
const sigSec = (S) => Math.round((Date.now() - S.t0) / 1000);
const sigAide = (S, c) => { if (S && !(c !== "e" && c !== "f" && S.aide.includes(c))) S.aide += c; };
function sigRep(v) {
  const s = String(v || "").replace(/\s+/g, " ").trim().slice(0, 24);
  return /[a-zà-ÿ]{3,}/i.test(s.toLowerCase().replace(/sqrt|racine|sin|cos|tan|log|ln|pi/g, "")) ? "[texte]" : s;
}
function sigSend(S) {
  if (!S || !canSend()) return;
  const p = state && state.profile, niveau = p ? statNiveau(p) : "";
  const { t0, ...rec } = S;
  try { collect({ ...rec, sec: S.sec != null ? S.sec : sigSec(S), niveau, dev: deviceId(), date: day() }, true); } catch (e) {}
}
function sigOpen(rec) { sigClose(); sig = { uid: Math.random().toString(36).slice(2, 10), t0: Date.now(), aide: "", issue: "", ...rec }; return sig; }
function sigClose() { if (!sig) return; if (!sig.issue) sig.issue = "quitte"; sigSend(sig); sig = null; }
function sigWatchLesson(S) { if (S) app.querySelectorAll(".card details.lesson").forEach((d) => d.addEventListener("toggle", () => { if (d.open) sigAide(S, "r"); })); }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && sig) sigSend({ ...sig, issue: sig.issue || "quitte" }); });

// Commentaire libre (facultatif) : envoyé avec le code de la question, la classe et l'identifiant anonyme de l'appareil.
// Envois vers la feuille Google : seulement depuis le site publié (jamais depuis les pages de test ni claude.ai).
const canSend = () => VOTE_ENDPOINT && location.protocol === "https:" && !/claude/.test(location.hostname) && !isAuthor() && statsOk();
// Appareil de l'auteur (20.11) : …/#auteur le marque une fois pour toutes (…/#auteur-off pour annuler). Il n'envoie alors
// plus ni visites, ni séances, ni signaux muets, ni votes, ni chapitre du moment : les statistiques ne comptent que les
// élèves. Ses commentaires 💬 partent toujours, étiquetés « auteur ».
function isAuthor() { try { return localStorage.getItem("m2m-auteur") === "1"; } catch (e) { return false; } }
try { if (isAuthor()) document.documentElement.classList.add("auteur"); } catch (e) {} /* 24.11 : affiche les identifiants de question */
const commentBox = (title = "💬 Un commentaire sur cette question ?", ph = "Une erreur, une consigne pas claire, une idée… (n'écris pas ton nom)", code = "") =>
  `<details class="cmt"${code ? ` data-code="${code}"` : ""}><summary>${title}</summary><textarea class="cmt-t" maxlength="500" rows="3" placeholder="${ph}"></textarea>
  <div class="spread"><span class="small muted cmt-ok"></span><button class="small cmt-s">Envoyer</button></div></details>`;
function bindComment(root, code) {
  root.querySelectorAll("details.cmt").forEach((box) => {
    const b = box.querySelector(".cmt-s"), ta = box.querySelector(".cmt-t"), ok = box.querySelector(".cmt-ok");
    if (!b || b.dataset.bound) return;
    b.dataset.bound = 1;
    b.onclick = () => {
      const text = ta.value.trim();
      if (!text) { ok.textContent = "Écris d'abord ton commentaire."; return; }
      comment(box.dataset.code || code, text);
      ta.value = ""; ta.disabled = true; b.disabled = true; ok.textContent = "Merci ! Ton commentaire est envoyé.";
    };
  });
}
// Commentaire tapé mais pas envoyé (22.11, retour de l'auteur) : un clic sur un autre bouton (Continuer, Vérifier…)
// l'envoie aussi, au lieu de le perdre. « Fermer » (✕) de la fenêtre 💬 reste une annulation.
function flushComments(except) {
  document.querySelectorAll("details.cmt").forEach((box) => {
    const b = box.querySelector(".cmt-s"), ta = box.querySelector(".cmt-t");
    if (b && ta && b !== except && !ta.disabled && ta.value.trim()) b.click();
  });
  const sheet = document.getElementById("fabs"), fg = document.getElementById("fabg"), ft = document.getElementById("fabt");
  if (sheet && fg && ft && fg !== except && ft.value.trim()) fg.click();
}
// Carte collector (22.11) : un clic n'importe où sur le cadre d'un grade atteint l'ouvre, pas seulement sur l'image.
document.addEventListener("click", (e) => { const g = e.target.closest && e.target.closest(".grade-open, .grade-now, .grade-up, .grades li.ok, .grades li.cur"); if (!g) return; const o = g.matches(".grade-open") ? g : g.querySelector(".grade-open"); if (o) gradeCard(o.dataset.g); });
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("button");
  if (!b || b.matches(".cmt-s, #fabg, #fabx, #fabc") || b.closest("details.cmt, #fabs")) return;
  flushComments(b);
}, true);
// Rappel de cours : « clair » ou « pas compris » (+ commentaire). « Pas compris » : la leçon sera reproposée.
function bindLessonFeedback(root) {
  root.querySelectorAll(".lfb").forEach((box) => {
    if (box.dataset.bound) return;
    box.dataset.bound = 1;
    const id = box.dataset.id;
    box.querySelectorAll("button[data-v]").forEach((b) => (b.onclick = () => {
      vote("lecon-" + id, b.dataset.v === "up" ? "up" : "down");
      box.querySelectorAll("button[data-v]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      const msg = box.querySelector(".lfb-msg");
      if (b.dataset.v === "down") {
        if (state && state.notions[id]) { state.notions[id].lessonSeen = false; Badges.onLessonDown(state, id); save(); }
        msg.textContent = "Merci. Dis-nous ce qui n'est pas clair : on améliorera ce rappel.";
        const d = box.parentNode.querySelector("details.cmt"); if (d) d.open = true;
      } else msg.textContent = "Merci !";
    }));
  });
  bindComment(root, "");
}

function comment(code, text) {
  try {
    const p = state && state.profile, niveau = p ? statNiveau(p) : "";
    state.comments = (state.comments || []).concat({ code, text, date: day() }).slice(-50);
    Badges.onFeedback(state);
    save();
    if (VOTE_ENDPOINT && location.protocol === "https:" && !/claude/.test(location.hostname)) collect({ ev: "comment", code, text: text.slice(0, 500), niveau: (isAuthor() ? "auteur · " : "") + niveau, dev: deviceId(), date: day() });
  } catch (e) {}
}

function vote(code, v) {
  try {
    state.votes = state.votes || {};
    if (v !== "facile") Badges.onFeedback(state);
    state.votes[code] = { v, date: day() };
    save();
    if (canSend()) collect({ code, vote: v, date: day(), dev: deviceId() });
  } catch (e) {}
}

// Début et fin de séance (anonymes) : classe, format ; à la fin, nombre de questions, score, durée en minutes.
const sessionInfo = () => ({ niveau: state ? statNiveau(state.profile) : "", fmt: session.carnet ? "carnet" : session.ctest ? "competence" : session.prep ? (session.prepKind ? "test-" + session.prepKind : "test") : session.dig ? "creuser" : session.weekly ? "semaine" : session.fmt || "" });
/* 27.11 (agent poids, tools/poids.md) : histoires (src/histoire.js), questions curieuses (src/curieux.js) et présentations
   (src/presente.js) forment le paquet « x » de la version publiée (docs/p-x.js) : chargé en arrière-plan après le premier
   écran, ou à la première ouverture d'une de ces pages. Dans dist/ et les pages de test, tout est déjà là (xReady). */
const xReady = () => typeof Curieux !== "undefined" || typeof window.loadPack !== "function";
/* 08.12 (/entretien, CHAPITRES À LA DEMANDE ; tools/poids.md § « Chapitres à la demande ») : dans la version publiée (docs/),
   les chapitres différés d'une classe (build.py, marques « // @chapitre ») ne sont exécutés qu'à la demande (window.loadChap).
   Tout écran qui tire des questions passe par Chap.need(ids, suite) : ids = notions, null = tous les chapitres de la classe
   (écrans multi-chapitres : préparation, Jour J, À polir, compétences, positionnement). Sources, dist/ et pages de test :
   tout est déjà là (window.chapOk absent). Hors ligne, chapitre jamais chargé : message, retour à l'accueil. */
const Chap = {
  ok: (ids) => typeof window.chapOk !== "function" || window.chapOk(ids || null),
  need(ids, f) {
    if (Chap.ok(ids)) return f();
    const t = setTimeout(() => h('<section class="card" style="margin:24px 16px"><p class="muted">Chargement du chapitre…</p></section>'), 250);
    window.loadChap(ids || null).then(() => { clearTimeout(t); f(); }, () => { clearTimeout(t); homeTab = "today"; screenHome(); toast("Pas de connexion : ce chapitre n'est pas encore sur cet appareil. Réessaie une fois connecté."); });
  },
};
/* Filet (version publiée) : une question tirée d'un chapitre pas encore chargé est notée (window.__chapMiss, contrôlé par
   tools/test_paquets.py) et son chapitre est chargé pour la suite. */
if (typeof window.chapOk === "function") { const b0 = Engine.build; Engine.build = function (id) { if (!window.chapOk([id])) { (window.__chapMiss = window.__chapMiss || []).push(id); window.loadChap([id]).catch(() => {}); } return b0.apply(this, arguments); }; }
function withX(f) {
  if (xReady()) return f();
  window.loadPack("x").then(f, () => toast("Pas de connexion : cette partie de l'app n'est pas encore sur cet appareil. Réessaie une fois connecté."));
}
/* 04.12 (commentaire de l'enseignant, page-accueil : « Bonus : trésor caché » affiché alors que les trésors du jour étaient
   déjà ouverts, « promesse non tenue ») : le bouton n'apparaît que s'il reste un trésor caché à découvrir AUJOURD'HUI
   (dailyLeft) ; sinon, une histoire des Chercheurs d'or s'il en reste une aujourd'hui ; sinon rien. */
const curBonus = () => (typeof Curieux !== "undefined" && Curieux.available(state).length && dailyLeft("cur") ? '<button class="btn-primary" id="curbonus">🔍 Bonus : un trésor caché</button>'
  : typeof Histoire !== "undefined" && dailyLeft("hist") ? '<button class="btn-primary" id="curbonus" data-b="hist">📜 Bonus : une histoire de Chercheurs d\'or</button>' : "");
// ---------------- Question curieuse (21.11) ----------------
// Les maths cachées dans une situation : 1. Ton pari (intuition), 2. On vérifie (calcul), 3. Ce que tu as utilisé.
// Facultatif : ni Mathélo, ni série, ni carnet d'erreurs. back : écran de retour.
// Signaux muets (21.11) : une ligne « q » par question curieuse, genre « curieux », code cur-… ; aide : P pari juste,
// p pari faux, s réponse affichée ; issue ok1 / ok2 / faux / idk / quitte. Rien n'est envoyé en consultation par lien.
/* 29.11 soir (décision de l'enseignant : « bloquer à une fois par jour », « ça peut faire un incentive pour revenir ») :
   Trésors cachés et Chercheurs d'or = UN nouveau par jour chacun, + 1 le jour où la fouille du jour (ex-récolte, 09.12) est faite ; une fois
   ouvert, il compte (le rouvrir le même jour ne coûte rien : bouton « Reprendre ») ; les déjà découverts restent consultables
   (relire ne compte pas). Les liens partagés (#q-cur-…) et le « secret du logo » ne passent pas par ici. */
function dailyList(kind) { const t = day(); if (!state.daily || state.daily.date !== t) state.daily = { date: t, cur: [], hist: [] }; return state.daily[kind] || (state.daily[kind] = []); }
/* 06.12 (enseignant : « on autorise 2 par jour, il faudra limiter à 1 par jour ») : plus de bonus après la fouille du jour. */
function dailyMax() { return 1; }
function dailyLeft(kind) { return !!state && dailyList(kind).length < dailyMax(); }
function openCur(back, from = "") {
  if (typeof Curieux === "undefined") return back();
  if (!state || dailyLeft("cur")) { const q = Curieux.pick(state); if (q && state) { dailyList("cur").push(q.key); save(); } return screenCurious(q, back, from); }
  return screenDailyDone("cur", back, from);
}
function openHist(back, k0) {
  if (!state || dailyLeft("hist")) { const k = k0 != null && !isNaN(k0) ? k0 : Histoire.pick(state).k; if (state) { dailyList("hist").push(k); save(); } return screenHistory(k, back); }
  return screenDailyDone("hist", back);
}
function screenDailyDone(kind, back, from = "") {
  const cur = kind === "cur", L = dailyList(kind), bonus = false; /* 06.12 : plus de déblocage par la fouille du jour */
  const curT = (key) => { try { const q = Curieux.build(key); return q ? q.titre || "Trésor" : ""; } catch (e) { return ""; } };
  const item = (x, i, pre) => cur ? (curT(x) ? `<button class="btn-sec" data-dd="${pre}${i}">${esc(curT(x))}</button>` : "") : HISTOIRE[x] ? `<button class="btn-sec" data-dd="${pre}${i}">${esc(HISTOIRE[x].titre)}</button>` : "";
  const all = cur ? (state.curSeen || []).filter((x) => !L.includes(x)).slice().reverse() : HISTOIRE.map((H, k) => k).filter((k) => (state.histSeen || []).includes(HISTOIRE[k].titre) && !L.includes(k));
  h(`${brand}${backTop("ddb0")}<div class="eyebrow">${cur ? "🔍 Trésors cachés" : "📜 Chercheurs d'or"}</div>
  <div class="card pop stack"><h2>${cur ? "Le prochain trésor t'attend demain" : "La prochaine histoire t'attend demain"}</h2>
  <p>${bonus ? `Tu as découvert ${cur ? "celui" : "celle"} du jour. Fais ta fouille du jour : elle t'en débloque ${cur ? "un" : "une"} de plus aujourd'hui.` : `Tu as découvert ${cur ? "ceux" : "celles"} du jour. Reviens demain pour ${cur ? "un nouveau trésor" : "une nouvelle histoire"} !`}</p></div>
  ${L.length ? `<div class="card stack"><b>Aujourd'hui</b><span class="small muted">Tu peux ${cur ? "le" : "la"} reprendre quand tu veux.</span>${L.map((x, i) => item(x, i, "t")).join("")}</div>` : ""}
  ${all.length ? `<details class="card stack"><summary><b>Déjà découverts (${all.length})</b></summary><div class="stack">${all.map((x, i) => item(x, i, "a")).join("")}</div></details>` : ""}
  ${bonus ? '<button class="btn-primary btn-big" id="ddgo">▶ Ma fouille du jour</button>' : ""}<button class="btn-ghost" id="ddb">Retour</button>`);
  const open = (x) => (cur ? screenCurious(Curieux.build(x), back, from) : screenHistory(x, back));
  app.querySelectorAll("[data-dd]").forEach((b) => (b.onclick = () => { const v = b.dataset.dd, i = +v.slice(1); open(v[0] === "t" ? L[i] : all[i]); }));
  const go = document.getElementById("ddgo"); if (go) go.onclick = () => { homeTab = "today"; startSession(); };
  document.getElementById("ddb").onclick = back; const b0 = document.getElementById("ddb0"); if (b0) b0.onclick = back;
}
/* 11.12 (commentaire auteur : « Beaucoup de gens se trompent ici : c'est tout l'intérêt ! Cette phrase qui revient n'est pas
   très utile. Boring. Ou alors la changer et l'adapter ») : pari raté → une phrase courte qui renvoie au calcul, variée et
   stable pour une même question (choisie d'après le titre), parfois rien. */
const CUR_MISS = ["Le calcul ci-dessous montre pourquoi.", "Regarde le calcul : c'est lui qui tranche.", "L'intuition se trompe souvent ici ; le calcul, non.", "", "Vérifie avec le calcul, puis relis l'explication.", ""];
function curBetMiss(q) { let h = 0; const t = String((q && q.titre) || ""); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return CUR_MISS[Math.abs(h) % CUR_MISS.length]; }
function screenCurious(q, back, from = "", nextFn) { KP_TXT = ""; /* 13.12 : pas de casse héritée de la question précédente (keyCase) */ /* 03.12 : nextFn = « suivant » imposé (Explorer au hasard) */
  if (!q) { toast("Pas encore de trésor caché pour toi : ils arrivent avec les notions vues en classe."); return back(); }
  if (state) { state.curSeen = [...(state.curSeen || []).filter((k) => k !== q.key), q.key].slice(-20); save(); }
  const F = CUR_FAM[q.fam] || { label: "Question curieuse", ic: "🤔" };
  /* 28.11 (testeur : « 200/3 » refusé pour 66,666667) : valeur non décimale finie sans arrondi précisé → accepter au centième (et la fraction exacte) */
  const roundC = q.calc.round || (!q.calc.range && Math.abs(q.calc.value * 1e4 - Math.round(q.calc.value * 1e4)) > 1e-6 ? 0.01 : 0);
  const spec = { kind: "value", value: q.calc.value, ...(roundC ? { round: roundC } : {}), ...(/probabilit/i.test(q.calc.label) && /en %/.test(q.calc.label) ? { pctIn: true } : {}) }; /* 11.12 (commentaire auteur, cur-mere : « accepter une réponse en format décimal ») : probabilité demandée en % → décimal ou fraction aussi acceptés */ // calcul tapé accepté (commentaire du 21.11), même au CO
  /* 08.12 (commentaire de l'auteur sur cur-pise) : trésor qui utilise la trigonométrie (vue en classe : CURIEUX.available) → touches sin, cos, tan */
  if (((CURIEUX.find((c) => c.key === q.key) || {}).uses || []).some((u) => /^(trigo|trigexact|sinlaw)$/.test(u))) spec.trigKeys = true;
  h(`${brand}${backTop("cback0")}<div class="eyebrow">${F.ic} Trésors cachés · ${F.label}</div>
  <div class="card pop stack"><h2>${q.titre}</h2><div class="qtext">${q.q}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}
    <div class="act-step"><div class="act-h"><span class="act-n">1</span> Ton pari</div><p>${q.bet.q}</p>
      <div class="seg" id="cbet">${q.bet.choices.map((c, i) => `<button type="button" data-i="${i}">${c}</button>`).join("")}</div><div id="cbfb" aria-live="polite"></div></div>
    <div class="act-step" id="cs2" hidden><div class="act-h"><span class="act-n">2</span> On vérifie</div><p>${q.calc.label}</p>
      <div class="answer"><input class="ans" id="cans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
      <div class="preview" id="cprev"></div>${keypadHtml(spec)}
      <div class="actions"><button class="btn-primary" id="cok">Vérifier</button><button class="btn-sec" id="cidk">Voir la réponse</button></div></div><div id="cfb" aria-live="polite"></div></div>
    <div class="act-step" id="cs3" hidden><div class="act-h"><span class="act-n">3</span> Le fin mot</div><div class="sol">${q.reveal}</div>
      <div class="rule"><b>🧠 Ici, tu as utilisé</b> ${q.outil}</div><p class="small muted code cur-code">${q.code}</p></div>
  </div>
  <button type="button" class="qrecap" id="qrecap" hidden aria-expanded="false"><span class="qr-tag">📌 Énoncé</span><span class="qr-txt">${boldData(q.q)}</span></button>
  ${"" /* 29.11 (commentaire de l'auteur sur cur-tva) : rappel de l'énoncé collé en haut quand on fait défiler, comme dans les problèmes (bindRecap) */}
  <button class="btn-primary btn-big" id="cnext" hidden>${nextFn ? "🎲 Suivant au hasard" : dailyLeft("cur") ? "Un autre trésor caché" : "Le prochain trésor : demain"}</button>
  <button class="btn-ghost" id="cback">Retour</button>`);
  pageQ = q.code; bindRecap();
  const S = from ? sigOpen({ ev: "q", code: q.code, d: 0, kind: "curieux", fmt: from }) : null;
  const $ = (x) => document.getElementById(x), inp = $("cans"), prev = $("cprev");
  const show = (el) => { el.hidden = false; el.classList.add("pop"); typeset(el); setTimeout(() => el.scrollIntoView && el.scrollIntoView({ behavior: "smooth", block: "start" }), 60); };
  let betOk = null, tries = 0;
  app.querySelectorAll("#cbet button").forEach((b) => (b.onclick = () => {
    betOk = +b.dataset.i === q.bet.good;
    if (S) sigAide(S, betOk ? "P" : "p");
    app.querySelectorAll("#cbet button").forEach((x) => (x.disabled = true));
    b.setAttribute("aria-pressed", "true");
    $("cbfb").innerHTML = `<div class="small muted">Pari noté. Vérifions par le calcul !</div>`;
    show($("cs2")); if (window.matchMedia("(pointer: fine)").matches) inp.focus();
  }));
  inp.oninput = () => previewOf(inp, prev, spec);
  bindKeypad(() => inp, () => previewOf(inp, prev, spec));
  // Estimation (Fermi) : toute valeur dans la fourchette est juste ; à un facteur 2 près, l'ordre de grandeur est bon.
  const rangeCheck = (v) => {
    let x; try { const t = Expr.parse(stripUnit(v).replace(/[\s'’]/g, "")); if (Expr.vars(t).size) throw new Error("La réponse est un nombre : pas de lettre."); x = Expr.evaluate(t); } catch (e) { return { status: "invalid", message: e.message }; }
    const [lo, hi] = q.calc.range;
    if (x >= lo - 1e-9 && x <= hi + 1e-9) return { status: "correct" };
    if (x >= lo / 2 && x <= hi * 2) return { status: "close", message: "Le bon ordre de grandeur ! Vérifie tes calculs pour t'approcher encore." };
    return { status: "wrong" };
  };
  const finish = (calcOk, idk) => {
    if (calcOk && state && typeof Mineraux !== "undefined") { Mineraux.onCur(state, q.key); save(); } /* 06.12 : minéraux (trésors différents trouvés) */
    if (S) { S.issue = calcOk ? (tries === 0 ? "ok1" : "ok2") : idk && tries === 0 ? "idk" : "faux"; S.essais = tries + (calcOk ? 1 : 0); S.sec = sigSec(S); if (idk) sigAide(S, "s"); }
    inp.disabled = true; ["kp", "cok", "cidk"].forEach((x) => $(x) && $(x).remove()); prev.remove();
    app.querySelectorAll("#cbet button").forEach((x) => { if (+x.dataset.i === q.bet.good) x.classList.add("act-ok-btn"); else if (x.getAttribute("aria-pressed") === "true") x.classList.add("act-wrong"); });
    const val = (q.calc.range ? "environ " : "") + String(+(+q.calc.value).toFixed(roundC ? Math.max(0, -Math.floor(Math.log10(roundC))) : 4)).replace(/^\d+/, (i) => i.replace(/\B(?=(\d{3})+(?!\d))/g, "'")).replace(".", ",");
    $("cfb").innerHTML = `<div class="fb ${calcOk ? "ok" : "hint"} pop">${calcOk ? "✓ Juste !" : "Réponse : " + val}
      <span>${betOk ? "Et ton intuition était la bonne : bravo !" : "Ton pari était : « " + q.bet.choices[+app.querySelector('#cbet button[aria-pressed="true"]').dataset.i] /* 29.11 : comme sur le bouton (HTML et formules du générateur), plus d'échappement */ + " ». La bonne réponse : « " + q.bet.choices[q.bet.good] + " ». " + curBetMiss(q)}</span></div>`;
    typeset($("cfb")); /* 29.11 (commentaire de l'auteur sur cur-carre50 : « \\((30 + 2)^2 = …\\) » en TeX brut dans le message) : formules du pari composées */
    show($("cs3")); $("cnext").hidden = false;
  };
  const go = () => {
    const v = inp.value.trim(); if (!v) return;
    const r = q.calc.range ? rangeCheck(v) : checkAnswer(spec, v);
    if (r.status === "correct") return finish(true);
    if (r.status === "invalid" || r.status === "form") { if (S) S.illis = (S.illis || 0) + 1; $("cfb").innerHTML = `<div class="fb hint pop">${escT(r.message || "Écris un nombre.")}</div>`; return; }
    if (S && !S.rep1) S.rep1 = sigRep(v);
    tries++;
    if (tries >= 2) return finish(false);
    $("cfb").innerHTML = `<div class="fb hint pop">${r.status === "close" ? escT(r.message || "Presque !") : "Pas tout à fait. Encore un essai ?"}</div>`;
  };
  $("cok").onclick = go; inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
  $("cidk").onclick = () => finish(false, true);
  $("cnext").onclick = () => (nextFn ? nextFn() : openCur(back, from));
  $("cback").onclick = back; $("cback0").onclick = back;
}

// ---------------- Histoire des maths (22.11) ----------------
// Le récit, son illustration, puis « À toi » : une application directe, deux essais, puis la réponse expliquée.
function screenHistory(k, back, nextFn) { KP_TXT = ""; /* 13.12 : pas de casse héritée de la question précédente (keyCase) */ /* 03.12 : nextFn = « suivant » imposé (Explorer au hasard) */
  /* 27.11 (commentaire de l'auteur, hist-25 : « 26 au cube … accès sur la calculatrice ») : pavé adapté. « À toi » : résultat
     seul, sauf exercice marqué calc (puissances à calculer : le calcul n'y est pas la compétence) ; « Pour aller plus loin » et
     « Défi expert » (histStep) : pavé de calcul (puissance, racine, π). */
  const H = HISTOIRE[k], E = H.ex(), spec = Object.assign(E.calc ? { kind: "value", value: E.value } : { kind: "value", value: E.value, final: true },
    /* 09.12 (commentaire auteur, hist-252) : probabilité (E.proba) en fraction, décimal (au millième) ou % (touche %) ; E.round : arrondi admis */
    E.round ? { round: E.round } : {}, E.proba ? { pctOk: true, round: E.round || 0.001 } : {});
  /* 11.12 (commentaire auteur, hist-346 : « 22/13 n'a pas été accepté ») : l'énoncé demandait « (au centième) » mais la réponse
     attendue n'avait pas d'arrondi déclaré : seule la valeur arrondie (1,69) passait, la valeur exacte 22/13 était comptée fausse.
     Arrondi lu dans l'énoncé quand l'histoire n'en déclare pas. */
  if (!spec.round) { const m = /au (centième|dixième|millième)|à l'unité/.exec(String(E.q || "")); if (m) spec.round = m[1] === "centième" ? 0.01 : m[1] === "dixième" ? 0.1 : m[1] === "millième" ? 0.001 : 1; }
  Histoire.seen(state, k); save();
  h(`${brand}${backTop("hback0")}<div class="eyebrow">📜 Chercheurs d'or · ${H.t}</div>
  <div class="card pop stack hist-story"><h2>${H.titre}</h2><div class="figwrap">${H.fig(E)}</div><p>${H.txt}</p>
    <div class="act-step"><div class="act-h"><span class="act-n">✍️</span> À toi</div><div class="qtext">${E.q}</div>
      <div class="answer"><input class="ans" id="hans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
      <div class="preview" id="hprev"></div>${keypadHtml(spec)}
      <div class="actions"><button class="btn-primary" id="hok">Vérifier</button><button class="btn-sec" id="hidk">Voir la réponse</button></div></div><div id="hfb" aria-live="polite"></div>
      ${scratchHtml() /* 27.11 (commentaire de l'auteur, hist-21 : « zone brouillon ici aussi ») */}</div><div id="hmore"></div>
    <p class="small muted">Lien avec : ${H.lien}</p></div>
  <button class="btn-primary btn-big" id="hnext">${nextFn ? "🎲 Suivant au hasard" : dailyLeft("hist") ? "Une autre histoire" : "La prochaine histoire : demain"}</button>
  <button class="btn-ghost" id="hback">Retour</button>`);
  pageQ = "hist-" + k;
  typeset(app); bindScratch(null);
  const $ = (x) => document.getElementById(x), inp = $("hans"), prev = $("hprev");
  let tries = 0;
  const finish = (ok) => {
    inp.disabled = true; ["kp", "hok", "hidk"].forEach((x) => $(x) && $(x).remove()); prev.remove();
    $("hfb").innerHTML = `<div class="fb ${ok ? "ok" : "hint"} pop">${ok ? "✓ Juste !" : "Réponse : " + (E.proba || E.round ? (Number.isInteger(E.value * 1e4) ? "" : "≈ ") + histFmt(+E.value.toFixed(4)) /* 09.12 : 1/36 → ≈ 0,0278 (la fraction est dans le corrigé) */ : histFmt(E.value)) /* 06.12 (/contenu, parcours) : virgule décimale, comme histStep */}<div class="sol">${E.sol}</div></div>`;
    typeset($("hfb"));
    histMore(H, $("hmore"));
  };
  const go = () => {
    const v = inp.value.trim(); if (!v) return;
    const r = checkAnswer(spec, v);
    if (r.status === "correct") return finish(true);
    if (r.status === "invalid" || r.status === "form") { $("hfb").innerHTML = `<div class="fb hint pop">${escT(r.message || "Écris un nombre.")}</div>`; return; }
    if (++tries >= 2) return finish(false);
    $("hfb").innerHTML = `<div class="fb hint pop">${r.status === "close" ? escT(r.message || "Presque !") : "Pas tout à fait. Encore un essai ?"}</div>`;
  };
  inp.oninput = () => previewOf(inp, prev, spec);
  bindKeypad(() => inp, () => previewOf(inp, prev, spec));
  $("hok").onclick = go; inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
  $("hidk").onclick = () => finish(false);
  $("hnext").onclick = () => (nextFn ? nextFn() : openHist(back));
  $("hback").onclick = back; $("hback0").onclick = back;
  window.scrollTo(0, 0);
}

// Histoires, applications poussées (24.11, demande de l'auteur : « les applications restent très simples », surtout pour
// les plus âgés) : après l'application directe, « 🚀 Pour aller plus loin » (problème en 2–3 étapes, tous) et, dès la
// 1re du sec. II (grade ≥ 12), « 🎓 Défi expert ». H.plus() / H.expert() : { intro, steps: [{ q, value, sol, round? }] }.
const histFmt = (v) => String(v).replace(".", ",").replace(/^(-?\d+)/, (m) => m.replace(/\B(?=(\d{3})+(?!\d))/g, "'"));
function histMore(H, box) {
  if (!box) return;
  const adv = state && state.profile && (state.profile.grade >= 12 || state.profile.system === "FR" && state.profile.grade >= 12);
  const opts = [H.plus && ["plus", "🚀 Pour aller plus loin"], H.expert && adv && ["expert", "🎓 Défi expert"]].filter(Boolean);
  if (!opts.length) return;
  box.innerHTML = `<div class="row hist-more">${opts.map(([k, t]) => `<button type="button" class="btn-sec" data-more="${k}">${t}</button>`).join("")}</div>`;
  box.querySelectorAll("[data-more]").forEach((b) => (b.onclick = () => {
    const P = H[b.dataset.more](), steps = P.steps; let i = 0, juste = 0;
    box.innerHTML = `<div class="act-step hist-plus"><div class="act-h"><span class="act-n">${b.dataset.more === "expert" ? "🎓" : "🚀"}</span> ${b.dataset.more === "expert" ? "Défi expert" : "Pour aller plus loin"}</div><p>${P.intro}</p><div id="hsteps"></div></div>`;
    const list = box.querySelector("#hsteps");
    const next = () => {
      if (i >= steps.length) { list.insertAdjacentHTML("beforeend", `<p class="small"><b>${juste} / ${steps.length}</b> du premier coup${juste === steps.length ? " : bravo !" : "."}</p>`); return; }
      const holder = document.createElement("div"); holder.className = "hist-step"; list.appendChild(holder);
      histStep(holder, steps[i], i + 1, steps.length, (ok) => { if (ok) juste++; i++; next(); });
    };
    next(); typeset(box);
  }));
}
function histStep(holder, E, n, tot, done) {
  const spec = E.round ? { kind: "value", value: E.value, round: E.round } : { kind: "value", value: E.value }; /* 27.11 : pavé de calcul (26³ : touche ^), voir screenHistory */
  holder.innerHTML = `<div class="qtext"><b>${tot > 1 ? "Étape " + n + " sur " + tot + ". " : ""}</b>${E.q}</div>
    <div class="answer"><input class="ans" id="hsin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
    <div class="preview" id="hsprev"></div>${keypadHtml(spec)}
    <div class="actions"><button class="btn-primary" id="hsok">Vérifier</button><button class="btn-sec" id="hsidk">Voir la réponse</button></div></div><div class="hsfb"></div>`;
  typeset(holder);
  const inp = holder.querySelector("#hsin"), prev = holder.querySelector("#hsprev"), fb = holder.querySelector(".hsfb");
  let tries = 0;
  const finish = (ok) => {
    inp.disabled = true; ["#kp", "#hsok", "#hsidk", "#hsprev"].forEach((x) => { const e = holder.querySelector(x); if (e) e.remove(); });
    inp.removeAttribute("id");
    fb.innerHTML = `<div class="fb ${ok ? "ok" : "hint"} pop">${ok ? "✓ Juste !" : "Réponse : " + histFmt(E.value)}<div class="sol">${E.sol}</div></div>`;
    typeset(fb); done(ok);
  };
  const go = () => {
    const v = inp.value.trim(); if (!v) return;
    const r = checkAnswer(spec, v);
    if (r.status === "correct") return finish(tries === 0);
    if (r.status === "invalid" || r.status === "form") { fb.innerHTML = `<div class="fb hint pop">${escT(r.message || "Écris un nombre.")}</div>`; return; }
    if (++tries >= 2) return finish(false);
    fb.innerHTML = `<div class="fb hint pop">${r.status === "close" ? escT(r.message || "Presque !") : "Pas tout à fait. Encore un essai ?"}</div>`;
  };
  inp.oninput = () => previewOf(inp, prev, spec);
  bindKeypad(() => inp, () => previewOf(inp, prev, spec));
  holder.querySelector("#hsok").onclick = go; inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
  holder.querySelector("#hsidk").onclick = () => finish(false);
  inp.focus({ preventScroll: true });
}

// ---------------- Progression visible (24.11, chantier S) ----------------
// Comparaison avec soi-même seulement (aucun classement), sur les 7 derniers jours : Engine.week (instantanés quotidiens).
const plur = (n, one, many) => n + " " + (n > 1 ? many : one);
function ddmm(d) { return d.slice(8, 10) + (isFR() ? "/" : ".") + d.slice(5, 7); } /* 30.11 (revue des élèves Claude, n° 4) : 15/01 en France, 15.01 en Suisse ; fonction (hissée) : aussi src/qcm.js */
// Ligne courte du bilan de séance. Rien n'a bougé : phrase sobre et vraie (jours et questions de la semaine).
function weekText(w) {
  const parts = [];
  if (w.ups.length) parts.push(isFR() ? plur(w.ups.length, "niveau de maîtrise a monté", "niveaux de maîtrise ont monté") : plur(w.ups.length, "note a monté", "notes ont monté")); /* 09.12 (Ma progression) : plus de « compétence » ni de « notion » */
  if (w.cons.length) parts.push(plur(w.cons.length, "partie de chapitre consolidée", "parties de chapitre consolidées")); /* 09.12 : même mot que la préparation */
  if ((w.auto || []).length) parts.push(plur(w.auto.length, "automatisme acquis", "automatismes acquis")); /* 09.12 */
  if (w.fixed) parts.push(plur(w.fixed, "pépite polie", "pépites polies"));
  if (!parts.length && w.first.length) parts.push(isFR() ? plur(w.first.length, "premier niveau de maîtrise", "premiers niveaux de maîtrise") : plur(w.first.length, "première note", "premières notes")); /* 26.11 soir : vocabulaire LSU pour la France */
  // Jours et questions : toujours sur 7 jours (historique) ; comparaisons de notes : depuis le premier instantané.
  if (!parts.length && !w.n) return { main: "Une séance de quelques minutes suffit pour t'y remettre." /* 28.11 (enseignant) : « reprendre le fil » voisinait avec « filon » */, sub: "" };
  if (!parts.length) return { main: `Cette semaine : ${plur(w.days, "jour", "jours")} de pratique, ${plur(w.n, "question", "questions")} en séance.` /* 26.11 : les questions du positionnement de départ ne comptent pas (state.history ne reçoit que les séances) */, sub: "Les notes bougent au fil des réponses : chaque séance compte pour la suite." };
  const last = parts.pop(), main = `${w.since ? "Depuis le " + ddmm(w.since) : "Cette semaine"} : ${parts.length ? parts.join(", ") + " et " : ""}${last}.`;
  const top = w.ups[0];
  return { main, sub: top ? `Plus belle progression : ${top.label} (${noteTxt(top.b)} → ${noteTxt(top.a)}).` : "" };
}
function weekLine() {
  if (!state) return "";
  const w = Engine.week(state), t = weekText(w);
  return `<div class="card flat week-line"><div class="sum-line"><span>📈</span><div><b>${esc(t.main)}</b>${t.sub ? `<div class="small muted">${esc(t.sub)}</div>` : ""}</div></div></div>`;
}
// Carte « Ma semaine » en tête de Progrès : compétences montées (avant → après), notions consolidées, carnet, jours actifs.
function weekCard() {
  const w = Engine.week(state), MAX = 5;
  const more = (n) => (n > MAX ? `<li class="small muted">et ${n - MAX} autre${n - MAX > 1 ? "s" : ""}</li>` : "");
  const ups = w.ups.length ? `<div><b>${isFR() ? plur(w.ups.length, "niveau de maîtrise en hausse", "niveaux de maîtrise en hausse") : plur(w.ups.length, "note en hausse", "notes en hausse")}</b><ul class="week-list">${w.ups.slice(0, MAX).map((x) => `<li><span>${esc(x.label)}</span><span class="week-notes"><span class="note ${noteCls(x.b)}">${noteTxt(x.b)}</span>→<span class="note ${noteCls(x.a)}">${noteTxt(x.a)}</span></span></li>`).join("")}${more(w.ups.length)}</ul></div>` : "";
  const cons = w.cons.length ? `<div><b>Consolidé cette semaine : ${w.cons.length}</b><ul class="week-list">${w.cons.slice(0, MAX).map((id) => `<li><span>✅ ${esc(nLab(id))}</span></li>`).join("")}${more(w.cons.length)}</ul></div>` : "";
  /* 09.12 (élèves faibles) : automatismes acquis (niveau 1 réussi du premier coup sur 2 jours), à côté des notions consolidées */
  const auto = (w.auto || []).length ? `<div><b>Automatisme acquis cette semaine : ${w.auto.length}</b><ul class="week-list">${w.auto.slice(0, MAX).map((id) => `<li><span>⚙️ ${esc(nLab(id))}</span></li>`).join("")}${more(w.auto.length)}</ul></div>` : "";
  const first = w.first.length ? `<div class="small">🆕 ${isFR() ? plur(w.first.length, "premier niveau de maîtrise", "premiers niveaux de maîtrise") : plur(w.first.length, "première note", "premières notes")}</div>` : "";
  const fixed = w.fixed ? `<div class="small">✨ ${plur(w.fixed, "pépite polie", "pépites polies")} (erreurs réussies à nouveau)</div>` : "";
  const calm = !ups && !cons && !auto && !first && !fixed ? `<p class="small muted">${w.days ? (isFR() ? "Pas encore de niveau de maîtrise en hausse : les niveaux bougent au fil des réponses, chaque séance compte." : "Pas encore de note en hausse : les notes bougent au fil des réponses, chaque séance compte.") : "Pas encore de séance ces 7 derniers jours : une courte séance suffit pour reprendre."}</p>` : "";
  /* 15.12 (enseignant : une seule carte) : la semaine dernière (ex-carte « 📅 Ta semaine dernière » de l'accueil) et « Mon niveau »
     (ex-carte séparée de Mon butin) sont dans « Ma semaine » ; id « mon-niveau » gardé (lien « Ton niveau monte ! » du bilan). */
  const lw = typeof state !== "undefined" && state && state.history ? lastWeek() : null;
  const prev = lw ? `<div class="week-prev"><div class="week-days"><span>📅 Semaine dernière</span><b>${lw.days} jour${lw.days > 1 ? "s" : ""} · ${lw.n} question${lw.n > 1 ? "s" : ""}</b></div><p class="small muted">${lw.msg}</p></div>` : "";
  const niv = state && state.elo && state.profile ? `<div class="week-niv stack" id="mon-niveau">${niveauBody()}</div>` : "";
  return `<div class="card stack week-card"><div class="spread"><span class="eyebrow">📈 Ma semaine</span><span class="small muted">7 derniers jours</span></div>
    <div class="week-days"><span>Jours actifs</span><b>${w.days} / 7</b></div>${ups}${cons}${auto}${first}${fixed}${calm}${w.since ? `<p class="small muted">Notes comparées depuis le ${ddmm(w.since)}, début du suivi.</p>` : ""}${prev}${niv}</div>`;
}

// Bilan par notion (21.11, amélioration UX 6) : ce qui est acquis aujourd'hui, ce qui reviendra, au lieu d'une simple liste.
function summaryByNotion() {
  const r = session.res || {}, ids = [...session.ids].filter((id) => r[id]);
  if (!ids.length) return "";
  const lab = (id) => nLabel(id);
  const ok = ids.filter((id) => r[id].ok === r[id].n), mid = ids.filter((id) => r[id].ok > 0 && r[id].ok < r[id].n), ko = ids.filter((id) => !r[id].ok);
  const line = (ic, t, arr, note) => arr.length ? `<div class="sum-line"><span>${ic}</span><div><b>${t}</b><div class="small">${arr.map(lab).join(" · ")}</div>${note ? `<div class="small muted">${note}</div>` : ""}</div></div>` : "";
  return `<div class="card flat stack sum-notions">${line("✅", ok.length > 1 ? "Réussies" : "Réussie", ok)}${line("📈", "En progrès", mid, "Une partie juste : encore une ou deux séances.")}${line("🔁", ko.length > 1 ? "Reviendront bientôt" : "Reviendra bientôt", ko, (state.carnet || []).length ? "Rangées dans « À polir », à refaire quand tu veux." : "L'app te les reproposera dans les prochains jours.")}</div>`;
}
// Objectif concret pour la prochaine fois (24.11, revue d'un testeur) : points jusqu'au grade suivant, notion à consolider.
/* 08.12 : filon encore vivant (dernier jour compté hier, ou avant-hier avec le joker libre), pour le bilan d'une séance sans essai */
const filonVif = () => { const s = state.streak, t = day(); return !!s.count && (s.last === addDays(t, -1) || (s.last === addDays(t, -2) && Engine.jokerFree(state))); };
function sumGoal(g) {
  /* Notion à consolider : ratée dans cette séance, sinon la plus récente du carnet d'erreurs pas encore effacée. */
  const r = session.res || {}, weak = [...(session.ids || [])].find((id) => r[id] && r[id].ok < r[id].n)
    || ((state.carnet || []).filter((x) => !x.ok).slice(-1)[0] || {}).id;
  /* 09.12 (commentaire auteur) : plus de « encore N pépites avant <grade> » (inutile et peu clair) ; seulement la notion à consolider. */
  const parts = [weak ? `consolider <b>${esc(nLab(weak))}</b>` : ""].filter(Boolean);
  return parts.length ? `<div class="small goal">🎯 Objectif pour demain : ${parts.join(" · ")}</div>` : "";
}
/* 26.11 soir (revue des élèves testeurs, n° 5 : « Problème résolu » puis « Score 0,67 / 1 ») : une séance faite d'un problème
   (problème de la semaine, défi du jour) donne ses parties justes ; ailleurs, le score arrondi au dixième. */
function scoreRow(n, sc) {
  const P = session.parts;
  /* 26.11 soir (revue des élèves joués, n° 17 : défi refait avec d'autres valeurs, « Score 0,6 / 2 ») : séance faite de
     problèmes seulement (le défi et sa reprise) : parties justes aussi. */
  if (P && (n === 1 || session.nP === n)) return `<div class="spread"><span>Parties justes</span><b>${P[0]} / ${P[1]}</b></div>`;
  return `<div class="spread"><span>Score</span><b>${String(Math.round(sc * 10) / 10).replace(".", ",")} / ${n}</b></div>`; /* 30.11 (enseignant) : « Score » (« Réussies » est déjà la liste des notions réussies, plus bas) */
}
/* 27.11 (décision de l'enseignant, n° 31 ; tools/archive/eleves_faibles_26-11.md, proposition 5 : « Séance faite : c'est en
   pratiquant qu'on progresse. » 4 fois sur 4 chez l'élève très faible) : titre du bilan centré sur ce qui a été réussi. */
function sumTitle(n, sc) {
  if (sc >= n * 0.8) return "Excellente séance !";
  /* 29.11 (revue des élèves Claude, n° 2 : « Bonne séance : 4 questions réussies. » puis « Réussies 2,5 / 4 » : la ligne
     compte ½ une réussite au 2e essai, le titre la comptait entière) : le libellé « Réussies » reste (décision a83df9d) ;
     le titre dit combien l'ont été du premier coup dès qu'une réussite a demandé un 2e essai. */
  const sv = session.solvedN || 0, f1 = Math.min(sv, session.firstN || 0);
  const more = !!(session.rebuilt || session.fixedN), dont = f1 === sv ? "" : f1 ? (more ? " (dont " + f1 + " du premier coup)" : ", dont " + f1 + " du premier coup") : " en t'y reprenant";
  const P = [sv ? plur(sv, "question réussie", "questions réussies") + dont : "", session.rebuilt ? plur(session.rebuilt, "solution reconstruite", "solutions reconstruites") : "",
    session.fixedN ? plur(session.fixedN, "pépite polie", "pépites polies") : ""].filter(Boolean);
  const txt = P.length > 1 ? P.slice(0, -1).join(", ") + " et " + P[P.length - 1] : P[0];
  if (sc >= n * 0.5) return txt ? "Bonne séance : " + txt + "." : "Bonne séance.";
  return txt ? "Aujourd'hui : " + txt + "." : plur(n, "question travaillée", "questions travaillées") + " : c'est en pratiquant qu'on progresse.";
}
/* 12.12 (/app, décision de l'enseignant (m) : le bilan empilait ~12 blocs à 360 px) : UNE seule carte de proposition à la
   fois, par ordre de priorité : installer l'app > envoyer l'app à un copain (moment de fierté) > Plus de défi > Me tester >
   bonus (trésor caché ou histoire). Les autres propositions du jour sont repliées sous « Autres propositions ». */
/* (j) Plus de défi : après plusieurs séances très réussies (3 derniers jours de pratique et cette séance à 85 % au moins,
   3 questions au moins), au plus tous les 3 jours ; « Non » : plus jamais (state.plusDefiNon) ; « Oui » = le réglage existant. */
const PD_TAUX = 0.85;
function plusDefiDue(n, sc) {
  if (!state || !state.profile || state.profile.plusDefi || state.plusDefiNon || Engine.struggling(state)) return false;
  if (state.plusDefiVu && addDays(state.plusDefiVu, 3) > day() && state.plusDefiVu !== day()) return false;
  if (!(n >= 3 && sc / n >= PD_TAUX)) return false;
  const H = (state.history || []).filter((x) => Engine.practiced(x)).slice(-3);
  return H.length >= 3 && H.every((x) => x.n >= 3 && x.score / x.n >= PD_TAUX);
}
const plusDefiCard = () => `<div class="card flat stack prop-card pd-card" id="pdcard"><p><b>Ça a l'air facile pour toi.</b> Tu veux plus de défi ?</p><p class="small muted">Des questions un peu plus dures dans tes séances. Modifiable dans les Réglages.</p><div class="row"><button type="button" class="btn-primary" id="pdoui">Oui</button><button type="button" class="btn-sec" id="pdnon">Non</button></div></div>`;
function bindPlusDefi() {
  const c = document.getElementById("pdcard"); if (!c) return;
  if (state.plusDefiVu !== day()) { state.plusDefiVu = day(); save(); }
  document.getElementById("pdoui").onclick = () => { state.profile = { ...state.profile, plusDefi: true }; save(); c.innerHTML = '<p class="small">✓ C\'est noté : plus de défi dès ta prochaine séance (Réglages pour revenir en arrière).</p>'; };
  document.getElementById("pdnon").onclick = () => { state.plusDefiNon = day(); save(); c.innerHTML = '<p class="small">D\'accord, on ne te le redemande plus (le choix reste dans les Réglages).</p>'; };
}
/* (k) Me tester : parfois (au plus tous les 3 jours), une notion de la séance presque acquise (réussie, pas encore maîtrisée) :
   3 questions de sa ligne « Je sais… » (cherchée au toucher seulement : « Je sais… » est lent à calculer). */
function ctestPropId() {
  if (!state || !session || session.ctest || session.prep || Engine.struggling(state)) return null;
  if (state.ctestPropVu && addDays(state.ctestPropVu, 3) > day() && state.ctestPropVu !== day()) return null;
  const r = session.res || {};
  return [...(session.ids || [])].find((id) => { const s = state.notions[id]; return r[id] && r[id].ok > 0 && s && !Engine.mastered(s) && (s.ok || 0) >= 2 && s.m >= 0.5; }) || null;
}
const ctestPropCard = (id) => `<div class="card flat stack prop-card ct-card"><p><b>Tu y es presque :</b> ${esc(nLab(id))}.</p><p class="small muted">3 questions pour vérifier ce que tu sais faire.</p><button type="button" class="btn-sec" id="ctprop" data-id="${id}">Me tester</button></div>`;
function bindCtestProp() {
  const b = document.getElementById("ctprop"); if (!b) return;
  if (state.ctestPropVu !== day()) { state.ctestPropVu = day(); save(); }
  b.onclick = () => {
    const id = b.dataset.id; let row = null, lab = null;
    try { for (const c of progChapters()) { const r = c.rows.find((x) => x.test !== false && jsIds(x).includes(id)); if (r) { row = r; lab = c.label; break; } } } catch (e) {}
    if (row) return jsTest(row, lab);
    jsTestPlan([[id, 1], [id, 2], [id, 3]], { label: nLab(id), cid: id, before: null });
  };
}
/* (l) Envoyer l'app à un copain : seulement aux moments de fierté (nouveau grade, minéral trouvé, Jour J réussi), jamais
   dans une question. Partage du téléphone (navigator.share), sinon lien copié. Lien marqué ?p=1, SANS aucun identifiant :
   l'arrivée par un partage est comptée une fois dans les statistiques anonymes existantes (ping « open », champ via). */
const shareUrl = () => location.origin + location.pathname.replace(/[^/]*$/, "") + "?p=1";
const SHARE_TXT = "Je m'entraîne en maths avec " + APP_NAME + " : un peu chaque jour, gratuit et sans compte.";
const shareCard = () => `<div class="card flat stack prop-card share-card"><p><b>Envie de partager ?</b> ${APP_NAME} peut aider un copain ou une copine aussi.</p><button type="button" class="btn-sec" id="sharego">📤 Envoyer ${APP_NAME} à un copain</button></div>`;
function bindShare() {
  const b = document.getElementById("sharego"); if (!b) return;
  b.onclick = async () => {
    const url = shareUrl();
    if (navigator.share) { try { await navigator.share({ title: APP_NAME, text: SHARE_TXT, url }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(SHARE_TXT + " " + url); toast("Lien copié : colle-le dans un message."); }
    catch (e) { b.insertAdjacentHTML("afterend", `<p class="small share-url">${esc(SHARE_TXT)} <b>${esc(url)}</b></p>`); b.remove(); }
  };
}
/* arrivée par un lien partagé : notée sur l'appareil (UI.viaP = 1), envoyée une seule fois avec le prochain « open » (si l'élève a
   accepté les statistiques), puis l'adresse est nettoyée. */
try { if (/[?&]p=1(&|$)/.test(location.search)) { if (!UI.viaP) { UI.viaP = 1; uiSave(); } history.replaceState(null, "", location.pathname + location.hash); } } catch (e) {}
function bilanProps(o) {
  const L = [];
  const inst = returnCard(); if (inst) L.push(inst);
  if (o.fier) L.push(shareCard());
  if (plusDefiDue(o.n, o.sc)) L.push(plusDefiCard());
  const ct = ctestPropId(); if (ct) L.push(ctestPropCard(ct));
  L.push(xReady() ? curBonus() : '<span id="curslot" hidden></span>');
  const vis = L.filter((x) => x && !/^<span id="curslot"/.test(x)), main = vis[0] || "";
  const rest = L.filter((x) => x && x !== main);
  const restVis = rest.filter((x) => !/^<span id="curslot"/.test(x));
  return main + (restVis.length ? `<details class="card flat bil-plus"><summary class="small">Autres propositions (${restVis.length})</summary><div class="stack">${rest.join("")}</div></details>` : rest.join(""));
}
function screenSummary() {
  { const k = carnetSweep(); if (k && session) session.fixedN = (session.fixedN || 0) + k; } /* 29.11 (n° 3) : règle passée à une réussite pendant la séance */
  if (state) { delete state.resume; if (session && session.answered) state.firstDone = true; save(); }
  if (session && session.answered && !session.counted && !session.dig) { session.counted = true; UI.sessN = (+UI.sessN || 0) + 1; uiSave(); storagePersist(); }
  if (session && session.weekly && state) { state.weeklyDone = weekKey(); save(); }
  if (session && session.prepKind && session.answered) prepMark(session.prepKind);
  /* 27.11 (revue, n° 4) : séance du format du jour faite (pas la tâche de l'évaluation, le problème ou le carnet) */
  if (state && session && session.answered && !session.prep && !session.weekly && !session.carnet && !session.dig) { state.fmtDone = day(); save(); }
  ping("session", { ...sessionInfo(), n: session.answered, score: session.score, min: Math.max(1, Math.round((Date.now() - session.start) / 6e4)) });
  Badges.check(state); save();
  minAward(); /* 06.12 : minéraux (un message bref par séance au plus) */
  const nb = newBadgesCard();
  const n = session.answered, sc = session.score, d = state.elo.r - session.elo0;
  /* 25.11 : grade de l'année. Séance finie (3 questions au moins, sauf problème de la semaine) : +10, deux fois par jour au plus. */
  /* 30.11 (même commentaire) : séance vraiment faite = 3 questions TENTÉES au moins (pas passées) et une réussite au moins */
  if (!session.weekly && !session.dig && !session.ypDone && (session.tried || 0) >= Math.min(3, session.plan.length) && (session.solvedN || 0) >= 1) { session.ypDone = true; session.ypg = (session.ypg || 0) + ypAdd(state, YP.session, "s"); save(); }
  const yg = session.ypg || 0, ypt = ypPts(), g0 = gradeOf(ypt - yg), g1 = gradeOf(ypt);
  if (g1.i > g0.i) gradeNumbers();
  const newGrade = g1.i > g0.i ? `<div class="card stack grade-up"><div class="eyebrow">Nouveau grade !</div><div class="ic-row"><button type="button" class="ic grade-ic grade-open" data-g="${g1.name}" aria-label="Voir la carte du grade ${g1.name}">${g1.ic}</button><div><h3>Tu es maintenant ${esc(g1.title)}</h3><div class="small muted">${g1.next ? "Prochain grade : " + g1.next.ic + " " + g1.next.name + ", encore " + nbFmt(g1.next.at - ypt) + " pépites." /* 28.11 : points → pépites */ : "Le plus haut grade : bravo !"}</div></div></div></div>` : "";
  /* 28.11 (enseignant) : le niveau n'apparaît au bilan que comme une bonne nouvelle : palier franchi vers le haut
     (jamais à la baisse, jamais pendant le positionnement provisoire) ; la carte ouvre « Mon niveau » (Mon butin). */
  const hasE0 = Number.isFinite(session.elo0), nvA = hasE0 ? niveauOf({ profile: state.profile, elo: { r: session.elo0 } }) : null, nvB = niveauOf(state);
  const nivUp = hasE0 && nvB.i > nvA.i && !Engine.isProvisional(state) ? `<div class="card stack grade-up niv-up"><div class="eyebrow">📈 Ton niveau monte !</div><h3>Ton niveau passe à « ${esc(nvB.mot)} »</h3><p class="small">Ton Mathélo actuel : <span class="mark">${nvB.r}</span></p><button type="button" class="btn-sec" id="nivup">Voir mon niveau</button></div>` : "";
  /* 26.11 (revue élèves : « Points de l'année +0 » après une bonne séance, plafond du jour déjà atteint) : on le dit. */
  const ypCapped = !yg && ((ypSync() || {}).dp || 0) >= YP.cap;
  const ypRow = ypCapped ? `<div class="spread yp-row"><span>${NUG_IC} Pépites</span><b class="small">plafond du jour atteint, reviens demain</b></div>` : `<div class="spread yp-row"><span>${NUG_IC} Pépites</span><b><span class="yp-n">+<span class="yp-cnt" style="--n:${yg}">${yg}</span> ${yg > 1 ? "pépites" : "pépite"}</span>${g1.next ? ` <span class="small muted">\u00a0· encore ${nbFmt(g1.next.at - ypt)} avant ${g1.next.name}</span>` : ""}</b></div>${session.wkBonus === "ok" ? `<p class="small muted">dont +${YP.weekly} pour le problème de la semaine réussi</p>` : session.wkBonus === "deja" ? `<p class="small muted">Bonus du problème de la semaine (+${YP.weekly}) déjà gagné cette semaine.</p>` : ""}`;
  /* 25.11 soir (revue d'un testeur : une séance d'une question du Carnet affichait le grand écran de fin, lourd) :
     petite séance du Carnet → bilan léger (résultat, ce qui reste à effacer, continuer). */
  /* 27.11 (revue, n° 7 : fin du Carnet « Aujourd'hui : 1 question réussie. » — réussie au 2e essai, donc rien effacé — avec
     « Cette semaine : 2 erreurs effacées », reprise de la séance du jour) : toute séance du Carnet a ce bilan léger, qui dit
     ce qui a été effacé dans CETTE séance, et rien de la semaine. */
  if (session.carnet) {
    const left = (state.carnet || []).length, fx = session.fixedN || 0, ok = session.solvedN || 0;
    const title = fx ? "✨ " + (fx > 1 ? fx + " polies !" : "Polie !") : ok ? "✨ " + plur(ok, "question réussie", "questions réussies") + ", pas encore polie" + (ok > 1 ? "s" : "") + "." : "✨ C'est noté.";
    const rule = left && fx < n ? `<div class="small muted">Pour polir une pépite : ${carnetRule()}.</div>` : "";
    h(`${brand}<h2>${esc(title)}</h2>
    <div class="card flat stack">${ypRow}<div class="spread"><span>À polir</span><b>${left ? carnetLeft(state.carnet) : "rien : bravo !"}</b></div>${rule}</div>
    ${newGrade}${nivUp}${nb}
    ${left ? '<button class="btn-primary btn-big" id="carnetagain">✨ Continuer à polir</button>' : ""}
    <button class="${left ? "btn-sec" : "btn-primary btn-big"}" id="home">Retour à l'accueil</button>`);
    if (nb || newGrade || nivUp) setTimeout(bigMoment, 250); /* 28.11 : étincelles dorées, grands moments seulement */ { const nu = document.getElementById("nivup"); if (nu) nu.onclick = () => { homeTab = "prog"; screenHome(); const c = document.getElementById("mon-niveau"); if (c) c.scrollIntoView({ block: "center" }); }; }
    updBanner("bilan"); /* 27.11 : nouvelle version prête */ ypCount(); /* 28.11 (animations, n° 2) */
    document.getElementById("home").onclick = () => { homeTab = "today"; screenHome(); }; /* 28.11 (testeur : après « À polir », retour sur la page de l'onglet) */
    if (document.getElementById("carnetagain")) document.getElementById("carnetagain").onclick = () => startCarnet();
    return;
  }
  /* 28.11 (/app mine) : bilan léger d'un problème creusé : pépites ordinaires (plafond du jour dit s'il est atteint),
     « Creuser encore » (le suivant de la liste, un geste) et « Retour à la mine ». Ni filon ni séance du jour. */
  if (session.dig) {
    const P = session.parts || [0, 0], all = P[1] > 0 && P[0] === P[1], nx = Engine.digMore(state, 1)[0];
    const title = all ? "Problème résolu !" : P[0] ? P[0] + (P[0] > 1 ? " parties justes" : " partie juste") + " sur " + P[1] : "Tu as creusé : c'est noté.";
    const capped = ((ypSync() || {}).dp || 0) >= YP.cap;
    const row = `<div class="spread yp-row"><span>${NUG_IC} Pépites</span><b>${yg ? `<span class="yp-n">+<span class="yp-cnt" style="--n:${yg}">${yg}</span> ${yg > 1 ? "pépites" : "pépite"}</span>` : ""}${capped ? `<span class="small muted">${yg ? "\u00a0· " : ""}plafond du jour atteint, reviens demain</span>` : g1.next ? ` <span class="small muted">\u00a0· encore ${nbFmt(g1.next.at - ypt)} avant ${g1.next.name}</span>` : ""}</b></div>`;
    h(`${brand}<div class="eyebrow">⛏️ La mine · creuser encore</div><h2>${esc(title)}</h2>
    <div class="card flat stack">${row}<p class="small muted">Problème facultatif : il compte dans les pépites du jour, pas dans ton filon.</p></div>
    ${newGrade}${nivUp}${nb}
    ${nx ? `<div class="card stack mine-dig dig-next"><div class="eyebrow">⛏️ Encore un ?</div>${digRow(nx)}</div>` : `<div class="card flat"><p class="small muted">Rien d'autre à creuser pour l'instant : de nouveaux problèmes arrivent avec tes chapitres.</p></div>`}
    <button class="${nx ? "btn-sec" : "btn-primary btn-big"}" id="digback">Retour à la mine</button>`);
    if (nb || newGrade || nivUp) setTimeout(bigMoment, 250); { const nu = document.getElementById("nivup"); if (nu) nu.onclick = () => { homeTab = "prog"; screenHome(); const c = document.getElementById("mon-niveau"); if (c) c.scrollIntoView({ block: "center" }); }; }
    updBanner("bilan"); ypCount();
    app.querySelectorAll(".dig-row").forEach((b) => (b.onclick = () => startDig(b.dataset.code)));
    document.getElementById("digback").onclick = () => { homeTab = "prob"; session = null; screenHome(); };
    return;
  }
  /* 26.11 (revues : « c'était le défi du jour » après une Révision interrompue) : message selon le type de séance. */
  const shortMsg = session.stopped && session.i < session.plan.length ? "Séance interrompue : tu reprendras demain. Tu peux aussi continuer maintenant."
    : session.fmt === "defi" ? (n === 1 ? "Une seule question aujourd'hui : c'était le défi du jour. " : "C'était le défi du jour. ") + "Tu peux continuer autant que tu veux."
    /* 26.11 soir (n° 17 : « Séance courte » après 12:33) : « courte » selon la durée, plus selon le nombre de questions */
    : Date.now() - session.start < 4 * 6e4 ? "Séance courte aujourd'hui. Tu peux continuer autant que tu veux." : "";
  // 26.11 : Mathélo caché par défaut : titre selon le score seulement (22.11 : il suivait le Mathélo).
  h(`${brand}${session.weekly ? '<div class="eyebrow">⛏️ La mine · problème de la semaine</div>' /* 27.11 : bilan du problème = « La mine » */ : ""}<h2>${esc(sumTitle(n, sc))}</h2>
  ${state.streak.last !== day() /* 08.12 (commentaire de l'auteur, 4e) : questions passées sans essai : le filon n'a pas compté aujourd'hui */
    ? `<div class="card flat streak filon-attente"><span class="flame" aria-hidden="true">🔥</span><div><b>${filonVif() ? "Ton filon : " + plur(state.streak.count, "jour", "jours") : "Ton filon repart à 1"}</b><div class="small muted">${filonVif() ? "Pas encore compté aujourd'hui : il avance" : "Il repart"} dès que tu essaies une question, même si ta réponse est fausse.</div><div class="small tomorrow">Demain : <b>${tomorrowLabel()}</b></div>${sumGoal(g1)}</div></div>`
    : `<div class="card flat streak"><span class="flame${session.filonUp ? " flame-up" : ""}" aria-hidden="true">🔥</span><div><b>Ton filon : ${state.streak.count} ${state.streak.count > 1 ? "jours" : "jour"}</b>${state.streak.count >= 3 ? ' <span class="muted">· tu es sur un bon filon !</span>' : ""}${state.streak.best > 1 ? `<span class="small muted"> · record ${state.streak.best}</span>` : ""}<div class="small muted">Reviens demain : ton filon passe à ${plur(state.streak.count + 1, "jour", "jours")}${state.streak.count + 1 > (state.streak.best || 0) ? " (nouveau record)" : ""}.</div><div class="small tomorrow">Demain : <b>${tomorrowLabel()}</b></div>${sumGoal(g1)}</div></div>`}
  ${summaryByNotion()}
  ${weekLine()}
  <div class="card stack">${scoreRow(n, sc)}
  ${ypRow}${session.rebuilt ? `<p class="small">🪜 Tu as reconstruit ${session.rebuilt > 1 ? session.rebuilt + " solutions" : "une solution"} pas à pas : ça compte aussi.</p>` : ""}</div>
  ${session.weekly && Engine.digMore(state, 1).length ? '<div class="card flat stack mine-dig"><div class="eyebrow">⛏️ Creuser encore</div><p class="small muted">D\'autres grands problèmes t\'attendent dans la mine, si tu en veux encore.</p><button class="btn-sec" id="digmine">⛏️ Creuser encore</button></div>' /* 28.11 (/app mine) */ : ""}
  ${session.ctest ? (() => { const ct = session.ctest, a = ctestNote(ct), b = ct.before, k = ct.row ? jsEtat(ct.row) : null; /* 09.12 : état de la ligne « Je sais… » (Ma progression), puis la note */
    const nTxt = a === null ? (ct.row && !ct.code && !ct.row.lv ? "" : isFR() ? "Le niveau apparaît après 3 réponses." : "La note apparaît après 3 réponses.") : b === null ? (isFR() ? "Premier niveau de maîtrise." : "Première note.") : a > b ? "En progrès : " + noteTxt(b) + " → " + noteTxt(a) + "." : a < b ? "Avant : " + noteTxt(b) + ". " + (isFR() ? "Il remontera" : "Elle remontera") + " avec la pratique." : isFR() ? "Niveau stable." : "Note stable.";
    return `<div class="card flat stack"><div class="eyebrow">Je sais…</div><div class="spread"><span>${esc(ct.label)}</span>${a !== null ? `<span class="note ${noteCls(a)}">${noteTxt(a)}</span>` : ""}</div>${k ? `<div class="small">${etatHtml(k)}${ct.etat0 && ct.etat0 !== k ? ` <span class="muted">(avant : ${ETAT[ct.etat0]})</span>` : ""}</div>` : ""}${nTxt ? `<div class="small muted">${nTxt}</div>` : ""}<button id="backcomps" class="btn-big">Retour à ma progression</button></div>`; })() : ""}
  ${newGrade}${nivUp}${nb}
  ${(state.carnet || []).length ? `<div class="card flat stack"><div class="spread"><span>✨ À polir</span><b>${carnetLeft(state.carnet)}</b></div><span class="small muted">${carnetWeekN() ? carnetWeekTxt() + " · " : ""}Pour polir une pépite : ${carnetRule()}.</span><button class="btn-primary" id="carnetagain">${session.carnet ? "Continuer à polir" : "✨ Polir mes pépites maintenant"}</button></div>` : session.carnet ? '<div class="card flat"><p>✨ Rien à polir : bravo !</p></div>' : ""}
  ${bilanProps({ n, sc, fier: !!(newGrade || session.minFresh || (session.prepKind && n >= 3 && sc / n >= 0.8)) })}
  <div class="card flat">${commentBox("Une remarque sur l'application ?", "Ce qui te plaît, ce qui te gêne, une idée… (n'écris pas ton nom)", "app")}</div>
  ${n <= 2 && shortMsg && !session.weekly && !session.carnet && !session.prep ? `<div class="card flat stack"><p class="small">${shortMsg}</p><button class="btn-sec" id="again">➕ Encore une séance</button></div>` : ""}
  <button class="btn-primary btn-big" id="home">Retour à l'accueil</button>`);
  ecranCols(); bindComment(app, "app"); bindInstall(screenHome); bindShare(); bindPlusDefi(); bindCtestProp();
  /* 24.11 (retour testeur : « séance très courte, l'élève peut croire qu'il a fini trop vite ») */
  if (document.getElementById("again")) document.getElementById("again").onclick = () => { if (n === 1) Engine.otherFormat(state); session = null; save(); startSession(); };
  if (nb || newGrade || nivUp) setTimeout(bigMoment, 250); /* 28.11 : étincelles dorées, grands moments seulement */ { const nu = document.getElementById("nivup"); if (nu) nu.onclick = () => { homeTab = "prog"; screenHome(); const c = document.getElementById("mon-niveau"); if (c) c.scrollIntoView({ block: "center" }); }; }
  updBanner("bilan"); ypCount(); /* 28.11 (animations, n° 2) : pépites qui défilent */
  document.getElementById("home").onclick = () => { homeTab = "today"; screenHome(); }; /* 28.11 (testeur : après le problème de la semaine, « Retour à l'accueil » rouvrait la page du problème) */
  const bindCur = () => { const b = document.getElementById("curbonus"); if (b) b.onclick = () => (b.dataset.b === "hist" ? openHist(screenHome) : openCur(screenHome, "bilan")); };
  bindCur();
  /* 27.11 (agent poids) : paquet « x » pas encore arrivé (séance très rapide après l'ouverture) : le bouton apparaît à son arrivée */
  if (!xReady()) window.loadPack("x").then(() => { const sl = document.getElementById("curslot"); if (sl) { sl.outerHTML = curBonus(); bindCur(); } }, () => {});
  if (document.getElementById("carnetagain")) document.getElementById("carnetagain").onclick = () => startCarnet();
  if (document.getElementById("backcomps")) { const bk = session.ctest && session.ctest.back; document.getElementById("backcomps").onclick = () => screenProgress(bk); }
  if (document.getElementById("digmine")) document.getElementById("digmine").onclick = () => { homeTab = "prob"; session = null; screenHome(); };
}

/* 30.11 (commentaire de l'auteur : « un générateur aléatoire de questions pour parcourir plus vastement le cœur de l'app ») :
   mode auteur, Réglages → « Explorer au hasard » : notion du catalogue de la classe du profil, niveau 1 à 4 et valeurs tirés
   au hasard, à la suite ; règle de la calculatrice de la classe (Engine.finalize) ; rien n'est enregistré (ni maîtrise ni stats). */
function screenRandom(back) {
  if (!Chap.ok(null)) return Chap.need(null, () => screenRandom(back));
  /* 16.12 (commentaire de l'auteur multdiv-4 : « c'est noté 9e, révision en 11e, pas en 10e… ? ») : comme le parcours (Engine.isRecent),
     seulement la classe du profil, l'année d'avant et les reprises : plus de notion de 9e tirée en 11e */
  const ids = Engine.catalog(state.profile).map((n) => n.id).filter((id) => GEN[id] && Engine.isRecent(state, id));
  if (!ids.length) { toast("Aucune notion pour cette classe."); back(); return; }
  /* 01.12 (commentaire de l'auteur monomes-4 : « piocher au hasard dans toutes les rubriques, dont curieux et histoire ») :
     chaque élément a la même chance : notion, trésor caché (CURIEUX du système du profil) ou récit (HISTOIRE). */
  const sys = (state.profile && state.profile.system) || "CH";
  const cur = typeof CURIEUX !== "undefined" && typeof Curieux !== "undefined" ? CURIEUX.filter((c) => !c.sys || c.sys === sys) : [];
  /* 11.12 (auteur : « au hasard je tombe beaucoup sur histoires et maths curieuses ») : la même chance PAR ÉLÉMENT donnait
     ~9 tirages sur 10 hors questions (des centaines de récits et de trésors pour 30 à 60 notions). Tirage PAR RUBRIQUE :
     80 % questions de la classe, 10 % trésors cachés, 10 % histoires. */
  const nh = typeof HISTOIRE !== "undefined" ? HISTOIRE.length : 0, rub = Math.random();
  if (cur.length && rub >= 0.8 && rub < 0.9) return screenCurious(Curieux.build(cur[Math.floor(Math.random() * cur.length)].key), back, "", () => screenRandom(back));
  if (nh && rub >= 0.9) return screenHistory(Math.floor(Math.random() * nh), back, () => screenRandom(back));
  let q = null;
  for (let k = 0; k < 20 && !q; k++) {
    const id = ids[Math.floor(Math.random() * ids.length)], d = 1 + Math.floor(Math.random() * 4);
    try { q = Engine.make(state, id, d, 1 + Math.floor(Math.random() * 1e9)); } catch (e) { q = null; }
  }
  if (!q) { toast("Pas de question tirée : réessaie."); back(); return; }
  /* 13.12 (auteur : « à quelles classes s'adresse la question ? si plusieurs, les indiquer ») : Engine.classesFor ; révision = notion
     d'une année antérieure tirée dans le catalogue de la classe du profil */
  let pour = ""; try { const cl = Engine.classesFor(q.id, q, state.profile), own = state.profile.grade, nom = (g) => ((SYSTEMS[state.profile.system] || {}).grades || []).concat(((typeof SYSTEMS_HIDDEN !== "undefined" && SYSTEMS_HIDDEN[state.profile.system]) || {}).grades || []).find((x) => x[0] === g);
    pour = cl.length ? " · pour : " + cl.map((c) => c.label).join(", ") + (cl.some((c) => c.grade === own) ? "" : " (révision en " + ((nom(own) || [0, "ta classe"])[1]) + ")") : " · révision (années antérieures)"; } catch (e) { pour = ""; }
  renderQuestion(q, { eyebrow: "🎲 Au hasard · " + q.code + " · niveau " + q.d + pour, onDone: () => 0, onNext: () => screenRandom(back) });
}
// Consultation d'une question par son code : adresse …/#q-eq2disc-2-k3f (rien n'est enregistré).
function showCode() {
  /* Mentions légales (24.11) : lien direct …/#confidentialite, à donner aux parents */
  /* 25.11 : aperçu France aussi quand l'app est déjà ouverte (installée) ; ouvre directement le choix de l'école. */
  if (location.hash === "#france" || location.hash === "#france-off") {
    const on = location.hash === "#france";
    try { if (on) localStorage.setItem("m2m-france", "1"); else localStorage.removeItem("m2m-france"); } catch (e) {}
    history.replaceState(null, "", location.pathname);
    if (!on) { location.reload(); return true; }
    SYSTEMS.FR = SYSTEMS_HIDDEN.FR;
    if (typeof draft !== "undefined" && draft) draft.system = "FR";
    screenLevel(); toast("Aperçu France activé sur cet appareil (…/#france-off pour le retirer).", 4000);
    return true;
  }
  /* 27.11 (agent ordre) : liens vers une question ou une leçon, présentations, espace parent et mode auteur ont besoin de
     tout le code (toutes classes, dans l'ordre des sources) : si la page ne l'a pas (adresse changée dans l'app ouverte),
     ensurePacks la recharge avec tout le code (docs/ seulement ; dans dist/ et les pages de test, tout est déjà là). */
  if (typeof window.__m2mMode === "function" && window.__m2mMode() !== "tout" && /^#(q-|l-|auteur|decouvrir|parents?\b|enseignants)/.test(location.hash)) {
    window.ensurePacks(null).catch(() => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); toast("Pas de connexion : cette page n'est pas encore sur cet appareil."); });
    return true;
  }
  if (typeof presentRoute === "function" && presentRoute()) return true; /* 25.11 : présentations …/#decouvrir (élèves) et …/#parents (src/presente.js) */
  if (typeof parentRoute === "function" && parentRoute()) return true; /* 24.11 : espace parent, …/#parent=<code> (src/parents.js) */
  if (location.hash === "#confidentialite") { screenLegal(() => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); }); return true; }
  // Consultation d'une leçon (active ou rappel) : …/#l-vitesse (lien du tableau de suivi, 15.11).
  const ml = /^#l-([a-z0-9]+)$/.exec(location.hash);
  if (ml && typeof LESSONS !== "undefined" && LESSONS[ml[1]]) { screenLesson(ml[1], () => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); }, false, false); return true; }
  // Visualisation animée seule (30.11, pour l'enseignant) : …/#v-debit, …/#v-revol (src/visu.js).
  const mv = /^#v-([a-z0-9]+)$/.exec(location.hash); /* 05.12 : chiffres permis (#v-rectangle4) */
  if (mv && typeof VISU !== "undefined" && VISU.TITRES[mv[1]]) {
    const backV = () => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); };
    h(`${brand}<div class="eyebrow">🎬 Visualise</div><div class="card stack vz-screen"><h2>${VISU.TITRES[mv[1]]}</h2><div class="act-step vz-step"><div id="vz" class="stack"></div></div></div><button type="button" class="btn-ghost" id="vzback">Retour</button>`);
    VISU.mount(document.getElementById("vz"), mv[1]); document.getElementById("vzback").onclick = backV; /* 04.12 : code chargé à la demande (paquet « v ») */
    return true;
  }
  const m = /^#q-(.+)$/.exec(location.hash);
  if (!m) return false;
  const back0 = () => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); };
  if (/^cur-/.test(m[1]) && typeof Curieux !== "undefined") { const cq = Curieux.fromCode(m[1]); if (cq) { screenCurious(cq, back0); return true; } }
  let q = Engine.fromCode(m[1], state && state.profile);
  // Même exigence qu'en séance (commentaire testeur du 15.11) : résultat ou calcul tapé selon la notion (tools/calculatrice.md).
  if (q) { const n = NOTIONS.find((x) => x.id === q.id), y = (n && n.CH && n.CH[0]) || 12; q = Engine.finalize({ profile: { system: "CH", grade: y } }, q.id, q); } /* 25.11 : tous niveaux (règle de la calculatrice) */
  if (!q) { h(`${brand}<div class="card flat"><h3>Code inconnu</h3><p class="muted">« ${esc(m[1])} » ne correspond à aucune question.</p></div>`); return true; }
  const back = () => { history.replaceState(null, "", location.pathname); state && state.placed ? screenHome() : screenWelcome(); };
  renderQuestion(q, { eyebrow: "Question " + q.code + " (consultation)", onDone: () => 0, onNext: back });
  return true;
}
window.addEventListener("hashchange", () => showCode() || restoreFromHash());

// Application installable (hors claude.ai) : cache hors ligne.
/* 27.11 (robustesse, mises à jour ; test : tests/maj.html). Le service worker (src/pwa/sw.js) prend la main dès qu'une
   nouvelle version est installée (skipWaiting, clients.claim), mais la page déjà ouverte garde l'ancien code : une app
   installée sur un téléphone, jamais fermée, restait des jours sur l'ancienne version. Désormais :
   - recherche d'une mise à jour au démarrage et à chaque retour dans l'app (30 min d'écart au moins) ;
   - nouvelle version prête (le contrôleur change alors qu'il y en avait déjà un) : une ligne discrète « Nouvelle version
     prête — Recharger », seulement à l'accueil ou au bilan, jamais pendant une question ;
   - sans geste de l'élève : rechargement automatique au prochain retour dans l'app, si elle est sur l'accueil ou le bilan
     sans activité en cours (sinon la ligne attend le prochain accueil). La progression est déjà enregistrée. */
var Upd = {
  ready: false, scr: "", lastCheck: 0, reg: null, gap: 30 * 60 * 1000,
  reload: () => location.reload(),
  safe() { return (Upd.scr === "home" || Upd.scr === "bilan") && !homeBusy() && !app.querySelector(".qtext, .lesson-card"); },
  check(now = Date.now()) { if (!Upd.reg || now - Upd.lastCheck < Upd.gap) return false; Upd.lastCheck = now; try { Upd.reg.update().catch(() => {}); } catch (e) {} return true; },
  found() { if (Upd.ready) return; Upd.ready = true; updBanner(Upd.scr); },
  visible() { if (Upd.ready && Upd.safe()) { Upd.reload(); return true; } Upd.check(); return false; },
};
/* Ligne « Nouvelle version prête » (accueil, bilan) ; where : "home" ou "bilan". Ailleurs : rien, et l'écran est noté. */
function updBanner(where) {
  if (typeof Upd === "undefined" || !Upd) return;
  Upd.scr = where || "";
  if (!where || !Upd.ready || app.querySelector(".upd-line")) return;
  app.insertAdjacentHTML("afterbegin", '<div class="upd-line" role="status"><span>🎁 <b>Nouvelle version prête</b><br><small class="upd-sub">Rien n’est perdu : ta progression est gardée.</small></span><button type="button" class="upd-btn" id="updgo">Mettre à jour</button></div>');
  document.getElementById("updgo").onclick = () => Upd.reload();
}
if ("serviceWorker" in navigator && location.protocol === "https:" && !/claude/.test(location.hostname)) {
  const sw = navigator.serviceWorker;
  let had = !!sw.controller; /* première installation (pas encore de contrôleur) : pas une mise à jour */
  sw.addEventListener("controllerchange", () => { if (had) Upd.found(); had = true; });
  sw.register("sw.js").then((reg) => { Upd.reg = reg; Upd.lastCheck = Date.now(); }).catch(() => {});
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") Upd.visible(); });
}

// Démarrage
ping("open");
try { if (location.protocol === "https:" && !/claude/.test(location.hostname)) collectFlush(); } catch (e) {} /* 11.12 (MUST 7) : envois restés en attente (déjà filtrés à l'envoi : accord, auteur, parent) */
/* 27.11 (agent ordre) : la page a été rechargée pour exécuter le code de la classe choisie (ensurePacks, chargeur de
   docs/index.html) : on termine le choix de classe. Garde : code exécuté différent de celui de la classe de l'élève
   (ne devrait pas arriver) → rechargement avec tout le code, jamais une séance avec d'autres générateurs. */
if (window.__reprise && typeof window.packsOk === "function" && window.packsOk(window.__reprise)) { const rp = window.__reprise; window.__reprise = null; setProfile(rp); }
else if (state && state.profile && typeof window.packsOk === "function" && !window.packsOk(state.profile)) window.ensurePacks(null).catch(() => { app.innerHTML = '<section class="card"><h2>Pas de connexion</h2><p>Reconnecte-toi, puis rouvre l\'app.</p></section>'; });
else if (!showCode() && !restoreFromHash()) { if (state && state.placed) screenHome(); else if (state && state.placement) { toast("On reprend ton positionnement là où tu l'avais laissé."); startPlacement(); } else { state = null; screenWelcome(); } }
/* 28.11 (commentaires de l'auteur : « au lancement, l'icône de pépite en gros, comme pour les grades, encerclée et pas dans un
   carré bleu, avec le slogan en dessous ») : écran d'ouverture, app installée seulement (lancement depuis
   l'écran d'accueil du téléphone), 2,3 s, un appui le ferme ; décoratif (aria-hidden), jamais pendant une séance. */
/* 29.11 : fonction à part (showSplash), pour la capturer (tests/_probe_anim.html#a=splash) ; même condition de lancement. */
function showSplash() {
  /* 01.12 (enseignant : « l'icône est là puis s'efface puis l'animation » ; « on ne veut qu'elle ») : l'écran est déjà
     écrit dans le HTML (build.py, .splash.boot) et s'anime dès le premier affichage ; on le garde et on ne fait que
     programmer sa fermeture, comptée depuis son début (data-t0). Sinon (dist/, pages de test) : construit ici. */
  const b = document.querySelector(".splash.boot");
  if (b) {
    b.classList.remove("boot"); document.documentElement.classList.remove("pre-splash");
    const by = () => { b.classList.add("out"); setTimeout(() => b.remove(), 500); };
    const dt = performance.now() - (+b.dataset.t0 || 0);
    b.onclick = by; setTimeout(by, Math.max(300, (matchMedia("(prefers-reduced-motion: reduce)").matches ? 1600 : 4500) - dt));
    return;
  }
  const d = document.createElement("div"); d.className = "splash"; d.setAttribute("aria-hidden", "true");
  /* 28.11 (enseignant : « une animation plutôt qu'une image fixe ») : cercle qui se trace, pépite qui rebondit, reflet,
     étincelles, puis « Pépite » et le « ² » en dernier, slogan en fondu (style.css, .splash ; image fixe si mouvement réduit). */
  const nm = APP_NAME.endsWith("²") ? '<span class="splash-txt-or">' + APP_NAME.slice(0, -1) + '</span><span class="splash-sq">²</span>' : APP_NAME; /* 30.11 : nom en or, ² en bleu */
  d.innerHTML = `<div class="splash-ring"><svg class="splash-circle" viewBox="0 0 172 172"><circle cx="86" cy="86" r="82"/></svg><div class="splash-nug">${LOGO_NUGGET.replace('viewBox="0 0 512 512"', 'viewBox="86 128 344 270"') /* 30.11 : pépite R6 (324 × 200,2 + étincelles et ombre) */}<i class="splash-glint"></i></div>${typeof LOGO_SQ2 === "string" ? LOGO_SQ2 : "" /* 30.11 : ² bleu de l'icône, dès le départ (continuité avec l'écran de lancement d'Android) */}<b class="spk s1">✦</b><b class="spk s2">✦</b><b class="spk s3">✦</b></div><div class="splash-txt"><div class="splash-name">${nm}</div><div class="splash-tag">${APP_TAGLINE_FUN}</div></div>`;
  document.body.appendChild(d);
  /* 29.11 : le <head> (build.py, pwa_head) masquait la page sur fond uni jusqu'ici : l'animation couvre maintenant l'écran. */
  document.documentElement.classList.remove("pre-splash");
  /* 29.11 : taille finale du disque et place du texte. D = 60 % de la largeur, 300 px au plus, jamais plus petit qu'au départ
     (172), et assez petit pour que disque + écart + texte tiennent dans la hauteur (paysage) ; l'ensemble est centré. */
  /* 02.12 (enseignant : « le texte est en haut ») : placement refait à chaque changement de taille (hauteur provisoire au lancement) */
  const lay = () => { if (!d.isConnected) return; const W = innerWidth, H = innerHeight; if (H < 200 || W < 200) return;
    const tx = d.querySelector(".splash-txt"), th = tx.offsetHeight, gap = 18, m = 16;
    const D = Math.max(172, Math.min(0.6 * W, 300, H - th - gap - 2 * m)), top = Math.max(m, (H - (D + gap + th)) / 2);
    d.style.setProperty("--sp-s", String(D / 172)); d.style.setProperty("--sp-y", Math.round(top + D / 2 - H / 2) + "px");
    tx.style.top = Math.round(top + D + gap) + "px"; };
  lay(); requestAnimationFrame(lay); addEventListener("resize", lay);
  const bye = () => { d.classList.add("out"); setTimeout(() => d.remove(), 500); };
  d.onclick = bye; setTimeout(bye, matchMedia("(prefers-reduced-motion: reduce)").matches ? 1600 : 4500); /* 29.11 : + zoom de la pépite (0,5 → 2 s), texte ensuite, 4,5 s en tout */ /* 28.11 (enseignant) : assez longtemps pour voir l'animation et lire le slogan ; 29.11 (« beaucoup trop vite ») : animation 3 s (avant 1,65 s), slogan lisible 1 s, 4 s en tout, un appui la ferme */
}
/* 30.11 (enseignant) : aussi dans le navigateur sur tablette et ordinateur (classes ecran-tablette / ecran-ordi), une fois
   par jour au plus (m2m-splash = date du jour, même calcul que l'en-tête de build.py) ; app installée : à chaque ouverture. */
const splashJour = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const splashInstalle = !!((window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone);
const splashGrand = /\becran-(tablette|ordi)\b/.test(document.documentElement.className);
let splashDeja = false; try { splashDeja = localStorage.getItem("m2m-splash") === splashJour(); } catch (e) {}
if ((splashInstalle || (splashGrand && !splashDeja)) && typeof LOGO_NUGGET === "string" && location.hash.length <= 1) {
  if (!splashInstalle) { try { localStorage.setItem("m2m-splash", splashJour()); } catch (e) {} }
  showSplash();
} else { document.documentElement.classList.remove("pre-splash"); /* l'en-tête a pu masquer la page (affichage forcé dans les Réglages) */
  const b = document.querySelector(".splash.boot"); if (b) b.remove(); }
