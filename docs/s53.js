














const HORS_FR = {


nbderive: [["definition-cube", 99], ["definition-racine", 99]],
derivref: [["exposant-*", 99] , ["trigo-*", 12] ],
tangente: [["newton", 12]],
asymptotes: [["oblique", 99] ],
etudefct: [["rationnelle-oblique-*", 99]],
combi: [["groupe-jass", 99] ],
primitives: [["puissance-rac", 99], ["puissance-xrac", 99] ],
intparties: [["exp-cos", 99] ],
eqdiff: [["separable-*", 99] ],

progcalc: [["negatif", 8], ["prouver-carre", 8], ["produit", 8]],


fracconv: [["per1", 8], ["per2", 8], ["permixte", 8]],


quartiles: [[/quartile|Q_1|Q_3|moustache/i, 10]],


eq2fact: [["ramener-zero", 11], ["trinome", 11], ["trinome-simple", 11], ["erreur", 11], ["facteur-num", 11]],
fimg: [["zeros-calcul", 11], ["preimage-tri", 11], ["axes-triangle", 11],



[(q) => q.d === 4 && !q.fr, 11]],

lectgraph: [[(q) => q.d === 4 && !q.fr && ["infeg", "supeg", "inf", "sup"].includes(q.ctx), 11]],

volcone: [[(q) => q.d === 4 && /\bboules?\b|sphère/.test(String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" ")), 9]],

racinv: [["sqrt-lin", 99], ["sqrt-param", 99], ["inv-aff", 11]],

droites: [["systeme", 11]],

cart: [["angle-droit", 11]],

stats: [["notes6", 99]],

utemps: [[/Genève|Lausanne|\bBerne\b/, 99]], probeq: [[/Genève|Lausanne|\bBerne\b/, 99]],

pct: [["succ-*", 9]],

f2formes: [["canon-couple", 99], ["dev-k-a", 99]],




factor: [["lettre", 8], ["parenthese", 9], ["diffcarres", 9], ["diffcarres2", 9], ["maximal", 9], ["cube", 9], ["carre", 10],
["trinome", 11], ["trinome-complete", 11], ["erreur", 11], [(q) => q.d === 4, 9],

["lettre2", 8], ["diffcarres-inv", 9], ["maximal1", 9], ["erreur-id", 10], ["binome-identite", 9], ["erreur-mise", 8], ["carre2", 10],
["maximal-carre", 10], ["trinome-pos", 11], ["trinome-max", 11], ["methode", 11]],


idrem: [["racines", 10] ],
distrib: [["negatif", 8], ["lettre", 8], ["double", 8], ["double1", 8], ["double2", 8], ["trinome", 8], ["difference", 9], ["deuxdev", 9], ["degre3", 10]],
};



const HINTS_FR_COL = {
disque: "Périmètre du cercle : 2 × π × r (ou π × diamètre). Aire du disque : π × r × r. Si on te donne le diamètre, divise-le par 2 pour avoir le rayon.",
quartiles: "Trie la série. Étendue = plus grande valeur − plus petite. Médiane : la valeur du milieu (effectif pair : la moyenne des deux valeurs du milieu).",
};






