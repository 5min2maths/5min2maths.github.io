// Générateurs de questions : un par notion, 3 niveaux de difficulté (1 = bases, 3 = approfondi).
// Chaque générateur rend { q, spec, sol } : énoncé (HTML + TeX entre \( \)), spécification de la
// réponse pour checkAnswer(), corrigé court. Les nombres sont tirés au hasard ; les réponses sont
// calculées, jamais saisies à la main.

// Hasard reproductible : chaque question a une graine (notée dans son code), pour retrouver
// exactement la question qu'un élève a vue (mulberry32).
const R = {
  _s: 1,
  seed(n) { R._s = (n >>> 0) || 1; },
  rand() { let t = (R._s = (R._s + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; },
  int: (a, b) => a + Math.floor(R.rand() * (b - a + 1)),
  nz: (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; },
  pick: (arr) => arr[Math.floor(R.rand() * arr.length)],
  sign: () => (R.rand() < 0.5 ? -1 : 1),
};
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const M = (t) => "\\(" + t + "\\)";
/* 26.11 (revue élèves, 46 champs) : nombres écrits pour une formule (« 2{,}86 », « 1\text{'}000 ») collés dans le texte,
   hors \( \) : MathJax ne les traite pas et l'élève voit le TeX. Filtre unique, appliqué par colonBreak et aux problèmes. */
const plainTeX = (s) => typeof s !== "string" || !/\{,\}|\\text\{['’]\}/.test(s) ? s
  : s.split(/(\\\(.*?\\\))/s).map((t, i) => (i % 2 ? t : t.replace(/\{,\}/g, ",").replace(/\\text\{(['’])\}/g, "$1"))).join("");
/* 14.12 (lectures de nuit, synthèse b4 : « un seul indice par notion, hors sujet », ≈ 23 graves) : INDICE PROPRE À LA FORME, écrit dans
   le fichier du générateur, juste après les formes de la notion : indicesForme("prio", { div: "…", "erreur@3": "…" }). Clé = ctx de
   la forme (« ctx@niveau » pour un ctx partagé par deux niveaux différents) ; valeur = texte, ou fonction (q, profil) → texte.
   Règle de l'enseignant : le PREMIER pas de CETTE question (quoi repérer, quelle relation), sans opération toute faite, sans
   nombre final, sans l'astuce ; ≤ 2 phrases ; « Si …, alors … » plutôt que ⇒ ; aucune unité monétaire ni mot propre à un
   système (même texte en France et en Suisse romande). Lu par Engine.build (src/engine.js) : indice écrit dans la question
   (q.hint) > indicesForme > HINT_VAR > indice de la notion. Contrôle : tests/pas_a_pas.html#section=indices. */
const HINT_FORME = {};
/* o.des = classe suisse (CO / Collège) à partir de laquelle le bloc sert (morceau « // @paquet 11s », jamais chargé en 9e–10e : même
   indice avec les sources complètes et avec les segments publiés, tools/poids.py ordre) ; MP et France : toujours.
   o.seul = classe suisse (CO / Collège, hors MP) qui est la SEULE à charger le bloc (morceaux « 12o », « 13o »… : chapitres de cette classe).
   o.sys = « CH » ou « FR » : système seul concerné (mêmes noms de formes, questions différentes d'un système à l'autre).
   Hors de son champ, le bloc rend la main à l'indice déjà enregistré pour cette forme (bloc chargé avant), sinon à l'indice de la notion. */
function indicesForme(id, m, o) {
  const T = HINT_FORME[id] = HINT_FORME[id] || {}, ch = (p) => p && p.system === "CH" && p.track !== "mp";
  const hors = !o ? null : (p) => !!p && ((o.sys && p.system !== o.sys) || (o.des && ch(p) && p.grade < o.des) || (o.seul && !(ch(p) && +p.grade === o.seul)));
  for (const [k, v] of Object.entries(m)) {
    const avant = T[k], f = (q, p) => (typeof v === "function" ? v(q, p) : v);
    T[k] = !hors ? f : (q, p) => (hors(p) ? (typeof avant === "function" ? avant(q, p) : avant) : f(q, p));
  }
}
function hintForme(id, q, prof) {
  const T = HINT_FORME[id]; if (!T || !q || q.ctx == null) return null;
  const ev = (h) => (typeof h === "function" ? h(q, prof) : h) || null;
  return ev(T[q.ctx + "@" + q.d]) || ev(T[q.ctx]);
}
// Deux-points lisibles (16.11, demande de l'utilisateur : « on ne comprend rien avec deux points ») : un « : » qui suit
// une formule (« \(x = 3\) : \(9 = 9\) ») ou une égalité en texte simple (« x = 3 : 9 = 9 ») se lit comme une division.
// Il devient un retour à la ligne. Les « : » après un mot (« Résous : », « Erreur : ») restent ; dans les formules, « : » est ÷.
/* 12.12 (lecteur critique 11e ch. 7, n° 7) : division écrite avec « : » en texte simple (« 7 : 2 = 3,5 », « 1 : 3 = 0,333… ») →
   « ÷ », seulement si le calcul est juste (a ÷ b = c à l'arrondi écrit près) : « reste de 75 : 2 = 1 », « 50 = 50,00 » ne
   bougent pas. Dans les formules, c'est divSign (src/app.js) qui le fait au rendu. */
const DIV_TXT = /(\d[\d']*(?:,\d+)?)(\s?°?)[ \u00a0]:[ \u00a0](\d[\d']*(?:,\d+)?)(\s?°?)(\s*(?:=|≈)\s*)(\d[\d']*(?:,\d+)?)(…|\.\.\.)?/g;
const divTxt = (m, a, ua, b, ub, eq, c, dots) => { const n = (x) => +x.replace(/'/g, "").replace(",", "."), B = n(b), dec = (c.split(",")[1] || "").length;
  return B && Math.abs(n(a) / B - n(c)) <= (dots || /≈/.test(eq) ? 10 ** -dec : 1e-9) ? a + ua + " ÷ " + b + ub + eq + c + (dots || "") : m; };
/* 14.12 soir (commentaires de l'auteur, ensco-3 « revenir à la ligne pour une liste de propositions » et angtype-3 « utiliser
   les styles étiquettes ») : dans l'ÉNONCÉ seulement (Engine, q.q), (1) une suite d'au moins 3 citations « … » séparées par
   « ; » → une citation par ligne ; (2) hors formules et balises, au moins 3 valeurs séparées par 2 espaces ou plus
   (« 129°   39°   90° ») → étiquettes (span.qtag), une valeur n'est jamais coupée. Sonde : 6 générateurs touchés en CH9–FR12. */
const listBreak = (s) => {
  if (typeof s !== "string") return s;
  s = s.replace(/\s*(«[^«»<]*»(?:\s*;\s*«[^«»<]*»){2,})\s*/g, (m, run) => "<br>" + run.split(/\s*;\s*(?=«)/).join("<br>") + "<br>");
  s = s.replace(/<br>([.?!])/g, "$1<br>").replace(/<br>(?:\s*<br>)+/g, "<br>").replace(/<br>\s*$/, "");
  return s.split(/(\\\(.*?\\\)|<[^>]+>)/).map((t, i) => (i % 2 ? t : t.replace(/(?:[^\s<>]+ {2,}){2,}[^\s<>]+/g,
    (m) => m.split(/ {2,}/).map((x) => { const p = /[.,;:?!]$/.test(x) ? x.slice(-1) : ""; return '<span class="qtag">' + (p ? x.slice(0, -1) : x) + "</span>" + p; }).join(" ")))).join("");
};
const colonBreak = (s) => {
  s = plainTeX(s);
  if (typeof s !== "string" || !/[:;?!]/.test(s)) return s;
  const parts = s.split(/(\\\(.*?\\\))/), BR = "<br>\u2063"; /* U+2063 : retour à la ligne créé ici (marque retirée à la fin) */
  /* 26.11 (revue p5, n° 8 : « « f(x) = 3x est une fonction linéaire⏎Sa courbe… » », « « f(x) :⏎4, 6, 9 » ») : rien n'est coupé
     dans une citation « … » (profondeur suivie d'une formule à l'autre) ; f s'applique hors citation seulement. */
  let depth = 0;
  const outQ = (t, f) => { let out = "", buf = "", q = depth > 0; for (const ch of t) { if (!q && ch === "«") { out += f(buf); buf = ch; q = true; } else if (q && ch === "»") { out += buf + ch; buf = ""; q = false; } else buf += ch; } out += q ? buf : f(buf); return out; };
  for (let i = 0; i < parts.length; i += 2) {
    let t = parts[i].replace(DIV_TXT, divTxt);
    /* 26.11 (revue élèves, B10 : « Les x² ⏎ 3x² ; les x ⏎ 3x ») : entre deux formules, on ne coupe après « : » que si une
       vraie phrase (3 mots au moins) précède la formule ; sinon le « : » reste sur la ligne. */
    const phrase = i > 0 && (String(parts[i - 2] || "").split(/[.;!?]|<br>/).pop().match(/\p{L}{2,}/gu) || []).length >= 3;
    /* 26.11 (revue p3, n° 7 : « en divisant par x⏎« x = 5 » ») : un « : » avant une citation reste « : ». */
    /* 05.12 (revue des élèves du 05.12, n° 7 : « 6x et le nombre −1 ⏎ 6x − 1. », le « : » disparaissait) : entre deux formules,
       le « : » n'est remplacé par le retour à la ligne qu'après une phrase TERMINÉE par un énoncé complet (égalité, inégalité :
       « \(x = 3\) : \(9 = 9\) », règle du 16.11). Après un simple terme (« le nombre \(-1\) : \(6x - 1\) », « On simplifie
       par \(3\) : \(\frac{3}{12} = …\) »), le « : » reste en fin de ligne, PUIS on passe à la ligne : rien ne disparaît, et
       « 3 : 3/12 » ne se lit plus comme une division (essai d'un « : » sur la ligne : 587 corrigés relus comme des divisions). */
    const rel = i > 0 && /=|<|>|\\[lg]e|\\neq|\\iff|\\Rightarrow|\\approx|[≤≥≠≈]/.test(String(parts[i - 1] || ""));
    if (i > 0 && !depth) t = t.replace(/^\s*:\s+(?=«)/, " : ").replace(/^\s*:\s+(?=[^\s«])/, BR).replace(/^\s*:\s*$/, i + 1 < parts.length && phrase ? (rel ? BR : "\u00a0:" + BR) : " : "); /* juste après une formule (26.11 soir, n° 9 : espace après « : ») */
    t = outQ(t, (u) => {
      u = u.replace(/(^|[.!?]\s+|<br>)([^.!?<:«»]*?=[^.!?<:«»]*?[0-9A-Za-zÀ-ÿ²³⁴)\]]) : (?=\S)/g, "$1$2" + BR); /* « x = 3 : … » */
      // « Divisibles par 9 : 117, 126 » se lit « 9 ÷ 117 » : on garde les deux-points et on passe à la ligne.
      return u.replace(/([0-9)²³°]) : (?=[-−0-9(]|$)/g, "$1 :<br>");
    });
    if (i + 1 < parts.length && !(depth + (t.split("«").length - t.split("»").length) > 0)) t = t.replace(/([0-9)²³°]) :\s*$/, "$1 :<br>");
    depth = Math.max(0, depth + (t.split("«").length - 1) - (t.split("»").length - 1));
    parts[i] = t.replace(/ ([:;?!])/g, "\u00a0$1"); /* espace insécable : le signe ne passe pas seul à la ligne */
  }
  /* majuscule en début de ligne : après un retour créé ici (le « : » remplacé ouvre une nouvelle phrase) ou après une phrase
     finie (. ! ?) ; jamais au milieu d'une phrase (« Sachant que :<br>P(x) = …<br>est divisible », revue p5, n° 8). */
  /* 26.11 (revue p6, n° 7 : « 2k = 8⏎K = 4 », « k² = 36⏎K = 6 ») : pas de majuscule à une variable — lettre seule suivie
     (éventuellement d'un exposant, d'un indice ou d'un argument) d'un signe de relation : « k = 4 », « k² = 36 », « f(x) = 3 ». */
  /* 07.12 nuit (testeur leçons FR, n° 4 : « F''(0) = 0 », « X² est une primitive », « X + 3 = x − (−3) », « I et −i ») : aussi
     les primes, une suite d'exposants ou d'arguments, un opérateur, ou « est / et / sont / vaut / ou » après la lettre seule. */
  const VAR = /^[a-zâçéèêëîïôûù](?:(?:['’″](?!\p{L}))+|[²³⁴]|\^\S+|_\S+|\([^)]*\))*\s*(?:[=<>≤≥≠+\-−·×÷]|(?:est|et|sont|vaut|ou)(?![\p{L}]))/u;
  /* 14.12 (lecteur Tle ch. 2 : « ⏎ G change de signe », la fonction g renommée) : toute lettre seule qui forme un mot est une
     variable (« g change », « x augmente »), sauf les mots français d'une lettre (a, à, y). */
  const SOLO = /^(?![aày](?![\p{L}\d]))[a-zâçéèêëîïôûù](?![\p{L}\d'’])/u, isVar = (x) => VAR.test(x) || SOLO.test(x);
  const up = (m, sp, c, o, all) => isVar(all.slice(o + m.length - 1)) ? m : "<br>" + sp + c.toUpperCase();
  return parts.join("").replace(/<br>\u2063(\s*)([a-zàâçéèêëîïôûù])/g, up).replace(/([.!?]\s*(?:<\/[a-z]+>)?\s*)<br>(\s*)([a-zàâçéèêëîïôûù])/g, (m, pre, sp, c, o, all) => isVar(all.slice(o + m.length - 1)) ? m : pre + "<br>" + sp + c.toUpperCase()).replace(/\u2063/g, "");
};
/* 26.11 (audit de vraisemblance, tests/vraisemblance.html) : un montant s'écrit avec deux décimales (« 2,50 CHF », « 0,80 € »),
   jamais « 2,5 CHF » (37 générateurs le faisaient). Appliqué aux textes des questions (Engine.build, sujets) ; jamais aux réponses. */
/* Même passe : élision devant un prénom ou un nom propre à voyelle (« le compte de Elsa » → « d'Elsa », « que Inès » → « qu'Inès »). */
/* 26.11 (revue élèves, A13 : « 1 rang(s) », « 2 décimale(s) ») : accord calculé d'après le nombre qui précède. */
const plurTidy = (s) => s.replace(/(^|[^\d,.])(\d+) (\p{L}+)\(s\)/gu, (m, b, n, w) => b + n + " " + w + (+n >= 2 ? "s" : ""));
/* 26.11 soir (vraisemblance) : élision devant un nom commun ou un pronom à voyelle (« combien de entrées », « une liste de élèves »,
   « que il touche ») ; liste fermée de mots (pas de h aspiré : « de hauteur » reste). */
const ELIDE_W = "heures?|habitants?|années?|élèves?|enfants?|euros?|œufs?|arbres?|amis?|entrées?|ordinateurs?|abonnés?|images?|unités?|objets?|exercices?|issues?|angles?|arêtes?|étages?|essais?|oranges?|ampoules?|abricots?|avions?|eau|il|ils|elle|elles|on|abord|autres?|essence|argent|huile|herbe|hiver|hôtel|été|automne|aire|axe|intervalle|ensemble|équation|expression|inconnue|entier|un|une" /* 07.12 nuit : « que un rectangle » → « qu'un » */;
const elideTidy = (s) => s.replace(new RegExp("(^|[^\\p{L}'’\\\\])([dD]e|[qQ]ue|[jJ]usque|[lL]orsque|[pP]uisque) (?=(?:" + ELIDE_W + ")(?![\\p{L}]))", "gu"), (m, b, w) => b + w.slice(0, -1) + "'");
/* 26.11 (revue p6, n° 14 : « Les notes d'Yanis ») : pas d'élision devant Y suivi d'une voyelle (Yanis, Yasmine) ; « d'Yves » reste. */
const moneyTidy = (s) => typeof s !== "string" ? s : elideTidy(plurTidy(s)).replace(/(^|[^\p{L}])([dD]e|[qQ]ue) (?=(?:[AEIOUÉÈÊÎ]|Y(?=[^aeiouyéèêëîïôûù]))[a-zàâçéèêëîïôûù]+)/gu, (m, b, w) => b + w.slice(0, -1) + "'").replace(/(^|[^\p{L}])([dD]e|[àÀ]) Le (?=\p{Lu})/gu, (m, b, w) => b + (/^[dD]/.test(w) ? w[0] + "u" : w === "à" ? "au" : "Au") + " ").replace(/(^|[^\p{L}])([dD]e|[àÀ]) Les (?=\p{Lu})/gu, (m, b, w) => b + (/^[dD]/.test(w) ? w[0] + "es" : w === "à" ? "aux" : "Aux") + " ").replace(/(\d(?:\{,\}|,))(\d)(?![\d{]|\{,|,\d)((?:\\\))?(?:\s|\\[ ,;]|~|&nbsp;|\\text\{\s*|\\mathrm\{\s*)*(?:CHF|€|francs?(?![a-z])|euros?(?![a-z])))/g, (m, a, b, c) => a + b + "0" + c);
/* 26.11 : accord après 1 (« 1 vertes », « 1 connexions réussies », « 1 lancers francs ») dans les textes tirés au hasard. */
const ONE_N = "boules|billes|jetons|cartes|perles|bonbons|stylos|livres|pièces|bleues|vertes|rouges|blanches|noires|jaunes|connexions|lancers|élèves|personnes|filles|garçons|enfants|adultes|flèches|tirs|paniers|buts";
const ONE_A = "réussies|réussis|francs|rouges|bleues|vertes|blanches|noires|jaunes|gagnants|gagnantes|défectueuses|ratés|manqués";
const oneTidy = (s) => typeof s !== "string" ? s : s.replace(new RegExp("(^|[^\\d,.'\\-−\\w])((?:\\\\\\()?1(?:\\\\\\))?) (" + ONE_N + ")(?: (" + ONE_A + "))?(?![\\p{L}])", "gu"), (m, b, one, n, a) => b + one + " " + n.slice(0, -1) + (a ? " " + a.slice(0, -1) : ""));
/* 07.12 nuit (testeur 11e, 5e ronde, n° 5 : « (1x + 3)(3x + 7) », « 1x = −24 », « x² + 1x + k », « 4j − 1(24 − j) ») : coefficient 1
   omis dans les formules, comme le ferait un enseignant. Jamais dans « 1x = x » (rappel voulu), ni après un chiffre, une virgule ou « } ». */
/* 07.12 nuit (non-régression 6, n° 4 : « 1(−1) + 1(m) » → « (−1) + (m) ») : « 1( » retiré seulement devant une parenthèse qui contient
   une opération, et pas dans l'énoncé (échafaudage « − 1(x − 3) » des factorisations gardé : par = false). */
const coef1 = (s, par = true) => typeof s !== "string" || !/1[a-z(]/.test(s) ? s : s.split(/(\\\([\s\S]*?\\\))/).map((t, i) => i % 2 ? (() => {
  t = t.replace(/(^\\\(|[\s(=+\-−])1([a-fi-kn-rt-z])(?![a-zA-Z{])(?!\s*=\s*\2(?![a-zA-Z]))/g, "$1$2");
  return par ? t.replace(/([+\-−]\s*)1\(([^()]*)\)/g, (m, a, x) => (/.\s*(?:[+\-−]|\\cdot|\\times)\s*./.test(x.trim()) ? a + "(" + x + ")" : m)) : t; })() : t).join("");
const coefQ = (q) => { const o = { ...q, q: coef1(q.q, false), sol: coef1(q.sol) }; if (Array.isArray(q.hints)) o.hints = q.hints.map(coef1);
  if (Array.isArray(q.parts)) o.parts = q.parts.map((p) => (p && typeof p === "object" ? { ...p, label: coef1(p.label, false), sol: coef1(p.sol) } : p));
  if (Array.isArray(q.guide)) o.guide = q.guide.map((g) => (g && typeof g === "object" ? { ...g, ask: coef1(g.ask), sol: coef1(g.sol) } : g));
  if (Array.isArray(q.traps)) o.traps = q.traps.map((t) => (t && typeof t === "object" ? { ...t, m: coef1(t.m) } : t)); return o; };
const moneyQ = (q) => {
  if (!q || typeof q !== "object") return q;
  q = coefQ(q);
  const o = { ...q, q: oneTidy(moneyTidy(q.q)), sol: moneyTidy(q.sol) };
  if (Array.isArray(q.hints)) o.hints = q.hints.map(moneyTidy);
  if (Array.isArray(q.parts)) o.parts = q.parts.map((p) => (p && typeof p === "object" ? { ...p, label: oneTidy(moneyTidy(p.label)) } : p));
  if (Array.isArray(q.guide)) o.guide = q.guide.map((g) => ({ ...g, ask: moneyTidy(g.ask), sol: moneyTidy(g.sol) }));
  if (Array.isArray(q.traps)) o.traps = q.traps.map((t) => ({ ...t, m: moneyTidy(t.m) }));
  return o;
};
// Étape guidée (« on le fait ensemble ») : consigne, valeur attendue, explication ; et piège typique { v, m }.
const GS = (ask, value, sol, round) => ({ ask, spec: Object.assign({ kind: "value", value }, round ? { round } : {}), sol });
const TRAP = (v, m) => ({ v, m });
// Étape guidée dont la réponse s'écrit avec une racine (a√b exigé).
const GSR = (ask, value, sol) => ({ ask, spec: { kind: "value", value, radical: true }, sol });
// Pas à pas du PGDC (lot 1, 14.11) : un diviseur commun divise aussi la différence.
// Tirage d'une forme dans un niveau (20.11) : on choisit d'abord la forme au hasard, puis on la regénère jusqu'à avoir
// des erreurs typiques ; sans pièges valides, on la garde quand même. Avant, on retirait au hasard tant qu'il n'y avait
// pas de pièges : une forme dont les pièges étaient toujours rejetés ne sortait jamais (un seul type de question par niveau).
const pickForm = (L) => {
  const one = () => L[Math.floor(R.rand() * L.length)];
  for (let t = 0; t < 4; t++) {
    const f = one(); let first = null;
    for (let k = 0; k < 25; k++) { const q = f(); if (!q) continue; if (q.traps && q.traps.length) return q; first = first || q; if (k >= 8) break; }
    if (first) return first;
  }
  return null;
};
/* 07.12 nuit (testeur FR ronde 6, n° 11) : en France (cycle 4), ni PGCD ni « diviseur de la différence » : on simplifie avec les
   critères de divisibilité (5e) ou la décomposition en facteurs premiers (4e), par un diviseur commun puis « encore ? ». */
const pgdcGuide = (x, y, g) => { const a = Math.min(x, y), b = Math.max(x, y);
  const P = typeof Engine !== "undefined" && Engine.curProf; if (P && P.system === "FR" && P.grade <= 9) return [
    GS("Par quel nombre peux-tu diviser à la fois " + M(a) + " et " + M(b) + " ? Utilise les critères de divisibilité, et prends le plus grand possible.", g, M(a + " = " + g + " \\times " + a / g) + " et " + M(b + " = " + g + " \\times " + b / g) + " : on divise les deux par " + M(g) + ", et on ne peut plus simplifier.")];
  return [
  GS("Tout diviseur commun de " + M(a) + " et " + M(b) + " divise aussi leur différence. Calcule " + M(b + " - " + a) + ".", b - a, M(b + " - " + a + " = " + (b - a)) + "."),
  GS("Cherche le plus grand diviseur de " + M(b - a) + " qui divise aussi " + M(a) + " : PGDC = ?", g, M(a + " = " + g + " \\cdot " + a / g) + " et " + M(b + " = " + g + " \\cdot " + b / g) + " : PGDC " + M("= " + g) + ".")]; };
const dec = (v) => String(+(+v).toFixed(10)).replace(".", "{,}");
const decTxt = (v) => String(+(+v).toFixed(10)).replace(".", ",");
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  if (d === 1) return String(n);
  return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}";
}
// Polynôme en x à partir de coefficients [a_n … a_0] (degré = longueur - 1).
function poly(cs, x = "x") {
  const deg = cs.length - 1;
  let out = "";
  cs.forEach((c, i) => {
    const p = deg - i;
    if (c === 0) return;
    const abs = Math.abs(c);
    // Coefficient non entier : fraction en TeX (\frac{1}{2}x^2), jamais 0.5x^2 (14.11).
    const fq = (v) => { if (Number.isInteger(v)) return String(v); for (let q = 2; q <= 60; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-9) return "\\frac{" + Math.round(v * q) + "}{" + q + "}"; return String(+v.toFixed(6)).replace(".", "{,}"); };
    const coef = p === 0 ? fq(abs) : abs === 1 ? "" : fq(abs);
    const term = coef + (p === 0 ? "" : p === 1 ? x : x + "^" + p);
    out += out === "" ? (c < 0 ? "-" : "") + term : (c < 0 ? " - " : " + ") + term;
  });
  return out || "0";
}
const plain = (t) => t.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)").replace(/\\cdot/g, "*").replace(/[{}\\]/g, "").replace(/ /g, "");

const GEN = {
  prio(d) {
    if (d === 1) {
      const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9);
      return { /* 28.11 (enseignant : illustration superficielle et confusante, et elle donnait la méthode) : plus de figure */ q: "Calcule : " + M(a + " + " + b + " \\cdot " + c), spec: { kind: "value", value: a + b * c }, sol: M(a + " + " + b * c + " = " + (a + b * c)) + " : la multiplication passe avant l'addition.",
        traps: [TRAP((a + b) * c, "Tu as calculé de gauche à droite. Mais la multiplication passe avant l'addition.")],
        guide: [GS("On commence par la multiplication : combien font " + M(b + " \\cdot " + c) + " ?", b * c, M(b + " \\cdot " + c + " = " + b * c) + "."), GS("Il reste l'addition : " + M(a + " + " + b * c) + " = ?", a + b * c, M(a + " + " + b * c + " = " + (a + b * c)) + ".")] };
    }
    if (d === 2) {
      const a = R.int(10, 30), b = R.int(2, 6), c = R.int(5, 9), e = R.int(1, 4);
      return { q: "Calcule : " + M(a + " - " + b + " \\cdot (" + c + " - " + e + ")"), spec: { kind: "value", value: a - b * (c - e) }, sol: M(a + " - " + b + " \\cdot " + (c - e) + " = " + a + " - " + b * (c - e) + " = " + (a - b * (c - e))),
        traps: [TRAP((a - b) * (c - e), "Tu as fait la soustraction avant la multiplication. Ordre : parenthèses, puis multiplications, puis additions et soustractions."), TRAP(a - b * c - e, "La parenthèse compte : on calcule d'abord ce qu'elle contient.")],
        guide: [GS("D'abord la parenthèse : " + M(c + " - " + e) + " = ?", c - e, M(c + " - " + e + " = " + (c - e)) + "."), GS("Puis la multiplication : " + M(b + " \\cdot " + (c - e)) + " = ?", b * (c - e), M(b + " \\cdot " + (c - e) + " = " + b * (c - e)) + "."), GS("Enfin la soustraction : " + M(a + " - " + b * (c - e)) + " = ?", a - b * (c - e), M(a + " - " + b * (c - e) + " = " + (a - b * (c - e))) + ".")] };
    }
    const a = R.int(2, 6), b = R.int(1, 5), e = R.int(2, 5), k = R.int(2, 6), c = e * k, dd = R.int(2, 5);
    const v = (a + b) ** 2 - c * dd / e;
    return { q: "Calcule : " + M("(" + a + " + " + b + ")^2 - " + c + " \\cdot " + dd + " : " + e), spec: { kind: "value", value: v }, sol: M((a + b) ** 2 + " - " + c * dd + " : " + e + " = " + (a + b) ** 2 + " - " + c * dd / e + " = " + v) };
  },

  rel(d) {
    if (d === 1) {
      const a = R.nz(-12, 12), b = R.nz(-12, 12);
      const same = a * b > 0, big = Math.abs(a) >= Math.abs(b) ? a : b, A = Math.abs(a), B = Math.abs(b);
      return { q: "Calcule : " + M(par(a) + " + " + par(b)), spec: { kind: "value", value: a + b }, sol: M(par(a) + " + " + par(b) + " = " + (a + b)),
        guide: [same ? GS("Même signe : on additionne les distances à zéro. " + M(A + " + " + B) + " = ?", A + B, M(A + " + " + B + " = " + (A + B)) + ".")
          : GS("Signes contraires : on soustrait les distances à zéro (la grande moins la petite). " + M(Math.max(A, B) + " - " + Math.min(A, B)) + " = ?", Math.abs(A - B), M(Math.max(A, B) + " - " + Math.min(A, B) + " = " + Math.abs(A - B)) + "."),
          GS(same ? "Le résultat garde le signe commun : résultat ?" : "Le résultat prend le signe du nombre le plus loin de zéro (" + M(par(big)) + ") : résultat ?", a + b, M(par(a) + " + " + par(b) + " = " + (a + b)) + ".")] };
    }
    if (d === 2) {
      const a = R.nz(-9, 9), b = R.int(2, 6), c = R.nz(-6, 6);
      return { q: "Calcule : " + M(par(a) + " - " + b + " \\cdot " + par(c)), spec: { kind: "value", value: a - b * c }, sol: M(par(a) + " - " + par(b * c) + " = " + (a - b * c)),
        traps: [TRAP((a - b) * c, "La multiplication passe avant la soustraction."), ...(c < 0 ? [TRAP(a - b * -c, "Le produit " + M(b + " \\cdot " + par(c)) + " est négatif ; soustraire un négatif, c'est ajouter.")] : [])],
        guide: [GS("D'abord le produit : " + M(b + " \\cdot " + par(c)) + " = ?", b * c, M(b + " \\cdot " + par(c) + " = " + b * c) + "."), GS("Puis " + M(par(a) + " - " + par(b * c)) + " = ?", a - b * c, M(par(a) + " - " + par(b * c) + " = " + (a - b * c)) + (b * c < 0 ? " (soustraire un négatif, c'est ajouter)" : "") + ".")] };
    }
    // Niveau 3 varié (audit 13.11) : puissances de relatifs et priorités, le résultat change à chaque fois.
    const a = R.int(2, 5), b = R.int(2, 4), c = R.int(2, 3), form = R.int(0, 2);
    if (form === 0) { const v = -(a ** 2) - (-b) ** 2 + c * (-2) ** 3;
      return { guide: [GS(M("-" + a + "^2") + " = ? (le carré ne porte que sur " + M(a) + ")", -(a * a), M("-" + a + "^2 = -" + a * a) + "."), GS(M("(-" + b + ")^2") + " = ?", b * b, M("(-" + b + ")^2 = " + b * b) + " (exposant pair : positif)."), GS(M(c + " \\cdot (-2)^3") + " = ?", -8 * c, M("(-2)^3 = -8") + ", donc " + M(c + " \\cdot (-8) = " + -8 * c) + "."), GS("Assemble : " + M("-" + a * a + " - " + b * b + " - " + 8 * c) + " = ?", v, M("-" + a * a + " - " + b * b + " - " + 8 * c + " = " + v) + ".")],
        q: "Calcule : " + M("-" + a + "^2 - (-" + b + ")^2 + " + c + " \\cdot (-2)^3"), spec: { kind: "value", value: v }, sol: M("-" + a * a + " - " + b * b + " + " + c + " \\cdot (-8) = " + v) + " : " + M("-" + a + "^2 = -" + a * a) + " (le carré ne porte que sur " + M(a) + "), " + M("(-" + b + ")^2 = " + b * b) + "." }; }
    if (form === 1) { const v = (-a) ** 3 * (-b) ** 2;
      return { guide: [GS(M("(-" + a + ")^3") + " = ?", -(a ** 3), M("(-" + a + ")^3 = " + -(a ** 3)) + " (exposant impair : négatif)."), GS(M("(-" + b + ")^2") + " = ?", b * b, M("(-" + b + ")^2 = " + b * b) + "."), GS("Le produit : " + M(par(-(a ** 3)) + " \\cdot " + b * b) + " = ?", v, M(par(-(a ** 3)) + " \\cdot " + b * b + " = " + v) + ".")],
        q: "Calcule : " + M("(-" + a + ")^3 \\cdot (-" + b + ")^2"), spec: { kind: "value", value: v }, sol: M("(-" + a + ")^3 = " + (-(a ** 3))) + " (exposant impair : négatif), " + M("(-" + b + ")^2 = " + b * b) + " ; produit : " + M(String(v)) + "." }; }
    const k = R.int(2, 6), v = -(b ** 2) * k / -b + (-c) ** 2;
    return { guide: [GS("D'abord les puissances : " + M("-" + b + "^2") + " = ?", -(b * b), M("-" + b + "^2 = -" + b * b) + "."), GS("De gauche à droite : " + M("-" + b * b + " \\cdot " + k + " : (-" + b + ")") + " = ?", b * k, M("-" + b * b * k + " : (-" + b + ") = " + b * k) + "."), GS("Il reste " + M(b * k + " + (-" + c + ")^2") + " = ?", v, M("(-" + c + ")^2 = " + c * c) + ", donc " + M(b * k + " + " + c * c + " = " + v) + ".")],
        q: "Calcule : " + M("-" + b + "^2 \\cdot " + k + " : (-" + b + ") + (-" + c + ")^2"), spec: { kind: "value", value: v }, sol: M("-" + b * b + " \\cdot " + k + " : (-" + b + ") + " + c * c + " = " + (-(b * b) * k) + " : (-" + b + ") + " + c * c + " = " + (b * k) + " + " + c * c + " = " + v) + "." };
  },

  fracadd(d) {
    if (d === 1) {
      const b = R.int(3, 9), a = R.int(1, b - 1), c = R.int(1, b - 1);
      return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} + \\frac{" + c + "}{" + b + "}"), spec: { kind: "value", value: (a + c) / b }, sol: M("\\frac{" + (a + c) + "}{" + b + "}" + (gcd(a + c, b) > 1 ? " = " + frac(a + c, b) : "")),
        traps: [TRAP((a + c) / (2 * b), "On n'additionne pas les dénominateurs : ils sont déjà égaux, on garde " + M(b) + " et on additionne les numérateurs.")],
        guide: [GS("Les dénominateurs sont égaux. On additionne les numérateurs : " + M(a + " + " + c) + " = ?", a + c, M(a + " + " + c + " = " + (a + c)) + ", donc " + M("\\frac{" + (a + c) + "}{" + b + "}") + "."), GS("Écris le résultat (simplifié si possible) :", (a + c) / b, M("\\frac{" + (a + c) + "}{" + b + "}" + (gcd(a + c, b) > 1 ? " = " + frac(a + c, b) : "")) + ".")] };
    }
    if (d === 2) {
      let b, e; do { b = R.int(2, 9); e = R.int(2, 9); } while (b === e);
      const a = R.int(1, b - 1), c = R.int(1, e - 1);
      return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} + \\frac{" + c + "}{" + e + "}"), spec: { kind: "value", value: a / b + c / e }, sol: M("\\frac{" + a * e + " + " + c * b + "}{" + b * e + "} = " + frac(a * e + c * b, b * e)) + " (dénominateur commun).",
        traps: [TRAP((a + c) / (b + e), "On n'additionne ni les numérateurs ni les dénominateurs directement : il faut d'abord un dénominateur commun."), TRAP((a + c) / (b * e), "Le dénominateur commun est bon, mais il faut aussi transformer les numérateurs (multiplier par le même nombre).")],
        guide: [GS("Dénominateur commun : " + M(b + " \\cdot " + e) + " = ?", b * e, M(b + " \\cdot " + e + " = " + b * e) + "."), GS("On écrit " + M("\\frac{" + a + "}{" + b + "}") + " avec le dénominateur " + M(b * e) + " : quel numérateur ? (" + M(a + " \\cdot " + e) + ")", a * e, M("\\frac{" + a + "}{" + b + "} = \\frac{" + a * e + "}{" + b * e + "}") + "."), GS("Et " + M("\\frac{" + c + "}{" + e + "}") + " : quel numérateur ? (" + M(c + " \\cdot " + b) + ")", c * b, M("\\frac{" + c + "}{" + e + "} = \\frac{" + c * b + "}{" + b * e + "}") + "."), GS("On additionne les numérateurs et on simplifie : le résultat ?", a / b + c / e, M("\\frac{" + (a * e + c * b) + "}{" + b * e + "} = " + frac(a * e + c * b, b * e)) + ".")] };
    }
    const b = R.pick([2, 3, 4]), e = R.pick([3, 4, 6]), f = 12;
    const a = R.int(1, b), c = R.int(1, e), g = R.int(1, 11);
    const num = a * (f / b) - c * (f / e) + g;
    return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + e + "} + \\frac{" + g + "}{12}"), spec: { kind: "value", value: num / 12 }, sol: M("\\frac{" + a * (f / b) + " - " + c * (f / e) + " + " + g + "}{12} = " + frac(num, 12)) };
  },

  fracmul(d) {
    if (d === 1) {
      const a = R.int(1, 9), b = R.int(2, 9), c = R.int(1, 9), e = R.int(2, 9);
      if (a === b || c === e) return GEN.fracmul(1);
      return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + c + "}{" + e + "}"), spec: { kind: "value", value: (a * c) / (b * e) }, sol: M("\\frac{" + a + " \\cdot " + c + "}{" + b + " \\cdot " + e + "} = " + frac(a * c, b * e)) };
    }
    if (d === 2) {
      const a = R.int(1, 9), b = R.int(2, 9), c = R.int(1, 9), e = R.int(2, 9);
      return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} : \\frac{" + c + "}{" + e + "}"), spec: { kind: "value", value: (a * e) / (b * c) }, sol: "Diviser, c'est multiplier par l'inverse : " + M("\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + e + "}{" + c + "} = " + frac(a * e, b * c)) };
    }
    const a = R.int(1, 3), b = 4, c = R.int(1, 2), e = 3, f = R.int(2, 5), g = R.int(2, 7);
    const inner = a / b - c / e;
    return { q: "Calcule et simplifie : " + M("\\left(\\frac{" + a + "}{4} - \\frac{" + c + "}{3}\\right) : \\frac{" + f + "}{" + g + "}"), spec: { kind: "value", value: inner * g / f }, sol: M("\\frac{" + (3 * a - 4 * c) + "}{12} \\cdot \\frac{" + g + "}{" + f + "} = " + frac((3 * a - 4 * c) * g, 12 * f)) };
  },

  pct(d) {
    if (d === 1) {
      const p = R.pick([10, 20, 25, 50, 75]), n = 20 * R.int(2, 15);
      return { q: "Calcule " + M(p + "\\,\\%") + " de " + M(n) + ".", spec: { kind: "value", value: (p * n) / 100 }, sol: M("\\frac{" + p + "}{100} \\cdot " + n + " = " + dec((p * n) / 100)),
        traps: [TRAP(n / p, "Tu as divisé " + n + " par " + p + ". Or " + p + " % de " + n + ", c'est " + p + " centièmes de " + n + " : " + M("\\frac{" + p + "}{100} \\cdot " + n) + "."), TRAP(n - (p * n) / 100, "Ça, c'est ce qui reste après avoir retiré " + p + " %. On demande seulement " + p + " % de " + n + ".")],
        guide: [GS("Combien vaut " + M("1\\,\\%") + " de " + M(n) + " ? (on divise par 100)", n / 100, M(n + " : 100 = " + dec(n / 100)) + "."), GS("Et " + M(p + "\\,\\%") + ", c'est " + M(p) + " fois plus : combien ?", (p * n) / 100, M(p + " \\cdot " + dec(n / 100) + " = " + dec((p * n) / 100)) + ".")] };
    }
    if (d === 2) {
      const p = R.pick([10, 20, 25, 30, 40]), n = 10 * R.int(3, 20), up = R.rand() < 0.5;
      const v = n * (1 + (up ? p : -p) / 100);
      return { q: "Un article coûte " + M(n) + " CHF. Son prix " + (up ? "augmente" : "baisse") + " de " + M(p + "\\,\\%") + ". Quel est le nouveau prix ?", spec: { kind: "value", value: v }, sol: M(n + " \\cdot " + dec(1 + (up ? p : -p) / 100) + " = " + dec(v)) + " CHF.",
        traps: [TRAP((n * p) / 100, "Ça, c'est " + (up ? "l'augmentation" : "la baisse") + " seulement. Il faut encore " + (up ? "l'ajouter au" : "la retirer du") + " prix de départ."), TRAP(n * (1 + (up ? -p : p) / 100), "Attention au sens : le prix " + (up ? "augmente" : "baisse") + ".")],
        guide: [GS("Combien font " + M(p + "\\,\\%") + " de " + M(n) + " CHF ?", (n * p) / 100, M("\\frac{" + p + "}{100} \\cdot " + n + " = " + dec((n * p) / 100)) + " CHF."), GS("Le prix " + (up ? "augmente" : "baisse") + " : nouveau prix ?", v, M(n + (up ? " + " : " - ") + dec((n * p) / 100) + " = " + dec(v)) + " CHF.")] };
    }
    const p = R.pick([10, 20, 25, 50]), n = 4 * R.int(5, 30), f = n * (1 + p / 100);
    return { traps: [TRAP(f * (1 - p / 100), "On ne retire pas " + p + " % du nouveau prix : la hausse était calculée sur le prix de départ.")],
      guide: [GS("Une hausse de " + M(p + "\\,\\%") + " : le prix de départ a été multiplié par quel nombre ?", 1 + p / 100, M("1 + \\frac{" + p + "}{100} = " + dec(1 + p / 100)) + "."), GS("Pour revenir en arrière, on divise : " + M(dec(f) + " : " + dec(1 + p / 100)) + " = ?", n, M(dec(f) + " : " + dec(1 + p / 100) + " = " + n) + " CHF.")],
      q: "Après une hausse de " + M(p + "\\,\\%") + ", un prix vaut " + M(dec(f)) + " CHF. Quel était le prix de départ ?", spec: { kind: "value", value: n }, sol: M(dec(f) + " : " + dec(1 + p / 100) + " = " + n) + " CHF (on divise, on ne retire pas " + p + " %)." };
  },

  puiss(d) {
    if (d === 1) {
      const a = R.pick([2, 3, 10]), m = R.int(1, 3), n = R.int(1, 3);
      return { q: "Calcule : " + M(a + "^" + m + " \\cdot " + a + "^" + n), spec: { kind: "value", value: a ** (m + n) }, sol: M(a + "^{" + (m + n) + "} = " + a ** (m + n)) };
    }
    if (d === 2) {
      const m = R.int(2, 7), n = R.int(-6, -1);
      return { q: "Écris sous la forme d'une puissance de 10, puis calcule si tu veux : " + M("10^{" + m + "} \\cdot 10^{" + n + "}"), spec: { kind: "value", value: 10 ** (m + n) }, sol: M("10^{" + m + " + (" + n + ")} = 10^{" + (m + n) + "}") + " (on accepte aussi " + M(dec(10 ** (m + n))) + ")." };
    }
    const a = R.pick([2, 3]), m = R.int(2, 3), n = 2, k = R.int(2, 5);
    return { q: "Calcule : " + M("\\frac{(" + a + "^" + m + ")^" + n + "}{" + a + "^" + k + "}"), spec: { kind: "value", value: a ** (m * n - k) }, sol: M(a + "^{" + m * n + " - " + k + "} = " + a + "^{" + (m * n - k) + "}" + " = " + frac(m * n - k >= 0 ? a ** (m * n - k) : 1, m * n - k >= 0 ? 1 : a ** (k - m * n))) };
  },

  sci(d) {
    if (d === 1) {
      const m = R.int(11, 99) / 10, e = R.int(-5, -2);
      const v = m * 10 ** e;
      return { q: "Écris " + M(dec(v)) + " en notation scientifique (par exemple " + M("2{,}5 \\cdot 10^{-3}") + ").", spec: { kind: "value", value: v }, sol: M(dec(v) + " = " + dec(m) + " \\cdot 10^{" + e + "}") };
    }
    if (d === 2) {
      const a = R.int(2, 9), b = R.int(2, 9), m = R.int(3, 8), n = R.int(-6, -2);
      const v = a * b * 10 ** (m + n);
      const mant = a * b >= 10 ? a * b / 10 : a * b, ex = a * b >= 10 ? m + n + 1 : m + n;
      return { q: "Calcule et donne le résultat en notation scientifique : " + M("(" + a + " \\cdot 10^{" + m + "}) \\cdot (" + b + " \\cdot 10^{" + n + "})"), spec: { kind: "value", value: v }, sol: M(a * b + " \\cdot 10^{" + (m + n) + "} = " + dec(mant) + " \\cdot 10^{" + ex + "}") };
    }
    const b = R.pick([2, 4, 5]), q = R.int(1, 9) * b, m = R.int(5, 9), n = R.int(-4, -1);
    const v = (q / b) * 10 ** (m - n);
    return { q: "Calcule : " + M("(" + q + " \\cdot 10^{" + m + "}) : (" + b + " \\cdot 10^{" + n + "})"), spec: { kind: "value", value: v }, sol: M(q / b + " \\cdot 10^{" + m + " - (" + n + ")} = " + q / b + " \\cdot 10^{" + (m - n) + "}") };
  },

  rac(d) {
    if (d === 1) {
      const k = R.int(2, 20);
      return { q: "Calcule " + M("\\sqrt{" + k * k + "}") + ".", spec: { kind: "value", value: k }, sol: M("\\sqrt{" + k * k + "} = " + k) + " car " + M(k + "^2 = " + k * k) + ".",
        guide: [GS("On cherche le nombre qui, multiplié par lui-même, donne " + M(k * k) + ". Essaie " + M(k - 1) + " : " + M((k - 1) + "^2") + " = ?", (k - 1) ** 2, M((k - 1) + "^2 = " + (k - 1) ** 2) + " : c'est moins que " + M(k * k) + ", essaie un peu plus."), GS("Alors " + M("\\sqrt{" + k * k + "}") + " = ?", k, M(k + "^2 = " + k * k) + ", donc " + M("\\sqrt{" + k * k + "} = " + k) + ".")] };
    }
    if (d === 2) {
      const k = R.int(2, 7), m = R.pick([2, 3, 5, 6, 7]);
      return { q: "Écris " + M("\\sqrt{" + k * k * m + "}") + " sous la forme " + M("a\\sqrt{b}") + " (tape par exemple " + M("3\\sqrt{2}") + " avec la touche √).", spec: { kind: "value", value: k * Math.sqrt(m), radical: true }, canon: k + "√" + m, sol: M("\\sqrt{" + k * k + " \\cdot " + m + "} = " + k + "\\sqrt{" + m + "}"),
        guide: [GS("Quel est le plus grand carré parfait qui divise " + M(k * k * m) + " ? (4, 9, 16, 25, 36, 49…)", k * k, M(k * k * m + " = " + k * k + " \\cdot " + m) + "."), GS("La racine de ce carré : " + M("\\sqrt{" + k * k + "}") + " = ?", k, M("\\sqrt{" + k * k + "} = " + k) + "."), GSR("Donc " + M("\\sqrt{" + k * k * m + "} = \\sqrt{" + k * k + "} \\cdot \\sqrt{" + m + "}") + " = ? (forme " + M("a\\sqrt{b}") + ")", k * Math.sqrt(m), M("\\sqrt{" + k * k * m + "} = " + k + "\\sqrt{" + m + "}") + ".")] };
    }
    const m = R.pick([2, 3, 5]), a = R.int(2, 4), b = R.int(2, 5);
    return { q: "Simplifie : " + M("\\sqrt{" + a * a * m + "} + \\sqrt{" + b * b * m + "}") + " (réponse sous la forme " + M("a\\sqrt{b}") + ").", spec: { kind: "value", value: (a + b) * Math.sqrt(m), radical: true }, canon: (a + b) + "√" + m, sol: M(a + "\\sqrt{" + m + "} + " + b + "\\sqrt{" + m + "} = " + (a + b) + "\\sqrt{" + m + "}"),
      guide: [GSR("Simplifie la première racine : " + M("\\sqrt{" + a * a * m + "} = \\sqrt{" + a * a + " \\cdot " + m + "}") + " = ?", a * Math.sqrt(m), M("\\sqrt{" + a * a * m + "} = " + a + "\\sqrt{" + m + "}") + "."), GSR("Puis la seconde : " + M("\\sqrt{" + b * b * m + "}") + " = ?", b * Math.sqrt(m), M("\\sqrt{" + b * b * m + "} = " + b + "\\sqrt{" + m + "}") + "."), GSR("Les deux termes contiennent " + M("\\sqrt{" + m + "}") + " : on les additionne comme " + M(a + "x + " + b + "x") + ". Résultat ?", (a + b) * Math.sqrt(m), M(a + "\\sqrt{" + m + "} + " + b + "\\sqrt{" + m + "} = " + (a + b) + "\\sqrt{" + m + "}") + ".")] };
  },

  valnum(d) {
    const x = R.nz(-5, 5);
    if (d === 1) {
      const a = R.nz(-6, 6), b = R.nz(-9, 9);
      return { q: "Calcule " + M(poly([a, b])) + " pour " + M("x = " + x) + ".", spec: { kind: "value", value: a * x + b }, sol: M(a + " \\cdot " + par(x) + (b < 0 ? " - " + -b : " + " + b) + " = " + (a * x + b)) };
    }
    if (d === 2) {
      const a = R.nz(-4, 4), b = R.nz(-6, 6);
      return { q: "Calcule " + M(poly([a, b, 0])) + " pour " + M("x = " + x) + ".", spec: { kind: "value", value: a * x * x + b * x }, sol: M(a + " \\cdot " + par(x) + "^2 " + (b < 0 ? "- " + -b : "+ " + b) + " \\cdot " + par(x) + " = " + (a * x * x + b * x)) };
    }
    let a, b; do { a = R.int(-6, 8); b = R.nz(-6, 6); } while (a + b === 0);
    return { q: "Calcule " + M("\\frac{(a - b)^2}{a + b}") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", spec: { kind: "value", value: (a - b) ** 2 / (a + b) }, sol: M("\\frac{" + par(a - b) + "^2}{" + (a + b) + "} = " + frac((a - b) ** 2, a + b)) };
  },

  reduire(d) {
    if (d === 1) {
      const a = R.int(2, 9), b = R.nz(-9, 9), c = R.nz(-5, 5), e = R.nz(-9, 9);
      const t = poly([a, b]) + (c < 0 ? " - " : " + ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "x" + (e < 0 ? " - " : " + ") + Math.abs(e);
      return { q: "Réduis : " + M(t), spec: { kind: "expr", expr: (a + c) + "x+(" + (b + e) + ")", form: "expanded" }, sol: M(poly([a + c, b + e])) };
    }
    if (d === 2) {
      const a = R.int(2, 6), b = R.nz(-6, 6), c = R.nz(-5, 5), e = R.nz(-6, 6), f = R.nz(-9, 9);
      const t = poly([a, b, 0]) + (c < 0 ? " - " : " + ") + Math.abs(c) + "x^2" + (e < 0 ? " - " : " + ") + Math.abs(e) + "x" + (f < 0 ? " - " : " + ") + Math.abs(f);
      return { q: "Réduis : " + M(t), spec: { kind: "expr", expr: (a + c) + "x^2+(" + (b + e) + ")x+(" + f + ")", form: "expanded" }, sol: M(poly([a + c, b + e, f])) };
    }
    const a = R.int(2, 5), b = R.int(1, 7), c = R.int(2, 5), e = R.int(1, 7);
    return { q: "Réduis : " + M("-(" + a + "x - " + b + ") + " + c + "(x - " + e + ")"), spec: { kind: "expr", expr: "-" + a + "x+" + b + "+" + c + "x-" + c * e, form: "expanded" }, sol: M("-" + a + "x + " + b + " + " + c + "x - " + c * e + " = " + poly([c - a, b - c * e])) };
  },

  distrib(d) {
    if (d === 1) {
      const k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), a = R.int(1, 6), b = R.nz(-9, 9);
      return { q: "Développe : " + M(k + "(" + poly([a, b]) + ")"), spec: { kind: "expr", expr: k + "*(" + a + "x+(" + b + "))", form: "expanded" }, sol: M(poly([k * a, k * b])) };
    }
    if (d === 2) {
      const a = R.nz(-8, 8), b = R.nz(-8, 8);
      return { q: "Développe et réduis : " + M("(" + poly([1, a]) + ")(" + poly([1, b]) + ")"), spec: { kind: "expr", expr: "(x+(" + a + "))(x+(" + b + "))", form: "expanded" }, sol: M("x^2 " + (b < 0 ? "- " + -b : "+ " + b) + "x " + (a < 0 ? "- " + -a : "+ " + a) + "x " + (a * b < 0 ? "- " + -a * b : "+ " + a * b) + " = " + poly([1, a + b, a * b])) };
    }
    const a = R.int(2, 5), b = R.nz(-7, 7), c = R.int(2, 5), e = R.nz(-7, 7);
    return { q: "Développe et réduis : " + M("(" + poly([a, b]) + ")(" + poly([c, e]) + ")"), spec: { kind: "expr", expr: "(" + a + "x+(" + b + "))(" + c + "x+(" + e + "))", form: "expanded" }, sol: M(poly([a * c, a * e + b * c, b * e])) };
  },

  idrem(d) {
    const a = R.int(1, 9);
    if (d === 1) return { q: "Développe : " + M("(x + " + a + ")^2"), spec: { kind: "expr", expr: "(x+" + a + ")^2", form: "expanded" }, sol: M("x^2 + 2 \\cdot " + a + "x + " + a + "^2 = " + poly([1, 2 * a, a * a])) };
    if (d === 2) {
      if (R.rand() < 0.5) return { q: "Développe : " + M("(x - " + a + ")^2"), spec: { kind: "expr", expr: "(x-" + a + ")^2", form: "expanded" }, sol: M(poly([1, -2 * a, a * a])) + " (n'oublie pas le double produit)." };
      return { q: "Développe : " + M("(x + " + a + ")(x - " + a + ")"), spec: { kind: "expr", expr: "x^2-" + a * a, form: "expanded" }, sol: M("x^2 - " + a * a) };
    }
    const k = R.int(2, 5), b = R.int(1, 7);
    return { q: "Développe : " + M("(" + k + "x - " + b + ")^2"), spec: { kind: "expr", expr: "(" + k + "x-" + b + ")^2", form: "expanded" }, sol: M(k * k + "x^2 - " + 2 * k * b + "x + " + b * b) };
  },

  factor(d) {
    if (d === 1) {
      const g = R.int(2, 6), a = R.int(1, 5), b = R.nz(-7, 7);
      if (gcd(a, b) !== 1) return GEN.factor(1);
      return { q: "Factorise : " + M(poly([g * a, g * b, 0])), spec: { kind: "expr", expr: g + "x(" + a + "x+(" + b + "))", form: "product" }, sol: M(g + "x(" + poly([a, b]) + ")") + " : mise en évidence de " + M(g + "x") + "." };
    }
    if (d === 2) {
      const a = R.int(1, 9), k = R.pick([1, 1, 2, 3]);
      const t = (k === 1 ? "" : k * k) + "x^2 - " + a * a;
      return { q: "Factorise : " + M(t), spec: { kind: "expr", expr: "(" + k + "x-" + a + ")(" + k + "x+" + a + ")", form: "product" }, sol: M("(" + (k === 1 ? "" : k) + "x - " + a + ")(" + (k === 1 ? "" : k) + "x + " + a + ")") + " : identité " + M("a^2 - b^2") + "." };
    }
    if (R.rand() < 0.5) {
      const a = R.nz(-9, 9);
      return { q: "Factorise : " + M(poly([1, 2 * a, a * a])), spec: { kind: "expr", expr: "(x+(" + a + "))^2", form: "product" }, sol: M("(" + poly([1, a]) + ")^2") };
    }
    let a, b; do { a = R.nz(-8, 8); b = R.nz(-8, 8); } while (a === -b || a === b);
    return { q: "Factorise : " + M(poly([1, a + b, a * b])), spec: { kind: "expr", expr: "(x+(" + a + "))(x+(" + b + "))", form: "product" }, sol: M("(" + poly([1, a]) + ")(" + poly([1, b]) + ")") + " : deux nombres de somme " + M(a + b) + " et de produit " + M(a * b) + "." };
  },

  eq1(d) {
    if (d === 1) {
      const a = R.nz(-6, 7), x = R.nz(-9, 9), b = R.nz(-12, 12);
      return { q: "Résous : " + M(poly([a, b]) + " = " + (a * x + b)), spec: { kind: "value", value: x }, sol: "On " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " des deux côtés : " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x = " + (a * x + b) + (b > 0 ? " - " + b : " + " + -b) + " = " + a * x) + (a === 1 ? "." : ", puis on divise par " + M(par(a)) + " : " + M("x = " + x) + "."),
        traps: [TRAP((a * x + 2 * b) / a, "Quand on fait passer " + M(b) + " de l'autre côté, il change de signe : on " + (b > 0 ? "soustrait" : "ajoute") + " " + M(Math.abs(b)) + " des deux côtés."), ...(a !== 1 ? [TRAP(a * x * a, "Pour isoler " + M("x") + ", on divise par " + M(a) + " (on ne multiplie pas).")] : [])],
        guide: [GS("On enlève " + M(b) + " des deux côtés : " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x = \\ ?"), a * x, M((a === 1 ? "" : a === -1 ? "-" : a) + "x = " + (a * x + b) + (b > 0 ? " - " + b : " + " + -b) + " = " + a * x) + "."), ...(a !== 1 ? [GS("On divise par " + M(par(a)) + " : " + M("x") + " = ?", x, M("x = " + a * x + " : " + par(a) + " = " + x) + ".")] : [])] };
    }
    if (d === 2) {
      let a, c; do { a = R.int(2, 6); c = R.int(1, 5); } while (a === c);
      const b = R.nz(-6, 6), e = R.nz(-9, 9);
      const x = (e - a * b) / (a - c);
      return { q: "Résous : " + M(a + "(x " + (b < 0 ? "- " + -b : "+ " + b) + ") = " + poly([c, e])), spec: { kind: "value", value: x }, sol: M(a + "x " + (a * b < 0 ? "- " + -a * b : "+ " + a * b) + " = " + poly([c, e]) + " \\iff " + (a - c) + "x = " + (e - a * b) + " \\iff x = " + frac(e - a * b, a - c)),
        traps: [TRAP((e - b) / (a - c), "En développant, il faut multiplier les deux termes de la parenthèse : " + M(a + " \\cdot " + par(b)) + " aussi.")],
        guide: [GS("On développe " + M(a + "(x " + (b < 0 ? "- " + -b : "+ " + b) + ")") + " : quel est le nombre seul obtenu (" + M(a + " \\cdot " + par(b)) + ") ?", a * b, M(a + "(x " + (b < 0 ? "- " + -b : "+ " + b) + ") = " + a + "x " + (a * b < 0 ? "- " + -a * b : "+ " + a * b)) + "."), GS("On regroupe les " + M("x") + " à gauche et les nombres à droite : " + M((a - c) + "x = \\ ?"), e - a * b, M((a - c) + "x = " + (e - a * b)) + "."), GS("On divise par " + M(a - c) + " : " + M("x") + " = ? (fraction acceptée)", x, M("x = " + frac(e - a * b, a - c)) + ".")] };
    }
    const p = R.pick([2, 3, 4]), r = R.pick([3, 5, 6]), b = R.nz(-5, 5);
    if (p === r) return GEN.eq1(3);
    // x/p + b = x/r  →  x(1/p - 1/r) = -b
    const x = -b / (1 / p - 1 / r);
    return { q: "Résous : " + M("\\frac{x}{" + p + "} " + (b < 0 ? "- " + -b : "+ " + b) + " = \\frac{x}{" + r + "}"), spec: { kind: "value", value: x }, sol: "On multiplie par " + M(p * r / gcd(p, r)) + " : la solution est " + M("x = " + frac(-b * p * r, r - p)) + "." };
  },

  eq2(d) {
    if (d === 1) {
      const a = R.nz(-9, 9), b = R.nz(-9, 9);
      return { q: "Résous : " + M("(" + poly([1, -a]) + ")(" + poly([1, b]) + ") = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [...new Set([a, -b])] }, sol: "Un produit est nul si l'un des facteurs est nul : " + M("x = " + a) + " ou " + M("x = " + -b) + "." };
    }
    if (d === 2) {
      const k = R.int(2, 12);
      return { q: "Résous : " + M("x^2 - " + k + "x = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [0, k] }, sol: M("x(x - " + k + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + k) + "." };
    }
    const a = R.int(2, 5), b = R.int(1, 9);
    if (gcd(a, b) !== 1) return GEN.eq2(3);
    return { q: "Résous : " + M(a * a + "x^2 - " + b * b + " = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [b / a, -b / a] }, sol: M("(" + a + "x - " + b + ")(" + a + "x + " + b + ") = 0") + " : " + M("x = " + frac(b, a)) + " ou " + M("x = -" + frac(b, a)) + "." };
  },

  prop(d) {
    if (d === 1) {
      const k = R.int(2, 6), u = R.int(2, 9), n = R.int(2, 12);
      return { guide: [GS("Prix d'un cahier : " + M(k * u + " : " + k) + " = ? (en CHF)", u, M(u) + " CHF."), GS("Prix de " + n + " cahiers ?", n * u, M(n + " \\cdot " + u + " = " + n * u) + " CHF.")], q: M(k) + " cahiers coûtent " + M(k * u) + " CHF. Combien coûtent " + M(n) + " cahiers ?", spec: { kind: "value", value: n * u },
        traps: [TRAP(k * u * n, "Tu as multiplié le prix de " + k + " cahiers par " + n + ". Cherche d'abord le prix d'un seul cahier."), TRAP(k * u + n - k, "En proportionnalité, on ne rajoute pas la différence de quantité : on passe par le prix d'un cahier.")], sol: "Un cahier coûte " + M(u) + " CHF, donc " + M(n + " \\cdot " + u + " = " + n * u) + " CHF." };
    }
    if (d === 2) {
      const g = 25 * R.int(4, 16), p1 = R.pick([4, 6, 8]), p2 = R.pick([3, 5, 10, 12]);
      return { guide: [GS("Farine pour 1 personne : " + M(g + " : " + p1) + " = ? (en g)", g / p1, M(dec(g / p1)) + " g."), GS("Pour " + p2 + " personnes ?", (g * p2) / p1, M(dec(g / p1) + " \\cdot " + p2 + " = " + dec((g * p2) / p1)) + " g.")], q: "Pour " + M(p1) + " personnes, une recette demande " + M(g) + " g de farine. Combien en faut-il pour " + M(p2) + " personnes ?", spec: { kind: "value", value: (g * p2) / p1 }, traps: [TRAP((g * p1) / p2, "Tu as inversé le rapport : " + (p2 > p1 ? "plus" : "moins") + " de personnes, donc " + (p2 > p1 ? "plus" : "moins") + " de farine."), TRAP(g * p2, "Tu as oublié de diviser par " + p1 + " : cherche d'abord la farine pour une personne.")], sol: M("\\frac{" + g + "}{" + p1 + "} \\cdot " + p2 + " = " + dec((g * p2) / p1)) + " g." };
    }
    const rate = R.pick([0.92, 0.94, 0.95, 1.05, 1.08]), e = 10 * R.int(2, 30);
    return { guide: [GS("1 € = " + dec(rate) + " CHF : pour avoir des euros, faut-il multiplier ou diviser par " + dec(rate) + " ? Nombre d'euros ?", e, "On divise : " + M(dec(e * rate) + " \\div " + dec(rate) + " = " + e) + " euros.")], q: "1 euro vaut " + M(dec(rate)) + " CHF. Combien d'euros obtient-on pour " + M(dec(e * rate)) + " CHF ?", spec: { kind: "value", value: e }, traps: [TRAP(+(e * rate * rate).toFixed(4), "Tu as multiplié par " + dec(rate) + " : ça convertit des euros en francs. Pour passer des francs aux euros, on divise.")], sol: M(dec(e * rate) + " : " + dec(rate) + " = " + e) + " euros." };
  },

  vitesse(d) {
    if (d === 1) {
      const v = 10 * R.int(3, 12), t = R.int(2, 5);
      return { q: "Une voiture parcourt " + M(v * t) + " km en " + M(t) + " h. Quelle est sa vitesse moyenne (en km/h) ?", spec: { kind: "value", value: v }, sol: M("v = \\frac{" + v * t + "}{" + t + "} = " + v) + " km/h." };
    }
    if (d === 2) {
      const v = R.pick([60, 72, 80, 90, 120]), mins = R.pick([15, 20, 30, 40, 45]), dist = (v * mins) / 60;
      return { q: "À " + M(v) + " km/h, combien de minutes faut-il pour parcourir " + M(dec(dist)) + " km ?", spec: { kind: "value", value: mins }, sol: M("t = \\frac{" + dec(dist) + "}{" + v + "} \\text{ h} = " + mins) + " min." };
    }
    const v = 18 * R.int(1, 7);
    return { q: "Convertis " + M(v) + " km/h en m/s.", spec: { kind: "value", value: v / 3.6 }, sol: M(v + " : 3{,}6 = " + dec(v / 3.6)) + " m/s." };
  },

  echelle(d) {
    if (d === 1) {
      const k = R.pick([50, 200, 250, 500, 1000]), c = R.int(2, 12);
      return { guide: [GS("Longueur réelle en cm : " + M(c + " \\cdot " + k) + " = ?", c * k, M(c * k) + " cm."), GS("En mètres (: 100) ?", (c * k) / 100, M(dec((c * k) / 100)) + " m.")], q: "Sur un plan à l'échelle " + M("1\\,:\\, " + k) + ", un mur mesure " + M(c) + " cm. Quelle est sa longueur réelle, en mètres ?", spec: { kind: "value", value: (c * k) / 100 }, traps: [TRAP(c * k, "C'est la longueur réelle en centimètres ; convertis-la en mètres (1 m = 100 cm)."), TRAP((c * k) / 1000, "1 m = 100 cm (et non 1000) : divise par 100.")], sol: M(c + " \\cdot " + k + " = " + c * k) + " cm, soit " + M(dec((c * k) / 100)) + " m." };
    }
    if (d === 2) {
      const k = R.int(2, 5), A = R.int(2, 12);
      return { guide: [GS("Les longueurs sont multipliées par " + k + ". Les aires sont multipliées par " + M(k + "^2") + " = ?", k * k, M(k * k) + "."), GS("Nouvelle aire ?", A * k * k, M(A + " \\cdot " + k * k + " = " + A * k * k) + " cm².")], q: "On agrandit une figure de rapport " + M(k) + ". Son aire était de " + M(A) + " cm². Quelle est sa nouvelle aire (en cm²) ?", spec: { kind: "value", value: A * k * k }, traps: [TRAP(A * k, "Les longueurs sont multipliées par " + k + ", mais les aires par " + k + "² = " + k * k + ".")], sol: "Les aires sont multipliées par " + M(k + "^2 = " + k * k) + " : " + M(A * k * k) + " cm²." };
    }
    const k = R.int(2, 4), V = R.int(2, 9);
    return { guide: [GS("Les volumes sont multipliés par " + M(k + "^3") + " = ?", k ** 3, M(k ** 3) + "."), GS("Volume réel ?", V * k ** 3, M(V + " \\cdot " + k ** 3 + " = " + V * k ** 3) + " dm³.")], q: "Une maquette est " + M(k) + " fois plus petite que l'objet réel. Son volume est de " + M(V) + " dm³. Quel est le volume de l'objet réel (en dm³) ?", spec: { kind: "value", value: V * k ** 3 }, traps: [TRAP(V * k, "Les longueurs sont multipliées par " + k + ", mais les volumes par " + k + "³ = " + k ** 3 + "."), TRAP(V * k * k, k + "², c'est pour les aires. Les volumes sont multipliés par " + k + "³ = " + k ** 3 + ".")], sol: "Les volumes sont multipliés par " + M(k + "^3 = " + k ** 3) + " : " + M(V * k ** 3) + " dm³." };
  },

  aires(d) {
    if (d === 1) {
      const b = R.int(3, 15), h = 2 * R.int(2, 8);
      return { fig: FIG.triangleFig(b + " cm", h + " cm"), q: "Calcule l'aire d'un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: (b * h) / 2 }, sol: M("\\frac{" + b + " \\cdot " + h + "}{2} = " + (b * h) / 2) + " cm²." };
    }
    if (d === 2) {
      const B = R.int(6, 14), b = R.int(2, B - 2), h = 2 * R.int(2, 6);
      return { fig: FIG.trapezoid(B + " cm", b + " cm", h + " cm"), q: "Calcule l'aire d'un trapèze de bases " + M(B) + " cm et " + M(b) + " cm, de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: ((B + b) * h) / 2 }, sol: M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + ((B + b) * h) / 2) + " cm²." };
    }
    const r = R.int(2, 9);
    return { fig: FIG.disk("r = " + r + " cm"), q: "Calcule l'aire d'un disque de rayon " + M(r) + " cm (valeur exacte avec π, ou arrondie au centième).", spec: { kind: "value", value: Math.PI * r * r, round: 0.01, exactOk: true }, sol: M("\\pi \\cdot " + r + "^2 = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm²." };
  },

  pyth(d) {
    const tr = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]]), k = R.int(1, 3);
    const [a, b, c] = tr.map((v) => v * k);
    if (d === 1) return { fig: FIG.rightTriangle([a + " cm", b + " cm", "?"]), q: "Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Calcule l'hypoténuse (en cm).", spec: { kind: "value", value: c }, sol: M("\\sqrt{" + a + "^2 + " + b + "^2} = \\sqrt{" + c * c + "} = " + c) + " cm.",
      traps: [TRAP(a + b, "On n'additionne pas les côtés : on additionne leurs carrés, puis on prend la racine."), TRAP(c * c, "C'est " + M("c^2") + " : il manque la racine carrée.")],
      guide: [GS("Calcule le carré de la première cathète : " + M(a + "^2") + " = ?", a * a, M(a + "^2 = " + a * a) + "."), GS("Le carré de l'autre : " + M(b + "^2") + " = ?", b * b, M(b + "^2 = " + b * b) + "."), GS("Pythagore : " + M("c^2 = " + a * a + " + " + b * b) + ". Combien vaut " + M("c^2") + " ?", c * c, M("c^2 = " + c * c) + "."), GS("Il reste la racine carrée : " + M("c = \\sqrt{" + c * c + "}") + " = ?", c, M("c = " + c) + " cm.")] };
    if (d === 2) return { fig: FIG.rightTriangle([a + " cm", "?", c + " cm"]), q: "Dans un triangle rectangle, l'hypoténuse mesure " + M(c) + " cm et une cathète " + M(a) + " cm. Calcule l'autre cathète (en cm).", spec: { kind: "value", value: b }, sol: M("\\sqrt{" + c + "^2 - " + a + "^2} = \\sqrt{" + b * b + "} = " + b) + " cm.",
      traps: [TRAP(Math.sqrt(c * c + a * a), "Pour une cathète, on soustrait : " + M("b^2 = c^2 - a^2") + " (l'hypoténuse est le plus grand côté)."), TRAP(b * b, "C'est " + M("b^2") + " : il manque la racine carrée."), TRAP(c - a, "On ne soustrait pas les côtés : on soustrait leurs carrés.")],
      guide: [GS("L'hypoténuse au carré : " + M(c + "^2") + " = ?", c * c, M(c + "^2 = " + c * c) + "."), GS("La cathète connue au carré : " + M(a + "^2") + " = ?", a * a, M(a + "^2 = " + a * a) + "."), GS("Pour une cathète, on soustrait : " + M(c * c + " - " + a * a) + " = ?", b * b, M("b^2 = " + b * b) + "."), GS("Racine carrée : " + M("b = \\sqrt{" + b * b + "}") + " = ?", b, M("b = " + b) + " cm.")] };
    const s = R.int(2, 9);
    return { fig: FIG.square(s + " cm"), q: "Calcule la diagonale d'un carré de côté " + M(s) + " cm (valeur exacte, ou arrondie au centième).", spec: { kind: "value", value: s * Math.SQRT2, round: 0.01, exactOk: true }, sol: M("\\sqrt{" + s + "^2 + " + s + "^2} = " + s + "\\sqrt{2} \\approx " + dec((s * Math.SQRT2).toFixed(2))) + " cm." };
  },

  vol(d) {
    if (d === 1) {
      const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9);
      return { fig: FIG.box(a + " cm", b + " cm", c + " cm"), q: "Calcule le volume d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm³).", spec: { kind: "value", value: a * b * c }, sol: M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³." };
    }
    if (d === 2) {
      const c = R.int(2, 9), h = 3 * R.int(1, 5);
      return { fig: FIG.pyramid(c + " cm", "h = " + h), q: "Calcule le volume d'une pyramide à base carrée de côté " + M(c) + " cm et de hauteur " + M(h) + " cm (en cm³).", spec: { kind: "value", value: (c * c * h) / 3 }, sol: M("\\frac{" + c + "^2 \\cdot " + h + "}{3} = " + (c * c * h) / 3) + " cm³." };
    }
    const r = R.int(1, 6), h = 3 * R.int(1, 4);
    return { fig: FIG.cone("r = " + r, "h = " + h), q: "Calcule le volume d'un cône de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm (valeur exacte avec π, ou arrondie au centième).", spec: { kind: "value", value: (Math.PI * r * r * h) / 3, round: 0.01, exactOk: true }, sol: M("\\frac{\\pi \\cdot " + r + "^2 \\cdot " + h + "}{3} = " + (r * r * h) / 3 + "\\pi \\approx " + dec(((Math.PI * r * r * h) / 3).toFixed(2))) + " cm³." };
  },

  thales(d) {
    const k = R.pick([2, 3, 4]), ad = R.int(2, 6), ae = R.int(2, 6), de = R.int(2, 7);
    const ab = ad * k, ac = ae * k, bc = de * k;
    if (d === 1) return { fig: FIG.thales([[95, 96, "?"], [165, 168, String(bc)]]), q: "Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On sait que " + M("AD = " + ad) + ", " + M("AB = " + ab) + " et " + M("BC = " + bc) + ". Calcule " + M("DE") + ".", spec: { kind: "value", value: de }, sol: M("\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{" + ad + "}{" + ab + "}") + ", donc " + M("DE = " + bc + " \\cdot \\frac{" + ad + "}{" + ab + "} = " + de) + "." };
    if (d === 2) return { fig: FIG.thales([[110, 52, String(ad)], [80, 124, String(ab - ad)], [205, 52, String(ae)]]), q: "Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On sait que " + M("AD = " + ad) + ", " + M("DB = " + (ab - ad)) + " et " + M("AE = " + ae) + ". Calcule " + M("AC") + ".", spec: { kind: "value", value: ac }, sol: M("AB = AD + DB = " + ab) + " ; Thalès : " + M("\\frac{AE}{AC} = \\frac{AD}{AB}") + ", donc " + M("AC = " + ae + " \\cdot \\frac{" + ab + "}{" + ad + "} = " + ac) + "." };
    const b = R.pick([1, 1.2, 1.5, 2]), o = R.pick([1.5, 2, 2.5]), O = R.int(4, 12) * o;
    return { fig: GF.shadows(b, o, O, { h: decTxt(b) + " m", s: decTxt(o) + " m", S: decTxt(O) + " m", H: "?" }), q: "Un bâton vertical de " + M(dec(b)) + " m a une ombre de " + M(dec(o)) + " m. Au même moment, l'ombre d'un arbre mesure " + M(dec(O)) + " m. Quelle est la hauteur de l'arbre (en m) ?", spec: { kind: "value", value: (b * O) / o }, sol: M("h = " + dec(b) + " \\cdot \\frac{" + dec(O) + "}{" + dec(o) + "} = " + dec((b * O) / o)) + " m." };
  },

  affine(d) {
    const a = R.nz(-5, 5), b = R.nz(-9, 9);
    if (d === 1) {
      const x = R.nz(-6, 6);
      return { q: "Soit " + M("f(x) = " + poly([a, b])) + ". Calcule " + M("f(" + x + ")") + ".", spec: { kind: "value", value: a * x + b }, sol: M("f(" + x + ") = " + a + " \\cdot " + par(x) + (b < 0 ? " - " + -b : " + " + b) + " = " + (a * x + b)) };
    }
    if (d === 2) {
      const x1 = R.int(-4, 1), x2 = x1 + R.int(1, 4);
      return { fig: FIG.lineGraph(a, b, [[x1, a * x1 + b, "A"], [x2, a * x2 + b, "B"]]), q: "Une droite passe par " + M("A(" + x1 + " ; " + (a * x1 + b) + ")") + " et " + M("B(" + x2 + " ; " + (a * x2 + b) + ")") + ". Calcule sa pente.", spec: { kind: "value", value: a }, sol: M("\\frac{" + (a * x2 + b) + " - " + par(a * x1 + b) + "}{" + x2 + " - " + par(x1) + "} = " + a) };
    }
    const x = R.nz(-6, 6), y = a * x + b;
    return { q: "Soit " + M("f(x) = " + poly([a, b])) + ". Pour quelle valeur de " + M("x") + " a-t-on " + M("f(x) = " + y) + " ?", spec: { kind: "value", value: x }, sol: M(poly([a, b]) + " = " + y + " \\iff x = " + x) };
  },
};

// ---------- Secondaire II : 1re du Collège ----------
Object.assign(GEN, {
  eq3(d) {
    if (d === 1) {
      const k = R.int(1, 9);
      return { q: "Résous : " + M("x^3 - " + k * k + "x = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [0, k, -k] }, sol: M("x(x^2 - " + k * k + ") = x(x - " + k + ")(x + " + k + ") = 0") + " : " + M("S = \\{-" + k + " ; 0 ; " + k + "\\}") };
    }
    if (d === 2) {
      const b = R.nz(-9, 9);
      return { q: "Résous : " + M("x^3 " + (b < 0 ? "- " + -b : "+ " + b) + "x^2 = 0") + ".", spec: { kind: "set", values: [0, -b] }, sol: M("x^2(x " + (b < 0 ? "- " + -b : "+ " + b) + ") = 0") + " : " + M("S = \\{0 ; " + -b + "\\}") + " (0 est une solution double)." };
    }
    const a = R.nz(-5, 5), b = R.int(1, 6);
    if (a === b || a === -b) return GEN.eq3(3);
    return { q: "Résous : " + M("(x " + (a < 0 ? "+ " + -a : "- " + a) + ")(x^2 - " + b * b + ") = 0") + ".", spec: { kind: "set", values: [a, b, -b] }, sol: M("(x " + (a < 0 ? "+ " + -a : "- " + a) + ")(x - " + b + ")(x + " + b + ") = 0") + " : " + M("S = \\{" + [a, b, -b].sort((u, v) => u - v).join(" ; ") + "\\}") };
  },

  eq2disc(d) {
    if (d === 1) {
      const p = R.nz(-8, 8), q = R.nz(-8, 8), b = -(p + q), c = p * q;
      return { q: "Résous : " + M(poly([1, b, c]) + " = 0") + ".", spec: { kind: "set", values: [...new Set([p, q])] }, sol: M("\\Delta = " + par(b) + "^2 - 4 \\cdot " + par(c) + " = " + (b * b - 4 * c)) + " ; " + M("x = \\frac{" + -b + " \\pm " + Math.abs(p - q) + "}{2}") + " : " + (p === q ? "discriminant nul, une seule solution : " : "") + M("S = \\{" + [...new Set([p, q])].sort((u, v) => u - v).join(" ; ") + "\\}") };
    }
    if (d === 2) {
      if (R.rand() < 0.3) {
        const a = R.int(1, 3), b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / (4 * a)) + 1, 9);
        return { q: "Résous : " + M(poly([a, b, c]) + " = 0") + ". (S'il n'y a pas de solution, écris « aucune ».)", spec: { kind: "set", values: [] }, sol: M("\\Delta = " + (b * b - 4 * a * c) + " < 0") + " : aucune solution réelle, la parabole ne coupe pas l'axe des x." };
      }
      const a = R.int(2, 4), p = R.nz(-5, 5), q = R.int(1, 5);
      // a(x - p)(x - q/a) = a x² - (a p + q) x + p q
      const B = -(a * p + q), C = p * q;
      return { q: "Résous : " + M(poly([a, B, C]) + " = 0") + ".", spec: { kind: "set", values: [...new Set([p, q / a])] }, sol: M("\\Delta = " + (B * B - 4 * a * C)) + " ; " + M("x = \\frac{" + -B + " \\pm " + Math.round(Math.sqrt(B * B - 4 * a * C)) + "}{" + 2 * a + "}") + " : " + (p * a === q ? "discriminant nul, une seule solution : " + M("S = \\{" + p + "\\}") : M("S = \\{" + p + " ; " + frac(q, a) + "\\}")) };
    }
    let b, c, D;
    do { b = R.int(-6, 6); c = R.int(-6, 4); D = b * b - 4 * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
    return { q: "Résous : " + M(poly([1, b, c]) + " = 0") + " (valeurs exactes, par exemple " + M("(3 + \\sqrt{5})/2") + ").", spec: { kind: "set", values: [(-b + Math.sqrt(D)) / 2, (-b - Math.sqrt(D)) / 2] }, sol: M("\\Delta = " + D) + " ; " + M("x = \\frac{" + -b + " \\pm \\sqrt{" + D + "}}{2}") };
  },

  sys2(d) {
    const x = R.nz(-6, 8), y = R.nz(-6, 8);
    if (d === 1) return { q: "Résous le système " + M("\\begin{cases} x + y = " + (x + y) + " \\\\ x - y = " + (x - y) + " \\end{cases}") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "En additionnant : " + M("2x = " + 2 * x) + ", donc " + M("x = " + x) + " et " + M("y = " + y) + "." };
    if (d === 2) {
      let a, b, c, e; do { a = R.nz(-5, 5); b = R.nz(-5, 5); c = R.nz(-5, 5); e = R.nz(-5, 5); } while (a * e - b * c === 0);
      return { q: "Résous le système " + M("\\begin{cases} " + poly([a, 0]).replace("x", "x") + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "y = " + (a * x + b * y) + " \\\\ " + poly([c, 0]) + (e < 0 ? " - " + (e === -1 ? "" : -e) : " + " + (e === 1 ? "" : e)) + "y = " + (c * x + e * y) + " \\end{cases}") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "Par combinaison ou substitution : " + M("(x ; y) = (" + x + " ; " + y + ")") + "." };
    }
    const pa = R.int(12, 20), pe = R.int(5, 10), na = R.int(2, 6), ne = R.int(2, 6), nb = R.int(1, 5), nf = R.int(1, 5);
    if (na * nf === nb * ne) return GEN.sys2(3);
    return { q: M(na) + " billets adultes et " + M(ne) + " billets enfants coûtent " + M(na * pa + ne * pe) + " CHF ; " + M(nb) + " adultes et " + M(nf) + " enfants coûtent " + M(nb * pa + nf * pe) + " CHF. Prix d'un billet adulte et d'un billet enfant ? Réponds « adulte ; enfant ».", spec: { kind: "pair", values: [pa, pe] }, sol: M("\\begin{cases} " + na + "a + " + ne + "e = " + (na * pa + ne * pe) + " \\\\ " + nb + "a + " + nf + "e = " + (nb * pa + nf * pe) + " \\end{cases}") + " : " + M("a = " + pa) + " CHF, " + M("e = " + pe) + " CHF." };
  },

  fimg(d) {
    if (d === 1) {
      const b = R.nz(-5, 5), c = R.nz(-6, 6), x = R.nz(-4, 4);
      return { q: "Soit " + M("f(x) = " + poly([1, b, c])) + ". Calcule " + M("f(" + x + ")") + ".", spec: { kind: "value", value: x * x + b * x + c }, sol: M(par(x) + "^2 " + (b < 0 ? "- " + -b : "+ " + b) + " \\cdot " + par(x) + (c < 0 ? " - " + -c : " + " + c) + " = " + (x * x + b * x + c)) };
    }
    if (d === 2) {
      const k = R.int(-5, 5), r = R.int(1, 6);
      return { q: "Soit " + M("f(x) = \\sqrt{x " + (k < 0 ? "- " + -k : "+ " + k) + "}") + ". Calcule " + M("f(" + (r * r - k) + ")") + ".", spec: { kind: "value", value: r }, sol: M("\\sqrt{" + (r * r - k) + " " + (k < 0 ? "- " + -k : "+ " + k) + "} = \\sqrt{" + r * r + "} = " + r) };
    }
    const c = R.int(-6, 4), v = R.int(1, 7), y = v * v + c;
    return { q: "Soit " + M("f(x) = x^2 " + (c < 0 ? "- " + -c : c > 0 ? "+ " + c : "")) + ". Détermine les préimages de " + M(y) + ".", spec: { kind: "set", values: [v, -v] }, sol: M("x^2 = " + v * v) + " : " + M("x = " + v) + " ou " + M("x = -" + v) + "." };
  },

  f2(d) {
    if (d === 1) {
      const p = R.nz(-5, 5), q = R.nz(-5, 5);
      return { q: "Quels sont les zéros de " + M("f(x) = (x " + (p < 0 ? "+ " + -p : "- " + p) + ")(x " + (q < 0 ? "+ " + -q : "- " + q) + ")") + " ?", spec: { kind: "set", values: [...new Set([p, q])] }, sol: "Un produit est nul si un facteur est nul : " + M(p) + " et " + M(q) + "." };
    }
    if (d === 2) {
      const h = R.nz(-4, 4), k = R.int(-6, 6);
      const b = -2 * h, c = h * h + k;
      return { q: "Détermine le sommet de " + M("f(x) = " + poly([1, b, c])) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [h, k] }, sol: M("x_S = -\\frac{b}{2a} = " + h) + " ; " + M("f(" + h + ") = " + k) + " : " + M("S(" + h + " ; " + k + ")") };
    }
    const a = R.pick([-2, -1, 2, 3]), b = R.nz(-6, 6), c = R.int(-5, 5);
    const xs = -b / (2 * a), ys = a * xs * xs + b * xs + c;
    return { q: "Détermine le sommet de " + M("f(x) = " + poly([a, b, c])) + ". Réponds « x ; y » (fractions acceptées).", spec: { kind: "pair", values: [xs, ys] }, sol: M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + frac(-b, 2 * a)) + " ; " + M("y_S = f(x_S) = " + frac(Math.round(ys * 4 * a * a), 4 * a * a)) };
  },

  inter(d) {
    if (d === 1) {
      const p = R.int(-3, 0), q = R.int(1, 4);
      // x² = (p + q) x - p q
      return { fig: FIG.plot([{ f: (x) => x * x }, { f: (x) => (p + q) * x - p * q }], [], { xr: [Math.min(p, -1) - 2, Math.max(q, 1) + 2], yr: [-2, Math.max(p * p, q * q, 1) + 2], grid: false, ticks: false, minH: 170, maxH: 260, label: "parabole et droite" }), q: "Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = x^2") + " et " + M("g(x) = " + poly([p + q, -p * q])) + " se coupent-ils ?", spec: { kind: "set", values: [...new Set([p, q])] }, sol: M("x^2 = " + poly([p + q, -p * q]) + " \\iff " + poly([1, -(p + q), p * q]) + " = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + "." };
    }
    // f(x) = x² + B x + c et g(x) = m x + k, choisis pour que f(x) - g(x) = (x - p)(x - q)
    const p = R.nz(-4, 3), q = p + R.int(1, 5), m = R.nz(-3, 3), c = R.int(-5, 5);
    const B = m - (p + q), k = c - p * q;
    return { q: "Détermine les abscisses des points d'intersection de " + M("f(x) = " + poly([1, B, c])) + " et " + M("g(x) = " + poly([m, k])) + ".", spec: { kind: "set", values: [p, q] }, sol: M("f(x) = g(x) \\iff " + poly([1, -(p + q), p * q]) + " = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + "." };
  },

  angles(d) {
    const ins = R.int(15, 80);
    if (d === 1) return { fig: FIG.circleAngles("?", ins + "°"), q: "Dans un cercle de centre " + M("O") + ", l'angle inscrit " + M("\\widehat{ACB}") + " mesure " + M(ins + "°") + ". Que mesure l'angle au centre " + M("\\widehat{AOB}") + " (en degrés) ?", spec: { kind: "value", value: 2 * ins }, sol: "L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc : " + M(2 * ins + "°") + "." };
    if (d === 2) return { fig: FIG.circleAngles(2 * ins + "°", "?"), q: "L'angle au centre " + M("\\widehat{AOB}") + " mesure " + M(2 * ins + "°") + ". Que mesure l'angle inscrit " + M("\\widehat{ACB}") + " ?", spec: { kind: "value", value: ins }, sol: M(2 * ins + "° : 2 = " + ins + "°") };
    const a = R.int(20, 70);
    return { fig: GF.diam(2 * a, { lA: a + "°", lB: "?" }), q: M("[AB]") + " est un diamètre d'un cercle et " + M("C") + " un point du cercle. Si " + M("\\widehat{CAB} = " + a + "°") + ", que mesure " + M("\\widehat{CBA}") + " ?", spec: { kind: "value", value: 90 - a }, sol: "Un angle inscrit dans un demi-cercle est droit : " + M("\\widehat{ACB} = 90°") + ", donc " + M("180° - 90° - " + a + "° = " + (90 - a) + "°") + "." };
  },

  euclide(d) {
    const p = R.int(1, 9), q = R.int(1, 9), h2 = p * q;
    if (d === 1) {
      const pp = R.pick([1, 2, 3, 4]), qq = R.pick([4, 9, 16, 1]) * pp;
      return { fig: FIG.trigTriangle(["p = " + pp + " ; q = " + qq, "", "h = ?"], ""), q: "Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse en " + M("p = " + pp) + " et " + M("q = " + qq) + ". Calcule la hauteur " + M("h") + ".", spec: { kind: "value", value: Math.sqrt(pp * qq) }, sol: M("h^2 = p \\cdot q = " + pp * qq) + ", donc " + M("h = " + dec(Math.sqrt(pp * qq))) + "." };
    }
    if (d === 2) return { q: "Dans un triangle rectangle d'hypoténuse " + M("c = " + (p + q)) + ", la projection d'une cathète " + M("a") + " sur l'hypoténuse mesure " + M(p) + ". Calcule " + M("a") + " (valeur exacte ou au centième).", spec: { kind: "value", value: Math.sqrt(p * (p + q)), round: 0.01, exactOk: true }, sol: "Euclide : " + M("a^2 = " + p + " \\cdot " + (p + q) + " = " + p * (p + q)) + ", donc " + M("a = \\sqrt{" + p * (p + q) + "} \\approx " + dec(Math.sqrt(p * (p + q)).toFixed(2))) + "." };
    return { fig: GF.altitude(p, q, { lp: p + " cm", lq: "?", lh: "h = √" + h2 }), q: "Dans un triangle rectangle, la hauteur sur l'hypoténuse mesure " + M("h = \\sqrt{" + h2 + "}") + " et découpe l'hypoténuse en deux segments dont l'un mesure " + M(p) + ". Que mesure l'autre ?", spec: { kind: "value", value: q }, sol: M("h^2 = p \\cdot q") + " : " + M(h2 + " = " + p + " \\cdot q") + ", donc " + M("q = " + q) + "." };
  },

  trigo(d) {
    const a = R.int(20, 70), hyp = R.int(4, 15);
    if (d === 1) return { fig: FIG.trigTriangle(["", "?", hyp + " cm"], a + "°"), q: "Dans un triangle rectangle, l'hypoténuse mesure " + M(hyp) + " cm et un angle aigu " + M(a + "°") + ". Calcule le côté opposé à cet angle, au centième.", spec: { kind: "value", value: hyp * Math.sin((a * Math.PI) / 180), round: 0.01 }, sol: M("\\text{opposé} = " + hyp + " \\cdot \\sin " + a + "° \\approx " + dec((hyp * Math.sin((a * Math.PI) / 180)).toFixed(2))) + " cm.",
      traps: [TRAP(hyp * Math.cos((a * Math.PI) / 180), "Tu as utilisé le cosinus. Le côté opposé à l'angle va avec le sinus : " + M("\\sin = \\frac{\\text{opposé}}{\\text{hypoténuse}}") + "."), TRAP(hyp * Math.tan((a * Math.PI) / 180), "La tangente utilise les deux cathètes ; ici on connaît l'hypoténuse : c'est le sinus."), TRAP(hyp * Math.sin(a), "Ta calculatrice est en radians : passe-la en degrés (DEG).")],
      guide: [GS("On connaît l'hypoténuse et on cherche l'opposé : c'est le sinus. Calcule " + M("\\sin " + a + "°") + " (au millième).", Math.sin((a * Math.PI) / 180), M("\\sin " + a + "° \\approx " + dec(Math.sin((a * Math.PI) / 180).toFixed(3))) + " (calculatrice en degrés).", 0.001), GS("Opposé = hypoténuse " + M("\\cdot \\sin " + a + "°") + " : " + M(hyp + " \\cdot \\sin " + a + "°") + " = ? (au centième)", hyp * Math.sin((a * Math.PI) / 180), M(hyp + " \\cdot \\sin " + a + "° \\approx " + dec((hyp * Math.sin((a * Math.PI) / 180)).toFixed(2))) + " cm.", 0.01)] };
    if (d === 2) {
      const o = R.int(3, 12), ad = R.int(3, 12), ang = (Math.atan(o / ad) * 180) / Math.PI;
      return { fig: FIG.trigTriangle([ad + " cm", o + " cm", ""], "α ?"), q: "Les cathètes d'un triangle rectangle mesurent " + M(o) + " cm (opposée à " + M("\\alpha") + ") et " + M(ad) + " cm (adjacente). Calcule " + M("\\alpha") + " en degrés, au centième.", spec: { kind: "value", value: ang, round: 0.01 }, sol: M("\\tan \\alpha = \\frac{" + o + "}{" + ad + "}") + ", " + M("\\alpha \\approx " + dec(ang.toFixed(2)) + "°") };
    }
    const dist = R.int(10, 60);
    return { fig: FIG.trigTriangle([dist + " m", "?", ""], a + "°"), q: "À " + M(dist) + " m du pied d'un immeuble, on voit son sommet sous un angle de " + M(a + "°") + ". Quelle est sa hauteur, au centième ?", spec: { kind: "value", value: dist * Math.tan((a * Math.PI) / 180), round: 0.01 }, sol: M("h = " + dist + " \\cdot \\tan " + a + "° \\approx " + dec((dist * Math.tan((a * Math.PI) / 180)).toFixed(2))) + " m." };
  },
});

// ---------- Secondaire II : 2e du Collège et MP2 ----------
const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180;
Object.assign(GEN, {
  cart(d) {
    const xa = R.int(-5, 3), ya = R.int(-4, 4);
    if (d === 1) {
      const tr = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), sx = R.sign(), sy = R.sign();
      const xb = xa + sx * tr[0], yb = ya + sy * tr[1];
      return { fig: FIG.lineGraph(null, 0, [[xa, ya, "A"], [xb, yb, "B"]], { poly: true, label: "segment AB" }), guide: [GS("Écart horizontal " + M("x_B - x_A") + " ?", xb - xa, M(xb + " - " + par(xa) + " = " + (xb - xa)) + "."), GS("Écart vertical " + M("y_B - y_A") + " ?", yb - ya, M(yb + " - " + par(ya) + " = " + (yb - ya)) + "."), GS("Pythagore : " + M(par(xb - xa) + "^2 + " + par(yb - ya) + "^2") + " = ?", tr[2] ** 2, M(tr[0] ** 2 + " + " + tr[1] ** 2 + " = " + tr[2] ** 2) + "."), GS("Distance = la racine ?", tr[2], M("\\sqrt{" + tr[2] ** 2 + "} = " + tr[2]) + ".")], q: "Calcule la distance entre " + M("A(" + xa + " ; " + ya + ")") + " et " + M("B(" + xb + " ; " + yb + ")") + ".", spec: { kind: "value", value: tr[2] }, traps: [TRAP(tr[0] + tr[1], "La distance n'est pas la somme des écarts : on utilise Pythagore, " + M("\\sqrt{(\\Delta x)^2 + (\\Delta y)^2}") + "."), TRAP(tr[2] ** 2, "C'est le carré de la distance : prends la racine.")], sol: M("\\sqrt{" + par(xb - xa) + "^2 + " + par(yb - ya) + "^2} = \\sqrt{" + tr[2] ** 2 + "} = " + tr[2]) };
    }
    if (d === 2) {
      const xb = xa + 2 * R.nz(-3, 3), yb = ya + 2 * R.nz(-3, 3);
      return { guide: [GS("Abscisse du milieu : moyenne " + M("\\frac{" + xa + " + " + par(xb) + "}{2}") + " = ?", (xa + xb) / 2, M((xa + xb) / 2) + "."), GS("Ordonnée : " + M("\\frac{" + ya + " + " + par(yb) + "}{2}") + " = ?", (ya + yb) / 2, M((ya + yb) / 2) + "."), { ask: "Milieu ? Réponds « x ; y ».", spec: { kind: "pair", values: [(xa + xb) / 2, (ya + yb) / 2] }, sol: M("(" + (xa + xb) / 2 + " ; " + (ya + yb) / 2 + ")") + "." }], q: "Donne les coordonnées du milieu de " + M("[AB]") + " avec " + M("A(" + xa + " ; " + ya + ")") + " et " + M("B(" + xb + " ; " + yb + ")") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [(xa + xb) / 2, (ya + yb) / 2] }, sol: M("M\\left(\\frac{" + xa + " + " + par(xb) + "}{2} ; \\frac{" + ya + " + " + par(yb) + "}{2}\\right) = (" + (xa + xb) / 2 + " ; " + (ya + yb) / 2 + ")") };
    }
    const m = R.nz(-3, 3), hh = R.nz(-5, 5), x1 = R.int(-3, 0), x2 = x1 + R.int(1, 3);
    return { fig: FIG.lineGraph(m, hh, [[x1, m * x1 + hh, "A"], [x2, m * x2 + hh, "B"]]), guide: [GS("Pente : " + M("\\frac{" + (m * x2 + hh) + " - " + par(m * x1 + hh) + "}{" + x2 + " - " + par(x1) + "}") + " = ?", m, M(m) + "."), GS("Ordonnée à l'origine : y = " + m + "x + h passe par A ; " + M("h = " + (m * x1 + hh) + " - " + par(m) + " \\cdot " + par(x1)) + " = ?", hh, M(hh) + "."), { ask: "Équation de la droite (« y = … ») ?", spec: { kind: "expr", expr: m + "x+(" + hh + ")" }, sol: M("y = " + poly([m, hh])) + "." }], q: "Donne l'équation de la droite passant par " + M("A(" + x1 + " ; " + (m * x1 + hh) + ")") + " et " + M("B(" + x2 + " ; " + (m * x2 + hh) + ")") + " (par exemple « y = 2x + 1 »).", spec: { kind: "expr", expr: m + "x+(" + hh + ")" }, sol: "Pente " + M("\\frac{" + (m * x2 + hh) + " - " + par(m * x1 + hh) + "}{" + x2 + " - " + par(x1) + "} = " + m) + ", puis " + M("y = " + poly([m, hh])) + "." };
  },

  recip(d) {
    const a = R.nz(-4, 5), b = R.nz(-6, 6);
    if (d === 1) {
      const x = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), y = a * x + b; /* 25.11 (robot) : réponse jamais ±1 */
      return { guide: [GS("On cherche x tel que " + M(poly([a, b]) + " = " + y) + ". D'abord " + M(y + " - " + par(b)) + " = ?", y - b, M(y - b) + "."), GS("Puis divise par " + a + " : x = ?", x, M("x = " + x) + ".")], q: "Soit " + M("f(x) = " + poly([a, b])) + ". Calcule " + M("f^{-1}(" + y + ")") + ".", spec: { kind: "value", value: x }, traps: [TRAP(a * y + b, "Tu as calculé " + M("f(" + y + ")") + ". " + M("f^{-1}(" + y + ")") + " est le nombre dont l'image est " + M(y) + "."), ...((y + b) / a !== a * y + b ? [TRAP((y + b) / a, "Attention au signe : pour isoler x, on " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + (a !== 1 ? ", puis on divise par " + M(a) : "") + ".")] : [])] /* 14.12 (pièges en double) : pour a = 1, f(y) et l erreur de signe donnent la même valeur ; on garde « Tu as calculé f(y) » */, sol: "On cherche " + M("x") + " tel que " + M(poly([a, b]) + " = " + y) + " : " + M("x = " + x) + "." };
    }
    if (d === 2) {
      const c = R.nz(-3, 3), x = R.nz(-3, 3);
      return { guide: [GS("D'abord " + M("g(" + x + ")") + " = ?", x * x + c, M(x * x + c) + "."), GS("Puis " + M("f(" + (x * x + c) + ")") + " = ?", a * (x * x + c) + b, M(a * (x * x + c) + b) + ".")], q: "Soit " + M("f(x) = " + poly([a, b])) + " et " + M("g(x) = x^2 " + (c < 0 ? "- " + -c : "+ " + c)) + ". Calcule " + M("(f \\circ g)(" + x + ")") + ".", spec: { kind: "value", value: a * (x * x + c) + b }, traps: [TRAP((a * x + b) ** 2 + c, "Ça, c'est " + M("(g \\circ f)(" + x + ")") + ". Pour " + M("f \\circ g") + ", on applique d'abord " + M("g") + ", puis " + M("f") + ".")], sol: M("g(" + x + ") = " + (x * x + c)) + ", puis " + M("f(" + (x * x + c) + ") = " + (a * (x * x + c) + b)) + "." };
    }
    return { guide: [GS("On pose " + M("y = " + poly([a, b])) + " et on isole x : " + M("x = \\frac{y - (" + b + ")}{?}") + " : dénominateur ?", a, M(a) + "."), { ask: "Expression de " + M("f^{-1}(x)") + " ?", spec: { kind: "expr", expr: "(x-(" + b + "))/(" + a + ")" }, sol: M("f^{-1}(x) = \\frac{x " + (b < 0 ? "+ " + -b : "- " + b) + "}{" + a + "}") + "." }], q: "Soit " + M("f(x) = " + poly([a, b])) + ". Donne l'expression de " + M("f^{-1}(x)") + ".", spec: { kind: "expr", expr: "(x-(" + b + "))/(" + a + ")" }, sol: M("y = " + poly([a, b]) + " \\iff x = \\frac{y " + (b < 0 ? "+ " + -b : "- " + b) + "}{" + a + "}") + ", donc " + M("f^{-1}(x) = \\frac{x " + (b < 0 ? "+ " + -b : "- " + b) + "}{" + a + "}") + "." };
  },

  sinlaw(d) {
    if (d === 1) {
      const a = R.int(5, 15), al = R.int(30, 70), be = R.int(30, 70);
      const b = (a * Math.sin(rad(be))) / Math.sin(rad(al));
      return { fig: FIG.anyTriangle(["a = " + a, "b = ?", "", "α = " + al + "°, β = " + be + "°", "A"]), q: "Dans le triangle " + M("ABC") + ", " + M("a = " + a) + " (côté opposé à " + M("\\alpha") + "), " + M("\\alpha = " + al + "°") + " et " + M("\\beta = " + be + "°") + ". Calcule " + M("b") + " (côté opposé à " + M("\\beta") + ") au centième.", spec: { kind: "value", value: b, round: 0.01 }, sol: "Théorème du sinus : " + M("b = \\frac{" + a + " \\sin " + be + "°}{\\sin " + al + "°} \\approx " + dec(b.toFixed(2))) };
    }
    const a = R.int(4, 12), b = R.int(4, 12), g = R.int(35, 120);
    const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad(g)));
    if (d === 2) return { fig: FIG.anyTriangle(["a = " + a, "b = " + b, "c = ?", "γ = " + g + "°", "C"]), q: "Dans le triangle " + M("ABC") + ", " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("\\gamma = " + g + "°") + ". Calcule " + M("c") + " au centième.", spec: { kind: "value", value: c, round: 0.01 }, sol: "Théorème du cosinus : " + M("c^2 = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cos " + g + "°") + ", " + M("c \\approx " + dec(c.toFixed(2))) };
    const A = R.int(4, 9), B = R.int(4, 9), C = R.int(Math.abs(A - B) + 1, A + B - 1);
    const gam = deg(Math.acos((A * A + B * B - C * C) / (2 * A * B)));
    return { fig: FIG.anyTriangle(["a = " + A, "b = " + B, "c = " + C, "γ = ?", "C"]), q: "Un triangle a pour côtés " + M("a = " + A) + ", " + M("b = " + B) + " et " + M("c = " + C) + ". Calcule l'angle " + M("\\gamma") + " (opposé à " + M("c") + ") en degrés, au centième.", spec: { kind: "value", value: gam, round: 0.01 }, sol: M("\\cos\\gamma = \\frac{" + A * A + " + " + B * B + " - " + C * C + "}{2 \\cdot " + A + " \\cdot " + B + "}") + ", " + M("\\gamma \\approx " + dec(gam.toFixed(2)) + "°") };
  },

  expo(d) {
    if (d === 1) {
      // Solutions variées (commentaire testeur du 15.11 : « x tombe toujours entier ») : entière, demi-entière, négative, fractionnaire.
      const b = R.pick([2, 3, 5]), n = R.int(2, b === 2 ? 6 : 3), f = R.int(0, 3);
      if (f === 1) return { guide: [GS(M("\\sqrt{" + b + "}") + " = " + M(b + "^{?}") + " : exposant ?", 0.5, M(b + "^{1/2}") + "."), GS(M(b ** (n - 1)) + " = " + M(b + "^{?}") + " : exposant ?", n - 1, M(b + "^{" + (n - 1) + "}") + "."), GS("Donc x = somme des exposants ?", n - 0.5, M("x = " + frac(2 * n - 1, 2)) + ".")], q: "Résous : " + M(b + "^x = " + (n > 1 ? b ** (n - 1) : "") + "\\sqrt{" + b + "}") + ".", spec: { kind: "value", value: n - 0.5 }, traps: [TRAP(n - 1, "N'oublie pas la racine : " + M("\\sqrt{" + b + "} = " + b + "^{1/2}") + " ajoute " + M("\\frac{1}{2}") + " à l'exposant.")], sol: M("\\sqrt{" + b + "} = " + b + "^{1/2}") + ", donc " + M(b + "^x = " + b + "^{" + (n - 1) + " + 1/2}") + " et " + M("x = " + frac(2 * n - 1, 2)) + "." };
      if (f === 2) return { guide: [GS("Le dénominateur " + M(b ** (n - 1) + "\\sqrt{" + b + "}") + " = " + M(b + "^{?}") + " : exposant ?", n - 0.5, M(b + "^{" + frac(2 * n - 1, 2) + "}") + "."), GS("Un inverse change le signe de l'exposant : x = ?", -(n - 0.5), M("x = " + frac(-(2 * n - 1), 2)) + ".")], q: "Résous : " + M(b + "^x = \\frac{1}{" + b ** (n - 1) + "\\sqrt{" + b + "}}") + ".", spec: { kind: "value", value: -(n - 0.5) }, traps: [TRAP(n - 0.5, "Le nombre est une fraction " + M("\\frac{1}{\\ldots}") + " : l'exposant est négatif."), TRAP(-(n - 1), "N'oublie pas la racine : " + M("\\sqrt{" + b + "} = " + b + "^{1/2}") + ".")], sol: M("\\frac{1}{" + b ** (n - 1) + "\\sqrt{" + b + "}} = " + b + "^{-(" + (n - 1) + " + 1/2)}") + ", donc " + M("x = " + frac(-(2 * n - 1), 2)) + "." };
      if (f === 3) { const k = 2 * R.int(1, 3) + 1; return { guide: [GS(M(b ** k) + " = " + M(b + "^{?}") + " : exposant ?", k, M(b + "^{" + k + "}") + "."), GS("2x = " + k + " : x = ?", k / 2, M("x = " + frac(k, 2)) + ".")], q: "Résous : " + M(b + "^{2x} = " + b ** k) + ".", spec: { kind: "value", value: k / 2 }, traps: [TRAP(k, "C'est la valeur de " + M("2x") + ". Il reste à diviser par 2."), TRAP(2 * k, "De " + M("2x = " + k) + ", on tire x en divisant par 2, pas en multipliant.")], sol: M(b + "^{2x} = " + b + "^{" + k + "}") + ", donc " + M("2x = " + k) + " et " + M("x = " + frac(k, 2)) + "." }; }
      return { guide: [GS(M(b ** n) + " = " + M(b + "^{?}") + " : exposant ?", n, M(b + "^{" + n + "}") + "."), GS("Même base : x = ?", n, M("x = " + n) + ".")], q: "Résous : " + M(b + "^x = " + b ** n) + ".", spec: { kind: "value", value: n }, traps: [TRAP(b ** n / b, "On cherche l'exposant : combien de fois faut-il multiplier " + M(b) + " par lui-même pour obtenir " + M(b ** n) + " ?")], sol: M(b ** n + " = " + b + "^" + n) + ", donc " + M("x = " + n) + "." };
    }
    if (d === 2) {
      const b = R.pick([2, 3]), k = R.nz(-3, 3); let n; do n = R.int(2, b === 2 ? 6 : 5); while (Math.abs(n - k) <= 1); // 24.11 : x = n − k jamais 0 ni ±1 (robot) ; boucle toujours finie (n jusqu'à 5 pour la base 3)
      return { guide: [GS(M(b ** n) + " = " + M(b + "^{?}") + " : exposant ?", n, M(b + "^{" + n + "}") + "."), GS("Donc " + M("x " + (k < 0 ? "- " + -k : "+ " + k) + " = " + n) + " : x = ?", n - k, M("x = " + (n - k)) + ".")], q: "Résous : " + M(b + "^{x " + (k < 0 ? "- " + -k : "+ " + k) + "} = " + b ** n) + ".", spec: { kind: "value", value: n - k }, traps: [TRAP(n + k, "Attention au signe en isolant x : on " + (k < 0 ? "ajoute " + -k : "soustrait " + k) + " des deux côtés."), TRAP(n, "C'est la valeur de l'exposant entier. Il reste à isoler x.")], sol: M("x " + (k < 0 ? "- " + -k : "+ " + k) + " = " + n) + ", donc " + M("x = " + (n - k)) + "." };
    }
    const C = 1000 * R.int(1, 9), t = R.pick([1, 1.5, 2, 2.5, 3]), n = R.int(3, 12);
    const v = C * Math.pow(1 + t / 100, n);
    return { guide: [GS("Coefficient multiplicateur par an " + M("1 + " + dec(t) + "\\,\\%") + " = ?", 1 + t / 100, M(dec(1 + t / 100)) + "."), GS("Après " + n + " ans : " + M(C + " \\cdot " + dec(1 + t / 100) + "^{" + n + "}") + " (au centime) ?", v, M(dec(v.toFixed(2))) + " CHF.", 0.01)], q: "Un capital de " + M(C) + " CHF est placé à " + M(dec(t) + "\\,\\%") + " d'intérêt composé par an. Que vaut-il après " + M(n) + " ans (au centime) ?", spec: { kind: "value", value: v, round: 0.01 }, traps: [TRAP(C * (1 + (t * n) / 100), "Ça, ce sont des intérêts simples. Avec des intérêts composés, on multiplie " + n + " fois par " + M(dec(1 + t / 100)) + "."), TRAP(v - C, "C'est l'intérêt gagné. On demande la valeur du capital.")], sol: M(C + " \\cdot " + dec(1 + t / 100) + "^{" + n + "} \\approx " + dec(v.toFixed(2))) + " CHF." };
  },

  log(d) {
    if (d === 1) {
      const b = R.pick([2, 3, 10]); let n; do n = R.int(-2, b === 2 ? 6 : 4); while (n === 0 || n === 1); /* 25.11 : log_b 1 et log_b b triviaux (robot) */
      const x = Math.pow(b, n), xs = n >= 0 ? String(x) : "\\frac{1}{" + b ** -n + "}";
      return { guide: [GS(M(b + "^{?} = " + xs) + " : exposant ?", n, M(b + "^{" + n + "} = " + xs) + "."), GS("Donc le logarithme vaut ?", n, M(n) + ".")], q: "Calcule " + M("\\log_{" + b + "} " + xs) + ".", spec: { kind: "value", value: n }, traps: n < 0 ? [TRAP(-n, "Attention au signe : le nombre est plus petit que 1, son logarithme est négatif.")] : [TRAP(x / b, "Le logarithme est un exposant : " + M(b + "^{?} = " + xs) + ".")], sol: M(b + "^{" + n + "} = " + xs) + ", donc " + M("\\log_{" + b + "} " + xs + " = " + n) + "." };
    }
    if (d === 2) {
      const b = R.pick([2, 3, 5]), c = R.pick([7, 10, 15, 20, 50].filter((v) => v !== b));
      return { guide: [GS("On prend ln des deux côtés : " + M("x \\cdot \\ln " + b + " = \\ln " + c) + ". " + M("\\ln " + c) + " ≈ ? (au centième)", Math.log(c), M(dec(Math.log(c).toFixed(2))) + ".", 0.01), GS(M("\\ln " + b) + " ≈ ?", Math.log(b), M(dec(Math.log(b).toFixed(2))) + ".", 0.01), GS("x = quotient (au centième) ?", Math.log(c) / Math.log(b), M(dec((Math.log(c) / Math.log(b)).toFixed(2))) + ".", 0.01)], q: "Résous " + M(b + "^x = " + c) + " (valeur exacte avec ln, ou au centième).", spec: { kind: "value", value: Math.log(c) / Math.log(b), round: 0.01, exactOk: true }, traps: [TRAP(c / b, "On ne divise pas " + M(c) + " par " + M(b) + " : on prend le logarithme des deux membres, " + M("x = \\frac{\\ln " + c + "}{\\ln " + b + "}") + "."), TRAP(Math.log(b) / Math.log(c), "Tu as inversé le quotient : " + M("x = \\frac{\\ln " + c + "}{\\ln " + b + "}") + ".")], sol: M("x = \\frac{\\ln " + c + "}{\\ln " + b + "} \\approx " + dec((Math.log(c) / Math.log(b)).toFixed(2))) };
    }
    const a = R.pick([2, 4, 5, 20, 25]), b2 = 100 / a * R.pick([1, 10]);
    return { guide: [GS("Somme de log = log du produit : " + M(a + " \\cdot " + b2) + " = ?", a * b2, M(a * b2) + "."), GS(M("\\log " + a * b2) + " = ? (puissance de 10)", Math.log10(a * b2), M(Math.round(Math.log10(a * b2))) + ".")], q: "Calcule sans calculatrice : " + M("\\log " + a + " + \\log " + b2) + ".", spec: { kind: "value", value: Math.log10(a * b2) }, traps: [TRAP(a * b2, "C'est le produit " + M(a + " \\cdot " + b2) + ". Il reste à prendre son logarithme."), TRAP(Math.log10(a + b2), "Attention : " + M("\\log a + \\log b = \\log(a \\cdot b)") + ", pas " + M("\\log(a + b)") + ".")], sol: M("\\log(" + a + " \\cdot " + b2 + ") = \\log " + a * b2 + " = " + Math.round(Math.log10(a * b2))) + "." };
  },

  absval(d) {
    const a = R.nz(-6, 6), b = R.int(1, 8);
    if (d === 1) return { q: "Résous : " + M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| = " + b) + ".", spec: { kind: "set", values: [a - b, a + b] }, sol: M("x " + (a < 0 ? "+ " + -a : "- " + a) + " = " + b) + " ou " + M("= -" + b) + " : " + M("x = " + (a + b)) + " ou " + M("x = " + (a - b)) + "." };
    if (d === 2) {
      const k = R.pick([2, 3]), c = R.nz(-6, 6);
      return { q: "Résous : " + M("|" + k + "x " + (c < 0 ? "- " + -c : "+ " + c) + "| = " + b) + ".", spec: { kind: "set", values: [(b - c) / k, (-b - c) / k] }, sol: M(k + "x " + (c < 0 ? "- " + -c : "+ " + c) + " = \\pm " + b) + " : " + M("x = " + frac(b - c, k)) + " ou " + M("x = " + frac(-b - c, k)) + "." };
    }
    // Niveau 3 varié (audit 13.11) : isoler la valeur absolue (2 solutions), égalité de deux valeurs absolues, ou impossible.
    const absT = (r) => "|x" + (r < 0 ? " + " + -r : " - " + r) + "|", kind3 = R.pick(["iso", "iso", "deux", "imp"]);
    if (kind3 === "iso") { const c = b + R.int(1, 6), k = R.pick([1, 2, 3]), r = c - b; if ((r % k) !== 0 && k > 1) return GEN.absval(3);
      return { q: "Résous : " + M((k === 1 ? "" : k) + absT(a) + " + " + b + " = " + (k === 1 ? c : k * 0 + c)) + ".", spec: { kind: "set", values: [a - r / k, a + r / k] }, sol: "On isole la valeur absolue : " + M((k === 1 ? "" : k) + absT(a) + " = " + r) + (k === 1 ? "" : ", " + M(absT(a) + " = " + r / k)) + ", donc " + M("x = " + (a + r / k)) + " ou " + M("x = " + (a - r / k)) + "." }; }
    if (kind3 === "deux") { let e; do e = R.nz(-6, 6); while (e === a || (a + e) % 2 !== 0);
      return { q: "Résous : " + M(absT(a) + " = " + absT(e)) + ".", spec: { kind: "set", values: [(a + e) / 2] }, sol: "Les distances de " + M("x") + " à " + M(a) + " et à " + M(e) + " sont égales : " + M("x") + " est le milieu, " + M("x = \\frac{" + a + " + " + par(e) + "}{2} = " + (a + e) / 2) + ". (Ou : " + M(xm(a) + " = -(" + xm(e) + ")") + ".)" }; }
    return { q: "Résous : " + M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| + " + b + " = " + (b > 1 ? R.int(0, b - 1) : 0)) + ". (S'il n'y a pas de solution, écris « aucune ».)", spec: { kind: "set", values: [] }, sol: "Une valeur absolue est positive ou nulle : " + M("|\\ldots| = " + "\\text{un nombre négatif}") + " est impossible. Aucune solution." };
  },

  ineq(d) {
    const x0 = R.nz(-6, 6);
    if (d === 1) {
      const a = R.int(2, 6), b = R.nz(-9, 9), op = R.pick([">", "<", ">=", "<="]);
      const tx = { ">": ">", "<": "<", ">=": "\\ge", "<=": "\\le" }[op];
      return { q: "Résous : " + M(poly([a, b]) + " " + tx + " " + (a * x0 + b)) + ". Réponds par exemple « x > 4 » ou « x <= -3 ».", spec: { kind: "ineq", op, value: x0 }, sol: M(a + "x " + tx + " " + a * x0 + " \\iff x " + tx + " " + x0) };
    }
    const a = -R.int(2, 6), b = R.nz(-9, 9), op = R.pick([">", "<", ">=", "<="]);
    const flip = { ">": "<", "<": ">", ">=": "<=", "<=": ">=" }[op];
    const tx = { ">": ">", "<": "<", ">=": "\\ge", "<=": "\\le" };
    return { q: "Résous : " + M(poly([a, b]) + " " + tx[op] + " " + (a * x0 + b)) + ". Réponds par exemple « x > 4 » ou « x <= -3 ».", spec: { kind: "ineq", op: flip, value: x0 }, sol: M(a + "x " + tx[op] + " " + a * x0) + " ; on divise par " + M(a) + " (négatif) et on retourne le signe : " + M("x " + tx[flip] + " " + x0) + "." };
  },

  trigcercle(d) {
    if (d === 1) {
      const dg = R.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300, 360]);
      const g = gcd(dg, 180);
      return { q: "Convertis " + M(dg + "°") + " en radians (par exemple « π/4 »).", spec: { kind: "value", value: rad(dg) }, sol: M(dg + "° = " + dg + " \\cdot \\frac{\\pi}{180} = " + (dg / g === 1 ? "" : dg / g) + "\\pi" + (180 / g === 1 ? "" : "/" + 180 / g)) };
    }
    const angles = [[30, "1/2", "√3/2"], [45, "√2/2", "√2/2"], [60, "√3/2", "1/2"], [120, "√3/2", "-1/2"], [135, "√2/2", "-√2/2"], [150, "1/2", "-√3/2"], [210, "-1/2", "-√3/2"], [225, "-√2/2", "-√2/2"], [240, "-√3/2", "-1/2"], [300, "-√3/2", "1/2"], [315, "-√2/2", "√2/2"], [330, "-1/2", "√3/2"]];
    const [dg, sn, cs] = R.pick(angles);
    if (d === 2) {
      const f = R.pick(["sin", "cos"]);
      return { fig: FIG.unitCircle(dg), q: "Donne la valeur exacte de " + M("\\" + f + " " + dg + "°") + " (par exemple « √3/2 »).", spec: { kind: "value", value: f === "sin" ? Math.sin(rad(dg)) : Math.cos(rad(dg)) }, sol: M("\\" + f + " " + dg + "° = " + (f === "sin" ? sn : cs).replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " (lis l'" + (f === "sin" ? "ordonnée" : "abscisse") + " du point)." };
    }
    // Niveau 3 : hors du premier quadrant (audit 13.11).
    const [dg3, sn3, cs3] = R.pick(angles.filter((x) => x[0] > 90));
    if (R.rand() < 0.4) { const tn = Math.tan(rad(dg3)); return { q: "Donne la valeur exacte de " + M("\\tan " + dg3 + "°") + ".", spec: { kind: "value", value: tn }, sol: M("\\tan " + dg3 + "° = \\frac{\\sin " + dg3 + "°}{\\cos " + dg3 + "°}") + " = " + "(" + sn3 + ") / (" + cs3 + ") = " + M(Math.abs(Math.abs(tn) - 1) < 1e-9 ? String(Math.round(tn)) : (tn < 0 ? "-" : "") + (Math.abs(tn) > 1 ? "\\sqrt{3}" : "\\frac{\\sqrt{3}}{3}")) + "." }; }
    return { fig: FIG.unitCircle(dg3, "?"), q: "Donne les coordonnées exactes du point du cercle trigonométrique associé à " + M(dg3 + "°") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [Math.cos(rad(dg3)), Math.sin(rad(dg3))] }, sol: M("(\\cos " + dg3 + "° ; \\sin " + dg3 + "°)") + " = (" + cs3 + " ; " + sn3 + ")" };
    return { fig: FIG.unitCircle(dg, "?"), q: "Donne les coordonnées exactes du point du cercle trigonométrique associé à " + M(dg + "°") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [Math.cos(rad(dg)), Math.sin(rad(dg))] }, sol: M("(\\cos " + dg + "° ; \\sin " + dg + "°)") + " = (" + cs + " ; " + sn + ")" };
  },

  trigeq(d) {
    if (d === 1) {
      const [v, a] = R.pick([["1/2", 30], ["√2/2", 45], ["√3/2", 60], ["-1/2", 210], ["-√2/2", 225], ["-√3/2", 240]]);
      const sols = a < 180 ? [a, 180 - a] : [a, 540 - a];
      return { fig: FIG.unitLine("y", (a < 180 ? 1 : -1) * Math.abs(Math.sin(rad(a))), "y = " + v), q: "Résous " + M("\\sin x = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + " (en degrés, sépare par « ; »).", spec: { kind: "set", values: sols }, sol: M("x = " + sols[0] + "°") + " ou " + M("x = " + sols[1] + "°") + " (symétrie par rapport à l'axe vertical)." };
    }
    if (d === 2) {
      const [v, a] = R.pick([["1/2", 60], ["√2/2", 45], ["√3/2", 30], ["-1/2", 120], ["-√2/2", 135], ["-√3/2", 150]]);
      return { fig: FIG.unitLine("x", Math.cos(rad(a)), "x = " + v), q: "Résous " + M("\\cos x = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + " (en degrés).", spec: { kind: "set", values: [a, 360 - a] }, sol: M("x = " + a + "°") + " ou " + M("x = " + (360 - a) + "°") + " (symétrie par rapport à l'axe horizontal)." };
    }
    const [v, a] = R.pick([["1", 45], ["√3", 60], ["√3/3", 30], ["-1", 135], ["-√3", 120]]);
    return { fig: FIG.unitLine("x", 1, "tan"), q: "Résous " + M("\\tan x = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + ".", spec: { kind: "set", values: [a, a + 180] }, sol: M("x = " + a + "°") + " ou " + M("x = " + (a + 180) + "°") + " (la tangente a une période de 180°)." };
  },

  stats(d) {
    const n = d === 2 ? 2 * R.int(3, 4) : R.int(5, 7);
    const xs = Array.from({ length: n }, () => R.int(2, 20));
    const sum = xs.reduce((a, b) => a + b, 0), mean = sum / n;
    if (d === 1) return { q: "Calcule la moyenne de la série : " + M(xs.join(" ; ")) + (Number.isInteger(mean * 100) ? "." : " (arrondie au centième)."), spec: Number.isInteger(mean * 100) ? { kind: "value", value: mean } : { kind: "value", value: mean, round: 0.01 }, sol: M("\\frac{" + sum + "}{" + n + "} = " + frac(sum, n)) + (Number.isInteger(mean) ? "" : " " + M("\\approx " + dec(mean.toFixed(2)))) };
    if (d === 2) {
      const so = [...xs].sort((a, b) => a - b), med = (so[n / 2 - 1] + so[n / 2]) / 2;
      return { q: "Donne la médiane de la série : " + M(xs.join(" ; ")) + ".", spec: { kind: "value", value: med }, sol: "Série triée : " + M(so.join(" ; ")) + " ; médiane " + M("\\frac{" + so[n / 2 - 1] + " + " + so[n / 2] + "}{2} = " + dec(med)) };
    }
    const sd = Math.sqrt(xs.reduce((a, x) => a + (x - mean) ** 2, 0) / n);
    return { q: "Calcule l'écart-type " + M("\\sigma") + " de la série " + M(xs.join(" ; ")) + ", au centième.", spec: { kind: "value", value: sd, round: 0.01 }, sol: "Moyenne " + M(dec(mean.toFixed(2))) + " ; " + M("\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{" + n + "}} \\approx " + dec(sd.toFixed(2))) };
  },
});

// ---------- Niveau 4 : problèmes en plusieurs parties (modélisation, plusieurs étapes) ----------
// Chaque problème : { q, fig, parts: [{ label, spec }], hints: [outil, calcul], sol }.
const r2 = (v) => Math.round(v * 100) / 100;
const PROB = {
  f2() {
    const p = R.pick([2, 3]), q = R.pick([0.4, 0.6, 0.8, 1]), c = 5 * p * q, b = 5 * (p - q);
    const tm = (p - q) / 2, hm = -5 * (tm - p) * (tm + q);
    return { fig: FIG.parabola((t) => (-5 * (t - p) * (t + q)) / 3, [], null, false), q: "Une plongeuse saute d'un plongeoir. Sa hauteur au-dessus de l'eau (en m) après " + M("t") + " secondes est " + M("h(t) = -5t^2 + " + dec(b) + "t + " + dec(c)) + ".",
      parts: [{ label: "a) Hauteur du plongeoir (m)", spec: { kind: "value", value: c } }, { label: "b) Instant où elle entre dans l'eau (s)", spec: { kind: "value", value: p } }, { label: "c) Hauteur maximale atteinte (m)", spec: { kind: "value", value: hm, round: 0.01, exactOk: true } }],
      hints: ["Associe chaque question à un outil : départ → t = 0 ; entrée dans l'eau → h(t) = 0 ; hauteur max → sommet.", "a) h(0). b) Résous −5t² + " + dec(b) + "t + " + dec(c) + " = 0 et garde la solution positive. c) t = −b / 2a, puis h(t)."],
      sol: "a) " + M("h(0) = " + dec(c)) + " m. b) " + M("h(t) = -5(t - " + p + ")(t + " + dec(q) + ") = 0") + " : " + M("t = " + p) + " s. c) " + M("t = " + dec(tm)) + " s, " + M("h = " + dec(r2(hm))) + " m." };
  },
  factor() {
    const L = 20 * R.int(2, 6), k = R.int(5, L / 4 - 1);
    // Mur en trait épais et coloré, clôture en pointillé (commentaire testeur du 15.11 : « représenter clairement le mur »).
    const enclos = '<svg class="fig" viewBox="0 0 300 150" role="img" aria-label="enclos le long d\'un mur"><line x1="30" y1="28" x2="270" y2="28" class="f-accent" stroke-width="8" stroke-linecap="round"/><text x="150" y="18" class="f-txt" text-anchor="middle" font-size="13" font-weight="700">mur (pas de clôture)</text>'
      + '<polyline points="60,28 60,118 240,118 240,28" fill="none" class="f-line" stroke-width="2.5" stroke-dasharray="7 5"/><text x="150" y="138" class="f-txt" text-anchor="middle" font-size="13">clôture : ' + L + ' − 2x</text><text x="52" y="78" class="f-txt" text-anchor="end" font-size="13">x</text><text x="248" y="78" class="f-txt" font-size="13">x</text></svg>';
    return { fig: enclos, q: "Avec " + M(L) + " m de clôture, on entoure un enclos rectangulaire le long d'un mur (le mur forme un côté). On note " + M("x") + " la largeur (perpendiculaire au mur).",
      parts: [{ label: "a) Aire (m²) si x = " + k, spec: { kind: "value", value: k * (L - 2 * k) } }, { label: "b) Largeur x qui donne l'aire maximale (m)", spec: { kind: "value", value: L / 4 } }, { label: "c) Aire maximale (m²)", spec: { kind: "value", value: (L / 4) * (L / 2) } }],
      hints: ["Exprime l'aire en fonction de x : la longueur vaut " + L + " − 2x. L'aire maximale est au sommet de la parabole.", "A(x) = x(" + L + " − 2x) = −2x² + " + L + "x ; sommet en x = −b / 2a."],
      sol: M("A(x) = x(" + L + " - 2x)") + ". a) " + M(k * (L - 2 * k)) + " m². b) " + M("x = \\frac{" + L + "}{4} = " + L / 4) + " m. c) " + M(L / 4 + " \\cdot " + L / 2 + " = " + (L / 4) * (L / 2)) + " m²." };
  },
  pct() {
    const P = 20 * R.int(3, 25), up = R.pick([10, 20, 25, 30, 50]), dn = R.pick([10, 20, 25, 40]);
    const p1 = P * (1 + up / 100), p2 = p1 * (1 - dn / 100), glob = (p2 / P - 1) * 100;
    return { q: "Un vélo coûte " + M(P) + " CHF. Son prix augmente de " + M(up + "\\,\\%") + ", puis baisse de " + M(dn + "\\,\\%") + " pendant les soldes.",
      parts: [{ label: "a) Prix après la hausse (CHF)", spec: { kind: "value", value: p1 } }, { label: "b) Prix soldé (CHF)", spec: { kind: "value", value: p2 } }, { label: "c) Variation globale en % (négative si baisse)", spec: { kind: "value", value: glob, round: 0.01 } }],
      hints: ["Les pourcentages successifs se multiplient : on ne les additionne pas.", "Multiplie par " + dec(1 + up / 100) + " puis par " + dec(1 - dn / 100) + " ; variation globale = (prix final / prix initial − 1) · 100."],
      sol: "a) " + M(P + " \\cdot " + dec(1 + up / 100) + " = " + dec(p1)) + ". b) " + M(dec(p1) + " \\cdot " + dec(1 - dn / 100) + " = " + dec(r2(p2))) + ". c) " + M(dec(r2(glob)) + "\\,\\%") + " (et non " + (up - dn) + " %)." };
  },
  pyth() {
    const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]).map((v) => v * R.int(2, 5));
    return { fig: GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b, a, false).pt("D", 0, a, false).poly(["A", "B", "C", "D"]).side("A", "B", "?").side("B", "C", a + " m").seg("A", "C", { cls: "f-accent", dash: true }).side("A", "C", c + " m", { inside: true }).svg("terrain rectangulaire"), q: "Un terrain rectangulaire a une diagonale de " + M(c) + " m et un côté de " + M(a) + " m.",
      parts: [{ label: "a) Autre côté (m)", spec: { kind: "value", value: b } }, { label: "b) Aire du terrain (m²)", spec: { kind: "value", value: a * b } }, { label: "c) Longueur de clôture pour en faire le tour (m)", spec: { kind: "value", value: 2 * (a + b) } }],
      hints: ["La diagonale découpe le rectangle en deux triangles rectangles : Pythagore.", "Autre côté = √(" + c + "² − " + a + "²), puis aire = longueur · largeur et périmètre = 2(longueur + largeur)."],
      sol: "a) " + M("\\sqrt{" + c * c + " - " + a * a + "} = " + b) + " m. b) " + M(a * b) + " m². c) " + M(2 * (a + b)) + " m." };
  },
  vol() {
    const r = R.int(2, 6), hh = R.int(5, 15), rho = R.pick([2.7, 7.8, 8.9, 0.9]), mat = { 2.7: "aluminium", 7.8: "acier", 8.9: "cuivre", 0.9: "glace" }[rho];
    const V = Math.PI * r * r * hh, m = V * rho;
    return { fig: FIG.cylinder("r = " + r, "h = " + hh), q: "Une pièce en " + mat + " (" + M("\\rho = " + dec(rho)) + " g/cm³) est un cylindre de rayon " + M(r) + " cm et de hauteur " + M(hh) + " cm.",
      parts: [{ label: "a) Volume (cm³, au centième)", spec: { kind: "value", value: V, round: 0.01, exactOk: true } }, { label: "b) Masse (g, au centième)", spec: { kind: "value", value: m, round: 0.01 } }, { label: "c) Nombre de pièces complètes dans 10 kg", spec: { kind: "value", value: Math.floor(10000 / m) } }],
      hints: ["Volume du cylindre, puis masse = masse volumique · volume. Attention : 10 kg = 10'000 g.", "V = π · " + r + "² · " + hh + " ; m = " + dec(rho) + " · V ; pièces = partie entière de 10 000 / m."],
      sol: "a) " + M(r * r * hh + "\\pi \\approx " + dec(r2(V))) + " cm³. b) " + M("\\approx " + dec(r2(m))) + " g. c) " + M("10\\,000 : " + dec(r2(m)) + " \\approx " + dec(r2(10000 / m))) + ", donc " + M(Math.floor(10000 / m)) + " pièces." };
  },
  sys2() {
    const pa = R.int(12, 20), pe = R.int(5, 10), na = R.int(2, 5), ne = R.int(2, 5), nb = R.int(1, 4), nf = R.int(3, 7);
    if (na * nf === nb * ne) return PROB.sys2();
    const ga = R.int(2, 6), ge = R.int(10, 25);
    return { q: "Au musée, " + M(na) + " adultes et " + M(ne) + " enfants paient " + M(na * pa + ne * pe) + " CHF ; " + M(nb) + " adultes et " + M(nf) + " enfants paient " + M(nb * pa + nf * pe) + " CHF.",
      parts: [{ label: "a) Prix d'un billet adulte (CHF)", spec: { kind: "value", value: pa } }, { label: "b) Prix d'un billet enfant (CHF)", spec: { kind: "value", value: pe } }, { label: "c) Prix pour une classe : " + ga + " adultes et " + ge + " enfants (CHF)", spec: { kind: "value", value: ga * pa + ge * pe } }],
      hints: ["Deux inconnues (prix adulte a, prix enfant e), deux informations : un système.", na + "a + " + ne + "e = " + (na * pa + ne * pe) + " et " + nb + "a + " + nf + "e = " + (nb * pa + nf * pe) + " : élimine une inconnue."],
      sol: "a) " + M("a = " + pa) + " CHF. b) " + M("e = " + pe) + " CHF. c) " + M(ga + " \\cdot " + pa + " + " + ge + " \\cdot " + pe + " = " + (ga * pa + ge * pe)) + " CHF." };
  },
  log() {
    const C = 1000 * R.int(2, 9), t = R.pick([2, 3, 4, 5]), n0 = R.int(3, 8);
    const v = C * Math.pow(1 + t / 100, n0), years = Math.ceil(Math.log(2) / Math.log(1 + t / 100));
    return { q: "On place " + M(C / 1000 + "\\text{'}000") /* 26.11 (revue p6, n° 14 : « 5000 CHF ») */ + " CHF à " + M(t + "\\,\\%") + " d'intérêt composé par an.",
      parts: [{ label: "a) Capital après " + n0 + " ans (CHF, au centime)", spec: { kind: "value", value: v, round: 0.01 } }, { label: "b) Nombre d'années pour que le capital double (années entières)", spec: { kind: "value", value: years } }],
      hints: ["Chaque année, le capital est multiplié par " + dec(1 + t / 100) + ". Doubler : résoudre " + dec(1 + t / 100) + "ⁿ = 2.", "n = ln 2 / ln " + dec(1 + t / 100) + ", puis arrondir à l'année supérieure."],
      sol: "a) " + M(C / 1000 + "\\text{'}000 \\cdot " + dec(1 + t / 100) + "^{" + n0 + "} \\approx " + dec(r2(v)).replace(/^(\d+)(\d{3})(?!\d)/, "$1\\text{'}$2")) + " CHF. b) " + M("n = \\frac{\\ln 2}{\\ln " + dec(1 + t / 100) + "} \\approx " + dec(r2(Math.log(2) / Math.log(1 + t / 100)))) + ", donc " + M(years) + " ans." };
  },
  eq2() {
    const x = R.int(3, 12), k = R.int(2, 8);
    return { fig: FIG.rectFig(x + k, x, "x + " + k, "x"), q: "Un rectangle a une longueur qui dépasse sa largeur " + M("x") + " de " + M(k) + " cm. Son aire vaut " + M(x * (x + k)) + " cm².",
      parts: [{ label: "a) Largeur (cm)", spec: { kind: "value", value: x } }, { label: "b) Longueur (cm)", spec: { kind: "value", value: x + k } }, { label: "c) Périmètre (cm)", spec: { kind: "value", value: 2 * (2 * x + k) } }],
      hints: ["Traduis l'aire en équation : x(x + " + k + ") = " + x * (x + k) + ".", "Mets tout d'un côté : x² + " + k + "x − " + x * (x + k) + " = 0, puis factorise et garde la solution positive."],
      sol: M("x^2 + " + k + "x - " + x * (x + k) + " = (x - " + x + ")(x + " + (x + k) + ") = 0") + " : a) " + M(x) + " cm, b) " + M(x + k) + " cm, c) " + M(2 * (2 * x + k)) + " cm." };
  },
  trigo() {
    const Lr = R.int(4, 12), a = R.int(4, 15), hgt = Lr * Math.sin(rad(a)), hor = Lr * Math.cos(rad(a));
    return { fig: FIG.trigTriangle(["?", "?", Lr + " m"], a + "°"), q: "Une rampe d'accès de " + M(Lr) + " m de long fait un angle de " + M(a + "°") + " avec le sol.",
      parts: [{ label: "a) Hauteur atteinte (m, au centième)", spec: { kind: "value", value: hgt, round: 0.01 } }, { label: "b) Distance horizontale (m, au centième)", spec: { kind: "value", value: hor, round: 0.01 } }, { label: "c) Pente en % (au centième)", spec: { kind: "value", value: Math.tan(rad(a)) * 100, round: 0.01 } }],
      hints: ["La rampe est l'hypoténuse d'un triangle rectangle : hauteur → sinus, horizontale → cosinus.", "Pente en % = hauteur / horizontale · 100 = tan α · 100."],
      sol: "a) " + M(Lr + " \\sin " + a + "° \\approx " + dec(r2(hgt))) + " m. b) " + M(Lr + " \\cos " + a + "° \\approx " + dec(r2(hor))) + " m. c) " + M("\\tan " + a + "° \\cdot 100 \\approx " + dec(r2(Math.tan(rad(a)) * 100)) + "\\,\\%") };
  },
  stats() {
    const notes = Array.from({ length: 4 }, () => R.int(7, 11) / 2), target = R.pick([4.5, 5]);
    const s = notes.reduce((a, b) => a + b, 0), need = target * 5 - s;
    if (need > 6 || need < 1) return PROB.stats();
    return { q: "Tes quatre premières notes sont " + M(notes.map(dec).join(" ; ")) + ". Il reste une épreuve, de même coefficient.",
      parts: [{ label: "a) Moyenne actuelle", spec: { kind: "value", value: s / 4 } }, { label: "b) Note à obtenir pour finir avec " + decTxt(target) + " de moyenne", spec: { kind: "value", value: need } }],
      hints: ["La moyenne finale = (somme des 5 notes) / 5.", "Il faut une somme de " + decTxt(target) + " · 5 = " + decTxt(target * 5) + " : retire la somme actuelle."],
      sol: "a) " + M("\\frac{" + dec(s) + "}{4} = " + dec(s / 4)) + ". b) " + M(dec(target * 5) + " - " + dec(s) + " = " + dec(need)) + "." };
  },
  vitesse() {
    const d = 10 * R.int(6, 18), v1 = R.pick([60, 80, 90, 100, 120]), v2 = R.pick([40, 50, 60, 75].filter((v) => v !== v1));
    const t1 = d / v1, t2 = d / v2, vm = (2 * d) / (t1 + t2);
    return { q: "Une voiture fait l'aller de " + M(d) + " km à " + M(v1) + " km/h et le retour à " + M(v2) + " km/h.",
      parts: [{ label: "a) Durée de l'aller (min)", spec: { kind: "value", value: t1 * 60, round: 0.01 } }, { label: "b) Durée du retour (min)", spec: { kind: "value", value: t2 * 60, round: 0.01 } }, { label: "c) Vitesse moyenne sur l'aller-retour (km/h, au centième)", spec: { kind: "value", value: vm, round: 0.01 } }],
      hints: ["La vitesse moyenne n'est pas la moyenne des vitesses : c'est la distance totale divisée par la durée totale.", "t = d / v pour chaque trajet ; v moyenne = " + 2 * d + " km / (durée aller + durée retour)."],
      sol: "a) " + M(dec(r2(t1 * 60))) + " min. b) " + M(dec(r2(t2 * 60))) + " min. c) " + M("\\frac{" + 2 * d + "}{" + dec(r2(t1 + t2)) + "} \\approx " + dec(r2(vm))) + " km/h (et non " + dec((v1 + v2) / 2) + ")." };
  },
  echelle() {
    const k = R.pick([20, 25, 50, 100]), lm = R.int(4, 15), am = R.int(6, 40), vm = R.int(2, 9);
    return { q: "Une maquette de bâtiment est à l'échelle " + M("1\\,:\\, " + k) + ".",
      parts: [{ label: "a) Un mur mesure " + lm + " cm sur la maquette : longueur réelle (m)", spec: { kind: "value", value: (lm * k) / 100 } }, { label: "b) Une pièce mesure " + am + " cm² sur la maquette : aire réelle (m²)", spec: { kind: "value", value: (am * k * k) / 10000 } }, { label: "c) Une cuve de " + vm + " cm³ sur la maquette : volume réel (m³)", spec: { kind: "value", value: (vm * k ** 3) / 1e6 } }],
      hints: ["Longueurs × " + decTxt(k) + ", aires × " + decTxt(k) + "², volumes × " + decTxt(k) + "³.", "Puis convertis : 1 m = 100 cm, 1 m² = 10'000 cm², 1 m³ = 1'000'000 cm³."],
      sol: "a) " + M(lm * k + " \\text{ cm} = " + dec((lm * k) / 100)) + " m. b) " + M(am + " \\cdot " + k * k + " = " + am * k * k + " \\text{ cm}^2 = " + dec((am * k * k) / 10000)) + " m². c) " + M(vm + " \\cdot " + k ** 3 + " = " + vm * k ** 3 + " \\text{ cm}^3 = " + dec((vm * k ** 3) / 1e6)) + " m³." };
  },
};

// ---------- Défis supplémentaires (1re et 2e du secondaire II) : plusieurs problèmes par notion ----------
const PROB_EXTRA = {
  eq2disc: [() => {
    const k = R.int(2, 9);
    return { q: "On considère l'équation " + M("x^2 + m x + " + k * k + " = 0") + ", avec " + M("m > 0") + ".",
      parts: [{ label: "a) Valeur de m pour laquelle l'équation a une seule solution", spec: { kind: "value", value: 2 * k } }, { label: "b) Cette solution unique", spec: { kind: "value", value: -k } }, { label: "c) Plus petite valeur entière de m > 0 pour laquelle il y a deux solutions", spec: { kind: "value", value: 2 * k + 1 } }],
      hints: ["Une seule solution ⇔ Δ = 0. Deux solutions ⇔ Δ > 0.", "Δ = m² − " + 4 * k * k + " ; Δ = 0 ⇔ m = " + 2 * k + " ; la solution vaut alors −m / 2."],
      sol: "a) " + M("m^2 - " + 4 * k * k + " = 0") + ", " + M("m = " + 2 * k) + ". b) " + M("x = -\\frac{m}{2} = " + -k) + ". c) " + M("m^2 > " + 4 * k * k + " \\iff m > " + 2 * k) + ", donc " + M(2 * k + 1) + "." };
  }],
  inter: [() => {
    const a = R.nz(-3, 3), m = 2 * a, k = -a * a;
    return { q: "La droite " + M("g(x) = " + m + "x + k") + " et la parabole " + M("f(x) = x^2") + ".",
      parts: [{ label: "a) Valeur de k pour que la droite soit tangente à la parabole (un seul point commun)", spec: { kind: "value", value: k } }, { label: "b) Abscisse du point de contact", spec: { kind: "value", value: a } }, { label: "c) Ordonnée du point de contact", spec: { kind: "value", value: a * a } }],
      hints: ["Les points communs vérifient x² = " + m + "x + k. Un seul point commun ⇔ cette équation a une seule solution.", "x² − " + m + "x − k = 0 : Δ = " + m * m + " + 4k = 0."],
      sol: M("x^2 - " + m + "x - k = 0") + ", " + M("\\Delta = " + m * m + " + 4k = 0") + " : a) " + M("k = " + k) + ". b) " + M("x = " + a) + ". c) " + M("y = " + a * a) + "." };
  }],
  expo: [() => {
    const m0 = 100 * R.pick([2, 4, 8, 16]), T = R.pick([3, 5, 8, 10, 12]), t = R.int(1, 4) * T + R.int(1, T - 1), seuil = m0 / R.pick([10, 20, 50]);
    const mt = m0 * Math.pow(0.5, t / T), n = Math.ceil((T * Math.log(m0 / seuil)) / Math.log(2));
    return { q: "Une substance radioactive a une demi-vie de " + M(T) + " ans : sa masse est divisée par 2 tous les " + M(T) + " ans. On part de " + M(m0) + " g.",
      parts: [{ label: "a) Masse après " + 2 * T + " ans (g)", spec: { kind: "value", value: m0 / 4 } }, { label: "b) Masse après " + t + " ans (g, au centième)", spec: { kind: "value", value: mt, round: 0.01 } }, { label: "c) Après combien d'années entières la masse devient-elle inférieure à " + decTxt(seuil) + " g ?", spec: { kind: "value", value: n } }],
      hints: ["\\(m(t) = " + m0 + " · 0{,}5^{t/" + T + "}\\).", "c) Résous \\(" + m0 + " · 0{,}5^{t/" + T + "}\\) < " + decTxt(seuil) + " avec les logarithmes, puis arrondis à l'année supérieure."],
      sol: "a) " + M(m0 + " \\cdot 0{,}5^2 = " + m0 / 4) + " g. b) " + M(m0 + " \\cdot 0{,}5^{" + t + "/" + T + "} \\approx " + dec(r2(mt))) + " g. c) " + M("t > " + T + " \\cdot \\frac{\\ln " + dec(m0 / seuil) + "}{\\ln 2} \\approx " + dec(r2((T * Math.log(m0 / seuil)) / Math.log(2)))) + " : " + M(n) + " ans." };
  }],
  log: [() => {
    const n = R.pick([5, 8, 10, 12, 15, 20]), t = (Math.pow(2, 1 / n) - 1) * 100;
    return { q: "La population d'une ville double en " + M(n) + " ans, avec un taux de croissance annuel constant.",
      parts: [{ label: "a) Taux de croissance annuel (en %, au centième)", spec: { kind: "value", value: t, round: 0.01 } }, { label: "b) Facteur de multiplication en " + 3 * n + " ans", spec: { kind: "value", value: 8 } }],
      hints: ["Si le facteur annuel est q, alors qⁿ = 2.", "\\(q = 2^{1/" + n + "}\\) ; taux = (q − 1) · 100. b) " + 3 * n + " ans = 3 doublements."],
      sol: "a) " + M("q = 2^{1/" + n + "} \\approx " + dec(Math.pow(2, 1 / n).toFixed(4))) + ", taux " + M("\\approx " + dec(r2(t)) + "\\,\\%") + ". b) " + M("2^3 = 8") + "." };
  }],
  sinlaw: [() => {
    const d = 10 * R.int(5, 20), al = R.int(40, 75), be = R.int(40, 75), ga = 180 - al - be;
    const AC = (d * Math.sin(rad(be))) / Math.sin(rad(ga)), h = AC * Math.sin(rad(al));
    return { fig: FIG.anyTriangle(["", "", "AB = " + d + " m", "α = " + al + "°, β = " + be + "°", "A"]), q: "Deux géomètres en " + M("A") + " et " + M("B") + ", distants de " + M(d) + " m, visent un arbre " + M("C") + " de l'autre côté d'une rivière : " + M("\\widehat{CAB} = " + al + "°") + " et " + M("\\widehat{CBA} = " + be + "°") + ".",
      parts: [{ label: "a) Angle en C (°)", spec: { kind: "value", value: ga } }, { label: "b) Distance AC (m, au centième)", spec: { kind: "value", value: AC, round: 0.01 } }, { label: "c) Largeur de la rivière, distance de C à la droite (AB) (m, au centième)", spec: { kind: "value", value: h, round: 0.01 } }],
      hints: ["Somme des angles, puis théorème du sinus (le côté AB est en face de C).", "AC = AB · sin β / sin γ ; la distance à (AB) est AC · sin α."],
      sol: "a) " + M(ga + "°") + ". b) " + M("AC = \\frac{" + d + " \\sin " + be + "°}{\\sin " + ga + "°} \\approx " + dec(r2(AC))) + " m. c) " + M("AC \\sin " + al + "° \\approx " + dec(r2(h))) + " m." };
  }],
  cart: [() => {
    const [p, q] = R.pick([[3, 4], [6, 8], [5, 12], [8, 6]]), xa = R.int(-4, 1), ya = R.int(-3, 2);
    const B = [xa + p, ya], C = [xa, ya + q];
    return { fig: FIG.lineGraph(null, 0, [[xa, ya, "A"], [B[0], B[1], "B"], [C[0], C[1], "C"]], { poly: true, label: "triangle ABC" }), q: "Soit " + M("A(" + xa + " ; " + ya + ")") + ", " + M("B(" + B[0] + " ; " + B[1] + ")") + " et " + M("C(" + C[0] + " ; " + C[1] + ")") + ".",
      parts: [{ label: "a) Longueur BC", spec: { kind: "value", value: Math.hypot(p, q) } }, { label: "b) Aire du triangle ABC", spec: { kind: "value", value: (p * q) / 2 } }, { label: "c) Distance de A à la droite (BC), au centième", spec: { kind: "value", value: (p * q) / Math.hypot(p, q), round: 0.01 } }],
      hints: ["Le triangle est rectangle en A (un côté horizontal, un côté vertical).", "Aire = AB · AC / 2 = BC · d / 2, d'où la distance d."],
      sol: "a) " + M("\\sqrt{" + p * p + " + " + q * q + "} = " + Math.hypot(p, q)) + ". b) " + M("\\frac{" + p + " \\cdot " + q + "}{2} = " + (p * q) / 2) + ". c) " + M("d = \\frac{2 \\cdot " + (p * q) / 2 + "}{" + Math.hypot(p, q) + "} = " + dec(r2((p * q) / Math.hypot(p, q)))) + "." };
  }],
  trigeq: [() => {
    const [v, a] = R.pick([["1/2", 30], ["√2/2", 45], ["√3/2", 60]]);
    const sols = [a / 2, (180 - a) / 2, a / 2 + 180, (180 - a) / 2 + 180];
    return { fig: FIG.unitLine("y", Math.sin(rad(a)), "y = " + v), q: "On résout " + M("\\sin(2x) = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + ".",
      parts: [{ label: "a) Nombre de solutions", spec: { kind: "value", value: 4 } }, { label: "b) Toutes les solutions (en degrés, séparées par « ; »)", spec: { kind: "set", values: sols } }],
      hints: ["Pose u = 2x : u parcourt [0° ; 720°[, donc deux tours de cercle.", "sin u = " + v + " donne u = " + a + "° ou " + (180 - a) + "° (+ 360°), puis x = u / 2."],
      sol: M("2x \\in \\{" + a + "° ; " + (180 - a) + "° ; " + (a + 360) + "° ; " + (540 - a) + "°\\}") + ", donc " + M("x \\in \\{" + sols.join("° ; ") + "°\\}") + " : 4 solutions." };
  }],
  euclide: [() => {
    const [p, q] = R.pick([[4, 9], [1, 4], [9, 16], [4, 1], [16, 9], [2, 8]]), c = p + q, h = Math.sqrt(p * q);
    return { fig: FIG.trigTriangle(["c = " + c, "", ""], ""), q: "Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse (" + M("c = " + c) + ") en deux segments, dont l'un mesure " + M(p) + ".",
      parts: [{ label: "a) Hauteur h", spec: { kind: "value", value: h } }, { label: "b) Cathète adjacente au segment de " + p, spec: { kind: "value", value: Math.sqrt(p * c), round: 0.01, exactOk: true } }, { label: "c) Aire du triangle", spec: { kind: "value", value: (c * h) / 2 } }],
      hints: ["L'autre segment vaut " + c + " − " + p + " = " + q + ". Hauteur : h² = p · q. Euclide : cathète² = projection · hypoténuse.", "Aire = hypoténuse · hauteur / 2."],
      sol: "a) " + M("h = \\sqrt{" + p + " \\cdot " + q + "} = " + dec(h)) + ". b) " + M("\\sqrt{" + p + " \\cdot " + c + "} \\approx " + dec(r2(Math.sqrt(p * c)))) + ". c) " + M("\\frac{" + c + " \\cdot " + dec(h) + "}{2} = " + dec((c * h) / 2)) + "." };
  }],
  eq3: [() => {
    const L = R.pick([12, 18, 24, 30]), V = (x) => x * (L - 2 * x) ** 2, xs = Array.from({ length: L / 2 - 1 }, (_, i) => i + 1), best = xs.reduce((a, b) => (V(b) > V(a) ? b : a));
    const x1 = R.int(1, L / 2 - 1);
    return { fig: FIG.rectFig(1, 1, L + " cm", L + " cm"), q: "Dans un carton carré de " + M(L) + " cm de côté, on découpe un carré de côté " + M("x") + " cm à chaque coin, puis on plie pour obtenir une boîte sans couvercle.",
      parts: [{ label: "a) Volume (cm³) si x = " + x1, spec: { kind: "value", value: V(x1) } }, { label: "b) Valeur entière de x qui donne le plus grand volume", spec: { kind: "value", value: best } }, { label: "c) Ce volume maximal (cm³)", spec: { kind: "value", value: V(best) } }],
      hints: ["La base est un carré de côté " + L + " − 2x, la hauteur vaut x.", "V(x) = x(" + L + " − 2x)² ; calcule V pour x = 1, 2, 3… et compare."],
      sol: M("V(x) = x(" + L + " - 2x)^2") + ". a) " + M(V(x1)) + " cm³. b) On calcule le volume pour les valeurs entières possibles : " + [1, 2, 3, 4, 5, 6, 7, 8].filter((t) => 2 * t < L).map((t) => M("V(" + t + ") = " + V(t))).join(", ") + " ; le plus grand est pour " + M("x = " + best) + ". c) " + M(V(best)) + " cm³." };
  }],
  ineq: [() => {
    const a = R.int(5, 20), b = R.int(15, 30) / 10, c = a + R.int(15, 40), d = b - R.int(5, 10) / 10, k = (c - a) / (b - d);
    return { q: "Forfait A : " + M(a) + " CHF par mois + " + M(dec(b)) + " CHF par Go. Forfait B : " + M(c) + " CHF par mois + " + M(dec(d)) + " CHF par Go. On note " + M("x") + " le nombre de Go consommés.",
      parts: [{ label: "a) Pour quels x le forfait B est-il moins cher ? (réponds « x > … »)", spec: { kind: "ineq", op: ">", value: k } }, { label: "b) Coût du forfait A pour 20 Go (CHF)", spec: { kind: "value", value: a + 20 * b } }],
      hints: ["Écris le coût de chaque forfait en fonction de x, puis l'inéquation B < A.", c + " + " + dec(d) + "x < " + a + " + " + dec(b) + "x ⇔ " + (c - a) + " < " + dec(r2(b - d)) + "x."],
      sol: "a) " + M(c + " + " + dec(d) + "x < " + a + " + " + dec(b) + "x \\iff x > \\frac{" + (c - a) + "}{" + dec(r2(b - d)) + "} \\approx " + dec(r2(k))) + ". b) " + M(dec(a + 20 * b)) + " CHF." };
  }],
  thales: [() => {
    const ad = R.int(3, 8), db = R.int(10, 40), de = R.int(4, 12), bc = (de * (ad + db)) / ad;
    return { fig: FIG.thales([[110, 52, ad + " m"], [80, 124, db + " m"], [150, 70, de + " m"]]), q: "Pour mesurer la largeur " + M("BC") + " d'un étang, on plante des piquets : " + M("(DE) \\parallel (BC)") + ", " + M("AD = " + ad) + " m, " + M("DB = " + db) + " m et " + M("DE = " + de) + " m.",
      parts: [{ label: "a) Longueur AB (m)", spec: { kind: "value", value: ad + db } }, { label: "b) Largeur BC de l'étang (m, au centième)", spec: { kind: "value", value: bc, round: 0.01 } }],
      hints: ["Thalès : le petit triangle ADE et le grand triangle ABC.", "BC / DE = AB / AD."],
      sol: "a) " + M(ad + db) + " m. b) " + M("BC = " + de + " \\cdot \\frac{" + (ad + db) + "}{" + ad + "} \\approx " + dec(r2(bc))) + " m." };
  }],
};
const probList = (id) => [...(PROB[id] ? [PROB[id]] : []), ...(PROB_EXTRA[id] || [])];
const hasProb = (id) => probList(id).length > 0 || (typeof PROBX !== "undefined" && !!(PROBX[id] && PROBX[id].length)); /* 25.11 : défis PROBX seuls (9e, src/defis_9.js) */
