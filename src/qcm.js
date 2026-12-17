// Autoévaluation + test rapide (21.11) : reprise de la page « Autoévaluation » des champs d'évaluation de l'utilisateur.
// 1. Grille « Je sais… » : une ligne par compétence du test (au plus 8), l'élève coche ✓ / ~ / ✗ (colonne Avant).
// 2. Test rapide : une question à choix par compétence ; les mauvaises réponses sont les erreurs typiques des
//    générateurs (q.traps), et l'app dit laquelle l'élève a faite.
// 3. Grille finale : Avant et Résultat côte à côte ; « tu pensais savoir » → à revoir en priorité.
// 4. Avant / Après : la grille est gardée (state.autotest) ; refaire le test remplit la colonne Après.
// Ce n'est pas une note ; les compétences sont mises à jour (juste = 1, faux = 0).
const JJ_V = 3; // 30.11 : version des lignes (2 = intitulés du référentiel au CO ; 3 = « Je sais… » validés du 09.12, src/jesais.js) ; grille ou test complet d'une autre version : reconstruit
const AT_MAX = 8; // au plus 8 lignes par test rapide, sauf si le test compte plus de 8 notions (une ligne chacune) ; au-delà, rotation (29.11, atPick)

// Écriture d'une valeur proposée : comme l'élève l'écrirait (entier, décimal, fraction, multiple de π, racine).
function qcmFmt(v, spec, text) {
  const thou = (n) => { const s = String(Math.abs(n)); return (n < 0 ? "-" : "") + (s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, "'") : s); };
  const ratio = (x, maxD = 60) => { for (let d = 1; d <= maxD; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return [n, d]; } return null; };
  const fr = ([n, d]) => (d === 1 ? thou(n) : (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}");
  // Notation scientifique exigée : a · 10^n avec 1 ≤ a < 10.
  if (spec.sci && v !== 0) { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-12), a = +(v / 10 ** e).toPrecision(10); return (Math.abs(v) >= 1 && Math.abs(v) < 10) ? String(+v.toPrecision(10)).replace(".", "{,}") : String(a).replace(".", "{,}") + " \\cdot 10^{" + e + "}"; }
  if (Number.isInteger(v) || Math.abs(v - Math.round(v)) < 1e-9) return thou(Math.round(v));
  if (spec.round) { const k = Math.max(0, Math.round(-Math.log10(spec.round))); return String((+v.toFixed(k))).replace(".", "{,}"); }
  const wantFrac = /sous forme (de|d'une) fraction|fraction irréductible|en fraction|\(fraction/i.test(text || "");
  // Décimal fini (jusqu'à 4 décimales) : écrit en décimal, sauf si l'énoncé demande une fraction.
  if (!wantFrac && Math.abs(v - +v.toFixed(6)) < 1e-9) return String(+v.toFixed(6)).replace(".", "{,}");
  const q = ratio(v, wantFrac ? 1000 : 60);
  const term = q && ((d) => { while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; })(q[1]);
  if (q && (wantFrac || !term)) return fr(q);
  if (term) return String(+v.toFixed(6)).replace(".", "{,}");
  const p = ratio(v / Math.PI, 12);
  if (p) return (p[0] === 1 && p[1] === 1 ? "" : p[1] === 1 ? thou(p[0]) : fr(p)) + "\\pi";
  // a√b (b sans facteur carré), écrit \frac{a√b}{c} quand il y a un dénominateur.
  const sqf = (n) => { for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false; return true; };
  for (let b = 2; b <= 300; b++) {
    if (!sqf(b)) continue;
    const a = ratio(v / Math.sqrt(b), 24); if (!a || Math.abs(a[0]) > 200) continue;
    const [n, d] = a, sg = n < 0 ? "-" : "", num = (Math.abs(n) === 1 ? "" : Math.abs(n)) + "\\sqrt{" + b + "}";
    return sg + (d === 1 ? num : "\\frac{" + num + "}{" + d + "}");
  }
  return "\\approx " + String(+v.toFixed(2)).replace(".", "{,}");
}

// Un piège s'écrit sous la même forme que la bonne réponse (commentaire de relecture du 21.11 : « 3√34/10 » à côté
// de « 1,2 » se repère sans calculer) : décimal arrondi au centième si la réponse est décimale, fraction si elle est une fraction.
function qcmLike(v, good, q) {
  const f = qcmFmt(v, q.spec, q.q), plain = /^-?[\d']+(\{,\}\d+)?$/;
  // Valeur approchée : tous les choix en « ≈ » au centième, sinon le seul « ≈ » (ou le seul sans) se repère.
  if (/^\\approx/.test(good)) return /^\\approx/.test(f) ? f : "\\approx " + String(+v.toFixed(2)).replace(".", "{,}");
  if (plain.test(good) && !plain.test(f)) return String(Math.abs(v) >= 1 ? +v.toFixed(2) : +v.toPrecision(3)).replace(".", "{,}"); // 0,0327 et pas 0,03
  if (/\\frac/.test(good) && !/sqrt|pi/.test(good) && plain.test(f) && !Number.isInteger(v)) {
    for (let d = 2; d <= 60; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; }
  }
  return f;
}

// Plausibilité (21.11, remarque de l'utilisateur : « des valeurs délirantes font qu'il est très facile de déduire la bonne ») :
// un choix faux reste dans le même ordre de grandeur que la bonne réponse (facteur 10 au plus ; deux puissances de 10 en notation scientifique).
function qcmPlausible(v, g, spec) {
  if (!isFinite(v)) return false;
  if (g === 0) return Math.abs(v) <= 10 && v !== 0;
  if (v === 0) return Math.abs(g) <= 3;
  if (spec.sci) return Math.abs(Math.floor(Math.log10(Math.abs(v))) - Math.floor(Math.log10(Math.abs(g)))) <= 2;
  const r = Math.abs(v / g);
  return r >= 1 / 10.5 && r <= 10.5;
}
/* 09.12 (rapport de testeur du 08.12 : « une explication par mauvaise réponse ») : un choix faux sans diagnostic de piège (valeur
   voisine, qcmNear) reçoit une explication qui dit ce qu'il est par rapport à la bonne réponse (opposé, facteur 10, double, moitié,
   fraction renversée, écart d'une unité ou d'un cran), jamais une cause inventée ; sinon, renvoi à la correction. */
function qcmWhy(v, g) {
  const eq = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)), r = g ? v / g : NaN;
  if (g && eq(v, -g)) return "C'est l'opposé de la bonne réponse : vérifie le signe.";
  for (const k of [10, 100, 1000]) { if (eq(r, k)) return `Ce choix est ${k} fois trop grand : vérifie la virgule, les puissances de 10 ou les unités.`; if (eq(r, 1 / k)) return `Ce choix est ${k} fois trop petit : vérifie la virgule, les puissances de 10 ou les unités.`; }
  if (eq(r, 2)) return "C'est le double de la bonne réponse : un facteur 2 en trop ?";
  if (eq(r, 0.5)) return "C'est la moitié de la bonne réponse : un facteur 2 oublié ?";
  if (g && v && eq(v * g, 1)) return "C'est l'inverse de la bonne réponse : numérateur et dénominateur échangés ?";
  if (Number.isInteger(g) && Number.isInteger(v) && Math.abs(v - g) <= 2) return `À ${Math.abs(v - g) === 1 ? "une unité" : "deux unités"} près : refais le dernier calcul, une erreur de compte se glisse vite.`;
  if (g && Math.abs(v - g) <= 0.12 * Math.abs(g)) return `Tout près, mais un peu trop ${v > g ? "grand" : "petit"} : refais le dernier calcul (arrondi trop tôt ? un chiffre décalé ?).`;
  return `Ce choix est trop ${v > g ? "grand" : "petit"} : compare ton calcul, étape par étape, avec la correction ci-dessous.`;
}
// Valeurs voisines, sous la même forme que la bonne réponse, pour compléter à 4 choix quand il manque des pièges plausibles.
// Un choix négatif n'est plausible que si l'énoncé contient un signe moins (soustraction ou nombre négatif) ou si la réponse est négative.
const qcmNegOk = (q, g) => g < 0 || /[-−]\s*[\d(]|[\d)]\s*[-−]/.test(String(q.q).replace(/<[^>]+>/g, "")); // pas les mots composés (demi-tour)
function qcmNear(g, good, q) {
  const neg = qcmNegOk(q, g), out = [];
  const ratio = (x, maxD = 60) => { for (let d = 1; d <= maxD; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return [n, d]; } return null; };
  const sq = /\\sqrt\{(\d+)\}/.exec(good);
  if (/\\pi/.test(good)) { const k = g / Math.PI; [k + 1, k - 1, 2 * k, k / 2, k + 2].forEach((x) => out.push(x * Math.PI)); }
  else if (sq) { const r = Math.sqrt(+sq[1]), a = g / r; [a + 1, a - 1, 2 * a, a + 2].forEach((x) => out.push(x * r)); }
  else if (/\\cdot 10\^/.test(good)) { const e = Math.floor(Math.log10(Math.abs(g)) + 1e-12), m = g / 10 ** e; [m * 10 ** (e + 1), m * 10 ** (e - 1), (m + 1) * 10 ** e, m * 10 ** (e + 2)].forEach((x) => out.push(x)); }
  else if (/\\frac/.test(good)) { const f = ratio(g); if (f) { const [n, d] = f; [[n + 1, d], [n - 1, d], [n, d + 1], [d, n], [n + d, d], [n, d - 1]].forEach(([x, y]) => y && out.push(x / y)); } }
  else {
    /* 07.12 (testeur France « Je prépare », 4e ronde, n° 3 : « Environ quel pourcentage… » avec 49 et 50 proposés) : question
       d'estimation (« environ », pourcentage multiple de 5) : écarts de 10 au moins, sinon deux réponses défendables */
    const est = Number.isInteger(g) && g % 5 === 0 && /\b[Ee]nviron\b|pourcentage|\\?%/.test(String((q && q.q) || ""));
    const dec = /\{,\}(\d+)/.exec(good), u = est ? 10 : dec ? 10 ** -dec[1].length : Math.max(1, 10 ** (Math.floor(Math.log10(Math.abs(g) || 1)) - 1));
    (est ? [g + u, g - u, g + 2 * u, g - 2 * u, g + 3 * u, g + 5 * u].filter((x) => x >= 0 && (!/pourcentage|\\?%/.test(String((q && q.q) || "")) || x <= 100)) : [g + u, g - u, g + 2 * u, g - 2 * u, g + 10 * u, g - 10 * u, g + 3 * u]).forEach((x) => out.push(+x.toFixed(10)));
  }
  if (neg && g !== 0) out.push(-g);
  return shuffle(out.filter((x) => isFinite(x) && (neg || x >= 0 || g < 0)));
}