if (typeof VARX !== "undefined") (function () {
const nb = (v) => String(+(+v).toFixed(6)).replace(".", "{,}");
const lst = (a) => M(a.map(nb).join(" \\,;\\, "));
const srt = (a) => a.slice().sort((x, y) => x - y);
const med = (s) => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2);
const mix = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const fr = (q, shown) => (q ? Object.assign(q, { fr: [8, 9] }, shown ? { shownOk: true } : {}) : q);
const pick = (fs) => () => { for (let k = 0; k < 40; k++) { const q = fs[Math.floor(R.rand() * fs.length)](); if (q) return q; } return fs[0](); };
const L = {
1: [
() => { const s = srt(Array.from({ length: 7 }, () => R.int(4, 20))), m = s[3];
return fr(QV("Notes (sur 20) de 7 élèves, rangées dans l'ordre croissant : " + lst(s) + ". Quelle est la médiane de cette série ?", m, "7 valeurs : la médiane est la 4e, " + M(nb(m)) + " (3 valeurs avant, 3 après).",
{ ctx: "mediane-triee", guide: [GS("Combien de valeurs ?", 7, "7."), GS("Rang de la valeur du milieu ?", 4, "4e (3 avant, 3 après)."), GS("Médiane ?", m, M(nb(m)) + ".")], traps: [TRAP(s[6] - s[0], "C'est l'étendue ; la médiane est la valeur du milieu."), TRAP(+(s.reduce((a, b) => a + b, 0) / 7).toFixed(6), "C'est la moyenne ; la médiane est la valeur du milieu.")] }), true); },
() => { const s = srt(Array.from({ length: 5 }, () => R.int(5, 40))), sh = mix(s), m = s[2]; if (sh[2] === m) return null;
return fr(QV("Quelle est la médiane de la série " + lst(sh) + " ?", m, "On range d'abord : " + lst(s) + ". 5 valeurs : la médiane est la 3e, " + M(nb(m)) + ".",
{ ctx: "mediane-5", guide: [GS("On range la série dans l'ordre croissant. Quelle est la 1re valeur ?", s[0], lst(s) + "."), GS("Médiane (3e valeur de la série rangée) ?", m, M(nb(m)) + ".")], traps: [TRAP(sh[2], "C'est la valeur du milieu de la série non rangée : range-la d'abord.")] }), true); },
],
2: [
() => { const n = 2 * R.int(10, 15), t = R.int(150, 165);
return fr(QV("Dans une classe de " + M(n) + " élèves, la médiane des tailles est " + M(t + "\\text{ cm}") + ". Au moins combien d'élèves mesurent " + M(t + "\\text{ cm}") + " ou plus ?", n / 2, "La médiane partage l'effectif en deux : au moins la moitié des élèves, " + M(n + " \\div 2 = " + n / 2) + ", mesure " + t + " cm ou plus.",
{ ctx: "mediane-sens", guide: [GS("Quelle part de l'effectif est au-dessus de la médiane (en %) ?", 50, "Au moins la moitié : 50 %."), GS("Nombre d'élèves ?", n / 2, M(n / 2) + ".")], traps: [TRAP(t, "On demande un nombre d'élèves."), TRAP(n, "Pas tous : la moitié au moins.")] })); },
() => { const s = srt(Array.from({ length: 6 }, () => R.int(2, 30))), sh = mix(s), m = med(s); if (s[2] === s[3]) return null;
return fr(QV("Quelle est la médiane de la série " + lst(sh) + " ?", m, "Série rangée : " + lst(s) + ". 6 valeurs : la médiane est entre la 3e et la 4e, " + M("\\frac{" + s[2] + " + " + s[3] + "}{2} = " + nb(m)) + ".",
{ ctx: "mediane-paire", guide: [GS("Série rangée : 3e valeur ?", s[2], lst(s) + "."), GS("4e valeur ?", s[3], M(s[3]) + "."), GS("Médiane (moyenne de ces deux valeurs) ?", m, M(nb(m)) + ".")], traps: [TRAP(s[2], "Effectif pair : la médiane est la moyenne des deux valeurs du milieu."), TRAP(s[3], "Effectif pair : la médiane est la moyenne des deux valeurs du milieu."), TRAP(med(sh), "Range d'abord la série.")] })); },
() => { const s = srt(Array.from({ length: 9 }, () => R.int(8, 45))), sh = mix(s), m = s[4]; if (sh[4] === m) return null;
return fr(QV("Temps (en minutes) mis par 9 élèves pour venir au collège : " + lst(sh) + ". Quelle est la médiane de ces temps ?", m, "Série rangée : " + lst(s) + ". 9 valeurs : la médiane est la 5e, " + M(nb(m)) + " min : la moitié des élèves met au plus " + nb(m) + " min.",
{ ctx: "mediane-trajet", guide: [GS("Rang de la médiane pour 9 valeurs ?", 5, "5e (4 avant, 4 après)."), GS("Médiane (série rangée) ?", m, M(nb(m)) + " min.")], traps: [TRAP(sh[4], "Range d'abord la série."), TRAP(s[8] - s[0], "C'est l'étendue.")] }), true); },
],
3: [
() => { const v = [8, 10, 12, 14, 16], e = v.map(() => R.int(1, 6)), N = e.reduce((a, b) => a + b, 0), s = v.flatMap((x, k) => Array(e[k]).fill(x)), m = med(s);
return fr(QV("Notes d'un contrôle : " + v.map((x, k) => "note " + M(x) + " : " + M(e[k]) + " élève" + (e[k] > 1 ? "s" : "")).join(" ; ") + ". Quelle est la note médiane ?", m,
"Effectif total " + M(N) + ". " + (N % 2 ? "La médiane est la " + (N + 1) / 2 + "e note" : "La médiane est la moyenne des " + N / 2 + "e et " + (N / 2 + 1) + "e notes") + " dans l'ordre croissant (effectifs cumulés : " + e.map((x, k) => e.slice(0, k + 1).reduce((a, b) => a + b, 0)).join(" ; ") + ") : " + M(nb(m)) + ".",
{ ctx: "mediane-effectifs", guide: [GS("Effectif total ?", N, M(N) + "."), GS("Médiane ?", m, M(nb(m)) + ".")], traps: [TRAP(12, "La note du milieu du tableau n'est pas forcément la médiane : compte les élèves."), TRAP(+(s.reduce((a, b) => a + b, 0) / N).toFixed(6), "C'est la moyenne.")] })); },
() => { const s = srt(Array.from({ length: 5 }, () => R.int(3, 30))), m0 = s[2], x = s[4] + R.int(3, 15), s2 = srt([...s, x]), m = med(s2); if (m === m0 || new Set(s).size < 5) return null;
return fr(QV("La série " + lst(s) + " a pour médiane " + M(m0) + ". On ajoute la valeur " + M(x) + ". Quelle est la nouvelle médiane ?", m, "Nouvelle série rangée : " + lst(s2) + ". 6 valeurs : médiane " + M("\\frac{" + s2[2] + " + " + s2[3] + "}{2} = " + nb(m)) + ".",
{ ctx: "mediane-ajout", guide: [GS("Combien de valeurs maintenant ?", 6, "6."), GS("Nouvelle médiane (moyenne des 3e et 4e valeurs) ?", m, M(nb(m)) + ".")], traps: [TRAP(m0, "La médiane change : il y a maintenant 6 valeurs."), TRAP(x, "La nouvelle valeur est la plus grande, pas la médiane.")] })); },
() => { const s = srt(Array.from({ length: 8 }, () => R.int(-6, 9))), sh = mix(s), m = med(s), e = s[7] - s[0]; if (s[3] === s[4] || s[0] >= 0) return null;
return fr(QV("Températures (en °C) relevées à 8 h pendant 8 jours : " + lst(sh) + ". Quelle est la température médiane ?", m, "Série rangée : " + lst(s) + ". 8 valeurs : " + M("\\frac{" + s[3] + (s[4] < 0 ? " + (" + s[4] + ")" : " + " + s[4]) + "}{2} = " + nb(m)) + " °C (étendue : " + M(s[7] + " - (" + s[0] + ") = " + e) + " °C).",
{ ctx: "mediane-temp", guide: [GS("Série rangée : 4e valeur ?", s[3], lst(s) + "."), GS("5e valeur ?", s[4], M(s[4]) + "."), GS("Médiane ?", m, M(nb(m)) + " °C.")], traps: [TRAP(e, "C'est l'étendue."), TRAP(med(sh), "Range d'abord la série (attention aux négatifs).")] })); },
],
};
const X = (VARX.quartiles = VARX.quartiles || {});
for (const lv of [1, 2, 3]) (X[lv] = X[lv] || []).push(pick(L[lv]));
})();




