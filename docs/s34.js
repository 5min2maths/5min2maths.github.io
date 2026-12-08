
(function (S) {
const { pk, nz, g2, r9, grp, nf, nt, eu, EUR, PC, par, FT, den, fT, sg, lin, linE, OPT, IV, show, keepT, mk, QN, QP, QSet, QS, GP, GSS, GSet, TP, TS, TSet, TR, FA, SETQ, P, uid, svg, tx, ln, vecGrid, treeFig, signTable, rayFig, fval, signSet, facT, facS, facZ, zero, complement, twoFac, INEQ1, PROBA2, PR, rdv, nett, et, fx, VL, PROBA2P, CROIS, crois, tab, evts, pr, DEPIST, revele, PCOND, TSIG, TX, VILLES, TAUX, PN, VC, VB, PAIRQ, VECT, d1, FREF, esc, PY, ALGO, sqF, OPS, TAUXP, VECTP, PCONDP, ALGOP } = S;
const PROBS = { probcond: PCONDP, tauxevol: TAUXP, proba2: PROBA2P, algopy: ALGOP, vect3e: VECTP };


const NEW = [
["ineq1", "fa", "Inéquations du 1er degré", "2x - 3 \\ge 5 \\iff x \\ge 4", [9, 6], [10], INEQ1, "Une inéquation se résout comme une équation ; on change le sens quand on multiplie ou divise par un nombre négatif.", ["Tester une valeur, résoudre ax ⩾ b", "Coefficient négatif, deux membres, lire une droite graduée", "Modéliser par une inéquation"]],
["proba2", "no", "Probabilités : contraire, deux épreuves, réunion", "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)", [9, 9], [10], PROBA2, "Contraire : 1 − P(A). Deux épreuves : on multiplie le long d'une branche et on additionne les branches. « A ou B » : P(A) + P(B) − P(A ∩ B).", ["Évènement contraire, somme égale à 1", "Deux épreuves : arbre, avec ou sans remise", "Réunion et intersection"]],
["tabsignes", "fa", "Tableau de signes, inéquations produit et quotient", "\\frac{x - 1}{x + 3} \\ge 0", [10, 7], null, TSIG, "Une ligne par facteur (signe de ax + b : celui de a à droite du zéro), puis la règle des signes. Valeur interdite : double barre, toujours exclue.", ["Signe d'une expression affine", "Inéquation produit", "Inéquation quotient"]],
["tauxevol", "no", "Évolutions : coefficient multiplicateur, taux successifs et réciproque", "+20\\,\\% \\text{ puis } -10\\,\\% : \\times 1{,}08", [10, 5], null, TAUX, "Évoluer de t %, c'est multiplier par 1 + t/100. Évolutions successives : on multiplie les coefficients. Taux réciproque : coefficient inverse.", ["Coefficient multiplicateur, comparer deux valeurs", "Évolutions successives, proportion de proportion", "Taux réciproque, évolutions répétées"]],
["vect3e", "es", "Vecteurs et coordonnées", "\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}", [10, 9], null, VECT, "\\(\\overrightarrow{AB}\\) a pour coordonnées \\((x_B - x_A \\,;\\, y_B - y_A)\\). Chasles : AB + BC = AC. Norme de u(a ; b) : √(a² + b²). Colinéaires ⇔ déterminant \\(x_u y_v - y_u x_v\\) nul.", ["Lire et calculer des coordonnées, Chasles", "Somme, produit par un réel, parallélogramme, norme", "Déterminant, colinéarité, alignement"]],
["fref", "fa", "Fonctions de référence : carré, inverse, racine", "x^2 \\le 9 \\iff -3 \\le x \\le 3", [10, 11], null, FREF, "Carré : décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[. Inverse : décroissante sur chacun de ses deux intervalles. Racine : croissante sur [0 ; +∞[.", ["Comparer des images, x² = k", "Inéquations x² ⩽ k, √x ⩽ k", "Inverse, encadrements"]],
["probcond", "no", "Probabilités conditionnelles, tableau croisé", "P_A(B) = \\frac{P(A \\cap B)}{P(A)}", [10, 14], [11], PCOND, "Pour \\(P_A(B)\\), on se place dans A (ligne ou colonne du tableau, ou branche de l'arbre). Le long d'un chemin, on multiplie ; on additionne les chemins.", ["Fréquences marginales et conditionnelles", "P_A(B) par tableau ou arbre", "P_B(A), faux positifs"]],
["algopy", "no", "Algorithmique : lire un programme Python", "\\texttt{for i in range(5)}", [10, 15], null, ALGO, "Suis le programme ligne par ligne en notant la valeur de chaque variable ; range(a, b) s'arrête à b − 1 ; if … elif … else : la première condition vraie l'emporte.", ["Affectations, fonctions", "Instructions conditionnelles", "Boucles for et while"]],
];
for (const [id, theme, label, ex, fr, again, lv, hint, comps] of NEW) {
if (!lv) continue;
if (!NOTIONS.find((n) => n.id === id)) NOTIONS.push(Object.assign({ id, theme, label, ex, CH: null, FR: fr }, again ? { againFR: again } : {}));
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
HINTS_EXTRA[id] = hint;
if (typeof COMPS !== "undefined") COMPS[id] = comps;
if (PROBS[id] && typeof PROB_EXTRA !== "undefined") PROB_EXTRA[id] = PROBS[id];
}



const FR_2NDE = { ensembles: 1, formule: 3, ineq: 7, absval: 10, racinv: 11, affzero: 12, cart: 8, droites: 9, droitesinter: 9, stats: 14 };
for (const [id, k] of Object.entries(FR_2NDE)) { const n = NOTIONS.find((x) => x.id === id); if (n) n.FR = [10, k]; }

for (const id of ["sys2", "sys3", "sysprob", "sysgraph"]) { const n = NOTIONS.find((x) => x.id === id); if (n) n.FR = null; }


{ const n = NOTIONS.find((x) => x.id === "eq3"); if (n) n.FR = null; }



{ const n = NOTIONS.find((x) => x.id === "vecteurs"); if (n) n.FR = null; }


const AGAIN_2NDE = { fracops: 8, fracadd: 6, fracmul: 8, puiss: 8, fracconv: 6, ordgr: 6, uvol: 7, ucomp: 8, parenth: 7, distrib: 7, idrem: 9, factor: 7, eq1: 7, eq2fact: 9,
valnum: 7, pct: 6, fractout: 6, pctvar: 8, fimg: 9, affine: 9, modaff: 9, lectgraph: 7, multdiv: 6, premiers: 8, fracsimp: 6, decarr: 6, racenc: 8, rac: 9, relrep: 7,
statfreq: 7, diagr: 7, quartiles: 8, proba: 6 };
for (const [id, g] of Object.entries(AGAIN_2NDE)) {
const n = NOTIONS.find((x) => x.id === id); if (!n) continue;
if (!n.FR) n.FR = [g, 0];
n.againFR = [...new Set([...(n.againFR || []), 10])];
}


const CHAP = {
"2AU": ["fracops", "fracadd", "fracmul", "puiss", "fracconv", "ordgr", "uvol", "ucomp", "parenth", "distrib", "idrem", "factor", "eq1", "eq2fact", "valnum", "pct", "fractout", "pctvar", "fimg", "affine"],
"2NC": ["multdiv", "premiers", "fracsimp", "ensembles", "relrep", "decarr", "racenc", "rac", "formule", "ineq1", "ineq", "tabsignes"],
"2GE": ["vect3e", "cart", "droites", "droitesinter"],
"2AN": ["lectgraph", "modaff", "affzero", "fref", "racinv", "absval"],
"2SP": ["tauxevol", "statfreq", "diagr", "stats", "quartiles", "proba", "proba2", "probcond"],
"2AP": ["algopy"],
};
ORDRE.FR = ORDRE.FR || {}; ORDRE_THEME.FR = ORDRE_THEME.FR || {};
let rk = 0;
for (const [ch, ids] of Object.entries(CHAP)) for (const id of ids) { ORDRE.FR[id] = rk++; ORDRE_THEME.FR[id] = ch; }
THEME_LABEL.FR = { "2AU": "Automatismes", "2NC": "Nombres et calculs", "2GE": "Géométrie", "2AN": "Fonctions", "2SP": "Statistiques et probabilités", "2AP": "Algorithmique et programmation" };
})(FR2NDE);