// Lignes du Jour J d'une notion (29.11, décision de l'enseignant : « les niveaux règlent la difficulté, pas le type de
// technique ») : ses techniques (TECH[id], src/competences.js) si chaque niveau en mélange plusieurs, sinon ses
// compétences par niveau (COMPS). Ligne = { cid, id, label, lv (niveau fixe) | ctx (formes de la technique) }.
function jjRows(id) {
  const T = typeof TECH !== "undefined" && TECH[id];
  if (T) return T.map(([label, ctx], k) => ({ cid: id + "#" + k, id, label, ctx }));
  return compsOf(id).map((c) => ({ cid: c.cid, id, lv: c.i + 1, label: c.label }));
}
/* 30.11 (enseignant : « mettre les intitulés du référentiel ») : profil CO, une ligne par COMPÉTENCE DU RÉFÉRENTIEL CYCLE
   (src/ref_co.js, intitulés des grilles « Je sais… » des champs d'évaluation) touchée par les notions de l'évaluation, au
   lieu des techniques ou savoir-faire de chaque notion. Ligne = { cid: "ref:<code>", id (1re notion de l'évaluation qui
   la travaille), label, pairs: [[notion, niveau]…] (Referentiel.plan, restreint aux notions de l'évaluation), forms }.
   Une notion qui ne sert aucune compétence garde ses lignes (jjRows). null hors CO. */
/* 03.12 soir (/contenu, 6e française « prête pour le test ») : même chose en 6e française, une ligne par ATTENDU de fin de 6e
   (REF_FR, src/ref_fr.js) touché par les notions de l'évaluation ; les autres classes françaises gardent leurs lignes. */
const JJ_REF_FR = [6, 7, 8, 9, 10, 11, 12]; /* 05.12 nuit (suite) : Tle (capacités attendues du programme 2019) */ /* 05.12 nuit : 1re (capacités attendues et automatismes 2026) */ /* 04.12 après-midi : 2nde (capacités attendues et automatismes 2026) */
function jjRefRows(ids) {
  if (typeof Referentiel === "undefined" || !state || !state.profile) return null;
  const sy = Referentiel.of(state.profile);
  if (sy !== "CO" && !(sy === "FR" && JJ_REF_FR.includes(state.profile.grade))) return null;
  const p = state.profile, seen = new Set(), out = [];
  for (const y of Referentiel.years(p).slice().reverse()) for (const r of Referentiel.list(p, y)) {
    if (seen.has(r.code)) continue; seen.add(r.code);
    if (jjHors(p).codes.includes(r.code)) continue; /* 30.11 soir : ligne retirée du Jour J de la classe (JJ_HORS) */
    /* 07.12 (décidé par l'enseignant le 07.12) : grille « Je sais… » de 2nde française = lignes de 2nde, plus au plus 10 lignes de
       collège choisies parmi les automatismes officiels de 2nde (JJ_FR_GARDE[10], morceau fr10 de src/fr_act.js) ; les autres
       attendus de 6e à 3e sont retirés. Sans effet hors d'une classe française qui a une liste JJ_FR_GARDE. */
    if (sy === "FR" && y < p.grade && typeof JJ_FR_GARDE !== "undefined" && JJ_FR_GARDE[p.grade] && !JJ_FR_GARDE[p.grade].includes(r.code)) continue;
    const ps = Referentiel.plan(p, r).filter(([id]) => ids.includes(id));
    if (!ps.length) continue;
    /* 06.12 (décision de l'enseignant du 05.12) : 6e française, intitulé COURT (REF_FR_COURT, fr_college.js), l'officiel au toucher (jjLabel) */
    const lab = sy === "FR" ? jjSais(r.label) : r.label, court = (sy === "FR" && p.grade === 6 && typeof REF_FR_COURT !== "undefined" && REF_FR_COURT[r.code]) || (sy === "FR" && (jjCourt(lab) || (lab !== r.label ? lab : null)));
    out.push({ cid: "ref:" + r.code, id: ids.find((x) => ps.some(([i]) => i === x)), label: court || r.label, full: court ? r.label : null, pairs: ps, forms: r.forms || null });
  }
  return out;
}
// 06.12 : intitulé d'une ligne de grille ; intitulé court (6e française) → l'officiel se déplie au toucher.
/* 07.12 nuit (testeur lycée FR : 100 intitulés officiels sur 203 dépassent 100 caractères, jusqu'à 487, en 2nde–Tle) : intitulé
   raccourci automatiquement (jusqu'au premier « ; », « : » ou « ( », sinon coupé au mot vers 90 caractères), l'officiel au toucher.
   null si l'intitulé est déjà court. */
/* 07.12 nuit (testeur collège FR, 2e ronde : « Je sais… Il utilise les puissances de 10 », 114 intitulés de 4e–3e) : sous « Je sais… »,
   l'attendu « Il <verbe> … » devient « <Verbe à l'infinitif> … ». */
const JJ_INF = { "résout": "résoudre", "écrit": "écrire", "construit": "construire", "lit": "lire", "reconnaît": "reconnaître", "met": "mettre", "connaît": "connaître",
  "introduit": "introduire", "sait": "savoir", "produit": "produire", "comprend": "comprendre", "fait": "faire", "mène": "mener", "gère": "gérer", "intègre": "intégrer",
  "interprète": "interpréter", "repère": "repérer", "complète": "compléter", "réduit": "réduire", "établit": "établir", "choisit": "choisir", "définit": "définir" };