const UPFR = {

8: { progcalc: 2, fracadd: 2, prop: 2, valnum: 2, ordgr: 2, dec10: 2, pow9: 3, tradexpr: 2, relrep: 2, reladd: 3, fracrep: 2, fracsimp: 2, fracconv: 2, fractout: 2,
aire1: 2, litelab: 2, quadri: 2, pct: 2, reduire: 2, distrib: 2, eqverif: 2, statfreq: 2, structexpr: 2, automat: 2, vol: 2 },

9: { fracadd: 2, diagr: 2, prop: 2, valnum: 2, pow9: 3, divcrit: 2, relrep: 2, fracsimp: 2, solides: 2, agrand: 2, litelab: 2, pct: 2, puiss: 2, sci: 2,
reduire: 2, distrib: 2, repere: 2, parenth: 2, statfreq: 2, structexpr: 2, automat: 2, milieux: 2 },

10: { fracadd: 2, diagr: 2, valnum: 2, decarr: 2, ordgr: 2, multdiv: 2, premiers: 2, relrep: 3, fracsimp: 2, fracconv: 2, fractout: 2, uvol: 2, fracmul: 2,
pct: 2, puiss: 2, rac: 3, distrib: 2, eq1: 2, affine: 2, racenc: 2, pctvar: 2, proba: 2, idrem: 2, parenth: 2, fimg: 2, statfreq: 2, quartiles: 2, proba2: 2 },

11: { pct: 2, puiss: 2, distrib: 2, pctvar: 2, idrem: 2, factor: 2, eq2fact: 2, fimg: 2, affzero: 2, stats: 2, quartiles: 2, ineq1: 2 },
};

