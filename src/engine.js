// Moteur adaptatif : profil, état de chaque notion, positionnement, choix des questions, mise à jour.
// Tout reste sur l'appareil (localStorage) ; aucune donnée ne part ailleurs.

const HINTS = {
  prio: "D'abord les parenthèses, puis les puissances, puis × et :, enfin + et −.",
  rel: "Moins par moins donne plus. Et attention : −3² = −9, alors que (−3)² = 9.",
  fracadd: "Mets les fractions au même dénominateur avant d'additionner les numérateurs.",
  fracmul: "Multiplie les numérateurs entre eux et les dénominateurs entre eux. Diviser, c'est multiplier par l'inverse.",
  pct: "\\(p\\,\\%\\) de \\(N\\), c'est \\(\\frac{p}{100} \\times N\\). Une hausse de \\(p\\,\\%\\) multiplie par \\(\\left(1 + \\frac{p}{100}\\right)\\).",
  puiss: "aᵐ · aⁿ = aᵐ⁺ⁿ et (aᵐ)ⁿ = aᵐⁿ. Une puissance négative est un inverse.",
  sci: "Notation scientifique : a · 10ⁿ avec 1 ≤ a < 10. Compte de combien de rangs la virgule se déplace.",
  rac: "Cherche le plus grand carré qui divise le nombre : √72 = √(36 · 2) = 6√2.",
  valnum: "Remplace la lettre par le nombre entre parenthèses, puis respecte les priorités.",
  reduire: "Regroupe les termes de même nature : les x², les x, les nombres.",
  distrib: "Chaque terme de la première parenthèse multiplie chaque terme de la seconde.",
  idrem: "(a + b)² = a² + 2ab + b² : n'oublie pas le double produit 2ab.",
  factor: "Cherche d'abord un facteur commun, puis une identité remarquable.",
  eq1: "Fais la même opération des deux côtés pour isoler x.",
  eq2: "Un produit est nul si l'un de ses facteurs est nul : résous chaque facteur = 0.",
  prop: "Calcule d'abord pour 1 (passage à l'unité), puis multiplie.",
  vitesse: "v = d / t. Attention aux unités : 1 h = 60 min, et 1 m/s = 3,6 km/h.",
  echelle: "Longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\).",
  aires: "Triangle : b·h/2 ; trapèze : (B + b)·h/2 ; disque : π·r².",
  pyth: "Hypoténuse² = somme des carrés des deux autres côtés.",
  vol: "Prisme : base × hauteur ; pyramide et cône : base × hauteur / 3.",
  thales: "Écris les trois rapports égaux AD/AB = AE/AC = DE/BC, puis utilise les deux utiles.",
  affine: "f(x) = ax + b : a est la pente, b l'ordonnée à l'origine.",
  eq3: "Mets x en évidence, puis factorise ce qui reste.",
  eq2disc: "Δ = b² − 4ac ; si Δ > 0, x = (−b ± √Δ) / 2a ; si Δ < 0, aucune solution.",
  sys2: "Additionne ou soustrais les équations pour éliminer une inconnue, ou isole-la et remplace.",
  fimg: "Image : remplace x par le nombre. Préimage : résous f(x) = valeur.",
  f2: "Sommet : \\(x = -\\frac{b}{2a}\\), puis calcule \\(f\\) en ce point. Zéros : \\(f(x) = 0\\).",
  inter: "Les graphes se coupent là où f(x) = g(x) : mets tout d'un côté et résous.",
  angles: "L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc.",
  euclide: "Hauteur : h² = p · q. Euclide : cathète² = projection · hypoténuse.",
  trigo: "SOH CAH TOA : sin = opposé/hypoténuse, cos = adjacent/hypoténuse, tan = opposé/adjacent.",
  cart: "Distance : \\(\\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\\). Milieu : moyenne des coordonnées. Pente : \\(\\frac{\\Delta y}{\\Delta x}\\).",
  recip: "\\((f \\circ g)(x) = f(g(x))\\) : calcule d'abord \\(g\\). Réciproque : résous \\(y = f(x)\\) pour \\(x\\).",
  sinlaw: "Sinus : a / sin α = b / sin β. Cosinus : c² = a² + b² − 2ab·cos γ.",
  expo: "Écris les deux membres comme puissances de la même base, puis égale les exposants.",
  log: "\\(\\log_b(x) = y\\) signifie \\(b^y = x\\). Pour résoudre \\(b^x = c\\) : x = ln c / ln b.",
  absval: "|A| = b (b ≥ 0) donne A = b ou A = −b. Une valeur absolue n'est jamais négative.",
  ineq: "Comme une équation, mais on retourne le signe en multipliant ou divisant par un négatif.",
  trigcercle: "180° = π rad. Sur le cercle trigonométrique, le point a pour coordonnées (cos α ; sin α).",
  trigeq: "Sur [0° ; 360°[ : sin x = s donne x et 180° − x ; cos x = c donne x et 360° − x.",
  stats: "Moyenne : somme / effectif. Médiane : valeur du milieu de la série triée. Écart-type : √(moyenne des carrés des écarts).",
};
if (typeof HINTS_EXTRA !== "undefined") Object.assign(HINTS, HINTS_EXTRA);

/* 27.11 : version du format de l'état enregistré (state.v) ; 1 jusqu'au 27.11, 2 : champs de base contrôlés (Engine.upgrade). */
const STATE_V = 2;
const Store = {
  key: "5m2m.v1",
  load() { try { return JSON.parse(localStorage.getItem(this.key)) || null; } catch (e) { return null; } },
  save(s) { try { localStorage.setItem(this.key, JSON.stringify(s)); } catch (e) {} },
  clear() { try { localStorage.removeItem(this.key); } catch (e) {} },
};

const day = (d = new Date()) => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return day(d); };
const INTERVALS = [0, 1, 3, 7, 14, 30];
/* 25.11 : domaines des programmes français du collège (cycles 3 et 4), pour les profils FR. */
const FR_DOMAINS = { NC: "Nombres et calculs", OGD: "Organisation et gestion de données, fonctions", GM: "Grandeurs et mesures", EG: "Espace et géométrie", AP: "Algorithmique et programmation" };
function frDomain(id) {
  const n = NOTIONS.find((x) => x.id === id) || {}, L = n.label || "";
  if (/algorithm|programm/i.test(L)) return "AP";
  if (/diagramme|moyenne|médiane|statist|probab|proportion|pourcentage|fonction|graphique|tableau|échelle|vitesse|débit|grandeurs quotients/i.test(L)) return "OGD";
  return { no: "NC", fa: "NC", gm: "GM", es: "EG" }[n.theme] || "NC";
}
/* 09.12 : classe d'un chapitre français (clé de THEME_LABEL.FR) : collège « C6… » (6e) à « C3… » (3e), lycée « 2… », « 1… », « T… » ;
   « 2AU » (ancien chapitre « Automatismes », plus utilisé) : sans classe. */
const frYearOf = (k) => (!k || k === "2AU" ? null : k[0] === "C" ? { 6: [6, "6e"], 5: [7, "5e"], 4: [8, "4e"], 3: [9, "3e"] }[k[1]] || null : { 2: [10, "2nde"], 1: [11, "1re"], T: [12, "Tle"] }[k[0]] || null);
/* 07.12 nuit (commentaire de l'auteur suitelim-2, testeur lycée FR 2e ronde : le même calcul de suite revenait 6 à 8 fois sur 20,
   jusqu'à 5 de suite, sous deux notions et sept étiquettes) : FAMILLE DE CALCUL, commune à toutes les notions ; dans make, une famille
   vue dans les 2 dernières questions (toutes notions confondues, state.recentCalc) est évitée quand c'est possible. */
const CALC_FAM = { "arith-geo": "ag", "suite-auxiliaire": "ag", "borne-majorant": "ag", "borne-minorant": "ag", "majorant-affine": "ag", "conjecture-arithmetico": "ag",
  "heredite-geometrique": "ag", doses: "sg", balle: "sg", "point-fixe": "pfr" };
const calcFam = (q) => (q && q.ctx && /^(suitelim|recurrence|suitedef|suitegeo|suitearith|suiteslim|limsuite)/.test(String(q.code || q.id || "")) ? CALC_FAM[q.ctx] || (/^majorant-racine/.test(q.ctx) ? "pfr" : null) : null); /* 07.12 (testeur Suisse, n° 6) : contexte « balle » des projectiles (ineq2, f2trois) hors des suites */
const TARGET = { drill: -300, app: -100, defi: 80, defi4: 80, rev: -150 }; // écart visé au Mathélo (≈ 85 %, 65 %, 40 % de réussite)
/* 06.12 (décision de l'enseignant) : option « Plus de défi » des Réglages, pour tous les profils (state.profile.plusDefi).
   La cible de niveau monte d'un cran (+130 Mathélo = un niveau d'item), en plus du MA2 s'il y a lieu. Seulement la cible :
   ni tadj, ni plancher (underFloor), ni minLevel, ni struggling, ni easeNext ; préparation du test et Jour J inchangés ;
   sans l'option, rien ne bouge (même graine → même question). tests/plusdefi.html */
const PLUS_DEFI_ELO = 130;
/* 06.12 soir (coordinateur : « si ça coince, l'app redescend d'elle-même » doit être vrai) : option en pause tant que l'élève est
   en difficulté (struggling, qui inclut underFloor) ; elle reprend quand ça va mieux. */
const plusDefiElo = (st) => (st && st.profile && st.profile.plusDefi && !Engine.struggling(st) ? PLUS_DEFI_ELO : 0);
/* 26.11 (adaptivité, tools/archive/adaptivite_26-11.md ; simulation d'un testeur : élèves faibles à 39–45 % au premier essai).
   Cible de réussite propre à chaque élève : réussite au 1er essai sur ses 16 dernières réponses (8 au moins) ; sous 55 %,
   la cible baisse (tadj, en points de Mathélo) jusqu'à revenir vers 70 % ; au-dessus de 85 %, elle monte un peu. Sous
   le plancher (tadj ≤ -150 et réussite encore sous 65 %) : 2 rappels de notions anciennes par séance au plus (règle de
   remobilisation inchangée), niveau 1 permis s'il n'est pas trivial pour l'élève (au plus 350 points sous son Mathélo). */
const ADAPT = { win: 16, min: 8, low: 0.55, aim: 0.7, high: 0.85, down: 20, up: 10, lo: -300, hi: 120, floor: -150 };
/* 27.11 (n° 32) : malus de choix d'une notion de l'année précédente non demandée par le parcours, sans chapitre « en classe »
   (en centaines de points d'écart à la cible : 2 = 200 points). Réglé sur tests/_faibles.html (tools/archive/eleves_faibles_26-11.md). */
const PREV_PEN = 2;
const KIND_LABEL = { drill: "⚡ Automatisme", app: "🧩 Application", defi: "🏔️ Défi", rev: "🧠 Révision", rem: "🧱 Une base à consolider", cause: "🔎 D'où venait ton erreur" };
// Remédiation (13.11) : notions de base à reprendre quand une notion échoue deux fois de suite.
/* 11.12 (MUST 19, chemin de rattrapage de 11C05) : litelab ← tradexpr ; parenth ← rel, reduire ; factor ← + idrem, arith (mise en
   évidence = plus grand facteur commun) ; idrem ← + monomes ((3a)²) ; demoalg ← + litelab (tradalg est une notion de 1re Collège). */
/* 16.12 : une formule de l'énoncé (\\( … \\), hors simple nombre) dont la valeur est la réponse à l'arrondi près (spec.arr, finalize) */
const arrExpr = (txt, sp) => [...String(txt).matchAll(/\\\((.*?)\\\)/gs)].some((m) => m[1].split(/=|\\approx|<|>/).some((t) => {
  let e = t.replace(/\\text\{'\}/g, "").replace(/\{,\}/g, ".").replace(/\\left|\\right|\\[,;! ]/g, "").replace(/\\cdot|\\times/g, "*").replace(/\\div/g, "/").replace(/\\pi/g, "pi");
  for (let k = 0; k < 4; k++) e = e.replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)").replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/\^\{([^{}]*)\}/g, "^($1)");
  e = e.trim(); if (!e || /^[-\d.\s]+$/.test(e) || /\\/.test(e)) return false;
  try { const x = Expr.parse(e); if (Expr.vars(x).size) return false; const v = Expr.evaluate(x); return isFinite(v) && Math.abs(v - sp.value) <= sp.round * 0.6 && Math.abs(v - sp.value) > 1e-12; } catch (er) { return false; } }));
const PREREQ = { eq1: ["rel", "valnum"], eq2: ["factor", "eq1"], eq2disc: ["eq2fact", "rel"], eq2fact: ["factor"], fracadd: ["fracsimp", "arith"], fracmul: ["fracsimp"],
  fracops: ["fracadd", "fracmul", "rel"], pyth: ["carres", "rac"], pythfig: ["pyth"], pythrec: ["pyth"], thales: ["prop"], affine: ["valnum", "rel"], factor: ["distrib", "idrem", "arith"],
  idrem: ["distrib", "monomes"], sys2: ["eq1"], trigo: ["prop"], pct: ["prop"], pctvar: ["pct"], ineq: ["eq1"], domaine: ["eq1"], f2: ["eq2"], probeq: ["eq1"], eqfrac: ["fracadd", "eq1"],
  reduire: ["rel"], distrib: ["rel"], sci: ["puiss"], scicalc: ["sci"], monomes: ["puiss"], racenc: ["rac"], valnum: ["prio", "rel"], rel: ["prio"], fracsimp: ["arith"],
  sysineq: ["ineq"], ineqfrac: ["ineq"], eqirr: ["eq2disc"], absval: ["eq1"], trinfact: ["eq2disc"], vol: ["aire2"], echelle: ["prop"],
  // 23.11 : dérivation (3e Collège, src/ch3c_ana.js)
  tauxvar: ["fimg"], nbderive: ["tauxvar"], derivref: ["puiss"], derivregles: ["derivref"], derivprodquot: ["derivregles"], derivcomp: ["derivregles", "compo"],
  tangente: ["nbderive", "droites"], variations: ["derivregles", "ineq2"], optimderiv: ["variations"],
  // 24.11 (agent niv2c) : inéquations polynomiales, 2e Collège (src/ch2c.js)
  ineqpoly: ["polyfact", "ineqfrac"],
  // 24.11 (agent c3geo) : géométrie vectorielle de l'espace, 3e Collège (src/ch3c_geo.js)
  vect3d: ["vecteurs"], colin: ["vect3d"], droite3d: ["vect3d"], plans: ["droite3d"], posrel: ["plans"], pscal3d: ["vect3d"], distances: ["pscal3d", "plans"], sphere: ["plans", "pscal3d"],
  // 24.11 soir : limites, asymptotes, continuité, dérivée seconde, étude, combinatoire, probabilités (3e Collège, src/ch3c_ana.js)
  limites: ["fracrat", "factor"], limitinf: ["limites"], asymptotes: ["limitinf", "fracrat"], continuite: ["limites", "morceaux"],
  derivseconde: ["derivregles"], etudefct: ["variations", "asymptotes"], combi: ["denombr"], probaxiomes: ["proba"], probarbre: ["probaxiomes"],
  // 24.11 : 4e Collège (src/ch4c_ana.js) : intégration, ln et exp, probabilités 2
  primitives: ["derivregles"], integrale: ["primitives"], aireint: ["integrale"], volrev: ["integrale"], lnexp: ["log", "derivcomp"], croissance: ["expo", "log"],
  condbayes: ["proba"], varalea: ["proba"], binomiale: ["varalea"],
  // 25.11 (agent col34) : 3e–4e Collège complétées (derivth, pvect ; syslin, bases, bayes ; MA2 : complexes, suites et séries)
  derivth: ["continuite", "nbderive"], pvect: ["pscal3d"], syslin: ["matrices"], bases: ["matrices", "vect3d"], bayes: ["condbayes"],
  // 25.11 (agent trous) : derniers savoir-faire calculables (src/ch4c_trous.js, ch1c_trous.js, ch11_rep3d.js, fr_trous.js)
  geoesp: ["pythfig", "trigo"], densite: ["integrale", "varalea"], approxnorm: ["binomiale", "normale"], graphefct: ["fimg"], ineqgraph: ["ineqpoly", "inter"],
  // 26.11 (agent perco) : items du PER encore sans question (src/perco.js)
  isom: ["symetries"], ensco: ["relrep", "fracconv"], numer: ["decread"], fctlec: ["repere", "proptab"], litconv: ["valnum", "distrib"],
  // 09.12 (/contenu) : 11e, chapitre 5 (fin de src/ch11_litt.js : 11FA2.01, .04, .05)
  litecr: ["monomes", "rel"], litinterp: ["litelab", "valnum"], litequiv: ["valnum", "distrib"],
  repere3d: ["pythfig", "vol"], cercle6: ["disque"], bissec6: ["angtri"], filtre6: ["diagr"], tabform5: ["valnum"], hauteurs5: ["aire1"],
  cplxalg: ["eq2disc"], cplxtrig: ["cplxalg", "trigexact"], cplxeq: ["cplxtrig", "eq2disc"], suitegeom: ["expo", "log"], serie: ["suitegeom", "limitinf"],
  intparties: ["integrale", "derivprodquot"], intsubst: ["integrale", "derivcomp"], etudelnexp: ["lnexp", "variations"], eqdiff: ["croissance", "primitives"],
  // 24.11 (agent niv1c) : 1re Collège, chapitre Argumenter (src/ch1c_arg.js) ; divcrit et tradexpr deviennent des prérequis
  tradalg: ["tradexpr", "valnum"], contrex: ["divcrit", "premiers"], demoalg: ["tradalg", "litelab", "distrib"], implication: ["contrex", "divcrit"], ratden: ["rac", "idrem"], racprop: ["rac"], fracper: ["fracops"],
  // 24.11 : MP 3e (src/ch_mp3.js) et MP 4e (src/ch_mp4.js)
  eqabs: ["eq1"], eqbic: ["eq2disc"], eqirrmp: ["eq2disc"], eqratmp: ["fracrat", "eq2disc"], puisrat: ["puiss", "rac"], logdef: ["puiss"], logprop: ["logdef"],
  eqexp: ["logdef"], eqlog: ["logprop"], croissexp: ["eqexp"], volmp: ["pyth"], similmp: ["volmp"],
  coordmp: ["pyth"], vectmp: ["coordmp"], scalmp: ["vectmp"], droiteparam: ["vectmp"], ineqmp: ["eq1", "eq2disc"], fctmp: ["fimg"], polymp: ["factor", "eq2disc"],
  sinusmp: ["trigfn"], explogfn: ["eqexp", "logdef"],
  // 24.11 (chantier G, agent greste) : MP 4e (projection, position de droites, fonctions rationnelles) ; 4e Collège (algèbre linéaire, loi normale)
  projmp: ["scalmp"], pvectmp: ["scalmp"], posdroites: ["droiteparam"], fratmp: ["fracrat", "ineqmp"], matrices: ["sys2"], translin: ["matrices"], appllin: ["translin"], normale: ["varalea", "statdesc"], statdesc: ["varalea"], stats: ["diagr"], quartiles: ["diagr"], litelab: ["tradexpr"], parenth: ["rel", "reduire"]};
// 24.11 (audit de niveau 1re Collège, tools/niveau_1c.md) : notions du CO dont le niveau 1 est trop facile au Collège (voir make).
const UPC = ["demoalg", /* 29.11 (enseignant : « en 1re c'est une reprise mais avec un niveau de questions plus fort ») */ "droitesinter", /* 25.11 : N1 donnait la réponse dans l énoncé en 2e Collège */ "arith", "rel", "fracops", "puiss", "sci", "racprop", "tabval", "eq1", "eqfrac", "formule", "probeq", "affine", "ineq", "sysprob",
  "reduire", "monomes", "parenth", "distrib", "idrem", "factor", "eq2", "simil", "thales", "pyth", "pythfig", "pythrec", "geocomb", "angles", "angtri", "cercthales"];
const UPC_MIN = { fracper: 3 };
/* 25.11 (audit de niveau 9e–10e, tools/niveau_910.md ; plans de cheminement CO 2026-27) : formes d'une année supérieure
   qui se glissaient dans les notions de 9e et de 10e. Au tirage (Engine.make, sujets, QCM), une question dont le contexte
   (q.ctx), l'énoncé (RegExp) ou la réponse (fonction) est listé ici pour la classe est refaite ; les autres classes
   (11e, Collège, MP) ne changent pas. */
const HORS_MA1 = { asymptotes: [/oblique/i], etudefct: [/oblique/i] };
/* 06.12 (enseignant : « le niveau avancé se différencie TOUJOURS du niveau de base ») : profil MA2 du Collège (1re–4e, niv « R »).
   Sans choix (anciens profils) ou MA1 : rien ne change. MA2 : formes réservées (VARX f.ma2, modelées sur les épreuves 1MA2 / 2MA2),
   cible de niveau relevée de MA2_ELO (plus de niveau 3 à Mathélo égal), Jour J au niveau 3 d'abord (src/qcm.js). */
const isMA2 = (p) => !!(p && p.system === "CH" && p.track !== "mp" && p.grade >= 12 && p.niv === "R");
const MA2_ELO = 65;
/* 26.11 (agent trousmp, objectif S2.GE.02 du plan d'études MP) : filière MP, formes d'une notion partagée avec le Collège
   qui sortent du cours de MP 1re (Chap04 : définitions, points de concours, G aux 2/3, triangle isocèle) : la formule du
   rayon du cercle inscrit r = (a + b − c)/2 et l'angle BHC à l'orthocentre (quadrilatère à deux angles droits). Par ctx. */
const HORS_MP = { droitesrem: ["inscrit", "orthocentre"] };
/* 04.12 (audit « élève qui se trompe beaucoup », tools/archive/contenu_robustesse_04-12.md ; enseignant : « parfois [l'aide]
   semble déconnectée du problème ») : l'indice d'une question sans indice propre est celui de la NOTION, écrit pour toutes ses
   formes (cercle de Thalès : « … La tangente est perpendiculaire au rayon » sous une question sans tangente ; racines :
   « Racine cubique : ∛(−8) = −2 » sous un quotient de racines carrées). hintFit garde les phrases de cet indice qui
   parlent de la question : une phrase qui cite une forme (marqueur, 1re expression) absente de l'énoncé, du pas à pas et
   du corrigé (2e expression) est retirée ; si aucune ne reste, l'indice est gardé tel quel. Même table dans
   tests/questions.html#section=retours (contrôle permanent). */
const HINT_MARKERS = [
  [/tangente/i, /tangent/i],
  [/cubique|∛|\bcubes?\b/i, /sqrt\[3\]|cubique|\bcubes?\b|\^\{?3\b|³|∛|volume/i],
  [/\bmilieu/i, /milieu/i],
  [/angle au centre/i, /centre/i],
  [/correspondants|alternes/i, /parallèle|∥|\\parallel|correspondant|alterne/i],
  [/opposés par le sommet/i, /sommet|sécantes|se coupent|se croisent|opposé/i],
  [/période de \d|période :/i, /période|périodique|\\overline|\\ldots|…|\.\.\./i],
  [/√\(a \+ b\)/, /(sqrt|√)[\s\S]*\+|\+[\s\S]*(sqrt|√)/],
  [/romain|IV = 4/i, /romain|\b[IVXLCDM]{2,}\b/],
  [/poignées de main|pour des paires/i, /poignée|paire|match|rencontre|diagonale|segment|duo|binôme|deux à deux/i],
  [/au moins un/i, /au moins/i],
  [/heures décimales|1 h 45/i, /\bh\b|\bmin\b|minute|heure|durée/i],
  [/1 L = |\bcL\b|litre/i, /\bL\b|litre|\bcL\b|\bdL\b|\bmL\b|contenance|capacité/i],
  [/boule : V|sphère : A/i, /boule|sphère|bille|ballon|globe|balle/i],
  [/pyramide et cône :/i, /pyramide|cône|cornet/i],
  [/pour revenir au départ/i, /avant|initial|départ|ancien|d'origine/i],
  [/variations successives/i, /puis|successi|deux hausses|deux baisses|ensuite|chaque année|ans\b|années/i],
  [/exposant négatif/i, /\^\{?[-−]|exposant négatif|inverse/i],
  [/pour une préimage|antécédent/i, /antécédent|préimage|pour quel|quelle valeur de/i],
  [/masse volumique|ρ/i, /masse volumique|densité|ρ|kg\/|g\/cm/i],
  [/débit/i, /débit|par minute|par seconde|par heure|L\/min|\/h\b|\/s\b|robinet|pompe|remplir|vider/i],
  [/km\/h → m\/s|3,6/i, /km\/h|m\/s/i],
  [/pour cent = sur 100/i, /%|pour ?cent/i],
  [/agrandissement de rapport/i, /multipli|agrandi|réduction|rapport|échelle/i],
  [/racines semblables|on additionne seulement/i, /\+|somme|−|-/],
  /* 05.12 (retours étendus à 9e, 10e, 2e Collège, 4e et 3e françaises) */
  [/centre de gravité/i, /gravité|médiane/i],
  [/cercle circonscrit/i, /circonscrit/i],
  [/\bPente\b/, /pente|coefficient directeur|tangente|Δ|droite/i],
  [/^Distance :/, /distance|longueur|périmètre|rayon|cercle/i],
  [/diagonales qui se coupent|diagonales d'un|diagonales sont/i, /diagonale/i],
];
function hintFit(h, q) {
  if (typeof h !== "string" || !q) return h;
  const parts = h.split(/(?<=[.?!])\s+/);
  if (parts.length < 2) return h;
  const ctx = [q.q, q.sol, ...((q.guide || []).map((g) => g.ask)), ...((q.parts || []).map((p) => p.label))].join(" ");
  const keep = parts.filter((s) => HINT_MARKERS.every(([m, need]) => !m.test(s) || need.test(ctx)));
  return keep.length ? keep.join(" ") : h;
}
/* 05.12 (revue des élèves Claude du 05.12, n° 6, et reste de l'audit du 04.12 : « une phrase par variante ») : indice PROPRE À LA
   FORME posée, choisi par son ctx (1re expression régulière qui convient), pour les notions dont l'indice général couvre plusieurs
   formes (relatifs, probabilités, critères de divisibilité…). Priorité : indice écrit dans la question > HINT_VAR > hintFit(HINTS).
   Une phrase de méthode, jamais la réponse ; les mêmes ctx servent en 9e, 10e, 11e, au Collège et en France. */
const HINT_VAR = {
  /* 14.12 (lecteur critique 14 ch5, q-probaxiomes-1-1) : l'indice général « Équiprobabilité : cas favorables ÷ cas possibles » menait au piège 1/6 pour un dé truqué */
  probaxiomes: [[/^de-truque/, "Les faces ne sont pas équiprobables : appelle p la probabilité d'une face ordinaire, exprime les autres avec p, puis utilise que la somme des six probabilités vaut 1."]],
  /* 07.12 nuit (testeur FR ronde 6, n° 8 : indice général hors sujet pour ces formes) */
  eqfrac: [[/^diviser$/, "Divise les deux membres par le nombre devant la parenthèse, puis isole x."]],
  relrep: [[/^v27-rel-(gauche|alti)$/, "Sur la droite graduée, la distance entre deux nombres est le plus grand moins le plus petit ; à gauche, on soustrait."],
    [/^v27-rel-plongeurs$/, "Calcule d'abord la distance entre les deux nombres (le plus grand moins le plus petit), puis prends-en la moitié."],
    [/^v27-rel-tiers$/, "Calcule la longueur du segment (le plus grand moins le plus petit), divise-la en parts égales, puis pars de l'extrémité gauche."],
    [/^v27-(entre|voisin)$/, "Place les nombres sur une droite graduée et compte les entiers ; « strictement » exclut les bornes."]],
  /* 06.12 soir (/contenu, contrôle « rappel et indice adaptés à la technique », tools/archive/contenu_rappels_06-12.md) : indice général hors sujet pour ces formes */
  tabval: [[/^(lineaire-tableau|situation-coef|expr-tableau|pourcent)$/, "Linéaire : \\(a = f(x) \\div x\\), le même quotient dans tout le tableau. Affine : \\(a\\) = différence des images ÷ différence des \\(x\\), et \\(b = f(0)\\)."],
    [/^(antecedent|deux-antecedents|antecedent-hors)$/, "Le nombre \\(x\\) qui a pour image \\(k\\) vérifie \\(f(x) = k\\) : résous cette équation."]],
  fctlec: [[/^type-(graphe|tableau)$/, "Droite par l'origine : linéaire ; autre droite : affine ; horizontale : constante ; parabole : quadratique."]],
  affine: [[/^(antecedent|f-sup-g-droites)$/, "Le nombre qui a pour image \\(k\\) : résous \\(ax + b = k\\). Comparer \\(f(x)\\) et \\(g(x)\\) : résous l'inéquation \\(f(x) \\le g(x)\\)."], [/^(coef-expr|type-fonction)$/, "Écris \\(f(x) = ax + b\\) : la pente est le coefficient de \\(x\\), avec son signe ; \\(b\\) est le terme constant."]],
  sci: [[/^(produit|somme|quotient|calc-carre)$/, "Nombres devant ensemble, puissances de 10 ensemble (on additionne ou on soustrait les exposants) ; pour une somme, d'abord le même exposant."], [/^(mg|nm|um|km6|dist-km|conv-vitesse)$/, "Écris le préfixe en puissance de 10 (milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, kilo = 10³), puis remets le nombre devant entre 1 et 10."], [/^(cm2|km2|mm2)$/, "Unité d'aire : la puissance de 10 du préfixe est élevée au carré (1 cm² = 10⁻⁴ m²)."], [/^(km3|cm3|dm3)$/, "Unité de volume : la puissance de 10 du préfixe est élevée au cube (1 cm³ = 10⁻⁶ m³)."]],
  vitesse: [[/-(ar|2t)$/, "Vitesse moyenne = distance totale ÷ durée totale, pas la moyenne des vitesses : calcule d'abord la durée de chaque partie."]],
  eq1: [[/^(cas-zero|cas-aucune|cas-tous|impossible|indeterminee|cas-identite)$/, "Si les \\(x\\) disparaissent : égalité fausse → aucune solution ; égalité vraie → tous les nombres."],
    [/^(carres1|carres-elimines|carres-simples|carres-deux|identites|carre-mots)$/, "Développe chaque membre : les \\(x^2\\) des deux côtés s'éliminent, il reste une équation du premier degré."]],
  fracadd: [[/^(jardin|budget|pied|manquant|manquant-neg)$/, "Le tout vaut 1 : additionne les fractions connues, puis calcule 1 moins cette somme."]],
  rel: [
    [/^addition$/, "Même signe : on additionne les distances à zéro et on garde le signe ; signes contraires : on les soustrait, et le résultat prend le signe du nombre le plus éloigné de zéro."],
    [/^temperature$/, "Une hausse s'ajoute, une baisse se soustrait : avance ou recule sur l'axe des nombres, en passant par zéro."],
    [/^moins-negatif$/, "Soustraire un nombre, c'est ajouter son opposé : a − (−b) = a + b."],
    [/^(suite|dec-somme)$/, "Remplace chaque soustraction par l'addition de l'opposé, puis regroupe les positifs d'un côté et les négatifs de l'autre."],
    [/^moyenne$/, "Additionne toutes les valeurs avec leur signe, puis divise par le nombre de valeurs."],
    [/^(produit|division|prod-signes|dec-rel|dec-produit|dec-division2?|signe-produit)$/, "Même signe : produit (ou quotient) positif ; signes contraires : négatif. Avec plusieurs facteurs, compte les signes −."],
    [/^gauche-droite$/, "· et : ont la même priorité : on calcule de gauche à droite, avec la règle des signes."],
    [/^fraction-rel$/, "Calcule séparément le numérateur et le dénominateur, puis divise avec la règle des signes."],
    [/^(priorite|eval-prio|crochets|imbrique)$/, "D'abord l'intérieur des parenthèses (des plus intérieures aux crochets), puis · et :, enfin + et − ; garde le signe de chaque nombre."],
    [/^puiss/, "\\((-a)^2\\) : l'exposant porte sur \\(-a\\) ; \\(-a^2\\) : seulement sur \\(a\\), le − reste devant. Exposant pair : positif ; impair : le signe reste."],
    [/^valeur-/, "Remplace chaque lettre par sa valeur entre parenthèses, puis respecte les priorités : puissances, puis · et :, puis + et −."],
    [/^placer-par$/, "Essaie les placements possibles des parenthèses et recalcule chaque fois en respectant les priorités."],
  ],
  proba: [
    [/^(ampoules|tombola)$/, "Combien de cas réalisent l'événement demandé ? Divise par le nombre total de cas (ou utilise 1 − P du contraire)."],
    [/^(contraire4|somme-un|osselet)$/, "Les probabilités de toutes les issues possibles ont pour somme 1."],
    [/^(de-|cartes$|mot$|issues$|urne$|vocab)/, "Compte les cas favorables, puis divise par le nombre de cas possibles (tous équiprobables)."],
    [/^cible$/, "Probabilité d'atteindre une zone = aire de la zone ÷ aire totale de la cible."],
    [/^(frequence|freq-|estimer)/, "Fréquence = nombre de fois où l'événement s'est produit ÷ nombre d'essais ; sur beaucoup d'essais, elle se rapproche de la probabilité."],
    [/^(vrai-faux|echelle-proba)/, "Une probabilité est entre 0 (impossible) et 1 (certain) ; ½ : une chance sur deux."],
    [/^au-moins/, "« Au moins un » : calcule plutôt la probabilité de l'événement contraire (« aucun »), puis fais 1 − P."],
    [/^(somme|produit)$/, "Deux dés : 36 issues équiprobables ; compte dans le tableau les cases qui conviennent."],
    [/^(pieces|deux-enfants)$/, "Fais l'arbre (2 branches à chaque étage) : toutes les issues sont équiprobables ; compte celles qui conviennent."],
    [/^(remise|urne-remise|nombres-proba)$/, "Avec remise, le 2e tirage se fait dans les mêmes conditions que le 1er : on multiplie les probabilités le long d'un chemin de l'arbre."],
    /* 14.12 (lecteur critique 11e ch12, q-proba-2-1) : le 1er tirage est CONNU → on ne multiplie pas (l'indice général poussait dans le piège) */
    [/^sans-remise-2e$/, "Sans remise, il reste une boule de moins au 2e tirage. Si le résultat du 1er tirage est déjà connu, on lit seulement la branche du 2e tirage qui en part."],
    [/^sans-remise/, "Sans remise, il reste une boule de moins au 2e tirage : on multiplie les probabilités le long du chemin."],
    [/^meme-couleur$/, "Plusieurs chemins réalisent l'événement : calcule chacun (produit le long du chemin), puis additionne."],
    [/^(tableau|venn|defauts)/, "Lis l'effectif (ou le pourcentage) de l'événement, puis divise par le total ; avec « ou », ne compte pas deux fois ceux qui sont dans les deux."],
    [/^urne-ajout$/, "Écris la nouvelle probabilité avec l'inconnue (au total aussi), puis résous l'équation."],
    [/^strategie$/, "Calcule la probabilité de réussir avec chaque choix, puis compare."],
  ],
  divcrit: [
    [/-3$/, "Par 3 : la somme des chiffres doit être un multiple de 3."],
    [/-9$/, "Par 9 : la somme des chiffres doit être un multiple de 9."],
    [/-6$/, "Par 6 : il faut être pair (divisible par 2) et divisible par 3 (somme des chiffres)."],
    [/-4$/, "Par 4 : regarde seulement le nombre formé par les deux derniers chiffres."],
    [/-25$/, "Par 25 : le nombre se termine par 00, 25, 50 ou 75."],
    [/^compte-15$/, "Par 3 et par 5 : il se termine par 0 ou 5, et la somme de ses chiffres est un multiple de 3."],
    [/^(plus-petit|compte-intervalle)/, "Divisible par des nombres premiers entre eux = divisible par leur produit : cherche les multiples de ce produit."],
    [/^conjonction$/, "Ils repartent ensemble après une durée multiple des deux périodes : cherche le plus petit multiple commun."],
    [/^engrenage$/, "Les dents marquées se retrouvent après un nombre de dents multiple des deux nombres de dents : cherche le plus petit multiple commun."],
  ],
  racprop: [
    [/^(simplifier|extraire-grand)$/, "Cherche le plus grand carré parfait qui divise le nombre sous la racine : \\(\\sqrt{a^2 \\cdot b} = a\\sqrt{b}\\)."],
    [/^extraire-cubique/, "Cherche le plus grand cube parfait qui divise le nombre : \\(\\sqrt[3]{a^3 \\cdot b} = a\\sqrt[3]{b}\\) (le signe reste)."],
    [/^encadrer-cubique/, "Cherche les deux cubes d'entiers consécutifs qui entourent le nombre (10³ = 1 000, 20³ = 8 000…) ; s'il est négatif, encadre son opposé puis remets le signe : l'ordre s'inverse."], /* 06.12 : commentaires de l'auteur (encadrer ≠ propriétés) */
    [/^somme/, "Simplifie chaque racine, puis additionne seulement les racines semblables (même nombre sous la racine)."],
    [/^(produit-radicaux|produit-cubique|quotient|quotient-radicaux|prod-quot)$/, "\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\) et \\(\\sqrt{a} \\div \\sqrt{b} = \\sqrt{a \\div b}\\) : regroupe sous une seule racine, puis simplifie."],
    [/^carre-radical$/, "\\((a \\sqrt{b})^2 = a^2 \\cdot b\\)."],
    [/^(carree-cubique|racine-cubique-neg)$/, "Racine carrée : le nombre positif dont le carré vaut le nombre ; racine cubique : le nombre dont le cube vaut le nombre (elle garde le signe)."],
    [/^(dev-carre2?|produit-somme|aire-conj)$/, "Développe comme avec des lettres (identités remarquables), en sachant que \\((\\sqrt{a})^2 = a\\)."],
    [/^(diag-carre|hauteur)$/, "Pythagore donne le carré de la longueur ; écris ensuite sa racine sous la forme \\(a\\sqrt{b}\\)."],
  ],
  rac: [
    [/^(carre-parfait|racine-decimal)$/, "Cherche le nombre positif dont le carré donne le nombre sous la racine."],
    [/^racine-fraction$/, "\\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\) : prends la racine du numérateur et celle du dénominateur."],
    [/^(racine-cubique|arete-)/, "Racine cubique : quel nombre, multiplié trois fois par lui-même, donne ce nombre ? (Volume d'un cube = arête³.)"],
    [/^(carrelage|jardin|terrain|arrondi-mm)$/, "L'aire d'un carré est côté² : le côté est la racine carrée de l'aire."],
    [/^perimetre-/, "Le côté est la racine carrée de l'aire (dans la bonne unité) ; le périmètre vaut 4 côtés."],
    [/^cube-aire$/, "L'arête est la racine cubique du volume ; l'aire totale compte 6 faces carrées."],
    [/^(deux-carres|meme-aire)/, "Calcule d'abord l'aire du carré cherché, puis prends sa racine carrée."],
    [/^encadrer$/, "Cherche les deux carrés parfaits consécutifs qui encadrent le nombre."],
    [/^erreur$/, "\\(\\sqrt{a + b}\\) n'est pas \\(\\sqrt{a} + \\sqrt{b}\\) : calcule d'abord sous la racine."],
    [/^rac-calc$/, "Touche √ de la calculatrice, puis arrondis au centième."],
  ],
  carres: [
    [/^(carre|cube-dec)$/, "Le carré d'un nombre, c'est ce nombre multiplié par lui-même ; un décimal au carré a deux fois plus de décimales."],
    [/^(racine|carre-3chiffres|def-racine|aire|chaises|potager)$/, "Cherche le nombre positif dont le carré vaut ce nombre (pense aux carrés de 1 à 20)."],
    [/^decimal/, "La racine carrée d'un décimal a deux fois moins de décimales que lui."],
    [/^cube$/, "Racine cubique : quel nombre, multiplié trois fois par lui-même, donne ce nombre ?"],
    [/^cube-/, "L'arête est la racine cubique du volume ; l'aire totale compte 6 faces carrées."],
    [/^(somme-carres|racine-somme)$/, "Calcule d'abord sous la racine (les carrés, puis leur somme), et seulement ensuite la racine."],
    [/^(encadrer|carre-parfait)$/, "Liste les carrés parfaits voisins et compare."],
    [/^perim-carre$/, "Le côté est la racine carrée de l'aire ; le périmètre vaut 4 côtés."],
  ],
  angles: [
    /* 12.12 (lecteur critique 11e ch. 7, n° 8) : un indice par forme ; 12.12 (enseignant) : pas de nom « co-intérieurs » (hors théorie de 11e), la situation est décrite */
    [/^para-triangle$/, "h ∥ (BC) : en A, l'angle entre h et [AB] est alterne-interne avec l'angle ABC. Les trois angles en A forment un angle plat."],
    [/^chaine-cercle$/, "OA = OB = OC (rayons) : les triangles AOB et BOC sont isocèles. L'angle au centre BOC vaut le double de l'angle inscrit BAC."],
    [/^(alternes|co-internes|correspondants|alternes-externes|deux-etapes|equation(?!-cercle)|paralleles-ou-non|chaine-proprietes|para-)/, "Avec deux parallèles : angles correspondants et alternes-internes égaux ; deux angles entre les parallèles, du même côté de la sécante, supplémentaires (180°)."],
    [/^(plat|plat-trois|adjacent)$/, "Des angles adjacents qui forment un angle plat ont pour somme 180°."],
    [/^oppose$/, "Deux angles opposés par le sommet sont égaux."],
    [/^propriete$/, "Regarde la position des deux angles : un sommet commun ? un côté commun ? forment-ils ensemble un angle plat ?"],
    [/^tri-exterieur$/, "L'angle extérieur et l'angle intérieur voisin forment un angle plat ; la somme des angles du triangle vaut 180°."],
    [/^(iso-rayons|isocele|inscrit-base|iso-bissectrice)$/, "Deux rayons sont égaux : le triangle est isocèle, ses angles à la base sont égaux ; la somme des angles vaut 180°."],
    [/^(centre|inscrit|inscrit-obtus|meme-arc|meme-arc-tri|quadri-inscrit|chaine-cercle|chaine-diametre|equation-cercle|e91)$/, "Un angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc ; deux angles inscrits sur le même arc sont égaux."],
  ],
  cercthales: [ /* 12.12 (lecteur critique 11e ch. 7, n° 8) : un indice par forme */
    [/^thales-sommet$/, "Le diamètre est l'hypoténuse : l'angle droit est au sommet en face du diamètre."],
    [/^(cote|aire)$/, "C est sur le cercle de diamètre [AB] : angle droit en C. Pythagore, avec [AB] comme hypoténuse : BC² = AB² − AC²."],
    [/^angle$/, "L'angle en C est droit (cercle de Thalès) : les deux autres angles ont pour somme 90°."],
    [/^decoupe$/, "L'angle ACB est droit (cercle de Thalès) ; le rayon [OC] le coupe en deux parties."],
    [/^sur-cercle$/, "C est sur le cercle de diamètre [AB] seulement si l'angle en C est droit : compare AC² + BC² et AB²."],
    [/^long-cercle$/, "Pour que C soit sur le cercle, l'angle droit doit être en C : [AB] est l'hypoténuse, BC² = AB² − AC²."],
    [/^rayon-circ$/, "Le centre du cercle circonscrit d'un triangle rectangle est le milieu de l'hypoténuse : calcule d'abord l'hypoténuse (Pythagore)."],
  ],
  volcone: [
    [/^pyr-apotheme$/, "La hauteur SO n'est pas donnée : calcule-la avec Pythagore dans le triangle SOM (OM = demi-côté), puis V = ⅓ · aire de la base · hauteur."],
    [/^(pyr|pyrrect|pyrcube)$/, "Pyramide : V = ⅓ · aire de la base · hauteur."],
    [/^(cone|cornet|erreur|cone-approx)$/, "Cône : \\(V = \\frac{1}{3} \\cdot \\pi r^2 \\cdot h\\), avec \\(r\\) le rayon (la moitié du diamètre)."],
    [/^(conegen|rayon-depuis-g|generatrice)$/, "Rayon, hauteur et génératrice forment un triangle rectangle (la génératrice est l'hypoténuse) : Pythagore."],
    [/^(boule|demiboule|boule-diam)$/, "Boule : \\(V = \\frac{4}{3} \\pi r^3\\), avec \\(r\\) le rayon (la moitié du diamètre)."],
    [/^sphere$/, "Sphère (la surface) : \\(A = 4 \\pi r^2\\)."],
    [/^sphere-aire-vol/, "De l'aire 4 π r², retrouve r ; puis V = ⁴⁄₃ π r³."],
    [/(-k|^agrand-.*|^cube|^boule3)$/, "Agrandissement de rapport \\(k\\) : longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\)."],
    [/^(revolution|revol-diametre|coupe-axiale|sphere-boule)$/, "Imagine la figure qui tourne autour de l'axe : le côté sur l'axe devient la hauteur, l'autre côté le rayon."],
    [/^section-distance$/, "Le rayon de la boule, le rayon de la section et la distance au centre forment un triangle rectangle : Pythagore."],
  ],
  puiss: [
    [/^(prod|pp|quot|quot-inv|quotneg|dix|mix|expo-relatifs|base-commune|dix-produit|manquant|egales-puiss|ecrire-p3|ecrire-puiss)$/, "Même base : produit → on additionne les exposants ; quotient → on les soustrait ; puissance d'une puissance → on les multiplie."],
    [/^(negexp|fracneg|sommeneg|inverse-somme|p10dec|dixneg|ecrire-inv)$/, "Exposant négatif : \\(a^{-n} = \\frac{1}{a^n}\\) (l'inverse) ; pour une fraction, on la retourne."],
    [/^signe$/, "Exposant impair : le signe − reste ; exposant pair : le résultat est positif."],
    [/^(astuce|decomp|dix-mix)$/, "Regroupe les facteurs de même exposant : \\(a^n \\cdot b^n = (a \\cdot b)^n\\) ; cherche des produits qui donnent 10, ou une puissance de 10."],
    [/^lettres/, "Traite chaque lettre séparément : additionne, soustrais ou multiplie ses exposants."],
    [/^(mise-en-evidence|somme-egale)$/, "Des puissances qui s'additionnent : mets en évidence la plus petite (\\(a^n + a^n + a^n = 3 \\cdot a^n\\))."],
    [/^puiss-frac$/, "\\(\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}\\)."],
    [/^cmp10$/, "Compare d'abord les puissances de 10, puis les nombres devant."],
  ],
  pctvar: [
    [/^(hausse|quotidien)$/, "Augmenter de \\(t\\,\\%\\) : multiplier par \\(1 + \\frac{t}{100}\\)."],
    [/^baisse$/, "Diminuer de \\(t\\,\\%\\) : multiplier par \\(1 - \\frac{t}{100}\\)."],
    [/^(coefficient|coef-taux)$/, "Augmenter de \\(t\\) % = multiplier par \\(1 + \\frac{t}{100}\\) ; diminuer de \\(t\\) % = multiplier par \\(1 - \\frac{t}{100}\\)."],
    [/^(avant-|tva-ht)/, "Pour retrouver la valeur de départ, on divise par le coefficient (on ne retire pas le même pourcentage)."],
    [/^(successives|erreur|retour|depart2)$/, "Variations successives : la 2e porte sur la nouvelle valeur ; on multiplie les coefficients."],
    [/^(taux|affaire)$/, "Taux de variation = (nouvelle valeur − ancienne) ÷ ancienne, en %."],
    [/^tva-tva$/, "Prix TVA comprise = prix hors TVA · (1 + taux) : trouve d'abord le prix hors TVA."],
  ],
  fracconv: [
    [/^(f2d3?|mixte-dec)$/, "Fraction → décimal : divise le numérateur par le dénominateur (ou amène le dénominateur à 10, 100, 1000…)."],
    [/^(d2f|p2f)$/, "Décimal ou pourcentage → fraction : sur 10, 100, 1000… (\\(t\\,\\% = \\frac{t}{100}\\)), puis simplifie."],
    [/^(p2d|f2p3?)$/, "Pour cent = sur 100."],
    [/^(per1|permixte|per-pct|per-quot)$/, "Période d'un chiffre : sur 9 ; de deux chiffres : sur 99. Écris d'abord chaque nombre en fraction."],
    [/^compare3?$/, "Écris tous les nombres sous la même forme (décimale), puis compare."],
    [/^(pct-de|pdefrac|pct-dec)$/, "\\(t\\,\\%\\) de \\(a\\) \\(= \\frac{t}{100} \\cdot a\\) : écris le pourcentage en fraction, puis calcule."],
    [/^(sport|test)$/, "Pourcentage = part ÷ total · 100."],
    [/^soldes$/, "Deux baisses successives : multiplie les coefficients (la 2e porte sur le nouveau prix)."],
    [/^partie-entiere$/, "Divise : le quotient entier est la partie entière, le reste est le numérateur."],
  ],
  simil: [
    [/^(aire|kdepuisaire|aire-perimetre|erreur|aire-volume|maquette|aire-retour)$/, "Agrandissement de rapport \\(k\\) : longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\)."],
    [/^(cote|rapport|perimetre|carte|simi-rapport|semblables-oui-non)$/, "Le rapport est longueur image ÷ longueur de départ, pour deux côtés homologues (qui se correspondent) ; toutes les longueurs sont multipliées par ce rapport."],
    [/^composee/, "Des homothéties de même centre qui se suivent : on multiplie leurs rapports."],
    [/^(image-origine|image-antecedent|hom-neg|hom-centre|hom-repere|hom-trouve-centre|centre-calc)$/, "Avec des coordonnées : le vecteur centre → image vaut k fois le vecteur centre → point."],
    [/^(distance-AA|longueur-image|hom-|homothetie|image-|rapport-|proprietes|projection-|centre-grille|simi-image)/, "Homothétie de rapport \\(k\\) : les longueurs sont multipliées par \\(|k|\\) ; \\(k > 0\\) : l'image est du même côté du centre, \\(k < 0\\) : de l'autre côté."],
  ],
  quadri: [
    [/^para-angles$/, "Dans un parallélogramme, deux angles voisins (consécutifs) ont pour somme 180°."],
    [/^nature-quadri/, "Pars du parallélogramme et ajoute les propriétés : angle droit → rectangle, côtés égaux → losange, les deux → carré."],
    [/^rect-diag/, "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu : les 4 demi-diagonales sont égales."],
    [/^para-cote/, "Dans un parallélogramme, les côtés opposés sont égaux : le périmètre compte deux fois chaque longueur."],
    [/^(plus-de|multiple)$/, "Dans un parallélogramme, deux angles voisins ont pour somme 180°."],
    [/^(diag-long|rect-diag)$/, "Les diagonales d'un rectangle sont de même longueur et se coupent en leur milieu : les 4 demi-diagonales sont égales."],
    [/^losange-diag$/, "Les diagonales d'un losange sont perpendiculaires et sont aussi les bissectrices de ses angles."],
    [/^proprietes$/, "Chaque quadrilatère particulier ajoute des propriétés à celles du parallélogramme : rectangle (diagonales de même longueur), losange (diagonales perpendiculaires), carré (les deux)."],
  ],
  polyreg: [
    [/^(centre|centre-nom|roue|n-centre)$/, "Les angles au centre d'un polygone régulier se partagent le tour complet : 360° divisés par le nombre de côtés."],
    [/^(interieur|n-interieur|possible|pavage|deduction)$/, "Découpe le polygone en triangles isocèles depuis son centre : leurs angles au sommet se partagent 360°, et l'angle entre deux côtés voisins vaut 180° moins cet angle."],
    [/^(somme|n-somme)$/, "Depuis un sommet, les diagonales découpent un polygone à n côtés en n − 2 triangles : somme des angles = (n − 2) · 180°."],
    [/^aire-apotheme$/, "Le polygone se découpe en triangles depuis le centre : chacun a pour base un côté et pour hauteur l'apothème."],
  ],
  cercletan: [
    [/^v27-cer-diam$/, "Le rayon est la moitié du diamètre : calcule d'abord la longueur AB."],
    [/^diam-r2$/, "Le centre est le milieu du diamètre [AB] ; le rayon est la moitié de AB."],
    [/^v27-cer-P$/, "Le rayon est la distance du centre au point \\(P\\) : \\(r^2 = (x_P - a)^2 + (y_P - b)^2\\)."],
    [/^(v27-cer2-axe|deux-axes)$/, "Un cercle tangent à un axe : le rayon est la distance du centre à cet axe (sa coordonnée, sans le signe)."],
    [/^tan-pts-horiz$/, "Les tangentes horizontales touchent le cercle tout en haut et tout en bas : à la verticale du centre, à un rayon de distance."],
    [/^(tan-equation|pente-tan|v27-tan-centre|v27-tan-h)$/, "La tangente en T est perpendiculaire au rayon [CT] : sa pente est l'opposée de l'inverse de la pente de CT."],
    [/^v27-cer2-deux$/, "Deux cercles tangents extérieurement : la distance entre les centres vaut la somme des rayons."],
    [/^centre-axe$/, "Le centre est à la même distance de A et de B : écris CA² = CB² avec C(x ; 0)."],
    [/^(tan-droite-h|tangent-oblique)$/, "Une droite est tangente si sa distance au centre vaut le rayon : \\(d = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}\\)."],
  ],
  expfrac: [
    [/^(puiss-simple|rac-somme|racine-vers-puiss|produit-racines2|quotient-racines4)$/, "\\(a^{1/n}\\) est la racine n-ième de a ; \\(a^{p/n} = (\\sqrt[n]{a})^p\\) ; puis les règles habituelles des exposants."],
    [/^(puiss-frac-base|puiss-negative-frac|calcul-mixte)$/, "Un exposant négatif donne l'inverse ; \\(a^{p/n} = (\\sqrt[n]{a})^p\\)."],
    [/^x-puiss/, "Élève les deux membres à l'exposant inverse (le réciproque de la fraction) pour isoler x."],
  ],
  droitesrem: [
    [/^(GM|isocele-G)$/, "Le centre de gravité est aux 2/3 de chaque médiane depuis le sommet, donc à 1/3 depuis le milieu du côté."],
    [/^(CG|mediane)$/, "Le centre de gravité est aux 2/3 de chaque médiane depuis le sommet."],
    [/^(hauteur|hauteur-angle|orthocentre)$/, "Une hauteur est perpendiculaire au côté : elle forme des triangles rectangles, où la somme des deux angles aigus vaut 90°."],
    [/^bissectrices$/, "Les bissectrices coupent les angles en deux ; dans le triangle BIC, la somme des angles vaut 180°."],
    [/^circonscrit$/, "Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse."],
    [/^(equi-inscrit|equilateral-R)$/, "Dans un triangle équilatéral, les quatre centres sont confondus : ce point est aux 2/3 de chaque hauteur depuis le sommet."],
    [/^mediatrice-pythagore$/, "Un point de la médiatrice est à égale distance de A et de B ; la médiatrice coupe [AB] en son milieu, à angle droit."],
  ],
  cart: [
    [/^(cart-n1|v27-phare|perimetre|distance-param)/, "Distance : \\(AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\\)."],
    [/^(cart-n2|v27-cart-inv)/, "Milieu : moyenne des coordonnées des extrémités."],
    [/^symetrique$/, "A et son symétrique A' sont de part et d'autre de B, à la même distance : à A, ajoute deux fois le vecteur AB."],
    [/^parallelogramme$/, "Dans le parallélogramme ABCD, le vecteur \\(\\overrightarrow{AD}\\) est égal au vecteur \\(\\overrightarrow{BC}\\) : \\(D = A + \\overrightarrow{BC}\\)."],
    [/^partage$/, "\\(\\overrightarrow{AP} = k \\cdot \\overrightarrow{AB}\\) : ajoute à A la fraction voulue de chaque composante de \\(\\overrightarrow{AB}\\)."],
    [/^(centre-gravite|gravite-inverse)$/, "Centre de gravité : moyenne des coordonnées des trois sommets."],
    [/^aire-determinant$/, "Aire du triangle = moitié de la valeur absolue du déterminant des vecteurs AB et AC."],
    [/^angle-droit$/, "Rectangle en A : les vecteurs AB et AC sont orthogonaux, leur produit scalaire est nul."],
    [/^equidistant$/, "À égale distance : \\(PA^2 = PB^2\\) ; les termes en \\(x^2\\) s'éliminent."],
  ],
  quartiles: [
    [/^etendue$/, "Étendue = plus grande valeur − plus petite valeur."],
    [/^med-moy$/, "Moyenne : somme des valeurs ÷ effectif ; médiane : la valeur centrale de la série triée."],
    [/^mediane-sens$/, "La médiane partage la série triée en deux : au moins la moitié des valeurs au-dessous, au moins la moitié au-dessus."],
    [/^(mediane|temperature)/, "Trie la série ; la médiane est la valeur centrale (effectif pair : la moyenne des deux valeurs centrales)."],
  ],
  fimg: [
    [/^notation$/, "\\(f(a) = b\\) : \\(a\\) est le nombre de départ (son antécédent), \\(b\\) est son image."],
    [/^(lire-image|image-poly|erreur)$/, "Image : remplace x par le nombre, avec des parenthèses (sur un graphique : la hauteur du point d'abscisse donnée)."],
    [/^ordonnee-origine$/, "Ordonnée à l'origine : c'est f(0)."],
    [/^parametre$/, "Trouve d'abord a grâce à l'égalité donnée, puis calcule l'image demandée."],
    [/^lire-preimages$/, "Repère la hauteur demandée sur l'axe vertical : les solutions sont les abscisses des points de la courbe à cette hauteur."],
    [/^(preimage|antecedent)/, "Antécédent : résous \\(f(x)\\) = valeur (sur un graphique : les abscisses des points à cette hauteur) ; il peut y en avoir plusieurs."],
    [/^aire-fonction$/, "Écris l'aire avec x (la largeur se déduit du périmètre), puis calcule ce qui est demandé."],
  ],
  lectgraph: [
    [/^(lg-y|lire-image|ordonnee)$/, "Pars de la valeur sur l'axe horizontal, monte jusqu'à la courbe, puis lis la hauteur sur l'axe vertical."],
    [/^(lg-x|lire-antecedent|nb-solutions)$/, "Pars de la hauteur donnée sur l'axe vertical et va horizontalement jusqu'à la courbe : les solutions sont les abscisses de ces points."],
    [/^f-egal-g$/, "Les solutions de \\(f(x) = g(x)\\) sont les abscisses des points où les deux courbes se coupent."],
    [/^nb-zeros$/, "Les zéros sont les abscisses des points où la courbe coupe l'axe horizontal."],
    [/^(lg-max|valeur-max|valeur-min|max-intervalle)$/, "Cherche le point le plus haut (ou le plus bas) de la courbe, puis lis sa hauteur sur l'axe vertical."],
    [/^lg-max-t$/, "Cherche le point le plus haut de la courbe, puis lis son abscisse (l'instant) sur l'axe horizontal."],
    [/^lg-depart$/, "Au départ, le temps vaut 0 : lis la hauteur du point d'abscisse 0."],
    [/^lg-duree$/, "Repère sur l'axe horizontal l'instant du début et celui de la fin, puis fais la différence."],
    [/^lg-prop$/, "Des grandeurs proportionnelles donnent des points alignés avec l'origine."],
  ],
  numer: [
    [/^egypte/, "Chaque symbole a une valeur : additionne les valeurs de tous les symboles."],
    [/^positionnel$/, "En base 10, un chiffre vaut selon sa position : unités, dizaines, centaines, milliers…"],
    [/^base60$/, "En base 60, chaque position vaut 60 fois la précédente (comme heures, minutes, secondes)."],
    /* 07.12 soir : formes de 9e sans romain ni binaire */
    [/^(valeur|change)-chiffre$/, "Repère le rang du chiffre (unités, dizaines, centaines, milliers…) : il vaut ce chiffre fois 1, 10, 100, 1000…"],
    [/^puiss10/, "Range les termes de la plus grande puissance de 10 à la plus petite, et écris 0 aux positions vides."],
    [/^nb-(contenus|mixte)$/, "Pour compter toutes les centaines d'un nombre, barre les deux derniers chiffres (le dernier pour les dizaines)."],
    [/^temps-/, "1 h = 60 min = 3600 s et 1 min = 60 s : les durées sont en base 60, pas en base 10."],
  ],
};
/* lectgraph (France) : l'indice écrit dans la question est lui-même général (« Antécédents de 0… Valeurs… f(x) = k… ») : la variante passe devant. */
const HINT_VAR_AVANT = new Set(["lectgraph"]);
/* 08.12 (/contenu) : + HINT_VAR_X[id] = [[ctx, indice, profil → bool]], posé par un fichier de chapitre (ex. vol en 11e, riche_11c.js), lu à l'appel : ordre de chargement indifférent */
function hintVar(id, q) {
  const X = globalThis.HINT_VAR_X, L = (HINT_VAR[id] || []).concat((X && X[id]) || []); if (!q || q.ctx == null) return null;
  for (const [re, h, ok] of L) if ((!ok || ok(Engine.curProf)) && re.test(String(q.ctx))) return h;
  return null;
}
/* 05.12 (/contenu, audit du 04.12 : « pas à pas d'une seule étape qui répètent la question ») : une étape unique qui ne fait que
   redemander la réponse (« Numéro de la bonne réponse », « Exprime i », « Combien ? », « Intersection », « Résultat en l »…) n'aide
   pas : le guide est retiré et l'appli montre la correction pas à pas (splitSol, src/app.js). Étape redite = sans formule
   (ni =, ÷, ×, fraction, racine, f(…)) et, une fois ôtés les mots de consigne, au plus 3 mots ou que des mots de l'énoncé ; et l'étape demande la réponse finale (guideFinale). */
const GUIDE_CONSIGNE = /expression de [a-z]\([a-z]\)|num[ée]ro (de la bonne (r[ée]ponse|formule|propri[ée]t[ée])|du couple)|[ée]cris son num[ée]ro|fraction accept[ée]e|valeur exacte|touche|au centi[èe]me|au dixi[èe]me|r[ée]sultat|en (degr[ée]s|cm|mm|dm|km|m|l|kg|g|chf|s|min|h)\b|\?|:/g;
/* L'étape unique demande-t-elle la réponse finale ? (sinon c'est une étape intermédiaire utile : « Côté (cm) », « Dénominateur commun »…) */
function guideFinale(a, b) {
  if (!a || !b) return false;
  if (a.kind === "value" && b.kind === "value") return Math.abs(a.value - b.value) < 1e-9;
  return JSON.stringify(a) === JSON.stringify(b);
}
function guideRedit(ask, qq) {
  const raw = String(ask || "").replace(/\\\(|\\\)/g, "").toLowerCase().replace(GUIDE_CONSIGNE, " ").replace(/\(\s*[,;.]*\s*\)/g, " ");
  if (/[=÷×·√^/<>≤≥]|[a-z0-9]\(|\\(frac|sqrt|cdot|div|times|le|ge|neq)/.test(raw)) return false;
  const words = (t) => (String(t || "").replace(/<[^>]*>/g, " ").replace(/\\[a-zA-Z]+/g, " ").toLowerCase().match(/[a-zà-ÿ]{2,}/g) || []);
  const w = words(raw), inQ = new Set(words(qq));
  return w.length <= 3 || w.filter((x) => x.length >= 4).every((x) => inQ.has(x));
}
const HORS_CO = {
  /* 9e : relatifs sans multiplication ni division, fractions dans Q+ (addition, soustraction), périodes d'un chiffre
     (tiers, neuvièmes) ; réduction d'expressions et polygones réguliers en 10e. */
  9: {
    prio: ["rel", "puiss", "carre", "frac"],
    fracadd: ["negatif", "parmoins", "rel3", (q) => !!(q.spec && q.spec.kind === "value" && q.spec.value < 0)],
    angtri: ["polygone", "nb-cotes", /polygone régulier/],
    quadri: [/axes? de symétrie/], /* primaire (trop facile), remplacé par diagonales et triangles isocèles */
    /* 26.11 (revue p6, n° 6) : pourcentages successifs (défi pct « succ-* ») en 10e avec pctvar ; en 9e, appliquer un pourcentage */
    pct: [(q) => /^succ-/.test(String(q.ctx || ""))],
    /* 01.12 (défis de 9e, niveau 4 ; remplacés par des défis de 9e dans src/defis_9.js) : racine carrée (chute, freinage : 10e),
       produit de relatifs (programme et phrases avec un nombre négatif), équation (litelab, comme DEF_EQ10), périodes de deux
       chiffres et périodes mixtes (fracper, fracconv « periodique »), composée de deux symétries (isom). */
    valnum: ["frac", /=\s*-/, "chute", "freinage", "fahrenheit"],
    tradexpr: [(q) => q.d === 4 && /[−-]\s?\d/.test(String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" "))],
    litelab: ["perim", "magie", "age", "taxi", (q) => DEF_EQ10(q)],
    fracconv: ["per2", "permixte", "periodique", "magasins"], /* 01.12 soir (enseignant) : « +10 % puis −25 % » = pourcentages successifs (10e) */
    fracper: [/seul le \d se répète|\{,\}(\d)(?!\1)(\d)\1\2/, "mixte1", "mixte2", "pure2"],
    isom: ["deux-symetries"],
  },
  /* 10e : simple distributivité seulement (double distributivité, identités : 11e), pas de fractions algébriques ni de
     formules à transformer, pas d'inéquations, pas de cône (11e), aires × k² et volumes × k³ en 11e, vitesse moyenne sur deux trajets en 11e. */
  10: {
    distrib: ["double", "double1", "double2", "degre3", "difference", /on retire un carré/, (q) => DEF_EQ10(q)],
    eq1: ["identites", "carres-elimines", "lit-a", "lit-b", "lit-c", "lit-d", "lit-e"],
    affine: ["f-sup-g-droites", "pente", "expression", "parallele"], /* 30.11 soir : pente par deux points, droite parallèle : plus en 10e */
    pythfig: ["conehaut", "conegen"],
    echelle: [/\baires?\b|volume|cube|m³|dm³/],
    vitesse: [/aller de|aller-retour|, puis [^.]*km\/h/], /* vitesse moyenne sur deux trajets : 11e (10e = sensibilisation) */
    /* 28.11 (audit de niveau 10e) : double distributivité (11e) ; formule du rectangle A = L · l, P = 2(L + l) : trop facile en 10e
       (substitution de nombres positifs dans une formule du primaire), il reste les formes avec relatifs et décimaux. */
    litconv: ["equiv-double"],
    valnum: ["aire", "perim", "trapeze"],
    /* 28.11 (nickel 10e, ch. 7, tools/archive/contenu_nickel10_ch7_28-11.md) : « le nombre entier qui suit n » (n + 1) est
       trivial en 10e ; aire du trapèze avec des entiers positifs (valnum 2) = formule de 9e, remplacée par des formes avec relatifs. */
    litelab: [/nombre entier qui suit/, (q) => DEF_EQ10(q)],
    /* 30.11 soir (décisions de l'enseignant sur la 10e) : formes de 11e retirées de la 10e (distance dans un repère, carré
       inscrit dans un cercle, triangle rectangle isocèle « x² = 8 ») ; défis « robinets, peintres, imprimantes » (1/a + 1/b) en
       11e seulement ; défis du ch. 7 qui font résoudre une équation (« x pour un périmètre de 38 cm ») avant le ch. 9 ; pente
       par deux points et droite parallèle (affine), racenc niveau 2, puiss niveau 3, monomes niveau 3 (« LS » au plan, pas de
       section dans l'app) : plus servis en 10e. */
    pyth: ["repere", "carrecercle", "isorect"],
    eqfrac: ["robinets", "peintres", "imprimantes"],
    reduire: ["fractions-binomes", (q) => DEF_EQ10(q)],
    /* 01.12 c : sauf les niveaux de 10e (src/riche_10.js, q.co = [10]), sans a√b ni exposants négatifs de fractions */
    racenc: [(q) => q.d === 2 && !(q.co && q.co.includes(10))],
    puiss: [(q) => q.d === 3 && !(q.co && q.co.includes(10))],
    monomes: [(q) => q.d === 3 && !(q.co && q.co.includes(10))], /* 01.12 d : sauf le niveau 3 de 10e (riche_10.js : trois facteurs, degré ≤ 6, produits à réduire ; ni quotient ni racine) */
  },
  /* 03.12 (commentaire de l'auteur prio-4-3 : « pas si dur, plutôt une question de 9e ») : en 11e, pas le défi « placer des parenthèses » */
  11: {
    prio: ["parentheses", "musee", "anniversaire"], /* 04.12 (commentaire prio-4-3 : « surtout en 11e ») : défis de 9e écartés ; défi de 11e : src/defis_910.js */
    /* 07.12 (testeur 11e, 5e ronde, n° 1) : formes jugées triviales dès la 10e (28.11) aussi retirées de la 11e */
    litelab: [/nombre entier qui suit|nombre pair qui suit|nombre impair qui suit|impair qui suit/],
    valnum: ["aire", "perim", "trapeze"],
  },
};
/* défi (niveau 4) dont une partie demande de résoudre une équation (« Valeur de x pour un périmètre de 26 cm », « Quel nombre
   faut-il choisir… », « Longueur du jardin si l'allée couvre… ») : en 10e, les équations viennent au chapitre 9. */
function DEF_EQ10(q) { return q.d === 4 && (q.parts || []).some((p) => /^[a-e]\) (Valeur de|Quel nombre faut-il choisir|Longueur du jardin si)/.test(String(p.label || ""))); }
/* 28.11 (nickel 10e, ch. 7 Calcul littéral ; règle « leçons progressives » du 15.11 : n'afficher que ce qui est au programme
   et présenté) : textes d'une notion propres à une classe du CO (exemple du catalogue, indice, rappel de cours). En 10e,
   « Développer » = simple distributivité (plan de cheminement 10e : « pas de double distributivité ») ; le texte général
   (11e) parle de (x + 2)(x − 3). Lu par Engine.catalog (ex) et, pour l'indice et le rappel, par des accesseurs sur HINTS et
   LESSONS (fin de ce fichier) qui lisent le profil de l'élève (state, src/app.js) : app.js n'a pas à changer. */
const TXT_CO = {
  10: {
    distrib: {
      ex: "-3(2x - 5) = -6x + 15",
      hint: "Le facteur devant la parenthèse multiplie CHAQUE terme de la parenthèse : \\(3(2x - 5) = 6x - 15\\). Un facteur négatif change tous les signes : \\(-2(x - 4) = -2x + 8\\). Puis réduis.",
      lesson: {
        regle: "Simple distributivité : \\(k(a + b) = ka + kb\\) et \\(k(a - b) = ka - kb\\). Le facteur devant la parenthèse multiplie chaque terme de la parenthèse. Un facteur négatif change le signe de chaque terme : \\(-3(2x - 5) = -6x + 15\\). Avec plusieurs parenthèses, on développe chacune, puis on réduit.",
        exemple: ["\\(3(2x - 5) = 6x - 15\\).", "\\(-2(4x - 3) = -8x + 6\\).", "\\(2x(4x^2 + x - 3) = 8x^3 + 2x^2 - 6x\\).", "\\(3(x + 2) - 2(x - 4) = 3x + 6 - 2x + 8 = x + 14\\)."],
        piege: "Le facteur multiplie tous les termes : \\(3(2x + 5)\\) n'est pas \\(6x + 5\\). Et devant une parenthèse, \\(-2(x - 4) = -2x + 8\\) : moins par moins donne plus.",
      },
    },
    /* 28.11 (nickel 10e, ch. 9 Équations) : le MER 10e (FA198–FA200) travaille les équations impossibles et indéterminées
       et le « − » devant une parenthèse ; les formes de 10e (variantes.js) en posent : le rappel les montre. */
    eq1: { lesson: {
      exemple: ["\\(6x - 7 = 2x + 5\\), \\(4x = 12\\), \\(x = 3\\). Contrôle : \\(11 = 11\\).", "\\(x + 7 = 4(2x + 1) - (4x + 6)\\) : \\(x + 7 = 4x - 2\\), \\(-3x = -9\\), \\(x = 3\\).", "\\(4x + 1 = 2x + 8\\), \\(2x = 7\\), \\(x = \\frac{7}{2}\\) : la solution peut être une fraction.", "\\(3(x + 2) - x = 2x + 5\\) donne \\(6 = 5\\), faux : aucune solution ; \\(2(x - 1) = 2x - 2\\) donne \\(0 = 0\\) : tous les nombres sont solutions."],
      piege: "Un terme qui « change de côté » change de signe : c'est parce qu'on l'a soustrait (ou ajouté) des deux côtés. Un « − » devant une parenthèse change le signe de chaque terme : \\(-(4x + 6) = -4x - 6\\).",
    } },
  },
};
/* 29.11 : ajouts propres à une classe, définis dans le paquet de la classe (globalThis.CO_X = { hors, txt }, p. ex.
   src/ch11_litt.js pour la 11e) : fusionnés ici pour rester hors du code commun. */
if (typeof CO_X !== "undefined") for (const [K, T] of [["hors", HORS_CO], ["txt", TXT_CO]]) for (const g in CO_X[K] || {}) T[g] = Object.assign(T[g] || {}, CO_X[K][g]);
function txtCO(profile, id) { const p = profile; return p && p.system === "CH" && p.track !== "mp" && TXT_CO[p.grade] && TXT_CO[p.grade][id] || null; }
/* 15.12 (commentaire de l'auteur : « Se repérer dans le plan » sur une question de fonctions de 11e) : LE libellé d'une notion pour
   une classe, à lire partout où un écran nomme une notion (Engine.catalog, nLabel d'app.js, Problèmes à creuser, Ma semaine,
   page parents, démonstrations) : libellé propre à la classe (TXT_CO : « Points et courbes d'une fonction » en 11e), puis
   libellé d'une classe française (labelG, labelFR), puis le libellé général. Jamais NOTIONS[…].label directement dans un écran
   (contrôle : tests/chapitre_classe.html#section=libelles). */
function nLabelP(profile, id) {
  const n = typeof NOTIONS !== "undefined" ? NOTIONS.find((x) => x.id === id) : null, p = profile;
  if (!n) return id;
  const tc = p ? txtCO(p, id) : null;
  if (tc && tc.label) return tc.label;
  return p && p.system === "FR" && n.labelG && n.labelG[p.grade] ? n.labelG[p.grade] : p && p.system === "FR" && n.labelFR && p.grade < n.labelFR[0] ? n.labelFR[1] : n.label;
}
/* 26.11 (revue élèves p3, n° 1, grave : 2nde FR servie avec l'équation du cercle circonscrit, un « cercle déguisé », la
   perpendiculaire par les pentes — banque de la 2e du Collège suisse) : contenus hors programme d'une classe française,
   repérés dans le TEXTE de la question ou de l'exercice (énoncé, parties, corrigé), quelle que soit la notion :
   [RegExp, première classe FR où le contenu est permis, libellé]. Programme de 2nde (2019, BO 2026) : vecteurs, colinéarité,
   équations de droites, droites parallèles ; PAS l'équation de cercle, ni l'orthogonalité (pentes, vecteur normal), ni le
   produit scalaire (1re spécialité). Lu par horsCO (questions), richOkFR (sujets riches, src/sujet.js) et tests/p3_26_11.html. */
const HORS_FR_TXT = [
  [/équation (?:cartésienne )?(?:du|d'un|de ce) cercle|cercle (?:circonscrit )?d'équation|\\left\(x\s*[-+][^)]*\\right\)\^\{?2\}?\s*\+\s*\\left\(y|\(x\s*[-+−][^()]*\)\^\{?2\}?\s*\+\s*\(y\s*[-+−]|\(x\s*[-+−][^()]*\)²\s*\+\s*\(y|x\^\{?2\}?\s*\+\s*y\^\{?2\}?|x²\s*\+\s*y²/, 11, "équation de cercle"],
  [/perpendiculaire[^.?!;]{0,160}(?:pente|coefficient directeur|y\s*=|équation)|(?:pente|coefficient directeur|y\s*=|équation)[^.?!;]{0,160}perpendiculaire|produit des pentes/, 11, "orthogonalité de droites (repère)"],
  [/produit scalaire|vecteur normal|orthogona/, 11, "produit scalaire, orthogonalité"],
  /* 26.11 (revue p5, n° 1) : différence de deux carrés (a² − b² = (a − b)(a + b)) : 3e (exercices riches, défis, corrigés) */
  [/différence de (?:deux )?carrés|a\^\{?2\}?\s*-\s*b\^\{?2\}?|a²\s*[−-]\s*b²/, 9, "différence de deux carrés"],
  /* 26.11 (revue p5, n° 7 : indice « Q1 et Q3… écart interquartile » en 4e FR) : quartiles, écart interquartile : 2nde */
  [/[Qq]uartile|\bQ_?\{?[13]\}?(?!\d)|[Mm]oustache/, 10, "quartiles"],
  /* 07.12 (décidé par l'enseignant, rapport testeur_fr_college_06-12, n° 106) : aire ou arc d'un secteur de disque d'angle quelconque :
     absent des programmes de 5e et de 4e (aire du disque seulement) ; en 3e, problèmes de proportionnalité du brevet */
  [/secteur (?:de disque|angulaire|circulaire de rayon|de rayon)|arc d'un secteur|arc ou un secteur|[Pp]our un secteur, multiplie/, 9, "secteur de disque"],
  [/(?:médiatrice|hauteur issue)[^.?!;]{0,120}(?:équation|y\s*=)|(?:équation|y\s*=)[^.?!;]{0,120}(?:médiatrice|hauteur issue)/, 11, "médiatrice, hauteur en repère"],
];
const qTextAll = (q) => [q.q, q.sol, ...(q.parts || []).map((x) => x.label), ...(q.guide || []).flatMap((g) => [g.ask, g.sol])].map((t) => String(t || "")).join(" ");
/* Libellé du contenu hors programme d'une classe française trouvé dans le texte t (ou null). */
function horsFRTexte(grade, t) { for (const [r, g, lab] of HORS_FR_TXT) if (grade < g && r.test(t)) return lab; return null; }
/* 26.11 (revue p3, n° 3 : parc traversé en diagonale 4 fois en 2 jours autour d'une évaluation — sujet, défi, veille ;
   table ronde 2 fois dans un même sujet) : scènes reconnues dans l'énoncé, quelle que soit la notion ou l'étiquette ctx.
   Une scène servie est notée (state.ctxDay, clé « s:… ») ; pendant 7 jours, Engine.make et le sujet de préparation
   (mockDistinct, src/sujet.js) l'évitent quand une autre forme existe. */
const SCENES = [
  [/parc[^.?!]{0,90}diagonale|diagonale[^.?!]{0,90}parc|coin au coin opposé|coupe en diagonale/i, "parc-diagonale"],
  [/table ronde/i, "table-ronde"], [/pizza[^.?!]{0,60}(?:diamètre|ronde|rayon)|(?:diamètre|rayon)[^.?!]{0,60}pizza/i, "pizza"], [/tapis rond/i, "tapis-rond"],
  [/échelle[^.?!]{0,90}(?:mur|façade)|(?:mur|façade)[^.?!]{0,90}échelle/i, "echelle-mur"],
  [/carrel/i, "carrelage"], [/enclos/i, "enclos"], [/cerf-volant/i, "cerf-volant"],
  /* 26.11 (revue p4, n° 11 : 3e FR, sujet « Un robinet remplit 25 L en 5 minutes… 40 L » puis, à J−1, mêmes données pour 45 L ;
     « Sur 50 élèves, 5 viennent à vélo » puis « Sur 80 élèves, 12 viennent à vélo ») */
  [/robinet/i, "robinet"], [/viennent (?:à|en) vélo/i, "velo-eleves"],
];
function sceneKey(q) { const t = q ? String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" ") : ""; for (const [r, k] of SCENES) if (r.test(t)) return k; return null; }
/* scène vue dans les 7 derniers jours (hors aujourd'hui exclu : aujourd'hui compte aussi) ; note une scène servie */
function sceneStale(state, k) { const c = state && state.ctxDay; return !!(k && c && c["s:" + k] && c["s:" + k] >= addDays(day(), -6)); }
function sceneNote(state, k) { if (k && state) (state.ctxDay = state.ctxDay || {})["s:" + k] = day(); }
/* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme », tous les systèmes) : N1 = automatisme de l'année
   (une seule étape, méthode connue, données mâchées ; ni contexte long, ni « trouve l'erreur, puis… », ni calculatrice, ni deux
   techniques enchaînées). Formes (ctx) retirées du niveau 1 et servies au niveau 2 (3 tirages sur 10 du niveau 2), par système
   (« FR ») ou par classe (« FR9 », « CH11 ») ; les autres profils gardent leur tirage. Contrôle : tests/difficulte.html (cas
   connus : tests/n1_auto_connus.js). Rapport : tools/archive/contenu_n1_automatisme_13-12.md. */
const N1_VERS_N2 = {
  /* 5e : liste (c) du rapport tools/archive/analyse_automatismes_fr_13-12.md et marqueurs du contrôle (puis, erreur, calculatrice, arrondi) ; ≥ 3 formes gardées au N1 */
  FR7: { aire1: ["compose"], angtri: ["double2", "proportion"], angtype: ["aiguille-minutes", "rapporteur-erreur"], automat: ["pyramide-mult"], dec10: ["erreur"], decadd: ["budget"], decmul: ["erreur", "tapis", "tissu"], diagr: ["v27-moy-saut"], disque: ["diametre-p"], distrib: ["dev-reduire"], divcrit: ["prochain-multiple"], eq1: ["eq-pb1"], filtre6: ["deux-criteres"], fracadd: ["budget", "erreur", "trois"], fractout: ["erreur"], hauteurs5: ["angle-hauteur"], mediatrice: ["perimetre-inverse"], motifs: ["plus-grande-etape", "quelle-etape", "suite-25"], multdiv: ["div-quotient"], parenth: ["erreur5", "sans-par"], pct: ["applique2"], perim: ["erreur"], prio: ["achat", "piscine", "taxi"], proba6: ["retrouver-effectif"], progcalc: ["expression", "remonter"], prop: ["nuage-coef"], reduire: ["red-erreur"], repere: ["sym-centre"], statfreq: ["angle"], tabform5: ["deux-tarifs"], uaire: ["comparer"], ulong: ["ruban"], vitesse: ["vit-duree"], volpave: ["escalier"] },
  /* 4e : liste (c) du rapport tools/archive/analyse_automatismes_fr_13-12.md et marqueurs du contrôle (puis, erreur, calculatrice, arrondi) ; ≥ 3 formes gardées au N1 */
  FR8: { aire1: ["cadre", "perimetre-aire"], cos4e: ["adjacent", "angle", "hypotenuse"], dec10: ["inverse"], echelle: ["pave-reduit"], empil: ["compter-grand"], eq1: ["deuxcotes", "eq-pb2", "negatif"], eqfrac: ["croix", "diviser"], fracadd: ["manquant"], fracops: ["pb-frac4"], hauteurs5: ["obtus"], monomes: ["erreur"], ordgr: ["quotient"], pct: ["ecritures", "reste"], pow9: ["cube10-volume", "erreur"], premiers: ["compter-premiers", "pb-sachets", "simplifier-premiers"], probeq: ["pb-ax"], pyth: ["cerfvolant", "erreur", "mat"], pythfig: ["diag-carre"], pythrec: ["compter", "etagere", "trouverx"], quartiles: ["med-moy", "mediane-tableau"], racenc: ["calculatrice"], ratio: ["partconnue"], reduire: ["red-erreur", "red-perim", "red-valeur"], rel: ["moyenne"], reladd: ["erreur"], repere: ["longueur-lue", "pave3d"], thales4e: ["reciproque"], tradexpr: ["diff-prod-quot", "moitie-produit", "probleme-expr"], vol: ["canette", "conserve", "verre"], volcone: ["revol-diametre"] },
  /* 3e : liste (c) du rapport tools/archive/analyse_automatismes_fr_13-12.md et marqueurs du contrôle (puis, erreur, calculatrice, arrondi) ; ≥ 3 formes gardées au N1 */
  FR9: { affine: ["pente", "taxi", "velo"], agrand: ["aire-racine"], cos4e: ["rampe", "tapis", "toboggan"], distrib: ["coef-double-distrib", "double1", "erreur"], divcrit: ["conjonction", "engrenage"], echelle: ["erreur"], eq1: ["decimaux", "erreur", "parentheses", "pense-nombre"], eq2fact: ["direct-plus"], factor: ["erreur-mise", "maximal1", "parenthese"], fimg: ["image-poly"], fracops: ["div-entier", "parenthese", "pb-frac4", "priorite", "rebond", "somme-rel4"], litelab: ["age", "aire-restante", "magie", "phrase3", "taxi"], parenth: ["erreur"], pctvar: ["avant-hausse"], pow9: ["erreur"], premiers: ["conjonction", "pb-rectangle", "pb-sachets"], proba: ["cible", "erreur", "freq-estimer", "remise"], proba2: ["deux-chemins"], puiss: ["erreur"], pyth: ["cath-arrondi", "erreur", "hyp-arrondi", "terrain"], quartiles: ["med-moy", "mediane-trajet"], rac: ["arrondi-mm", "erreur"], reduire: ["red-valeur"], repere: ["aire-lue", "sym-centre"], sci: ["dist-km", "mg", "um"], thales4e: ["charpente"], thalesrec: ["compter", "etagere"], ucomp: ["alu", "coccinelle", "erreur", "fourmi", "paresseux", "tortue"], valnum: ["deux"], volcone: ["erreur", "generatrice"] },
  /* CH11 : N1 déclarés dont la règle exécutable (tools/diff_attr.py) donne N2 (deux étapes ou piège), là où il reste ≥ 3 formes au N1 */
  CH11: { eq2disc: ["ramener1"], /* 14.12 (solutions non entières : N1 entiers en 11e) : formes à solution fractionnaire servies au N2 */ eq1: ["fraction"], eqfrac: ["coefficient", "moins1" /* 3 étapes : pas un automatisme (tests/difficulte.html) */], eq2: ["facteur-frac"], eq2fact: ["direct-frac"] },
  /* CH12 : N1 déclarés dont la règle exécutable (tools/diff_attr.py) donne N2 (deux étapes ou piège), là où il reste ≥ 3 formes au N1 (les 51 autres du 13.12 attendent de nouveaux automatismes : rapport) */
  CH12: { bicarre: ["un-x-negatif"], f2formes: ["lire-k"], ineqfrac: ["carre-num", "comparer-1"], sysgraph: ["egaliser"], transf: ["point"], trigrel: ["cos-vers-sin"] },
};
/* 14.12 (/contenu, décision de l'enseignant du 13.12, mémoire « solutions non entières ») : part visée de solutions NON ENTIÈRES des
   équations et systèmes NUS (énoncé « Résous … », réponse numérique), par niveau [N1, N2, N3]. Secondaire I (11e CO) : N1 entiers,
   N2 ≈ 1/4, N3 ≈ 1/3 (plafond de la 11e) ; secondaire II (1re Collège) : N1 ≈ 1/4, N2 ≈ 1/3, N3 ≈ 1/2. Problèmes en contexte : non
   concernés (solutions entières permises). Contrôle : tests/saisie.html (part par notion × niveau, ± 10 points). */
const QUOTA_NE = {
  CH11: { eq1: [0, 0.25, 0.33], eqfrac: [0, 0.25, 0.33], eq2: [0, 0.25, 0.33], eq2fact: [0, 0.25, 0.33], sys2: [0, 0.25, 0.33] },
  CH12: { eq1: [0.25, 0.33, -0.5], eqfrac: [0.25, 0.33, -0.5], eq2: [0.25, 0.33, -0.5], eq2fact: [0.25, 0.33, -0.5], sys2: [0.25, 0.33, -0.5], sys3: [0.25, 0.33, -0.5] }, /* −0,5 : AU MOINS 1/2 (« N3 ≥ 1/2 » : on ne retire jamais une fraction) */
};
/* 15.12 (commentaire de l'auteur sur racinv-3, 1re : « sur les problèmes de fonctions, on est souvent sur des valeurs entières à diversifier ») :
   problèmes de FONCTIONS de 1re (image, préimage, intersections, extremum, zéros) : même règle Sec. II (N1 ≈ 1/4, N2 ≈ 1/3, N3 ≥ 1/2), mais
   « au moins » partout (valeurs négatives : on ne retire jamais une fraction) et sur toute réponse CALCULÉE (pas de figure à lire, pas de
   choix numéroté), plus seulement « Résous … ». Avant : fimg 0 % aux trois niveaux, optim 0 % aux N1–N2, inter 10 % (sonde du 15.12). */
const QUOTA_FCT = new Set(["racinv", "fimg", "optim", "inter", "f2", "affzero", "tabval"]);
QUOTA_NE.CH12 = Object.assign(Object.fromEntries([...QUOTA_FCT].map((id) => [id, [-0.25, -0.33, -0.5]])), QUOTA_NE.CH12);
function quotaNE(id, lv, p) { if (!p || p.system !== "CH" || p.track === "mp" || lv < 1 || lv > 3) return null; const t = (QUOTA_NE["CH" + p.grade] || {})[id]; return t ? t[lv - 1] : null; }
const solVals = (q) => { const sp = q && q.spec; const v = !sp ? null : sp.kind === "value" ? [sp.value] : sp.kind === "set" || sp.kind === "pair" ? sp.values : null; return v && v.length && v.every((x) => typeof x === "number" && isFinite(x)) ? v : null; };
function solCalc(q) { return !!q && !q.choix && !q.fig && !!solVals(q); }
function nueNE(id, q) { return QUOTA_FCT.has(id) ? solCalc(q) : solNue(q); }
function solNue(q) { return !!q && !q.choix && /^\s*Résous/.test(String(q.q || "").replace(/<[^>]*>/g, "")) && !!solVals(q); }
function nonEntier(q) { const v = solVals(q); return !!v && v.some((x) => Math.abs(x - Math.round(x)) > 1e-9); }
function n1VersN2(id, p) {
  if (!p || p.track === "mp") return null; const a = (N1_VERS_N2[p.system] || {})[id] || [], b = (N1_VERS_N2[p.system + p.grade] || {})[id] || [];
  return a.length || b.length ? a.concat(b) : null;
}
function horsCO(state, id, q) {
  const p = state && state.profile;
  /* forme réservée à certaines classes : q.co = classes CO / Collège (grade), q.mp = classes MP (25.11, src/defis_sec2.js) */
  if (q && (q.co || q.mp) && p && !(p.system === "CH" && (p.track === "mp" ? (q.mp || []) : (q.co || [])).includes(p.grade))) return true;
  /* 25.11 (audit France, tools/france.md) : profil français : énoncés propres à la Suisse (change EUR ↔ CHF, « en Suisse »,
     TVA suisse) écartés du tirage ; frLocal (CHF → €) les rendrait absurdes (« 1 € = 0,95 € »). */
  if (q && p && p.system === "FR") { const t = String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" ") + " " + (q.guide || []).map((g) => g.ask || "").join(" "); if (/\bEUR\b|Suisse|suisse|CHF[\s\S]*(€|\beuros?\b)|(€|\beuros?\b)[\s\S]*CHF/.test(t)) return true; }
  /* 25.11 (couverture France, tools/france_couverture.md) : forme réservée à certaines classes françaises (q.fr = classes FR) ;
     formes d'une notion partagée hors programme d'une classe française (HORS_FR, src/fr_couv.js : [ctx | RegExp | fonction,
     première classe FR où la forme est permise[, où elle cesse (05.12)]]). Sans effet pour un profil suisse, sauf q.fr (forme propre à la France). */
  if (q && q.fr && p && !(p.system === "FR" && q.fr.includes(p.grade))) return true;
  if (q && p && p.system === "FR" && p.grade && horsFRTexte(p.grade, qTextAll(q))) return true;
  if (q && p && p.system === "FR" && typeof HORS_FR !== "undefined" && HORS_FR[id]) {
    const t = String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" ");
    if (HORS_FR[id].some(([r, g, h]) => (p.grade < g || (h != null && p.grade >= h)) && (typeof r === "string" ? q.ctx === r || (r.endsWith("*") && String(q.ctx || "").startsWith(r.slice(0, -1))) : r instanceof RegExp ? r.test(t) : r(q)))) return true;
  }
  if (q && p && p.system === "CH" && p.track === "mp" && HORS_MP[id] && HORS_MP[id].includes(q.ctx)) return true;
  if (!q || !p || p.system !== "CH" || p.track === "mp") return false;
  /* 25.11 (agent col34, programme du Collège 2021) : en 3e–4e niveau normal MA1, formes réservées au niveau avancé MA2
     (asymptotes obliques : « horizontales, verticales, obliques » en MA2 seulement). Notions entières MA2 : champ niv "R". */
  if (p.grade >= 14 && p.niv !== "R" && HORS_MA1[id]) { const t = String(q.ctx || "") + " " + String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" "); if (HORS_MA1[id].some((r) => r.test(t))) return true; }
  const L = HORS_CO[p.grade] && HORS_CO[p.grade][id];
  if (!L) return false;
  const txt = String(q.q || "") + " " + (q.parts || []).map((x) => x.label || "").join(" ");
  return L.some((r) => (typeof r === "string" ? q.ctx === r : r instanceof RegExp ? r.test(txt) : r(q)));
}
/* 25.11 : en 9e–10e, une racine exacte s'écrit √n (la simplification a√b est au programme de 11e) : la forme a√b
   n'est plus exigée et la consigne propose √13. */
function racineCO(q) {
  const un = (sp) => { if (sp && sp.radical) delete sp.radical; };
  un(q.spec); (q.guide || []).forEach((g) => { un(g.spec); if (g.ask) g.ask = g.ask.replace(" : simplifie", ""); }); (q.parts || []).forEach((x) => un(x.spec));
  if (q.q) q.q = q.q.replace(/écris par exemple \\\(3\\sqrt\{5\}\\\)/g, "écris par exemple \\(\\sqrt{13}\\)");
  return q;
}
/* ======================= 28.11 : nickel 10e, chapitre 8 Pythagore (archive/contenu_nickel10_ch8_28-11.md) =======================
   Plan de cheminement 10e : « valeur exacte √n » (a√b = 11e). Les formes de 11e (ch11_gm.js) écrivent leurs corrigés et leurs
   étapes avec la racine simplifiée (« √136 = 2√34 », « d = 7√3 », « Le plus grand carré qui divise 136 ? », « (simplifiée) ») :
   en 9e–10e, pour pyth et pythfig, la racine reste √n partout (corrigé, étapes, réponse affichée). Appelé par finalize. */
const RAC10 = ["pyth", "pythfig"];
function racine10(id, q) {
  if (!q || !RAC10.includes(id)) return q;
  const t = (s) => typeof s !== "string" ? s : s
    .replace(/\\sqrt\{(\d+)\}\s*=\s*\d+\s*\\sqrt\{\d+\}/g, "\\sqrt{$1}")
    .replace(/(^|[^\d}^{_.,])(\d+)\s*\\sqrt\{(\d+)\}/g, (m, b, k, n) => b + "\\sqrt{" + k * k * n + "}")
    .replace(/\\sqrt\{(\d+)\}\s*=\s*\\sqrt\{\1\}/g, "\\sqrt{$1}")
    .replace(/\s*\((?:simplifiée|simplifie la racine)\)/g, "")
    .replace(/\s+simplifiée\s*\?/g, " = ?")
    .replace(/\s*(?:<br>⁣?)?\s*:?\s*[Ss]implifie(?: la racine)?\s*\.?/g, ".").replace(/\.\./g, ".");
  q.sol = t(q.sol);
  if (q.guide) q.guide = q.guide.filter((g) => !/plus grand carré qui divise/.test(g.ask || "")).map((g) => ({ ...g, ask: t(g.ask), sol: t(g.sol) }));
  if (q.traps) q.traps = q.traps.map((x) => ({ ...x, m: t(x.m) }));
  const m = /^(\d+)√(\d+)$/.exec(String(q.canon || ""));
  if (m) q.canon = "√" + m[1] * m[1] * m[2];
  return q;
}
/* Rappel de cours et indice de 10e (TXT_CO, lus par les accesseurs de la fin du fichier) : sans « a√b » (11e), sans réciproque
   (plan de cheminement 10e : « ⚠️ Pas de réciproque »), avec les deux calculs du chapitre (hypoténuse, cathète). */
TXT_CO[10].pyth = {
  hint: "Repère l'hypoténuse : le plus grand côté, en face de l'angle droit. Hypoténuse² = somme des carrés des deux cathètes ; pour une cathète, on soustrait. N'oublie pas la racine carrée à la fin.",
  lesson: {
    regle: "Dans un triangle <b>rectangle</b>, l'hypoténuse est le plus grand côté, en face de l'angle droit. Son carré vaut la somme des carrés des deux autres côtés (les cathètes) : \\(c^2 = a^2 + b^2\\). Pour l'hypoténuse : on additionne les carrés, puis on prend la racine. Pour une cathète : on soustrait les carrés, \\(b^2 = c^2 - a^2\\), puis on prend la racine. La valeur exacte s'écrit \\(\\sqrt{n}\\) ; sinon, on arrondit (au dixième, au centième).",
    exemple: ["Cathètes 6 cm et 8 cm : \\(c^2 = 36 + 64 = 100\\), \\(c = 10\\) cm.", "Hypoténuse 13 cm, cathète 5 cm : \\(b^2 = 169 - 25 = 144\\), \\(b = 12\\) cm.", "Échelle de 4 m, pied à 1,5 m du mur : \\(h^2 = 16 - 2{,}25 = 13{,}75\\), \\(h = \\sqrt{13{,}75} \\approx 3{,}71\\) m."],
    piege: "On additionne les carrés, pas les côtés : \\(6 + 8 = 14\\) n'est pas l'hypoténuse. Et \\(c^2 = 100\\) n'est pas la réponse : il faut encore la racine, \\(c = 10\\). Le théorème ne s'applique que dans un triangle rectangle.",
  },
};
/* 25.11 (commentaire de l'enseignant sur vol-4-lsr, 11e : « Dans un cas comme calculer l'aire d'un disque, taper π r² dans
   la calculatrice ça va bien ! Calcule −7 + 19 : si l'élève peut taper tel quel et que la valeur est acceptée ça va pas »).
   Calcul tapé (le champ évalue l'expression et l'aperçu affiche « ≈ … », c'est la calculatrice de l'app) :
   - permis quand le calcul numérique n'est pas l'objet de la question (formule de géométrie, proportionnalité, statistique,
     probabilités du Collège, trigonométrie, valeur approchée demandée) ;
   - interdit quand le calcul EST la compétence (relatifs, priorités, fractions, puissances, racines, décimaux, conversions,
     substitution, équations, valeurs exactes de trigonométrie, logarithmes) : spec.final, le champ exige le résultat
     (nombre, fraction irréductible, a√b, aπ…), le clavier n'a plus d'opérations et l'aperçu ne calcule plus.
   Règle par thème (CALC_THEME), exceptions par notion (CALC_NON, CALC_OUI), puis par question : q.calcul ou part.calcul
   ("oui" | "non"), consigne « sans calculatrice / mentalement » → non, « à la calculatrice / avec ln » → oui, arrondi
   demandé (spec.round) → oui. Tableau complet et cas à trancher : tools/calculatrice.md (test tests/calculatrice.html).
   Expressions littérales (kind "expr") : la consigne fixe la forme quand le générateur ne l'a pas fait (« Développe »,
   « Réduis » → forme réduite ; « Factorise » → produit), pour que l'expression recopiée de l'énoncé ne soit pas acceptée. */
const CALC_THEME = { no: false, gm: true, es: true, fa: true };
const CALC_NON = [
  "ulong", "uaire", "uvol", "utemps", "ucomp",
  "trigcercle", "trigassoc", "trigrel",
  "valnum", "eq1", "eqfrac", "probeq", "eqverif", "eqspec", "structexpr", "fimg", "progcalc", "log", "logbase", "expo",
  "syslin", /* 03.12 (commentaire syslin-1-vy8 : « ne pas accepter de calcul ici ») : déterminant et solutions = la compétence */
  "derivref", "derivregles", "derivprodquot", "derivcomp", /* 12.12 (commentaire derivref-3-2a6q6, Tle FR : « pas de calcul accepté ici ») :
     dériver puis évaluer EST la compétence ; « -12/4 » ou « 3*2^2 » tapés ne valent pas le résultat */
];
const CALC_OUI = [
  "diagr", "pct", "denombr", "stats", "statfreq", "quartiles", "statdesc", "combi", "probaxiomes", "probarbre", "condbayes",
  "varalea", "binomiale", "normale", "proba2", "tauxevol", "probcond", "probtot", "vaesp", "binom", "bayes",
];
/* notation scientifique : forme propre (spec.sci), ni calcul ni résultat brut */
const CALC_LIBRE = ["sci", "scicalc"];
const CALC_SANS = /sans calculatrice|mentalement|de tête|calcul mental/i, CALC_AVEC = /à la calculatrice|avec (la|une|ta) calculatrice|valeur exacte avec ln/i;
const CALC_POW = /forme d'une (seule )?puissance|comme une (seule )?puissance|puissance de 10/i;
/* Calcul tapé permis pour cette notion (règle par défaut, sans la question) : true, false ou null (forme propre). */
function calcNotion(id) {
  if (CALC_LIBRE.includes(id)) return null;
  if (CALC_NON.includes(id)) return false;
  if (CALC_OUI.includes(id)) return true;
  const n = typeof NOTIONS !== "undefined" && NOTIONS.find((x) => x.id === id);
  return n && n.theme in CALC_THEME ? CALC_THEME[n.theme] : true;
}
/* Pour une réponse précise : txt = consigne (énoncé + intitulé de la partie), own = déclaration "oui" | "non" éventuelle. */
/* 13.12 soir : un résultat n'est exigé (N1–N2) que s'il s'écrit comme on l'admet (entier, décimal, fraction, a√b, aπ) ;
   sinon (ln 8, intégrale…) l'élève doit pouvoir taper l'expression (« 3ln(2) »). Tolérance 1e-9 (valeurs stockées à 9 chiffres), dénominateurs ≤ 1000 (≤ 60 pour π et √c, c ≤ 50) : peu de faux « écrivables ». */
function finEcrivable(v) {
  if (typeof v !== "number" || !isFinite(v)) return false;
  const rat = (x, D) => { for (let d = 1; d <= D; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9 * Math.max(1, Math.abs(x * d))) return true; } return false; };
  if (rat(v, 1000) || rat(v / Math.PI, 60)) return true;
  for (let c = 2; c <= 50; c++) { let sq = true; for (let f = 2; f * f <= c; f++) if (c % (f * f) === 0) { sq = false; break; } if (sq && rat(v / Math.sqrt(c), 60)) return true; }
  return false;
}
function calcPermis(id, txt, spec, own) {
  if (own === "oui" || own === "non") return own === "oui";
  if (CALC_SANS.test(txt)) return false;
  if (CALC_AVEC.test(txt) || (spec && spec.round)) return true;
  return calcNotion(id);
}
/* Polynôme (lettres, nombres, + − ·, puissances entières, division par un nombre) : sa forme réduite s'écrit toujours. */
const polyLike = (n) => {
  if (!n) return true;
  if (n.t === "par" || n.t === "neg") return polyLike(n.a);
  if (n.t === "num" || n.t === "var") return true;
  if (["add", "sub", "mul"].includes(n.t)) return polyLike(n.a) && polyLike(n.b);
  if (n.t === "div") return polyLike(n.a) && Expr.vars(n.b).size === 0 && !/const|fn/.test(JSON.stringify(n.b));
  if (n.t === "pow") { const e = Expr.unpar(n.b); return polyLike(n.a) && e.t === "num" && Number.isInteger(e.v) && e.v >= 0; }
  return false;
};
/* 13.12 soir (commentaire demoalg-2 : « (n+4)² devrait pouvoir être accepté ») : « Complète : … = (…)² » ou « (…)x », « 9(…) » :
   l'élève qui tape l'écriture entière, avec la parenthèse remplie, a juste (contrôlé dans checkAnswer : même structure,
   puissance ou produit ; la forme développée reste refusée). spec.trou = gabarit avec « # » pour la parenthèse. */
const trouForm = (sp, txt) => {
  if (!sp || sp.kind !== "expr" || sp.trou || typeof Expr === "undefined") return;
  const t = String(txt || ""); if ((t.match(/\\ldots/g) || []).length !== 1) return;
  const m = /\\\(((?:(?!\\\)).)*?\\ldots(?:(?!\\\)).)*?)\\\)/s.exec(t); if (!m) return;
  const side = m[1].split("=").find((x) => /\\ldots/.test(x)); if (!side) return;
  let g = side.replace(/\\left|\\right|\\[,;!]|\\ /g, "").replace(/\\cdot/g, "*").replace(/[{}]/g, "").trim();
  if (!/\(\\ldots\)/.test(g)) return; g = g.replace("(\\ldots)", "(#)");
  if (g === "(#)" || /\\[a-zA-Z]/.test(g)) return;
  try { Expr.parse(g.replace("#", sp.expr)); sp.trou = g; } catch (e) {}
};
const exprForm = (sp, txt) => {
  if (!sp || sp.kind !== "expr" || sp.form || typeof Expr === "undefined") return;
  const f = /factoris/i.test(txt), d = /développ|réduis|réduire|réduite|simplifi|supprime les parenthèses|^\s*calcule/i.test(txt);
  if (f === d) return;
  let t; try { t = Expr.parse(sp.expr); } catch (e) { return; }
  if (f && Expr.isProduct(t)) sp.form = "product";
  else if (d && polyLike(t)) sp.form = "reduced";
};
// Programme du jour : le format change d'un jour à l'autre ; l'équilibre se fait sur 7 jours.
// 22.11 : textes courts (une ligne sur téléphone : pas de saut quand on change de format).
const DRILL_OK = {}; /* Engine.drillable (26.11) */
/* Notions de problèmes à mettre en équation : jamais en série d'automatismes (Engine.isDrill ; revue p5, n° 6). */
const NO_DRILL = ["probeq", "probeq2", "sysprob", "probrat", "decprob"];
const FORMATS = {
  defi: { label: "🏔️ Défi du jour", slots: ["defi4"], text: "Un seul problème, prends ton temps." },
  /* 25.11 (séance de 5 minutes) : 6 calculs au lieu de 8. */
  auto: { label: "⚡ Série d'automatismes", slots: ["drill", "drill", "drill", "drill", "drill", "drill"], text: "6 questions rapides, enchaînées." /* 09.12 (rapport de testeur du 08.12) : ex « 6 calculs rapides » ; toutes ne sont pas des calculs (lire, reconnaître…) ; niveau 1 et automatisme (isDrill) garantis à la séance */ },
  app: { label: "🧩 Applications", slots: ["app", "app", "app"], text: "Trois questions de fond." },
  mixte: { label: "⚖️ Mixte", slots: ["drill", "app", "defi"], text: "Automatisme, application, défi." },
  revision: { label: "🧠 Révision", slots: ["rev", "rev", "rev", "rev"], text: "Tes notions à revoir aujourd'hui." },
  /* 12.12 (/app, décision de l'enseignant : « visualisations au centre », nom « 🎬 Visualisation » validé) : séance du jour à part
     entière (filon, pépites) : une visualisation en plein écran, puis 3 questions sur sa notion (2 pour un élève en grande
     difficulté). Tirée d'office par la rotation (chooseFormat) au bon moment ; jamais sans visualisation non vue depuis
     VISU_GAP jours (Engine.visuPick) ; seulement les visualisations contrôlées en plein écran (VISU.FORMAT, src/visu.js). */
  visu: { label: "🎬 Visualisation", slots: ["app", "app", "app"], text: "Une animation, puis 3 questions." },
};
/* 15.12 (enseignant) : « ⚖️ Mixte » (automatisme, application, défi) = séance par défaut ; les autres formats plus rares
   (répartition sur 4 semaines simulées : tools/archive/app_commentaires_15-12.md). Avant : { defi: 2, auto: 2, app: 1, mixte: 1, revision: 1, visu: 1 }. */
const WEEK = { mixte: 5, defi: 1, auto: 1, app: 1, revision: 1, visu: 2 }; /* 16.12 : visu 1 → 2 (avec Mixte à 5, la Visualisation tombait à ≈ 0,3–0,6 fois par semaine ; règle : environ une fois par semaine, tests/visu_seance.html) */
/* 16.12 (/contenu, décision de l'enseignant du 15.12 « entrelacement en premier » ; Rohrer et al., 2020) : PRATIQUE ENTRELACÉE
   dans Révision et Jour J (Révision ciblée, dernier tour). Familles à confusion : notions proches dont l'élève doit CHOISIR la
   méthode. Règle de tirage (planSlots, planPrep, mixOrder) : une notion déjà vue (travaillée, ou vue / en cours en classe) d'une
   famille déjà tirée passe d'abord ; deux questions de suite jamais sur la même notion ; Jour J : au lieu de répéter une notion,
   une notion voisine déjà vue hors du test (niveau 2 au plus, jamais pour l'élève en grande difficulté). Sans indice de
   méthode (mixHint, app.js) ; étiquette « 🧠 Révision » jusqu'à la réponse. Contrôles : tests/seance.html. */
const MIX_F = "eq1 eqfrac eq2 eq2fact eq2disc sys2 bicarre eq3 eqspec eqirr formule|probeq probeq2 sysprob|ineq ineq2 ineqfrac sysineq|distrib factor factor2 idrem reduire parenth monomes polyop|pyth pythfig pythrec thales thalesrec trigo simil cercthales euclide|aire1 aire2 aire3 perim disque grandmanq volpave vol voldecomp airelat volcone volcomp volmanq airepyr|ulong uaire uvol ucomp|prop proptab pct pctvar fractout echelle change agrand vitesse gquot|decadd decmul decdiv|reladd rel prio|fracadd fracmul fracops|puiss pow9 sci scicalc rac racprop carres|arith multdiv premiers divcrit|angtype angtri angles quadri".split("|").map((f) => f.split(" "));
const MIX_B = 0.8; /* bonus de tirage d'une notion de la même famille (planSlots, Révision) */
const mixFam = (a, b) => a !== b && MIX_F.some((f) => f.includes(a) && f.includes(b));
const VISU_GAP = 14; /* jours : une visualisation vue (séance, leçon, rappel, « Je sais… ») ne revient pas en séance avant */

// ---------- Mathélo : score de type Elo ----------
// Année HarmoS équivalente : CH 9e–11e = 9–11 ; FR 6e = 8 … 3e = 11.
const harmos = (system, grade) => (system === "FR" ? grade + 2 : grade);
// Score d'une question : niveau scolaire de la notion + difficulté.
function itemRating(profile, id, d) {
  const n = NOTIONS.find((x) => x.id === id);
  // Niveau propre à la notion : l'année où elle apparaît au CO / Collège. Reprise plus tard en MP : demi-écart en plus.
  /* 24.11 : Math.min, pour une notion ouverte au Collège après la MP (stats, quartiles : 4e Collège, MP 2e) */
  const pl = placeOf(n, profile) || n.CH || n.MP || n.FR, base = profile.system === "CH" && n.CH ? Math.min(n.CH[0], pl[0]) : pl[0];
  const g = base + Math.max(0, pl[0] - base) / 2;
  return 700 + (harmos(profile.system, g) - 8) * 150 + 40 + (d - 1) * 130;
}
// Échelle de référence (sans données partagées) : Mathélo typique en fin d'année par niveau HarmoS.
const ELO_REF = [[8, 850], [9, 1000], [10, 1150], [11, 1300], [12, 1450], [13, 1600], [14, 1750], [15, 1900]]; // 22.11 : 3e et 4e du Collège
function eloLabel(profile, r) {
  const sys = (typeof SYSTEMS_HIDDEN !== "undefined" && SYSTEMS_HIDDEN[profile.system]) || SYSTEMS[profile.system] || { grades: [] }; // 22.11 : France masquée ; 06.12 : liste complète d'abord (SYSTEMS.FR = classes prêtes seulement)
  const name = (h) => { const g = sys.grades.find(([gg]) => harmos(profile.system, gg) === h); return g ? g[1] : h === 12 ? (profile.system === "FR" ? "2nde" : "1re du Collège") : h === 13 ? (profile.system === "FR" ? "1re" : "2e du Collège") : h === 14 || h === 15 ? (h - 11) + "e du Collège" : h + "e"; };
  let lvl = ELO_REF[0];
  for (const ref of ELO_REF) if (r >= ref[1] - 75) lvl = ref;
  const h = lvl[0], gap = r - lvl[1];
  const adj = gap >= 60 ? "solide" : gap <= -40 ? "en route vers la fin" : "typique de fin";
  return r < ELO_REF[0][1] - 75 ? "En route vers la fin de " + name(8) : "Niveau " + adj + (adj === "solide" ? " de " : " de ") + name(h);
}

// Correction en étapes (étape 0 de l'aide pas à pas, 14.11) : pour les questions sans guide interactif,
// le corrigé est découpé en étapes que l'élève dévoile une à une. Coupure après « . » ou « ; » (hors formules
// \( … \) et hors balises), sinon devant « , donc » / « , soit » ; moins de 2 étapes → pas de découpage.
function splitSol(html) {
  const t = String(html || ""), cut = (re) => {
    const parts = []; let depth = 0, tag = false, last = 0;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (t.startsWith("\\(", i)) depth++; else if (t.startsWith("\\)", i)) depth = Math.max(0, depth - 1);
      else if (c === "<") tag = true; else if (c === ">") tag = false;
      if (depth || tag) continue;
      const m = re.exec(t.slice(i, i + 8));
      if (m && m.index === 0) { const end = i + m[1].length; parts.push(t.slice(last, end).trim()); last = end; i = end - 1; }
    }
    parts.push(t.slice(last).trim());
    return parts.filter((p) => p.replace(/<[^>]+>/g, "").trim().length > 1);
  };
  let p = cut(/^([.;] )(?=[A-ZÀ-Ý(\\<]|[a-zà-ÿ])/);
  if (p.length < 2) p = cut(/^(,)(?= (donc|soit|puis|d'où) )/);
  if (p.length >= 2 && p.length <= 6) return p;
  // Sinon : la plus longue chaîne de calcul \( a = b = c \) ou \( … \iff … \) est dévoilée relation par relation.
  let best = null;
  for (const m of t.matchAll(/\\\(([\s\S]*?)\\\)/g)) {
    const cuts = []; let dep = 0;
    for (let i = 0; i < m[1].length; i++) {
      const c = m[1][i]; if (c === "{") dep++; else if (c === "}") dep--;
      if (dep) continue;
      if (c === "=" && m[1][i - 1] !== "\\" && m[1][i + 1] !== "=") cuts.push(i);
      else if (m[1].startsWith("\\iff", i)) cuts.push(i);
    }
    if (cuts.length >= 2 && (!best || cuts.length > best.cuts.length)) best = { m, cuts };
  }
  if (!best) return null;
  const { m, cuts } = best, before = t.slice(0, m.index), after = t.slice(m.index + m[0].length);
  const steps = cuts.slice(1).map((c) => before + "\\(" + m[1].slice(0, c).trim() + "\\)");
  steps.push(t);
  return steps.length <= 6 ? steps : [...steps.slice(0, 4), t];
}

// Question triviale ? (règle du 14.11, contrôlée aussi par tests/trivial.html)
// - écriture neutre visible : « + 0 », « - 0 », « · 1 », « × 1 », exposant 1 ;
// - réponse lisible dans l'énoncé alors que deux données sont égales (ex. « 5 cahiers coûtent 30 CHF ; combien coûtent 5 cahiers ? ») ;
// - réponse 0 ou ±1 : écartée aux deux premiers essais seulement (fréquence divisée, mais encore possible quand c'est le sujet).
function trivialQ(q, k) {
  const raw = String(q.q || "").replace(/<[^>]+>/g, " ");
  if (/(^|[^\d.,{}])[+-]\s*0(?![\d.,{])/.test(raw)) return "terme nul";
  if (/\\cdot\s*1(?![\d.,{])|×\s*1(?![\d.,{])|\^\s*\{?\s*1\s*\}?(?![\d.,{])/.test(raw)) return "facteur ou exposant 1";
  const sp = q.spec || {};
  if (sp.kind !== "value" || typeof sp.value !== "number") return "";
  const nums = (raw.replace(/\{,\}/g, ".").replace(/[\^_]\s*(\{[^}]*\}|-?\d)/g, " ").replace(/\\[a-zA-Z]+/g, " ").match(/-?\d+(?:[.,]\d+)?/g) || []).map((t) => +t.replace(",", "."));
  if (!q.shownOk && nums.includes(sp.value) && new Set(nums).size < nums.length) return "réponse dans l'énoncé, données égales";
  /* 26.11 (agent perco) : question à choix numérotés (q.choix = nombre de propositions) : « 1 » est une réponse comme une autre. */
  /* 12.12 (commentaire eqverif-3-uaz) : q.compte = nombre d'éléments d'une liste qui conviennent : 0 et 1 sont des réponses comme les autres
     (sinon le tirage refait les « 1 » et la réponse devient prévisible). */
  if (k < 2 && !q.choix && !q.compte && (sp.value === 0 || Math.abs(sp.value) === 1)) return "réponse 0 ou ±1";
  return "";
}

// Réponse visible par coïncidence (audit 14.11) : la valeur attendue (entier, |v| > 1) figure parmi les nombres de l'énoncé,
// hors questions à choix dans une liste. Le tirage l'évite quand il peut (préférence, pas interdiction).
function answerShown(q) {
  const sp = q.spec || {}, raw = String(q.q || "").replace(/<[^>]+>/g, " ");
  // q.shownOk (20.11) : la réponse est par nature une des données (mode, médiane, quartile d'une série).
  if (q.shownOk || q.choix || sp.kind !== "value" || !Number.isInteger(sp.value) || Math.abs(sp.value) < 2 || /ces nombres|parmi|lequel|laquelle/i.test(raw)) return false;
  const nums = (raw.replace(/\{,\}/g, ".").replace(/\\[a-zA-Z]+/g, " ").match(/-?\d+(?:[.,]\d+)?/g) || []).map((t) => +t.replace(",", "."));
  return nums.includes(sp.value) || nums.includes(-sp.value);
}

// Forme d'une question : l'énoncé sans les nombres (deux questions de même forme ne diffèrent que par les valeurs).
const qForm = (q) => String(q.q || "").replace(/\d+(?:[.,]\d+|\{,\}\d+)?/g, "#").replace(/\s+/g, " ");
/* 29.11 : forme d'une question pour la règle de maîtrise (ctx, sinon le début de l'énoncé sans ses nombres). */
/* Empreinte courte (base 36) : seule l'égalité compte, et le journal reste léger (stockage, code de sauvegarde). */
const formKey = (q) => { const t = (q && (q.ctx || qForm(q).slice(0, 60))) || ""; if (!t) return ""; let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };

/* 29.11 (commentaires de l'auteur, page-mon-tresor : « la maîtrise juste après une bonne réponse, c'est trop rapide ! Il faut
   plusieurs succès sans erreur » ; page-mes-competences : « 6 partout après 3 questions dont 2 quasi identiques »).
   Règle (proposée par Claude, en attente de validation sur captures) : une notion est MAÎTRISÉE avec au moins 3 réussites
   du premier coup, sur au moins 2 jours différents, dont une au niveau 2 ou plus, sans échec dans ses 3 dernières
   tentatives (et toujours m ≥ 0,7). Journal s.att = [jour, niveau, résultat 1 / 0,5 / 0, forme] (12 au plus), tenu par
   Engine.record et placementResult (« trop facile » n'y entre pas : peu fiable). Une seule fonction, Engine.mastered,
   pour la carte de progression, « Ma semaine » (notions consolidées), les badges, le chapitre en classe.
   Migration (Engine.migrate, une fois : state.mxv) : notion déjà maîtrisée avec au moins 3 réussites du premier coup
   (s.ok ≥ 3) → acquise (s.mx), elle le reste jusqu'au prochain échec ; maîtrisée sur moins de 3 réussites (positionnement
   seul, une ou deux bonnes réponses) → suit la nouvelle règle (« en route »). */
/* 29.11 (commentaire de l'auteur, combi-3-tza : « question très proche de la première de la série ») : deux questions
   JUMELLES = même notion et même ctx, ou même énoncé à nombres près (mots de 4 lettres ou plus, hors formules : au moins
   60 % de mots communs), d'un niveau à l'autre aussi. Engine.make évite une jumelle d'une question déjà répondue le même
   jour (séance, « Me tester », test rapide : state.todayQ, tenu par Engine.record). */
const STOPW = new Set(["combien", "calcule", "quelle", "quel", "quels", "quelles", "dans", "avec", "pour", "sont", "est-ce", "cette", "entre", "leur"]);
const qWords = (t) => new Set((String(t || "").replace(/\\\(.*?\\\)|<[^>]*>/g, " ").toLowerCase().match(/\p{L}{4,}/gu) || []).filter((w) => !STOPW.has(w)));
function twinQ(a, b) {
  if (!a || !b || a.id !== b.id) return false;
  if (a.ctx && a.ctx === b.ctx) return true;
  const A = a.w || qWords(a.q), B = b.w || qWords(b.q); if (!A.size || !B.size) return false;
  let c = 0; for (const w of A) if (B.has(w)) c++;
  return c / Math.min(A.size, B.size) >= 0.6 && c / Math.max(A.size, B.size) >= 0.45;
}
const MASTER = { ok: 3, days: 2, hi: 2, last: 3, keep: 12 };
function masteryLog(s, d, r, f) {
  const a = Array.isArray(s.att) ? s.att : [];
  a.push([day(), d || 1, r, f || ""]); s.att = a.slice(-MASTER.keep);
  if (r === 0) delete s.mx; // échec : une maîtrise acquise avant le 29.11 se regagne selon la nouvelle règle
}
function masteryProof(att) {
  const A = Array.isArray(att) ? att.filter((x) => Array.isArray(x)) : [], ok = A.filter((x) => x[2] === 1);
  return ok.length >= MASTER.ok && new Set(ok.map((x) => x[0])).size >= MASTER.days && ok.some((x) => x[1] >= MASTER.hi)
    && !A.slice(-MASTER.last).some((x) => x[2] === 0);
}

/* 16.12 (/contenu, pilote 3 « cause de l'erreur », cahier suivi/pistes_asie_cahier_2026-12-15.md validé le 15.12 soir) : un piège reconnu
   note sa cause : cause = notion de la leçon, ck = clé ci-dessous. [notions où il apparaît, motif du message, cause, « Ça vient de : … »,
   question éclair (notion niveau 1, forme)], servie plus tard dans À polir. CO romand 9e–11e, cause au programme de la classe. */
const CAUSES = {
  signes: [/^(puiss|carres|valnum)$/, /pair de facteurs négatifs|^Exposant (im)?pair :|(carré|cube) d'un nombre négatif est|\(-\d+\)\^\{?\d+\}? = \d+,? \(?positif/, "rel", "la règle des signes (puissance d'un nombre négatif)", "rel", /puiss-par/],
  oppose: [/^(distrib|reduire|eq1)$/, /^Le « [−-] » (devant (\(|la parenthèse|la base|la seconde|l'aire|le \d+e carré)|change le signe de TOUS|s'applique à tout)/, "reladd", "l'opposé d'une somme, \\(-(a - b) = -a + b\\)", "reladd", /moins-negatif|ecriture-qcm/],
  transpo: [/^eq1$/, /^Le nombre -?[\d,.]+ change de membre/, "reladd", "l'opposé (un terme qui change de membre change de signe)", "reladd", /moins-negatif|moins-positif/],
  distrib: [/^(distrib|eq1)$/, /^(Le facteur|Le \d+|On) multiplie (tous|TOUS|chaque terme|toute)/, "distrib", "la distributivité (le facteur multiplie chaque terme)", "distrib"],
  fracden: [/^frac(add|ops)$/, /^On n'(additionne|opère)( jamais| pas)( sur)? (pas )?les dénominateurs|^On ne soustrait pas les dénominateurs|^Dénominateur commun d'abord|^C'est le résultat d.{1,12}: on met les fractions au même dénominateur/, "fracadd", "l'addition de fractions (dénominateur commun d'abord)", "fracadd"],
  expo: [/^(puiss|carres|valnum)$/, /\^\{?-?\d+\}? n'est pas [\d{},]+ (\\cdot|·)|, c'est [\d{},]+ (\\cdot|·) [\d{},]+, pas|par (lui|elle)-même, pas par|\^\{?\d\}? = [a\d{},]+ (\\cdot|·) [a\d{},]+, pas|\^\{?\d\}? veut dire|^Le carré de [\d{},]+ n'est pas/, "puiss", "le sens de l'exposant, \\(x^2 = x \\cdot x\\) et non \\(2x\\)", "puiss", /signe/],
  coef: [/^pctvar$/, /pourcentages ne s'additionnent|additionner les pourcentages|ne portent pas sur le même|ne redonne pas le prix de départ|portait sur l'ancien|pas la variation inverse|sur le NOUVEAU prix/, "pct", "le coefficient multiplicateur (+20 % puis −20 %, c'est \\(\\times 1{,}2 \\times 0{,}8\\))", "pctvar", /coef/],
  hypo: [/^pyth(fig)?$/, /est l'hypot[ée]nuse|\(l'hypot[ée]nuse\)|l'hypot[ée]nuse du mauvais|plus (courte|long) que l'hypot|HYPOTÉNUSE \(côté|c'est une cathète|extrémité de l'hypot|hypot[ée]nuse est le plus long|au contraire le plus long|^Ici on cherche une cathète/, "pyth", "l'hypoténuse, le côté opposé à l'angle droit", "pyth", /hyp-nom|egalite|angle-droit|hyp-longueurs/],
  uaire: [/^uaire$/, /^Pour les aires, on (multiplie|divise) par \d+ à chaque rang|^Deux rangs|facteur des longueurs|\(et non \d+\)/, "uaire", "les unités d'aire, \\(1\\ \\text{m}^2 = 100\\ \\text{dm}^2\\)", "uaire", /conv-rang|egal-qcm/],
  divrel: [/^eq1$/, /signe.{0,20}divis\w* par \(?-\d|divise par -\d+, ce qui change le signe/, "rel", "la division des relatifs, \\((-15) : (-5) = 3\\)", "rel", /division/],
};
function causePieges(id, P, traps) {
  if (!P || P.system !== "CH" || P.track === "mp" || P.grade > 11) return traps;
  return traps.map((t) => {
    const m = t && typeof t === "object" && !t.cause && String(t.m || "").replace(/<[^>]*>|\\[()]/g, "");
    const k = m && !/fait une erreur|ne trouvent pas/.test(m) && Object.keys(CAUSES).find((x) => CAUSES[x][0].test(id) && CAUSES[x][1].test(m));
    const n = k && NOTIONS.find((x) => x.id === CAUSES[k][2]), pl = n && placeOf(n, P);
    return pl && pl[0] <= P.grade ? { ...t, cause: CAUSES[k][2], ck: k } : t;
  });
}

/* 14.12 : pièges de même valeur numérique fusionnés (voir finalize). */
function fusionPieges(traps) {
  const out = [];
  for (const t of traps) {
    if (!t || typeof t !== "object" || typeof t.v !== "number" || !isFinite(t.v)) { out.push(t); continue; }
    const k = out.findIndex((u) => u && typeof u === "object" && typeof u.v === "number" && (u.v === t.v || Math.abs(u.v - t.v) <= 1e-9 * Math.max(Math.abs(u.v), Math.abs(t.v))));
    if (k < 0) { out.push(t); continue; }
    const m1 = String(out[k].m || "").trim(), m2 = String(t.m || "").trim();
    if (!m2 || m2 === m1 || out[k].fusion) continue;
    if (out[k].ck !== t.ck) { out[k] = { ...out[k] }; delete out[k].cause; delete out[k].ck; } /* 16.12 : deux erreurs possibles, cause incertaine */
    out[k] = { ...out[k], fusion: true, m: !m1 ? m2 : "Deux erreurs mènent à ce résultat. " + m1 + (/[.!?]$/.test(m1.replace(/<[^>]+>|\\\)/g, "")) ? "" : ".") + "<br>Ou bien : " + m2 };
  }
  return out;
}

/* 07.12 nuit : décimaux de calculatrice des corrigés (« = 58,3333333333 » → « ≈ 58,33 »), voir finalize */
/* 07.12 (testeur Suisse, non-régression, n° 2 : « 10^{-6} ≈ 0,000001 ») : une suite de zéros n'est pas une période */
const longPeriodic = (f) => { const g = f.slice(0, -1); return /([1-9])\1\1$/.test(g) || /(\d\d)\1$/.test(g) && !/00$/.test(g) || /(\d\d\d)\1$/.test(f) && !/000$/.test(f) || "142857142857".includes(f.slice(0, 6)); };
const approxNum = (neg, i, f, sep) => { const x = +(i + "." + f), lz = (f.match(/^0*/) || [""])[0].length, k = x >= 10 ? 2 : x >= 1 ? 3 : Math.max(4, lz + 3), r = String(+x.toFixed(k)).split("."); return neg + r[0] + (r[1] ? sep + r[1] : ""); };
const longOk = (i, f) => longPeriodic(f) || f.replace(/^0+/, "").length >= 8;
/* 07.12 (testeur Suisse, non-régression, n° 3 : « ≈ 666,67 » affiché alors que la réponse attendue est la fraction exacte) : un
   périodique tronqué qui est une fraction de petit dénominateur s'écrit « = \frac{2000}{3} \approx 666{,}67 ». */
const fracOf = (i, f) => { if (!longPeriodic(f)) return null; const x = +(i + "." + f), tol = 1.5 * 10 ** -f.length; for (let d = 2; d <= 60; d++) { const n = Math.round(x * d); if (n && n % d && Math.abs(n / d - x) < tol) return [n, d]; } return null; };
const approxStr = (s) => (s.indexOf("{,}") < 0 ? (s.indexOf("\\(") < 0 && /,\d{6}/.test(s) ? s.replace(/(=)(\s*)(-?)(\d+),(\d{6,})(?!\d|\s*(?:…|\.\.\.))/g, (all, op, sp, neg, i, f) => { if (!longOk(i, f)) return all; const fr = fracOf(i, f); return (fr ? "=" + (sp || " ") + neg + fr[0] + "/" + fr[1] + " " : "") + "≈" + (sp || " ") + approxNum(neg, i, f, ","); }) : s)
  : s.replace(/^\\\((-?)(\d+)\{,\}(\d{6,})\\\)/, (all, neg, i, f) => { if (!longOk(i, f)) return all; const fr = fracOf(i, f); return "\\(" + (fr ? neg + "\\frac{" + fr[0] + "}{" + fr[1] + "} " : "") + "\\approx " + approxNum(neg, i, f, "{,}") + "\\)"; }).replace(/(=|\\approx)(\s*)(-?)(\d+)\{,\}(\d{6,})(?![\d{]|\s*(?:\\[lc]?dots|…|\.\.\.))/g, (all, op, sp, neg, i, f) => {
  if (!longOk(i, f)) return all; const fr = op === "=" && fracOf(i, f);
  return (fr ? "=" + (sp || " ") + neg + "\\frac{" + fr[0] + "}{" + fr[1] + "} " : "") + "\\approx" + (sp || " ") + approxNum(neg, i, f, "{,}");
}));
/* 07.12 nuit (testeur 11e, 5e ronde, n° 4 : « BC = 3 · 15/5 ≈ 9 m », « √225 ≈ 15 », « 360/4,5 ≈ 80 ») : « ≈ » écrit en dur dans
   les générateurs devant une valeur exacte. Si le calcul de gauche est purement numérique (sans π, lettre ni unité) et vaut
   exactement le nombre de droite, « ≈ » devient « = ». Au moindre doute (expression non lue), on ne touche à rien. */
const exNorm = (e) => { let s = e.replace(/\\left|\\right|\\[,;!:]|\\ |~|\\quad/g, " ").replace(/\{,\}/g, ".").replace(/(\d),(?=\d)/g, "$1.").replace(/(\d)['’\u202f](?=\d{3})/g, "$1")
    .replace(/\\(?:cdot|times)|[·×⋅]/g, "*").replace(/\\div|÷|:/g, "/").replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/³/g, "^3"), k = 0;
  for (let p = ""; p !== s && k++ < 12;) { p = s; s = s.replace(/\^\{([^{}]*)\}/g, "^($1)").replace(/\\sqrt\{([^{}]*)\}/g, "√($1)").replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))"); }
  return /[{}\\a-zA-Zπ]/.test(s) ? null : s; };
const exEval = (e) => { const s = exNorm(e); if (s === null || !/\d/.test(s)) return null; let i = 0; const t = s.replace(/\s+/g, "");
  const num = () => { const m = /^\d+(?:\.\d+)?/.exec(t.slice(i)); if (!m) return NaN; i += m[0].length; return +m[0]; };
  const atom = () => { if (t[i] === "(") { i++; const v = add(); if (t[i] !== ")") return NaN; i++; return v; } if (t[i] === "√") { i++; const v = pow(); return v >= 0 ? Math.sqrt(v) : NaN; } if (t[i] === "-") { i++; return -pow(); } return num(); };
  const pow = () => { const b = atom(); if (t[i] === "^") { i++; const x = t[i] === "-" ? (i++, -atom()) : atom(); return b ** x; } return b; };
  const mul = () => { let v = pow(); for (;;) { if (t[i] === "*") { i++; v *= pow(); } else if (t[i] === "/") { i++; v /= pow(); } else if (t[i] === "(" || t[i] === "√") v *= pow(); else return v; } };
  const add = () => { let v = mul(); while (t[i] === "+" || t[i] === "-") { const o = t[i++]; v = o === "+" ? v + mul() : v - mul(); } return v; };
  const v = add(); return i === t.length && Number.isFinite(v) ? v : null; };
const exSame = (a, b) => a !== null && b !== null && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
/* 07.12 nuit (non-régression 6, n° 2 : « 4t + 4 ≈ 4t ») : une unité est séparée du nombre (espace ou \\,), jamais une lettre collée */
const EX_UNIT = /^(?:\s*\\[ ,;])*\s*(?:\\(?:text|mathrm)\{[^{}]*\}|(?<=\s|\\[ ,;])[a-zA-Zµ%°€]+[²³]?(?:\/[a-zA-Z]+)?)?\s*[.,;]?\s*$/;
/* n° 3 (« 3 + 0,83 = 3,83 h » alors que 0,83 était arrondi) : nombres écrits après un « ≈ » du même texte ; un calcul qui en contient un reste « ≈ » */
const exRounded = (s) => new Set((s.match(/(?:≈|\\approx)\s*-?\d[\d'’\u202f]*(?:(?:\{,\}|,)\d+)?/g) || []).map((m) => m.replace(/^(?:≈|\\approx)\s*/, "").replace(/\{,\}/g, ",").replace(/['’\u202f]/g, "")));
const exUsesRounded = (L, RS) => RS.size > 0 && (L.replace(/\{,\}/g, ",").replace(/(\d)['’\u202f](?=\d{3})/g, "$1").match(/\d+(?:,\d+)?/g) || []).some((n) => RS.has(n) && /,/.test(n));
const exactFormula = (f, RS = new Set()) => { const P = f.split(/(\\approx|≈|=|<|>|\\le(?:q)?|\\ge(?:q)?|\\Rightarrow|\\iff|\\quad|\\text\{[^{}]*\}|,\s|;)/);
  for (let k = 1; k < P.length - 1; k += 2) { if (P[k] !== "\\approx" && P[k] !== "≈") continue;
    const L = P[k - 1], Rm = /^\s*(-?[\d\s{},'’.]+(?:\s*\\cdot\s*10\^\{?-?\d+\}?)?)/.exec(P[k + 1]); if (!Rm || !EX_UNIT.test(P[k + 1].slice(Rm[0].length))) continue;
    if (!exUsesRounded(L, RS) && exSame(exEval(L), exEval(Rm[1]))) P[k] = P[k] === "≈" ? "=" : "="; }
  return P.join(""); };
const exactPlain = (s, RS = new Set()) => s.replace(/((?:[\d'’()√²³^+\-−·×÷:/ ]|,(?=\d))+?)\s*≈\s*(-?\d[\d'’\u202f]*(?:,\d+)?)(?=(?:\s+[a-zA-Zµ%°€][a-zA-Z/²³]*)?(?:[\s.,;)]|$))/g, (m, L, R) => {
  /* n° 2 : la gauche ne commence pas au milieu d'un calcul (préfixe ôté = espaces et « : » seulement) */
  const pre = (L.match(/^[\s:/·×÷+)−\-]+/) || [""])[0], l = L.slice(pre.length); return /\d/.test(l) && !/[^\s:]/.test(pre) && !exUsesRounded(l, RS) && exSame(exEval(l), exEval(R)) ? m.replace(/≈/, "=") : m; });
const exactEq = (s) => typeof s !== "string" || !/≈|\\approx/.test(s) ? s : (() => { const RS = exRounded(s); return s.split(/(\\\([\s\S]*?\\\))/).map((t, i) => i % 2 ? "\\(" + exactFormula(t.slice(2, -2), RS) + "\\)" : exactPlain(t, RS)).join(""); })();
/* 07.12 (testeur Suisse, non-régression, n° 1 : énoncé et consigne d'étape de fracper touchés) : seulement les textes de corrigé —
   sol, hint, hints, messages des pièges, sol des étapes et des parties. Jamais l'énoncé, les consignes ni les réponses. */
const approxLong = (q) => { if (!q || typeof q !== "object") return q; const A = (t) => (typeof t === "string" ? approxStr(exactEq(t)) : t), r = { ...q };
  if ("sol" in q) r.sol = A(q.sol); if ("hint" in q) r.hint = A(q.hint); if (Array.isArray(q.hints)) r.hints = q.hints.map(A);
  if (Array.isArray(q.traps)) r.traps = q.traps.map((t) => (t && typeof t === "object" ? { ...t, m: A(t.m) } : t));
  if (Array.isArray(q.guide)) r.guide = q.guide.map((g) => (g && typeof g === "object" ? { ...g, sol: A(g.sol) } : g));
  if (Array.isArray(q.parts)) r.parts = q.parts.map((x) => (x && typeof x === "object" && "sol" in x ? { ...x, sol: A(x.sol) } : x));
  return r; };
const Engine = {
  newState(profile) {
    const h = harmos(profile.system, profile.grade);
    const start = 700 + (h - 8) * 150 + 100;
    return { v: STATE_V, profile, notions: {}, streak: { count: 0, last: null }, history: [], created: day(), mxv: 1 /* 29.11 : règle de maîtrise dès le départ */, elo: { r: Math.round(start), n: 0, log: [] } };
  },

  // Notions du programme jusqu'à l'année de l'élève. Années précédentes : vues. Année en cours : « à venir » ;
  // elles s'ouvrent dans l'ordre du référentiel (unlock), sans rien demander à l'élève.
  /* 13.12 (auteur : « quand j'explore au hasard, à quelles classes s'adresse la question ? si plusieurs, les indiquer ») :
     classes du MÊME système où la notion est « de l'année » (catalog → current) et où cette forme n'est pas écartée (horsCO,
     testé sur ce tirage). Libellés de SYSTEMS ; aucune classe MP (filière à part). */
  classesFor(id, q, profile) {
    const sys = (profile && profile.system) || "CH", S = (typeof SYSTEMS_HIDDEN !== "undefined" && SYSTEMS_HIDDEN[sys]) || SYSTEMS[sys];
    if (!S || (profile && profile.track === "mp")) return [];
    const out = []; let prevHors = false; /* notion présente l'année d'avant, mais cette forme y était écartée */
    for (const [g, lab] of S.grades) {
      const p = sys === "FR" ? { system: "FR", grade: g, track: g >= 10 ? "lycee" : "college" } : { system: "CH", grade: g, track: "college", niv: g >= 14 ? "R" : undefined };
      let n = null; try { n = this.catalog(p).find((c) => c.id === id); } catch (e) { n = null; }
      const hors = !!(n && q && horsCO({ profile: p }, id, q));
      /* forme qui n'entre qu'à partir de cette classe (HORS_FR, HORS_CO… : ex. probtot de 1re, forme de Tle) : comptée dans la première classe où elle est permise */
      if (n && !hors && (n.current || prevHors)) out.push({ grade: g, label: lab });
      prevHors = !!(n && hors);
    }
    return out;
  },
  catalog(profile) {
    /* 25.11 soir (décision de l'enseignant : « distinguer normal et renforcé en 3e–4e ») : au Collège de Genève, 3e et 4e,
       les notions niv: "R" (MA2, niveau renforcé) ne sont proposées qu'aux élèves de MA2. Sans choix : MA1. */
    const ma1 = profile.system === "CH" && profile.track !== "mp" && profile.grade >= 14 && profile.niv !== "R";
    /* 27.11 (agent primaire) : automatismes de fin de primaire (n.prim, src/primaire.js) jamais au catalogue : servis par PRIM.inject seulement */
    return NOTIONS.filter((n) => { const pl = placeOf(n, profile); return pl && pl[0] <= profile.grade && !(ma1 && n.niv === "R") && !n.prim && !(profile.system === "FR" && typeof FR_HIDE !== "undefined" && (FR_HIDE[profile.grade] || []).includes(n.id)); }).map((n) => {
      const [g] = placeOf(n, profile);
      // Matu : une notion est « de l'année » si son chapitre Sésamath est celui de l'année (Ma1 = 1re, Ma2 = 2e).
      /* 25.11 (audit France) : chapitres Sésamath du Collège de Genève pour les profils suisses seulement (une Tle française, grade 12,
         recevait les chapitres de 1re du Collège comme « de l'année » : relatifs, Pythagore, puissances…). */
      const yr = "M" + (profile.grade - 11), sesa = profile.system === "CH" && profile.track !== "mp" && profile.grade >= 12 && typeof ORDRE_THEME !== "undefined" &&
        [(ORDRE_THEME.MATU || {})[n.id], (ORDRE_THEME.MATU_ALT || {})[n.id], (ORDRE_THEME.MATU_REP || {})[n.id]].some((k) => (k || "").startsWith(yr));
      /* 25.11 (agent col34) : MATU_REP = reprises d'une année précédente rangées dans un chapitre de l'année (3e, « 1. Prérequis ») :
         « de l'année » (current), mais statut « vu » (g < grade), donc pas « nouvelles ». */
      const coYear = this.coChap(profile, n.id, true);
      // 22.11 (seconde FR) : « again » liste des années suisses ; pour la France, on lit againFR (sinon une notion reprise en 10e
      // suisse devenait « de l'année » en 2nde, grade 10 aussi).
      /* 04.12 après-midi (/contenu, 2nde française) : FR_SHOW[classe] = notions d'une classe antérieure reprises comme « de l'année » dans une
         classe française (automatismes de géométrie de 2nde : pyth, thales, trigo ; morceau fr10 de fr_act.js) */
      const again = sesa || coYear || (profile.track !== "mp" && ((profile.system === "FR" ? n.againFR : n.again) || []).includes(profile.grade)) || (profile.system === "FR" && typeof FR_SHOW !== "undefined" && (FR_SHOW[profile.grade] || []).includes(n.id));
      /* 28.11 (nickel 10e, ch. 7) : exemple de la notion propre à la classe (TXT_CO : « Développer » sans double distributivité en 10e) */
      const tc = txtCO(profile, n.id), ex = tc && tc.ex ? tc.ex : n.ex;
      /* 26.11 : libellé du collège français (fr_couv.js) ; 29.11 : libellé propre à la classe (TXT_CO, « Prouver en algèbre » en 11e) */
      /* 04.12 : labelG = libellé propre à une classe française ; FR_HIDE (filtre ci-dessus, morceau fr4 de fr_act.js) = notions retirées d'une classe française */
      const label = nLabelP(profile, n.id); /* 15.12 : même règle partout (nLabelP) */
      return { ...n, label, ex, theme: this.themeKey(profile, n.id), defaultStatus: g < profile.grade ? "vu" : "avenir", current: g === profile.grade || again, again };
    });
  },
  // 22.11 : référentiel « FR » pour un profil français (ordre et chapitres dans ORDRE.FR / ORDRE_THEME.FR, src/fr_2nde.js).
  refOf(profile) { return profile.system === "FR" ? "FR" : profile.track === "mp" ? "MP" : profile.grade >= 12 ? "MATU" : "CO"; },
  // Thème d'une notion selon le référentiel de l'élève (13.11) : matu = thèmes (Algèbre, Fonctions…), MP = chapitres ;
  // CO, ou notion absente du référentiel : les 4 thèmes du CO.
  // CO (élèves suisses, 9e–11e) : chapitre du plan de l'année ; pour une notion d'une année précédente, son dernier chapitre.
  coChap(profile, id, onlyThisYear = false) {
    if (profile.system !== "CH" || profile.grade > 11 || typeof ORDRE_THEME === "undefined") return null;
    const by = (ORDRE_THEME.CO_BY || {})[id];
    if (!by) return null;
    if (by[profile.grade]) return by[profile.grade];
    if (onlyThisYear) return null;
    const ys = Object.keys(by).map(Number).sort((a, b) => a - b), y = ys.filter((v) => v <= profile.grade).pop() ?? ys[0];
    return by[y];
  },
  themeKey(profile, id) {
    const co = this.coChap(profile, id);
    if (co) return "CO." + co;
    const ref = this.refOf(profile), alt = ref === "MATU" && typeof ORDRE_THEME !== "undefined" && ([(ORDRE_THEME.MATU_REP || {})[id], (ORDRE_THEME.MATU_ALT || {})[id]].find((k) => (k || "").startsWith("M" + (profile.grade - 11))) || (ORDRE_THEME.MATU_ALT || {})[id]);
    // Notion sur deux années : le chapitre de l'année de l'élève.
    const k = alt && alt.startsWith("M" + (profile.grade - 11)) ? alt : ref !== "CO" && typeof ORDRE_THEME !== "undefined" && (ORDRE_THEME[ref] || {})[id];
    /* 25.11 (règle de l'auteur, « très important » : chaque système a ses dénominations ; « Nombres et opérations » parle
       à un élève du CO, pas à un collégien français ni au Collège de Genève) : jamais les 4 domaines du PER hors du CO.
       France, collège : domaines des programmes (Nombres et calculs…) ; lycée, notion du collège : idem, « Collège · ».
       Collège de Genève et MP : notion venue du CO → son chapitre du CO (« CO 10e · 6. Puissances et racines »). */
    /* 05.12 nuit (/contenu, 1re française) : FR_THEME_G[classe][notion] = chapitre propre à une classe française (automatismes de 1re rangés en « Automatismes ») */
    if (ref === "FR" && typeof FR_THEME_G !== "undefined" && FR_THEME_G[profile.grade] && FR_THEME_G[profile.grade][id]) return "FR." + FR_THEME_G[profile.grade][id];
    /* 09.12 (/contenu, découpage des chapitres ; testeur 2nde : « c'est le bazar, tout plein de trucs différents dans Nombres et calculs ») :
       France, de la 6e à la Tle, VRAIS chapitres de chaque classe (FR_CHAPITRES, src/fr_college.js, posés dans FR_THEME_G). Notion d'une
       autre classe qui n'est pas au programme de celle de l'élève : chapitre de SA classe (« 6e · Fractions »), replié avec les années
       précédentes ; jamais mélangée dans un chapitre de l'année. */
    if (ref === "FR" && typeof FR_THEME_G !== "undefined") { const n0 = NOTIONS.find((x) => x.id === id), g0 = n0 && n0.FR && n0.FR[0]; if (g0 && FR_THEME_G[g0] && FR_THEME_G[g0][id]) return "FR." + FR_THEME_G[g0][id]; }
    if (ref === "FR" && (!k || profile.grade <= 9)) return "FRD." + frDomain(id);
    if (k) return ref + "." + k;
    const by = typeof ORDRE_THEME !== "undefined" && (ORDRE_THEME.CO_BY || {})[id];
    if (ref !== "CO" && by) { const ys = Object.keys(by).map(Number).sort((a, b) => a - b); return "CO." + by[ys[ys.length - 1]]; }
    return NOTIONS.find((n) => n.id === id).theme;
  },
  // Libellé d'un thème ou chapitre ; chapitre CO d'une autre année : précédé de l'année (« 9e · 10. Calcul littéral »).
  themeLabel(key, profile) {
    const [ref, k] = key.split(".");
    if (!k) return THEMES[key];
    if (ref === "FRD") return (profile && profile.grade >= 10 ? "Collège · " : "") + FR_DOMAINS[k];
    /* Lycée français : chapitre d'une autre année précédé de l'année (« 2nde · Fonctions ») ; 09.12 : collège aussi (« 6e · Fractions »). */
    const fy = ref === "FR" && frYearOf(k);
    if (fy && profile && fy[0] !== profile.grade) return fy[1] + " · " + THEME_LABEL.FR[k];
    const y = ref === "CO" && k.split("C")[0], coElsewhere = profile && this.refOf(profile) !== "CO";
    return (y && profile && +y !== profile.grade ? (coElsewhere ? "CO " : "") + y + "e · " : "") + THEME_LABEL[ref][k];
  },
  // Thèmes présents dans une liste du catalogue, dans l'ordre du référentiel puis ceux du CO.
  // Chapitres CO d'une autre année (révisions) : après ceux de l'année.
  themeOrder(list, profile) {
    const keys = [...new Set(list.map((c) => c.theme))], pos = (k) => {
      const [ref, t] = k.split(".");
      if (!t) return 1000 + Object.keys(THEMES).indexOf(k);
      if (ref === "FRD") return (profile && profile.grade >= 10 ? 600 : 0) + Object.keys(FR_DOMAINS).indexOf(t);
      /* 09.12 : France, chapitres d'une autre classe après ceux de l'année (classe la plus récente d'abord) */
      if (ref === "FR") { const fy = frYearOf(t); return Object.keys(THEME_LABEL.FR).indexOf(t) + (fy && profile && fy[0] !== profile.grade ? 2000 + 1000 * Math.abs(profile.grade - fy[0]) : 0); }
      return Object.keys(THEME_LABEL[ref]).indexOf(t) + (ref === "CO" && profile && +t.split("C")[0] !== profile.grade ? 500 : 0);
    };
    return keys.sort((a, b) => pos(a) - pos(b));
  },
  // Rang dans l'ordre du référentiel (CO, matu ou MP selon l'élève).
  rank(profile, id) {
    // 22.11 : collège français (6e–3e) : progression propre (ORDRE.FR_COL, défini dans fr_college.js), sinon l'ordre du CO.
    if (profile.system === "FR" && profile.grade <= 9 && ORDRE.FR_COL && ORDRE.FR_COL[id] !== undefined) return ORDRE.FR_COL[id];
    const ref = this.refOf(profile);
    const r = (ORDRE[ref] || {})[id] ?? ORDRE.CO[id];
    return r ?? 1000 + NOTIONS.findIndex((n) => n.id === id);
  },
  /* 29.11 : questions répondues aujourd'hui (formes), pour éviter les jumelles dans une séance ou un test. */
  noteToday(state, id, q) {
    if (!q || !q.q) return;
    const T = state.todayQ && state.todayQ.d === day() ? state.todayQ : (state.todayQ = { d: day(), L: [] });
    T.L = [...T.L, { id, ctx: q.ctx || "", q: String(q.q).slice(0, 400) }].slice(-30);
  },
  twinToday(state, q) { const T = state.todayQ; return !!(T && T.d === day() && T.L.some((x) => twinQ(x, q))); },
  twinQ,
  MASTER, // 29.11 : seuils de la règle de maîtrise (lus par les sondes de simulation)
  /* 29.11 : notion maîtrisée (règle ci-dessus, masteryProof) ; s = état de la notion. */
  mastered(s) { return !!s && s.seen > 0 && s.m >= 0.7 && (!!s.mx || masteryProof(s.att)); },
  // Ce qui manque encore pour la maîtrise (textes, tests) : { ok, days, hi, clean }.
  masteryGap(s) {
    const A = (s && Array.isArray(s.att) ? s.att : []).filter((x) => Array.isArray(x)), ok = A.filter((x) => x[2] === 1);
    return { ok: Math.max(0, MASTER.ok - ok.length), days: Math.max(0, MASTER.days - new Set(ok.map((x) => x[0])).size), hi: !ok.some((x) => x[1] >= MASTER.hi), clean: !A.slice(-MASTER.last).some((x) => x[2] === 0) };
  },
  newNotion(status) {
    return { status, m: status === "vu" ? 0.55 : status === "encours" ? 0.4 : 0, box: status === "vu" ? 1 : 0, due: day(), seen: 0, ok: 0 };
  },
  autoInit(state) {
    this.initNotions(state, Object.fromEntries(this.catalog(state.profile).map((c) => [c.id, c.defaultStatus])));
    this.unlock(state);
  },
  // Ouvre les notions de l'année dans l'ordre du référentiel : toujours au moins 3 notions ouvertes et pas encore
  // maîtrisées, et au moins la part de l'année écoulée (novembre ≈ 20 %, juin ≈ 90 %). Une notion « pas encore vue
  // en classe » revient au bout de 3 semaines.
  unlock(state, date = new Date()) {
    const today = day(date), p = state.profile;
    const cur = Object.keys(state.notions).filter((id) => { const pl = placeOf(NOTIONS.find((n) => n.id === id), p); return pl && pl[0] === p.grade; })
      .sort((a, b) => this.rank(p, a) - this.rank(p, b));
    for (const id of cur) { const s = state.notions[id]; if (s.status === "nonvu" && (!s.retry || s.retry <= today)) s.status = "avenir"; }
    const open = () => cur.filter((id) => ["encours", "vu"].includes(state.notions[id].status));
    const active = () => open().filter((id) => { const s = state.notions[id]; return !(s.ok >= 2 && s.m >= 0.6); }).length;
    const minOpen = Math.ceil((cur.length * schoolMonth(date)) / 10);
    let changed = false;
    while (active() < 3 || open().length < minOpen) {
      const next = cur.find((id) => state.notions[id].status === "avenir");
      if (!next) break;
      Object.assign(state.notions[next], { status: "encours", m: Math.max(0.4, state.notions[next].m), due: today });
      changed = true;
    }
    return changed;
  },
  // « Pas encore vu en classe » : la notion sort des séances pendant 3 semaines, sans pénalité.
  notYet(state, id) {
    const s = state.notions[id];
    if (!s) return;
    s.status = "nonvu"; s.retry = addDays(day(), 21); s.due = s.retry;
    this.unlock(state);
  },
  // Progression visible (24.11, chantier S) : instantané léger pris au début de chaque jour d'activité, AVANT la
  // première modification (appelé par record, tooEasy, updateElo, recordComp et au chargement). Contenu : notes des
  // compétences (en demi-points, entiers) et notions maîtrisées (vues, m ≥ 0,7, même critère que la carte des thèmes).
  // Comme l'état ne change que les jours d'activité, et que chacun commence par un instantané, l'état « il y a 7 jours »
  // est le premier instantané de la fenêtre : on ne garde que ceux des 7 derniers jours (7 au plus).
  // Ancien state sans instantané : rien à migrer, le premier est pris au chargement (la semaine part de ce jour-là).
  snap(state, today = day()) {
    if (!state || !state.notions) return;
    const S = Array.isArray(state.snaps) ? state.snaps : [];
    if (S.length && S[S.length - 1] && S[S.length - 1].d === today) return;
    const c = {};
    for (const [cid, rec] of Object.entries(state.comps || {})) { const n = compNote(rec); if (n !== null) c[cid] = Math.round(n * 2); }
    const k = Object.keys(state.notions).filter((id) => this.mastered(state.notions[id])); /* 29.11 : règle de maîtrise */
    const lim = addDays(today, -6);
    state.snaps = [...S.filter((x) => x && x.d >= lim && x.d < today), { d: today, c, k }];
  },
  /* 26.11 (revue p5, n° 12 : « Cette semaine : 6 notions consolidées » dès le premier jour, 1 à 3 questions faites) : à la fin
     du positionnement, l'instantané du jour reprend les notions qu'il a validées ; seules les séances comptent ensuite. */
  snapPlaced(state, today = day()) {
    if (!state || !state.notions) return;
    this.snap(state, today);
    const x = state.snaps[state.snaps.length - 1];
    if (x && x.d === today) x.k = Object.keys(state.notions).filter((id) => this.mastered(state.notions[id]));
  },
  // Bilan des 7 derniers jours (aujourd'hui compris), comparé à soi-même seulement.
  // ups : compétences dont la note a monté [{ cid, label, b, a }], de la plus forte hausse à la plus faible ;
  // first : compétences notées pour la première fois ; cons : notions devenues maîtrisées ; fixed : erreurs effacées du
  // carnet ; days / n : jours actifs et questions ; since : date de départ si la fenêtre est partielle (sinon null).
  week(state, today = day()) {
    const lim = addDays(today, -6), S = (Array.isArray(state.snaps) ? state.snaps : []).filter((x) => x && x.d >= lim && x.d <= today);
    const ref = S[0] || null, H = (state.history || []).filter((x) => x && x.date >= lim && x.date <= today && this.practiced(x)); /* 09.12 : jours avec essai */
    const out = { ups: [], first: [], cons: [], auto: [], fixed: 0, days: H.length, n: H.reduce((a, x) => a + (x.n || 0), 0), since: null };
    out.fixed = (Array.isArray(state.carnetOut) ? state.carnetOut : []).filter((d) => d >= lim && d <= today).length;
    if (!ref) return out;
    // Activité dans la fenêtre avant le premier instantané (state d'avant le 24.11) : on dit « depuis le … ».
    if (H.some((x) => x.date < ref.d)) out.since = ref.d;
    const lab = (cid) => { const [id, i] = cid.split(":"), L = COMPS[id]; return (L && L[+i]) || nLabelP(state && state.profile, id); }; /* 15.12 : libellé de la classe */
    for (const [cid, rec] of Object.entries(state.comps || {})) {
      const a = compNote(rec);
      if (a === null) continue;
      const b = ref.c && ref.c[cid] != null ? ref.c[cid] / 2 : null;
      if (b === null) out.first.push({ cid, label: lab(cid), a });
      else if (a > b) out.ups.push({ cid, label: lab(cid), b, a });
    }
    out.ups.sort((x, y) => y.a - y.b - (x.a - x.b) || y.a - x.a);
    const had = new Set(ref.k || []);
    out.cons = Object.keys(state.notions || {}).filter((id) => { const s = state.notions[id]; return s && s.status !== "prim" /* 27.11 : notions de primaire exclues */ && this.mastered(s) && !had.has(id); });
    /* 09.12 : automatismes acquis cette semaine (dernière réussite du premier coup au niveau 1 dans les 7 jours) */
    out.auto = Object.keys(state.notions || {}).filter((id) => { const s = state.notions[id]; if (!s || s.status === "prim" || !this.autoAcquis(s)) return false; const L = s.att.filter((x) => x[1] === 1 && x[2] === 1).pop(); return !!L && L[0] >= lim; });
    return out;
  },
  // Compétence : les 8 dernières réponses (1, 0,5 ou 0).
  /* 29.11 : f = forme de la question (formKey) ; journal rec.e pour la règle de la note 6 (compSix, competences.js). */
  recordComp(state, id, d, score, f) {
    this.snap(state);
    state.comps = state.comps || {};
    const cid = compOf(id, d), rec = (state.comps[cid] = state.comps[cid] || { r: [], n: 0 }), before = compNote(rec);
    const hi = d >= 2 || +cid.split(":")[1] > 0;
    rec.r.push(score); rec.r = rec.r.slice(-8); rec.n++; rec.last = day();
    rec.e = [...(Array.isArray(rec.e) ? rec.e : []), [day(), hi ? Math.max(2, d) : d, score, f || ""]].slice(-8);
    if (hi) rec.hi = true; /* 26.11 (revue p5, n° 3) : réponse de niveau 2 ou plus (note 6 possible, compNote) */
    if (typeof Badges !== "undefined") Badges.onComp(state, cid, before, compNote(rec));
  },

  /* 09.12 (décision de l'enseignant : « les résultats du test mettent à jour les états de Ma progression ») : réponse du Jour J
     (test rapide, test complet) : savoir-faire (recordComp, comme avant) ET journal de la notion (masteryLog, comme au
     positionnement : une réussite du premier coup est une preuve, un échec retire une consolidation). Ni le Mathélo, ni la
     répétition espacée (m, box, due) ne changent : seuils de consolidation et d'automatisme inchangés. */
  recordTest(state, id, d, score, q) {
    const f = q ? formKey(q) : "";
    this.recordComp(state, id, d, score, f);
    const s = state.notions && state.notions[id];
    if (s) masteryLog(s, d, score === 1 ? 1 : 0, f);
  },
  /* 27.11 (robustesse, migrations ; test : tests/migration.html) : champs de base d'un état enregistré par une version
     ancienne (ou abîmé) remis en forme sans rien perdre : profil (voie, durée), notions (nombres, statut, échéance), série,
     historique, Mathélo, carnet, savoir-faire ; numéro de version (state.v, STATE_V). Ne touche jamais à une valeur valable.
     Renvoie vrai si l'état a changé. */
  upgrade(state) {
    let ch = false;
    const set = (o, k, v) => { o[k] = v; ch = true; }, num = (x) => typeof x === "number" && isFinite(x);
    const p = state.profile;
    if (!num(p.grade)) set(p, "grade", +p.grade || 9);
    if (p.system === "CH" && p.track !== "mp" && p.track !== "college") set(p, "track", "college");
    if (!num(p.minutes)) set(p, "minutes", 5);
    if (!state.notions || typeof state.notions !== "object" || Array.isArray(state.notions)) set(state, "notions", {});
    const ST = ["vu", "encours", "avenir", "nonvu"];
    for (const [id, n] of Object.entries(state.notions)) {
      if (!n || typeof n !== "object") { state.notions[id] = this.newNotion("avenir"); ch = true; continue; }
      if (!ST.includes(n.status)) set(n, "status", "vu");
      for (const k of ["m", "box", "seen", "ok"]) if (!num(n[k])) set(n, k, k === "m" ? (n.status === "vu" ? 0.55 : 0) : 0);
      if (typeof n.due !== "string") set(n, "due", day());
    }
    if (!state.streak || typeof state.streak !== "object") set(state, "streak", { count: 0, last: null });
    else if (!num(state.streak.count)) set(state.streak, "count", 0);
    if (!Array.isArray(state.history)) set(state, "history", []);
    else if (state.history.some((x) => !x || typeof x.date !== "string" || !num(x.n))) set(state, "history", state.history.filter((x) => x && typeof x.date === "string" && num(x.n)));
    if (!state.elo || !num(state.elo.r)) set(state, "elo", { ...(state.elo || {}), r: this.newState(p).elo.r });
    if (!num(state.elo.n)) set(state.elo, "n", 0);
    if (!Array.isArray(state.elo.log)) set(state.elo, "log", []);
    if (typeof state.created !== "string") set(state, "created", (state.history[0] && state.history[0].date) || day());
    if (state.carnet !== undefined && !Array.isArray(state.carnet)) set(state, "carnet", []);
    if (Array.isArray(state.carnet) && state.carnet.some((x) => !x || !x.id || !x.d)) set(state, "carnet", state.carnet.filter((x) => x && x.id && x.d));
    if (state.comps && typeof state.comps === "object") for (const [cid, r] of Object.entries(state.comps)) if (!r || !Array.isArray(r.r)) { delete state.comps[cid]; ch = true; }
    if (state.v !== STATE_V) set(state, "v", STATE_V);
    return ch;
  },

  // Catalogue modifié depuis la création du profil : ajoute les notions manquantes (anciennes = vues, année en cours = à cocher).
  migrate(state) {
    let changed = false;
    for (const c of this.catalog(state.profile)) if (!state.notions[c.id]) { state.notions[c.id] = this.newNotion(c.defaultStatus); changed = true; }
    // Ancien questionnaire : « pas encore » coché par l'élève → à venir (la notion s'ouvrira dans l'ordre).
    for (const s of Object.values(state.notions)) if (s.status === "nonvu" && !s.retry) { s.status = "avenir"; changed = true; }
    /* Décision de l'enseignant (26.11, n° 4) : une réussite au positionnement compte comme notion vue. Progressions
       antérieures : notion réussie au positionnement (boîte 2) et jamais reposée depuis → vue, leçon comprise. */
    for (const s of Object.values(state.notions)) if (s.placed && !s.seen && !s.lessonSeen && s.box >= 2) { s.seen = 1; s.lessonSeen = true; changed = true; }
    /* 26.11 (revue p5, n° 3) : savoir-faire de niveau 2 ou 3 déjà notés : réponses de niveau 2 ou plus (compNote) */
    for (const [cid, rec] of Object.entries(state.comps || {})) if (rec && !rec.hi && +cid.split(":")[1] > 0) { rec.hi = true; changed = true; }
    for (const id of Object.keys(state.notions)) { const n = NOTIONS.find((x) => x.id === id); if (!n || !placeOf(n, state.profile)) { delete state.notions[id]; changed = true; } }
    /* 29.11 (règle de maîtrise) : une fois. Notion maîtrisée selon l'ancienne règle (m ≥ 0,7) sur au moins 3 réussites du
       premier coup → acquise (s.mx) ; sur moins de 3 (positionnement seul, une ou deux bonnes réponses) → nouvelle règle. */
    if (!state.mxv) {
      for (const s of Object.values(state.notions)) if (s && s.seen > 0 && s.m >= 0.7 && (s.ok || 0) >= MASTER.ok && !Array.isArray(s.att)) s.mx = 1;
      state.mxv = 1; changed = true;
    }
    if (this.unlock(state)) changed = true;
    return changed;
  },

  initNotions(state, statuses) {
    state.notions = {};
    for (const [id, status] of Object.entries(statuses)) {
      state.notions[id] = this.newNotion(status);
    }
  },

  // Mode « progression libre » (18.11), programme adaptatif (19.11, demande de l'auteur : pas de bouton, c'est l'app
  // qui construit le parcours). Niveau L = maîtrise moyenne des notions travaillées :
  //  - élève à l'aise (L ≥ 0,75) : surtout des notions neuves, prises un peu plus loin dans le référentiel, et un cran
  //    de difficulté en plus sur ce qu'il maîtrise déjà ;
  //  - élève moyen : tiers forts / à travailler / neuves (cross-training) ;
  //  - élève en difficulté (L < 0,55) : surtout ses points faibles, précédés de leurs bases (PREREQ) non maîtrisées ;
  //    les notions neuves sont les premières du référentiel, et seulement si leurs bases sont acquises.
  // Thèmes alternés. Le second argument (ancien choix de périmètre) est ignoré.
  freePlan(state, scope, n = 6) {
    const theme = (id) => (NOTIONS.find((x) => x.id === id) || {}).theme || "";
    /* 26.11 (revue des élèves joués p4, n° 2, grave : 2e Collège en mode libre, 4 questions sur 5 en « 🔙 Rappel » du CO,
       notions des années précédentes dans les groupes « forts » et « neufs ») : notions de l'année seulement (catalogue,
       current) ; une notion d'avant n'entre que si le parcours le demande (remob : ratée, prérequis d'une notion de l'année
       qui coince, Mathélo en baisse), et seulement parmi les points faibles. Sans assez de notions de l'année : les autres. */
    const yearSet = new Set(this.catalog(state.profile).filter((c) => c.current).map((c) => c.id)), need = this.remob(state, yearSet);
    const all = Object.keys(state.notions).filter((id) => GEN[id]), yr = all.filter((id) => yearSet.has(id));
    const pool = yr.length >= n ? yr.concat(all.filter((id) => !yearSet.has(id) && need.has(id))) : all;
    const inYear = (id) => yr.length < n || yearSet.has(id);
    const s = (id) => state.notions[id], ok = (id) => !state.notions[id] || (s(id).seen > 0 && s(id).m >= 0.7);
    const seen = pool.filter((id) => s(id).seen > 0), L = seen.length ? seen.reduce((t, id) => t + s(id).m, 0) / seen.length : 0.6;
    const tier = seen.length < 3 ? "mid" : L >= 0.75 ? "fort" : L < 0.55 ? "fragile" : "mid";
    const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const rk = (id) => this.rank(state.profile, id);
    // Anti-répétition entre séances (commentaire testeur du 20.11 : « beaucoup trop de questions de temps ») : une notion
    // posée lors des deux dernières séances libres passe après les autres ; les points faibles reviennent, mais en alternance.
    const recent = (state.freeRecent || []).flat(), rec = (id) => recent.filter((x) => x === id).length;
    const byRecent = (a) => a.map((id, i) => [id, i]).sort((x, y) => rec(x[0]) - rec(y[0]) || x[1] - y[1]).map((x) => x[0]);
    const strong = byRecent(sh(pool.filter((id) => inYear(id) && s(id).seen > 0 && s(id).m >= 0.7)));
    // Points faibles du plus fragile au moins fragile ; pour un élève fragile, chaque point faible est précédé de ses bases.
    let weak = pool.filter((id) => s(id).seen > 0 && s(id).m < 0.7).sort((a, b) => s(a).m + 0.3 * rec(a) - s(b).m - 0.3 * rec(b) + (Math.random() - 0.5) * 0.1);
    if (tier === "fragile") weak = [...new Set(weak.flatMap((id) => [...(PREREQ[id] || []).filter((p) => all.includes(p) && !ok(p)), id]))];
    // Notions neuves dans l'ordre du référentiel : l'élève fragile prend les premières (bases d'abord, prérequis acquis) ;
    // l'élève à l'aise pioche plus loin (fenêtre décalée).
    let fresh = pool.filter((id) => inYear(id) && !s(id).seen).sort((a, b) => rk(a) - rk(b));
    if (tier === "fragile") fresh = fresh.filter((id) => (PREREQ[id] || []).every(ok));
    const win = tier === "fort" ? fresh.slice(Math.min(4, Math.max(0, fresh.length - 8)), Math.min(4, Math.max(0, fresh.length - 8)) + 20) : fresh.slice(0, tier === "fragile" ? 10 : 20); // fenêtre élargie (20.11) : plusieurs chapitres, pour la limite de 2 par chapitre
    fresh = byRecent(sh(win.length ? win : fresh));
    const want = tier === "fort" ? [1, 1, n - 2] : tier === "fragile" ? [1, n - 2, 1] : [Math.round(n / 3), Math.round(n / 3), n - 2 * Math.round(n / 3)];
    const groups = [strong, weak, fresh], out = [], used = new Set();
    // Au plus 2 notions du même chapitre par séance (20.11) : un élève qui rate tout un chapitre (ex. proportionnalité,
    // durées et vitesses) ne reçoit plus que ça ; les places libérées vont aux autres chapitres, sinon on lève la limite.
    const fam = (id) => { try { return this.themeKey(state.profile, id) || theme(id); } catch (e) { return theme(id); } };
    const famN = (id) => out.filter((x) => fam(x) === fam(id)).length;
    const take = (g, cap = true) => { const last = out.length ? theme(out[out.length - 1]) : "", free = (id) => !used.has(id) && (!cap || famN(id) < 2); let k = g.findIndex((id) => free(id) && theme(id) !== last); if (k < 0) k = g.findIndex(free); if (k < 0) return false; used.add(g[k]); out.push(g[k]); return true; };
    for (let round = 0; out.length < n && round < 3 * n; round++) { const gi = [1, 2, 0][round % 3]; if (want[gi] > 0 && take(groups[gi])) want[gi]--; else if (want.every((w, i) => w <= 0 || !groups[i].some((id) => !used.has(id) && famN(id) < 2))) { if (!groups.some((g) => take(g))) break; } }
    while (out.length < n && (groups.some((g) => take(g)) || groups.some((g) => take(g, false)))) {}
    const cap = difficultyCap(state.profile);
    state.freeRecent = [...(state.freeRecent || []), out.slice()].slice(-2);
    return out.map((id) => { let d = this.difficulty(state, id); if (tier === "fort" && s(id).seen > 0 && s(id).m >= 0.85) d = Math.min(cap, d + 1); return id + "|" + d; });
  },

  /* 26.11 (revue p4, n° 2) : notions hors de l'année que le parcours de l'élève demande de remobiliser (règle du 24.11) :
     ratée (travaillée dans l'app, maîtrise < 0,45 ou deux échecs), prérequis d'une notion de l'année qui coince, ou toutes
     celles déjà travaillées si le Mathélo est en forte baisse. year : ensemble des notions de l'année. */
  remob(state, year) {
    const need = new Set(), coince = (s) => !!s && s.seen > 0 && (s.m < 0.45 || (s.fails || 0) >= 2);
    for (const [id, s] of Object.entries(state.notions)) {
      if (!year.has(id)) { if (coince(s)) need.add(id); continue; }
      if (s.seen >= 2 && coince(s)) for (const p of PREREQ[id] || []) if (state.notions[p] && !year.has(p)) need.add(p);
    }
    if (this.eloDrop(state)) for (const [id, s] of Object.entries(state.notions)) if (!year.has(id) && s.seen > 0) need.add(id);
    return need;
  },
  eligible(state) {
    return Object.entries(state.notions).filter(([, s]) => s.status === "vu" || s.status === "encours").map(([id]) => id);
  },

  // Difficulté : visée ≈ 70 % de réussite (question ≈ 150 points sous le Mathélo), corrigée par la maîtrise de la notion.
  difficulty(state, id, brut, viaPd) {
    /* 06.12 « Plus de défi » : la même recherche, cible relevée (tadj prêté le temps de l'appel, que la recherche est seule à lire ici) */
    const pd = brut ? 0 : plusDefiElo(state);
    if (pd) { const t = state.tadj; state.tadj = (t || 0) + pd; try { return this.difficulty(state, id, true, true); } finally { if (t === undefined) delete state.tadj; else state.tadj = t; } }
    const cap = difficultyCap(state.profile), m = state.notions[id].m;
    let best = 1, bestGap = Infinity;
    for (let d = 1; d <= cap; d++) {
      const gap = Math.abs(itemRating(state.profile, id, d) - (state.elo.r - 150 + (state.tadj || 0) + (isMA2(state.profile) ? MA2_ELO : 0)));
      if (gap < bestGap) { bestGap = gap; best = d; }
    }
    if (m < 0.3) best = Math.max(1, best - 1);
    if (m > 0.8) best = Math.min(cap, best + 1);
    /* 11.12 (enseignant, MUST 18 ; simulation 11e : 1re séance = révisions de 9e–10e au niveau 3, quatre de suite pour l'élève
       moyen) : tant que le Mathélo est provisoire (moins de 20 réponses, soit les ~3 premières séances), niveau 2 au plus et
       pas de problème de niveau 4. Avec « Plus de défi » (choix explicite de l'élève, viaPd) : un cran de plus, niveau 3 au plus. */
    if (state.elo && state.elo.n < 20) return Math.min(best, viaPd ? 3 : 2); /* « Plus de défi » : un cran de plus */
    // Niveau 4 (problème) : notion solide, Mathélo suffisant, environ une fois sur trois.
    if (hasProb(id) && m >= 0.7 && state.elo.r >= itemRating(state.profile, id, 4) - 250 && Math.random() < 0.35) return 4;
    return best;
  },

  /* 26.11 (revue d'un testeur, parcours « erreur » : −35 après deux erreurs puis un pas à pas réussi jusqu'au bout) :
     pas à pas mené à bien (toutes les étapes justes) → la moitié de la perte est rendue (comme une demi-réussite). */
  eloRefund(state, delta) {
    if (!(delta < 0)) return 0;
    const back = Math.round(-delta / 2), e = state.elo; e.r += back;
    const last = e.log[e.log.length - 1]; if (last && last[0] === day()) last[1] = e.r;
    return back;
  },
  // Mise à jour du Mathélo. score : 1, 0,5 ou 0. K plus grand au début (positionnement rapide).
  updateElo(state, id, d, score, weight = 1) {
    this.snap(state);
    const e = state.elo, q = itemRating(state.profile, id, d);
    const expected = 1 / (1 + Math.pow(10, (q - e.r) / 400));
    const K = (e.n < 20 ? 48 : e.n < 60 ? 32 : 20) * weight; // calibrage progressif : provisoire tant que n < 20
    let delta = Math.round(K * (score - expected));
    /* 26.11 (revue élèves : −32, −37 sur des questions de niveau 1 pendant la phase provisoire, « Bonne séance. Mathélo −42 ») :
       pendant le calibrage (n < 20), un échec sur une question de niveau 1 coûte 15 points au plus. Les réussites et les
       niveaux 2 et plus (positionnement compris) gardent le K du calibrage. */
    if (e.n < 20 && d <= 1 && delta < -15) delta = -15;
    e.r = Math.max(400, e.r + delta);
    e.n++;
    const today = day(), last = e.log[e.log.length - 1];
    if (last && last[0] === today) last[1] = e.r; else e.log.push([today, e.r]);
    e.log = e.log.slice(-90);
    return delta;
  },

  // Anti-répétition (audit 13.11) : une question déjà posée parmi les 15 dernières de la notion est retirée.
  // Résultat exigé ou calcul tapé permis : règle par notion et par question (CALC_*, 25.11 ; avant : tout le CO en résultat).
  finalize(state, id, q) {
    const p = state && state.profile;
    if (q && p && ((p.system === "CH" && p.track !== "mp" && p.grade <= 10) || (p.system === "FR" && p.grade <= 9))) { racineCO(q); racine10(id, q); } /* racine10 : 28.11, nickel 10e ch. 8 ; 03.12 (revue n° 2) : aussi le collège français (6e–3e) : la simplification a√b est au programme de 2nde */
    if (!q) return q;
    /* 05.12 : étape unique qui redemande la réponse (guideRedit) : retirée ici, au service (build garde le guide pour les contrôles) */
    if (q.guide && q.guide.length === 1 && guideFinale(q.guide[0].spec, q.spec) && guideRedit(q.guide[0].ask, q.q)) { q = { ...q }; delete q.guide; }
    const txt0 = String(q.q || "");
    const mark = (sp, txt, own, step) => {
      if (!sp) return;
      if (!step) { exprForm(sp, txt); trouForm(sp, txt); }
      /* 26.11 (revue p3, n° 12, A11 : 0,309016994375 accepté pour « Donne la valeur exacte ») : valeur exacte demandée, pas
         d'arrondi prévu : un décimal de calculatrice est refusé (checkAnswer, src/expr.js) ; un décimal exact reste accepté. */
      if (sp.kind === "value" && !sp.round && /valeur exacte/i.test(txt) && !/approch|arrondi/i.test(txt)) sp.exact = true;
      /* 26.11 (revue p5, n° 14 : « … sous forme de fraction irréductible » acceptait 0,9375) : fraction demandée (spec.frac) */
      /* 04.12 : formulation française (« fraction simplifiée au maximum », src/fr_act.js voc4–voc6) reconnue aussi */
      if (!step && sp.kind === "value" && !sp.round && isFinite(sp.value) && !Number.isInteger(sp.value) && /fraction irréductible|fractions? simplifiées? au maximum|simplifie au maximum la fraction|sous forme (?:de|d'une) fraction/i.test(txt)) sp.frac = true;
      /* 13.12 soir (enseignant : « format demandé toujours exigé ») : une fraction demandée dans l'énoncé exige le résultat sous ce
         format, calculatrice permise ou non (avant : 6/8 et 1/2 + 1/4 acceptés quand la calculatrice était permise). */
      if (sp.frac) sp.final = true;
      /* 16.12 (enseignant, planche 10e, rac-calc) : arrondi demandé d'une expression écrite dans l'énoncé (« donne √3 arrondi au
         centième ») : taper l'expression donnerait la réponse (aperçu ≈, réponse acceptée) : sp.arr = arrondi en chiffres exigé. */
      if ((!step || /sans calculatrice/i.test(txt)) && sp.kind === "value" && sp.round && /arrondi|calculatrice|valeur approchée/i.test(txt) && arrExpr(txt, sp)) sp.arr = true;
      if (sp.kind !== "value" || sp.sci || sp.final) return;
      /* 02.12 (log-4 : « valeur exacte avec log ») : une valeur exacte demandée avec log ou ln s'écrit avec log ou ln (« log(3000) ») : pas de « résultat seul » */
      /* 13.12 soir (enseignant, commentaires litconv-1 et perim-2 ; tableau des cas validé) : calculatrice permise ≠ calcul tapé accepté.
         Le calcul tapé n'est accepté qu'aux N3 et défis (vrais problèmes : la chaîne de calculs est une réponse) et quand un arrondi
         est demandé (spec.round : le champ sert de calculatrice, π·3² au centième) ; aux N1 (automatismes) et N2 (application
         directe), le résultat est exigé, sauf permission explicite de la question (own === "oui"). */
      if ((calcPermis(id, txt, sp, own) === false || (!step && own !== "oui" && !sp.round && !(q.d >= 3) && finEcrivable(sp.value))) && !(/valeur exacte/i.test(txt) && /\\(?:ln|log)\b/.test(txt)) && !(/valeur exacte/i.test(txt) && !step && sp === q.spec && /e\^|\bln\(|\blog\(/.test(String(q.canon || "")))) { sp.final = true; /* 15.12 (robot, intparties-1 : « 3*e^4 + 1 » refusé) : valeur exacte qui s'écrit avec e^… (canon), pas « résultat seul » */ if (CALC_POW.test(txt)) sp.pow = true; }
    };
    mark(q.spec, txt0, q.calcul);
    (q.parts || []).forEach((x) => mark(x.spec, txt0 + " " + (x.label || ""), x.calcul || q.calcul));
    (q.guide || []).forEach((g) => mark(g.spec, txt0 + " " + (g.ask || ""), g.calcul || q.calcul, true));
    /* 04.12 (commentaire limites-1-usy : « calcul accepté, pas de calcul à faire ici ») : niveau 1 des limites (lecture, polynôme) : résultat seul */
    if (id === "limites" && q.d === 1 && q.spec && q.spec.kind === "value" && !q.spec.sci) q.spec.final = true;
    /* 01.12 (commentaire de l'auteur croissance-4 : « Ajouter ln à la calculatrice ») : question qui passe par ln ou e^…
       (énoncé ou corrigé) et calcul permis : touches « ln » et « eˣ » au clavier de calcul (keysFor, src/app.js). */
    if (/\\ln\b|e\^\{|\\exp\b/.test(txt0 + " " + String(q.sol || ""))) [q.spec, ...(q.parts || []).map((x) => x.spec)].forEach((sp) => { if (sp && ((sp.kind === "value" && !sp.final && !sp.sci) || sp.kind === "expr")) sp.lnKeys = true; }); /* 02.12 (commentaire de l'auteur lnexp-1 : « pas de touche e ») : aussi les réponses en expression (dérivées, primitives) */
    /* 15.12 (commentaire de l'auteur primitives-1-kc1 : « pas de touche sin sur le pad ») : réponse en EXPRESSION qui contient
       sin, cos ou tan (primitives, dérivées) : touches sin, cos, tan au pavé (keysFor, src/app.js), en radians (pas trigKeys,
       qui lit des degrés). */
    [q.spec, ...(q.parts || []).map((x) => x.spec)].forEach((sp) => { if (sp && sp.kind === "expr" && /\b(sin|cos|tan)\b/.test(String(sp.expr || ""))) sp.fnTrig = true; });
    /* 01.12 (commentaire de l'auteur proba-1 : « accepter pourcentage, mettre touche pourcentage » ; décision du 30.11 : réponses
       en % acceptées en probabilités) : probabilité attendue entre 0 et 1 → « 86 % » accepté (checkAnswer) et touche « % » au pavé. */
    if (/^(proba|probaxiomes|probarbre|condbayes|binomiale)$/.test(id)) [q.spec, ...(q.parts || []).map((x) => x.spec)].forEach((sp) => { if (sp && sp.kind === "value" && !sp.frac && isFinite(sp.value) && sp.value > 0 && sp.value < 1) sp.pctOk = true; });
    /* 09.12 (commentaire auteur, binomiale-4) : partie demandée « en % » (valeur en %) → décimal ou fraction entre 0 et 1 aussi admis
       (checkAnswer) ; ids France des probabilités compris. */
    if (/^(proba|probaxiomes|probarbre|condbayes|binomiale|binom|probcond|probtot|bayes|normale)$/.test(id)) (q.parts || []).forEach((x) => { const sp = x.spec; if (sp && sp.kind === "value" && isFinite(sp.value) && sp.value > 1 && sp.value <= 100 && /en\s*%/.test(x.label || "") && /probabilit|P\(|\\leq|\\geq|P\\left/i.test(x.label || "")) sp.pctIn = true; });
    /* 02.12 (commentaire de l'agent contenu sur log-4 : « Résous 10^x = 3000 », pas de touche log) : logarithme de base 10
       (\log sans indice, ou \log_{10}) dans l'énoncé ou le corrigé : touches « log » et « 10ˣ » (keysFor, src/app.js). */
    if (/\\log(?![_a-z])|\\log_\{?10\b/.test(txt0 + " " + String(q.sol || ""))) [q.spec, ...(q.parts || []).map((x) => x.spec)].forEach((sp) => { if (sp && ((sp.kind === "value" && !sp.final && !sp.sci) || sp.kind === "expr")) sp.logKeys = true; });
    /* 08.12 (commentaire de l'auteur sur cur-pise, 4e Collège : « touches cos, sin etc. ») : trigonométrie en degrés (sin, cos ou
       tan ET un angle en degrés dans l'énoncé ou le corrigé) et calcul permis : touches sin, cos, tan et réciproques au pavé de
       calcul, angles en degrés (keysFor, src/app.js ; Expr.parse o.deg). Jamais pour une valeur exacte (racine, π, « valeur exacte ») :
       les touches feraient le travail. */
    { const T = txt0 + " " + String(q.sol || ""); if (/\\(?:sin|cos|tan)\b/.test(T) && /°|\\circ/.test(T)) [q.spec, ...(q.parts || []).map((x) => x.spec)].forEach((sp) => { if (sp && sp.kind === "value" && !sp.final && !sp.sci && !sp.exact && !sp.radical && !sp.pi && !sp.choix) sp.trigKeys = true; });
      /* 09.12 (/app, décision 5 de l'enseignant du 08.12) : mêmes touches dans les étapes du pas à pas qui demandent la calculatrice
         (« sin 35° au millième ? ») : étape d'une question de trigonométrie en degrés dont l'énoncé ou le corrigé utilise sin, cos ou
         tan, mêmes exclusions (valeur exacte, racine, π, choix) ; avant : résultat seul, et « sin » tapé au clavier lu en radians. */
      if (/\\(?:sin|cos|tan)\b/.test(T) && /°|\\circ/.test(T)) (q.guide || []).forEach((g) => { const sp = g && g.spec; if (sp && sp.kind === "value" && !sp.final && !sp.sci && !sp.exact && !sp.radical && !sp.pi && !sp.choix && /\\(?:sin|cos|tan)\b|\b(?:sin|cos|tan)\b/.test(String(g.ask || "") + " " + String(g.sol || ""))) sp.trigKeys = true; }); }
    /* 25.11 (audit France, tools/france.md) : profil français : €, milliers 1 200, PGCD, antécédent, factoriser (frLocal,
       src/curriculum.js). Tous les textes de la question ; jamais les réponses attendues (spec, canon, expressions des pièges). */
    /* 25.11 (soir, couverture France) : notes suisses (1 à 6) remplacées par des notes sur 20 (FR_NOTES, src/fr_fin.js). */
    if (p && p.system === "FR" && typeof FR_NOTES === "function") { const r = FR_NOTES(id, q); if (r) q = q.fr && !r.fr ? Object.assign(r, { fr: q.fr }) : r; } /* 04.12 (/contenu) : la forme remplacée garde sa classe (q.fr, 2nde) */
    /* 26.11 (revue p3, n° 1, trace de Théo : piège « −1/a, c'est pour perpendiculaire » en 2nde) : profil français, un message
       de piège ou un indice qui parle d'un contenu hors programme de la classe est retiré (le retour générique reste). */
    if (p && p.system === "FR" && p.grade) {
      if (q.traps) q = { ...q, traps: q.traps.filter((t) => !horsFRTexte(p.grade, String(t.m || ""))) };
      if (q.hints) q = { ...q, hints: q.hints.filter((h) => !horsFRTexte(p.grade, String(h || ""))) };
      if (q.hint && horsFRTexte(p.grade, String(q.hint))) q = { ...q, hint: plainTeX(typeof HINTS_FR_COL !== "undefined" && HINTS_FR_COL[id] && !horsFRTexte(p.grade, HINTS_FR_COL[id]) ? HINTS_FR_COL[id] : HINTS[id] && !horsFRTexte(p.grade, HINTS[id]) ? HINTS[id] : "Relis l'énoncé et fais un calcul à la fois.") };
    }
    /* 07.12 nuit (testeur lycée FR, 2e ronde, M5 ; sonde : 15 notions, Suisse et France) : corrigés avec un décimal de
       calculatrice présenté comme exact (« 350 : 6 = 58,3333333333 », « 35/84 = 0,416667 h », « 16/9 = 1,7777777778 ») :
       « = » devient « ≈ » et le nombre est arrondi (2 décimales dès 10, 3 dès 1, sinon 4 ou 3 chiffres significatifs).
       Seulement un périodique tronqué (fin 666…7, 333…, bloc répété, famille de 1/7) ou ≥ 8 chiffres significatifs après la
       virgule ; les décimaux exacts (0,421875 ; 0,0000024) restent. Énoncé (q), réponses (spec, canon) et choix jamais touchés. */
    q = approxLong(q);
    /* 12.12 (enseignant, planche commentaires_12-12, eqverif-3 : « 11 ; 5 ; 10 ; 9 » trop serrés, même avec « ; ») : une liste de
       nombres proposés (au moins 3 formules numériques séparées par « ; ») s'affiche en pastilles bien séparées (.vals, style.css).
       Le texte reste lisible tel quel (séparateur « ; » gardé, discret). Énoncé seulement ; réponses jamais touchées. */
    if (typeof q.q === "string" && /\\\)\s*;\s*\\\(/.test(q.q)) { const NUMF = "\\\\\\(\\s*-?\\s*(?:\\d[\\d{},.'’]*|\\\\[dt]?frac\\{-?\\d+\\}\\{\\d+\\}|-?\\\\sqrt\\{\\d+\\})(?:\\s*(?:\\\\,)?\\\\%)?\\s*\\\\\\)"; /* pourcentages compris (« \\(56\\,\\%\\) ») */
      const RL = new RegExp(NUMF + "(?:\\s*;\\s*" + NUMF + "){2,}", "g");
      /* 12.12 (enseignant) : pastilles pour les nombres PROPOSÉS seulement ; une série de données statistiques (notes, températures,
         mesures…) reste une liste en maths séparée par « ; », sans pastilles ni gras (span.serie, que boldData saute aussi). */
      const txt = q.q.replace(/\\\(.*?\\\)/g, " "), stat = !/[Ll]equel|[Ll]aquelle|[Ll]esquel|ces nombres|ces valeurs|[Pp]armi|[Cc]ombien de ces|solution/.test(txt) && /moyenne|médiane|étendue|\bmode\b|série|données|\bnotes?\b|températures?|mesures?|relevés?|effectifs?|fréquences?|sondage|statisti|résultats|tailles|âges|scores?|points obtenus|précipitations|ventes|temps (de|des|réalisés)/i.test(txt);
      const q2 = q.q.replace(RL, (m) => stat ? '<span class="serie">' + m + "</span>" : '<span class="vals">' + m.split(/\s*;\s*/).map((x) => '<span class="val">' + x + "</span>").join('<span class="vsep">;</span>') + "</span>");
      if (q2 !== q.q) q = { ...q, q: q2 }; }
    /* 13.12 (enseignant, planche audit_11e_12-12, carte litinterp : « quand des réponses sont données, adopter une présentation en
       liste ? ») : au moins 3 FORMULES PROPOSÉES (expressions, affirmations, fonctions, nombres non simples) séparées par « ; », dans une
       question qui les propose (« Parmi ces… », « Combien de ces… », « Lesquel(le)s… ») → une formule par ligne (.flist, style.css).
       Les séries de données et les nombres simples (pastilles .vals ci-dessus) ne sont pas touchés ; énoncé seulement, réponses jamais. */
    if (typeof q.q === "string" && /\\\)\s*;\s*\\\(/.test(q.q) && !/class="(vals|serie)"/.test(q.q)) {
      const txt = q.q.replace(/\\\(.*?\\\)/g, " ");
      if (/[Pp]armi (ces|les)|[Cc]ombien de ces|[Ll]esquel|[Ll]aquelle|[Ll]equel/.test(txt)) {
        const F = "\\\\\\((?:(?!\\\\\\)).)*\\\\\\)"; /* une formule \\( … \\) sans franchir sa fin (sinon le motif avale le texte d'avant) */
        const simple = (x) => /^\\\(\s*-?[\d{},.'’\s]+(?:°|\\,?\\%|\^\\circ)?\s*\\\)$/.test(x); /* nombre simple (angle, %) → pastilles */
        const q2 = q.q.replace(new RegExp(F + "(?:\\s*;\\s*" + F + "){2,}", "g"), (m) => { const it = m.split(/\s*;\s*(?=\\\()/);
          return it.every(simple) ? '<span class="vals">' + it.map((x) => '<span class="val">' + x + "</span>").join('<span class="vsep">;</span>') + "</span>"
            : '<span class="flist">' + it.map((x) => '<span class="fli">' + x + "</span>").join("") + "</span>"; });
        /* liste au milieu de la phrase (« Parmi les nombres <liste>, combien … ? ») : la ligne suivante commencerait par « , » →
           « Parmi les nombres suivants, combien … ? » puis la liste */
        const SUIV = { nombres: "suivants", valeurs: "suivantes", expressions: "suivantes", fonctions: "suivantes", égalités: "suivantes", équations: "suivantes", affirmations: "suivantes" };
        const q3 = q2.replace(/([Pp]armi les (\S+)) (<span class="flist">(?:<span class="fli">.*?<\/span>)+<\/span>), ([^?]*\?)/, (m, a, w, L, r) => a + " " + (SUIV[w] || "suivants") + ", " + r + " " + L);
        const q4 = q3.replace(/(<span class="flist">(?:<span class="fli">.*?<\/span>)+<\/span>)\s*\.(?=\s|$)/g, "$1"); /* point final seul sur sa ligne après la liste */
        if (q4 !== q.q) q = { ...q, q: q4 };
      }
    }
    if (p && p.system === "FR" && typeof frLocal === "function") {
      const SKIP = new Set(["spec", "canon", "code", "id", "ctx", "e", "expr", "values", "value"]);
      /* copies (jamais de modification en place : une question peut partager des objets avec les tables communes) */
      const loc = (v, d) => typeof v === "string" ? (typeof frIdTxt === "function" && !/^\s*<svg/.test(v) ? frIdTxt(id, frLocalQ(v), p.grade) : frLocalQ(v)) : d > 6 || !v || typeof v !== "object" ? v : Array.isArray(v) ? v.map((x) => loc(x, d + 1))
        : Object.getPrototypeOf(v) !== Object.prototype ? v : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, SKIP.has(k) ? x : loc(x, d + 1)]));
      q = loc(q, 0);
    }
    /* 08.12 (2e série n° 3) : unité attendue lue dans le corrigé final (après €), comparée à l'unité tapée (checkAnswer) */
    const un = (sp, t, a) => { const k = !sp || sp.unit ? 0 : unitOf(t, sp, a); if (k) sp.unit = k; };
    un(q.spec, q.sol, q.q); (q.parts || []).forEach((x) => un(x.spec, q.sol, x.label)); (q.guide || []).forEach((g) => un(g.spec, g.sol, g.ask));
    if (q.traps) q.traps = fusionPieges(q.traps); /* 14.12 : aussi ici, pour les questions qui ne passent pas par build (ex. stats-1 FR, note manquante) */
    return q;
  },
  make(state, id, d, seed, vary, forme) {
    /* 17.12 (/entretien, remédiation ; décision de l'enseignant du 08.12 « même forme, nombres plus simples ») : option forme =
       { ctx, n, k, best } : une question de la MÊME forme (q.ctx === ctx) au niveau d, tirée par graines (hors mémoire anti-répétition),
       ou null si la forme n'apparaît pas en n tirages ; parmi les k premières trouvées, la meilleure selon best (nombres les plus simples).
       Avant : 12 tirages au hasard, la forme manquée (souvent 2 à 10 % des tirages de son niveau) n'était retrouvée qu'une fois sur deux. */
    if (forme && forme.ctx) {
      const n = forme.n || 150, kmax = forme.k || 6, best = forme.best || (() => 0), s0 = 1 + Math.floor(Math.random() * 999983);
      let r = null, rs = -Infinity, hits = 0;
      for (let k = 0; k < n && hits < kmax; k++) { let c = null; try { c = this.make(state, id, d, s0 + k * 7877); } catch (e) { c = null; }
        if (c && c.ctx === forme.ctx) { hits++; const s = best(c); if (s > rs) { r = c; rs = s; } } }
      return rs > -Infinity ? r : null;
    }
    let level = d || this.difficulty(state, id);
    const asked = level; /* 25.11 : niveau demandé (carnet, baisse après erreur) ; le contenu peut être remonté ci-dessous */
    /* 13.12 (/entretien, niveau servi ; tests/difficulte.html « niveau servi ») : q.d = niveau AFFICHÉ, toujours le niveau réel. Remontée
       voulue (UP11, UPMP, UPC… : level > asked) : étiquette du niveau demandé. Descente du repli ci-dessous (aucune forme du programme au
       niveau : q.d < level) : étiquette du niveau réellement servi, décalée comme la remontée (avant : étiquette du niveau demandé). */
    const keep = (q) => { if (q && typeof q === "object" && q.d && q.d !== 4 && asked !== 4) q.d = q.d < level ? Math.max(1, asked - (level - q.d)) : asked; return q; };
    /* 25.11 (audit de niveau 11e, tools/niveau_11.md ; règle de l'enseignant du 24.11 : le niveau 1 = automatismes de
       l'année, jamais ceux d'une année inférieure) : notions de 9e-10e reprises en 11e (CO). Leur niveau 1 est un
       automatisme de 9e-10e (« 3x + 9 = 33 », « calcule 4 - 5x pour x = -4 », « 3/4 de 200 CHF ») : en 11e, le niveau 1
       tire les formes du niveau 2 (le code de la question reste reproductible : …-2-…). La 9e et la 10e ne changent pas.
       rel n'y est pas : son niveau 2 tire déjà le niveau 3 en 11e (UP2 ci-dessous). */
    const UP11 = ["prio", /* 12.12 : rac retiré (NO11, niveaux de 11e ; commentaire rac-2-tj5 « Niv1 » sur l'encadrement entre deux entiers servi au niveau 2) */ "carres", /* 01.12 b : vol retiré (D311, 3D de 11e) ; 01.12 : pyth, pythfig retirés (PY11, niveaux de 11e) */
      /* 15.12 (/contenu 11C05) : valnum, litelab, reduire, distrib retirés : la 11e a ses niveaux 1 (automatismes de 11e, VARX f.co = [11]) */ "monomes", "pctvar"];
    /* 01.12 (1. Nombres et opérations de 11e « prêt pour le test », NO11 dans src/riche_11c.js) : fracadd, fracconv, fracmul,
       fracops, puiss, sci, scicalc retirés d'UP11 (formes de 11e par niveau, niveau 1 = automatisme de 11e). */
    /* 30.11 (Fonctions de 11e « prêt pour le test », src/ch11_fct.js, paquet 11s) : affine, repere, tabval retirés d'UP11 (formes de 11e par niveau). */
    /* 29.11 (Équations 1 de 11e, src/ch1c_eq.js, paquet 11) : eq1, eqfrac, probeq retirés d'UP11 : la 11e a ses propres formes
       par niveau (niveau 1 = cas directs de 11e, MER 11e), le niveau 1 n'a plus à tirer le niveau 2. */
    if (level === 1 && UP11.includes(id) && state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 11) level = 2;
    /* 25.11 (audit de niveau MP 1re–2e, tools/niveau_mp12.md) : notions du CO reprises en maturité professionnelle. Leur
       niveau 1 est un automatisme de 9e–11e (« (−4) · 2 », « 3/4 = 24/? », « (x − 8)(x + 1) = 0 », « f(5) pour f(x) = −2x + 3 ») ;
       les épreuves CFPT (base Maurizio) commencent au niveau 2 (chaînes de fractions, puissances à changer de base, systèmes
       à coefficients quelconques). En MP, le niveau 1 tire le niveau 2 ; le niveau 2 ne monte pas (la MP n'est pas le
       Collège, UPC ci-dessous ne s'applique pas à la filière mp). Les notions propres au PEE MP gardent leur niveau 1,
       de même que reduire, idrem, factor, sci, scicalc et racprop : leurs questions de niveau 1 sont celles qui ouvrent les épreuves
       CFPT de MP 1re (Test S1.1 Q7, Test S1.3 Q1 « factorisations directes », Récit 2 ex. 1). */
    const UPMP = {
      12: ["prio", "rel", "arith", "fracadd", "fracmul", "fracsimp", "fracconv", "fracops", "puiss", "rac", "premiers", "divcrit", "pctvar",
        "monomes", "distrib", "parenth", "formule", "eq1", "eqfrac", "probeq", "eq2", "eq2fact", "sys2", "sysprob", "pyth", "pythfig", "pythrec",
        "thales", "angles", "cercthales", "geocomb"],
      13: ["affine", "modaff", "affzero", "droitesinter"],
    };
    if (level === 1 && state && state.profile && state.profile.system === "CH" && state.profile.track === "mp" && (UPMP[state.profile.grade] || []).includes(id)) level = 2;
    /* 25.11 (audit de niveau 9e–10e, tools/niveau_910.md) : en 9e, le niveau 1 de ces notions était un automatisme du
       primaire (« chiffre des unités de 98,245 », « le plus grand de 5,9 et 5,96 », périmètre d'un triangle 3-7-9, aire d'un
       carré de côté 9, faces d'un pavé, périmètre d'un losange) : il tire les formes du niveau 2. La 10e et la 11e ne changent pas. */
    /* 01.12 f (9e « prête pour le test », src/riche_9.js) : toutes retirées (decread, deccomp, perim, aire1, solides, quadri : niveaux de 9e). */
    const UP9 = [];
    if (level === 1 && UP9.includes(id) && state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 9) level = 2;
    /* 28.11 (audit de niveau 10e, tools/niveau_910.md § 3 ; plan de cheminement 10e : « révision nombres décimaux »,
       fractions et arithmétique au chapitre 3, solides au chapitre 4) : notions de 9e reprises en 10e. Leur niveau 1 (et
       parfois 2) est un automatisme de 9e ou du primaire (« 37 − 16 : 2 », « PGDC de 35 et 40 », « 1/6 + 2/6 »,
       « 18,70 + rendu sur 20 CHF », « (−9) + (−4) », « sommets d'un pavé », « 4 cahiers coûtent 32 CHF ») : en 10e,
       niveau minimal UP10[id] (le code de la question reste reproductible : …-2-…). La 9e et la 11e ne changent pas. */
    /* 01.12 b (10e ch. 1 « prêt pour le test », src/riche_10.js) : prio, decmul, decdiv, ordgr, decadd, reladd retirés (niveaux de 10e). */
    /* 01.12 c (10e ch. 2 à 6 « prêts pour le test », src/riche_10.js) : arith, premiers, fracadd, fracsimp, fracrep, fracconv, fractout, aire3, solides retirés (niveaux de 10e). */
    /* 01.12 e (10e ch. 10 « prêt pour le test ») : prop retiré (niveaux de 10e dans riche_10.js). */
    const UP10 = { numer: 2 };
    if (level < 4 && UP10[id] && level < UP10[id] && state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 10) level = UP10[id];
    // Notions de révision trop faciles au niveau 2 pour les grandes classes (21.11, « relève le niveau 2 pour la 11e ») :
    // dès la classe indiquée, le niveau 2 tire les formes du niveau 3 (le code de la question reste reproductible : …-3-…).
    const UP2 = { rel: 12 }; /* 01.12 : la 11e a ses niveaux de rel (NO11) ; reste dès la 1re */
    /* 02.12 (/contenu, 1re Collège « prête pour le test », chapitre par chapitre : formes de 1re par niveau dans le morceau « 12o »
       de src/riche_1c.js, VARX f.co = [12], f.only) : en 1re Collège (grade 12, filière gymnasiale), ces notions gardent leur
       niveau (1 = automatismes de 1re, 2 = enchaînement, 3 = niveau d'une épreuve) : ni UPC, ni UPC_MIN, ni UP2. 2e–4e Collège inchangées. */
    const P12 = state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 12 && typeof PRET12 !== "undefined" && PRET12.includes(id);
    /* 03.12 (/contenu, 2e Collège « prête pour le test » : morceau « 13o » de src/riche_2c.js, VARX f.co = [13], f.only) : même règle en 2e. */
    const P13 = state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 13 && typeof PRET13 !== "undefined" && PRET13.includes(id);
    /* 03.12 (/contenu, 3e Collège « prête pour le test » : morceau « 14o » de src/riche_col34.js, VARX f.co = [14], f.only) : même règle en 3e. */
    const P14 = state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 14 && typeof PRET14 !== "undefined" && PRET14.includes(id);
    /* 03.12 (/contenu, 4e Collège « prête pour le test » : morceau « 15o » de src/riche_col34.js, VARX f.co = [15], f.only) : même règle en 4e. */
    const P15 = state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade === 15 && typeof PRET15 !== "undefined" && PRET15.includes(id);
    if (level === 2 && UP2[id] && !P12 && !P13 && !P14 && !P15 && state && state.profile && state.profile.grade >= UP2[id]) level = 3;
    /* 24.11 (audit de niveau 1re Collège, tools/niveau_1c.md ; alerte de l'enseignant : « on demande à un élève de 1re ce qu'on
       demanderait à un élève de 9e ») : notions du CO reprises au Collège (1re–4e, filière gymnasiale). Leur niveau 1 est un
       automatisme de 9e–10e : au Collège, le niveau 1 tire le niveau 2 et le niveau 2 le niveau 3 ; UPC_MIN impose un niveau minimal. */
    if (level < 3 && !P12 && !P13 && !P14 && !P15 && state && state.profile && state.profile.system === "CH" && state.profile.track !== "mp" && state.profile.grade >= 12) {
      if (UPC_MIN[id]) level = Math.max(level, UPC_MIN[id]); else if (UPC.includes(id)) level += 1;
    }
    /* 25.11 (couverture France, tools/france_couverture.md) : même règle pour un profil français (le niveau 1 = automatismes
       de l'année) : UPFR (src/fr_couv.js) = { classe FR : { notion : niveau minimal } } pour les notions reprises d'une année
       inférieure, calibré sur le DNB (partie 1) et l'épreuve anticipée de 1re. Sans effet pour un profil suisse. */
    /* 03.12 soir (/contenu) : notions « prêtes » de 6e française (PRETFR6, morceau « fr6 » de src/fr_act.js) : niveaux propres, sans UPFR. */
    const PF6 = state && state.profile && state.profile.system === "FR" && state.profile.grade === 6 && typeof PRETFR6 !== "undefined" && PRETFR6.includes(id);
    if (level < 3 && !PF6 && state && state.profile && state.profile.system === "FR" && typeof UPFR !== "undefined" && UPFR[state.profile.grade] && UPFR[state.profile.grade][id]) level = Math.max(level, UPFR[state.profile.grade][id]);
    /* 25.11 (audit France) : profil français, énoncé propre à la Suisse (horsCO) : graine suivante (le code suit la question). */
    if (seed && state && state.profile && state.profile.system === "FR") { let q = this.build(id, level, seed, state.profile); for (let k = 1; k <= 100 && horsCO(state, id, q); k++) q = this.build(id, level, seed + k * 977, state.profile); /* 26.11 p3 : 40 graines (formes hors programme FR filtrées par le texte) ; 29.11 : 100 (factor 11e : 7 formes par niveau, une seule au programme de 5e FR) */
      /* 26.11 (revue p5, n° 1 : carnet de 4e FR « Factorise x² − 64 ») : aucune forme du niveau au programme de la classe → niveau inférieur */
      if (horsCO(state, id, q) && level > 1) return this.make(state, id, level - 1, seed);
      return keep(this.finalize(state, id, q)); }
    /* 26.11 : forme réservée à la France (q.fr, p. ex. médiane en 4e–3e FR, src/fr_couv.js) tirée pour un autre profil : graine suivante. */
    if (seed) { let q = this.build(id, level, seed, state && state.profile); for (let k = 1; k <= 12 && q && q.fr && horsCO(state, id, q); k++) q = this.build(id, level, seed + k * 977, state && state.profile); return keep(this.finalize(state, id, q)); }
    const rec = ((state.recentQ = state.recentQ || {})[id] = (state.recentQ[id] || []));
    const key = (q) => { let h = 0; for (const c of String(q.q) + JSON.stringify(q.spec)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
    let q;
    // Contextes variés (règle du 14.11) : un contexte (q.ctx) vu dans les 2 dernières questions de la notion est évité.
    const ctxs = ((state.recentCtx = state.recentCtx || {})[id] = (state.recentCtx[id] || []));
    // Formes variées (14.11, « les questions doivent absolument être variées ») : la forme d'une question
    // (son énoncé aux nombres près) vue dans les 2 dernières questions de la notion est évitée quand c'est possible.
    const forms = ((state.recentForm = state.recentForm || {})[id] = (state.recentForm[id] || []));
    /* 26.11 (revue élèves : « On carrelle une pièce… » 3 fois en 4 jours, 2 fois le même jour) : un problème (niveau 4) dont
       le contexte (ctx, sinon les premiers mots de l'énoncé) a été vu dans les 7 derniers jours, sur cette notion ou une
       autre, est évité ; s'il n'y en a pas d'autre, on pose une question de niveau 3. */
    const pKey = (x) => x && x.spec && x.spec.kind === "multi" ? "p:" + (x.ctx || String(x.q).replace(/\\\(.*?\\\)|<[^>]*>/g, " ").replace(/[^A-Za-zÀ-ÿ' ]/g, " ").trim().split(/\s+/).slice(0, 4).join(" ").toLowerCase()) : null;
    const cday = (state.ctxDay = state.ctxDay || {}), lim = addDays(day(), -6), stale = (x) => { const k = pKey(x); return !!(k && cday[k] && cday[k] >= lim) || sceneStale(state, sceneKey(x)); };
    /* 27.11 (décision de l'enseignant, n° 24 : Hugo, 6e FR faible, défi du jour en 4 parties, 6 min) : élève sous la moyenne
       de sa classe (belowClass, comme autoN) ou en grande difficulté : un problème de 2 ou 3 parties au plus (shortProb). */
    const short4 = level === 4 && this.weak4(state), long4 = (x) => short4 && !!x && x.d === 4 && Array.isArray(x.parts) && x.parts.length > 3;
    const calcs = (state.recentCalc = state.recentCalc || []);
    let found = false, fresh1 = null, lastOk = null, lv = level, okLv = null;
    /* 25.11 : une forme hors programme de la classe (HORS_CO, 9e–10e) est refaite ; si le niveau n'a plus aucune forme
       du programme (défi d'une autre année), on descend d'un niveau. */
    for (let k = 0, t = 0; k < 16 && !found && t < 60 + 15 * (level - lv); t++) { /* 29.11 : 60 essais au niveau où l on arrive (factor : 1 forme sur 7 au programme de 5e FR) */
      if (t && t % 15 === 0 && !lastOk && lv > 1) { /* 26.11 : on descend jusqu'au niveau 1 (quartiles en 4e FR : niveaux 2 et 3 hors programme) */
        /* 13.12 (/entretien ; agent figures : angtri N3 de 10e servi 8 fois sur 1 500 avec l'angle extérieur du N2 étiqueté N3) : 15 refus
           de suite ne prouvent pas que le niveau est vide (angtri N3 en 10e : 3 tirages sur 4 sont des formes de 9e, q.co = [9]). On ne
           descend que si le niveau n'a VRAIMENT aucune forme du programme (levelForm : graines fixes, mémorisé par classe et notion). */
        okLv = this.levelForm(state, id, lv, short4 ? long4 : null); /* défi court (short4) : la clé de mémoire le distingue */
        if (!okLv) lv -= 1;
      }
      q = this.build(id, lv, undefined, state && state.profile);
      if (horsCO(state, id, q) || long4(q)) continue;
      k++; lastOk = q;
      const fresh = !rec.includes(key(q)) && !(q.ctx && ctxs.includes(q.ctx)) && !stale(q) && !(calcFam(q) && calcs.slice(-2).includes(calcFam(q))) && !(vary && this.twinToday(state, { ...q, id })); /* 29.11 : pas de jumelle du jour (séance ordinaire : « Refaire » et la question rejouée cherchent au contraire la forme proche) */
      if (fresh && !forms.includes(qForm(q))) found = true;
      else if (fresh && !fresh1) fresh1 = q;
    }
    if (!found && fresh1) q = fresh1; // une seule forme possible : au moins une question jamais vue
    else if (!found && lastOk) q = lastOk;
    else if (!found && okLv) q = okLv; /* 13.12 : aucun tirage au hasard du programme, mais le niveau en a (graine fixe) : pas de forme hors programme */
    if (vary && stale(q) && level === 4) return this.make(state, id, 3); /* vary : séance ordinaire (pas le problème de la semaine) */
    if (pKey(q)) { for (const k in cday) if (cday[k] < lim) delete cday[k]; cday[pKey(q)] = day(); }
    sceneNote(state, sceneKey(q));
    rec.push(key(q)); state.recentQ[id] = rec.slice(-15);
    /* 28.11 (audit de niveau 10e) : la mémoire garde les 2 DERNIÈRES questions de la notion, avec ou sans ctx (règle du 14.11).
       Avant, seules les questions à ctx y entraient : dans une notion où une ou deux formes ont un ctx et les autres non
       (aire3, fracrep…), ces formes restaient « vues » indéfiniment et n'étaient presque plus tirées (1 fois sur 60). */
    state.recentCtx[id] = [...ctxs, q.ctx || ""].slice(-2);
    state.recentForm[id] = [...forms, qForm(q)].slice(-2);
    state.recentCalc = [...calcs, calcFam(q) || ""].slice(-3);
    return keep(this.finalize(state, id, q));
  },
  /* 13.12 (/entretien, niveau servi) : une question du programme de la classe au niveau lv (graines fixes 1 à 40), ou null si le niveau n'en
     a aucune (le repli de make descend alors d'un niveau, avec l'étiquette du niveau servi). Appelé seulement après 15 refus de suite
     (rare), mémorisé par classe, notion et niveau : aucun coût au chargement. */
  levelForm(state, id, lv, bad) {
    const p = (state && state.profile) || {}, k = [p.system, p.track, p.grade, p.niv, id, lv, bad ? "court" : ""].join("|"), M = (this._lvForm = this._lvForm || {});
    if (k in M) return M[k] ? this.build(id, lv, M[k], p) : null;
    M[k] = 0;
    for (let s = 1; s <= 40; s++) { let q = null; try { q = this.build(id, lv, s, p); } catch (e) { q = null; } if (q && !horsCO(state, id, q) && !(bad && bad(q))) { M[k] = s; return q; } }
    return null;
  },
  // Question reproductible : même notion, niveau et graine → même question.
  build(id, level, seed, prof) {
    seed = seed || Math.floor(Math.random() * 46655) + 1;
    /* 03.12 (/contenu, 3e Collège) : profil du tirage en cours, lu par les formes réservées au niveau MA1 / MA2 (morceau 14o de src/riche_col34.js) */
    Engine.curProf = prof || (typeof state !== "undefined" && state && state.profile) || null;
    R.seed(seed * 7919 + level * 104729 + [...id].reduce((a, c) => a + c.charCodeAt(0), 0));
    const code = id + "-" + level + "-" + seed.toString(36);
    // Écritures maladroites des générateurs (audit 13.11) : « 1x » → « x », « + -2 » → « - 2 », « - -3 » → « + 3 ».
    /* 26.11 (revue élèves, B11 : corrigé « −1L + 2l = 2 ») : « -1L » → « -L » aussi (inconnues majuscules), et les défis passent par tidy. */
    const tidy = (t) => typeof t !== "string" ? t : t.replace(/([(=+\-\s]|\\\()(-?)1\\pi(?![a-zA-Z])/g, "$1$2\\pi") /* 17.12 (lecture critique 10e ch. 2, n° 10 : « 1\pi ≈ 3,14 ») ; pas dans une fraction \frac{1\pi}{6} (défi trigcercle : le 1 y est la réponse demandée) */.replace(/([(=+\-\s{]|\\\()(-?)1([a-z])(?![a-z{])/g, "$1$2$3").replace(/([(=+\s{]|\\\()-1([A-Z])(?![a-zA-Z{])/g, "$1-$2").replace(/\+\s*-\s*(?=[\da-z(\\])/g, "- ").replace(/-\s*-\s*(?=[\da-z(\\])/g, "+ ")
      /* 26.11 (revue p3, n° 11 : « 2(x + 2)(x) », « (x)(x − 6) = 0 ») : facteur x écrit en tête, sans parenthèses */
      .replace(/(^|[^\w)}'′\\])(-?(?:\d+|[ak])?)((?:\([^()]*\)){2,})/g, (m, b, c, g) => { const fs = g.match(/\([^()]*\)/g); if (fs.filter((f) => f === "(x)").length !== 1 || fs.length < 2 || /\\|∘/.test(g)) return m; return b + c + "x" + fs.filter((f) => f !== "(x)").join(""); });
    /* 25.11 : PROBX (variantes.js, audit 9e–10e) = défis ajoutés, réservés à certaines classes (p.co). */
    /* 04.12 (/contenu, défis du collège français) : un défi dont la fonction porte f.fr (classes FR) n'entre que dans le tirage de ces
       classes ; f.only : pour elles, seuls ces défis (les autres défis de la notion sont hors programme). Sans effet ailleurs. */
    const frOwn = (f) => !!(f.fr && prof && prof.system === "FR" && f.fr.includes(prof.grade));
    let pl = level === 4 && hasProb(id) ? probList(id).concat(((typeof PROBX !== "undefined" && PROBX[id]) || []).filter((f) => (!f.co || !prof || (prof.system === "CH" && prof.track !== "mp" && f.co.includes(prof.grade))) && (!f.fr || frOwn(f)))) : [];
    if (pl.some((f) => f.only && frOwn(f))) pl = pl.filter((f) => f.only && frOwn(f));
    if (pl.length) { const p = moneyQ(R.pick(pl)()); /* 01.12 soir : un défi dont la fonction porte f.co (9e, paquet 9s) n'entre pas dans le tirage d'une autre classe (comme en ligne, où le paquet n'est pas chargé) */ /* 26.11 : TeX visible hors formule (plainTeX, generators.js) */
      const P = { ...p, q: tidy(plainTeX(p.q)), sol: tidy(plainTeX(p.sol)), hints: (p.hints || []).map(plainTeX) }; if (p.parts) P.parts = p.parts.map((x) => ({ ...x, label: plainTeX(x.label) }));
      return { ...P, id, d: 4, seed, code, spec: { kind: "multi" }, hint: P.hints[0] }; }
    // Pas de question triviale (règle du 14.11 : la trivialité fait décrocher) : tirage refait, de façon
    // déterministe (même code → même question), jusqu'à 6 essais ; le dernier est gardé quoi qu'il arrive.
    /* 13.12 soir (/contenu, règle « N1 = automatisme », enseignant) : tirage d une forme du niveau Lv (variantes ou générateur), en fonction pour
       pouvoir écarter du niveau 1 les formes qui ne sont pas des automatismes et les servir au niveau 2 (table N1_VERS_N2). */
    const tire = (Lv) => {
        let vs = [].concat((typeof VAR !== "undefined" && VAR[id] && VAR[id][Lv]) || [], (typeof VARX !== "undefined" && VARX[id] && VARX[id][Lv]) || []);
        /* 29.11 (Équations 1 de 11e, src/ch1c_eq.js) : entrée réservée à certaines classes du CO (fonction marquée f.co) : retirée du
           tirage des autres classes (leur tirage reste celui d'avant) ; f.only : pour sa classe, seules ces entrées (ni GEN ni les
           autres). Profil : celui de la séance (make), sinon l'élève en cours (state, src/app.js). */
        /* 03.12 soir (/contenu, 6e française « prête pour le test ») : même règle pour une classe française (fonction marquée f.fr = classes FR). */
        /* 06.12 : entrée réservée au MA2 (f.ma2) : retirée du tirage de tout autre profil, dont MA1 et « sans choix » (leur tirage reste identique) */
        if (vs.some((f) => f.ma2)) { const Pm = prof || (typeof state !== "undefined" && state && state.profile) || null; if (!isMA2(Pm)) vs = vs.filter((f) => !f.ma2); }
        if (vs.some((f) => f.co || f.fr)) { const P0 = prof || (typeof state !== "undefined" && state && state.profile) || null, own = (f) => !!(P0 && ((f.co && P0.system === "CH" && P0.track !== "mp" && f.co.includes(P0.grade)) || (f.fr && P0.system === "FR" && f.fr.includes(P0.grade)))), mine = vs.filter((f) => (f.co || f.fr) && own(f)); vs = mine.some((f) => f.only) ? mine.filter((f) => f.only) : vs.filter((f) => !(f.co || f.fr) || own(f)); }
        const only = vs.length > 0 && vs.every((f) => f.only), vk = only ? 1 + Math.floor(R.rand() * vs.length) : vs.length ? Math.floor(R.rand() * (vs.length + 1)) : 0;
        return vk ? vs[vk - 1]() : GEN[id](Lv);
    };
    const mv = n1VersN2(id, prof || (typeof state !== "undefined" && state && state.profile) || null);
    let q, keep = null, wantNE = null, nuNE = null;
    for (let k = 0; k < 6; k++) {
      if (k) R.seed(seed * 7919 + level * 104729 + [...id].reduce((a, c) => a + c.charCodeAt(0), 0) + k * 15485863);
      // Variantes (variantes.js) : la forme d'origine ou une forme ajoutée, au hasard.
      /* 25.11 : VARX (variantes.js, audit 9e–10e) = formes ajoutées qui survivent aux modules de chapitre (ils vident VAR[id]). */
      let q0 = null;
      /* 13.12 soir : formes N1 déplacées au N2 (N1_VERS_N2) : part proportionnelle (une forme = 10 %, 30 % au plus), voir tire0 */
      const tire0 = () => { let c = null; if (mv && level === 2 && R.rand() < Math.min(0.3, 0.1 * mv.length)) for (let j = 0; j < 40 && !c; j++) { const d = tire(1); if (d && mv.includes(d.ctx)) c = d; }
        if (!c) { c = tire(level); if (mv && level === 1) for (let j = 0; j < 40 && c && mv.includes(c.ctx); j++) c = tire(1); } return c; };
      if (!q0) q0 = tire0();
      /* 14.12 (/contenu, décision de l'enseignant du 13.12 : solutions non entières) : équation ou système NU (« Résous … », solution
         numérique) : part visée de solutions non entières par classe × notion × niveau (QUOTA_NE) ; tirage refait jusqu'à obtenir le
         statut voulu, avec les formes fractionnaires FRAC_NE (src/ch1c_sys.js, paquet 11s) quand la notion n'en a pas assez. */
      const pfNE = prof || (typeof state !== "undefined" && state && state.profile) || null, pNE = quotaNE(id, level, pfNE);
      if (pNE != null && wantNE === null) wantNE = ((((+seed || 0) * 0.6180339887498949 + level * 0.137) % 1) + 1) % 1 < Math.abs(pNE); /* décidé une fois (suite de Weyl sur la graine : part exacte même sur peu de tirages) ; les reprises (trivialité, réponse visible) gardent le statut */
      if (pNE != null && nuNE === null) nuNE = !!(q0 && nueNE(id, q0)); /* reprises : une question NUE reste NUE */
      /* 15.12 : problèmes de fonctions (QUOTA_FCT) : on retire la MÊME forme (même ctx) avec d'autres valeurs, sinon on garde le tirage :
         la répartition des formes ne bouge pas (sinon la seule forme fractionnaire d'un niveau prenait 60 % des tirages). */
      if (pNE != null && nuNE && wantNE && QUOTA_FCT.has(id) && !nonEntier(q0)) { for (let j = 0; j < 24; j++) { let c = null; try { c = tire0(); } catch (e) { c = null; } if (c && c.ctx === q0.ctx && nueNE(id, c) && nonEntier(c)) { q0 = c; break; } } }
      else if (pNE != null && nuNE && (wantNE || pNE > 0)) { const want = wantNE, pool = typeof FRAC_NE !== "undefined" && FRAC_NE[id];
        for (let j = 0; j < 16 && q0 && !(nueNE(id, q0) && nonEntier(q0) === want); j++) { let c = null; if (want && pool && !(j % 2)) { try { c = pool(level); if (c) c.co = [pfNE.grade]; /* forme de la classe servie (jamais « forme de 11e » en 1re) */ } catch (e) { c = null; } } q0 = c || tire0(); } }
      q = q0;
      q.q = tidy(q.q); q.sol = tidy(q.sol);
      if (trivialQ(q, k)) continue;
      if (!answerShown(q)) { keep = null; break; }
      if (!keep) keep = q; // non triviale mais réponse visible : gardée en réserve
    }
    if (keep) q = keep;
    q = moneyQ(q); /* 26.11 : « 2,50 CHF » */
    if (q.guide) q.guide = q.guide.map((g) => ({ ...g, ask: colonBreak(tidy(g.ask)), sol: colonBreak(tidy(g.sol)) }));
    q.q = listBreak(colonBreak(q.q)); q.sol = colonBreak(q.sol);
    if (q.traps) q.traps = q.traps.map((t) => ({ ...t, m: colonBreak(t.m) }));
    if (q.hints) q.hints = q.hints.map(colonBreak);
    if (q.traps && q.spec && q.spec.kind === "value") q.traps = q.traps.filter((t) => isFinite(t.v) && Math.abs(t.v - q.spec.value) > Math.max(q.spec.round || 0, 1e-6 * (Math.abs(q.spec.value) >= 1 ? Math.abs(q.spec.value) : Math.max(Math.abs(q.spec.value), 1e-300))));
    /* 14.12 (pièges en double, indicateur de robustesse) : deux pièges qui donnent la MÊME valeur avec deux messages différents
       (167 cas sur toutes les classes, presque tous des coïncidences du tirage : deux erreurs différentes mènent au même nombre).
       Le diagnostic ne montrait que le premier, parfois le mauvais : on les fusionne en un seul piège qui nomme les deux erreurs
       possibles ; un message répété à l'identique est simplement retiré. */
    if (q.traps) q.traps = fusionPieges(causePieges(id, prof || (typeof state !== "undefined" && state && state.profile) || null, q.traps));
    if (q.guide) q.guide = q.guide.map((g) => (g && g.traps ? { ...g, traps: fusionPieges(g.traps) } : g));
    if (q.parts) q.parts = q.parts.map((p) => ({ ...p, label: colonBreak(tidy(p.label)) }));
    // Consigne de forme : « notation scientifique » contrôlée par le correcteur.
    if (q.spec && q.spec.kind === "value" && /notation scientifique/.test(q.q) && !/^Calcule : /.test(q.q)) {
      q.spec = { ...q.spec, sci: true };
      if (!q.canon) { const e = Math.floor(Math.log10(Math.abs(q.spec.value)) + 1e-9), a = +(q.spec.value / 10 ** e).toFixed(8); q.canon = String(a).replace(".", ",") + "*10^" + e; }
    }
    /* 13.12 soir (corrige_valeur c12, N1 à choix numéroté) : le corrigé d'une question à choix numéroté cite la bonne option,
       « Réponse : (2) non. », comme les choix plus anciens (« (2) symétrie axiale »), s'il ne cite pas déjà son numéro. */
    if (q.choix && q.spec && q.spec.kind === "value" && Number.isInteger(q.spec.value) && typeof q.sol === "string" && !new RegExp("\\(" + q.spec.value + "\\)").test(q.sol)) {
      const lab = new RegExp("<br>\\s*\\(" + q.spec.value + "\\)\\s*(?:&nbsp;)?\\s*([\\s\\S]*?)(?:<br|$)").exec(String(q.q || "")); /* jusqu'au <br> suivant : « < » peut être dans la formule */
      if (lab && (lab[1].match(/\\\(/g) || []).length === (lab[1].match(/\\\)/g) || []).length && !/Écris son numéro|Tape/.test(lab[1])) q.sol = q.sol.replace(/\s*$/, "") + " Réponse : (" + q.spec.value + ") " + lab[1].trim().replace(/[.;]$/, "") + ".";
    }
    /* 14.12 (synthèse b4) : indice propre à la forme (indicesForme, écrit à côté des formes dans le fichier du générateur) avant HINT_VAR et l'indice de la notion */
    return { ...q, id, d: level, seed, code, hint: plainTeX((HINT_VAR_AVANT.has(id) && hintVar(id, q)) || q.hint || hintForme(id, { ...q, d: level }, Engine.curProf) || hintVar(id, q) || hintFit(HINTS[id], q)) };
  },
  // 25.11 : forme hors programme pour la classe de l'élève (HORS_CO, 9e–10e) ; utilisé aussi par les sujets et les QCM.
  horsCO(state, id, q) { return horsCO(state, id, q); },
  // Lecture d'un code « eq2disc-2-k3f » → question exacte (ou null).
  /* 02.12 : profil facultatif (celui de l'élève en cours) : une forme réservée à sa classe (VARX f.co, PROBX) se rejoue à l'identique */
  fromCode(code, prof) {
    const m = /^([a-z0-9]+)-([1-4])-([a-z0-9]+)$/.exec(String(code).trim().toLowerCase());
    if (!m || !GEN[m[1]] || (m[2] === "4" && !hasProb(m[1]))) return null;
    return this.build(m[1], +m[2], parseInt(m[3], 36), prof);
  },

  // Positionnement : premier repère rapide (5 notions vues ou en cours) ; le niveau se précise ensuite au fil des séances, en variant les thèmes, notions récentes d'abord.
  placementPlan(state) {
    const all = this.eligible(state), recent = all.filter((id) => this.isRecent(state, id));
    let ids = recent.length >= 3 ? recent : all;
    /* 09.12 (commentaire de l'auteur, 2nde française : « J'ai eu un exercice de masse volumique en positionnement seconde. Normal ? ») :
       le positionnement prenait les notions les plus récentes de chaque thème, donc la fin de 3e (masse volumique et débit, gquot) ;
       en France, il porte d'abord sur les notions d'avant que le programme de la classe REPREND (« de l'année », automatismes de 2nde :
       calcul littéral, fractions, racines, fonctions affines, Pythagore, Thalès…), s'il y en a au moins 5. Suisse inchangée. */
    if (state.profile.system === "FR") { const cur = new Set(this.catalog(state.profile).filter((c) => c.current).map((c) => c.id)), rep = all.filter((id) => cur.has(id)); if (rep.length >= 5) ids = rep; }
    const byTheme = {};
    for (const id of ids) {
      const n = NOTIONS.find((x) => x.id === id);
      (byTheme[n.theme] = byTheme[n.theme] || []).push(n);
    }
    const pl = (n) => placeOf(n, state.profile);
    Object.values(byTheme).forEach((arr) => arr.sort((a, b) => pl(b)[0] - pl(a)[0] || pl(b)[1] - pl(a)[1]));
    const plan = [];
    while (plan.length < 5 && Object.values(byTheme).some((a) => a.length)) {
      for (const arr of Object.values(byTheme)) if (arr.length && plan.length < 5) plan.push(arr.shift().id);
    }
    return plan;
  },

  /* 27.11 (décision de l'enseignant, n° 29 ; tools/archive/eleves_faibles_26-11.md, proposition 3) : niveau de la question i du
     positionnement. La première au niveau 1 (première impression), les suivantes au niveau 2 (positionnement discriminant). */
  /* 11.12 (enseignant, MUST 18 : premières séances encourageantes) : les DEUX premières au niveau 1, puis niveau 2. */
  placementLevel(state, i) { return i <= 1 ? 1 : Math.min(2, difficultyCap(state.profile)); },
  /* 11.12 (MUST 18 ; simulation 11e : « repere3d » niveau 2 = pyramide sur un pavé dans un repère de l'espace, en 4e question
     d'un tout premier contact) : question de positionnement COURTE — jusqu'à 5 tirages, le premier de 35 mots au plus sans
     parties, sinon le plus court. */
  placementMake(state, id, i) {
    const d = this.placementLevel(state, i), len = (q) => String(q.q || "").replace(/\\\(.*?\\\)/g, " f ").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length + 40 * ((q.parts || []).length);
    let best = null, bl = Infinity;
    for (let k = 0; k < 5; k++) { const q = this.make(state, id, d); if (!q) continue; const l = len(q); if (l < bl) { best = q; bl = l; } if (l <= 35) break; }
    return best;
  },
  // Résultat d'une question de positionnement : true, false ou null (« je ne sais pas »).
  placementResult(state, id, ok, d = 2, q) {
    this.updateElo(state, id, d, ok === true ? 1 : 0);
    this.recordComp(state, id, d, ok === true ? 1 : 0, formKey(q));
    const s = state.notions[id];
    masteryLog(s, d, ok === true ? 1 : 0, formKey(q)); /* 29.11 : une réussite au positionnement = une preuve, pas la maîtrise */
    /* 26.11 (revue élèves : decread juste au positionnement, puis « Nouvelle notion · Lire un nombre décimal ») : une notion
       réussie au positionnement est vue, sa leçon aussi. */
    if (ok === true) Object.assign(s, { m: 0.75, box: 2, due: addDays(day(), 3), seen: Math.max(1, s.seen || 0), lessonSeen: true });
    else if (ok === false) Object.assign(s, { m: 0.3, box: 0, due: day() });
    else Object.assign(s, { m: 0.2, box: 0, due: day() });
    s.placed = true;
  },

  // Séance du jour : notions dues et fragiles d'abord, puis « en cours », puis rappels espacés.
  // Notions anciennes (avant l'année précédente) que le parcours de l'élève demande de remobiliser (24.11) :
  // 1) une notion ancienne travaillée dans l'app et ratée ; 2) les prérequis anciens d'une notion de l'année qui coince ;
  // 3) un Mathélo en forte baisse (au moins 120 points sous son meilleur des 30 derniers jours) : toutes les anciennes.
  oldNeed(state) {
    const el = this.eligible(state), old = el.filter((id) => !this.isRecent(state, id)), need = new Set();
    const coince = (s) => s.seen > 0 && (s.m < 0.45 || (s.fails || 0) >= 2);
    for (const id of old) if (coince(state.notions[id])) need.add(id);
    /* 07.12 soir (/contenu, décision 3 : aire1 niveau 1 = 14 % des questions de 4e française en simulation) : hauteurs5 restait
       « coincée » toute l'année et son prérequis aire1, déjà maîtrisé (m = 1), revenait en Rappel à chaque séance sans rien
       apporter. France : un prérequis maîtrisé (m ≥ 0,8, sans échec en cours) n'est plus remobilisé à ce titre. Suisse inchangée
       (même règle à décider par l'enseignant). */
    const acquis = (p) => state.profile.system === "FR" && state.notions[p].m >= 0.8 && !(state.notions[p].fails || 0);
    for (const id of el) if (!old.includes(id) && state.notions[id].seen >= 2 && coince(state.notions[id])) for (const p of PREREQ[id] || []) if (old.includes(p) && !acquis(p)) need.add(p);
    if (this.eloDrop(state)) old.forEach((id) => need.add(id));
    return need;
  },
  eloDrop(state) { const lim = addDays(day(), -30), peak = Math.max(state.elo.r, ...((state.elo.log || []).filter((x) => x[0] >= lim).map((x) => x[1]))); return peak - state.elo.r >= 120; },
  // Notion « actuelle » : année en cours ou précédente. Les plus anciennes ne reviennent qu'en remédiation.
  isRecent(state, id) {
    const pl = placeOf(NOTIONS.find((n) => n.id === id), state.profile);
    const n = NOTIONS.find((x) => x.id === id);
    if (n && n.prim) return false; /* 27.11 (agent primaire) : toujours « 🔙 Rappel », jamais dans les créneaux ordinaires */
    return pl && (pl[0] >= state.profile.grade - 1 || this.reprise(state.profile, n));
  },
  /* 07.12 soir (/contenu, chantier moteur, décision 2 de l'enseignant) : notion reprise dans la classe de l'élève. Suisse : n.again
     (années suisses, comme avant) ; France : againFR et FR_SHOW, comme le catalogue. Avant, isRecent et prevPenalty lisaient n.again
     même pour un profil français : les années suisses tombaient sur des classes françaises (CH 12 = 1re du Collège, lu comme Tle
     française : puiss, sci, eq1, idrem… « récentes » en Tle ; 24 notions de collège en 1re, 15 en 2nde), et les vraies reprises
     françaises (6e reprise en 4e–3e) passaient par le seul créneau Rappel. */
  reprise(profile, n) {
    if (!n || profile.track === "mp") return false;
    if (profile.system !== "FR") return (n.again || []).includes(profile.grade);
    return (n.againFR || []).includes(profile.grade) || (typeof FR_SHOW !== "undefined" && (FR_SHOW[profile.grade] || []).includes(n.id));
  },
  /* 07.12 soir (même chantier) : France, collège (6e–3e) : reprise d'une classe antérieure à l'année précédente (6e en 4e, 6e et 5e en
     3e). Pas en créneau d'automatisme (niveau 1), sauf si le parcours la demande (oldNeed) : sinon ces automatismes de 6e prenaient la
     tête des séances de 4e–3e (prop 7,0 %, pct 6,8 % des questions simulées de 3e). Lycée : les reprises sont les automatismes
     du programme (againFR ≥ 10), servis au niveau 1. */
  repriseAncienne(state, id) {
    const p = state.profile; if (p.system !== "FR" || p.grade > 9) return false;
    const n = NOTIONS.find((x) => x.id === id), pl = n && placeOf(n, p);
    return !!pl && pl[0] < p.grade - 1 && this.reprise(p, n);
  },
  /* 27.11 (n° 32) : notions de l'année précédente (hors reprise du référentiel, « again ») que le parcours ne demande pas :
     ni ratées (travaillées, maîtrise < 0,45 ou deux échecs), ni prérequis d'une notion de l'année qui coince. Ensemble des
     notions à placer après celles de l'année (planSlots). */
  prevPenalty(state) {
    const g = state.profile.grade, el = this.eligible(state), out = new Set(), keep = new Set();
    const coince = (s) => !!s && s.seen > 0 && (s.m < 0.45 || (s.fails || 0) >= 2);
    const yearOf = (id) => { const n = NOTIONS.find((x) => x.id === id), pl = n && placeOf(n, state.profile); return !pl ? null : pl[0] === g || this.reprise(state.profile, n) ? 0 : pl[0] === g - 1 ? -1 : -2; };
    for (const id of el) if (yearOf(id) === 0 && state.notions[id].seen >= 2 && coince(state.notions[id])) for (const p of PREREQ[id] || []) keep.add(p);
    for (const id of el) if (yearOf(id) === -1 && !coince(state.notions[id]) && !keep.has(id)) out.add(id);
    /* 07.12 soir (chantier moteur, décision 2) : France, une reprise d'une classe antérieure passe après les notions de l'année, comme
       l'année précédente (sauf ratée, ou prérequis d'une notion de l'année qui coince) : réglage propre aux reprises, mesuré en
       simulation (tools/archive/contenu_moteur_07-12.md). Suisse inchangée. */
    if (state.profile.system === "FR") for (const id of el) { const n = NOTIONS.find((x) => x.id === id), pl = n && placeOf(n, state.profile); if (pl && pl[0] < g && this.reprise(state.profile, n) && !coince(state.notions[id]) && !keep.has(id)) out.add(id); }
    return out;
  },
  // Toutes les notions vues sont candidates ; les anciennes sont filtrées par niveau dans oldLevels.
  pool(state, kind) {
    return this.eligible(state);
  },
  // Notion ancienne : jamais triviale. Niveau 3 ou problème, assez proche de la cible ;
  // ou niveau ≥ 2 si l'élève l'a ratée (fragile), car alors elle n'est pas triviale pour lui.
  oldLevels(state, id, levels, target) {
    const s = state.notions[id], weak = s.m < 0.45 || this.eloDrop(state); /* 24.11 : baisse du Mathélo = remédiation, niveau 2 permis */
    /* 26.11 : élève sous le plancher : niveau 1 permis, s'il n'est pas trivial pour lui */
    if (this.underFloor(state)) return levels.filter((d) => itemRating(state.profile, id, d) >= state.elo.r - 350);
    return levels.filter((d) => weak ? d >= 2 : d >= 3 && itemRating(state.profile, id, d) >= target - 150);
  },
  /* 26.11 : réussite au 1er essai récente (null avant 8 réponses) ; cible propre à l'élève ; élève sous le plancher */
  recentRate(state) { const L = state.last1 || []; return L.length >= ADAPT.min ? L.reduce((a, b) => a + b, 0) / L.length : null; },
  /* 05.12 (décision de l'enseignant, proposition B de /app, revue du 05.12 n° 4) : state.last2 = mêmes réponses, mais une
     réussite après le 1er essai compte 0,5 (1 / 0,5 / 0, comme le score Moodle) ; sert SEULEMENT à struggling. La difficulté
     (tadj, recentRate, underFloor) reste sur last1. Ancien élève sans last2 : repris de last1. */
  adapt(state, ok1, sc) {
    if (!Array.isArray(state.last2)) state.last2 = (state.last1 || []).slice();
    state.last2 = [...state.last2, ok1 ? 1 : sc >= 0.5 ? 0.5 : 0].slice(-ADAPT.win);
    state.last1 = [...(state.last1 || []), ok1 ? 1 : 0].slice(-ADAPT.win);
    const r = this.recentRate(state); if (r === null) return;
    let a = state.tadj || 0;
    if (r < ADAPT.low || (a < 0 && r < ADAPT.aim - 0.05) || (a > 0 && r < ADAPT.aim)) a -= ADAPT.down;
    else if (r > ADAPT.high || (a < 0 && r > ADAPT.aim + 0.05)) a += ADAPT.up;
    state.tadj = Math.max(ADAPT.lo, Math.min(ADAPT.hi, a));
  },
  underFloor(state) { const r = this.recentRate(state); return (state.tadj || 0) <= ADAPT.floor && r !== null && r < ADAPT.aim - 0.05; },

  // Format du jour : le plus en retard sur l'équilibre des 7 derniers jours, jamais celui de la veille.
  chooseFormat(state, exclude = [], today = day()) {
    const since = addDays(today, -7), log = (state.formats || []).filter((f) => f.date >= since && f.date < today);
    const recentRev = log.some((x) => x.f === "revision" && x.date >= addDays(today, -3));
    const yesterday = (state.formats || []).filter((f) => f.date < today).slice(-1)[0];
    const due = this.eligible(state).filter((id) => state.notions[id].due <= today).length;
    let best = null;
    for (const f of Object.keys(FORMATS)) {
      if (exclude.includes(f)) continue;
      /* 12.12 (/app) : « 🎬 Visualisation » seulement s'il reste une visualisation à montrer (visuPick), jamais le jour du
         positionnement ; plus probable au début d'un chapitre « en classe » ou après un échec sur une notion qui en a une. */
      let vp = null;
      if (f === "visu" && (state.placedOn === today || !(vp = this.visuPick(state, today)))) continue;
      let sc = WEEK[f] - log.filter((x) => x.f === f).length;
      if (vp && vp.pri === 0 && this.nowActive(state) && addDays(state.now.since, 7) > today) sc += 4.2; /* 15.12 : 1,5 → 4,2 avec Mixte à 5 (début de chapitre : visualisation souvent en tête, comme avant) */
      else if (vp && vp.pri <= 1) sc += 1;
      if (yesterday && yesterday.f === f) sc -= f === "mixte" ? 1 : 3; /* 15.12 : Mixte (par défaut) peut revenir le lendemain */
      if (f === "revision") sc += due >= 4 && !recentRev ? 1 : due >= 4 ? 0 : -1;
      if (f === "defi" && !this.eligible(state).some((id) => hasProb(id) && this.isRecent(state, id))) sc -= 0.5;
      /* 26.11 (adaptivité) : élève sous le plancher : le défi du jour (un problème de niveau 4) revient moins souvent */
      if (f === "defi" && this.underFloor(state)) sc -= 1.5;
      /* 26.11 (revue p5, n° 5 : Kevin, Mathélo 928, problème de niveau 4 en 3 parties, 6:19) : élève en grande difficulté
         (struggling) : pas de défi du jour (ni annoncé au bilan « Demain : 🏔️ Défi ») ; il revient quand l'élève remonte. */
      if (f === "defi" && this.struggling(state)) continue;
      /* 26.11 (revue p6, n° 15 : positionnement 6:52 puis défi de niveau 4 en 3 parties) : pas de défi le jour du positionnement */
      if (f === "defi" && state.placedOn === today) continue;
      /* 11.12 (enseignant, MUST 18 ; simulation 11e : séance « défi seul » au jour 2–3, élève faible compris) : pas de défi du
         jour pendant la première semaine après le positionnement, ni pour un élève sous le plancher. */
      if (f === "defi" && ((state.placedOn && addDays(state.placedOn, 7) > today) || this.underFloor(state))) continue; /* 11.12 : sans date de positionnement (progression restaurée par code, état ancien) = semaine passée, sinon plus jamais de défi */
      sc += Math.random() * 0.4;
      if (!best || sc > best.sc) best = { f, sc };
    }
    return best ? best.f : "mixte";
  },

  /* 25.11 (revue « un élève joue une séance » : 4 leçons complètes + 4 questions, bien plus que 5 minutes ; principe :
     resserrer, tenir la promesse des 5 minutes). Au plus UNE leçon par séance : les notions dont la leçon reste à voir
     (lessonDue) attendent les séances suivantes, sauf une, la plus prioritaire (chapitre « en classe » d'abord, puis
     l'ordre du référentiel), placée en tête au niveau 1. La leçon prend la place d'une question (séances de 3 questions
     et plus). Révision et défi du jour : jamais de leçon (« Révision » = du déjà-vu), sauf s'il n'y a rien d'autre. */
  lessonDue(state, id) {
    const s = state.notions[id];
    return !!(s && typeof LESSONS !== "undefined" && LESSONS[id] && !s.lessonSeen && (s.status === "encours" || s.m < 0.4));
  },
  // Notion dont la leçon reste à voir et qu'on ne peut pas poser en question sans elle (encore jamais travaillée, ou en cours).
  /* 26.11 soir (revue des élèves joués, n° 1, grave : chapitre « en classe » de l'année jamais travaillé, ses notions étant
     exclues de Révision, Défi et Automatismes tant que leur leçon n'était pas vue) : une notion du chapitre choisi « en
     classe » a été vue en classe ; elle se pose sans sa leçon. Sa leçon (active si elle existe) reste prioritaire pour
     l'unique leçon d'une séance qui en admet une (lessonPick), et le rappel de cours reste ouvrable dans chaque question. */
  nowHas(state, id) { return this.nowActive(state) && state.now.ids.includes(id); },
  lessonFirst(state, id) { const s = state.notions[id]; return this.lessonDue(state, id) && (!s.seen || s.status === "encours") && !this.nowHas(state, id); },
  /* 27.11 après-midi (agent élèves faibles, re-mesure : un élève en grande difficulté recevait plus de leçons par séance
     que l'élève fort, 0,42 contre 0,28, ses notions ratées gardant leur leçon due ; principe : moins de notions nouvelles
     pour un élève qui échoue). Élève en grande difficulté (struggling) : pas de nouvelle leçon tant que la notion de la
     dernière leçon n'a pas été réussie une fois du premier coup depuis (au plus 4 questions et 7 jours d'attente, pour ne
     jamais bloquer) ; en attendant, séances sans leçon (notions déjà travaillées). Autres élèves : règle inchangée.
     Essayé aussi « pas de leçon le lendemain d'une leçon » : rien de plus chez les faibles, moins de leçons chez les moyens. */
  lessonHold(state) {
    if (!this.struggling(state)) return false;
    let last = null;
    for (const s of Object.values(state.notions)) if (s && s.lessonDay && (!last || s.lessonDay > last.lessonDay)) last = s;
    if (!last) return false;
    return (last.ok || 0) <= (last.lessonOk0 || 0) && (last.seen || 0) - (last.lessonN0 || 0) < 4 && last.lessonDay >= addDays(day(), -7);
  },
  lessonPick(state, ids) {
    const now = this.nowActive(state) ? state.now.ids : [], s = (id) => state.notions[id];
    const key = (id) => (now.includes(id) ? 0 : s(id).status === "encours" ? 1 : 2) * 1e5 + (s(id).status === "encours" || now.includes(id) ? this.rank(state.profile, id) : Math.round(s(id).m * 1000));
    return [...ids].sort((a, b) => key(a) - key(b))[0] || null;
  },
  /* 26.11 soir (revue des élèves testeurs, n° 7 : positionnement 5:10 puis 6 automatismes en 6:05, 12 minutes le premier
     jour) : série d'automatismes de 3 calculs le jour du positionnement, de 4 pour un élève sous le plancher, sinon 6. */
  /* 26.11 (revue p4, n° 3 : 9e très faible, série de 6 automatismes en 9:58) : 4 aussi pour un élève en grande difficulté
     encore en calibrage (au moins 5 réponses récentes, moins de 55 % justes du premier coup), avant que underFloor ne s'établisse. */
  /* 05.12 (proposition B adoptée) : taux sur last2 (réussite au 2e essai = 0,5) ; simulation dans tools/archive/app_visu_05-12.md */
  /* last2 n'est pris que s'il correspond à last1 (mêmes réponses : 1 aux mêmes places) ; sinon last1 (état d'avant, état fabriqué) */
  last2(state) { const A = state.last1 || [], B = state.last2; return Array.isArray(B) && B.length === A.length && B.every((v, i) => (v === 1) === (A[i] === 1)) ? B : A; },
  struggling(state) { const L = this.last2(state), r = L.length ? L.reduce((a, b) => a + b, 0) / L.length : 1;
    /* pendant le calibrage, moins de 5 réponses : positionnement arrêté sur 3 ratés (placeMiss) et pas de réussite franche depuis */
    /* 02.12 (revue des élèves Claude n° 1, décision de l'enseignant) : un élève moyen passait « en grande difficulté » après 5 à 11
       réponses (Noah 5/6, Malik 6/11) : il faut ADAPT.win (16) réponses sous ADAPT.low, ou au moins 5 avec moins de 35 % de réussite (vraie grande difficulté repérée tôt : parcours#section=r27b). */
    return this.underFloor(state) || (L.length >= ADAPT.win && r < ADAPT.low) || (L.length >= 5 && r < 0.35) || (L.length < 5 && state.elo.n < 20 && (state.placeMiss || 0) >= 3 && r < 0.75); },
  /* 26.11 (revue p5, n° 5 : Kevin, jour 1 = positionnement + série de 3 avec deux pas à pas, 13 min) : le jour du positionnement,
     élève en grande difficulté : 2 questions (jour 1 ≈ 10 minutes). */
  /* 27.11 (revue, n° 5 : MP 2e, positionnement 5:46 puis Révision de 3 questions de niveau 3, 11:07 le premier jour) :
     le jour du positionnement, première séance de 2 questions, niveau 2 au plus (firstDayCap). */
  firstDayN(state) { return 2; },
  /* 30.11 soir (décision de l'enseignant : « c'est normal de passer du temps sur l'app le premier jour, le but c'est de la
     découvrir ») : plus de limite le jour du positionnement : séances normales, 6 automatismes. firstDayCap ne change plus rien. */
  firstDayCap(state, plan) {
    return plan;
    const out = plan.slice(0, this.firstDayN(state)).map((e) => { const x = String(e).split("|"); if (!/^PROB:/.test(x[0]) && +x[1] > 2) x[1] = "2"; return x.join("|"); });
    return Object.assign(out, plan.noLesson ? { noLesson: true } : {});
  },
  /* 26.11 (revue p6, n° 15 : Hugo, 6e faible, série de 6 automatismes en 6:37 avec deux pas à pas) : élève sous la moyenne
     de la classe : Mathélo sous la valeur de départ de sa classe (Engine.newState : élève moyen), ou
     moins de 70 % de réussites du premier coup sur ses 5 dernières réponses au moins. */
  belowClass(state) {
    const h = harmos(state.profile.system, state.profile.grade), r0 = 700 + (h - 8) * 150 + 100, L = state.last1 || [];
    return state.elo.r + (state.tadj || 0) < r0 || (L.length >= 5 && L.reduce((a, b) => a + b, 0) / L.length < ADAPT.aim);
  },
  /* 27.11 (décision de l'enseignant, n° 24) : élève faible au sens de autoN (sous la moyenne de sa classe ou en grande
     difficulté) : défi du jour limité à un problème de 2 ou 3 parties. shortProb : la notion a un tel problème pour ce profil. */
  weak4(state) { return !!(state && state.profile && state.elo) && (this.struggling(state) || this.belowClass(state)); },
  shortProb(state, id) {
    const c = (this._short = this._short || {}), k = [state.profile.system, state.profile.grade, state.profile.track, state.profile.niv, id].join("|");
    if (!(k in c)) { c[k] = false; for (let s = 1; s <= 24 && !c[k]; s++) { try { const q = this.build(id, 4, s, state && state.profile); if (q && q.d === 4 && Array.isArray(q.parts) && q.parts.length >= 2 && q.parts.length <= 3 && !horsCO(state, id, q)) c[k] = true; } catch (e) { break; } } }
    return c[k];
  },
  autoN(state) { return this.struggling(state) || this.belowClass(state) ? 4 : FORMATS.auto.slots.length; },
  fmtText(state, f) { if (f === "visu" && this.struggling(state)) return "Une animation, puis 2 questions."; const n = f === "auto" ? this.autoN(state) : 0; return n && n < FORMATS.auto.slots.length ? n + " questions rapides, enchaînées." : FORMATS[f].text; },
  /* 12.12 (/app) : notion et visualisation de la séance « 🎬 Visualisation ». Candidates : notions ouvertes déjà travaillées (ou du
     chapitre en classe, posées sans leçon) dont une visualisation contrôlée en plein écran (VISU.FORMAT) n'a pas été vue depuis
     VISU_GAP jours (state.visus : nom → dernier jour vu, toutes portes confondues) ni à la dernière séance de ce format
     (state.visuLast : visualisations partagées entre notions, ex. tuyaux = litequiv et compo). Ordre : chapitre en classe >
     notion ratée ces 7 derniers jours > visualisation la moins récemment vue (jamais vue d'abord) > ordre du référentiel.
     Rend { id, anim, pri } ou null (format masqué). */
  visuPick(state, today = day()) {
    if (typeof VISU === "undefined" || !VISU.FORMAT || !state || !state.notions) return null;
    const vz = state.visus || {}, gap = addDays(today, -VISU_GAP), ok = new Set(VISU.FORMAT), C = [];
    for (const id of this.eligible(state)) {
      const s = state.notions[id], now = this.nowHas(state, id);
      if (!s || (!now && !(s.seen > 0))) continue;
      const fail = (s.fails || 0) >= 1 && !!s.last && s.last >= addDays(today, -7);
      if (!now && !fail && !this.isRecent(state, id)) continue;
      /* 16.12 (enseignant : « on reçoit des questions mélangées d'autres thèmes », tir à la corde servi en 11e sur rel) : une notion
         d'une année antérieure (reprise : rel, prio… en 10e–11e) n'a sa visualisation que si le parcours la demande (chapitre en
         classe ou ratée récemment), jamais parce qu'elle a été travaillée récemment. */
      const nn = NOTIONS.find((x) => x.id === id), pl = nn && placeOf(nn, state.profile);
      if (!now && !fail && pl && pl[0] < state.profile.grade) continue;
      let v = null; try { v = VISU.lesson[id]; } catch (e) { v = null; }
      /* 16.12 : et seulement une visualisation dont la notion a des questions sur ce qu'elle montre (VISU.SUITE, visuLevels) */
      const ks = (Array.isArray(v) ? v : v ? [v] : []).filter((k) => ok.has(k) && k !== state.visuLast && !(vz[k] && vz[k] > gap) && this.visuLevels(state, id, k).length);
      if (!ks.length) continue;
      ks.sort((a, b) => ((vz[a] || "") < (vz[b] || "") ? -1 : (vz[a] || "") > (vz[b] || "") ? 1 : 0));
      C.push({ id, anim: ks[0], pri: now ? 0 : fail ? 1 : 2, vu: vz[ks[0]] || "" });
    }
    C.sort((a, b) => a.pri - b.pri || (a.vu < b.vu ? -1 : a.vu > b.vu ? 1 : this.rank(state.profile, a.id) - this.rank(state.profile, b.id)));
    return C.length ? { id: C[0].id, anim: C[0].anim, pri: C[0].pri } : null;
  },
  /* 16.12 (/app, commentaire de l'enseignant : produits de relatifs après le tir à la corde) : la question q porte-t-elle sur ce que
     montre la visualisation anim ? Table VISU.SUITE (src/visu.js) ; paire absente : toute la notion. */
  visuFit(anim, id, q) {
    const r = typeof VISU !== "undefined" && VISU.SUITE ? VISU.SUITE[anim + "|" + id] : null;
    if (r == null || !q) return true;
    const w = r.split(" ").filter(Boolean), neg = w[0] === "-", c = q.ctx || "", t = String(q.q || "").toLowerCase();
    const hit = (neg ? w.slice(1) : w).some((x) => (x[0] === "~" ? t.includes(x.slice(1)) : x.endsWith("*") ? !!c && c.startsWith(x.slice(0, -1)) : c === x));
    return w.length > 0 && hit !== neg;
  },
  /* niveaux 1–3 de la notion qui ont au moins une question conforme à la visualisation (graines fixes 1 à 40, programme de la classe),
     mémorisés par classe : [] = visualisation pas proposée en séance pour cette notion. */
  visuLevels(state, id, anim) {
    const p = (state && state.profile) || {}, k = [p.system, p.track, p.grade, p.niv, id, anim].join("|"), M = (this._vLv = this._vLv || {});
    if (k in M) return M[k];
    const r = typeof VISU !== "undefined" && VISU.SUITE ? VISU.SUITE[anim + "|" + id] : null;
    if (r == null) return (M[k] = [1, 2, 3]);
    const L = [];
    if (r) for (const lv of [1, 2, 3]) for (let s = 1; s <= 40; s++) { let q = null; try { q = this.build(id, lv, s, p); } catch (e) { q = null; } if (q && !horsCO(state, id, q) && this.visuFit(anim, id, q)) { L.push(lv); break; } }
    return (M[k] = L);
  },
  // Programme de la séance « 🎬 Visualisation » : la notion de la visualisation, niveaux 1, 2, 3 (1, 2 en grande difficulté), sans leçon.
  /* 16.12 : seulement les niveaux qui ont des questions sur ce que montre l'animation (visuLevels) ; un seul niveau : deux questions. */
  visuPlan(state) {
    const p = this.visuPick(state);
    if (!p) return null;
    const cap = Math.max(1, Math.min(3, difficultyCap(state.profile) || 3));
    let L = [...new Set(this.visuLevels(state, p.id, p.anim).map((d) => Math.min(d, cap)))];
    if (this.struggling(state)) L = L.slice(0, 2);
    if (L.length === 1) L = [L[0], L[0]];
    return Object.assign(L.map((d) => p.id + "|" + d + "|app"), { noLesson: true, visu: p });
  },
  planSession(state, format) {
    if ((format || this.todayFormat(state)) === "visu") { const vp = this.visuPlan(state); if (vp) return vp; format = "app"; } /* 12.12 : sans visualisation à montrer : Applications */
    const plan = this.firstDayCap(state, this.ownYear(state, this.planSession0(state, format), format));
    /* 01.12 (décision de l'enseignant, revue des élèves Claude du 01.12, n° 5 : Défi du jour tombé sur une notion jamais vue,
       leçon puis question de niveau 1) : le Défi ne porte jamais sur une notion dont la leçon reste à voir ; une autre notion
       est choisie (planSlots), sinon on garde le plan. Sauf une notion du chapitre en classe (state.now : défi du chapitre voulu,
       sans leçon, tests/chapitre_classe.html). */
    const id0 = Array.isArray(plan) && plan.length ? String(plan[0]).split("|")[0] : "";
    if ((format || this.todayFormat(state)) === "defi" && id0 && !String(plan[0]).startsWith("PROB:") && !((state.now && state.now.ids) || []).includes(id0) && this.lessonDue(state, id0)) {
      const b = this.planSlots(state, ["defi4"], { exclude: new Set(this.eligible(state).filter((id) => this.lessonDue(state, id))) })[0];
      if (b) plan[0] = b;
    }
    return plan;
  },
  /* 27.11 (revue des élèves joués, n° 4 : Arthur, 10e moyen sans chapitre « en classe », 13 questions sur 13 sur des reprises
     de 9e ; les notions propres à la 10e ouvertes attendaient leur leçon, une seule leçon par séance, aucune en Révision ni
     en Automatismes) : sans chapitre choisi, au moins une notion PROPRE à l'année (placeOf = classe) par séance de 3
     questions ou plus. Si le programme n'en a aucune, une question du milieu (sinon la dernière) qui n'est pas une reprise demandée par le parcours
     (ratée : maîtrise < 0,45 ou deux échecs) devient une notion propre à l'année déjà ouverte, choisie comme les autres
     (planSlots) ; si sa leçon reste à voir, au niveau 1 et sans leçon (comme une notion du chapitre en classe, n° 5 du
     26.11), le rappel de cours restant ouvrable ; sa leçon vient à la séance qui en admet une. Élève en grande difficulté ou
     Mathélo en forte baisse : rien ne change (règle levée, comme prevPenalty). */
  ownYear(state, plan, format) {
    if (!Array.isArray(plan) || plan.length < 3 || this.nowActive(state) || this.struggling(state) || this.eloDrop(state) || state.placedOn === day()) return plan;
    const g = state.profile.grade, idOf = (e) => String(e).split("|")[0];
    const own = (id) => { const n = NOTIONS.find((x) => x.id === id), pl = n && placeOf(n, state.profile); return !!pl && pl[0] === g && !n.prim; };
    if (plan.some((e) => own(idOf(e)))) return plan;
    const coince = (id) => { const s = state.notions[id]; return !!s && s.seen > 0 && (s.m < 0.45 || (s.fails || 0) >= 2); };
    /* au milieu de la séance plutôt qu'à la fin (une notion moins travaillée en dernier faisait finir sur un échec) */
    let at = -1;
    for (const j of [...Array(plan.length).keys()].slice(1, -1).concat(plan.length - 1)) if (at < 0 && !String(plan[j]).startsWith("PROB:") && !coince(idOf(plan[j])) && !this.lessonDue(state, idOf(plan[j]))) at = j;
    if (at < 0) return plan;
    const kind = String(plan[at]).split("|")[2] || "app", inPlan = new Set(plan.map(idOf));
    /* 27.11 (décision de l'enseignant, n° 33 : ownYear posait une notion de l'année jamais vue, sans sa leçon, dans les
       séances sans leçon, 0,1 à 0,6 par séance au testeur) : seulement une notion de l'année déjà travaillée (seen > 0). */
    const vue = (id) => !!state.notions[id] && state.notions[id].seen > 0;
    const ex = new Set(this.eligible(state).filter((id) => !own(id) || inPlan.has(id) || !vue(id)));
    const b = this.planSlots(state, [kind], { exclude: ex })[0];
    if (!b) return plan;
    const x = b.split("|"), les = this.lessonDue(state, x[0]);
    /* séance qui montre une leçon : une notion dont la leçon reste à voir n'y entre pas (une seule leçon par séance) */
    if (les && !plan.noLesson && format !== "auto" && (format || this.todayFormat(state)) !== "auto") return plan;
    if (les) x[1] = "1";
    plan[at] = x.join("|");
    return plan;
  },
  planSession0(state, format) {
    /* 26.11 (revue p4, n° 3) : le jour du positionnement, 3 questions au plus quel que soit le format (positionnement + séance ≈ 10 min) ; */
    const f = format || this.todayFormat(state), slots = f === "auto" ? FORMATS.auto.slots.slice(0, this.autoN(state)) : FORMATS[f].slots.slice(0, this.struggling(state) ? 3 : 9) /* 30.11 soir : plus de limite le jour du positionnement */; /* et pour l'élève en grande difficulté (Kevin : Révision de 4 questions avec pas à pas, 8 à 9 min) */
    const el = this.eligible(state), pend = el.filter((id) => this.lessonFirst(state, id));
    /* 26.11 soir (n° 1) : notions du chapitre « en classe » dont la leçon reste à voir : posées sans leçon (lessonFirst),
       mais candidates à la leçon de la séance. Révision, Défi, Automatismes : jamais de leçon (plan.noLesson). */
    const nowLes = el.filter((id) => this.nowHas(state, id) && this.lessonDue(state, id));
    const noLes = (p) => Object.assign(p, { noLesson: true });
    if (!pend.length && !nowLes.length) return this.planSlots(state, slots);
    const exclude = new Set(pend);
    /* 27.11 après-midi : élève en grande difficulté qui attend sa prochaine leçon (lessonHold) : séance sans leçon */
    if (f !== "auto" && this.lessonHold(state)) { const p = this.planSlots(state, slots, { exclude }); if (new Set(p.map((e) => String(e).split("|")[0])).size >= Math.min(2, p.length) && p.length) return noLes(p); } /* au moins 2 notions déjà travaillées, sinon la règle ordinaire */
    if (f === "revision" || f === "defi") { const p = this.planSlots(state, slots, { exclude }); if (p.length) return noLes(p); }
    /* 26.11 (revue d'un testeur, jour 3) : jamais de leçon dans une série d'automatismes ; sans notion déjà travaillée,
       les questions viennent sans leçon (l'app ne montre pas de leçon dans ce format). */
    if (f === "auto") { const p = this.planSlots(state, slots, { exclude }); return p.length ? p : this.planSlots(state, slots); }
    const keep = this.lessonPick(state, [...pend, ...nowLes]);
    exclude.add(keep);
    const rest = slots.length >= 3 ? slots.slice(1, -1) : slots.slice(1);
    const k0 = slots[0] === "defi4" ? "defi" : slots[0];
    const out = [keep + "|1|" + k0, ...this.planSlots(state, rest, { exclude })];
    /* 26.11 (revue élèves, C6 : leçon + 1 question, séance d'une minute) : s'il manque des notions déjà travaillées, la
       notion de la leçon complète la séance (niveau 1 puis 2). */
    while (slots.length >= 3 && out.length < slots.length - 1) out.push(keep + "|" + Math.min(2, out.length) + "|" + (rest[0] === "defi4" ? "defi" : rest[0] || "app"));
    return out;
  },
  // Séance déjà tirée (mode libre…) : une seule notion à leçon, en tête au niveau 1 ; les autres sortent. n : nombre de questions visé.
  oneLesson(state, plan, n) {
    const idOf = (e) => String(e).split("|")[0], pend = plan.map(idOf).filter((id) => state.notions[id] && this.lessonDue(state, id));
    if (!pend.length) return plan.slice(0, n);
    /* 27.11 après-midi : élève en grande difficulté qui attend sa prochaine leçon (lessonHold) : les notions à leçon sortent */
    if (this.lessonHold(state)) { const r = plan.filter((e) => !pend.includes(idOf(e))); if (r.length) return r.slice(0, n); }
    const keep = this.lessonPick(state, pend), e0 = plan.find((e) => idOf(e) === keep).split("|");
    const rest = plan.filter((e) => !pend.includes(idOf(e)));
    return [[keep, 1, ...e0.slice(2)].join("|"), ...rest].slice(0, Math.max(1, n - 1));
  },
  // Format retenu pour aujourd'hui (stable dans la journée, sauf « Autre format »).
  todayFormat(state) {
    const today = day();
    // Format annoncé la veille au bilan (21.11) : promesse tenue.
    if (!state.today || state.today.date !== today) {
      state.today = { date: today, f: state.tomorrow && state.tomorrow.date === today && FORMATS[state.tomorrow.f] && !(state.tomorrow.f === "defi" && this.struggling(state)) /* revue p5, n° 5 */ ? state.tomorrow.f : this.chooseFormat(state) };
      /* 12.12 (/app) : « 🎬 Visualisation » annoncée la veille, mais plus rien à montrer aujourd'hui (vue entre-temps) : un autre format */
      if (state.today.f === "visu" && !this.visuPick(state, today)) state.today.f = this.chooseFormat(state, ["visu"]);
    }
    /* revue p6, n° 15 : format tiré avant la fin du positionnement : pas de défi ce jour-là */
    if (state.today.f === "defi" && state.placedOn === today && !state.today.choisi) state.today.f = this.chooseFormat(state, ["defi"]); /* 01.12 (enseignant) : sauf si l'élève l'a choisi par « Changer » */
    /* 04.12 (revue n° 7, suite du 01.12 n° 5) : Défi tiré d'office alors qu'aucune notion avec un problème n'a sa leçon déjà vue
       (début, sans positionnement) : la séance du jour passe en Automatismes au lieu d'un défi sur une notion nouvelle. */
    if (state.today.f === "defi" && !state.today.choisi && !((state.now && state.now.ids) || []).length && !this.eligible(state).some((id) => !this.lessonDue(state, id) && hasProb(id))) state.today.f = "auto";
    return state.today.f;
  },
  // Format de demain, choisi dès aujourd'hui et annoncé au bilan (21.11).
  tomorrowFormat(state) {
    const tm = addDays(day(), 1);
    if (!state.tomorrow || state.tomorrow.date !== tm) state.tomorrow = { date: tm, f: this.chooseFormat(state, [], tm) };
    return state.tomorrow.f;
  },
  // « Changer de format » : toujours le même ordre (défi → automatismes → applications → mixte → révision → défi…), demande du 19.11.
  otherFormat(state) {
    /* 29.11 soir (enseignant : « ça switchait pas bien au bout de quelques clics ») : le jour du positionnement, le défi est
       refusé par todayFormat ; le bouton tombait dessus, todayFormat le remplaçait au clic suivant et on tournait en rond sur
       2–3 formats. On saute les formats refusés aujourd'hui : chaque clic donne le format suivant, tous y passent. */
    /* 01.12 (enseignant, 30.11 soir) : le Défi est proposé dans « Changer » dès le jour du positionnement, au choix (jamais
       d'office : todayFormat ne le tire pas ce jour-là) ; choisi = true le garde (todayFormat ne le remplace plus). */
    const cur = this.todayFormat(state), order = Object.keys(FORMATS).filter((f) => f !== "visu" || f === cur || this.visuPick(state)); /* 12.12 : sans visualisation à montrer, format masqué */
    state.today = { date: day(), f: order[(order.indexOf(cur) + 1) % order.length], choisi: true };
    return state.today.f;
  },
  // Trace du format fait (pour l'équilibre sur 7 jours).
  logFormat(state, f) {
    const today = day();
    state.formats = (state.formats || []).filter((x) => x.date >= addDays(today, -30));
    if (!state.formats.some((x) => x.date === today && x.f === f)) state.formats.push({ date: today, f });
  },

  // Remplit des créneaux : pour chacun, la notion ET le niveau les plus proches de la cible fixée par le Mathélo.
  planSlots(state, slots, opts = {}) {
    const today = day(), elo = state.elo.r + (state.tadj || 0) /* 26.11 : cible propre à l'élève */ + plusDefiElo(state) /* 06.12 */, cap = difficultyCap(state.profile), used = new Set(), plan = [], ex = opts.exclude || new Set();
    const under = slots.length >= 3 && this.underFloor(state), maxOld = slots.includes("rev") || under ? 2 : 1, mix = slots.length > 1 && slots.every((k) => k === "rev") && state.profile.system === "CH"; /* 16.12 : entrelacement (Suisse seulement pour l'instant) */
    let old = 0;
    // Créneau « Rappel » : une notion ancienne, jamais triviale. Une séance sur trois environ ;
    // en révision, chaque fois qu'une notion ancienne est fragile. Sans candidate valable : créneau normal.
    // 24.11 (règle de l'auteur : « c'est le parcours de l'élève qui dicte s'il y a besoin de remobiliser des compétences
    // antérieures ») : plus de rappel tiré au hasard ; une notion ancienne ne revient que si le parcours le justifie.
    const need = [...this.oldNeed(state)];
    const wantRappel = slots.length > 1 && need.length > 0;
    const rappelAt = wantRappel ? slots.length - 1 - Math.floor(Math.random() * Math.min(2, slots.length)) : -1;
    /* 26.11 : sous le plancher, un 2e rappel possible (l'autre des deux derniers créneaux) */
    const rappel2 = wantRappel && under ? (rappelAt === slots.length - 1 ? slots.length - 2 : slots.length - 1) : -1;
    // « En ce moment en classe » : environ 2 créneaux sur 3 portent sur le chapitre choisi par l'élève.
    const nowIds = this.nowActive(state) ? state.now.ids.filter((id) => state.notions[id] && ["vu", "encours"].includes(state.notions[id].status)) : [];
    const nowK = nowIds.length ? (slots.length === 1 ? 1 : Math.round((slots.length * 2) / 3)) : 0;
    /* 27.11 (décision de l'enseignant, n° 32 ; tools/archive/eleves_faibles_26-11.md : sans chapitre « en classe », 78 à 83 % des
       questions d'un élève moyen de 10e–1re portaient en novembre sur l'année précédente) : sans chapitre choisi, les
       notions de l'année déjà ouvertes passent d'abord ; une notion de l'année précédente ne revient en tête que si le
       parcours le demande (prevPenalty). Élève en grande difficulté ou Mathélo en forte baisse : règle levée. */
    const prevPen = !this.nowActive(state) && !this.struggling(state) && !this.eloDrop(state) ? this.prevPenalty(state) : null;
    const usedPair = new Set(), cnt = new Map(), weak4 = this.weak4(state), mixLow = mix && (under || weak4 || this.struggling(state));
    /* 12.12 (enseignant : « ok » ; tests/plusdefi.html, élève fort de 11e : +6 Mathélo seulement avec l'option, sur 20 graines) :
       avec « Plus de défi », l'élève fort est déjà au niveau 3 (plafond de la classe) dans ses applications et ses automatismes
       restent au niveau 1 : l'option ne servait presque rien de plus difficile. Un créneau d'application peut alors devenir un
       vrai problème de niveau 4 (au plus un par séance), choisi seulement si la cible de l'élève en est plus proche que du
       niveau 3. Automatismes inchangés ; sans l'option, rien ne bouge. */
    const pd4 = plusDefiElo(state) > 0; let pd4n = 0;
    /* 26.11 soir (revue des élèves joués, n° 2 : 5 × la même notion dans une série d'automatismes quand le chapitre en
       classe n'en offre qu'une ou deux) : une notion au plus 2 fois par séance ; un créneau « chapitre » sans notion
       possible redevient un créneau normal ; la limite ne se lève qu'à défaut de toute autre notion (free). */
    const choose = (kind, base, rappel, only, isNow, free) => {
      let best = null, pool = only || this.pool(state, base);
      if (kind === "rev" && !only) { const due = pool.filter((id) => state.notions[id].due <= today || state.notions[id].m < 0.5); if (due.length) pool = due; }
      for (const id of pool) {
        if (ex.has(id)) continue;
        if (!free && (cnt.get(id) || 0) >= 2) continue;
        const s = state.notions[id], recent = this.isRecent(state, id), target = elo + TARGET[kind] + (s.easy || 0) * 120;
        /* 26.11 (profondeur, tools/archive/adaptivite_26-11.md) : une notion du chapitre « en classe » passe toujours par le créneau du
           chapitre, même reprise d'une année précédente (1re du Collège : Pythagore, angles…), à un niveau non trivial (oldLevels) */
        if (!isNow && (rappel ? recent : !recent)) continue; /* les anciennes notions ne passent que par le créneau Rappel */
        if (kind === "drill" && !this.drillable(state, id)) continue; /* 26.11 : notion sans vrai automatisme au niveau 1 */
        if (kind === "drill" && !isNow && !need.includes(id) && this.repriseAncienne(state, id)) continue; /* 07.12 soir : reprise de 6e en 4e–3e */
        let levels = [1, 2, 3].filter((d) => d <= cap && (base !== "defi" || d >= 2) && (kind !== "drill" || d === 1)); /* 26.11 : automatisme = niveau 1 */
        if ((kind === "defi4" || kind === "defi") && hasProb(id) && (!weak4 || this.shortProb(state, id))) levels.push(4); /* 27.11, n° 24 */
        else if (kind === "app" && pd4 && !pd4n && recent && hasProb(id) && (!weak4 || this.shortProb(state, id))) levels.push(4); /* 12.12 : Plus de défi au plafond */
        if (!recent) levels = this.oldLevels(state, id, levels, target);
        /* 26.11 soir (revue des élèves testeurs, n° 9 : élève forte, Révision de 4 questions de niveau 1, +12 à +15 chacune) :
           en Révision, un élève dont le Mathélo atteint le niveau 2 de la notion (et qui ne l'a pas ratée) n'a plus de niveau 1. */
        /* 26.11 (revue p3, n° 13, D5 : Inès, Mathélo 1508, intervalle au niveau 1 ; Sami, MP 2e, priorités de 9e au niveau 1) :
           même règle dans tous les formats, sauf le créneau d'automatisme (niveau 1 : décision de l'enseignant du 26.11, n° 12,
           tests/decisions26.html) : minLevel. */
        if (kind !== "drill" && levels.some((d) => d >= 2) && this.minLevel(state, id) >= 2) levels = levels.filter((d) => d >= 2);
        for (const d of levels) {
          let sc = Math.abs(itemRating(state.profile, id, d) - target) / 100;
          if (rappel) sc = (s.m < 0.45 ? -1 : 0) + Math.max(0, itemRating(state.profile, id, d) - target) / 200;
          if (s.due <= today && base !== "defi") sc -= 0.6;
          if (kind === "app" || kind === "rev") sc -= (1 - s.m) * 0.8;
          if (s.status === "encours") sc -= 0.4;
          if (this.prepActive(state) && state.prep.ids.includes(id)) sc -= 1.2;
          if (used.has(id)) sc += only ? 0.5 : 2;
          else if (mix && itemRating(state.profile, id, d) <= target + (mixLow ? 50 : 200) && (!mixLow || (s.seen > 0 && s.m >= 0.45)) && this.vuMix(state, id) && [...used].some((u) => mixFam(u, id))) sc -= MIX_B; /* 16.12 : famille à confusion, jamais plus difficile que la cible (+100 ; élève faible : pas au-dessus, notion travaillée et pas ratée) */
          if (usedPair.has(id + "|" + d)) sc += 1;
          if (d === 4) sc -= kind === "defi4" ? 3 : kind === "app" ? 0 : 0.3; /* 12.12 : en application (Plus de défi), le niveau 4 seulement si la cible en est plus proche */
          if (prevPen && !rappel && !isNow && prevPen.has(id)) sc += PREV_PEN; /* 27.11 : l'année d'abord (n° 32) */
          /* 27.11 (revue, n° 8 : Jade, l'échelle 4 fois en 15 questions sur 3 jours) : notion du chapitre « en classe » posée hier ou
             avant-hier et réussie du premier coup la dernière fois (box ≥ 1) : elle cède la place à une autre notion du chapitre
             si possible (hors chapitre : sans effet, l'élève très faible y perdait ses notions réussies, tests/_faibles.html) ; une notion ratée (box 0)
             revient comme prévu. */
          if (isNow && s.last && s.last < today && s.last >= addDays(today, -2) && (s.box || 0) >= 1) sc += s.last === addDays(today, -1) ? 0.8 : 0.4;
          sc += Math.random() * 0.5;
          if (!best || sc < best.sc) best = { id, d, sc };
        }
      }
      return best;
    };
    const nowPart = [];
    for (const [si, kind] of slots.entries()) {
      const base = kind === "defi4" ? "defi" : kind;
      if (si < nowK && si !== rappelAt && si !== rappel2) {
        const b = choose(kind, base, false, nowIds, true);
        if (b) { if (b.d === 4 && kind === "app") pd4n++; used.add(b.id); usedPair.add(b.id + "|" + b.d); cnt.set(b.id, (cnt.get(b.id) || 0) + 1); nowPart.push(b.id + "|" + b.d + "|" + base); continue; }
      }
      let best = (si === rappelAt || si === rappel2) && old < maxOld ? choose(kind, base, true, need) : null;
      if (best) old++; else best = choose(kind, base, false);
      if (!best) best = choose(kind, base, true); // aucune notion de l'année disponible
      if (!best) best = choose(kind, base, false, null, false, true) || choose(kind, base, true, null, false, true);
      if (!best) continue;
      if (best.d === 4 && kind === "app") pd4n++;
      used.add(best.id); cnt.set(best.id, (cnt.get(best.id) || 0) + 1);
      plan.push(best.id + "|" + best.d + "|" + base);
    }
    // Le chapitre du moment d'abord, du plus simple au plus difficile.
    const all = [...nowPart.sort((x, y) => +x.split("|")[1] - +y.split("|")[1]), ...plan];
    return mix ? this.mixOrder(all) : all;
  },
  /* 16.12 (entrelacement) : notion déjà vue par l'élève (travaillée, ou vue / en cours en classe) ; ordre sans deux questions de
     suite sur la même notion (le plus proche possible de l'ordre reçu) ; énoncé qui donne la méthode (« Résous par substitution »,
     « à l'aide du théorème de Pythagore ») : retiré en entrelacé. */
  vuMix(state, id) { const s = state.notions[id]; return !!s && (s.seen > 0 || s.status === "vu" || s.status === "encours"); },
  mixOrder(plan) {
    const r = [...plan], out = [], idOf = (e) => String(e).split("|")[0];
    while (r.length) { const i = out.length ? r.findIndex((e) => idOf(e) !== idOf(out[out.length - 1])) : 0; out.push(r.splice(Math.max(0, i), 1)[0]); }
    return out;
  },
  mixHint(q) { return /(?:r[ée]sous|calcule)[^.?:]{0,30}?(?:en factorisant|en développant|par (?:combinaison|substitution|factorisation)|avec une identité remarquable)|(?:à l'aide|en utilisant|grâce à|d'après|utilise) (?:du |de la |de l'|le |la |l')?(?:théorème|réciproque|formule|identité|Pythagore|Thalès|trigonom)/i.test(String((q && q.q) || "").replace(/<[^>]*>/g, " ")); },

  // « Trop facile » : l'élève passe la question. Demi-victoire au Mathélo (sans répondre, on ne compte pas plein),
  // la notion monte, et son niveau visé est relevé (décalage par notion, qui retombe si l'élève échoue ensuite).
  tooEasy(state, id, d, kind) {
    this.snap(state);
    const s = state.notions[id];
    s.easy = Math.min(3, (s.easy || 0) + 1);
    s.m = Math.min(1, s.m + (1 - s.m) * 0.25);
    s.box = Math.min(5, s.box + 1);
    s.due = addDays(day(), INTERVALS[s.box]);
    if (s.status === "encours" && s.m > 0.7) s.status = "vu";
    const delta = this.updateElo(state, id, d, 1, 0.5);
    this.recordComp(state, id, d, 1);
    // Remplaçante : même notion, un cran au-dessus (si possible), sinon la question suivante du programme.
    const cap = difficultyCap(state.profile), top = hasProb(id) && kind !== "drill" ? 4 : Math.min(3, cap);
    return { delta, next: d < top && d < 4 ? id + "|" + (d + 1) + "|" + (kind === "drill" ? "app" : kind || "app") : null };
  },

  // Score Moodle : 1 au premier essai, 0,5 au deuxième, 0 ensuite.
  /* 29.11 : q (facultatif) = la question posée : sa forme entre au journal de maîtrise (s.att, rec.e). */
  record(state, id, d, tries, solved, partial, q) {
    this.snap(state);
    const s = state.notions[id], f = formKey(q);
    this.noteToday(state, id, q);
    masteryLog(s, d, (partial !== undefined ? partial >= 0.99 && tries <= 1 : solved && tries === 1) ? 1 : (partial !== undefined ? partial >= 0.5 : solved) ? 0.5 : 0, f);
    s.fails = (partial !== undefined ? partial < 0.5 : !solved) ? (s.fails || 0) + 1 : solved && tries === 1 ? 0 : s.fails || 0;
    if (typeof Badges !== "undefined") Badges.onAnswer(state, id, d, tries, solved, partial);
    if (typeof Mineraux !== "undefined") Mineraux.onAnswer(state, d, partial !== undefined ? partial >= 0.99 : solved && tries === 1, id); /* 06.12 : minéraux (difficulté 3, rétention) */
    if (partial !== undefined) { // problème : score partiel 0..1
      this.recordComp(state, id, d, partial, f);
      s.seen++;
      s.m = Math.min(1, Math.max(0, s.m + (partial - 0.5) * 0.2));
      if (partial >= 0.99) { s.box = Math.min(5, s.box + 1); s.ok++; } else if (partial < 0.5) s.box = 0;
      s.due = addDays(day(), partial >= 0.99 ? INTERVALS[s.box] : 1);
      this.adapt(state, partial >= 0.99 && tries <= 1, partial >= 0.5 ? 0.5 : 0);
      return partial;
    }
    const today = day();
    /* 27.11 après-midi (lessonHold) : première réponse après la leçon : jour de la leçon, réussites et questions comptées depuis */
    if (s.lessonSeen && !s.lessonDay) { s.lessonDay = today; s.lessonOk0 = s.ok || 0; s.lessonN0 = s.seen || 0; }
    s.seen++;
    s.last = today; /* 27.11 (revue, n° 8) : dernier jour où la notion a été posée (variété entre les jours, planSlots) */
    if (solved && tries === 1) {
      s.m = Math.min(1, s.m + (1 - s.m) * (0.18 + 0.06 * d));
      s.box = Math.min(5, s.box + 1);
      s.ok++;
    } else if (solved) {
      s.m = Math.min(1, s.m + (1 - s.m) * 0.06);
    } else {
      s.m = s.m * 0.6;
      s.box = 0;
      if (s.easy) s.easy--;
    }
    s.due = addDays(today, solved && tries === 1 ? INTERVALS[s.box] : 1);
    if (s.status === "encours" && s.m > 0.7) s.status = "vu";
    const sc = solved ? (tries === 1 ? 1 : 0.5) : 0;
    this.adapt(state, sc === 1, sc);
    this.recordComp(state, id, d, sc, f);
    this.unlock(state);
    return sc;
  },

  /* 08.12 (commentaire de l'auteur, 4e : « j'ai lancé une série, quitté instantanément, mon filon s'est incrémenté ») : le filon
     (et le jour d'entraînement des badges) n'avance qu'au premier ESSAI du jour (réponse vérifiée, juste ou fausse) ; une
     question passée sans essai (« Je ne sais pas », « Voir le corrigé ») reste dans l'historique mais ne compte pas pour le filon. */
  finishDay(state, answered, score, tried = true) {
    const today = day();
    if (answered > 0) {
      if (tried && typeof Badges !== "undefined") Badges.onDay(state, today);
      // Joker de série (21.11) : un jour manqué par semaine (du lundi au dimanche) ne casse pas la série.
      let joker = false;
      if (tried && state.streak.last !== today) {
        const wk = this.weekOf(today);
        if (state.streak.last === addDays(today, -1)) state.streak.count++;
        else if (state.streak.count && state.streak.last === addDays(today, -2) && state.streak.jokerWk !== wk) { state.streak.count++; state.streak.jokerWk = wk; joker = true; }
        else state.streak.count = 1;
      }
      if (tried) { state.streak.last = today; state.streak.best = Math.max(state.streak.best || 0, state.streak.count); }
      /* 09.12 (décision 6 de l'enseignant du 08.12) : « jours de pratique » et « séance faite » suivent la règle du filon : un jour
         compte au premier ESSAI vérifié (h.t = 1) ; questions passées sans essai : h.t = 0 (le jour reste à faire). Entrées
         d'avant le 09.12 (sans t) : comptées comme avant. Lecture : Engine.practiced. */
      const h = state.history.find((x) => x.date === today);
      if (h) { h.n += answered; h.score += score; if (tried) h.t = 1; } else state.history.push({ date: today, n: answered, score, t: tried ? 1 : 0 });
      state.history = state.history.slice(-120);
      return joker ? "joker" : "";
    }
    return "";
  },
  /* 09.12 (décision 5 « élèves faibles » de l'enseignant du 08.12) : AUTOMATISME ACQUIS, affiché à côté de « consolidée » pour
     l'élève qui réussit sans encore atteindre le niveau 2. Critère (simple, documenté dans tools/archive/app_lot_09-12.md) : notion
     pas encore consolidée (mastered), réussie DU PREMIER COUP AU NIVEAU 1 sur au moins 2 jours différents (journal s.att,
     positionnement compris), et dernière tentative pas ratée. Rendu : carte de progression, « Ma semaine », bilan. */
  autoAcquis(s) {
    if (!s || this.mastered(s)) return false;
    const a = Array.isArray(s.att) ? s.att : [];
    if (!a.length || a[a.length - 1][2] === 0) return false;
    return new Set(a.filter((x) => x[1] === 1 && x[2] === 1).map((x) => x[0])).size >= 2;
  },
  /* 09.12 : jour de pratique = au moins un essai vérifié ce jour-là (règle du filon) ; entrée d'avant le 09.12 (sans t) : n > 0 */
  practiced(x) { return !!x && x.n > 0 && x.t !== 0; },
  // Semaine (lundi) d'une date : clé du joker de série.
  weekOf(d) { const x = new Date(d + "T12:00:00"); return addDays(d, -((x.getDay() + 6) % 7)); },
  // Joker encore disponible cette semaine ?
  jokerFree(state, today = day()) { return state.streak.jokerWk !== this.weekOf(today); },

  // Notion de base à reprendre après deux échecs de suite (la moins maîtrisée de ses prérequis connus).
  /* 26.11 (revue élèves) : à la place d'une notion dont la leçon reste à voir (une leçon par séance), une notion déjà
     travaillée, hors du programme du jour ; null s'il n'y en a pas. Le nombre de questions de la séance ne change pas. */
  /* 26.11 (revue d'un testeur, jour 3 : « aire latérale d'une pyramide », « √7825 ≈ 88,46 » dans une série d'automatismes).
     Un automatisme : une question seule (pas de parties), courte (énoncé de 170 caractères au plus), sans figure, sans
     arrondi ni calculatrice, sans « Trouve l'erreur », réponse exacte et courte (entier ou décimal à 2 chiffres après la
     virgule au plus). Contrôlé par tests/lot_26_11.html (séances « automatismes » tirées dans toutes les classes). */
  isDrill(q) {
    if (!q || q.parts || !q.spec || q.fig || q.figure || q.ctx === "erreur" || q.spec.round || q.spec.radical) return false;
    /* 26.11 (revue p5, n° 6 : « Un père a le triple de l'âge de son fils… » dans une série d'automatismes, 6:04) : un problème
       à mettre en équation n'est jamais un automatisme (lecture, modélisation, résolution). */
    if (NO_DRILL.includes(q.id)) return false;
    const t = String(q.q || "").replace(/<[^>]+>/g, " ").replace(/\\[()]/g, "").replace(/\s+/g, " ").trim();
    /* 26.11 (revue p4, n° 8 : MP 3e, « Calcule sans calculatrice \(\log_2 32\) » refusé comme automatisme, chapitre absent
       de la série) : « sans calculatrice » annonce justement un automatisme ; seule la calculatrice demandée exclut. */
    if (t.length > 170 || /mets? (?:le problème )?en équation|l'âge|ans de plus|ans de moins|(?:double|triple|quadruple) de (?:l'âge|celui|celle)|arrondi|au dixième|au centième|au millième|à l'unité|près\b|(?<!sans )calculatrice|\\approx|≈|Trouve l'erreur/i.test(t)) return false;
    const v = q.spec.value;
    const simple = (x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 || [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 20].some((d) => Math.abs(x * d - Math.round(x * d)) < 1e-9);
    if (q.spec.kind === "value" && typeof v === "number" && !simple(v)) return false;
    return true;
  },
  makeDrill(state, id) {
    for (let k = 0; k < 15; k++) { let q = null; try { q = this.make(state, id, 1, undefined, true); } catch (e) { return null; } if (this.isDrill(q)) return q; }
    return null;
  },
  // Notion qui fournit des automatismes (au moins la moitié de 6 tirages au niveau 1) ; mémorisé pour la page.
  drillable(state, id) {
    const key = (state.profile.system || "") + (state.profile.track || "") + state.profile.grade + "|" + id;
    /* 26.11 (revue p4, n° 8) : 8 tirages à graine fixe (reproductible, sans toucher à l'anti-répétition) au lieu de 6 au hasard */
    if (!(key in DRILL_OK)) { let n = 0; for (let k = 1; k <= 8; k++) { let q = null; try { q = this.make(state, id, 1, k * 101); } catch (e) {} if (this.isDrill(q)) n++; } DRILL_OK[key] = n >= 4; }
    return DRILL_OK[key];
  },
  swapLesson(state, plan, i) {
    const idOf = (e) => String(e).split("|")[0], k = String(plan[i]).split("|")[2], kind = TARGET[k] !== undefined ? k : "app";
    const ex = new Set([...plan.map(idOf), ...this.eligible(state).filter((id) => this.lessonDue(state, id) || !state.notions[id].seen)]);
    return this.planSlots(state, [kind], { exclude: ex })[0] || null;
  },
  /* 26.11 (adaptivité) : après deux échecs de suite dans une séance, la question suivante est plus facile, jamais plus
     dure : même notion un niveau en dessous ; au niveau 1, une base (PREREQ) déjà ouverte ; sinon la notion la mieux
     maîtrisée de l'élève au niveau 1. Difficulté ressentie = score de la question − 200 × maîtrise. Renvoie la nouvelle
     entrée du programme (à mettre en i + 1) ou null si la question prévue est déjà plus facile (ou une base). */
  easeNext(state, plan, i, id, d) {
    const nx = String(plan[i + 1] || "").split("|");
    if (!state.notions[nx[0]] || nx[2] === "rem" || String(plan[i + 1]).startsWith("PROB:")) return null;
    const feel = (x, dd) => itemRating(state.profile, x, dd) - 200 * ((state.notions[x] || {}).m || 0);
    const bar = feel(id, d), kind = nx[2] === "drill" ? "drill" : nx[2] || "app";
    if (feel(nx[0], +nx[1] || 1) < bar - 50) return null;
    const ok = (x, dd) => GEN[x] && state.notions[x] && ["vu", "encours"].includes(state.notions[x].status) && !this.lessonFirst(state, x) && (kind !== "drill" || (dd === 1 && this.drillable(state, x)));
    if (d > 1 && d !== 4 && ok(id, d - 1)) return id + "|" + (d - 1) + "|" + (kind === "drill" ? "app" : kind);
    if (d === 4 && ok(id, 2)) return id + "|2|" + kind;
    const pre = (PREREQ[id] || []).filter((p) => ok(p, 1) && feel(p, 1) < bar).sort((a, b) => state.notions[a].m - state.notions[b].m)[0];
    if (pre) return pre + "|1|rem";
    const inPlan = new Set(plan.map((e) => String(e).split("|")[0]));
    const best = this.eligible(state).filter((x) => x !== id && !inPlan.has(x) && this.isRecent(state, x) && state.notions[x].seen > 0 && ok(x, 1) && feel(x, 1) < bar - 50)
      .sort((a, b) => feel(a, 1) - feel(b, 1))[0];
    return best ? best + "|1|" + kind : null;
  },
  /* 27.11 (décision de l'enseignant, n° 27 ; tools/archive/eleves_faibles_26-11.md, proposition 1) : rejouer au lieu d'ajouter.
     Élève en grande difficulté (struggling), question pas réussie du premier coup : la question suivante prévue devient la
     même notion, d'autres nombres, un niveau en dessous (le niveau 1 reste 1). Elle remplace, elle ne s'ajoute pas : la
     séance garde sa durée. Une fois par séance (l'appelant le garde). Ni automatisme, ni problème (niveau 4), ni à la place
     d'une question qui porte la leçon du jour ou du problème de la semaine. Renvoie l'entrée à mettre en i + 1, ou null. */
  /* 27.11 (revue, n° 1, grave : Kevin, Révision sur le chapitre « en classe », « rejouer ? non … leçon due true » deux fois,
     séance 0/3) : on ne refusait dès que la notion suivante avait une leçon à voir (lessonDue), or les notions du chapitre en
     classe sont posées SANS leçon en Révision / Défi / Automatismes, et une seule leçon passe par séance. On décide sur ce
     qui s'affichera vraiment : lessonShows (même règle que nextQuestion dans src/app.js). sess = { noLesson, lessonDone,
     lessonAt } de la séance ; sans sess (appelant ancien), règle du plan seul (plan.noLesson). */
  lessonShows(state, plan, j, sess) {
    const nid = String(plan[j] || "").split("|")[0];
    if (!nid || String(plan[j]).startsWith("PROB:") || !state.notions[nid] || !this.lessonDue(state, nid)) return false;
    const S = sess || {};
    if (S.noLesson || plan.noLesson || S.fmt === "auto") return false;
    return !S.lessonDone && (S.lessonAt == null || S.lessonAt === j);
  },
  replayNext(state, plan, i, id, d, kind, sess) {
    if (!this.struggling(state) || i + 1 >= plan.length || kind === "drill" || !(d >= 1 && d < 4) || !GEN[id] || !state.notions[id]) return null;
    const nx = String(plan[i + 1]), nid = nx.split("|")[0];
    if (nx.startsWith("PROB:") || (nid !== id && this.lessonShows(state, plan, i + 1, sess))) return null;
    return id + "|" + Math.max(1, d - 1) + "|" + (kind === "rem" || kind === "carnet" || !kind ? "app" : kind);
  },
  /* 30.11 (décision de l'enseignant du 28.11, file n° 6 : exemples résolus pour l'élève en difficulté) : 3 paliers qui
     s'effacent, par notion (s.ex) : 1 = exemple jumeau entièrement résolu AVANT la question (« J'ai compris → à moi »),
     2 = exemple à compléter (seule la dernière étape), 3 = seul (pas à pas après une erreur, comme avant). Automatique pour
     l'élève faible (weak4 : en grande difficulté ou sous sa classe), sur une notion nouvelle (jamais travaillée) ou ratée.
     Jamais : automatismes, problèmes (niveau 4, en parties), Me tester, évaluation, problème de la semaine, « Refaire ».
     Juste après la leçon de la notion, ou sur la question rejouée après une correction : la leçon (la correction) tient
     lieu d'exemple, la question suit seule. o : { kind, fmt, weekly, ctest, prep, redo, lessonShown, replay }. */
  EX_STRUG: true, /* décision de l'enseignant (30.11) : exemples automatiques pour la seule grande difficulté (struggling) ; les autres ont le bouton « Voir un exemple » */
  EX_MAX: 1, /* décision de l'enseignant (30.11) : au plus 1 exemple automatique par séance */
  exampleStep(state, id, q, o = {}) {
    const s = state && state.notions && state.notions[id];
    if (!s || !q || q.parts || !(q.d >= 1 && q.d < 4) || !q.sol || o.kind === "drill" || o.fmt === "auto" || o.weekly || o.ctest || o.prep || o.redo) return 0;
    if (o.lessonShown === id || o.replay || (o.shown || 0) >= this.EX_MAX || !(this.EX_STRUG ? this.struggling(state) : this.weak4(state))) return 0;
    if (s.ex === 1 || s.ex === 2) return s.ex;
    if (s.ex === undefined && (!s.seen || (s.fails || 0) >= 1)) return 1; /* nouvelle (jamais travaillée), ou ratée la dernière fois */
    return 0;
  },
  /* Palier suivant (après la réponse) : réussite du premier coup = un palier de plus (1 → 2 → 3) ; échec = palier 1 après
     un exemple, et palier 2 pour une notion « seul » ratée par un élève faible (jamais travaillée : palier 1). Après une
     leçon ou une question rejouée (o.lessonShown, o.replay), la leçon compte comme palier 1. */
  exampleResult(state, id, step, ok1, o = {}) {
    const s = state && state.notions && state.notions[id];
    if (!s) return;
    if (step === 1) s.ex = ok1 ? 2 : 1;
    else if (step === 2) s.ex = ok1 ? 3 : 1;
    else if ((o.lessonShown === id || o.replay) && this.weak4(state) && (s.ex === undefined || s.ex < 3)) s.ex = ok1 ? 2 : 1;
    else if (!ok1 && this.weak4(state) && o.kind !== "drill" && o.fmt !== "auto" && !o.ctest && !o.prep && !o.weekly) s.ex = s.ex === 3 ? 2 : s.ex || 1;
  },
  /* Palier 2 (exemple à finir) : nombre d'étapes montrées = celles AVANT la première étape où la réponse apparaît (sinon
     l'exemple « à finir » serait déjà fini : corrigés du type « …, donc x = −4. ») ; 0 si la réponse n'est pas un nombre
     repérable (expression, couple, fraction écrite en \frac) ou apparaît dès la 1re étape : on montre alors l'exemple résolu. */
  exampleCut(t) {
    const st = t && t.sol ? splitSol(t.sol) || [t.sol] : [], sp = t && t.spec;
    if (st.length < 2 || !sp) return 0;
    const vals = sp.kind === "value" ? [sp.value] : sp.kind === "set" && Array.isArray(sp.values) ? sp.values : [];
    if (!vals.length || !vals.every((v) => typeof v === "number" && isFinite(v))) return 0;
    const fmt = (v) => (sp.round ? (+v).toFixed(Math.max(0, Math.round(-Math.log10(sp.round)))) : String(+(+v).toPrecision(12))).replace(".", ",");
    const norm = (x) => String(x).replace(/<[^>]+>/g, " ").replace(/\\text\{'\}|'|\\[,;! ]/g, "").replace(/\{,\}/g, ",").replace(/−/g, "-").replace(/\s+/g, "");
    const has = (txt, v) => new RegExp("(^|[^\\d,])" + fmt(v).replace(/[-,.]/g, "\\$&") + "(?!\\d|,\\d)").test(norm(txt));
    const k = st.findIndex((x) => vals.some((v) => has(x, v)));
    return k >= 1 ? k : 0;
  },
  /* Exemple jumeau : même notion, même niveau, autres nombres (même contexte ou même forme si possible), corrigé
     présent ; jamais la même réponse que la question. null si la notion n'en donne pas. */
  exampleTwin(state, id, q) {
    if (!q || !q.sol || q.parts) return null;
    const ans = (x) => JSON.stringify(x.spec || null), same = (x) => (x.ctx && x.ctx === q.ctx ? 2 : 0) + (qForm(x) === qForm(q) ? 1 : 0);
    let best = null, bs = -1;
    for (let k = 0; k < 14 && bs < 3; k++) {
      let c = null; try { c = this.make(state, id, q.d, 1 + Math.floor(Math.random() * 999983)); } catch (e) { c = null; } /* graine : sans toucher à la mémoire des questions récentes */
      if (!c || c.parts || !c.sol || c.q === q.q || !c.spec || ans(c) === ans(q)) continue;
      const sc = same(c); if (sc > bs) { best = c; bs = sc; }
    }
    return best;
  },
  remediation(state, id) {
    const s = state.notions[id];
    if (!s || (s.fails || 0) < 2) return null;
    /* 16.12 (/contenu, défaut signalé par l'entrelacement : « base à consolider » en Révision sur fracops, fracmul encore à venir
       en 10e) : seulement une base déjà vue (vu, en cours) ; sinon pas de remédiation (fails gardé, l'allègement prend le relais). */
    const cands = (PREREQ[id] || []).filter((p) => state.notions[p] && GEN[p] && ["vu", "encours"].includes(state.notions[p].status));
    if (!cands.length) return null;
    s.fails = 0;
    return cands.sort((a, b) => state.notions[a].m - state.notions[b].m)[0];
  },

  // « Je prépare mon test » : notions choisies, actif jusqu'au jour du test inclus.
  // « En ce moment en classe » (13.11) : 1 à 5 notions choisies par l'élève (3 jusqu'au 20.11) ; question de relance chaque semaine (22.11).
  nowActive(state) { return !!(state.now && state.now.ids && state.now.ids.length); },
  // 22.11 (demande de l'auteur) : relance chaque semaine (7 jours) au lieu de 3 semaines, pour inciter à changer de chapitre.
  nowStale(state, today = day()) { return this.nowActive(state) && addDays(state.now.since, 7) <= today; },
  setNow(state, ids) {
    state.now = ids.length ? { ids, since: day() } : null;
    for (const id of ids) { const n = state.notions[id]; if (n && n.status !== "vu" && n.status !== "encours") { Object.assign(n, { status: "encours", m: Math.max(0.4, n.m), due: day() }); delete n.retry; } }
  },
  // Notions probables du moment : ouvertes et pas encore maîtrisées, puis les suivantes dans l'ordre du référentiel.
  nowSuggest(state, n = 6) {
    const p = state.profile, cur = this.catalog(p).filter((c) => c.current && state.notions[c.id]).sort((a, b) => this.rank(p, a.id) - this.rank(p, b.id));
    const open = cur.filter((c) => ["vu", "encours"].includes(state.notions[c.id].status) && !this.mastered(state.notions[c.id])); /* 29.11 : règle de maîtrise */
    const next = cur.filter((c) => ["avenir", "nonvu"].includes(state.notions[c.id].status));
    return [...open.slice(-4), ...next.slice(0, n)].slice(0, n).map((c) => c.id);
  },
  prepActive(state) { return !!(state.prep && state.prep.ids.length && state.prep.date >= day()); },
  /* 26.11 (revue élèves : « Révision ciblée » de 7 questions + problème = 7 à 12 min) : 4 questions, sans problème
     (niveau 3 au plus) ; le sujet de préparation reste à part, au choix. */
  /* 26.11 (revue p3, n° 13) : niveau minimal d'une notion pour un élève : 2 si son Mathélo (cible propre) atteint le niveau 2
     de la notion et qu'il ne l'a pas ratée (maîtrise ≥ 0,45), hors élève sous le plancher ; sinon 1. */
  minLevel(state, id) {
    const s = state.notions[id]; if (!s || this.underFloor(state)) return 1;
    /* 26.11 (revue p4, n° 9 : Tle forte, Mathélo 1852, 4 questions de niveau 1 sur des notions jamais vues, m = 0,4 à
       l'ouverture) : notion jamais travaillée ni ratée au positionnement → même règle, sur le seul Mathélo. La question qui
       suit une leçon reste au niveau 1 (nextQuestion). */
    return (s.m >= 0.45 || (!s.seen && !s.placed)) && state.elo.r + (state.tadj || 0) >= itemRating(state.profile, id, 2) ? 2 : 1;
  },
  planPrep(state) {
    const ids = state.prep.ids.filter((id) => state.notions[id]);
    const order = [...ids].sort((a, b) => state.notions[a].m - state.notions[b].m);
    const plan = [];
    for (let i = 0; order.length && plan.length < 4; i++) { const id = order[i % order.length]; plan.push(id + "|" + Math.min(3, Math.max(this.difficulty(state, id, true /* 06.12 : préparation du test hors « Plus de défi » */), this.minLevel(state, id)))); }
    /* 16.12 (entrelacement) : moins de 4 notions au test : la dernière répétition cède la place à une notion voisine déjà vue hors du test */
    const ch = state.profile.system === "CH", nb = !ch || this.struggling(state) || ids.length >= 4 || plan.length < 4 ? null : this.eligible(state).filter((id) => !ids.includes(id) && this.vuMix(state, id) && ids.some((t) => mixFam(t, id))).sort((a, b) => state.notions[a].m - state.notions[b].m + Math.random() * 0.4 - 0.2)[0];
    if (nb) plan[3] = nb + "|" + Math.min(2, Math.max(this.difficulty(state, nb, true), this.minLevel(state, nb)));
    return ch ? this.mixOrder(plan) : plan;
  },

  /* ================= Problème de la semaine et « Creuser encore » (28.11, décision de l'enseignant) =================
     « Le grand problème de la semaine, parfois je ne le trouve pas si grand ; et ne pouvoir en faire qu'un donne une
     impression de rubrique un peu faiblarde. »
     (1) Un VRAI grand problème : tiré parmi les problèmes riches (isGrand : au moins GRAND.parts parties, un énoncé en
         situation d'au moins GRAND.prose caractères hors formules, au programme de la classe), environ 10–15 minutes.
         Élève faible : le MÊME problème, avec plus d'aide (weeklyAid : plan, coup de pouce par partie, 4 essais), jamais
         raccourci (la règle n° 24 du 26.11, shortProb, reste valable pour le défi du jour).
     (2) « Creuser encore » (digMore) une fois le problème fait : problèmes des semaines passées et autres grands problèmes
         des chapitres récents ; pépites ordinaires (l'app : plafond du jour), bonus YP.weekly pour le seul problème de la
         semaine ; facultatif, hors séance. API documentée dans tools/ETAT.md (section « Problème de la semaine »).
     Repli explicite (weeklyPick.g) : chapitre en classe (grand → riche, 3 parties en situation → court, 2–3 parties), puis
     autres notions de l'année (même ordre), puis reprises (grand → court) ; la classe et le chapitre avant la taille. */
  GRAND: { parts: 4, prose: 70, seeds: 40 },
  probProse(q) { return String((q && q.q) || "").replace(/\\\(.*?\\\)|\\\[.*?\\\]/g, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); },
  /* sorte d'un problème de niveau 4 pour ce profil : "grand", "riche" (3 parties en situation), "court", ou null (pas un problème) */
  probKind(state, id, q) {
    if (!q || q.d !== 4 || !Array.isArray(q.parts) || q.parts.length < 2 || (state && horsCO(state, id, q))) return null;
    const ctx = this.probProse(q).length >= this.GRAND.prose;
    return q.parts.length >= this.GRAND.parts && ctx ? "grand" : q.parts.length >= 3 && ctx ? "riche" : "court";
  },
  isGrand(state, id, q) { return this.probKind(state, id, q) === "grand"; },
  /* durée estimée (min) : lecture + 2 min par partie ; un grand problème ≈ 10–15 min */
  probMinutes(q) { return Math.round(1.5 + this.probProse(q).length / 250 + 2 * ((q && q.parts) || []).length); },
  /* problèmes distincts (un code par forme : contexte, sinon début de l'énoncé) d'une notion, par sorte, pour ce profil ; mis en cache */
  /* 03.12 : grands problèmes et problèmes de la semaine tirés avec le profil de l'élève (défis réservés à sa classe, PROBX) */
  probCodes(state, id, kind) {
    const p = state.profile, c = (this._pc = this._pc || {}), k = [p.system, p.grade, p.track, p.niv, id].join("|");
    if (!(k in c)) {
      const out = { grand: [], riche: [], court: [] }, seen = new Set();
      for (let s = 1; s <= this.GRAND.seeds; s++) {
        let q; try { q = this.build(id, 4, s, state && state.profile); } catch (e) { break; }
        const kd = this.probKind(state, id, q); if (!kd) continue;
        const f = q.ctx || qForm(q).slice(0, 60); if (seen.has(kd + f)) continue; seen.add(kd + f);
        out[kd].push(q.code);
      }
      c[k] = out;
    }
    return kind ? c[k][kind] : c[k];
  },
  weekId() { const d = new Date(); return d.getFullYear() + "-" + Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 6048e5); },
  /* historique (state.weeklyHist, champ facultatif : migration douce, aucune clé de stockage changée) :
     [{ w: semaine, id, c: code, g: sorte, done }] ; done = fait (state.weeklyDone de cette semaine-là) */
  weeklySync(state) {
    const H = (state.weeklyHist = Array.isArray(state.weeklyHist) ? state.weeklyHist : []);
    if (!H.length && state.weeklyPick && state.weeklyPick.id) H.push({ w: state.weeklyPick.week, id: state.weeklyPick.id, c: state.weeklyPick.code || null, g: state.weeklyPick.g || null, done: false }); /* état d'avant le 28.11 */
    for (const e of H) if (!e.done && state.weeklyDone && e.w === state.weeklyDone) e.done = true;
    return H;
  },
  // Problème de la semaine : une notion « à problème » parmi celles vues, fixée pour la semaine (renvoie la notion ; le
  // problème lui-même, un code fixe, est dans state.weeklyPick.code et se lit par weeklyQuestion).
  // Calé sur le Mathélo (22.11 : un seul problème par semaine, il doit être à la bonne hauteur) :
  // les 3 notions dont le défi (niveau 4) est le plus proche du Mathélo, une notion pas encore travaillée (m < 0,3) en dernier recours.
  weeklyProblem(state) {
    const week = this.weekId(), H = this.weeklySync(state);
    /* 26.11 (revue p6, n° 2 : Hugo 6e, leçon « 0,5 × 0,5 » puis un problème de niveau 4 sur une notion jamais travaillée) :
       seulement une notion déjà travaillée (seen, maîtrise > 0) ou du chapitre « en classe » ; jamais de leçon avant. */
    /* 05.12 (revue des élèves du 05.12, n° 3 : Noah, juin de 11e, Problème « fraction 2/5 en nombre décimal », notion de 9e,
       alors que ses notions de 11e étaient « vu » au positionnement sans séance) : une notion DE L'ANNÉE validée au
       positionnement (statut « vu ») compte comme travaillée (pas de leçon à faire avant) ; elle passe ainsi avant les reprises.
       Les reprises (notions des années précédentes) ne restent qu'en dernier recours, quand aucune notion de l'année n'a de
       problème (début d'année). */
    const g = state.profile.grade, yr = (id) => { try { const p = placeOf(NOTIONS.find((n) => n.id === id), state.profile); return p ? p[0] : g; } catch (e) { return g; } };
    const worked = (id) => { const s = state.notions[id]; return this.nowHas(state, id) || (s && s.seen > 0 && s.m > 0) || (s && s.status === "vu" && yr(id) === g); };
    const ids = this.eligible(state).filter((id) => hasProb(id) && worked(id));
    if (!ids.length) return null;
    /* revue p6, n° 1 (Yanis, Emma : problème tiré à l'accueil avant le choix du chapitre « en classe ») : le choix de la semaine
       est refait si le chapitre en classe change, tant que le problème n'est pas fait */
    const nowSig = this.nowActive(state) ? state.now.ids.join(",") : "", done = state.weeklyDone === week;
    const wp = state.weeklyPick;
    if (wp && wp.week === week && (wp.v === 5 || (wp.v === 4 && done)) && ids.includes(wp.id) && (done || (wp.now || "") === nowSig)) return wp.id; /* v5 (28.11) : un code fixe ; un v4 déjà fait cette semaine reste */
    const r = state.elo.r, m = (id) => (state.notions[id] || {}).m || 0;
    // 24.11 (auteur en 4e : « une factorisation vraiment simple ») : un vrai défi. Notions de l'année ou de l'année
    // précédente d'abord (les plus anciennes pénalisées) ; difficulté visée au-dessus du Mathélo (+150), plus faciles pénalisées.
    /* 26.11 (revue p4, n° 7) : notion de l'année (catalogue, current) avant toute autre. Rangs (revue p6, n° 1) : 0 = notion de
       l'année (placeOf = classe) du chapitre « en classe », 1 = autre notion de l'année, 2 = reprise du chapitre en classe,
       3 = reprise du catalogue de l'année, 4 = autre. L'écart d'année est pénalisé dès 1 an. */
    const yearSet = new Set(this.catalog(state.profile).filter((c) => c.current).map((c) => c.id));
    const tier = (id) => { const own = yr(id) === g, ch = this.nowHas(state, id); return own && ch ? 0 : own ? 1 : ch ? 2 : yearSet.has(id) ? 3 : 4; };
    const score = (id) => { const it = itemRating(state.profile, id, 4), gap = g - yr(id);
      return Math.abs(it - (r + 150)) + (it < r ? 150 : 0) + (gap >= 1 ? 250 * gap : 0) + (m(id) < 0.3 ? 400 : 0); };
    /* 28.11 : passes successives (sorte de problème × rangs) ; dans une passe, le meilleur rang qui donne au moins un problème
       de la sorte, puis les 3 notions les mieux placées (score). « court » = l'ancien critère (26.11, revue p4, n° 6 : un vrai
       problème en plusieurs parties). */
    /* chapitre « en classe » d'abord (règle du 26.11, revue p6, n° 1), puis le reste de l'année, puis les reprises */
    const PASSES = [["grand", [0]], ["riche", [0]], ["court", [0]], ["grand", [1]], ["riche", [1]], ["court", [1]], ["grand", [2, 3, 4]], ["court", [2, 3, 4]]];
    const has = (id, kd) => kd === "court" ? this.probCodes(state, id, "grand").length + this.probCodes(state, id, "riche").length + this.probCodes(state, id, "court").length > 0 : this.probCodes(state, id, kd).length > 0;
    /* le problème : une forme pas encore donnée en problème de la semaine (historique) ; d'abord les notions qui en ont encore */
    const poolOf = (id, kd) => kd === "court" ? [...this.probCodes(state, id, "grand"), ...this.probCodes(state, id, "riche"), ...this.probCodes(state, id, "court")] : this.probCodes(state, id, kd);
    const used = new Set(H.filter((e) => e.w !== week).map((e) => e.c)), freshOf = (id, kd) => poolOf(id, kd).filter((c) => !used.has(c));
    let best = [], kind = null;
    /* sorte par sorte : une forme jamais donnée, sinon (toutes données) une forme déjà donnée, avec d'autres nombres */
    for (const [kd, tiers] of PASSES) {
      for (const newOnly of [true, false]) {
        for (const t of tiers) {
          for (const id of ids.filter((x) => tier(x) === t).sort((a, b) => score(a) - score(b))) { if (has(id, kd) && (!newOnly || freshOf(id, kd).length)) best.push(id); if (best.length >= 3) break; }
          if (best.length) break;
        }
        if (best.length) break;
      }
      if (best.length) { kind = kd; break; }
    }
    if (!best.length) return null;
    const n = +week.split("-")[1], id = best[n % best.length];
    const pool = poolOf(id, kind), fresh = freshOf(id, kind), L = fresh.length ? fresh : pool;
    let code = L[n % L.length];
    if (used.has(code)) { const q0 = this.fromCode(code, state && state.profile), f0 = q0 && (q0.ctx || qForm(q0).slice(0, 60)), kd0 = q0 && this.probKind(state, id, q0);
      for (let s = this.GRAND.seeds + 1 + n; s <= this.GRAND.seeds + 400; s += 7) { let q; try { q = this.build(id, 4, s, state && state.profile); } catch (e) { break; }
        if (q && !used.has(q.code) && this.probKind(state, id, q) === kd0 && (q.ctx || qForm(q).slice(0, 60)) === f0) { code = q.code; break; } } }
    state.weeklyPick = { week, id, v: 5, now: nowSig, code, g: kind };
    const e = H.find((x) => x.w === week); if (e) Object.assign(e, { id, c: code, g: kind }); else H.push({ w: week, id, c: code, g: kind, done: false });
    if (H.length > 60) H.splice(0, H.length - 60);
    return id;
  },
  /* La question du problème de la semaine (code fixe de la semaine), avec l'aide des élèves faibles ; null sans problème.
     L'app l'utilise à la place de make(state, id, 4) dans la séance « weekly ». */
  weeklyQuestion(state) {
    const id = this.weeklyProblem(state); if (!id) return null;
    const c = state.weeklyPick && state.weeklyPick.code;
    let q = c ? this.fromCode(c, state && state.profile) : null;
    if (!q) { q = this.make(state, id, 4, undefined, false); return q && q.d === 4 ? this.weeklyAid(state, q) : q; } /* choix v4 d'avant le 28.11 */
    return this.weeklyAid(state, this.finalize(state, id, q));
  },
  /* 28.11 : aide pour un élève faible (weak4 : sous la moyenne de sa classe ou en grande difficulté), sans raccourcir :
     q.aid = { plan, parts: [coup de pouce par partie | null] }, q.maxTries = 4 (au lieu de 3). Les coups de pouce viennent
     des indices du problème (segments « a) … », « b) … »), sinon l'indice d'outil pour a) et l'indice de calcul pour la
     dernière partie, sinon l'indice de la notion. Jamais la réponse : rien n'est tiré du corrigé. force : pour les tests. */
  weeklyAid(state, q, force) {
    if (!q || !Array.isArray(q.parts) || !(force || this.weak4(state))) return q;
    const H = (q.hints || []).map((x) => String(x)), seg = {}, free = [];
    for (const h of H) {
      const bits = h.split(/(?:^|\s)(?=[a-h]\)\s)/);
      for (const b of bits) { const m = /^([a-h])\)\s*([\s\S]*)$/.exec(b.trim()); if (m) (seg[m[1]] = seg[m[1]] || []).push(m[2].trim()); else if (b.trim()) free.push(b.trim()); }
    }
    const nH = typeof HINTS !== "undefined" && HINTS[q.id] ? plainTeX(HINTS[q.id]) : "";
    const n = q.parts.length, parts = q.parts.map((p, i) => { const L = String.fromCharCode(97 + i);
      if (seg[L]) return seg[L].join(" ");
      if (i === 0 && free[0]) return free[0];
      if (i === n - 1 && free.length > 1) return free[free.length - 1];
      return i === 0 && nH ? nH : null; });
    const plan = "Un grand problème en " + n + " parties : lis tout l'énoncé et repère les données. Fais les parties dans l'ordre : chaque réponse sert souvent à la suivante. Tu as 4 essais et un coup de pouce par partie.";
    return { ...q, aid: { plan, parts }, maxTries: 4, helped: true };
  },

  /* ---------- « Creuser encore » (dans la mine, une fois le problème de la semaine fait) ----------
     digOpen(state) : le problème de cette semaine est fait.
     digMore(state, n = 8, opt) : liste de problèmes à creuser, [{ code, id, kind: "semaine" | "chapitre", week?, done?, label,
       parts, minutes }] : d'abord les problèmes des semaines passées pas faits, puis les grands problèmes des chapitres
       récents (notions de l'année travaillées, chapitre en classe d'abord), puis les problèmes des semaines passées déjà
       faits ; jamais celui de la semaine, jamais un problème creusé dans les 14 derniers jours. opt.force : sans digOpen (tests).
     digQuestion(state, code) : la question (avec l'aide des élèves faibles), q.dig = true ; null si le code est invalide.
     digNote(state, code) : à appeler quand l'élève a fini ce problème (state.digLog = { code: jour }, 80 au plus).
     Pépites : ordinaires (plafond du jour), jamais YP.weekly : c'est l'app qui les compte. */
  digOpen(state) { return !!state && state.weeklyDone === this.weekId(); },
  digMore(state, n = 8, opt) {
    if (!state || !(opt && opt.force) && !this.digOpen(state)) return [];
    const H = this.weeklySync(state), week = this.weekId(), cur = state.weeklyPick && state.weeklyPick.week === week ? state.weeklyPick.code : null;
    const log = state.digLog || {}, lim = addDays(day(), -14), recentDug = (c) => !!(log[c] && log[c] >= lim);
    const lab = (id) => nLabelP(state && state.profile, id); /* 15.12 : libellé de la classe (TXT_CO) */
    const item = (code, kind, extra) => { let q = null; try { q = this.fromCode(code, state && state.profile); } catch (e) { q = null; } if (!q || !this.probKind(state, q.id, q)) return null;
      return { code, id: q.id, kind, label: lab(q.id), parts: q.parts.length, minutes: this.probMinutes(q), ...(extra || {}) }; };
    const out = [], seen = new Set(cur ? [cur] : []), push = (x) => { if (x && !seen.has(x.code) && !recentDug(x.code)) { seen.add(x.code); out.push(x); } };
    const past = H.filter((e) => e.w !== week && e.c).reverse(), histC = new Set(H.map((e) => e.c));
    for (const e of past.filter((e) => !e.done)) push(item(e.c, "semaine", { week: e.w, done: false }));
    /* grands problèmes des chapitres récents : notions de l'année (placeOf = classe) travaillées, chapitre en classe puis
       notions récentes, une forme par notion à tour de rôle */
    const g = state.profile.grade, own = (id) => { const p = placeOf(NOTIONS.find((k) => k.id === id), state.profile); return !!p && p[0] === g; };
    const s = (id) => state.notions[id] || {}, worked = (id) => this.nowHas(state, id) || (s(id).seen > 0 && s(id).m > 0);
    const ids = this.eligible(state).filter((id) => hasProb(id) && own(id) && worked(id) && (this.nowHas(state, id) || this.isRecent(state, id)))
      .sort((a, b) => (this.nowHas(state, b) ? 1 : 0) - (this.nowHas(state, a) ? 1 : 0) || (s(b).last || "").localeCompare(s(a).last || ""));
    const lists = ids.map((id) => this.probCodes(state, id, "grand").slice());
    for (let k = 0; out.length < n && lists.some((l) => l.length); k++) for (const l of lists) { if (out.length >= n) break; const c = l.shift(); if (c && !histC.has(c)) push(item(c, "chapitre")); }
    for (const e of past.filter((e) => e.done)) push(item(e.c, "semaine", { week: e.w, done: true }));
    return out.slice(0, n);
  },
  digQuestion(state, code) {
    let q = null; try { q = this.fromCode(code, state && state.profile); } catch (e) { q = null; }
    if (!q || q.d !== 4 || !q.parts) return null;
    return { ...this.weeklyAid(state, this.finalize(state, q.id, q)), dig: true };
  },
  digNote(state, code) {
    const L = (state.digLog = state.digLog || {}); L[code] = day();
    const ks = Object.keys(L).sort((a, b) => L[a].localeCompare(L[b])); while (ks.length > 80) delete L[ks.shift()];
  },
  isProvisional(state) { return state.elo.n < 20; },

  themeLevels(state) {
    const out = {};
    for (const [id, s] of Object.entries(state.notions)) {
      if (s.status !== "vu" && s.status !== "encours") continue;
      /* 06.12 nuit (commentaire de l'auteur, page-ton-point-de-depart, 3e française : « les noms de thèmes sont ceux de Suisse ») :
         domaines du PER au CO seulement ; France → domaines des programmes (Nombres et calculs…) ; Collège, MP → chapitre du référentiel. */
      const p = state.profile || {}, co = p.system !== "FR" && !(p.track === "mp") && (p.grade || 9) <= 11;
      let th = NOTIONS.find((n) => n.id === id).theme;
      /* 07.12 nuit (testeur lycée FR : « Collège · Nombres et calculs » en 2nde–Tle) : themeKey traite aussi la France (domaines au collège, chapitres au lycée). */
      if (!co) { try { th = this.themeKey(p, id) || th; } catch (e) {} }
      (out[th] = out[th] || []).push(s.m);
    }
    return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.reduce((a, b) => a + b, 0) / v.length]));
  },
};

// Deux-points lisibles (16.11) : rappels de cours et « Devine » des leçons actives, une fois tout chargé.
if (typeof LESSONS !== "undefined") for (const L of Object.values(LESSONS)) if (L && typeof L === "object") { for (const k of ["intro", "regle", "piege"]) if (typeof L[k] === "string") L[k] = colonBreak(L[k]); if (Array.isArray(L.exemple)) L.exemple = L.exemple.map(colonBreak); }
if (typeof ACTIVE !== "undefined") for (const A of Object.values(ACTIVE)) if (A && A.predict) A.predict.why = colonBreak(A.predict.why);
/* 08.12 (/entretien, chapitres à la demande 2) : leçons actives d'un chapitre chargé après le lancement (window.loadChap, ex. src/act_mp34.js) : même traitement, une fois. */
if (typeof ACTIVE !== "undefined" && typeof window !== "undefined") { const vu = new Set(Object.keys(ACTIVE)); window.addEventListener("m2m-chap", () => { for (const k of Object.keys(ACTIVE)) if (!vu.has(k)) { vu.add(k); const A = ACTIVE[k]; if (A && A.predict) A.predict.why = colonBreak(A.predict.why); } }); }

/* 27.11 (agent primaire, tools/primaire_9e.md) : relais des automatismes de fin de primaire (src/primaire.js, paquet 9).
   PRIM.inject n'agit que pour un élève de 9e (CO, hors MP) en grande difficulté (Engine.struggling) : 1 à 2 questions à la
   place des dernières prévues. Sans src/primaire.js chargé (autres classes, France) : aucun effet. Mode libre : les notions
   primaires que freePlan aurait tirées sont retirées (PRIM.strip), seul PRIM.inject en place. */
(function () {
  const plan0 = Engine.planSession, one0 = Engine.oneLesson, P = () => (typeof PRIM !== "undefined" ? PRIM : null);
  /* 27.11 : pas de rappel de primaire le jour du positionnement (séance de 2 questions, firstDayCap) */
  /* 27.11 (revue, n° 2 et 3) : PRIM.note (jours en grande difficulté), PRIM.vary (pas plus de 2 fois la même notion) */
  Engine.planSession = function (state, format) { const p = plan0.call(this, state, format), X = P(); if (X) X.note(state); return X ? (state.placedOn === day() ? X.strip(p) : X.inject(state, X.vary(state, X.strip(p)))) : p; };
  Engine.oneLesson = function (state, plan, n) { const X = P(); return X ? X.inject(state, X.vary(state, one0.call(this, state, X.strip(plan), n))) : one0.call(this, state, plan, n); };
})();
/* 28.11 (nickel 10e, ch. 7) : indice et rappel de cours propres à la classe (TXT_CO, plus haut) : accesseurs sur HINTS[id] et
   sur les champs de LESSONS[id], selon le profil de l'élève en cours (state, src/app.js). Sans profil (tests, autre classe) :
   le texte général, inchangé. LESSONS[id] peut être remplacé plus tard (L_ dans un autre fichier) : l'accesseur est posé ici,
   après tous les fichiers de leçons (engine.js est chargé après eux). */
(function () {
  const cur = (id) => (typeof state !== "undefined" && state && state.profile ? txtCO(state.profile, id) : null);
  const ids = new Set(Object.values(TXT_CO).flatMap((o) => Object.keys(o)));
  for (const id of ids) {
    if (typeof HINTS !== "undefined" && id in HINTS) { const h0 = HINTS[id]; Object.defineProperty(HINTS, id, { configurable: true, enumerable: true, get: () => { const t = cur(id); return t && t.hint ? t.hint : h0; }, set: (v) => { Object.defineProperty(HINTS, id, { value: v, writable: true, configurable: true, enumerable: true }); } }); }
    const L = typeof LESSONS !== "undefined" && LESSONS[id];
    if (L) for (const k of ["titre", "regle", "exemple", "piege"]) /* 12.12 : titre propre à la classe (cercthales 11e sans « tangente ») */ { const v0 = L[k]; Object.defineProperty(L, k, { configurable: true, enumerable: true, get: () => { const t = cur(id); return t && t.lesson && t.lesson[k] !== undefined ? t.lesson[k] : v0; } }); }
  }
})();