function jjSais(L) {
  const m = /^(?:Il|Elle) (s'|se )?([^\s,]+)(.*)$/s.exec(String(L || "")); if (!m) return L;
  const v = JJ_INF[m[2]] || (/e$/.test(m[2]) ? m[2] + "r" : null); if (!v) return L;
  /* 07.12 (testeur France « Je prépare », 4e ronde, n° 4) : verbes coordonnés aussi (« Comparer, range et encadre » → « ranger,
     encadrer » ; « …, il calcule » → « …, calculer ») ; possessif gardé après « et » (« une fonction et sa courbe »). */
  const NOTV = /^(?:comme|entre|contre|même|quelle|chaque|cette|autre|ainsi|une|elle|celle|lorsque|puisque|parce|presque|que|lequel|laquelle|exemple|forme|nombre|figure|droite|courbe|longueur|grandeur|valeur|aire|base|angle|triangle|cercle|sphère|pyramide|probabilité)$/, inf = (w) => JJ_INF[w] || (!NOTV.test(w) && !/(?:ir|uire|ire|aire|ndre|oudre|ettre|aître|oître|ée|ie|ue)$/.test(w) && /^[a-zéè]{3,}e$/.test(w) ? w + "r" : null), DET = /^(?:le|la|les|l'|un|une|des|d'|du|en|un\b|son|sa|ses|à|au|aux|chaque|deux|des)\b|^[ld]'/;
  const rest = m[3].replace(/(,\s*|\s+et\s+|\s+puis\s+|\s+ou\s+)(?:il |elle )?([a-zéèêî]+)(?=\s*(,|\S+))/g, (all, sep, w, nx) => { nx = nx.trim(); const i = (JJ_INF[w] || DET.test(nx) || /^[ld]'/.test(nx) || nx === "," || nx === "et") && inf(w); return i ? sep + i : all; })
    .replace(/,\s*il /g, ", ");
  const t = (m[1] || "") + v + rest.replace(/(?<!\bet )\bses\b/g, "mes").replace(/(?<!\bet )\bson\b/g, "mon").replace(/(?<!\bet )\bsa\b/g, "ma");
  return t[0].toUpperCase() + t.slice(1);
}
function jjCourt(L) {
  L = String(L || "").replace(/\u{1D465}/gu, "x"); if (L.length <= 100) return null;
  /* 07.12 nuit (2e ronde : « À partir des connaissances suivantes … ») : une tête « … suivantes : » annonce une liste ; on garde la liste */
  const h = /^(.{0,80}?(?:suivantes?|suivants?|ci-dessous))\s*:\s*(.+)$/s.exec(L); if (h) { /* 07.12 (4e ronde, n° 5 : « - le théorème de Thalès… ») : puces de liste retirées, éléments séparés par « ; » */
    const items = h[2].split(/\s*(?:^|\n|\s)[-–•]\s+/).map((x) => x.trim().replace(/[;,.]$/, "")).filter(Boolean), b = items.length > 1 ? items.join(" ; ") : (items[0] || h[2]).replace(/^[-–•]\s*/, "");
    const r = b[0].toUpperCase() + b.slice(1); return r.length <= 100 ? r : jjCourt(r) || r; }
  const m = /^(.{25,}?)\s*(?:;|\s:\s|\s\(|\.\s)/.exec(L); let c = m && m[1].length <= 95 ? m[1] : L.slice(0, 90).replace(/\s+\S*$/, "");
  c = c.replace(/[,;:\s]+$/, ""); return c.length < L.length ? c + " …" : null;
}
const jjLabel = (r) => (r.full ? `<details class="at-full"><summary>${r.label}</summary><span class="small muted">${r.full}</span></details>` : r.label);
/* 30.11 soir (décision de l'enseignant) : lignes retirées du Jour J d'une classe du CO, définies dans le paquet de la classe
   (globalThis.JJ_HORS[année] = { codes : compétences du référentiel, ids : notions sans ligne propre }) ; 11e : isométries
   (9ES5.01, reprise de 9e–10e au chapitre Transformations). */
function jjHors(p) { const H = typeof JJ_HORS !== "undefined" && p && p.system === "CH" && p.track !== "mp" && JJ_HORS[p.grade]; return { codes: (H && H.codes) || [], ids: (H && H.ids) || [] }; }
/* ---------------- « Je sais… » validés (09.12, agent /app ; données src/jesais.js, générées par tools/jesais.py) ----------------
   Décision de l'enseignant (09.12) : les « Je sais… » = compétences officielles traduites pour l'élève, une maquette par classe
   (16 classes). Ils REMPLACENT les lignes de « Ma progression » et de la grille du Jour J quand la classe en a une (jsKey) ;
   sinon (MP 2e–4e…) : lignes d'avant (référentiel ou techniques). Une ligne = un « Je sais… » : ses couples (notion, niveau)
   = ceux de ses codes officiels (Referentiel.plan, formes retenues comprises) et de ses notions « @ » (tous niveaux) ;
   « bientôt » (aucune question) et « en classe » : affichés en gris, jamais testés, hors décompte. Section « Révision »
   (années précédentes) : à part, jamais comptée ni testée au Jour J d'un chapitre de l'année. */
function jsKey(p) {
  if (!p) return null;
  if (p.system === "FR") return p.grade >= 6 && p.grade <= 12 ? "FR" + p.grade : null;
  if (p.system !== "CH") return null;
  if (p.track === "mp") return p.grade >= 12 && p.grade <= 15 ? "MP" + (p.grade - 11) : null;
  if (p.grade >= 9 && p.grade <= 11) return String(p.grade);
  if (p.grade === 12 || p.grade === 13) return p.grade - 11 + "C";
  if (p.grade === 14 || p.grade === 15) return p.grade - 11 + "C" + (p.niv === "R" ? 2 : 1);
  return null;
}
let jsSpecV = 0; const jsSpecC = {};
if (typeof window !== "undefined") window.addEventListener("m2m-chap", () => { jsSpecV++; }); /* chapitre chargé à la demande : couples à recalculer */
/* Maquette de la classe de l'élève, résolue : { key, chs: [{ label, rev, ids, rows }], rows } ; null sans maquette. */
function jsSpec(p) {
  p = p || (state && state.profile);
  const key = jsKey(p);
  if (!key || typeof JESAIS === "undefined" || !JESAIS[key] || typeof Referentiel === "undefined" || !Referentiel.of(p)) return null;
  const ck = [key, p.system, p.grade, p.track, p.niv, jsSpecV, typeof NOTIONS !== "undefined" ? NOTIONS.length : 0].join("|");
  if (jsSpecC[ck]) return jsSpecC[ck];
  const NC = typeof nowChapters === "function" && state && state.notions ? nowChapters() : [], inApp = new Set(NC.flatMap((c) => c.ids));
  const rows = [], chs = JESAIS[key].map(([label, L, rev], k) => {
    const R = L.map(([jid, txt, codes, st0, plus]) => {
      /* couples résolus CODE PAR CODE (Referentiel.plan de chaque code : une notion d'une autre année rattachée à un seul code,
         ex. droites pour 1.FO.06c en 1re Collège, n'est pas écartée par les notions de l'année des autres codes) */
      const cs = codes.split(" "), links = [], F = {}, all = new Set(), seen = new Set(), P = [];
      for (const c of cs) {
        if (c === "@?") continue;
        const r = c[0] === "@" ? { code: null, links: [c.slice(1)], forms: null } : Referentiel.find(p, c); if (!r) continue;
        for (const s of r.links) { links.push(s); const id = s.split("@")[0]; if (r.forms && r.forms[id]) (F[id] = F[id] || []).push(...r.forms[id]); else all.add(id); }
        if (!st0) for (const [id, d] of Referentiel.plan(p, r)) if (!seen.has(id + "@" + d)) { seen.add(id + "@" + d); P.push([id, d]); }
      }
      const forms = {}; for (const id in F) if (!all.has(id)) forms[id] = [...new Set(F[id])];
      const ref = { code: null, links: [...new Set(links)], forms: Object.keys(forms).length ? forms : null };
      const st = st0 || (P.length ? "" : "b"); /* une ligne sans question dans l'app : « bientôt » */
      const row = { cid: "js:" + jid, jid, label: txt, codes: cs.filter((c) => c[0] !== "@"), plus: !!plus, st, st0, test: !st, ref, pairs: P, forms: ref.forms, id: P.length ? P[0][0] : null, ch: k, rev: !!rev };
      rows.push(row); return row;
    });
    /* notions du chapitre : celles du chapitre de « En ce moment » qui porte le même intitulé ; sinon (chapitre sans place dans
       l'app : algorithmique…) les notions de ses lignes qu'aucun chapitre de l'app ne contient */
    const app = NC.find((c) => c.label === label);
    const ids = rev ? [] : app ? app.ids.slice() : [...new Set(R.flatMap((r) => r.pairs.map(([i]) => i)))].filter((i) => !inApp.has(i) && state.notions && state.notions[i]);
    return { label, rev: !!rev, ids, rows: R, app: !!app };
  });
  return (jsSpecC[ck] = { key, chs, rows });
}
/* Grille du Jour J d'après la maquette : chapitre entier choisi → toutes ses lignes testables (tous leurs couples) ; chapitre en
   partie → ses lignes qui touchent les notions choisies (couples réduits à ces notions) ; notions qu'aucune ligne de l'année ne
   couvre : lignes de révision, sinon lignes propres de la notion (jjRows). Rangé par notion (r.id ∈ ids) ; .order = lignes
   dans l'ordre de la maquette (= ordre de « Ma progression »). */
function jjSpecPer(ids, S) {
  const I = new Set(ids), out = ids.map(() => []), order = [], cover = new Set();
  const put = (r, P) => { const k = P.map(([i]) => ids.indexOf(i)).filter((x) => x >= 0), at = k.length ? Math.min(...k) : 0, x = { ...r, id: ids[at], pairs: P };
    out[at].push(x); order.push(x); P.forEach(([i]) => cover.add(i)); };
  const skip = new Set(); /* notions d'un chapitre choisi en entier sans ligne de l'année (prérequis d'une autre année) : pas au Jour J */
  for (const c of S.chs) {
    if (c.rev || !c.ids.some((i) => I.has(i))) continue;
    const full = c.ids.every((i) => I.has(i)); if (full) c.ids.forEach((i) => skip.add(i));
    for (const r of c.rows) if (r.test) { const P = full ? r.pairs : r.pairs.filter(([i]) => I.has(i)); if (P.length) put(r, P); }
  }
  for (const c of S.chs) if (c.rev) for (const r of c.rows) if (r.test) { const P = r.pairs.filter(([i]) => I.has(i) && !cover.has(i) && !skip.has(i)); if (P.length) put(r, P); }
  ids.forEach((id, k) => { if (!cover.has(id) && !skip.has(id)) for (const r of jjRows(id)) { out[k].push(r); order.push(r); } });
  out.order = order;
  return out;
}
// Lignes de chaque notion pour la grille : référentiel (CO) puis lignes propres des notions sans compétence.
function jjPer(ids) {
  const S = jsSpec(); if (S) return jjSpecPer(ids, S); /* 09.12 : « Je sais… » validés */
  const ref = jjRefRows(ids);
  if (!ref) return ids.map((id) => jjRows(id));
  const used = new Set(ref.flatMap((r) => r.pairs.map(([i]) => i))), hors = jjHors(state.profile).ids;
  return ids.map((id) => ref.filter((r) => r.id === id).concat(used.has(id) || hors.includes(id) ? [] : jjRows(id)));
}
// Étiquette ctx dans une liste ; « divbank-* » = toutes les étiquettes qui commencent par « divbank- ».
const ctxIn = (L, c) => L.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
// Question d'une ligne : niveau fixe, ou forme de la technique cherchée dans les niveaux pref (dans cet ordre) ;
// jamais hors programme de la classe (horsCO), jamais un problème à parties. null si rien ne convient.
/* 02.12 : toutes les questions du Jour J (grille, QCM, test complet) sont tirées avec le profil de l'élève (Engine.build(…, profil)) :
   avant, les formes réservées à la classe (VARX f.co, contenu « prêt pour le test » 9e–11e) n'y sortaient jamais (ref_co échouait au hasard). */
function jjBuild(row, pref) {
  if (row.pairs) { /* 30.11 : ligne du référentiel : couples (notion, niveau) rattachés, niveaux pref d'abord, formes de la compétence */
    const P = shuffle(row.pairs.slice()).sort((a, b) => (pref ? pref.indexOf(a[1]) - pref.indexOf(b[1]) : 0));
    for (const [id, d] of P) for (let t = 0; t < 60; t++) {
      let q; try { q = Engine.build(id, d, 1 + Math.floor(Math.random() * 46655), state && state.profile); q = Engine.finalize(state, id, q); } catch (e) { continue; }
      if (!q || q.parts || !q.spec || (Engine.horsCO && Engine.horsCO(state, id, q))) continue;
      const F = row.forms && row.forms[id]; if (F && !F.includes(q.ctx)) continue;
      if (!q.id) q.id = id;
      return q;
    }
    return null;
  }
  const lvs = row.lv ? [row.lv] : pref || [1, 2, 3];
  /* 29.11 (publication annulée : « valnum:2 / pythfig:2 (aucune question) ») : une ligne liée à une forme (row.ctx) parmi beaucoup d'autres, ou à un niveau où certaines formes sont des problèmes à parties (refusés ici),
     demande plus de tirages, sinon la compétence manque au test complet de l'élève. */
  for (const d of lvs) for (let t = 0; t < (row.ctx ? 150 : 60); t++) {
    let q; try { q = Engine.build(row.id, d, 1 + Math.floor(Math.random() * 46655), state && state.profile); q = Engine.finalize(state, row.id, q); } catch (e) { continue; }
    if (!q || q.parts || !q.spec || (Engine.horsCO && Engine.horsCO(state, row.id, q))) continue;
    if (row.ctx && !ctxIn(row.ctx, q.ctx)) continue;
    return q;
  }
  return null;
}
// Une question QCM : la bonne valeur, des erreurs typiques plausibles, complétées par des valeurs voisines : 4 choix distincts à l'écrit.
// row (29.11) : ligne d'une technique (formes listées, tous niveaux, les plus faciles d'abord).
function qcmMake(id, d, row) {
  for (let t = 0; t < 30; t++) {
    let q;
    if (row && (row.ctx || row.pairs)) { q = jjBuild(row, [1, 2, 3]); if (!q) return null; }
    else { try { q = Engine.build(id, d, 1 + Math.floor(Math.random() * 46655), state && state.profile); q = Engine.finalize(state, id, q); } catch (e) { continue; } }
    if (Engine.horsCO && Engine.horsCO(state, id, q)) continue; /* 25.11 : forme hors programme de la classe (9e–10e) */
    if (!q || q.parts || !q.spec || q.spec.kind !== "value" || !isFinite(q.spec.value)) continue;
    /* 13.12 soir (N1 = automatisme : formes oui / non à 2 choix) : un QCM a au moins 3 choix ; un choix à 2 options ne sert pas */
    if (q.choix && q.choix < 3) continue;
    const g = q.spec.value, good = qcmFmt(g, q.spec, q.q), seen = new Set([good]), wrong = [];
    const tol = Math.max(q.spec.round ? q.spec.round : 0, 1e-9 * Math.max(1, Math.abs(g)));
    const negOk = qcmNegOk(q, g);
    /* 07.12 nuit (testeur lycée FR : « combien de solutions » avec 5 et sans 0, probabilités > 1, « 14 solutions », distance −10,
       0,0267 à côté de 0,027, « valeur exacte » demandée avec des choix en ≈) : un choix faux reste une valeur POSSIBLE de la
       réponse, et nettement différente de la bonne. */
    const qt = String(q.q || "").replace(/<[^>]+>/g, ""), isInt = Number.isInteger(g);
    if (/valeur exacte|forme exacte/i.test(qt) && /^\\approx/.test(good)) continue;
    const dom = q.choix ? Array.from({ length: q.choix }, (_, i) => (q.choix0 ? i : i + 1)) : /\b0, 1 ou 2\b/.test(qt) ? [0, 1, 2] : null;
    const isProb = g >= 0 && g <= 1 && (/probabilit/i.test(qt) || /\bP\s*(?:_\{?\w+\}?)?\s*\\?(?:left)?\(/.test(qt) && !/\bP\s*\(\s*-?\d|P\(x\)/.test(qt)) && !/%/.test(good); /* 2e ronde : P(…) sans le mot probabilité */
    const isCount = isInt && g >= 0 && /\bcombien\b|\bnombre de\b/i.test(qt) && !/\\frac|\{,\}/.test(good);
    const noNeg = g >= 0 && /distance|longueur|aire\b|volume|périmètre|rayon|diamètre|variance|écart[- ]type|\\sigma|V\(X\)/i.test(qt);
    const possible = (v) => (!dom || dom.includes(v)) && (!isProb || (v >= 0 && v <= 1)) && (!isCount || (Number.isInteger(v) && v >= 0 && v <= 2 * g + 2)) && (!noNeg || v >= 0)
      && (isInt || Math.abs(v - g) >= Math.max(2 * (q.spec.round || 0), 0.03 * Math.abs(g)));
    const take = (v, m) => { if (wrong.length >= 3 || !possible(v) || !qcmPlausible(v, g, q.spec) || !qcmPlausible(+(+v).toFixed(2), g, q.spec) /* 24.11 : à la limite, l arrondi affiché doit rester plausible */ || Math.abs(v - g) <= tol || (v < 0 && !negOk)) return; const f = qcmLike(v, good, q), fv = +String(f).replace(/\{,\}|,/g, ".").replace(/[^\d.eE+-]/g, ""); /* 17.12 (questions#qcm intermittent : volmanq-3 « 0,8 pour 8,5 ») : 0,85 plausible, mais affiché « 0,8 » à la précision de la bonne réponse ; on contrôle aussi la valeur affichée */ if (/^-?[\d'{},.]+$/.test(String(f).replace(/\\,|\s/g, "")) && isFinite(fv) && fv !== 0 && !qcmPlausible(fv, g, q.spec)) return; if (seen.has(f) || /NaN|undefined|Infinity/.test(f) || (/approx/.test(f) && !/approx/.test(good))) return; seen.add(f); wrong.push({ f, m, v }); };
    for (const tr of q.traps || []) take(tr.v, tr.m);
    if (!wrong.length && !dom) continue; // au moins une vraie erreur typique, avec son diagnostic (sauf petite liste de valeurs possibles)
    for (const v of qcmNear(g, good, q)) take(v, "");
    if (dom) for (const v of dom) take(v, ""); /* toutes les valeurs possibles (0, 1, 2 solutions…) */
    if (wrong.length < Math.min(3, dom ? dom.length - 1 : 3)) continue;
    const choices = shuffle([{ f: good, ok: true }, ...wrong]);
    return { id: q.id || id, d: q.d, q, choices, g };
  }
  return null;
}

// Lignes de la grille (21.11, demande de l'utilisateur) :
// 1. au moins une ligne par notion du test : sa compétence de base (niveau 1) ;
// 2. s'il reste de la place, une ligne de niveau 3 par notion (la plus exigeante), plutôt qu'un 2e niveau de base ;
// 3. puis les niveaux 2.
// Chaque ligne est testée par une question à choix si possible (mode « qcm »), sinon par une question à réponse tapée (« tape »).
// 29.11 (décision de l'enseignant, AT_MAX reste 8) : quand le test compte plus de lignes que le plafond, la grille les fait
// TOURNER d'un test rapide à l'autre (atPick) : d'abord celles jamais testées (une notion après l'autre), puis les ratées,
// puis celles cochées ~ ou ✗, puis les plus anciennes ; tout le chapitre passe en quelques tests rapides. L'ordre ci-dessus
// (base, la plus exigeante, le reste) départage les lignes jamais testées. atAll = toutes les lignes possibles du test.
function atTypedOk(id, lv, row) {
  if (row && (row.ctx || row.pairs)) { const q = jjBuild(row, [1, 2, 3]); return !!(q && q.spec && !q.parts); }
  for (let t = 0; t < 6; t++) { try { const q = Engine.build(id, lv, 1 + Math.floor(Math.random() * 46655), state && state.profile); if (q && q.spec && !q.parts) return true; } catch (e) {} }
  return false;
}
function atAll(ids) {
  const per = jjPer(ids), out = [];
  const add = (c) => {
    if (!c || out.some((o) => o.cid === c.cid)) return;
    if (qcmMake(c.id, c.lv, c)) out.push({ ...c, mode: "qcm", o: out.length });
    else if (atTypedOk(c.id, c.lv, c)) out.push({ ...c, mode: "tape", o: out.length });
  };
  const lv = (c) => c.lv || 1;
  // 1. une ligne par notion : la plus basse (technique : la première) ; 2. la plus exigeante ; 3. le reste
  per.forEach((L) => { for (const c of L.slice().sort((x, y) => lv(x) - lv(y))) { const n = out.length; add(c); if (out.length > n) break; } });
  per.forEach((L) => { const top = L.slice().sort((x, y) => lv(y) - lv(x)).find((c) => lv(c) >= 2 && !out.some((o) => o.cid === c.cid)); if (top) add(top); });
  per.forEach((L) => L.forEach(add));
  return out;
}
// Dernier résultat de chaque ligne sur tous les tests rapides : { cid: { v: 0 | 1, i: rang du test } }.
function atLatest(A) { const o = {}; (A.runs || []).forEach((r, i) => { for (const c in r.r) o[c] = { v: r.r[c], i }; }); return o; }
function atPick(A, ids) {
  const all = A.all, max = Math.max(AT_MAX, ids.length);
  if (all.length <= max) return jjSort(all, ids); /* 09.12 : ordre de Ma progression */
  const L = atLatest(A), tier = (r) => (!L[r.cid] ? 0 : L[r.cid].v === 0 ? 1 : (A.avant[r.cid] ?? 2) < 2 ? 2 : 3);
  const seq = [];
  for (let k = 0; k < 4; k++) {
    // dans un même palier : une notion après l'autre (les plus anciennes d'abord), pour que chaque notion avance
    const T = all.filter((r) => tier(r) === k).sort((x, y) => (L[x.cid] ? L[x.cid].i : -1) - (L[y.cid] ? L[y.cid].i : -1) || x.o - y.o), byId = {};
    T.forEach((r) => (byId[r.id] = byId[r.id] || []).push(r));
    for (let j = 0; T.length && seq.length < all.length; j++) { let any = false; for (const id of ids) { const r = (byId[id] || [])[j]; if (r) { seq.push(r); any = true; } } if (!any) break; }
  }
  return jjSort(seq.slice(0, max), ids);
}
/* 09.12 (décision de l'enseignant : la grille du Jour J reprend EXACTEMENT les « Je sais… » de « Ma progression », mêmes libellés,
   même ordre) : lignes rangées dans l'ordre des chapitres et des « Je sais… » (jjPer : notions dans l'ordre, puis les lignes de
   chaque notion), au lieu de l'ordre de sélection (base, la plus exigeante, le reste). */
function jjSort(L, ids) { const K = new Map(), per = jjPer(ids); (per.order || per.flat()).forEach((r, i) => K.has(r.cid) || K.set(r.cid, i)); /* première place (comme jsRows) */ const k = (r) => (K.has(r.cid) ? K.get(r.cid) : 1e6 + (r.o || 0)); return L.slice().sort((a, b) => k(a) - k(b)); }
/* même évaluation (mêmes notions, dans n'importe quel ordre : les notions sont rangées par chapitre depuis le 09.12) */
const jjSame = (key, ids) => typeof key === "string" && key.split(",").sort().join() === ids.slice().sort().join();
function atRows(ids) { return atPick({ all: atAll(ids), runs: [], avant: {} }, ids); }
// Lignes du chapitre pas encore passées par un test rapide.
const atUntested = (A) => { const L = atLatest(A); return (A.all || []).filter((r) => !L[r.cid]); };
function atState() {
  const key = state.prep.ids.join();
  if (state.autotest && state.autotest.key !== key && jjSame(state.autotest.key, state.prep.ids)) state.autotest.key = key; /* 09.12 : notions rangées autrement, grille gardée */
  if (!state.autotest || state.autotest.key !== key || (state.autotest.v || 1) !== JJ_V) { const all = atAll(state.prep.ids); state.autotest = { key, v: JJ_V, all, rows: null, avant: {}, runs: [] }; }
  /* 26.11 : autoévaluation reprise d'un code de sauvegarde (Avant et tests rapides seulement) : lignes reconstruites ici.
     29.11 : grille d'avant la rotation (sans « all ») : toutes les lignes reconstruites, les lignes en cours gardées. */
  const A = state.autotest;
  if (!Array.isArray(A.all)) A.all = atAll(state.prep.ids);
  if (!Array.isArray(A.rows)) A.rows = atPick(A, state.prep.ids);
  else if (!A.ord) { A.rows = jjSort(A.rows, state.prep.ids); A.ord = 1; } /* 09.12 : grille d'avant, remise dans l'ordre de Ma progression */
  return A;
}
const AT_SYM = { 2: "✓", 1: "~", 0: "✗" };
const atCell = (v) => (v === undefined || v === null ? '<span class="muted">·</span>' : `<span class="at-s at-${v}">${AT_SYM[v]}</span>`);

function screenQcm() {
  if (!Engine.prepActive(state)) return screenHome();
  const A = atState();
  if (A.rows.length < 2) {
    h(`${brand}<div class="eyebrow">Autoévaluation</div><h2>Pas de test rapide pour cette évaluation</h2>
    <p class="muted">Ce que demande ton évaluation se prête mal aux questions à choix. Fais plutôt le sujet de préparation ou une révision ciblée.</p>
    <button class="btn-primary btn-big" id="back">Retour</button>`);
    document.getElementById("back").onclick = () => { homeTab = "test"; screenHome(); };
    return;
  }
  const all = () => A.rows.every((r) => A.avant[r.cid] !== undefined);
  if (A.runs.length && all()) return atGrid();
  const nxt = A.runs.length > 0; // 29.11 : nouvelles lignes de la rotation, à cocher avant le test rapide suivant
  h(`${brand}<div class="eyebrow">Je prépare mon évaluation · ${nxt ? "test rapide suivant" : "étape 1 sur 2"}</div><h2>Autoévaluation</h2>
  <p class="small muted">${nxt ? "D'autres lignes de ton évaluation. " : ""}Pour chaque ligne, sois honnête : ✓ je sais faire, ~ à peu près, ✗ pas encore. Ensuite, un test rapide (une question par ligne) te dira si tu avais raison.</p>
  <div class="card flat at-grid"><div class="at-row at-head"><span class="at-l">Je sais…</span><span class="at-c" style="width:auto">✓ oui · ~ à peu près · ✗ pas encore</span></div>${A.rows.map((r) => `<div class="at-row"><span class="at-l">${jjLabel(r)}</span>
    <div class="seg at-seg" data-cid="${r.cid}">${[2, 1, 0].map((v) => `<button type="button" data-v="${v}" aria-pressed="${A.avant[r.cid] === v}" aria-label="${["pas encore", "à peu près", "je sais faire"][v]}">${AT_SYM[v]}</button>`).join("")}</div></div>`).join("")}</div>
  ${A.all.length > A.rows.length ? `<p class="small muted">${A.rows.length} lignes sur ${A.all.length} : les autres « Je sais… » de ton évaluation passeront aux tests rapides suivants.</p>` : ""}
  <p class="small muted" id="aterr"></p>
  <button class="btn-primary btn-big" id="atgo">Commencer le test rapide (${A.rows.length} questions)</button>
  <button class="btn-ghost" id="back">Retour</button>`);
  app.querySelectorAll(".at-seg").forEach((g) => g.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    A.avant[g.dataset.cid] = +b.dataset.v; save(); g.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  })));
  document.getElementById("back").onclick = () => { homeTab = "test"; screenHome(); };
  document.getElementById("atgo").onclick = () => {
    if (!all()) { const n = A.rows.filter((r) => A.avant[r.cid] === undefined).length; document.getElementById("aterr").textContent = "Il te reste " + n + " ligne" + (n > 1 ? "s" : "") + " à cocher."; return; }
    atTest();
  };
}
// Test rapide suivant (29.11) : nouvelles lignes de la rotation ; autoévaluation d'abord si une ligne n'est pas cochée.
function atNext() {
  const A = atState(); A.rows = atPick(A, state.prep.ids); save();
  return A.rows.every((r) => A.avant[r.cid] !== undefined) ? atTest() : screenQcm();
}

// Test rapide : une question à choix par ligne de la grille.
function atTest() {
  const A = atState(), items = A.rows.map((r) => ({ row: r, it: r.mode === "tape" ? null : qcmMake(r.id, r.lv, r) })), res = {};
  const head = (i, lab = "") => `${A.runs.length ? "Test rapide · après" : "Je prépare mon évaluation · étape 2 sur 2"} · ${i + 1} sur ${items.length}${lab ? " · " + esc(lab) : ""}<span class="pbar" aria-hidden="true"><i style="width:${Math.round((i / items.length) * 100)}%"></i></span>`;
  const show = (i) => {
    if (i >= items.length) { A.runs.push({ date: day(), r: res }); A.runs = A.runs.slice(-8); if (typeof prepMark === "function") { prepMark("autoeval"); prepMark("apres"); } Badges.check(state); save(); return atGrid(true); }
    // Ligne sans question à choix : question à réponse tapée, un seul essai, correction affichée.
    if (!items[i].it) {
      const row = items[i].row; let q = null;
      if (row.ctx || row.pairs) q = jjBuild(row, [1, 2, 3]);
      else for (let t = 0; t < 8 && !(q && q.spec && !q.parts); t++) { try { q = Engine.make(state, row.id, row.lv); } catch (e) { q = null; } }
      if (!q) { i++; return show(i); }
      (A.lvs = A.lvs || {})[row.cid] = q.d; (A.qid = A.qid || {})[row.cid] = q.id || row.id;
      return renderQuestion(q, { eyebrow: head(i, row.label), single: true, track: "autotest",
        onDone: (r) => { res[row.cid] = r.solved ? 1 : 0; Engine.recordTest(state, q.id || row.id, q.d, res[row.cid], q); save(); }, /* 09.12 : met à jour l'état du « Je sais… » (Ma progression) */
        onNext: () => show(i + 1) });
    }
    const { row, it } = items[i], q = it.q, pct = Math.round((i / items.length) * 100);
    (A.lvs = A.lvs || {})[row.cid] = it.d; (A.qid = A.qid || {})[row.cid] = it.id;
    h(`${brand}<div class="eyebrow">${A.runs.length ? "Test rapide · après" : "Je prépare mon évaluation · étape 2 sur 2"} · ${i + 1} sur ${items.length}<span class="pbar" aria-hidden="true"><i style="width:${pct}%"></i></span></div>
    <div class="card pop"><div class="qmeta"><span class="chip">${row.label}</span></div>
    <div class="qtext">${boldData(q.q)}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ""}
    ${scratchHtml()}
    <p class="small muted">Une seule réponse est juste. Calcule d'abord, puis choisis.</p>
    <div class="qcm-choices">${it.choices.map((c, k) => `<button type="button" class="qcm-c" data-k="${k}"><span class="qcm-l">${"ABCD"[k]}</span><span>\\(${c.f}\\)</span></button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div></div>`);
    const S = typeof sigOpen === "function" ? sigOpen({ ev: "q", code: q.code, d: it.d, kind: "qcm", fmt: "autotest" }) : null;
    bindScratch(S);
    app.querySelectorAll(".qcm-c").forEach((b) => (b.onclick = () => {
      const c = it.choices[+b.dataset.k];
      app.querySelectorAll(".qcm-c").forEach((x) => { x.disabled = true; if (it.choices[+x.dataset.k].ok) x.classList.add("qcm-good"); });
      if (!c.ok) b.classList.add("qcm-bad");
      res[row.cid] = c.ok ? 1 : 0;
      if (S) { S.issue = c.ok ? "ok1" : "faux"; S.essais = 1; S.sec = sigSec(S); if (!c.ok) S.rep1 = c.f.slice(0, 20); }
      Engine.recordTest(state, it.id || row.id, it.d, res[row.cid], q); save(); /* 09.12 : état du « Je sais… » mis à jour */
      if (typeof buzz === "function") buzz(c.ok);
      if (c.ok) burst();
      const fb = document.getElementById("fb");
      fb.innerHTML = `<div class="fb ${c.ok ? "ok" : "bad"} pop"><b>${c.ok ? "✓ Juste !" : "✗ Ce n'est pas ça."}</b>${c.ok ? "" : `<div class="diag">🔎 ${escT(c.m || (isFinite(c.v) && isFinite(it.g) ? qcmWhy(c.v, it.g) : "Refais le calcul étape par étape : la correction ci-dessous montre la méthode.")) /* 09.12 : explication pour chaque mauvais choix */}</div>`}
        <details class="solfull"${c.ok ? "" : " open"}><summary>La correction</summary><div class="sol">${q.sol}</div></details></div>
        <div class="actions"><button class="btn-primary" id="nx">${i + 1 < items.length ? "Question suivante" : "Voir ma grille"}</button></div>`;
      typeset(fb);
      document.getElementById("nx").onclick = () => show(i + 1);
      document.getElementById("nx").focus();
    }));
  };
  show(0);
}

// Grille finale : Avant (ce que je pensais), 1er test, Après (dernier test), et le message de chaque ligne.
// 29.11 (rotation) : une ligne par compétence déjà testée ; 1er test = son premier résultat, Après = son dernier, s'il y en a
// plusieurs. Les compétences pas encore testées sont comptées sous la grille.
function atGrid(fresh) {
  const A = atState(), F = {}, Lst = {}, N = {};
  A.runs.forEach((run) => { for (const c in run.r) { if (!(c in F)) F[c] = run.r[c]; Lst[c] = run.r[c]; N[c] = (N[c] || 0) + 1; } });
  const shown = jjSort(A.all.filter((r) => r.cid in F || A.rows.some((x) => x.cid === r.cid)), state.prep.ids), last = shown.some((r) => N[r.cid] > 1), cur = Lst;
  const lastRun = A.runs.length ? A.runs[A.runs.length - 1].r : {}, untested = atUntested(A);
  const msg = (r) => {
    const av = A.avant[r.cid], v = cur[r.cid];
    if (v === undefined) return "";
    if (v === 0 && av === 2) return '<span class="at-m warn">⚠️ Tu pensais savoir : à revoir en priorité</span>';
    if (v === 0) return '<span class="at-m">À travailler</span>';
    if (N[r.cid] > 1 && F[r.cid] === 0) return '<span class="at-m good">📈 Réussi cette fois</span>';
    if (av === 0) return '<span class="at-m good">👍 Tu sais mieux que tu ne le crois</span>';
    return "";
  };
  // titre et bilan : le test rapide qui vient d'être fait (fresh), sinon toutes les lignes testées
  const base = fresh ? A.rows.filter((r) => r.cid in lastRun) : shown.filter((r) => r.cid in cur), val = (r) => (fresh ? lastRun[r.cid] : cur[r.cid]);
  const weak = shown.filter((r) => cur[r.cid] === 0), ok = base.filter((r) => val(r) === 1).length, n = base.length;
  const surprise = base.filter((r) => val(r) === 0 && A.avant[r.cid] === 2).length;
  h(`${brand}<div class="eyebrow">Autoévaluation · ${last ? "avant / après" : "ta grille"}</div><h2>${fresh ? (ok === n ? "Tout juste !" : ok >= n / 2 ? "Ta grille est remplie" : "Tu sais où progresser") : "Ta grille"}</h2>
  <div class="card flat at-grid at-res"><div class="at-row at-head"><span class="at-l">Je sais…</span><span class="at-c">Avant</span><span class="at-c">${last ? "1er test" : "Test"}</span>${last ? '<span class="at-c">Après</span>' : ""}</div>
  ${shown.map((r) => `<div class="at-row"><span class="at-l">${jjLabel(r)}${msg(r)}</span><span class="at-c">${atCell(A.avant[r.cid])}</span><span class="at-c">${atCell(F[r.cid] === 1 ? 2 : F[r.cid] === 0 ? 0 : undefined)}</span>${last ? `<span class="at-c">${atCell(N[r.cid] > 1 ? (Lst[r.cid] === 1 ? 2 : 0) : undefined)}</span>` : ""}</div>`).join("")}</div>
  <div class="card stack"><p><b>${ok}</b> juste${ok > 1 ? "s" : ""} sur ${n}${surprise ? ` · <b>${surprise}</b> surprise${surprise > 1 ? "s" : ""} (tu pensais savoir)` : ""}</p>
  ${untested.length ? `<p class="small at-left"><b>${untested.length} ligne${untested.length > 1 ? "s" : ""} « Je sais… » de ton évaluation pas encore testée${untested.length > 1 ? "s" : ""}</b> : refais un test rapide avant le jour J pour qu'elles passent aussi.</p>` : ""}
  <p class="small muted">Ce n'est pas une note. ${last ? "Compare tes colonnes : c'est ton progrès depuis le " + ddmm(A.runs[0].date) + "." : (typeof prepLeft === "function" && Engine.prepActive(state) && prepLeft(state.prep.date) <= 1 ? "Ton évaluation est toute proche : relis d'abord les lignes à revoir." : "Refais le test rapide dans quelques jours, juste avant l'évaluation : ta colonne « Après » se remplira.")}</p></div>
  ${weak.length ? `<div class="card flat stack"><h3>Pour aller plus loin${surprise ? " (d'abord les ⚠️)" : ""}</h3>${[...new Set(weak.map((r) => r.id))].map((id) => `<div class="spread"><span class="small">${nLabel(id)}</span>${LESSONS[id] ? `<button type="button" class="btn-ghost small atles" data-id="${id}">📖 Leçon</button>` : ""}</div>`).join("")}
    <button class="btn-primary" id="rev">Réviser ces lignes maintenant</button></div>` : ""}
  <div class="row"><button class="btn-primary" id="again">${untested.length ? "Test rapide suivant (" + Math.min(untested.length, Math.max(AT_MAX, state.prep.ids.length)) + " autres lignes)" : "Refaire le test rapide"}</button><button class="btn-ghost" id="home">Retour</button></div>
  <button class="btn-ghost small" id="reset">Recommencer l'autoévaluation (nouvelle colonne Avant)</button>
  ${typeof screenProgress === "function" ? '<button class="btn-ghost small" id="atprog">📈 Voir ces « Je sais… » dans Ma progression</button>' : ""}`);
  if (fresh && ok === n) burst();
  { const pg = document.getElementById("atprog"); if (pg) pg.onclick = () => { const c = nowChapters().find((x) => state.prep.ids.some((id) => x.ids.includes(id))); screenProgress(c ? c.label : undefined); }; } /* 09.12 */
  app.querySelectorAll(".atles").forEach((b) => (b.onclick = () => screenLesson(b.dataset.id, () => atGrid(), true)));
  const rv = document.getElementById("rev");
  if (rv) rv.onclick = () => {
    const lvOf = (r) => r.lv || (A.lvs && A.lvs[r.cid]) || 2;
    const pri = weak.filter((r) => A.avant[r.cid] === 2).concat(weak.filter((r) => A.avant[r.cid] !== 2));
    const qi = (r) => (A.qid && A.qid[r.cid]) || r.id; /* 30.11 : ligne du référentiel : la notion de la question posée */
    session = { plan: pri.flatMap((r) => [qi(r) + "|" + lvOf(r), qi(r) + "|" + lvOf(r)]), i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), prep: true };
    nextQuestion();
  };
  document.getElementById("again").onclick = atNext;
  document.getElementById("home").onclick = () => { homeTab = "test"; screenHome(); };
  document.getElementById("reset").onclick = () => { state.autotest = null; save(); screenQcm(); };
}

// ---------------- Test complet du chapitre (29.11, validé par l'enseignant le 28.11) ----------------
// Jour J : une question par compétence de l'évaluation (toutes les lignes de atAll : techniques ou compétences par
// niveau), au niveau d'une vraie évaluation (niveau 2, puis 3, puis 1 pour une technique), à réponse tapée, un essai.
// ≈ 15 min pour un chapitre entier ; interruptible (⏸ Pause), repris à la question suivante (state.fullTest) ; à la fin,
// grille ✓ / ✗ de toutes les compétences et liste « à revoir ». Conseillé une fois, à J−3 (programme du Jour J).
const FT_SEC = 70; // durée estimée d'une question (secondes) ; 30.11 (revue des élèves Claude, n° 1) : 40 → 70 s, niveau 2–3 d'une vraie évaluation
function ftState(fresh) {
  const key = state.prep.ids.join(), F = state.fullTest;
  if (F && F.key !== key && jjSame(F.key, state.prep.ids)) F.key = key; /* 09.12 */
  if (!fresh && F && F.key === key && Array.isArray(F.rows) && (F.v || 1) === JJ_V) return F;
  /* dans l'ordre de l'évaluation (ordre du cours), puis l'ordre des lignes de chaque notion */
  const ids = state.prep.ids, per = jjPer(ids), pos = (r) => (per[ids.indexOf(r.id)] || []).findIndex((x) => x.cid === r.cid), ord = per.order ? new Map(per.order.map((r, i) => [r.cid, i])) : null; /* 09.12 : « Je sais… » dans l'ordre de la maquette */
  const rows = ftCap(atAll(ids)).sort((a, b) => (ord ? (ord.get(a.cid.split("@")[0]) ?? 1e6) - (ord.get(b.cid.split("@")[0]) ?? 1e6) : 0) /* ligne partagée restreinte à une notion (ftCap) : « cid@notion » */ || ids.indexOf(a.id) - ids.indexOf(b.id) || pos(a) - pos(b)).map(({ cid, id, label, lv, ctx, pairs, forms }) => ({ cid, id, label, lv, ctx, pairs, forms }));
  return (state.fullTest = { key, v: JJ_V, rows, i: 0, res: {}, lvs: {}, qid: {}, start: day(), done: null });
}
/* 30.11 soir (décision de l'enseignant) : test complet ≈ 15 min, FT_MAX questions au plus. Choix : d'abord chaque compétence
   du plan d'études (lignes du référentiel, CO), puis les niveaux (une ligne par notion et par niveau pas encore couvert),
   puis le reste, dans l'ordre de atAll ; l'ordre du cours est rétabli ensuite (ftState). */
const FT_MAX = 24;
/* 07.12 (testeur France « Je prépare », 4e ronde, n° 1 et 2, graves : « échelle » absente 5 fois sur 12, trigonométrie de 3e 5 fois
   sur 20) : les lignes du référentiel passaient avant les notions, et une notion sans ligne propre ne sortait que si jjBuild
   tirait son couple dans une ligne partagée. Maintenant : 1. chaque notion d'abord (une ligne du référentiel qui la contient,
   RESTREINTE à cette notion si elle est partagée ; sa ligne propre si le référentiel ne la contient pas) ; 2. les autres lignes du référentiel ; 3. les niveaux ; 4. le reste. */
function ftCap(all) {
  const pick = [], cov = new Set(), key = (r) => r.id + "|" + (r.lv || 0), src = new Map();
  const take = (r, from) => { if (pick.length < FT_MAX && !pick.includes(r) && !pick.some((x) => x.cid === r.cid)) { pick.push(r); cov.add(key(r)); src.set(r, from || r); return true; } return false; };
  const ids = []; all.forEach((r) => (r.pairs ? r.pairs.map(([i]) => i) : [r.id]).forEach((i) => { if (i && !ids.includes(i)) ids.push(i); }));
  const used = new Set();
  for (const n of ids) {
    /* compétence du plan d'études d'abord (règle du 30.11) : une ligne du référentiel qui contient la notion (la sienne seule,
       sinon une ligne partagée restreinte à elle) ; la ligne propre de la notion seulement si aucune ligne du référentiel ne la contient */
    const one = all.find((r) => r.pairs && r.pairs.length && r.pairs.every(([i]) => i === n));
    if (one) { take(one); used.add(one); continue; }
    const sh = all.find((r) => r.pairs && !used.has(r) && r.pairs.some(([i]) => i === n)) || all.find((r) => r.pairs && r.pairs.some(([i]) => i === n));
    if (!sh) { const own = all.find((r) => !r.pairs && r.id === n); if (own) { take(own); used.add(own); } continue; }
    const c = { ...sh, cid: used.has(sh) ? sh.cid + "@" + n : sh.cid, id: n, pairs: sh.pairs.filter(([i]) => i === n) };
    if (take(c, sh)) used.add(sh);
  }
  all.filter((r) => r.pairs && !used.has(r)).forEach((r) => take(r));
  all.filter((r) => !r.pairs).forEach((r) => { if (!cov.has(key(r))) take(r); });
  all.forEach((r) => { if (!used.has(r)) take(r); });
  return pick.sort((a, b) => all.indexOf(src.get(a)) - all.indexOf(src.get(b)));
}
/* 30.11 soir : plus de durée affichée (ftMin retiré ; FT_SEC gardé pour mémoire) */
/* 05.12 (revue des élèves Claude du 05.12, n° 5 : tâche unique du jour J−3 « Test complet · 7 questions ») : lancé comme
   tâche du jour (programme du Jour J, startPrepTask("complet") → screenFull(true)), le test complet s'arrête après FT_DAY
   questions : l'étape du jour est faite, la suite se reprend quand l'élève veut (Jour J → Test complet), sans limite. */
const FT_DAY = 5;
let ftStop = null; // indice de la question où s'arrête la part du jour (null : test complet ouvert depuis la page Jour J)
function screenFull(dayTask) {
  if (!Engine.prepActive(state)) return screenHome();
  const F = ftState(), n = F.rows.length, part = dayTask && n - F.i > FT_DAY ? FT_DAY : 0;
  if (F.done && F.i >= n) return ftGrid();
  h(`${brand}<div class="eyebrow">Jour J · test complet</div><h2>Test complet de l'évaluation</h2>
  <div class="card stack"><p>${part ? `Aujourd'hui : <b>${part} questions</b> (le test en compte ${n}), <b>une par ligne « Je sais… »</b> de ton évaluation, au niveau d'une vraie évaluation.` : `${n} questions, <b>une par ligne « Je sais… »</b> de ton évaluation, au niveau d'une vraie évaluation.`}</p> <!-- 30.11 soir : plus d'estimation de temps (décision de l'enseignant : trop fluctuant entre élèves) -->
  <p class="small muted">${part ? "La suite du test se fait quand tu veux, dans Jour J : tu reprendras à la question suivante." : "Tu peux t'arrêter quand tu veux (« Faire une pause ») : tu reprendras là où tu en étais."} À faire une fois, quelques jours avant l'évaluation : il te montre où tu peux encore progresser.</p>
  ${F.i > 0 ? `<p class="small"><b>Déjà fait : ${F.i} sur ${n}</b>.</p>` : ""}</div>
  <button class="btn-primary btn-big" id="ftgo">${F.i > 0 ? "Reprendre (question " + (F.i + 1) + " sur " + n + ")" : "Commencer"}</button>
  ${F.i > 0 ? '<button class="btn-ghost" id="ftnew">Recommencer depuis le début</button>' : ""}
  <button class="btn-ghost" id="back">Retour</button>`);
  document.getElementById("ftgo").onclick = () => { ftStop = part ? F.i + part : null; ftNext(); };
  const nw = document.getElementById("ftnew"); if (nw) nw.onclick = () => { const G = ftState(true); ftStop = dayTask && G.rows.length > FT_DAY ? FT_DAY : null; save(); ftNext(); };
  document.getElementById("back").onclick = () => { ftStop = null; homeTab = "test"; screenHome(); };
}
function ftNext() {
  const F = ftState(), n = F.rows.length;
  if (F.i >= n) { ftStop = null; F.done = day(); if (typeof prepMark === "function") prepMark("complet"); save(); return ftGrid(true); }
  if (ftStop !== null && F.i >= ftStop) { // part du jour faite : étape cochée, la suite plus tard
    ftStop = null; if (typeof prepMark === "function") prepMark("complet"); save();
    const ok = Object.values(F.res).filter((x) => x === 1).length;
    h(`${brand}<div class="eyebrow">Jour J · test complet</div><h2>Étape du jour faite ✓</h2>
    <div class="card stack"><p>${F.i} questions sur ${n} : <b>${ok}</b> juste${ok > 1 ? "s" : ""}.</p><p class="small muted">Il en reste ${n - F.i}. Reprends le test complet quand tu veux, dans Jour J : il te montrera où tu peux encore progresser.</p></div>
    <button class="btn-primary" id="fthome">Retour à l'accueil</button><button class="btn-ghost" id="ftmore">Continuer le test maintenant</button>`);
    document.getElementById("fthome").onclick = () => screenHome();
    document.getElementById("ftmore").onclick = () => ftNext();
    return;
  }
  const row = F.rows[F.i], q = jjBuild(row, typeof isMA2 === "function" && isMA2(state.profile) ? [3, 2, 1] : [2, 3, 1]); /* 06.12 : MA2 = niveau des épreuves MA2, le niveau 3 d'abord */
  if (!q) { F.i++; save(); return ftNext(); }
  F.lvs[row.cid] = q.d; (F.qid = F.qid || {})[row.cid] = q.id || row.id; save();
  renderQuestion(q, { eyebrow: `Test complet · ${F.i + 1} sur ${n} · ${esc(row.label)}<span class="pbar" aria-hidden="true"><i style="width:${Math.round((F.i / n) * 100)}%"></i></span>`, single: true, track: "fulltest",
    pause: () => { save(); screenFull(); },
    onDone: (r) => { F.res[row.cid] = r.solved ? 1 : 0; Engine.recordTest(state, q.id || row.id, q.d, F.res[row.cid], q); F.i++; save(); }, /* 09.12 */
    onNext: () => ftNext() });
}
/* 09.12 (décision de l'enseignant) : bilan en positif (« 6 sur 8 : tu peux aller plus loin »), jamais en manque :
   tout le programme pour tous, un élève qui ne vise pas tout ne doit pas se croire pas prêt. */
function ftGrid(fresh) {
  const F = ftState(), ok = F.rows.filter((r) => F.res[r.cid] === 1), bad = F.rows.filter((r) => F.res[r.cid] === 0);
  h(`${brand}<div class="eyebrow">Jour J · test complet${F.done ? " du " + ddmm(F.done) : ""}</div><h2>${bad.length ? `${ok.length} sur ${ok.length + bad.length} : tu peux aller plus loin` : "Tout est réussi !"}</h2>
  <div class="card flat at-grid at-res"><div class="at-row at-head"><span class="at-l">Je sais…</span><span class="at-c">Test</span></div>
  ${F.rows.map((r) => `<div class="at-row"><span class="at-l">${jjLabel(r)}<span class="at-m small muted">${esc(nLabel((F.qid && F.qid[r.cid]) || r.id))}</span></span><span class="at-c">${atCell(F.res[r.cid] === 1 ? 2 : F.res[r.cid] === 0 ? 0 : undefined)}</span></div>`).join("")}</div>
  <div class="card stack"><p><b>${ok.length}</b> juste${ok.length > 1 ? "s" : ""} sur ${ok.length + bad.length}</p><p class="small muted">Ce n'est pas une note : les lignes ✗ sont celles où tu peux encore progresser avant l'évaluation.</p></div>
  ${bad.length ? `<div class="card flat stack"><h3>Pour aller plus loin</h3>${bad.map((r) => `<div class="small">✗ ${esc(r.label)}</div>`).join("")}
    <button class="btn-primary" id="ftrev">Réviser ces lignes maintenant</button></div>` : ""}
  <div class="row"><button class="btn-ghost" id="ftnew">Refaire le test complet</button><button class="btn-ghost" id="home">Retour</button></div>`);
  if (fresh && !bad.length) burst();
  const rv = document.getElementById("ftrev");
  if (rv) rv.onclick = () => { session = { plan: bad.flatMap((r) => [((F.qid && F.qid[r.cid]) || r.id) + "|" + (r.lv || F.lvs[r.cid] || 2)]).slice(0, 8), i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), prep: true }; nextQuestion(); };
  document.getElementById("ftnew").onclick = () => { ftState(true); save(); screenFull(); };
  document.getElementById("home").onclick = () => { homeTab = "test"; screenHome(); };
}