(function () {
const N = (id) => NOTIONS.find((x) => x.id === id);
{ const q = N("quartiles"); if (q) q.labelFR = [10, "Étendue, médiane"]; }
{ const q = N("droitesinter"); if (q) q.labelFR = [11, "Intersection de droites"]; }

{ const q = N("symetries"); if (q && !q.labelFR) q.labelFR = [8, "Symétrie axiale et demi-tour"]; }
{ const q = N("angles"); if (q && !q.labelFR) q.labelFR = [8, "Angles et parallélisme"]; }

for (const [id, lab] of [["quartiles", "Médiane"], ["symetries", "Translation, symétries"], ["lectgraph", "Lire et interpréter un graphique"], ["repere", "Repérage dans le plan et dans un pavé droit"], ["volcone", "Volumes de la pyramide et du cône"]]) { const q = N(id); if (q) q.labelG = Object.assign(q.labelG || {}, { 8: lab }); }

for (const [id, lab] of [["lectgraph", "Lire un graphique : images, antécédents"], ["proba2", "Probabilités : contraire, deux épreuves"], ["simil", "Triangles semblables, homothéties"], ["diagr", "Histogrammes, diagrammes et moyennes"], ["repere", "Se repérer dans le plan, dans un pavé droit, sur une sphère"], ["eq2fact", "Équations x² = a, factoriser pour résoudre"], ["idrem", "Développer (a + b)(a − b), (a + b)², (a − b)²"], ["solides", "Solides : éléments, patrons, sections planes"]]) { const q = N(id); if (q) q.labelG = Object.assign(q.labelG || {}, { 9: lab }); }


for (const [id, lab] of [["lectgraph", "Lire un graphique : images, antécédents, variations"], ["f2", "Parabole : racines et sommet"],
["trinfact", "Factoriser un trinôme à l'aide de ses racines"], ["affzero", "Signe d'une fonction affine"], ["fimg", "Images et antécédents"]]) { const q = N(id); if (q && !q.labelFR) q.labelFR = [13, lab]; }
const place = (id, fr, again) => { const n = N(id); if (!n) return; n.FR = fr; if (again) n.againFR = [...new Set([...(n.againFR || []), ...again])]; };


const RATT = {

tauxvar: [11, 3], nbderive: [11, 3], derivref: [11, 3], derivregles: [11, 3], derivprodquot: [11, 3], tangente: [11, 3], variations: [11, 4], optimderiv: [11, 4],

probarbre: [11, 6], condbayes: [11, 6], varalea: [11, 7],

derivcomp: [12, 1], derivseconde: [12, 2], limites: [12, 1], limitinf: [12, 1], asymptotes: [12, 1], continuite: [12, 2], etudefct: [12, 2],
lnexp: [12, 3], etudelnexp: [12, 3], croissance: [12, 3], primitives: [12, 5], eqdiff: [12, 5], integrale: [12, 6], aireint: [12, 6], intparties: [12, 6],
combi: [12, 0], binomiale: [12, 7], vect3d: [12, 4], colin: [12, 4], droite3d: [12, 4], plans: [12, 4], posrel: [12, 4], pscal3d: [12, 4], distances: [12, 4],

probaxiomes: [10, 14],


f2: [11, 0],

optim: [11, 0], inter: [11, 1],
};
for (const [id, fr] of Object.entries(RATT)) place(id, fr);


place("ineq1", [9, 9], [10, 11]);
place("proba2", [9, 8], [10]);






for (const id of ["sinlaw", "recip", "expo", "modexp", "trigcercle", "trigassoc", "trigfn", "trigeq", "log", "vecteurs"]) { const n = N(id); if (n) { n.FR = null; delete n.againFR; } }



const AU1 = ["fracops", "puiss", "pct", "pctvar", "tauxevol", "eq2", "eq2fact", "ineq1", "affzero", "distrib", "factor", "idrem", "lectgraph", "fimg", "droites", "stats", "quartiles", "probcond", "tabvar", "droiteeq"];
for (const id of AU1) { const n = N(id); if (n && n.FR && n.FR[0] < 11) n.againFR = [...new Set([...(n.againFR || []), 11])]; }


const CHAP = {
"1SU": ["suitedef", "suitearith", "suitegeo", "suitesomme"],
"1SD": ["eq2disc", "f2", "f2formes", "trinfact", "ineq2", "inter", "optim"],
"1DE": ["tauxvar", "nbderive", "tangente", "derivref", "derivregles", "derivprodquot", "variations", "posrelc", "optimderiv"],
"1EX": ["expfn", "expderiv"],
"1TR": ["trigrad"],
"1PS": ["pscal", "droitenorm", "cercle"],
"1PR": ["probtot", "probarbre", "condbayes", "vaesp", "varalea"],
"TSU": ["suitelim", "recurrence"],
"TLI": ["limites", "limitinf", "asymptotes", "continuite", "tvi"],
"TDE": ["derivcomp", "derivseconde", "etudefct"],
"TLN": ["lnexp", "lnfr", "etudelnexp", "croissance"],
"TTR": ["trigfr"],
"TPR": ["primitives", "eqdiff"],
"TIN": ["integrale", "aireint", "intmaj", "intparties", "suiteint"],
"TDN": ["denombr", "combi", "binom", "binomiale", "sommeva"],
"TES": ["vect3d", "colin", "droite3d", "plans", "posrel", "pscal3d", "distances"],
"TAU": ["compo"] ,
};
ORDRE.FR = ORDRE.FR || {}; ORDRE_THEME.FR = ORDRE_THEME.FR || {}; THEME_LABEL.FR = THEME_LABEL.FR || {};

if (typeof FR_PROGRESSION !== "undefined") {
const ins = (g, id, ref) => { const L = FR_PROGRESSION[g]; if (!N(id) || L.includes(id)) return; const i = L.indexOf(ref); L.splice(i < 0 ? L.length : i + 1, 0, id); };
ins(8, "cos4e", "pythfig"); ins(8, "thales4e", "milieux"); ins(9, "autodnb", "pctvar"); ins(9, "linfn", "affine"); ins(9, "proba2", "volcomp");
ins(9, "ineq1", "simil"); ins(9, "vecgeo", "ineq1");
ORDRE.FR_COL = {}; [6, 7, 8, 9].flatMap((g) => FR_PROGRESSION[g]).forEach((id, i) => { ORDRE.FR_COL[id] = i; });
}
for (const [id, ref, ch] of [["tabvar", "fref", "2AN"], ["linfn", "affine", "2AU"], ["vecgeo", "vect3e", "2GE"], ["compdiff", "fracsimp", "2NC"], ["probaxiomes", "probcond", "2SP"], ["eq2", "eq2fact", "2AU"] ]) if (N(id) && ORDRE.FR[ref] !== undefined) { ORDRE.FR[id] = ORDRE.FR[ref] + (id === "vecgeo" ? -0.5 : 0.5); ORDRE_THEME.FR[id] = ch; }
let rk = 1000;
for (const [ch, ids] of Object.entries(CHAP)) for (const id of ids) { if (!N(id)) continue; ORDRE.FR[id] = rk++; ORDRE_THEME.FR[id] = ch; }
Object.assign(THEME_LABEL.FR, { "1SU": "Suites numériques", "1SD": "Second degré", "1DE": "Dérivation", "1EX": "Fonction exponentielle", "1TR": "Trigonométrie",
"1PS": "Produit scalaire, géométrie repérée", "1PR": "Probabilités conditionnelles, variables aléatoires",
"TSU": "Suites, récurrence", "TLI": "Limites, continuité", "TDE": "Dérivation, convexité", "TLN": "Logarithme népérien", "TTR": "Fonctions sinus et cosinus",
"TPR": "Primitives, équations différentielles", "TIN": "Calcul intégral", "TDN": "Dénombrement, loi binomiale, sommes de variables aléatoires",
"TES": "Géométrie dans l'espace", "TAU": "Compléments" });
})();

