// Visualisations animées (pilote du 30.11, principe directeur de l'enseignant : « la force de l'application serait de
// visualiser pour comprendre » ; « une compréhension en profondeur des concepts, pas juste des applications bêtes et
// méchantes »). SVG maison, sans bibliothèque, lisible à 360 px, couleurs par variables (thèmes clair et sombre).
// Affichées en tête des leçons actives (VISU.lesson[id], src/active.js) et par lien direct …/#v-<nom> (showCode, app.js).
// prefers-reduced-motion : pas de bouton ▶, le curseur seul. Jamais la réponse d'un défi. Chaque fonction VISU.<nom>(box)
// rend un contrôleur (aussi dans box.__visu) : set(valeur), st, pour les tests (tests/visu.html). Liste : tools/visualisations.md.
// 04.12 (/app, chargement à la demande ; tools/poids.md § « Visualisations à la demande ») : le PREMIER ÉCRAN ne charge que
// ce registre (code commun) : VISU.TITRES, VISU.COURT, VISU.mount, VISU.load, et les tables VISU.lesson (leçon → visualisation,
// rangées dans le paquet des classes concernées, comme avant). Le code des animations (VISU._h et VISU.<nom>) est dans le
// paquet « v » (marqueur « // @paquet v » plus bas), chargé par le chargeur de segments (window.loadPack("v"), build.py) à la
// première ouverture d'une visualisation (« 🎬 Visualise » d'une leçon, lien #v-…), depuis le cache hors ligne s'il y est
// (service worker : tous les segments précachés). Pages de test et dist/ : fichier entier, tout est là tout de suite.
const VISU = (() => {
  const pret = (ks) => ks.every((k) => typeof VISU[k] === "function");
  // Code des animations : déjà là, ou paquet « v » (une seule fois ; échec → nouvel essai possible).
  const load = (ks) => (VISU._h && (!ks || pret(ks)) ? Promise.resolve()
    : typeof window.loadPack === "function" ? window.loadPack("v") : Promise.reject(new Error("visualisations absentes")));
  // 04.12 : une leçon peut avoir plusieurs visualisations (VISU.lesson[id] = tableau, ex. volcone : pyramide, Archimède) :
  // un choix en tête (noms courts VISU.COURT), la première affichée ; box.__visu = celle qui est affichée.
  const monte = (box, v) => {
    if (!Array.isArray(v)) return VISU[v](box);
    box.innerHTML = `<div class="seg vz-quel" role="group" aria-label="visualisation">${v.map((k, i) => `<button type="button" data-v="${k}" aria-pressed="${!i}">${VISU.COURT[k] || VISU.TITRES[k]}</button>`).join("")}</div><div class="stack vz-in"></div>`;
    const inn = box.querySelector(".vz-in"), go = (k) => { box.querySelectorAll(".vz-quel button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === k))); box.__visu = VISU[k](inn); return box.__visu; };
    box.querySelectorAll(".vz-quel button").forEach((b) => (b.onclick = () => go(b.dataset.v)));
    box.__vizs = v; return go(v[0]);
  };
  // Code présent : rend le contrôleur tout de suite. Sinon : « Chargement… », puis la visualisation (box.__visuP : promesse
  // du contrôleur) ; hors ligne sans le paquet : message et « Réessayer ».
  const mount = (box, v) => {
    const ks = Array.isArray(v) ? v : [v];
    if (pret(ks)) return monte(box, v);
    box.innerHTML = `<p class="small muted vz-charge" role="status">Chargement de l'animation…</p>`;
    box.__visuP = load(ks).then(() => (box.isConnected && pret(ks) ? monte(box, v) : null), () => {
      box.innerHTML = `<p class="small muted vz-charge" role="status">Pas de connexion : l'animation n'est pas encore sur cet appareil.</p><button type="button" class="btn-ghost small vz-reessai">Réessayer</button>`;
      box.querySelector(".vz-reessai").onclick = () => mount(box, v);
      return null;
    });
    return null;
  };
  return {
    lesson: {}, mount, load,
    TITRES: {  // liens …/#v-<nom> et titres (registre complet, toutes classes : un lien direct marche partout)
      idrem: "Identités remarquables en aires", pyth: "Pythagore en déplaçant des triangles",
      debit: "Débit d'eau et intégrale", revol: "Solide de révolution", deriv: "Dérivée : la sécante devient la tangente",
      agrand: "Agrandir : longueurs, aires, volumes", pyrcube: "Pyramide : le tiers du cube", pente: "Pente : le même escalier partout", disque: "Aire du disque : des parts en rectangle", balance: "L'équation est une balance",
      factor: "Factoriser : ranger les tuiles en rectangle", systeme: "Système : deux droites qui se croisent", archimede: "Archimède : cône, demi-boule, cylindre", frequence: "Fréquence et probabilité : lancer un dé",
      arbre: "Arbre de probabilités : on multiplie sur une branche", homothetie: "Homothétie : centre O, rapport k", sci: "Notation scientifique : de l'atome à la galaxie", tableau: "Tableau de valeurs → points → courbe",
      parabole: "Parabole : ouverture, sommet, zéros", cercletrig: "Cercle trigonométrique : cos et sin", vecteurs: "Vecteurs : somme et multiplication par un réel",
      reciproque: "Réciproque : le reflet dans la droite y = x", expln: "Exponentielle et logarithme : le reflet dans y = x",
      expolin: "Doubler contre ajouter : exponentielle et linéaire",
      moities: "1/2 + 1/4 + 1/8 + … : un carré rempli par moitiés", quarts: "1/4 + 1/16 + … : trois couleurs égales",
      distance: "Valeur absolue : une distance sur la droite graduée",
      limite: "Limite : zoomer sur la courbe", limiteinf: "Limite à l'infini : dézoomer",
      galton: "Planche de Galton : la loi binomiale", cloche: "Loi binomiale → courbe en cloche",
      riemann: "Aire sous la courbe : des rectangles de plus en plus fins", foisi: "Multiplier par i : un quart de tour",
      matrice: "Matrice : le carré unité devient un parallélogramme", bayes: "Bayes : le carré unité découpé",
      pommier: "Le pommier : un arbre de factorisation", prison: "La racine est une prison",
      corde: "Relatifs : le tir à la corde",
      venn: "PGDC et PPMC : les pommes dans deux cercles",
      // 05.12 (mission du 05.12, n° 36 à 41) : manipulations de 11e ; #v-idrem = #v-identites (même visualisation)
      rectangle4: "La double distributivité est un rectangle découpé en 4", identites: "Identités remarquables en aires",
      tuyaux: "Un programme de calcul est une suite de tuyaux",
      ombre: "Thalès : l'ombre au soleil", echelle: "Trigonométrie : l'échelle contre le mur", /* 05.12 (idées validées n° 7 et 13) */
      unites: "Unités d'aire et de volume : × 100, × 1'000", restes: "Un décimal périodique, c'est la roue des restes",
      paralleles: "Angles et parallèles : les angles jumeaux", film: "(−) · (−) : le film à l'envers",
      rubans: "Diviser par une fraction : les rubans", roue: "Le périmètre du cercle : la roue qui fait un tour",
      calque: "Rotation : le papier calque et la punaise", taxi: "Fonction affine : le compteur du taxi",
      pctsucc: "+20 % puis −20 % : pas de retour au départ", equilibre: "La moyenne est le point d'équilibre",
      coins: "Somme des angles : les coins déchirés", decoupe: "Aire : découper et déplacer", parts: "Fractions : des parts de même taille", propor: "Proportionnel ou pas : le tableau et le graphique", cent: "Pourcentage : 100 petits carrés", graduee: "Décimaux : la droite graduée qui zoome", pliage: "Symétrie : plier la feuille", euclide: "PGDC : le plus grand carré (Euclide)", echiquier: "Puissances : le riz sur l'échiquier", tranches: "Volume du prisme : des tranches empilées", enclos: "Même périmètre, aire différente", batons: "Peut-on fermer le triangle ?", patron: "Le patron qui se plie", carte: "L'échelle de la carte", mediane: "La médiane : l'élève du milieu", trains: "Deux trains, un graphique", loupe: "La loupe sur la courbe", convexe: "Convexité : la tangente qui glisse", toile: "Suite récurrente : l'escalier",
      produit: "Produit nul : le rectangle qui s'aplatit", /* 06.12, lot 4 */ equerre: "Cercle de Thalès : l'équerre qui glisse", charniere: "Réciproque de Pythagore : la charnière", tenues: "Dénombrer : les tenues forment un tableau", miroir: "Inéquations : le demi-tour des négatifs", decale: "f(x − a) + b : le graphe qui glisse", exactes: "Valeurs exactes : deux triangles à couper", gravite: "Les médianes : toujours un point commun, aux deux tiers",
      apotheme: "Pyramide : le triangle rectangle caché", /* 06.12, lot 5 */ signe: "Le signe d'une parabole : au-dessus ou au-dessous de l'axe", hauteur: "Hauteur et Euclide : un carré et un rectangle de même aire", fantome: "Taux de variation moyen : la voiture fantôme", zones: "Système d'inéquations : là où les deux zones se recouvrent", verticale: "Graphe d'une fonction : la règle verticale", horizontale: "Équations trigonométriques : deux points par tour", hyperbole: "Fonction inverse : le rectangle qui garde son aire", reunion: "« A ou B » : le milieu compté deux fois", diagonales: "Quadrilatères : ce sont les diagonales qui décident", camembert: "Diagramme circulaire : des parts de 360°", hauteurs: "Les trois hauteurs : une seule aire", compas: "Cercle et disque : le compas", regleh: "Injective : la règle horizontale", kashi: "Triangle quelconque : la charnière", deroule: "Aire latérale : le prisme et le cylindre déroulés", pizza: "Polygone régulier : les parts de pizza", champ: "Équation différentielle : suivre le courant", pythcercle: "Équation du cercle : Pythagore du point qui tourne", lagrange: "Lagrange : la tangente parallèle à la corde", /* 06.12 soir, lot 6 */
      inscrit: "Angle inscrit : la moitié de l'angle au centre", /* 06.12 soir, lot 7 */ diviseurs: "Diviseurs : ranger les carrés en rectangles", ensembles: "Ensembles de nombres : ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ", carre: "Compléter le carré : le coin qui manque", cone: "Le cône déroulé : une part de disque", trigsim: "Trigonométrie : agrandir le triangle, les rapports restent", boite: "Boîte à moustaches : déplacer les valeurs",
      images: "Une image, combien de préimages ?", /* 09.12, lot 8 */ domaine: "Domaine : la machine qui casse", barres: "Mettre en équation : le modèle en barres", oignon: "Transformer une formule : éplucher l'oignon", horaire: "Vitesse : la pente du graphe distance-temps", densite: "Masse volumique : la pente de chaque matière", intersection: "Parabole et droite : combien de points communs", parasite: "Équation rationnelle : la solution parasite",
      allumettes: "Lire une expression : les allumettes", /* 10.12, lot 9 */ niveler: "Démontrer : un rangement qui marche pour tous les n", semblables: "Réduire : les tuiles qui grandissent ensemble", diagpave: "Pythagore dans le pavé : la grande diagonale", patates: "Si P, alors Q : la patate dans la patate", branche: "Équation avec racine : la branche cachée", membres: "Aucune ou toutes les solutions : deux droites",
    },
    COURT: { images: "Image et préimages", domaine: "Machine qui casse", barres: "Barres", oignon: "Oignon", horaire: "Graphe distance-temps", densite: "Masse et volume", intersection: "Points communs", parasite: "Solution parasite", trigsim: "Agrandir le triangle", echelle: "Échelle", boite: "Boîte à moustaches", cone: "Cône déroulé", carre: "Compléter le carré", parabole: "Parabole", inscrit: "Angle inscrit", diviseurs: "Rangées", paralleles: "Parallèles", toile: "Escalier", moities: "Moitiés", loupe: "Loupe", deriv: "Sécante → tangente", trains: "Deux trains", systeme: "Deux droites", mediane: "Médiane", equilibre: "Moyenne (équilibre)", batons: "Trois bâtons", coins: "Coins déchirés", enclos: "Enclos de 20 m", decoupe: "Découper", tranches: "Tranches", euclide: "Carrés (Euclide)", pliage: "Pliage", cent: "100 carrés", graduee: "Droite qui zoome", pctsucc: "Hausse puis baisse", taxi: "Taxi", pente: "Escalier", film: "Film à l'envers", roue: "Périmètre (roue)", disque: "Aire (parts)", pommier: "Pommier", prison: "Prison", venn: "Deux cercles", corde: "Tir à la corde", debit: "Débit", riemann: "Rectangles", pyrcube: "Pyramide", archimede: "Boule (Archimède)", frequence: "Fréquence", arbre: "Arbre", agrand: "Agrandir", homothetie: "Homothétie", sci: "Atome → galaxie", unites: "Unités", ombre: "Ombre au soleil" },
    /* 12.12 (/app, point (g) de l'enseignant : « 30 impeccables plutôt que 60 inégales ») : visualisations activées dans la
       séance « 🎬 Visualisation » (Engine.visuPick), contrôlées une à une en plein écran à 360 et 1440 px (tests/visu_plein.html,
       captures tests/_shots/app/visualisation_12-12/, planche controle/app_12-12). Les autres restent dans les leçons et les 🎬. */
    FORMAT: ["idrem", "pyth", "debit", "revol", "deriv", "pyrcube", "pente", "disque", "balance", "factor", "systeme", "archimede", "frequence", "homothetie", "parabole", "cercletrig", "vecteurs", "reciproque", "expln", "distance", "limite", "limiteinf", "galton", "cloche", "riemann", "foisi", "matrice", "pommier", "prison", "corde", "venn", "rectangle4", "identites", "tuyaux", "ombre", "echelle", "unites", "restes", "paralleles", "film", "rubans", "taxi", "equilibre", "coins", "decoupe", "parts", "cent", "graduee", "pliage", "echiquier", "tranches", "enclos", "batons", "patron", "carte", "mediane", "trains", "loupe", "convexe", "toile", "produit", "equerre", "charniere", "tenues", "miroir", "decale", "gravite", "apotheme", "signe", "hauteur", "fantome", "zones", "verticale", "horizontale", "hyperbole", "reunion", "diagonales", "camembert", "hauteurs", "compas", "regleh", "pizza", "champ", "pythcercle", "lagrange", "inscrit", "diviseurs", "ensembles", "carre", "boite", "images", "domaine", "oignon", "densite", "intersection", "parasite", "allumettes", "niveler", "semblables", "patates", "branche", "membres"],
    /* écartées le 12.12 (premier écran trop vide ou figure trop petite en plein écran ; à revoir avant de les activer) : agrand, cone, arbre, trigsim, exactes, sci, tableau, moities, quarts, expolin, bayes, roue, calque, pctsucc, propor, euclide, deroule, kashi, horaire, diagpave, barres */
  };
})();

// 16.12 (/app, commentaire de l'enseignant : multiplications de relatifs après le tir à la corde) : après une séance « 🎬 Visualisation »,
// les questions portent sur ce que l'animation montre. « visu|notion » → formes admises (ctx ; « x* » = préfixe ; « ~mot » = mot de
// l'énoncé) ; « - a b » = toutes sauf a, b ; "" = aucune (visualisation pas proposée en séance pour cette notion). Paire absente =
// l'animation couvre toute la notion. Inventaire des 139 paires : tools/archive/app_commentaires_16-12.md. Lu par Engine.visuFit.
VISU.SUITE = { "equilibre|diagr": "~moyenne moy-* notes", "coins|angtri": "~°", "batons|angtri": "",
  "pommier|premiers": "recompose decomp-* carre-decomp carre-parfait petit-facteur grand-facteur* nb-facteurs nb-distincts exposant simplifier-premiers ~décompos",
  "diviseurs|premiers": "premier-* compte-premiers compter-premiers est-premier lequel-premier petit-facteur", "restes|fracconv": "per* f2d f2d3",
  "unites|sci": "cm2 cm3 dm3 km2 km3 km6 mm2 conv-*", "enclos|perim": "meme-perim", "decoupe|aire1": "tri-* hauteur-hyp", "enclos|aire1": "",
  "patron|volpave": "cube-aire pave-aire cube-arete boite-ouverte", "diagonales|quadri": "nature nature-quadri* diag-long para-diag proprietes rect-diag* vrai-faux losange-diag",
  "pliage|symetries": "sym-ox v27-sym-* axe-repere image-axe", "corde|rel": "addition dec-rel dec-somme moins-negatif plongeur temperature denivele ecart-temp suite",
  "film|rel": "division dec-division* dec-produit prod-signes produit regle-signes signe-produit div-manquant partage-dette variation nb-negatifs puiss-par puiss-comp",
  "archimede|vol": "", "rubans|fracmul": "division escargot erreur eval-div bouteilles ruban parendiv inverse",
  "cent|pct": "- hausse-depart baisse-depart club-depart barres-pct-hausse-depart barres-pct-baisse-depart",
  "disque|disque": "a-* sect-* formule-secteur rayon-aire parts demi-disque couronne secteur-angle arroseur chevre", "frequence|proba": "freq-* frequence frequence-attendue estimer-composition de-*",
  "densite|gquot": "~masse", "paralleles|angles": "adjacent alternes* co-internes correspondants deux-etapes justif-* oppose para-* paralleles-ou-non plat* propriete chaine-proprietes equation",
  "inscrit|angles": "inscrit* meme-arc* quadri-inscrit iso-rayons isocele equation-cercle chaine-cercle chaine-diametre trou-cercle", "tenues|denombr": "- poignees tournoi tournoi-ar diagonales",
  "pyrcube|volcone": "pyr pyr-base pyrrect pyrcube pyr-apotheme cone cornet conegen cone-approx conr-k", "archimede|volcone": "boule boule-* sphere sphere-* demiboule billes-fonte cone cyl-k",
  "hyperbole|racinv": "inv-* image-inv preimage-inv", "gravite|droitesrem": "CG GM mediane isocele-G", "reunion|probaxiomes": "reunion intersection a-seulement incompatibles sondage-* jass",
  "lagrange|derivth": "rolle* lagrange-* tangente-horizontale-delta radar-taf majoration", "equilibre|varalea": "esperance jeu-* loi-manquante transformation-E mise-equitable urne-esperance valeur-inconnue",
  "equilibre|statdesc": "moyenne-classes affine-m-* ajout-valeur deux-groupes effectif-inconnu", "camembert|statfreq": "angle angle-vers-*", "equilibre|stats": "moyenne ponderee decalage-moyenne valeur-manquante classes-moy",
  "mediane|stats": "mediane-* classe-mediane", "carre|f2formes": "canon-* sommet-canon canonique-lue sommet-frac" };

// @paquet 11 — leçons du CO et au-delà (01.12) : identités remarquables, Pythagore
Object.assign(VISU.lesson, { idrem: "identites", pyth: "pyth" });
// 05.12 (mission du 05.12, tools/visualisations.md n° 37 à 41) : paquet « 11 » (toutes les classes, France comprise) :
// programmes de calcul = tuyaux (valnum, reduire ; progcalc en France), unités (uaire, uvol : 9e–10e, 6e France), roue des
// restes (fracconv : 9e–11e, 3e France). Double distributivité (rectangle4) : PAS en 10e (plan de cheminement : simple
// distributivité seulement, comme la leçon distrib) ; 11e et au-delà (Collège, MP), France à partir de la 3e.
Object.assign(VISU.lesson, { progcalc: "tuyaux", uaire: "unites", uvol: "unites", fracconv: "restes" });
// 10.12 (lecture critique ch. 5 de 11e, n° 7) : les tuyaux (même sortie pour tous les x, contre-exemple) servent l'équivalence
// d'expressions (litequiv, 11e) ; ils ne préparaient ni la substitution (valnum) ni la réduction (reduire) : déplacés.
Object.assign(VISU.lesson, { litequiv: "tuyaux" });
// 10.12 (lot 9) : interpréter une expression littérale (litinterp : 11e CO, Collège, MP ; pas en France) : les allumettes
VISU.lesson.litinterp = "allumettes";
// 10.12 (lot 9) : démontrer en algèbre (demoalg : 11e CO, 1re Collège ; pas en France) : le rangement qui marche pour tous les n
VISU.lesson.demoalg = "niveler";
// 10.12 (lot 9) : réduire une expression (reduire : 10e–11e CO, Collège, MP ; 5e–3e France, même leçon à tuiles x²) : les termes semblables
VISU.lesson.reduire = "semblables";
// 10.12 (lot 9) : Pythagore dans les figures et les solides (pythfig : 10e–11e CO, Collège ; 4e France) : la grande diagonale du pavé
VISU.lesson.pythfig = "diagpave";
// 06.12 soir (lot 6, « déjà couverts », vérifiés contre les défis : aucune valeur des défis à l'écran) : nombres périodiques (fracper : 9e)
// = roue des restes ; espérance (varalea : 4e Collège, 1re France) = point d'équilibre (cubes = effectifs)
Object.assign(VISU.lesson, { fracper: "restes", varalea: "equilibre" });
Object.defineProperty(VISU.lesson, "distrib", { enumerable: true, configurable: true,
  get: () => { const p = typeof state !== "undefined" && state && state.profile; return !p || +p.grade >= (p.system === "FR" ? 9 : 11) ? "rectangle4" : undefined; } });
// 05.12 (demandes de l'enseignant du 04.12, n° 34 et 35) : le pommier (arith, premiers : 9e, 10e, 1re, MP) et la racine-prison
// (rac, racprop : 10e, 11e, 1re, MP, 3e France) ; paquet « 11 », chargé par toutes les classes. La notion de décomposition
// en facteurs premiers s'appelle « premiers » (« decomp » = décomposer une fonction, 2e Collège).
// 05.12 (décision de l'enseignant) : en 11e (racprop, et rac servie en 11e), Visualise propose le pommier PUIS la prison ; après
// la cueillette, « 🔒 Les pommes entrent en prison » ouvre la prison avec le nombre cueilli (√360 = 6√10). Ailleurs (9e premiers,
// 10e rac) : une seule visualisation, pas de bouton (le bouton n'existe que si la prison est proposée à côté du pommier).
Object.assign(VISU.lesson, { arith: "pommier", premiers: "pommier", racprop: ["pommier", "prison"] });
// lot 7 (multdiv : non, le geste est le défi)
VISU.lesson.premiers = ["pommier", "diviseurs"];
// 05.12 (demandes de l'enseignant, n° 21 et 22) : PGDC et PPMC en diagramme de Venn (arith : pommier puis deux cercles) ;
// addition et soustraction des relatifs en tir à la corde (reladd 9e–10e ; rel, dont les défis sont aussi des additions)
VISU.lesson.arith = ["pommier", "venn", "euclide"]; // 06.12 : + carrés d'Euclide (n° 31)
Object.assign(VISU.lesson, { reladd: "corde", rel: "corde" });
// 05.12 soir : idées validées (tools/visualisations.md)
Object.assign(VISU.lesson, { angles: "paralleles", rel: ["corde", "film"], fracmul: "rubans", stats: ["equilibre", "mediane"], quartiles: "mediane", angtri: ["coins", "batons"], fracadd: "parts", fracsimp: "parts", pct: ["cent", "pctsucc"], deccomp: "graduee", decarr: "graduee", symetries: "pliage", puiss: "echiquier", perim: "enclos", solides: "patron", volpave: "patron", echelle: "carte" });
// 06.12 (lot 4) : aire du parallélogramme (aire2 : 9e CO, 5e France) = découper et déplacer
VISU.lesson.aire2 = "decoupe";
// 06.12 (lot 4) : produit nul (eq2, eq2fact : 11e CO, 3e France)
Object.assign(VISU.lesson, { eq2: "produit", eq2fact: "produit" });
// 06.12 (lot 4) : cercle de Thalès (cercthales : 11e CO, 4e France), réciproque : l'équerre qui glisse
VISU.lesson.cercthales = "equerre";
// 06.12 (lot 4) : réciproque de Pythagore (pythrec : 11e CO, 4e France) : la charnière
VISU.lesson.pythrec = "charniere";
// 06.12 (lot 4) : dénombrer (denombr : 11e CO, Tle France) : les tenues en tableau
VISU.lesson.denombr = "tenues";
// 06.12 (lot 5) : aire de la pyramide (airepyr : 11e CO) : le triangle rectangle caché
VISU.lesson.airepyr = "apotheme";
// 06.12 (lot 5) : quadrilatères particuliers (quadri : 9e CO, 5e France) : ce sont les diagonales qui décident
VISU.lesson.quadri = "diagonales";
// 06.12 soir (lot 6) : polygones réguliers (polyreg : 10e CO) : les parts de pizza
VISU.lesson.polyreg = "pizza";
// 06.12 soir (lot 6) : aire latérale (airelat : 10e CO) : prisme et cylindre déroulés
VISU.lesson.airelat = "deroule";
// 06.12 soir (lot 6) : cercle et disque (cercle6 : 6e France) : le compas
VISU.lesson.cercle6 = "compas";
// 06.12 soir (lot 6) : hauteurs d'un triangle (hauteurs5 : 5e France) : une seule aire
VISU.lesson.hauteurs5 = "hauteurs";
// 06.12 soir (lot 6) : diagramme circulaire (statfreq : 5e France, MP) : des parts de 360°
VISU.lesson.statfreq = "camembert";
Object.defineProperty(VISU.lesson, "rac", { enumerable: true, configurable: true,
  get: () => (typeof state !== "undefined" && state && state.profile && +state.profile.grade >= 11 ? ["pommier", "prison"] : "prison") });
// lot 7 : angles inscrits hors programme en France
Object.defineProperty(VISU.lesson, "angles", { enumerable: true, configurable: true,
  get: () => (typeof state !== "undefined" && state && state.profile && state.profile.system === "FR" ? "paralleles" : ["paralleles", "inscrit"]) });
VISU.lesson.quartiles = ["mediane", "boite"];

// @paquet 14 — 3e–4e Collège : débit, rotation, dérivée (nbderive et tangente, 3e Collège, 03.12 soir)
Object.assign(VISU.lesson, { primitives: "debit", volrev: "revol", nbderive: ["deriv", "loupe"], tangente: "deriv", derivseconde: "convexe" });
// 04.12 (Collège 3e–4e, tools/visualisations.md n° 16 à 21) : limite (zoom), planche de Galton (binomiale ; normale : départ sur la cloche), rectangles de Riemann (integrale : choix Débit / Rectangles),
// multiplier par i (nombres complexes), matrice = transformation du plan, Bayes = carré unité découpé
Object.assign(VISU.lesson, { limites: "limite", limitinf: "limiteinf", binomiale: "galton", normale: "cloche", integrale: ["debit", "riemann"],
  cplxalg: "foisi", cplxtrig: "foisi", cplxeq: "foisi", matrices: "matrice", translin: "matrice", appllin: "matrice",
  condbayes: "bayes", bayes: "bayes" });
VISU.lesson.statdesc = "equilibre";
// 06.12 (lot 5) : taux de variation moyen (tauxvar : 3e Collège, 1re France) : la voiture fantôme
VISU.lesson.tauxvar = "fantome";
// 06.12 (lot 5) : probabilités, contraire et réunion (probaxiomes : 3e Collège, 2nde France) : le milieu compté deux fois
VISU.lesson.probaxiomes = "reunion";
// 06.12 soir (lot 6) : théorèmes de Rolle et de Lagrange (derivth : 3e Collège) : la tangente parallèle à la corde
VISU.lesson.derivth = "lagrange";
// 06.12 soir (lot 6) : équations différentielles (eqdiff : 4e Collège, Tle France) : le champ de directions
VISU.lesson.eqdiff = "champ";

// @paquet cos — CO seulement (9e–11e) : agrandissement (Thalès), pyramide, pente, disque, balance (03.12 soir) ; factorisation,
// système, Archimède, fréquence (04.12) ; arbre, homothétie, notation scientifique, tableau → courbe (04.12 après-midi ; fctlec
// n'a pas encore de leçon active : la visualisation y apparaîtra dès qu'elle en aura une)
Object.assign(VISU.lesson, { thales: ["ombre", "agrand"], simil: ["agrand", "homothetie"], agrand: "agrand", affine: "pente", pente: "pente", disque: "disque", eq1: "balance", eqverif: "balance",
  factor: "factor", sys2: ["systeme", "trains"], sysprob: ["trains", "systeme"], volcone: ["pyrcube", "archimede", "cone"], vol: ["tranches", "archimede"], proba: ["frequence", "arbre"], sci: ["sci", "unites"], tabval: "tableau", fctlec: "tableau" });
VISU.lesson.ensco = "ensembles";
// 09.12 (lot 8) : mettre un problème en équation (probeq : 9e–10e CO) : le modèle en barres
VISU.lesson.probeq = "barres";
// 09.12 (lot 8) : transformer une formule (formule : 11e CO) : éplucher l'oignon
VISU.lesson.formule = "oignon";
// 09.12 (lot 8) : vitesse (10e CO) : la pente du graphe distance-temps ; grandeurs quotients (gquot : 11e CO) : la pente de chaque matière
Object.assign(VISU.lesson, { vitesse: "horaire", gquot: "densite" });
// 05.12 soir : idées validées (disque : roue puis parts ; affine : taxi puis escalier)
Object.assign(VISU.lesson, { aire1: ["decoupe", "enclos"], prop: "propor", proptab: "propor", disque: ["roue", "disque"], rotation: "calque", affine: ["taxi", "pente"], pctvar: "pctsucc", diagr: "equilibre" });

// @paquet 12s — 04.12, Collège : Collège 1re–4e et MP (à partir de la 1re, jamais en 9e–11e) : parabole, cercle trigonométrique, vecteurs, réciproque, exponentielle contre linéaire,
// suite géométrique (serie : quarts seulement, ses défis demandent 1 + 1/2 + 1/4 + …), valeur absolue
Object.assign(VISU.lesson, { f2: "parabole", f2formes: "parabole", eq2disc: "parabole", trigcercle: "cercletrig", trigfn: "cercletrig", trigassoc: "cercletrig", vecteurs: "vecteurs",
  recip: "reciproque", recipaff: "reciproque", log: "expln", lnexp: "expln", expo: "expolin", croissance: "expolin", modexp: "expolin",
  suitegeom: ["moities", "toile"], serie: "quarts", absval: "distance", vabs: "distance" });
VISU.lesson.f2formes = ["parabole", "carre"];
// 05.12 (idée validée n° 13) : trigonométrie = l'échelle contre le mur (trigo : Collège 1re, MP ; pas au CO)
Object.assign(VISU.lesson, { trigo: "echelle" });
VISU.lesson.trigo = ["echelle", "trigsim"];
// 06.12 (lot 4) : inéquations (ineq : 1re Collège, MP, 2nde France) : multiplier par un négatif retourne la droite
VISU.lesson.ineq = "miroir";
// 06.12 (lot 4) : translation d'un graphe (transf : 1re Collège)
VISU.lesson.transf = "decale";
// 06.12 (lot 4) : valeurs exactes (trigexact : 1re Collège)
VISU.lesson.trigexact = "exactes";
// 09.12 (lot 8) : images et préimages (fimg : 1re Collège, MP) : une verticale, une horizontale
VISU.lesson.fimg = "images";
// 09.12 (lot 8) : domaine de définition (domaine : 1re Collège, MP) : la machine qui casse
VISU.lesson.domaine = "domaine";
// 09.12 (lot 8, existant vérifié contre les défis : droites 1,5x − 1 et −0,75x + 2, jamais (1 ; 3)–(4 ; 9), h = −2 ni −1/3) : équations de droites (droites : 2e Collège, MP) = escaliers de pente
VISU.lesson.droites = "pente";
// 09.12 (lot 8) : intersection de deux graphes (inter : 1re Collège, MP) ; équations rationnelles (eqrat : 2e Collège) : la solution parasite
Object.assign(VISU.lesson, { inter: "intersection", eqrat: "parasite" });
// 06.12 (lot 4) : droites remarquables (droitesrem : 1re Collège) : médianes et centre de gravité
VISU.lesson.droitesrem = "gravite";
// 10.12 (lot 9) : implication, réciproque, contraposée (implication : 1re Collège ; pas en France) : la patate dans la patate
VISU.lesson.implication = "patates";
// 10.12 (lot 9) : équations irrationnelles (eqirr : 1re Collège ; pas en France) : élever au carré réveille la branche cachée
VISU.lesson.eqirr = "branche";
// 10.12 (lot 9) : équations impossibles ou indéterminées (eqspec : 1re Collège ; pas en France) : chaque membre est une droite
VISU.lesson.eqspec = "membres";
// 06.12 (lot 5) : inéquations du 2e degré (ineq2 : 1re Collège, 1re France) : le signe de la parabole
VISU.lesson.ineq2 = "signe";
// 06.12 (lot 5) : théorèmes d'Euclide et de la hauteur (euclide : 1re Collège), en aires
VISU.lesson.euclide = "hauteur";
// 06.12 (lot 5) : systèmes d'inéquations (sysineq : 1re Collège) : deux zones et leur partie commune
VISU.lesson.sysineq = "zones";
// 06.12 (lot 5) : graphe d'une fonction ou non (graphefct : 1re Collège) : la règle verticale
VISU.lesson.graphefct = "verticale";
// 06.12 (lot 5) : équations trigonométriques (trigeq : 2e Collège, MP) : une hauteur, deux points, et ça recommence
VISU.lesson.trigeq = "horizontale";
// 06.12 (lot 5) : fonctions racine et inverse (racinv : 1re Collège, 2nde France) : le rectangle qui garde son aire
VISU.lesson.racinv = "hyperbole";
// 06.12 soir (lot 6, « déjà couverts », vérifiés contre les défis) : composer des fonctions (compo : 2e Collège, Tle France) = tuyaux
// à la suite ; résoudre graphiquement (ineqgraph : 2e Collège) = signe de la parabole (zéros −2 et 3, −1 et 4, 2 : jamais −2 et 2
// ni −1 et 3 des défis). Écartés : homog (decale n'a pas la fonction inverse), asymptotes (limite affiche y = 2, réponse d'un défi).
Object.assign(VISU.lesson, { compo: "tuyaux", ineqgraph: "signe" });
// 06.12 soir (lot 6) : équation du cercle et distance (cercle, cart : 2e Collège, 2nde et 1re France) : Pythagore du point qui tourne
Object.assign(VISU.lesson, { cercle: "pythcercle", cart: "pythcercle" });
// 06.12 soir (lot 6) : triangle quelconque (triaire, sinlaw : 2e Collège, MP) : la charnière
Object.assign(VISU.lesson, { triaire: "kashi", sinlaw: "kashi" });
// 06.12 soir (lot 6) : injection, bijection (bijection : 2e Collège) : la règle horizontale
VISU.lesson.bijection = "regleh";

// @paquet frx — 06.12 (lot 4, élargissement à la France) : visualisations EXISTANTES branchées sur les leçons françaises
// équivalentes (leçons actives de la classe française : tests/_trous_visu.html, sonde non commitée). Le paquet « cos » (tables
// ci-dessus : CO 9e–11e) n'est jamais chargé en France ; « frx » ne l'est qu'en France. Les pages de test chargent tout : chaque
// entrée est un accesseur qui rend la table française pour un profil français et la valeur suisse sinon (séparation dans les
// deux sens). Textes : CHF → €, milliers, « · » → « × » par la localisation de la leçon (frDom, app.js) ; notation propre
// (échelle 1/n) : frP() dans la visualisation. Valeur = fonction de la classe (6e = 6 … 3e = 9) quand le programme diffère :
// pas d'aire du disque en 6e, pas de boule avant la 3e, arbre (deux épreuves) en 3e seulement. Écartés : factor (trinôme en
// tuiles, hors programme du collège), affine (leçon écrite en 3e, sans « Manipule »), probarbre (l'arbre donnerait les réponses
// des défis : même urne), aireint (aire signée, pas des rectangles), proba6 (sac de boules, pas de fréquences en 6e).
(() => {
  const FRV = { thales: ["ombre", "agrand"], simil: ["agrand", "homothetie"], agrand: "agrand", rotation: "calque", pctvar: "pctsucc", tabval: "tableau",
    sci: ["sci", "unites"], volcone: (g) => (g >= 9 ? ["pyrcube", "archimede"] : "pyrcube"), diagr: "equilibre", vol: "tranches", eq1: "balance", eqverif: "balance",
    proba: (g) => (g >= 9 ? ["frequence", "arbre"] : "frequence"), prop: "propor", proptab: "propor", aire1: ["decoupe", "enclos"],
    disque: (g) => (g >= 7 ? ["roue", "disque"] : "roue"), echelle6: "carte",
    // autres entrées de « cos » : aucune visualisation en France (comme dans la version publiée, où « cos » n'est pas chargé)
    factor: null, affine: null, pente: null, sys2: null, sysprob: null, fctlec: null };
  for (const [id, v] of Object.entries(FRV)) {
    const d = Object.getOwnPropertyDescriptor(VISU.lesson, id), ch = () => (d ? (d.get ? d.get() : d.value) : undefined);
    Object.defineProperty(VISU.lesson, id, { enumerable: true, configurable: true,
      get: () => { const p = typeof state !== "undefined" && state && state.profile; return p && p.system === "FR" ? (typeof v === "function" ? v(+p.grade) : v) : ch(); } });
  }
})();

// @paquet v — 04.12 : code des animations, chargé à la demande (VISU.load) ; jamais avant le premier écran.
// Outils communs : VISU._h.
VISU._h = (() => {
  const nb = (v, d = 2) => String(+(+v).toFixed(d)).replace(".", ",").replace("-", "−");
  const T = (x, y, s, a = "middle", sz = 11, cls = "f-txt") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
  const L = (x1, y1, x2, y2, cls = "f-line", w = 1.5, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const P = (pts) => pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  const calme = () => { try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } };

  // Commandes communes : ▶ / pause (sauf mouvement réduit) et curseur. o = { lab, min, max, step, val, unit, dur (s pour tout le parcours) }.
  const ctlHtml = (o) => `<div class="vz-ctl">${calme() ? "" : `<button type="button" class="vz-play" aria-label="Lancer l'animation">▶</button>`}
    <label class="vz-range"><span class="small muted">${o.lab}</span><input type="range" min="${o.min}" max="${o.max}" step="${o.step}" value="${o.val}" aria-label="${o.lab}"></label></div>`;
  // Animation : la valeur avance de min à max en dur secondes ; s'arrête au bout, ou si la boîte quitte l'écran.
  const anime = (box, o, get, set) => {
    const btn = box.querySelector(".vz-play"), rg = box.querySelector(".vz-ctl input");
    let on = false, last = 0, cur = 0; // cur : valeur continue ; on affiche la valeur arrondie au pas (o.pas)
    const snap = (v) => Math.round(v / o.pas) * o.pas;
    const stop = () => { on = false; if (btn) { btn.textContent = "▶"; btn.setAttribute("aria-label", "Lancer l'animation"); } };
    const tick = (now) => {
      if (!on) return;
      if (!box.isConnected) { stop(); return; }
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      cur += (dt * (o.max - o.min)) / o.dur;
      if (cur >= o.max) { set(o.max); stop(); return; }
      set(+snap(cur).toFixed(6)); requestAnimationFrame(tick);
    };
    if (btn) btn.onclick = () => {
      if (on) { stop(); return; }
      if (get() >= o.max - 1e-9) set(o.min);
      cur = get(); on = true; last = 0; btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Mettre en pause"); requestAnimationFrame(tick);
    };
    rg.addEventListener("input", () => { stop(); set(+rg.value); });
    return { stop };
  };
  return { nb, T, L, P, calme, ctlHtml, anime };
})();


// ---------- 3. Identités remarquables, 4. Pythagore (leçons : paquet « 11 », CO 9e–11e et au-delà ; 01.12) ----------
// Programme de l'enseignant (30.11 soir) : « visualisation identités remarquables (rectangles animés) puis Pythagore (carrés) ».
// Toujours a = 5, b = 2 (identités) et des triangles 3-4-5 / 2-5 (Pythagore) : jamais les valeurs d'un défi.
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  const cl = (v) => Math.max(0, Math.min(1, v));
  const R = (X, Y, x0, y0, x1, y1, cls, op = 1) => `<rect x="${X(x0).toFixed(1)}" y="${Y(y1).toFixed(1)}" width="${(X(x1) - X(x0)).toFixed(1)}" height="${(Y(y0) - Y(y1)).toFixed(1)}" class="${cls}"${op < 1 ? ` opacity="${op.toFixed(2)}"` : ""}/>`;
  const seg = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((b) => (b.onclick = () => { box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); cb(b.dataset.m); }));

  // ---------- 4. Pythagore : les quatre triangles glissent, la place libre passe de c² à a² + b² ----------
  const pyth = (box) => {
    const FORMES = { t34: [3, 4], t25: [2, 5] };
    const st = { p: calme() ? 100 : 0, m: "t34" };
    box.innerHTML = `<p class="vz-sens">Même grand carré, mêmes quatre triangles : la place libre garde la même aire.</p>
      <div class="seg vz-mode" role="group" aria-label="triangle"><button type="button" data-m="t34" aria-pressed="true">a = 3, b = 4</button><button type="button" data-m="t25" aria-pressed="false">a = 2, b = 5</button></div>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="quatre triangles rectangles déplacés dans un carré de côté a + b"></svg>
      ${ctlHtml({ lab: "Déplacement des triangles (%)", min: 0, max: 100, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const draw = () => {
      const [a, b] = FORMES[st.m], s = a + b, u = 182 / s, X = (x) => 69 + x * u, Y = (y) => 210 - y * u, p = st.p / 100;
      const k1 = cl(p * 3), k3 = cl(p * 3 - 1), k4 = cl(p * 3 - 2);
      // triangles : T1 coin (0,0) → monte de a ; T2 reste ; T3 coin (s,s) → gauche de b ; T4 coin (0,s) → (a, −b)
      const tri = (pts, dx, dy) => `<polygon points="${P(pts.map(([x, y]) => [X(x + dx), Y(y + dy)]))}" class="vz-tri"/>`;
      let g = R(X, Y, 0, 0, s, s, "vz-cadre");
      // place libre au départ (carré c² incliné) puis à l'arrivée (a² et b²), en fondu
      const f0 = 1 - cl(p * 1.5), f1 = cl(p * 3 - 2);
      if (f0 > 0) g += `<polygon points="${P([[a, 0], [s, a], [b, s], [0, b]].map(([x, y]) => [X(x), Y(y)]))}" class="vz-c" opacity="${f0.toFixed(2)}"/>` + T(X(s / 2), Y(s / 2) + 5, "c²", "middle", 15, "f-txt vz-lab");
      if (f1 > 0) g += R(X, Y, 0, 0, a, a, "vz-a", f1) + R(X, Y, a, a, s, s, "vz-b", f1) + (f1 > 0.7 ? T(X(a / 2), Y(a / 2) + 5, "a²", "middle", 14, "f-txt vz-lab") + T(X(a + b / 2), Y(a + b / 2) + 5, "b²", "middle", 14, "f-txt vz-lab") : "");
      g += tri([[a, 0], [s, 0], [s, a]], 0, 0) + tri([[0, 0], [a, 0], [0, b]], 0, a * k1) + tri([[s, a], [s, s], [b, s]], -b * k3, 0) + tri([[b, s], [0, s], [0, b]], a * k4, -b * k4);
      if (f0 > 0.5) g += T(X(a / 2), Y(0) + 14, "a", "middle", 11) + T(X(a + b / 2), Y(0) + 14, "b", "middle", 11) + T((X(a) + X(s)) / 2 + 8, (Y(0) + Y(a)) / 2 + 4, "c", "start", 12, "f-txt vz-lab");
      else g += T(X(a / 2), Y(0) + 14, "a", "middle", 11) + T(X(a + b / 2), Y(0) + 14, "b", "middle", 11);
      svg.innerHTML = g;
      const c2 = a * a + b * b, c = Math.sqrt(c2);
      out.innerHTML = `<div>grand carré : côté a + b = ${s}, aire ${s * s} ; quatre triangles : 4 · ${a} · ${b} ÷ 2 = ${2 * a * b}</div>`
        + `<div>place libre : ${s * s} − ${2 * a * b} = <b>${c2}</b>${p <= 0 ? " = c² (le carré incliné)" : p >= 1 ? ` = a² + b² = ${a * a} + ${b * b}` : " (elle change de forme, pas d'aire)"}</div>`
        + (p >= 1 ? `<div><b class="vz-v">c² = a² + b²</b> : c² = ${c2}, c = ${Number.isInteger(c) ? c : "√" + c2 + " ≈ " + nb(c, 2)}</div>` : "");
      if (+rg.value !== st.p) rg.value = st.p;
    };
    const set = (v) => { st.p = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
    seg(box, ".vz-mode", (m) => { st.m = m; set(calme() ? 100 : 0); });
    draw(); anime(box, { min: 0, max: 100, dur: 6, pas: 1 }, () => st.p, set);
    const ctl = { st, set, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), kind: "pyth" }; box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { pyth }); // 05.12 : idrem = identites (fin du fichier)
})();

// ---------- 14 — débit, rotation et dérivée (3e–4e Collège ; dérivée : nbderive et tangente, 3e Collège, 03.12 soir)
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  // ---------- 1. Débit → intégrale ----------
  const debit = (box) => {
    const a = 2, b = 0.5, TM = 8, d = (t) => a + b * t, V = (t) => a * t + (b * t * t) / 2, CAP = 40;
    const st = { t: calme() ? 4 : 0 };
    // Repère du débit (haut) et du volume (bas) : même échelle des t, pour lire les deux à la même verticale.
    const X = (t) => 34 + t * 23.5, Yd = (v) => 166 - v * 20, Yv = (v) => 330 - v * 3.4;
    const cx0 = 240, cx1 = 298, cy0 = 54, cy1 = 166, /* 06.12 (enseignant, film) : cuve décalée à gauche, le « 0 » des graduations 10–40 était rogné au bord droit */ Yc = (v) => cy1 - (v / CAP) * (cy1 - cy0);
    box.innerHTML = `<p class="vz-sens">L'aire sous le débit, c'est le volume.</p><svg class="fig vz-fig" viewBox="0 0 320 352" role="img" aria-label="débit d'un robinet, aire sous la courbe et volume dans la cuve"></svg>
      ${ctlHtml({ lab: "Temps t (min)", min: 0, max: TM, step: 0.1, val: st.t })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const draw = () => {
      const t = st.t, dt = d(t), vt = V(t);
      let g = "";
      // grilles et axes du débit
      for (let k = 0; k <= TM; k++) g += L(X(k), Yd(0), X(k), Yd(7), "f-grid", 0.6);
      for (let k = 0; k <= 7; k++) g += L(X(0), Yd(k), X(TM), Yd(k), "f-grid", 0.6);
      g += L(X(0), Yd(0), X(TM) + 4, Yd(0)) + L(X(0), Yd(0), X(0), Yd(7) - 4);
      for (let k = 0; k <= TM; k += 2) g += T(X(k), Yd(0) + 13, k);
      for (let k = 2; k <= 6; k += 2) g += T(X(0) - 5, Yd(k) + 4, k, "end");
      g += T(X(0) + 4, 14, "débit d (L/min)", "start", 11, "f-txt vz-lab");
      // trapèze : aire de 0 à t (coordonnées du repère dans data-pts, pour les tests)
      if (t > 0) g += `<polygon class="f-fill2 vz-trap" data-pts="0,0 0,${a} ${t},${dt} ${t},0" points="${P([[X(0), Yd(0)], [X(0), Yd(a)], [X(t), Yd(dt)], [X(t), Yd(0)]])}"/>`;
      if (t > 1.2) g += T((X(0) + X(t)) / 2, Yd(0) - 10, "aire = " + nb(vt, 1), "middle", 11, "f-txt f-blue");
      // le graphe du débit se dessine jusqu'à t
      g += L(X(0), Yd(a), X(t), Yd(dt), "f-accent", 2.6);
      g += `<circle cx="${X(t)}" cy="${Yd(dt)}" r="4" class="f-dot"/>`;
      g += L(X(t), Yd(dt), X(t), Yv(0), "f-grid", 1.2, "3 3");
      // cuve, graduations, robinet et filet d'eau (épaisseur = débit)
      g += `<rect x="${cx0}" y="${Yc(vt).toFixed(1)}" width="${cx1 - cx0}" height="${(cy1 - Yc(vt)).toFixed(1)}" class="vz-eau"/>`;
      g += `<path d="M${cx0} ${cy0 - 6} V${cy1} H${cx1} V${cy0 - 6}" class="f-line" stroke-width="2" fill="none"/>`;
      for (let k = 10; k <= CAP; k += 10) g += L(cx1 - 8, Yc(k), cx1, Yc(k), "f-line", 1) + T(cx1 + 2, Yc(k) + 4, k, "start", 9);
      g += T((cx0 + cx1) / 2, cy1 + 14, "cuve (L)", "middle", 10);
      g += `<path d="M316 18 H282 V30" class="f-line" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      if (t < TM) g += `<rect x="${(282 - dt * 0.7).toFixed(1)}" y="33" width="${(dt * 1.4).toFixed(1)}" height="${(Yc(vt) - 33).toFixed(1)}" class="vz-filet"/>`;
      // volume V(t) : la primitive se trace au fur et à mesure
      for (let k = 0; k <= TM; k++) g += L(X(k), Yv(0), X(k), Yv(35), "f-grid", 0.6);
      for (let k = 0; k <= 30; k += 10) g += L(X(0), Yv(k), X(TM), Yv(k), "f-grid", 0.6) + (k ? T(X(0) - 5, Yv(k) + 4, k, "end") : "");
      g += L(X(0), Yv(0), X(TM) + 4, Yv(0)) + L(X(0), Yv(0), X(0), Yv(35) - 4);
      for (let k = 0; k <= TM; k += 2) g += T(X(k), Yv(0) + 13, k);
      g += T(X(TM) + 2, Yv(0) - 4, "t", "end", 11, "f-txt vz-lab") + T(X(TM) + 2, Yd(0) - 4, "t", "end", 11, "f-txt vz-lab");
      g += T(X(0) + 4, Yv(35) + 2, "volume V (L)", "start", 11, "f-txt vz-lab");
      const pts = []; for (let i = 0; i <= 40; i++) { const s = (t * i) / 40; pts.push([X(s), Yv(V(s))]); }
      if (t > 0) g += `<polyline points="${P(pts)}" class="f-line vz-prim" fill="none" stroke-width="2.4"/>`;
      g += `<circle cx="${X(t)}" cy="${Yv(vt)}" r="4" class="f-dot"/>`;
      svg.innerHTML = g;
      out.innerHTML = `<div>t = <b>${nb(t)}</b> min · débit d(${nb(t)}) = <b>${nb(dt)}</b> L/min</div>
        <div>aire du trapèze = (${nb(a)} + ${nb(dt)}) ÷ 2 · ${nb(t)} ${Math.abs(vt - +vt.toFixed(2)) < 1e-9 ? "=" : "≈"} <b class="vz-v">${nb(vt)}</b> → V(${nb(t)}) = <b>${nb(vt)} L</b> dans la cuve</div>
        ${t >= TM - 1e-9 ? `<div class="small vz-fin">La courbe du bas monte de plus en plus vite : sa pente à chaque instant, c'est le débit. V est une primitive de d : on l'obtient en accumulant l'aire sous d.</div>` : `<div class="small muted">la courbe du bas : V(t), le volume accumulé depuis t = 0</div>`}`;
      if (+rg.value !== +t.toFixed(1)) rg.value = t;
    };
    const set = (v) => { st.t = Math.max(0, Math.min(TM, +v)); draw(); };
    draw(); anime(box, { min: 0, max: TM, dur: 7, pas: 0.1 }, () => st.t, set);
    const ctl = { st, set, d, V, kind: "debit" }; box.__visu = ctl; return ctl;
  };

  // ---------- 2. Rotation → cylindre, cône ----------
  const revol = (box) => {
    const H = 4, MODES = { cyl: { f: () => 2, lab: "f(x) = 2", nom: "cylindre" }, cone: { f: (x) => x / 2, lab: "f(x) = x ÷ 2", nom: "cône" } };
    const st = { a: calme() ? 270 : 0, m: "cyl", disks: false, n: 4 };
    const s = 38, k = 0.34, X = (x) => 46 + x * s, Y0 = 112; // axe des x à mi-hauteur ; ellipses : demi-axe horizontal k·f
    // point du profil (x, f) tourné de l'angle φ autour de l'axe des x, vu un peu de côté
    const Q = (x, r, ph) => { const p = (ph * Math.PI) / 180; return [X(x) - k * s * r * Math.sin(p), Y0 - s * r * Math.cos(p)]; };
    const arc = (x, r, p0, p1, cls, w, dash) => { if (p1 <= p0 || r <= 0) return ""; const pts = []; for (let p = p0; p < p1; p += 5) pts.push(Q(x, r, p)); pts.push(Q(x, r, p1));
      return `<polyline points="${P(pts)}" class="${cls}" fill="none" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`; };
    box.innerHTML = `<p class="vz-sens">Le graphe tourne autour de l'axe des x : il dessine un solide.</p>
      <div class="seg vz-mode" role="group" aria-label="fonction"><button type="button" data-m="cyl" aria-pressed="true">f(x) = 2</button><button type="button" data-m="cone" aria-pressed="false">f(x) = x ÷ 2</button></div>
      <svg class="fig vz-fig" viewBox="0 0 320 228" role="img" aria-label="rotation du graphe de f autour de l'axe des x"></svg>
      ${ctlHtml({ lab: "Angle de rotation (°)", min: 0, max: 360, step: 5, val: st.a })}
      <label class="vz-chk"><input type="checkbox" class="vz-disks"> voir les disques</label>
      <div class="vz-nd" hidden>${'<div class="act-stepper"><button type="button" data-n="-1" aria-label="moins de disques">−</button><b class="vz-n"></b><button type="button" data-n="1" aria-label="plus de disques">+</button></div>'}</div>
      <div class="vz-out"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const draw = () => {
      const M = MODES[st.m], f = M.f, a = st.a, r = f(H);
      let g = L(X(-0.6), Y0, X(H + 1.6), Y0, "f-line", 1.4) + `<path d="M${X(H + 1.6)} ${Y0} l-7 -4 v8 z" class="f-txt"/>` + T(X(H + 1.6), Y0 + 16, "x", "end", 12, "f-txt vz-lab");
      // surface balayée : bandes entre deux génératrices voisines (de 0 à l'angle a)
      const NX = st.m === "cyl" ? 1 : 8;
      if (!st.disks) for (let p = 0; p < a; p += 10) { const p1 = Math.min(a, p + 10);
        for (let i = 0; i < NX; i++) { const x0 = (H * i) / NX, x1 = (H * (i + 1)) / NX; g += `<polygon points="${P([Q(x0, f(x0), p), Q(x1, f(x1), p), Q(x1, f(x1), p1), Q(x0, f(x0), p1)])}" class="vz-surf"/>`; } }
      // cercles décrits par les extrémités (devant en trait plein, derrière en pointillés)
      const cerc = (x) => { const rr = f(x); return arc(x, rr, 0, Math.min(a, 180), "vz-cercle", 1.6) + arc(x, rr, 180, Math.max(180, a), "vz-cercle", 1.3, x < H ? "4 3" : ""); };
      if (st.disks) {
        const n = st.n, dx = H / n; let v = 0;
        for (let i = 0; i < n; i++) { const x0 = i * dx, x1 = x0 + dx, rr = f(x0 + dx / 2); v += rr * rr * dx;
          g += `<polygon points="${P([Q(x0, rr, 0), Q(x1, rr, 0), Q(x1, rr, 180), Q(x0, rr, 180)])}" class="vz-disque"/>` + arc(x0, rr, 0, 180, "vz-cercle", 1.2);
          g += `<ellipse cx="${X(x1)}" cy="${Y0}" rx="${(k * s * rr).toFixed(1)}" ry="${(s * rr).toFixed(1)}" class="vz-disque vz-face"/>`; }
        st.somme = v;
      } else { g += cerc(H); if (st.m === "cyl") g += cerc(0); }
      // génératrices tous les 45° (déjà balayées), puis le profil qui tourne
      if (!st.disks) for (let p = 45; p < a; p += 45) g += `<polyline points="${P([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => Q((H * i) / 8, f((H * i) / 8), p)))}" class="vz-gen" fill="none"/>`;
      g += `<polyline points="${P([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => Q((H * i) / 8, f((H * i) / 8), 0)))}" class="f-line" fill="none" stroke-width="2"/>`;
      g += `<polyline points="${P([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => Q((H * i) / 8, f((H * i) / 8), a)))}" class="f-accent vz-profil" fill="none" stroke-width="3"/>`;
      if (st.m === "cyl") g += L(...Q(0, 0, 0), ...Q(0, f(0), a), "f-accent", 2) + L(...Q(H, 0, 0), ...Q(H, r, a), "f-accent", 2);
      else g += L(...Q(H, 0, 0), ...Q(H, r, a), "f-accent", 2);
      // cotes : h sous l'axe, r à droite
      g += T(X(H / 2), 222, "h = " + H, "middle", 11) + L(X(0), 210, X(H), 210, "f-grid", 1.2) + L(X(0), 205, X(0), 215, "f-grid", 1.2) + L(X(H), 205, X(H), 215, "f-grid", 1.2);
      g += L(X(H) + 26, Y0, X(H) + 26, Y0 - s * r, "f-grid", 1.2) + T(X(H) + 30, Y0 - (s * r) / 2 + 4, "r = " + nb(r), "start", 11);
      g += T(X(0) - 2, 16, M.lab + (st.m === "cyl" ? "" : " : à x = " + H + ", f = " + nb(r)), "start", 11, "f-txt vz-lab");
      svg.innerHTML = g;
      const cyl = st.m === "cyl", Vex = cyl ? 4 * H : (H ** 3) / 12; /* V ÷ π */
      out.innerHTML = `<div>angle : <b>${a}°</b>${a >= 360 ? ` · un tour complet : un <b>${M.nom}</b>` : ""}</div>`
        + (cyl ? `<div>V = π r² h = π · 2² · ${H} = <b>${nb(Vex)}π</b> ≈ ${nb(Math.PI * Vex)}</div><div>V = π ∫₀⁴ f(x)² dx = π ∫₀⁴ 2² dx = π · 4 · ${H} = ${nb(Vex)}π</div>`
          : `<div>V = π ∫₀⁴ (x ÷ 2)² dx = π ∫₀⁴ x²/4 dx = π · 4³/12 = <b>16π/3</b> ≈ ${nb(Math.PI * Vex)}</div><div class="small">le tiers du cylindre de même rayon et de même hauteur (16π) : V = (1/3) π r² h</div>`)
        + (st.disks ? `<div class="small vz-somme">${st.n} disques d'épaisseur ${nb(H / st.n)} : π · somme des f(xᵢ)² · ${nb(H / st.n)} = <b>${nb(st.somme, 3)}π</b>${Math.abs(st.somme - Vex) < 1e-9 ? " (exact : tous les disques ont le rayon 2)" : " ≈ " + nb(Vex, 3) + "π avec plus de disques"}</div>` : `<div class="small muted">chaque tranche fine est un disque d'aire π f(x)² : V = π ∫ f(x)² dx</div>`);
      box.querySelector(".vz-n").textContent = st.n + " disques";
      if (+rg.value !== a) rg.value = a;
    };
    const set = (v) => { st.a = Math.max(0, Math.min(360, Math.round(+v))); draw(); };
    box.querySelectorAll(".vz-mode button").forEach((b) => (b.onclick = () => { st.m = b.dataset.m; box.querySelectorAll(".vz-mode button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
    box.querySelector(".vz-disks").onchange = (e) => { st.disks = e.target.checked; box.querySelector(".vz-nd").hidden = !st.disks; draw(); };
    box.querySelectorAll(".vz-nd button").forEach((b) => (b.onclick = () => { st.n = Math.max(2, Math.min(32, +b.dataset.n > 0 ? st.n * 2 : st.n / 2)); draw(); }));
    draw(); anime(box, { min: 0, max: 360, dur: 5, pas: 1 }, () => st.a, set);
    const ctl = { st, set, mode: (m) => { box.querySelector('.vz-mode button[data-m="' + m + '"]').click(); }, kind: "revol" }; box.__visu = ctl; return ctl;
  };

  // ---------- 8. Dérivée : la sécante entre a et a + h devient la tangente quand h tend vers 0 (03.12 soir) ----------
  // f(x) = 0,5x² en a = 1,5 ou a = −1 (pente de la sécante a + h ÷ 2, de la tangente a) : jamais les valeurs des défis.
  const deriv = (box) => {
    const f = (x) => 0.5 * x * x, MO = { p: 1.5, n: -1 };
    const st = { s: calme() ? 100 : 0, m: "p" };
    const hOf = (s) => { const x = 2 * Math.pow(10, (-3 * s) / 100), e = Math.pow(10, Math.floor(Math.log10(x)) - 1); return +(Math.round(x / e) * e).toFixed(6); }; // 2 chiffres significatifs, h affiché exact ; // s = 0 → h = 2 ; s = 100 → h = 0,002 (affiché « h → 0 »)
    box.innerHTML = `<p class="vz-sens">Rapproche B de A : la sécante (AB) devient la tangente, sa pente devient le nombre dérivé.</p>
      <div class="seg vz-mode" role="group" aria-label="point A">${Object.entries(MO).map(([k, a], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">a = ${nb(a)}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 268" role="img" aria-label="sécante à la parabole qui devient la tangente"></svg>
      ${ctlHtml({ lab: "Rapprocher B de A (h → 0)", min: 0, max: 100, step: 1, val: st.s })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const u = 28, X = (x) => 160 + (x - 0.8) * u, Y = (y) => 254 - (y + 1) * u, x0 = -4.4, x1 = 5.2, y0 = -1, y1 = 8;
    // droite de pente m passant par (xa, ya), coupée au cadre du repère
    const droite = (xa, ya, m, cls, w, dash) => {
      let pts = [[x0, ya + m * (x0 - xa)], [x1, ya + m * (x1 - xa)]];
      if (Math.abs(m) > 1e-12) pts = pts.map(([x, y]) => (y > y1 ? [xa + (y1 - ya) / m, y1] : y < y0 ? [xa + (y0 - ya) / m, y0] : [x, y]));
      return L(X(pts[0][0]), Y(pts[0][1]), X(pts[1][0]), Y(pts[1][1]), cls, w, dash);
    };
    const ctl = { st, kind: "deriv", f, hOf };
    const draw = () => {
      const a = MO[st.m], h = hOf(st.s), fa = f(a), fb = f(a + h), m = (fb - fa) / h, fin = st.s >= 100;
      let g = "";
      for (let i = -4; i <= 5; i++) g += L(X(i), Y(y0), X(i), Y(y1), "f-grid", 0.6);
      for (let j = y0; j <= y1; j++) g += L(X(x0), Y(j), X(x1), Y(j), "f-grid", 0.6);
      g += L(X(x0), Y(0), X(x1), Y(0), "f-line", 1.2) + L(X(0), Y(y0), X(0), Y(y1), "f-line", 1.2) + T(X(1), Y(0) + 13, "1", "middle", 10) + T(X(0) - 4, Y(1) + 4, "1", "end", 10);
      const cb = []; for (let x = -4; x <= 4 + 1e-9; x += 0.1) cb.push([X(x), Y(f(x))]);
      g += `<polyline points="${P(cb)}" class="f-line" fill="none" stroke-width="2"/>` + T(X(5.1), Y(1.5), "f(x) = 0,5x²", "end", 11, "f-txt vz-lab");
      if (fin) g += droite(a, fa, a, "f-blue", 2.4);
      else g += `<g class="vz-sec" data-m="${((Y(fa) - Y(fb)) / (X(a + h) - X(a))).toFixed(9)}">` + droite(a, fa, m, "f-accent", 2.2) + `</g>`;
      // petit triangle de pente sur la sécante : de A, +h en x et +(f(a + h) − f(a)) en y
      if (!fin && h > 0.6) g += L(X(a), Y(fa), X(a + h), Y(fa), "f-blue", 1.4, "4 3") + L(X(a + h), Y(fa), X(a + h), Y(fb), "f-blue", 1.4, "4 3") + T((X(a) + X(a + h)) / 2, Y(fa) + 13, "h", "middle", 11, "f-txt f-blue");
      g += `<circle cx="${X(a).toFixed(1)}" cy="${Y(fa).toFixed(1)}" r="4.5" class="f-dot"/>` + T(X(a) - 6, Y(fa) - 6, "A", "end", 12, "f-txt vz-lab");
      if (!fin) g += `<circle cx="${X(a + h).toFixed(1)}" cy="${Y(fb).toFixed(1)}" r="4" class="f-dot"/>` + (h > 0.3 ? T(X(a + h) + 6, Y(fb) + 4, "B", "start", 12, "f-txt vz-lab") : "");
      svg.innerHTML = g;
      const hs = nb(h, 4);
      out.innerHTML = `<div>A(${nb(a)} ; ${nb(fa, 3)}) ; ${fin ? "h → 0" : `h = <b class="vz-h">${hs}</b>`}</div>`
        + (fin ? `<div>B est collé à A : la sécante est devenue la <b>tangente</b> en A</div><div><b class="vz-v">pente de la tangente = f'(${nb(a)}) = <span class="vz-m">${nb(a)}</span></b></div>`
          : `<div>pente de la sécante (AB) : (f(${nb(a)} + h) − f(${nb(a)})) ÷ h = <b class="vz-m">${nb(m, 6)}</b></div><div class="small muted">h diminue : la pente s'approche d'un nombre…</div>`);
      if (+rg.value !== st.s) rg.value = st.s;
    };
    const set = (v) => { st.s = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
    box.querySelectorAll(".vz-mode button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); st.m = bt.dataset.m; set(calme() ? 100 : 0); }));
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 100, dur: 7, pas: 1 }, () => st.s, set);
    box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { debit, revol, deriv });
})();

// ---------- cos — 03.12 soir : visualisations du CO seulement (9e–11e) : agrandissement (Thalès), pyramide = ⅓ du cube, pente d'une droite, aire du disque, équation = balance
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  // ---------- 5. Agrandissement : longueurs × k, aires × k², volumes × k³ ----------
  // Triangle ABC (AB = 5, AC = 3, BC = 4, aire 6) agrandi depuis A (configuration de Thalès) ; pavé 2 × 1 × 1 (volume 2)
  // agrandi depuis un coin ; pour k entier, le pavé agrandi est quadrillé : on y compte k³ petits pavés.
  const agrand = (box) => {
    const A = [0, 0], B = [5, 0], C = [1.8, 2.4], AIRE = 6, PV = [2, 1, 1], VOL = 2;
    const st = { k: calme() ? 2 : 0.5 };
    box.innerHTML = `<p class="vz-sens">Agrandir de k : les longueurs sont multipliées par k, les aires par k², les volumes par k³.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 300" role="img" aria-label="triangle et pavé agrandis du facteur k"></svg>
      ${ctlHtml({ lab: "Facteur k", min: 0.5, max: 2.5, step: 0.1, val: st.k })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const u = 18, X = (x) => 40 + x * u, Y = (y) => 128 - y * u;
    const v = 26, ox = 40, oy = 290, pr = (x, y, z) => [ox + (x + z * 0.45) * v, oy - (y + z * 0.32) * v];
    const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const ctl = { st, kind: "agrand", tri: (k) => [A, [B[0] * k, 0], [C[0] * k, C[1] * k]], AIRE, VOL };
    const pave = (a, b, c, cls, op, grille) => {
      const f = (pts) => `<polygon points="${P(pts.map((q) => pr(...q)))}" class="${cls}"${op < 1 ? ` opacity="${op}"` : ""}/>`;
      let g = f([[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0]]) + f([[0, b, 0], [a, b, 0], [a, b, c], [0, b, c]]) + f([[a, 0, 0], [a, 0, c], [a, b, c], [a, b, 0]]);
      if (grille) { // k entier : traits de découpe des faces visibles (k³ petits pavés 2 × 1 × 1)
        const n = grille, ln = (p, q) => { const [x1, y1] = pr(...p), [x2, y2] = pr(...q); return L(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), "f-grid", 0.9); };
        for (let i = 1; i < n; i++) {
          const x = (a * i) / n, y = (b * i) / n, z = (c * i) / n;
          g += ln([x, 0, 0], [x, b, 0]) + ln([x, b, 0], [x, b, c]) + ln([0, y, 0], [a, y, 0]) + ln([a, y, 0], [a, y, c]) + ln([0, b, z], [a, b, z]) + ln([a, 0, z], [a, b, z]);
        }
      }
      return g;
    };
    const draw = () => {
      const k = st.k, t0 = ctl.tri(1), t1 = ctl.tri(k), sc = (t) => t.map(([x, y]) => [X(x), Y(y)]);
      let g = `<polygon points="${P(sc(t1))}" class="vz-ab vz-k" data-pts="${t1.map((p) => p.join(",")).join(" ")}"/>`
        + `<polygon points="${P(sc(t0))}" class="vz-a vz-1"/>`;
      g += T(X(0) - 6, Y(0) + 4, "A", "end", 11) + T(X(5) + 2, Y(0) + 13, "B", "middle", 11) + T(X(1.8) - 4, Y(2.4) - 3, "C", "end", 11);
      if (Math.abs(k - 1) > 0.05) g += T(X(5 * k) + 3, Y(0) + 13, "B'", "start", 11, "f-txt vz-lab") + T(X(1.8 * k) + 2, Y(2.4 * k) - 4, "C'", "start", 11, "f-txt vz-lab");
      const ki = Math.abs(k - Math.round(k)) < 1e-9 && k >= 2 ? Math.round(k) : 0;
      g += pave(PV[0] * k, PV[1] * k, PV[2] * k, "vz-ab", 0.85, ki) + pave(PV[0], PV[1], PV[2], "vz-a", 1, 0);
      svg.innerHTML = g;
      const r = d(t1[0], t1[1]) / d(t0[0], t0[1]), ai = AIRE * k * k, vo = VOL * k ** 3;
      ctl.r = [d(t1[0], t1[1]) / d(t0[0], t0[1]), d(t1[0], t1[2]) / d(t0[0], t0[2]), d(t1[1], t1[2]) / d(t0[1], t0[2])];
      out.innerHTML = `<div>k = <b>${nb(k, 1)}</b></div>`
        + `<div>longueurs : A'B' = ${nb(5 * k)}, A'C' = ${nb(3 * k)}, B'C' = ${nb(4 * k)} ; A'B' ÷ AB = A'C' ÷ AC = B'C' ÷ BC = <b>${nb(r)}</b></div>`
        + `<div>aire du triangle : 6 → <b class="vz-ai">${nb(ai)}</b> = 6 × ${nb(k, 1)}² (× ${nb(k * k)})</div>`
        + `<div>volume du pavé 2 × 1 × 1 : 2 → <b class="vz-vo">${nb(vo, 3)}</b> = 2 × ${nb(k, 1)}³ (× ${nb(k ** 3, 3)})</div>`
        + (ki ? `<div class="small vz-fin">Compte : le grand pavé contient ${ki} × ${ki} × ${ki} = ${ki ** 3} petits pavés.</div>` : "")
        + (k >= 2.5 - 1e-9 ? `<div><b class="vz-v">Longueurs × k, aires × k², volumes × k³.</b></div>` : "");
      if (+rg.value !== k) rg.value = k;
    };
    const set = (x) => { st.k = Math.max(0.5, Math.min(2.5, Math.round(+x * 10) / 10)); draw(); };
    ctl.set = set; draw(); anime(box, { min: 0.5, max: 2.5, dur: 8, pas: 0.1 }, () => st.k, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 6. Pyramide = ⅓ du cube : trois pyramides égales (sommet commun S) remplissent le cube ----------
  // Cube d'arête 6 (216) ; S = coin avant haut gauche ; chaque pyramide a pour base une face sans S (droite, dessous,
  // fond) : base 6 × 6 = 36, hauteur 6, mêmes base et hauteur que le cube, donc 216 ÷ 3 = 72 chacune.
  const pyrcube = (box) => {
    const a = 6, S = [0, a, 0];
    // base : face x = a, y = 0, z = a ; i = axe fixe ; dir = sens de l'éclatement
    const PY = [{ i: 2, cls: "vz-b", dir: [0, 0, 1], nom: "fond" }, { i: 1, c: 0, cls: "vz-ab", dir: [0, -1, 0], nom: "dessous" }, { i: 0, cls: "vz-a", dir: [1, 0, 0], nom: "droite" }];
    PY[0].c = a; PY[2].c = a;
    const base = (q) => { const o = [0, 1, 2].filter((j) => j !== q.i), out = []; for (const [u, w] of [[0, 0], [a, 0], [a, a], [0, a]]) { const v = [0, 0, 0]; v[q.i] = q.c; v[o[0]] = u; v[o[1]] = w; out.push(v); } return out; };
    const st = { p: calme() ? 100 : 0 };
    box.innerHTML = `<p class="vz-sens">Trois pyramides de même base et même hauteur que le cube le remplissent exactement.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="trois pyramides qui s'assemblent en un cube"></svg>
      ${ctlHtml({ lab: "Assemblage (%)", min: 0, max: 100, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const v = 16, ox = 0, oy = 0, pr = ([x, y, z]) => [ox + (x + 0.5 * z) * v, oy - (y + 0.36 * z) * v];
    // pyramides en 3D (pour les tests) : sommet et base, décalés de (1 − p) · 0,9 a selon dir
    const pyr = (p) => PY.map((q) => { const d = (1 - p / 100) * 0.65 * a, sh = (P3) => P3.map((t, j) => t + q.dir[j] * d); return { S: sh(S), B: base(q).map(sh), i: q.i, cls: q.cls }; });
    const ctl = { st, kind: "pyrcube", a, pyr };
    const draw = () => {
      const p = st.p, PP = pyr(p); let g = "";
      // cadrage : le groupe reste centré pendant l'assemblage (boîte englobante des points projetés)
      const pts = PP.flatMap((q) => [q.S, ...q.B]).map(pr), xs = pts.map((t) => t[0]), ys = pts.map((t) => t[1]);
      const dx = 160 - (Math.min(...xs) + Math.max(...xs)) / 2, dy = 131 - (Math.min(...ys) + Math.max(...ys)) / 2, pq = (t) => { const [x, y] = pr(t); return [x + dx, y + dy]; };
      if (p >= 100) g += [[[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]], [[0, a, 0], [a, a, 0], [a, a, a], [0, a, a]], [[a, 0, 0], [a, 0, a], [a, a, a], [a, a, 0]]].map((f) => `<polygon points="${P(f.map(pq))}" class="vz-reste"/>`).join("");
      for (const q of PP) {
        const faces = [q.B].concat(q.B.map((b, j) => [q.S, b, q.B[(j + 1) % 4]]));
        g += `<g class="vz-pyr">` + faces.map((f) => `<polygon points="${P(f.map(pq))}" class="${q.cls}" fill-opacity="0.55"/>`).join("") + `</g>`;
        const [sx, sy] = pq(q.S); g += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3" class="f-dot"/>` + (p < 100 ? T(sx - 5, sy - 4, "S", "end", 11, "f-txt vz-lab") : "");
      }
      if (p >= 100) { const [sx, sy] = pq(S); g += T(sx - 6, sy - 4, "S", "end", 12, "f-txt vz-lab"); }
      svg.innerHTML = g;
      out.innerHTML = `<div>cube d'arête 6 : V = 6 × 6 × 6 = <b>216</b></div>`
        + `<div>chaque pyramide : base 6 × 6 = 36 (une face du cube), hauteur 6 (une arête), sommet S</div>`
        + (p >= 100 ? `<div>les trois pyramides sont égales et remplissent le cube : V = 216 ÷ 3 = <b class="vz-pv">72</b></div><div><b class="vz-v">V pyramide = ⅓ × aire de la base × hauteur</b> = ⅓ × 36 × 6 = 72</div>`
          : `<div class="small muted">${p > 0 ? "elles s'approchent…" : "trois pyramides séparées (fond, dessous, droite)"}</div>`);
      if (+rg.value !== p) rg.value = p;
    };
    const set = (x) => { st.p = Math.max(0, Math.min(100, Math.round(+x))); draw(); };
    ctl.set = set; draw(); anime(box, { min: 0, max: 100, dur: 6, pas: 1 }, () => st.p, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 7. Pente : un point glisse sur y = ax + b ; pour +1 en x, toujours +a en y (escaliers) ----------
  // Droites y = 1,5x − 1 et y = −0,75x + 2 (jamais celles des défis) ; escaliers laissés à chaque abscisse entière.
  const pente = (box) => {
    const DR = { p: { a: 1.5, b: -1, t: "y = 1,5x − 1" }, n: { a: -0.75, b: 2, t: "y = −0,75x + 2" } };
    const st = { x: calme() ? 2 : -2, m: "p" };
    box.innerHTML = `<p class="vz-sens">Avance de 1 vers la droite : tu montes (ou descends) toujours de la même quantité, la pente.</p>
      <div class="seg vz-mode" role="group" aria-label="droite">${Object.entries(DR).map(([k, d], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${d.t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 272" role="img" aria-label="un point glisse sur une droite, escaliers de pente"></svg>
      ${ctlHtml({ lab: "Abscisse du point x", min: -2, max: 3, step: 0.1, val: st.x })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const u = 24, X = (x) => 130 + x * u, Y = (y) => 148 - y * u; // x ∈ [−3 ; 5,5], y ∈ [−5 ; 6]
    const ctl = { st, kind: "pente", DR, y: (x) => DR[st.m].a * x + DR[st.m].b };
    const draw = () => {
      const { a, b, t } = DR[st.m], f = (x) => a * x + b, x = st.x, y = f(x);
      let g = "";
      for (let i = -3; i <= 5; i++) g += L(X(i), Y(-5), X(i), Y(6), "f-grid", 0.6);
      for (let j = -5; j <= 6; j++) g += L(X(-3), Y(j), X(5.5), Y(j), "f-grid", 0.6);
      g += L(X(-3), Y(0), X(5.5), Y(0), "f-line", 1.2) + L(X(0), Y(-5), X(0), Y(6), "f-line", 1.2) + T(X(1), Y(0) + 13, "1", "middle", 10) + T(X(0) - 4, Y(1) + 4, "1", "end", 10) + T(X(5.4), Y(0) - 5, "x", "end", 11) + T(X(0) + 5, Y(5.7), "y", "start", 11);
      const xa = st.m === "p" ? -2.6 : -3, xb = st.m === "p" ? 4.3 : 5.5;
      g += L(X(xa), Y(f(xa)), X(xb), Y(f(xb)), "f-accent", 2.2) + (a > 0 ? T(X(xa) + 4, Y(f(xa)) - 6, t, "start", 11, "f-txt vz-lab") : T(X(xb) - 2, Y(f(xb)) + 16, t, "end", 11, "f-txt vz-lab"));
      // escaliers déjà parcourus (abscisses entières), puis l'escalier du point
      const marche = (x0, cls, w) => L(X(x0), Y(f(x0)), X(x0 + 1), Y(f(x0)), cls, w) + L(X(x0 + 1), Y(f(x0)), X(x0 + 1), Y(f(x0 + 1)), cls, w);
      for (let i = -2; i + 1e-9 < x; i++) g += `<g class="vz-trace">${marche(i, "f-blue", 1.6)}</g>` + (x - i >= 1.5 ? T(X(i + 1) + 4, (Y(f(i)) + Y(f(i + 1))) / 2 + 4, (a > 0 ? "+" : "−") + nb(Math.abs(a)), "start", 9, "f-txt f-blue") : "");
      g += `<g class="vz-marche" data-dx="${((X(x + 1) - X(x)) / u).toFixed(6)}" data-dy="${((Y(y) - Y(f(x + 1))) / u).toFixed(6)}">` + marche(x, "f-accent", 2.6) + `</g>`
        + T((X(x) + X(x + 1)) / 2, Y(y) + (a > 0 ? 14 : -6), "+1", "middle", 12, "f-txt vz-lab") + T(X(x + 1) + 5, (Y(y) + Y(f(x + 1))) / 2 + 4, (a > 0 ? "+" : "−") + nb(Math.abs(a)), "start", 12, "f-txt vz-lab");
      g += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" class="f-dot"/>` + T(X(x) - 7, Y(y) - 6, "M", "end", 12, "f-txt vz-lab");
      svg.innerHTML = g;
      out.innerHTML = `<div>M(${nb(x, 1)} ; <b class="vz-ym">${nb(y)}</b>) ; un pas à droite : x = ${nb(x + 1, 1)}, y = ${nb(f(x + 1))}</div>`
        + `<div>quand x augmente de 1, y ${a > 0 ? "augmente" : "diminue"} de <b>${nb(Math.abs(a))}</b> : ${nb(f(x + 1))} − ${nb(y).replace(/^−/, "(−") + (y < 0 ? ")" : "")} = <b class="vz-dy">${nb(a)}</b></div>`
        + (x >= 3 - 1e-9 ? `<div><b class="vz-v">Partout le même escalier : la pente est a = ${nb(a)}</b> (variation de y ÷ variation de x)</div>` : "");
      if (+rg.value !== x) rg.value = x;
    };
    const set = (v) => { st.x = Math.max(-2, Math.min(3, Math.round(+v * 10) / 10)); draw(); };
    box.querySelectorAll(".vz-mode button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); st.m = bt.dataset.m; set(calme() ? 2 : -2); }));
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: -2, max: 3, dur: 7, pas: 0.1 }, () => st.x, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 9. Aire du disque : 8, 16, 32 parts réarrangées en presque-rectangle πr × r ----------
  // r = 4 (03.12, enseignant : avec r = 3, « 3π » se confond avec π ; jamais les valeurs des défis : 6, 15, 9) ; moitié du haut en bleu (pointe en bas), moitié du bas en doré (pointe en haut).
  const disque = (box) => {
    const r = 4, st = { p: calme() ? 100 : 0, n: 8 };
    box.innerHTML = `<p class="vz-sens">Découpe le disque en parts et range-les tête-bêche : un presque-rectangle de longueur πr (un demi-périmètre) et de hauteur r.</p>
      <div class="seg vz-mode" role="group" aria-label="nombre de parts">${[8, 16, 32].map((n, i) => `<button type="button" data-m="${n}" aria-pressed="${!i}">${n} parts</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 226" role="img" aria-label="disque découpé en parts réarrangées en presque-rectangle"></svg>
      ${ctlHtml({ lab: "Réarrangement (%)", min: 0, max: 100, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const u = 20, cx = 160, cy = 104; /* 03.12 : 20 px par unité pour r = 4 (même taille à l'écran qu'avant) */
    // parts : sommet (apex) et direction de la bissectrice, au départ (disque) et à l'arrivée (bande), en unités, y vers le haut
    const parts = (n, p) => {
      const th = (2 * Math.PI) / n, c = 2 * r * Math.sin(th / 2), Lg = (n / 2) * c, t = p / 100, e = t * t * (3 - 2 * t);
      return Array.from({ length: n }, (_, i) => {
        // moitié du haut → rangée « pointe en bas » (bissectrice π/2), de gauche (angle proche de π) à droite ; moitié du bas → « pointe
        // en haut » (bissectrice −π/2), de gauche (angle proche de π) à droite : chaque part tourne de moins d'un quart de tour
        const up = i < n / 2, j = up ? n / 2 - 1 - i : i - n / 2;
        const ax1 = -Lg / 2 - c / 4 + j * c + (up ? c / 2 : c), ay1 = up ? -r / 2 : r / 2;
        const b0 = (i + 0.5) * th; let b1 = up ? Math.PI / 2 : -Math.PI / 2;
        while (b1 - b0 > Math.PI) b1 -= 2 * Math.PI; while (b0 - b1 > Math.PI) b1 += 2 * Math.PI;
        return { up, th, ax: ax1 * e, ay: ay1 * e, b: b0 + (b1 - b0) * e, ax1, ay1, b1 };
      });
    };
    const ctl = { st, kind: "disque", r, parts };
    const draw = () => {
      const n = st.n, ps = parts(n, st.p), th = (2 * Math.PI) / n, R = r * u;
      const loc = `M0,0 L${(R * Math.cos(th / 2)).toFixed(2)},${(-R * Math.sin(th / 2)).toFixed(2)} A${R},${R} 0 0 1 ${(R * Math.cos(th / 2)).toFixed(2)},${(R * Math.sin(th / 2)).toFixed(2)} Z`;
      let g = "";
      for (const q of ps) g += `<path d="${loc}" class="${q.up ? "vz-a" : "vz-ab"}" stroke-width="${n > 16 ? 0.8 : 1.2}" transform="translate(${(cx + q.ax * u).toFixed(2)} ${(cy - q.ay * u).toFixed(2)}) rotate(${((-q.b * 180) / Math.PI).toFixed(3)})"/>`;
      const c = 2 * r * Math.sin(th / 2), Lg = (n / 2) * c, hh = r * Math.cos(th / 2), dx = (-c / 4) * u; // bande décalée de c ÷ 4 (centrée)
      if (st.p >= 100) {
        const yb = cy + (r / 2) * u, yt = cy - (r / 2) * u;
        const xa = cx + dx - (Lg / 2) * u, xb = cx + dx + (Lg / 2) * u;
        g += L(xa, yb + 12, xb, yb + 12, "f-blue", 1.4) + L(xa, yb + 8, xa, yb + 16, "f-blue", 1.4) + L(xb, yb + 8, xb, yb + 16, "f-blue", 1.4)
          + T(cx, yb + 28, "≈ πr (un demi-périmètre)" /* 03.12 : sans « 4π » (enseignant) */, "middle", 11, "f-txt f-blue")
          + L(xa - 8, yt, xa - 8, yb, "f-blue", 1.4) + T(xa - 11, cy + 4, "r", "end", 12, "f-txt f-blue");
      } else if (st.p <= 0) g += L(cx, cy, cx + R, cy, "f-blue", 1.6) + T(cx + R / 2, cy - 5, "r = 4", "middle", 11, "f-txt f-blue");
      svg.innerHTML = g;
      ctl.Lg = Lg; ctl.aire = n * (th / 2) * r * r; // somme des aires des secteurs = πr²
      out.innerHTML = `<div>${n} parts : la somme de leurs aires reste celle du disque</div>`
        + (st.p >= 100 ? `<div>longueur de la bande : ${n / 2} cordes = <b class="vz-lg">${nb(Lg, 3)}</b> (πr ≈ ${nb(4 * Math.PI, 3)}) ; hauteur ≈ ${nb(hh, 3)} (r = 4)</div>`
          + `<div class="small muted">plus il y a de parts, plus c'est un vrai rectangle${n < 32 ? " : essaie " + (n * 2) + " parts" : ""}</div>`
          + `<div><b class="vz-v">Aire = πr × r = πr²</b> = 16π ≈ ${nb(16 * Math.PI)}</div>` : `<div class="small muted">${st.p > 0 ? "les parts se rangent tête-bêche…" : "le disque de rayon 4 est découpé"}</div>`);
      if (+rg.value !== st.p) rg.value = st.p;
    };
    const set = (v) => { st.p = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
    box.querySelectorAll(".vz-mode button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); st.n = +bt.dataset.m; set(calme() ? 100 : 0); }));
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 100, dur: 6, pas: 1 }, () => st.p, set);
    box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { agrand, pyrcube, pente, disque });
})();

// ---------- cos — 04.12 : quatre visualisations de 11e (★★★, chapitres de janvier–février) : factorisation en rectangle,
// système = deux droites, Archimède (cône, demi-boule, cylindre), fréquence → probabilité. Remarques de l'enseignant (03.12)
// appliquées : étapes explicites, valeurs qui ne se confondent pas avec π, pas d'affichage numérique inutile.
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  const cl = (v) => Math.max(0, Math.min(1, v));
  const segBind = (box, cb) => box.querySelectorAll(".vz-mode button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); cb(bt.dataset.m); }));

  // ---------- 11. Factorisation : les tuiles de x² + 5x + 6 se rangent en rectangle (x + 2)(x + 3) ----------
  // x est dessiné de longueur 3,4 (jamais un entier : x reste une inconnue). Second cas, x² + 5x + 5 : aucun partage des
  // 5 barres ne donne un coin de 5 unités (2 + 3 → il manque une unité ; 1 + 4 → une unité en trop) : pas de rectangle.
  // Étapes (0 à 400) : ① le carré x² dans le coin ; ② les barres partagées ; ③ les unités dans le coin ; ④ les côtés.
  const factor = (box) => {
    const XL = 3.4, u = 20, O = [42, 24];
    const MODES = { ok: { t: "x² + 5x + 6", n: 6 }, non: { t: "x² + 5x + 5", n: 5 } };
    const st = { p: calme() ? 400 : 0, m: "ok" };
    box.innerHTML = `<p class="vz-sens">Factoriser, c'est ranger toutes les tuiles en un seul rectangle : ses côtés sont les facteurs.</p>
      <div class="seg vz-mode" role="group" aria-label="expression">${Object.entries(MODES).map(([k, v], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${v.t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="tuiles x carré, x et 1 rangées en rectangle"></svg>
      ${ctlHtml({ lab: "Étapes", min: 0, max: 400, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    // une tuile : centre (cx, cy) en unités (y vers le bas), dimensions avant rotation (w, h), rotation 0 ou 90 (°)
    const H = (cx, cy) => ({ cx, cy, w: XL, h: 1, rot: 0 }), V = (cx, cy) => ({ cx, cy, w: XL, h: 1, rot: 90 }), U = (cx, cy) => ({ cx, cy, w: 1, h: 1, rot: 0 });
    const reserve = (n) => ({ sq: { cx: 6.2 + XL / 2, cy: XL / 2, w: XL, h: XL, rot: 0 }, bars: [0, 1, 2, 3, 4].map((j) => H(6.2 + XL / 2, 4.3 + j * 1.15 + 0.5)), units: Array.from({ length: n }, (_, i) => U(10.3 + (i % 3) * 1.15 + 0.5, (i / 3 | 0) * 1.15 + 0.5)) });
    // rangement : a barres à droite (verticales), b en bas ; unités dans le coin a × b, ligne par ligne ; le reste à côté (en trop)
    const range = (n, a, b) => { const bars = []; for (let i = 0; i < a; i++) bars.push(V(XL + i + 0.5, XL / 2)); for (let j = 0; j < b; j++) bars.push(H(XL / 2, XL + j + 0.5));
      const units = []; for (let k = 0; k < n; k++) units.push(k < a * b ? U(XL + (k % a) + 0.5, XL + (k / a | 0) + 0.5) : U(XL + a + 1.3 + (k - a * b) * 1.15, XL + 0.5));
      return { sq: { cx: XL / 2, cy: XL / 2, w: XL, h: XL, rot: 0 }, bars, units }; };
    const etats = (m) => { const n = MODES[m].n, R0 = reserve(n);
      if (m === "ok") { const R = range(n, 2, 3); return [R0, { ...R0, sq: R.sq }, { ...R, units: R0.units }, R, R]; }
      const R2 = range(n, 2, 3), R3 = range(n, 1, 4); return [R0, { ...R0, sq: R2.sq }, R2, R3, R3]; };
    const mix = (A, B, e) => ({ cx: A.cx + (B.cx - A.cx) * e, cy: A.cy + (B.cy - A.cy) * e, w: A.w, h: A.h, rot: A.rot + (B.rot - A.rot) * e });
    // position de toutes les tuiles à l'instant p : chaque étape bouge pendant ses 60 premiers %, puis reste
    const tiles = (p, m = st.m) => { const E = etats(m), s = Math.min(4, Math.max(1, Math.ceil(p / 100) || 1)), e = cl((p - 100 * (s - 1)) / 60), A = E[s - 1], B = E[s];
      const ease = e * e * (3 - 2 * e), out = [{ k: "sq", ...mix(A.sq, B.sq, ease) }];
      A.bars.forEach((q, i) => out.push({ k: "x", ...mix(q, B.bars[i], ease) })); A.units.forEach((q, i) => out.push({ k: "1", ...mix(q, B.units[i], ease) }));
      return out.map((q) => { const r = Math.abs(Math.sin((q.rot * Math.PI) / 180)) > 0.5, w = r ? q.h : q.w, h = r ? q.w : q.h; return { ...q, x0: q.cx - w / 2, y0: q.cy - h / 2, x1: q.cx + w / 2, y1: q.cy + h / 2 }; }); };
    const ctl = { st, kind: "factor", XL, tiles, MODES };
    const draw = () => {
      const p = st.p, m = st.m, n = MODES[m].n, TT = tiles(p), X = (x) => O[0] + x * u, Y = (y) => O[1] + y * u;
      const fait = (s) => p >= 100 * (s - 1) + 60; // étape s terminée
      let g = "";
      for (const q of TT) {
        const cls = q.k === "sq" ? "vz-a" : q.k === "x" ? "vz-ab" : "vz-b", w = q.w * u, h = q.h * u;
        const trop = q.k === "1" && m === "non" && fait(3) && q.x0 > 1 + XL + 0.2; // unité restée hors du coin 1 × 4
        g += `<g transform="translate(${X(q.cx).toFixed(1)} ${Y(q.cy).toFixed(1)}) rotate(${q.rot.toFixed(1)})"><rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" class="${cls}${trop ? " vz-trop" : ""} vz-tuile" data-k="${q.k}" data-r="${[q.x0, q.y0, q.x1, q.y1].map((v) => +v.toFixed(6)).join(",")}"/>`
          + (q.k === "sq" ? T(0, 5, "x²", "middle", 14, "f-txt vz-lab") : q.k === "x" ? `<g transform="rotate(${(-q.rot).toFixed(1)})">` + T(0, 4, "x", "middle", 11, "f-txt") + "</g>" : "") /* lettre x toujours droite */ + "</g>";
      }
      // ② cas sans rectangle : le trou du coin 2 × 3 (il manque une unité)
      if (m === "non" && fait(3) === false && p >= 160) g += `<rect x="${X(XL + 1).toFixed(1)}" y="${Y(XL + 2).toFixed(1)}" width="${u}" height="${u}" class="vz-moins vz-trou"/>` + T(X(XL + 2) + 4, Y(XL + 2.5) + 4, "trou", "start", 11, "f-txt vz-lab");
      if (m === "non" && fait(3)) g += T(X(XL + 2.3), Y(XL + 1.5) + 8, "en trop", "middle", 11, "f-txt vz-lab");
      // ④ les côtés du rectangle (cas qui se range)
      if (m === "ok" && fait(4)) {
        g += `<rect x="${X(0)}" y="${Y(0)}" width="${((XL + 2) * u).toFixed(1)}" height="${((XL + 3) * u).toFixed(1)}" class="vz-reste"/>`;
        g += T(X(XL / 2), Y(0) - 6, "x", "middle", 12, "f-txt vz-lab") + T(X(XL + 1), Y(0) - 6, "2", "middle", 12, "f-txt vz-lab")
          + T(X(0) - 6, Y(XL / 2) + 4, "x", "end", 12, "f-txt vz-lab") + T(X(0) - 6, Y(XL + 1.5) + 4, "3", "end", 12, "f-txt vz-lab")
          + T(X((XL + 2) / 2), Y(XL + 3) + 16, "x + 2", "middle", 12, "f-txt f-blue") + `<text x="${X(0) - 22}" y="${Y((XL + 3) / 2)}" class="f-txt f-blue" text-anchor="middle" font-size="12" transform="rotate(-90 ${X(0) - 22} ${Y((XL + 3) / 2)})">x + 3</text>`;
      }
      if (p <= 0) g += T(X(1.6), Y(2.2), "?", "middle", 28, "f-txt vz-lab");
      svg.innerHTML = g;
      const E = m === "ok"
        ? [`${MODES.ok.t} : 1 carré x², <b>5</b> barres x et <b>6</b> unités`, "① le carré x² dans le coin", "② les 5 barres partagées : <b>2</b> à droite, <b>3</b> en bas (2 + 3 = 5)", "③ les 6 unités remplissent le coin : <b>2 × 3 = 6</b> ✓", "④ un rectangle de côtés <b>x + 2</b> et <b>x + 3</b>"]
        : [`${MODES.non.t} : 1 carré x², <b>5</b> barres x et <b>5</b> unités`, "① le carré x² dans le coin", "② 2 + 3 barres : le coin demande 2 × 3 = 6 unités, il n'y en a que 5 : <b>un trou</b>", "③ 1 + 4 barres : le coin demande 1 × 4 = 4 unités : <b>une en trop</b>", "④ 0 + 5 : coin vide, 5 en trop. Aucun partage de 5 n'a 5 pour produit"];
      const k = [1, 2, 3, 4].filter(fait).length;
      out.innerHTML = `<div>${E[0]}</div>` + E.slice(1, k + 1).map((t) => `<div class="small">${t}</div>`).join("")
        + (k >= 4 ? (m === "ok" ? `<div><b class="vz-v">x² + 5x + 6 = (x + 2)(x + 3)</b></div><div class="small vz-fin">On cherche deux nombres de somme 5 (les barres) et de produit 6 (les unités) : 2 et 3.</div>`
          : `<div><b class="vz-v">Pas de rectangle</b> : x² + 5x + 5 ne se factorise pas en (x + a)(x + b) avec des entiers.</div>`) : k ? "" : `<div class="small muted">Peut-on les ranger en un seul rectangle ?</div>`);
      if (+rg.value !== p) rg.value = p;
    };
    const set = (v) => { st.p = Math.max(0, Math.min(400, Math.round(+v))); draw(); };
    segBind(box, (m) => { st.m = m; set(calme() ? 400 : 0); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 400, dur: 10, pas: 1 }, () => st.p, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 12. Système = deux droites : x + 2y = 8 fixe, y = mx + p avec deux curseurs ----------
  // Une solution (2 ; 3) au départ (jamais celles des défis : (6 ; 4), (2 ; 5), (−2 ; 1), (5 ; 3)) ; m = −0,5 : parallèles
  // (p ≠ 4, aucune solution) ou confondues (p = 4, une infinité).
  const systeme = (box) => {
    const PRE = { une: [2, -1], par: [-0.5, 1], conf: [-0.5, 4] };
    const st = { m: 2, p: -1 };
    box.innerHTML = `<p class="vz-sens">Chaque équation est une droite. La solution du système, c'est le point commun aux deux droites.</p>
      <div class="seg vz-mode" role="group" aria-label="cas">${[["une", "Une solution"], ["par", "Parallèles"], ["conf", "Confondues"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <div class="vz-sys"></div>
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="deux droites dans un repère et leur point d'intersection"></svg>
      ${ctlHtml({ lab: "Pente m de la droite y = mx + p", min: -2, max: 3, step: 0.5, val: st.m })}
      <label class="vz-range vz-p"><span class="small muted">Ordonnée à l'origine p</span><input type="range" min="-3" max="6" step="1" value="${st.p}" aria-label="ordonnée à l'origine p"></label>
      <div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), rp = box.querySelector(".vz-p input"), sys = box.querySelector(".vz-sys");
    const XA = -3, XB = 9, YA = -3, YB = 7, u = 24, X = (x) => 16 + (x - XA) * u, Y = (y) => 250 - (y - YA) * u;
    // droite a·x + b·y = c coupée au cadre : deux extrémités (en unités)
    const clip = (a, b, c) => { const pts = [];
      if (b) for (const x of [XA, XB]) { const y = (c - a * x) / b; if (y >= YA - 1e-9 && y <= YB + 1e-9) pts.push([x, y]); }
      if (a) for (const y of [YA, YB]) { const x = (c - b * y) / a; if (x >= XA - 1e-9 && x <= XB + 1e-9) pts.push([x, y]); }
      pts.sort((s, t) => s[0] - t[0] || s[1] - t[1]); return pts.length >= 2 ? [pts[0], pts[pts.length - 1]] : null; };
    const terme = (m, p) => { const mx = m === 0 ? "" : (m === 1 ? "x" : m === -1 ? "−x" : nb(m) + "x"); const pp = p === 0 ? "" : (mx ? (p > 0 ? " + " : " − ") + nb(Math.abs(p)) : nb(p)); return "y = " + (mx + pp || "0"); };
    const frac = (N, D) => { if (D < 0) { N = -N; D = -D; } const g = (a, b) => (b ? g(b, a % b) : Math.abs(a)), k = g(N, D) || 1; N /= k; D /= k; return D === 1 ? nb(N) : (N < 0 ? "−" : "") + Math.abs(N) + "/" + D; };
    const ctl = { st, kind: "systeme", PRE };
    const draw = () => {
      const { m, p } = st; let g = "";
      for (let i = XA; i <= XB; i++) g += L(X(i), Y(YA), X(i), Y(YB), "f-grid", 0.6);
      for (let j = YA; j <= YB; j++) g += L(X(XA), Y(j), X(XB), Y(j), "f-grid", 0.6);
      g += L(X(XA), Y(0), X(XB), Y(0), "f-line", 1.2) + L(X(0), Y(YA), X(0), Y(YB), "f-line", 1.2) + T(X(1), Y(0) + 13, "1", "middle", 10) + T(X(0) - 4, Y(1) + 4, "1", "end", 10);
      const d1 = clip(1, 2, 8), d2 = clip(-m, 1, p), seg = (d, cls, w, nom, dash) => `<line x1="${X(d[0][0]).toFixed(1)}" y1="${Y(d[0][1]).toFixed(1)}" x2="${X(d[1][0]).toFixed(1)}" y2="${Y(d[1][1]).toFixed(1)}" class="${cls} vz-dr" data-d="${nom}" data-pts="${d.map((q) => q.map((v) => +v.toFixed(9)).join(",")).join(" ")}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
      const D = 1 + 2 * m, conf = Math.abs(D) < 1e-9 && p === 4, par = Math.abs(D) < 1e-9 && !conf;
      if (d1) g += seg(d1, "f-blue", 2.6, "1");
      if (d2) g += seg(d2, "f-accent", conf ? 2.6 : 2.2, "2", conf ? "7 6" : "");
      g += T(X(XB) - 2, Y(YB) + 12, "(1) x + 2y = 8", "end", 11, "f-txt f-blue") + T(X(XB) - 2, Y(YB) + 26, "(2) " + terme(m, p), "end", 11, "f-accent f-txt");
      let txt = "";
      if (!par && !conf) {
        const N = 8 - 2 * p, x = N / D, y = m * x + p, dedans = x >= XA && x <= XB && y >= YA && y <= YB, ent = Number.isInteger(+x.toFixed(9)) && Number.isInteger(+y.toFixed(9));
        if (dedans) g += L(X(x), Y(y), X(x), Y(0), "f-grid", 1.2, "3 3") + L(X(x), Y(y), X(0), Y(y), "f-grid", 1.2, "3 3") + `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5.5" class="f-dot vz-sol" data-x="${+x.toFixed(9)}" data-y="${+y.toFixed(9)}"/>` + T(X(x) + 8, Y(y) - 8, "S", "start", 13, "f-txt vz-lab");
        const xs = ent ? nb(x) : frac(N, D), ys = ent ? nb(y) : frac(m * 2 * N + 2 * p * D, 2 * D);
        txt = `<div>Les droites se coupent en un seul point : <b>S(<span class="vz-sx">${xs}</span> ; <span class="vz-sy">${ys}</span>)</b>${dedans ? "" : " (hors de la figure)"}</div>`
          + (ent ? `<div class="small">S est sur les deux droites : (1) ${nb(x)} + 2 · ${nb(y).replace(/^−.*/, "($&)")} = 8 ✓ ; (2) ${nb(y)} = ${m === 1 ? "" : nb(m).replace(/^−.*/, "($&)") + " · "}${nb(x).replace(/^−.*/, "($&)")}${p ? (p > 0 ? " + " : " − ") + nb(Math.abs(p)) : ""} ✓</div>`
            : `<div class="small muted">coordonnées pas entières : difficiles à lire sur le dessin, le calcul les donne exactement</div>`)
          + `<div><b class="vz-v">Une seule solution : x = ${xs}, y = ${ys}</b></div>`;
      } else if (par) txt = `<div>Même pente −0,5, mais pas la même ordonnée à l'origine (4 et ${nb(p)}) : <b>les droites sont parallèles</b>, elles ne se coupent jamais.</div><div><b class="vz-v">Aucune solution</b></div>`;
      else txt = `<div>x + 2y = 8 s'écrit aussi y = −0,5x + 4 : <b>c'est la même droite</b>. Chacun de ses points est sur les deux droites.</div><div><b class="vz-v">Une infinité de solutions</b></div>`;
      svg.innerHTML = g; out.innerHTML = txt;
      // 04.12 après-midi (enseignant) : le bouton du cas suit aussi les curseurs bougés à la main
      const cas = par ? "par" : conf ? "conf" : "une";
      box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z.dataset.m === cas)));
      sys.innerHTML = `<div class="vz-eq"><b>(1) x + 2y = 8</b> et <b>(2) ${terme(m, p)}</b></div>`;
      if (+rg.value !== m) rg.value = m; if (+rp.value !== p) rp.value = p;
    };
    const set = (v, q) => { st.m = Math.max(-2, Math.min(3, Math.round(+v * 2) / 2)); if (q !== undefined) st.p = Math.max(-3, Math.min(6, Math.round(+q))); draw(); };
    rp.addEventListener("input", () => set(st.m, +rp.value));
    segBind(box, (k) => set(...PRE[k]));
    ctl.set = set; ctl.mode = (k) => box.querySelector('.vz-mode button[data-m="' + k + '"]').click();
    draw(); anime(box, { min: -2, max: 3, dur: 8, pas: 0.5 }, () => st.m, (v) => set(v));
    box.__visu = ctl; return ctl;
  };

  // ---------- 13. Archimède : cône, demi-boule et cylindre de même rayon r et de même hauteur r ----------
  // Volumes en πr³ : cône ⅓, demi-boule ⅔, cylindre 1. On remplit le cône et on le verse (⅓ du cylindre), puis la
  // demi-boule (les ⅔ restants) : 1 : 2 : 3, donc la boule = 2 × ⅔ πr³ = ⁴⁄₃ πr³. Rayon sans valeur (pas de nombre inutile).
  const archimede = (box) => {
    const R = 44, ry = 0.3, yt = 74, C = { cone: 58, cyl: 160, bol: 262 };
    const vC = (d) => d ** 3 / 3, vB = (d) => (d * d * (3 - d)) / 3; // volumes (en πr³) jusqu'à la profondeur d (en r)
    const inv = (f, v, max) => { let a = 0, b = max; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (f(c) < v) a = c; else b = c; } return (a + b) / 2; };
    const st = { p: calme() ? 400 : 0 };
    /* 16.12 (enseignant, commentaire page-archimede-cone-demi-boule-cylindre : « hauteur = r, pas évident pour les élèves, ça peut
       induire une mauvaise mémoire de la formule du cône et du cylindre ») : cas particulier h = r dit à l'écran (titre, figure, bilan),
       formules générales en encadré ; jamais « cône = ⅓ πr³ » seul. */
    box.innerHTML = `<p class="vz-sens">Même rayon r et, cas particulier, une hauteur h égale au rayon : h&nbsp;=&nbsp;r. On compare les volumes en versant de l'eau.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 170" role="img" aria-label="cône, cylindre et demi-boule de même rayon et même hauteur ; on verse de l'eau"></svg>
      ${ctlHtml({ lab: "Étapes", min: 0, max: 400, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    // volumes d'eau (en πr³) à l'instant p ; chaque étape dure 80 % de sa plage
    const vols = (p) => { const e = (s) => cl((p - 100 * (s - 1)) / 80);
      const cone = (e(1) - e(2)) / 3, bol = (2 * (e(3) - e(4))) / 3, cyl = e(2) / 3 + (2 * e(4)) / 3; return { cone, bol, cyl, verse: e(2) > 0 && e(2) < 1 ? "cone" : e(4) > 0 && e(4) < 1 ? "bol" : "" }; };
    const ctl = { st, kind: "archimede", vols, vC, vB };
    const ell = (cx, cy, rx, cls, extra = "") => `<ellipse cx="${cx}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * ry).toFixed(1)}" class="${cls}"${extra}/>`;
    const draw = () => {
      const p = st.p, V = vols(p); let g = "";
      const dC = inv(vC, V.cone, 1), dB = inv(vB, V.bol, 1), dY = V.cyl, yb = yt + R;
      // cône, pointe en bas : eau jusqu'à la profondeur dC (rayon de la surface = dC, car r = h)
      let x = C.cone;
      if (dC > 1e-4) { const s = dC * R, ys = yb - s; g += `<path d="M${x - s} ${ys.toFixed(1)} L${x} ${yb} L${x + s} ${ys.toFixed(1)} A${s.toFixed(1)} ${(s * ry).toFixed(1)} 0 0 1 ${x - s} ${ys.toFixed(1)} Z" class="vz-eau vz-niv" data-c="cone" data-d="${dC.toFixed(6)}"/>` + ell(x, ys, s, "vz-eau"); }
      g += `<path d="M${x - R} ${yt} L${x} ${yb} L${x + R} ${yt}" class="f-line" stroke-width="2" fill="none"/>` + ell(x, yt, R, "f-line", ' fill="none" stroke-width="2"');
      // cylindre
      x = C.cyl;
      if (dY > 1e-4) { const ys = yb - dY * R; g += `<path d="M${x - R} ${ys.toFixed(1)} V${yb} A${R} ${R * ry} 0 0 0 ${x + R} ${yb} V${ys.toFixed(1)} Z" class="vz-eau vz-niv" data-c="cyl" data-d="${dY.toFixed(6)}"/>` + ell(x, ys, R, "vz-eau"); }
      g += `<path d="M${x - R} ${yt} V${yb} A${R} ${R * ry} 0 0 0 ${x + R} ${yb} V${yt}" class="f-line" stroke-width="2" fill="none"/>` + ell(x, yt, R, "f-line", ' fill="none" stroke-width="2"');
      for (const [f, t] of [[1 / 3, "⅓"], [2 / 3, "⅔"]]) { const y = yb - f * R; g += L(x + R - 9, y, x + R + 3, y, "f-line", 1.2) + T(x + R + 5, y + 4, t, "start", 11); }
      // demi-boule (bol, face plane en haut) : profondeur dB, rayon de la surface √(1 − (1 − d)²)
      x = C.bol;
      if (dB > 1e-4) { const s = Math.sqrt(Math.max(0, 1 - (1 - dB) ** 2)) * R, ys = yb - dB * R; g += `<path d="M${(x - s).toFixed(1)} ${ys.toFixed(1)} A${R} ${R} 0 0 0 ${(x + s).toFixed(1)} ${ys.toFixed(1)} A${s.toFixed(1)} ${(s * ry).toFixed(1)} 0 0 1 ${(x - s).toFixed(1)} ${ys.toFixed(1)} Z" class="vz-eau vz-niv" data-c="bol" data-d="${dB.toFixed(6)}"/>` + ell(x, ys, s, "vz-eau"); }
      g += `<path d="M${x - R} ${yt} A${R} ${R} 0 0 0 ${x + R} ${yt}" class="f-line" stroke-width="2" fill="none"/>` + ell(x, yt, R, "f-line", ' fill="none" stroke-width="2"');
      // rayon et hauteur r
      g += L(C.cyl, yt, C.cyl + R, yt, "f-blue", 1.4) + T(C.cyl + R / 2, yt - 4, "r", "middle", 12, "f-txt f-blue") + L(C.cyl - R - 6, yt, C.cyl - R - 6, yb, "f-blue", 1.4) + T(C.cyl - R - 9, yb - 4, "h = r", "end", 12, "f-txt f-blue vz-hr");
      g += L(C.cone, yt, C.cone + R, yt, "f-blue", 1.2) + L(C.bol, yt, C.bol + R, yt, "f-blue", 1.2) + T(C.bol, yt + R / 2 + 2, "r", "middle", 11, "f-txt f-blue") + L(C.bol, yt, C.bol, yb, "f-blue", 1.2, "3 3");
      // filet d'eau versé dans le cylindre
      if (V.verse) { const sx = V.verse === "cone" ? C.cone + R * 0.6 : C.bol - R * 0.6, ex = C.cyl + (V.verse === "cone" ? -12 : 12); g += `<path d="M${sx} ${yt - 4} Q${(sx + ex) / 2} 14 ${ex} ${yt - 8} V${(yb - V.cyl * R).toFixed(1)}" class="vz-verse" fill="none"/>`; }
      g += T(C.cone, 160, "cône", "middle", 12, "f-txt vz-lab") + T(C.cyl, 160, "cylindre", "middle", 12, "f-txt vz-lab") + T(C.bol, 160, "demi-boule", "middle", 12, "f-txt vz-lab");
      svg.innerHTML = g;
      const f = (s) => p >= 100 * (s - 1) + 80;
      const E = ["① on remplit le cône", "② on le verse dans le cylindre : il le remplit <b>au tiers</b>", "③ on remplit la demi-boule", "④ on la verse dans le cylindre : elle remplit <b>les deux tiers</b> qui restaient"];
      const k = [1, 2, 3, 4].filter(f).length;
      out.innerHTML = (k ? E.slice(0, k).map((t) => `<div class="small">${t}</div>`).join("") : `<div class="small muted">trois récipients vides, de même rayon r ; ici, la hauteur vaut aussi r (h = r)</div>`)
        + (k >= 4 ? `<div>Ici h&nbsp;=&nbsp;r : cylindre πr²&nbsp;·&nbsp;h = <b>πr³</b> ; cône ⅓&nbsp;πr²&nbsp;·&nbsp;h = <b>⅓&nbsp;πr³</b> ; demi-boule : <b>⅔ πr³</b> (rapports 1 : 2 : 3)</div><div><b class="vz-v">Boule = 2 × ⅔ πr³ = ⁴⁄₃ πr³</b></div>`
          + `<div class="vz-formules" style="margin-top:.5em;padding:.45em .65em;border:2px solid var(--gold-deep);border-radius:10px">⚠️ <b>À retenir, pour toute hauteur h</b> : cylindre <b>V&nbsp;=&nbsp;πr²h</b>, cône <b>V&nbsp;=&nbsp;⅓&nbsp;πr²h</b>. Les « πr³ » ci-dessus ne valent que parce qu'ici h&nbsp;=&nbsp;r. La boule, elle, n'a pas de hauteur à choisir : <b>V = ⁴⁄₃ πr³</b>.</div>` : "");
      if (+rg.value !== p) rg.value = p;
    };
    const set = (v) => { st.p = Math.max(0, Math.min(400, Math.round(+v))); draw(); };
    ctl.set = set; draw(); anime(box, { min: 0, max: 400, dur: 10, pas: 1 }, () => st.p, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 14. Fréquence → probabilité : on lance un dé 10, 100, 1000 fois ----------
  // Série pseudo-aléatoire à graine (mulberry32, graine 7 au départ : tests reproductibles) ; « Une autre série » change
  // la graine. Barres : fréquence de chaque face ; courbe : fréquence du 6 en fonction du nombre de lancers (échelle log).
  const frequence = (box) => {
    const NMAX = 1000, st = { s: calme() ? 300 : 100, graine: 7 };
    const serie = (g) => { let a = g >>> 0; const r = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      return Array.from({ length: NMAX }, () => 1 + Math.floor(r() * 6)); };
    let LS = serie(st.graine);
    const nOf = (s) => Math.round(10 ** (s / 100));
    box.innerHTML = `<p class="vz-sens">Plus on lance le dé, plus la fréquence de chaque face se rapproche de 1/6 : c'est la probabilité.</p>
      <div class="seg vz-mode" role="group" aria-label="nombre de lancers">${[10, 100, 1000].map((n, i) => `<button type="button" data-m="${n}" aria-pressed="${!i}">${n} lancers</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 300" role="img" aria-label="fréquences des faces d'un dé et fréquence du 6 selon le nombre de lancers"></svg>
      ${ctlHtml({ lab: "Nombre de lancers", min: 100, max: 300, step: 1, val: st.s })}
      <button type="button" class="btn-ghost small vz-autre">🎲 Une autre série</button><div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const ctl = { st, kind: "frequence", nOf, lancers: () => LS };
    const YF = (f) => 128 - f * 200; // barres : fréquence 0 à 0,55
    const XL = (n) => 40 + (Math.log10(n) - 1) * 130, YL = (f) => 284 - f * 300; // courbe : n de 10 à 1000, f de 0 à 0,4
    const draw = () => {
      const n = nOf(st.s), cnt = [0, 0, 0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) cnt[LS[i]]++;
      let g = "";
      for (const f of [0.1, 0.2, 0.3, 0.4, 0.5]) g += L(34, YF(f), 312, YF(f), "f-grid", 0.6) + T(30, YF(f) + 4, nb(f, 1), "end", 9);
      g += L(34, YF(0), 312, YF(0), "f-line", 1.2) + L(34, YF(1 / 6), 312, YF(1 / 6), "f-accent", 1.6, "6 4") + T(312, YF(1 / 6) - 4, "1/6", "end", 11, "f-accent f-txt");
      for (let k = 1; k <= 6; k++) { const x = 40 + (k - 1) * 46, f = cnt[k] / n, h = Math.min(f, 0.55) * 200;
        g += `<rect x="${x}" y="${(YF(0) - h).toFixed(1)}" width="34" height="${h.toFixed(1)}" class="${k === 6 ? "vz-ab" : "vz-a"} vz-barre" data-face="${k}" data-n="${cnt[k]}" data-f="${f}"/>` + T(x + 17, YF(0) + 15, k, "middle", 13, "f-txt" + (k === 6 ? " vz-lab" : "")); }
      g += T(34, 10, "fréquence de chaque face", "start", 11, "f-txt vz-lab");
      // courbe de la fréquence du 6 (n = 10 → n actuel)
      for (const f of [0.1, 0.2, 0.3]) g += L(40, YL(f), 300, YL(f), "f-grid", 0.6) + T(36, YL(f) + 4, nb(f, 1), "end", 9);
      for (const m of [10, 100, 1000]) g += L(XL(m), YL(0), XL(m), YL(0.36), "f-grid", 0.6) + T(XL(m), YL(0) + 13, m, "middle", 9);
      g += L(40, YL(0), 300, YL(0), "f-line", 1.2) + L(40, YL(1 / 6), 300, YL(1 / 6), "f-accent", 1.6, "6 4") + T(40, 166, "fréquence du 6 selon le nombre de lancers", "start", 11, "f-txt vz-lab");
      const pts = []; let c6 = 0; for (let i = 1; i <= n; i++) { if (LS[i - 1] === 6) c6++; if (i >= 10) pts.push([XL(i), YL(Math.min(c6 / i, 0.4))]); }
      if (pts.length > 1) g += `<polyline points="${P(pts.filter((q, i) => i % Math.max(1, Math.floor(pts.length / 300)) === 0 || i === pts.length - 1))}" class="vz-courbe" fill="none"/>`;
      g += `<circle cx="${XL(n).toFixed(1)}" cy="${YL(Math.min(cnt[6] / n, 0.4)).toFixed(1)}" r="4.5" class="f-dot"/>`;
      svg.innerHTML = g;
      out.innerHTML = `<div><b>${n}</b> lancers : le 6 est sorti <b>${cnt[6]}</b> fois → fréquence ${cnt[6]} ÷ ${n} ≈ <b class="vz-f6">${nb(cnt[6] / n, 3)}</b></div>`
        + (n >= NMAX ? `<div><b class="vz-v">Sur un grand nombre de lancers, la fréquence se stabilise autour de la probabilité 1/6 ≈ 0,167.</b></div><div class="small vz-fin">Avec peu de lancers, elle peut en être loin : la probabilité ne prédit pas un lancer, elle décrit le long terme.</div>`
          : `<div class="small muted">${n <= 10 ? "avec 10 lancers, les fréquences sont très irrégulières" : "les barres se rapprochent de la ligne 1/6…"}</div>`);
      if (+rg.value !== st.s) rg.value = st.s;
    };
    const set = (v) => { st.s = Math.max(100, Math.min(300, Math.round(+v))); draw(); };
    segBind(box, (m) => set(Math.round(100 * Math.log10(+m))));
    box.querySelector(".vz-autre").onclick = () => { st.graine++; LS = serie(st.graine); draw(); };
    ctl.set = set; ctl.n = (m) => set(Math.round(100 * Math.log10(m))); ctl.autre = () => box.querySelector(".vz-autre").click();
    draw(); anime(box, { min: 100, max: 300, dur: 8, pas: 1 }, () => st.s, set);
    box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { factor, systeme, archimede, frequence });
})();

// ---------- cos — 04.12 après-midi : quatre visualisations de 11e (suite) : arbre de probabilités, homothétie, notation
// scientifique (zoom sur les puissances de 10), tableau de valeurs → points → courbe. Règles de l'enseignant (03.12) : étapes
// explicites, pas de valeur qui se confond avec une constante, pas d'affichage numérique inutile, jamais la réponse d'un défi.
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  const cl = (v) => Math.max(0, Math.min(1, v));
  const segOn = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(sel + " button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); cb(bt.dataset.m); }));
  const press = (box, sel, m) => box.querySelectorAll(sel + " button").forEach((z) => z.setAttribute("aria-pressed", String(z.dataset.m === m)));
  const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  const sup = (n) => String(n).split("").map((c) => SUP[c]).join("");
  const fr = (q) => q[0] + "/" + q[1];

  // ---------- 15. Arbre de probabilités : on suit une branche, les probabilités se multiplient ; somme des branches = 1 ----------
  // Urne : 3 rouges, 2 vertes ; deux tirages, avec ou sans remise (pas de dés : les défis de la leçon proba portent sur deux dés).
  // Étapes (0 à 400) : ① 1er tirage ② 2e tirage ③ la branche choisie : produit ④ toutes les branches : somme = 1.
  const arbre = (box) => {
    const NR = 3, NV = 2, N = 5, st = { s: calme() ? 400 : 0, m: "avec", b: "RV" };
    const BR = ["RR", "RV", "VR", "VV"], NOM = { R: "rouge", V: "verte" };
    // probabilités en fractions non simplifiées [numérateur, dénominateur] (même dénominateur à chaque niveau : la somme se lit)
    const p1 = (c) => [c === "R" ? NR : NV, N];
    const p2 = (a, c) => { if (st.m === "avec") return p1(c); const r = NR - (a === "R"), v = NV - (a === "V"); return [c === "R" ? r : v, N - 1]; };
    const prod = (b) => { const x = p1(b[0]), y = p2(b[0], b[1]); return [x[0] * y[0], x[1] * y[1]]; };
    box.innerHTML = `<p class="vz-sens">Sur une branche, on multiplie les probabilités. Toutes les branches ensemble font 1 : c'est certain.</p>
      <div class="seg vz-mode" role="group" aria-label="tirage">${[["avec", "Avec remise"], ["sans", "Sans remise"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="arbre de probabilités de deux tirages dans une urne"></svg>
      <div class="seg vz-br" role="group" aria-label="branche suivie">${BR.map((b) => `<button type="button" data-m="${b}" aria-pressed="${b === st.b}" aria-label="${NOM[b[0]]} puis ${NOM[b[1]]}">${b[0]} → ${b[1]}</button>`).join("")}</div>
      ${ctlHtml({ lab: "Étapes", min: 0, max: 400, step: 1, val: st.s })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const ctl = { st, kind: "arbre", BR, p1, p2, prod };
    const X0 = 22, X1 = 122, X2 = 218, Y0 = 150, Y1 = { R: 92, V: 208 }, Y2 = { RR: 64, RV: 120, VR: 180, VV: 236 };
    const boule = (x, y, c, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c === "R" ? "vz-rouge" : "vz-verte"}"/>` + T(x, y + 4, c, "middle", 11, "vz-on");
    const draw = () => {
      const k = Math.min(4, Math.floor((st.s + 30) / 100)), op = (j) => cl((st.s - 100 * j + 30) / 30); // étape j : apparaît de 100j − 30 à 100j
      let g = "";
      // l'urne (en haut à gauche) : 3 rouges, 2 vertes ; sans remise, après le 1er tirage, il en reste 4
      g += `<rect x="8" y="6" width="112" height="34" rx="9" class="vz-cadre"/>`;
      for (let i = 0; i < N; i++) g += boule(24 + i * 20, 23, i < NR ? "R" : "V", 8);
      g += T(128, 20, "urne : " + NR + " rouges, " + NV + " vertes", "start", 11) + T(128, 34, "2 tirages, " + (st.m === "avec" ? "avec remise" : "sans remise"), "start", 11);
      g += `<circle cx="${X0}" cy="${Y0}" r="5" class="f-dot"/>`;
      const br = (x1, y1, x2, y2, q, id, on) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${on ? "f-accent" : "f-line"} vz-branche" stroke-width="${on ? 3.2 : 1.5}" data-id="${id}" data-p="${fr(q)}"/>`
        + T((x1 + x2) / 2 - 4, (y1 + y2) / 2 + (y2 < y1 ? -6 : 15), fr(q), "middle", 12, "f-txt vz-lab f-halo-t" + (on ? " f-accent" : ""));
      const suivie = (id) => k >= 3 && st.b.startsWith(id);
      if (k >= 1) g += `<g opacity="${op(1).toFixed(2)}">` + ["R", "V"].map((a) => br(X0, Y0, X1 - 11, Y1[a], p1(a), a, suivie(a)) + boule(X1, Y1[a], a)).join("") + `</g>`;
      if (k >= 2) g += `<g opacity="${op(2).toFixed(2)}">` + BR.map((b) => br(X1 + 11, Y1[b[0]], X2 - 11, Y2[b], p2(b[0], b[1]), b, suivie(b)) + boule(X2, Y2[b], b[1])).join("") + `</g>`;
      for (const b of BR) {
        const vis = k >= 4 || (k >= 3 && b === st.b);
        if (vis) g += `<g opacity="${(k >= 4 && b !== st.b ? op(4) : k >= 3 ? op(3) : 1).toFixed(2)}" class="vz-feuille" data-b="${b}" data-prod="${fr(prod(b))}">` + T(X2 + 15, Y2[b] + 4, fr(p1(b[0])) + " · " + fr(p2(b[0], b[1])) + " = ", "start", 10, "f-txt") + T(318, Y2[b] + 4, fr(prod(b)), "end", 12, "f-txt vz-lab" + (b === st.b ? " f-accent" : "")) + `</g>`;
      }
      g += T(X1, Y0 + 4, "1er tirage", "middle", 10, "f-txt muted") + T(X2, Y0 + 4, "2e tirage", "middle", 10, "f-txt muted");
      svg.innerHTML = g;
      const q = prod(st.b), a = st.b[0], c = st.b[1], tot = BR.map(prod), D = tot[0][1];
      const lignes = [
        `① 1er tirage : ${fr(p1("R"))} pour une rouge, ${fr(p1("V"))} pour une verte ; ${fr(p1("R"))} + ${fr(p1("V"))} = 1`,
        st.m === "avec" ? `② 2e tirage, avec remise : l'urne est la même, ${fr(p1("R"))} et ${fr(p1("V"))} sur chaque branche`
          : `② 2e tirage, sans remise : il reste ${N - 1} boules ; après une rouge ${fr(p2("R", "R"))} et ${fr(p2("R", "V"))}, après une verte ${fr(p2("V", "R"))} et ${fr(p2("V", "V"))}`,
        `③ ${NOM[a]} puis ${NOM[c]} : on suit la branche et on multiplie, ${fr(p1(a))} · ${fr(p2(a, c))} = <b class="vz-prod">${fr(q)}</b>`,
        `④ toutes les branches : ${tot.map(fr).join(" + ")} = <span class="vz-somme">${D}/${D}</span> = <b>1</b>`];
      out.innerHTML = lignes.slice(0, k).map((t, i) => `<div${i === k - 1 ? "" : ' class="small muted"'}>${t}</div>`).join("")
        + (k >= 4 ? `<div><b class="vz-v">Sur une branche : on multiplie. Toutes les issues ensemble : la somme vaut 1.</b></div>` : k ? "" : `<div class="small muted">Que se passe-t-il au 1er tirage ? ▶ ou le curseur</div>`);
      if (+rg.value !== st.s) rg.value = st.s;
    };
    const set = (v) => { st.s = Math.max(0, Math.min(400, Math.round(+v))); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; draw(); });
    segOn(box, ".vz-br", (b) => { st.b = b; if (st.s < 300) st.s = 300; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(); ctl.branche = (b) => box.querySelector('.vz-br button[data-m="' + b + '"]').click();
    draw(); anime(box, { min: 0, max: 400, dur: 8, pas: 1 }, () => st.s, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 16. Homothétie : centre O, rapport k (négatif compris) ----------
  // Un point : la droite (OM) graduée (O = 0, M = 1) ; M' est à la graduation k, donc OM' = |k| · OM, du même côté que M si
  // k > 0, de l'autre côté de O si k < 0. Une figure : triangle ABC et son image (côtés parallèles, longueurs × |k|).
  const homothetie = (box) => {
    const M = [2, 1], TRI = { A: [1, 0.5], B: [2, 0.5], C: [1.5, 1.5] }, st = { k: calme() ? 2 : -2, m: "point" };
    box.innerHTML = `<p class="vz-sens">L'image M' est sur la droite OM, à |k| fois la distance OM : du côté de M si k est positif, de l'autre côté de O si k est négatif.</p>
      <div class="seg vz-mode" role="group" aria-label="objet">${[["point", "Un point"], ["fig", "Une figure"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 228" role="img" aria-label="homothétie de centre O et de rapport k"></svg>
      ${ctlHtml({ lab: "Rapport k", min: -2, max: 3, step: 0.5, val: st.k })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const u = 24, X = (x) => 136 + x * u, Y = (y) => 132 - y * u; // x ∈ [−5,5 ; 7,5], y ∈ [−3,5 ; 5,3]
    const im = (p) => [st.k * p[0], st.k * p[1]];
    const ctl = { st, kind: "homothetie", M, TRI, im };
    const pt = (p, nom, cls, dx = 7, dy = -7, id = "") => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="4.5" class="${cls}"${id ? ` data-id="${id}" data-x="${+p[0].toFixed(9)}" data-y="${+p[1].toFixed(9)}"` : ""}/>` + T(X(p[0]) + dx, Y(p[1]) + dy, nom, dx < 0 ? "end" : "start", 13, "f-txt vz-lab f-halo-t");
    const draw = () => {
      const k = st.k, ak = Math.abs(k);
      let g = "";
      for (let i = -5; i <= 7; i++) g += L(X(i), Y(-3.5), X(i), Y(5.3), "f-grid", 0.5);
      for (let j = -3; j <= 5; j++) g += L(X(-5.5), Y(j), X(7.5), Y(j), "f-grid", 0.5);
      if (st.m === "point") {
        // droite (OM) graduée : graduation t au point t · M
        const a = -2.6, b = 3.5;
        g += L(X(a * M[0]), Y(a * M[1]), X(b * M[0]), Y(b * M[1]), "f-line", 1.3);
        const nx = -M[1], ny = M[0], nn = Math.hypot(nx, ny);
        for (let t = -2.5; t <= 3.01; t += 0.5) { const x = X(t * M[0]), y = Y(t * M[1]), e = Number.isInteger(t) ? 6 : 3.5;
          g += L(x - (nx / nn) * e, y + (ny / nn) * e, x + (nx / nn) * e, y - (ny / nn) * e, "f-line", 1.2);
          if (Number.isInteger(t) && t !== 0 && t !== 1) g += T(x + 9, y + 15, nb(t), "middle", 10, "f-txt muted f-tick vz-grad"); }
        g += T(X(0) + 9, Y(0) + 15, "0", "middle", 10, "f-txt muted f-tick") + T(X(M[0]) + 9, Y(M[1]) + 15, "1", "middle", 10, "f-txt muted f-tick");
        if (k) g += L(X(0), Y(0), X(k * M[0]), Y(k * M[1]), "f-accent", 3.2);
        g += pt([0, 0], "O", "f-dot vz-centre", -8, -7) + pt(M, "M", "vz-pt-m", -8, -8, "M");
        if (k) g += pt(im(M), "M'", "f-dot vz-img", 8, -8, "M'");
      } else {
        const ks = Object.keys(TRI), Q = (p) => P(ks.map((n) => [X(p(TRI[n])[0]), Y(p(TRI[n])[1])]));
        for (const n of ks) { const p = TRI[n], q = im(p), far = (s) => [s * p[0], s * p[1]], t0 = Math.min(0, k) - 0.3, t1 = Math.max(1, k) + 0.3;
          g += L(X(far(t0)[0]), Y(far(t0)[1]), X(far(t1)[0]), Y(far(t1)[1]), "f-grid", 1.1, "4 3"); }
        g += `<polygon points="${Q((p) => p)}" class="vz-a"/>`;
        if (k) g += `<polygon points="${Q(im)}" class="vz-ab vz-imgfig"/>`;
        g += pt([0, 0], "O", "f-dot vz-centre", -8, -7);
        for (const n of ks) { g += pt(TRI[n], n, "vz-pt-m", n === "C" ? -7 : 6, n === "C" ? -7 : 14, n); if (k) { const q = im(TRI[n]); g += pt(q, n + "'", "f-dot vz-img", 7, k < 0 ? 14 : -7, n + "'"); } }
      }
      svg.innerHTML = g;
      const kt = nb(k), cote = k > 0 ? "du même côté que M" : "de l'autre côté de O";
      const nat = k === 0 ? "" : ak > 1 ? "agrandissement" : ak < 1 ? "réduction" : k === 1 ? "rien ne bouge" : "même taille, demi-tour autour de O";
      out.innerHTML = k === 0
        ? `<div>k = 0 : tous les points vont en O. On ne prend jamais k = 0 pour une homothétie.</div>`
        : st.m === "point"
          ? `<div class="small">① la droite (OM) ② on la gradue : O = 0, M = 1 ③ M' est à la graduation <b>${kt}</b></div>`
            + `<div>k = ${kt} : M' est ${cote}, <b>OM' = ${k < 0 ? "|" + kt + "| · OM = " : ""}${nb(ak)} · OM</b>${nat ? " (" + nat + ")" : ""}</div>`
          : `<div class="small">chaque sommet : sur la droite qui le relie à O, à la graduation k = ${kt}</div>`
            + `<div>côtés de l'image parallèles à ceux de ABC, longueurs × <b>${nb(ak)}</b>${k < 0 ? " ; k < 0 : la figure a fait un demi-tour autour de O" : ""}${nat && k > 0 ? " (" + nat + ")" : ""}</div>`;
      if (+rg.value !== k) rg.value = k;
    };
    const set = (v) => { st.k = Math.max(-2, Math.min(3, Math.round(+v * 2) / 2)); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: -2, max: 3, dur: 8, pas: 0.5 }, () => st.k, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 17. Notation scientifique : zoom de l'atome à la galaxie ; l'exposant compte les déplacements de la virgule ----------
  // Chaque objet : a · 10ⁿ m (valeurs arrondies, jamais celles des défis de la leçon sci : 4,5 · 10⁶, 4,5 · 10⁻⁴, 4,5 · 10²).
  // Pour chaque objet (100 crans du curseur) : le nombre écrit en entier, puis la virgule saute rang par rang jusqu'après le
  // premier chiffre non nul ; n = nombre de sauts (vers la gauche : positif ; vers la droite : négatif).
  const OBJ = [["un atome", "⚛️", "1", -10], ["un virus", "🦠", "1,2", -7], ["un globule rouge", "🩸", "7", -6], ["une feuille de papier (épaisseur)", "📄", "1", -4],
    ["une fourmi", "🐜", "3", -3], ["un élève", "🧍", "1,6", 0], ["le Mont Blanc (altitude)", "🏔️", "4,8", 3], ["la Terre (diamètre)", "🌍", "1,27", 7],
    ["la distance Terre–Soleil", "☀️", "1,5", 11], ["la Voie lactée (diamètre)", "🌌", "1", 21]].map(([nom, ic, a, n]) => ({ nom, ic, a, n }));
  const sci = (box) => {
    const K = OBJ.length, st = { s: calme() ? 790 : 0 };
    box.innerHTML = `<p class="vz-sens">Chaque cran du zoom multiplie par 10. L'exposant compte de combien de rangs la virgule se déplace.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 250" role="img" aria-label="échelle des puissances de 10 et déplacement de la virgule"></svg>
      ${ctlHtml({ lab: "Zoom : de l'atome à la galaxie", min: 0, max: K * 100 - 1, step: 1, val: st.s })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    // écriture décimale : chiffres (sans virgule) et position de la virgule (nombre de chiffres avant elle)
    const ecrit = (o) => { const d = o.a.replace(",", ""), apres = d.length - 1; // a = d[0], d[1..] après la virgule
      if (o.n >= 0) { const ch = d.padEnd(Math.max(d.length, o.n + 1), "0"); return { ch, c0: o.n + 1, c1: 1 }; }
      return { ch: "0".repeat(-o.n) + d, c0: 1, c1: -o.n + 1, apres }; };
    const val = (ch, c) => +(ch.slice(0, c) + "." + ch.slice(c));
    const LX = (n) => 18 + (n + 10) * 9.2; // axe des puissances : 10⁻¹⁰ … 10²¹
    const ctl = { st, kind: "sci", OBJ, ecrit, val, LX };
    const milliers = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
    const decimal = (o) => { const e = ecrit(o), ent = e.ch.slice(0, e.c0).replace(/^0+(?=\d)/, ""), dec = e.ch.slice(e.c0).replace(/0+$/, ""); return milliers(ent) + (dec ? "," + dec : ""); };
    const draw = () => {
      const i = Math.min(K - 1, Math.floor(st.s / 100)), o = OBJ[i], p = (st.s - 100 * i) / 100, e = ecrit(o), N = Math.abs(o.n);
      const j = Math.min(N, Math.floor(cl((p - 0.15) / 0.6) * N + 1e-9)), c = o.n >= 0 ? e.c0 - j : e.c0 + j;
      let g = "";
      // 1. l'axe des puissances de 10
      g += L(LX(-10), 40, LX(21), 40, "f-line", 1.3);
      for (let n = -10; n <= 21; n++) g += L(LX(n), 36, LX(n), 44, "f-line", n % 5 ? 0.8 : 1.4);
      for (const n of [-10, -5, 0, 5, 10, 15, 20]) g += T(LX(n), 58, "10" + sup(n), "middle", 10, "f-txt muted");
      for (const [q, ob] of OBJ.entries()) { const lv = Math.log10(+ob.a.replace(",", ".")) + ob.n;
        g += `<circle cx="${LX(lv).toFixed(1)}" cy="40" r="${q === i ? 6 : 3}" class="${q === i ? "f-dot" : "vz-pt-m"} vz-obj" data-i="${q}" data-lv="${lv.toFixed(6)}"/>`; }
      { const lv = Math.log10(+o.a.replace(",", ".")) + o.n; g += T(Math.max(14, Math.min(306, LX(lv))), 26, o.ic, "middle", 18, "f-txt vz-ic"); }
      g += T(160, 76, "chaque cran : × 10", "middle", 10, "f-txt muted");
      // 2. l'objet et sa taille
      g += T(160, 100, o.nom, "middle", 13, "f-txt vz-lab") + T(160, 118, `≈ ${decimal(o)} m`, "middle", 13, "f-txt");
      // 3. les chiffres et la virgule qui saute
      const n = e.ch.length, w = Math.min(18, 300 / (n + 1)), x0 = 160 - (n * w) / 2, y = 176;
      for (let k = 0; k < n; k++) {
        const gris = o.n < 0 && k < c - 1 && j === N; // zéros de tête devenus inutiles
        g += `<rect x="${(x0 + k * w + 0.5).toFixed(1)}" y="${y - 16}" width="${(w - 1).toFixed(1)}" height="22" rx="3" class="vz-face"${gris ? ' opacity="0.35"' : ""}/>`
          + T(x0 + k * w + w / 2, y, e.ch[k], "middle", Math.min(14, w * 0.9), "f-txt vz-ch");
      }
      // départ de la virgule (pâle), sauts déjà faits (arcs numérotés), virgule actuelle
      const vx = (cc) => x0 + cc * w;
      if (j) g += T(vx(e.c0), y + 8, ",", "middle", 18, "f-txt muted");
      for (let s = 0; s < j; s++) { const a = o.n >= 0 ? e.c0 - s : e.c0 + s, b = o.n >= 0 ? a - 1 : a + 1, xa = vx(a), xb = vx(b), xm = (xa + xb) / 2;
        g += `<path d="M${xa.toFixed(1)} ${y - 19} Q${xm.toFixed(1)} ${y - 34} ${xb.toFixed(1)} ${y - 19}" class="f-jump vz-saut"/>`;
        if (w >= 12 || (s + 1) % 5 === 0 || s === j - 1) g += T(xm, y - 31, s + 1, "middle", 8, "f-txt f-accent"); }
      g += `<g class="vz-virg" data-c="${c}">` + T(vx(c), y + 8, ",", "middle", 22, "f-txt f-accent") + `</g>`;
      g += T(160, 222, j === N ? `${o.a} · 10${sup(o.n)} m` : "", "middle", 16, "f-txt vz-lab vz-res");
      g += T(160, 244, N === 0 ? "la virgule est déjà après le premier chiffre : 10⁰ = 1" : j < N ? (j ? j + " rang" + (j > 1 ? "s" : "") + " vers la " + (o.n > 0 ? "gauche" : "droite") + "…" : "la virgule va se placer après le premier chiffre non nul") : N + " rang" + (N > 1 ? "s" : "") + " vers la " + (o.n > 0 ? "gauche : exposant positif" : "droite : exposant négatif"), "middle", 11, "f-txt muted");
      svg.innerHTML = g;
      out.innerHTML = `<div class="small">① on écrit le nombre : ${decimal(o)} m ② on déplace la virgule jusqu'après le premier chiffre non nul ③ on compte les rangs</div>`
        + (j === N ? `<div><b class="vz-v">${decimal(o)} = ${o.a} · 10<sup>${String(o.n).replace("-", "−")}</sup></b>${N ? " : " + N + " rang" + (N > 1 ? "s" : "") + (o.n > 0 ? " vers la gauche (grand nombre : exposant positif)" : " vers la droite (plus petit que 1 : exposant négatif)") : ""}</div>` : "");
      if (+rg.value !== st.s) rg.value = st.s;
    };
    const set = (v) => { st.s = Math.max(0, Math.min(K * 100 - 1, Math.round(+v))); draw(); };
    ctl.set = set; ctl.objet = (i, fin = true) => set(100 * i + (fin ? 99 : 0));
    draw(); anime(box, { min: 0, max: K * 100 - 1, dur: 30, pas: 1 }, () => st.s, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 18. Tableau de valeurs → points → courbe (linéaire, affine, x²) ----------
  // f(x) = 2x, f(x) = −x + 2, f(x) = x² pour x = −3 … 3 (pas les fonctions des défis de tabval : 2x − 3). Étapes (0 à 800) :
  // une colonne du tableau par étape, le point part de sa case et se pose dans le repère ; ⑧ on relie (x² : d'abord des
  // valeurs intermédiaires, la courbe est arrondie, pas des segments).
  const FCT = { lin: { t: "f(x) = 2x", f: (x) => 2 * x, c: (x) => "2 · " + par(x) }, aff: { t: "f(x) = −x + 2", f: (x) => -x + 2, c: (x) => "−" + par(x) + " + 2" }, car: { t: "f(x) = x²", f: (x) => x * x, c: (x) => par(x) + "²" } };
  const par = (x) => (x < 0 ? "(" + nb(x) + ")" : nb(x));
  const tableau = (box) => {
    const XS = [-3, -2, -1, 0, 1, 2, 3], st = { s: calme() ? 800 : 0, m: "lin" };
    box.innerHTML = `<p class="vz-sens">Chaque colonne du tableau donne un point (x ; f(x)). Les points dessinent la courbe de la fonction.</p>
      <div class="seg vz-mode" role="group" aria-label="fonction">${Object.entries(FCT).map(([k, o], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${o.t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 296" role="img" aria-label="tableau de valeurs, points dans un repère, courbe"></svg>
      ${ctlHtml({ lab: "Étapes", min: 0, max: 800, step: 1, val: st.s })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const CW = 36, CX = (i) => 50 + i * CW, X = (x) => 158 + x * 38, Y = (y) => 196 - y * 10; // repère : x ∈ [−3,5 ; 3,5], y ∈ [−7 ; 9,5]
    const ctl = { st, kind: "tableau", XS, FCT, X, Y };
    const draw = () => {
      const F = FCT[st.m], k = Math.min(8, Math.floor(st.s / 100)), p = (st.s - 100 * k) / 100;
      let g = "";
      // tableau : x en haut, f(x) en dessous ; la colonne k−1 se remplit à l'étape k
      g += `<rect x="8" y="6" width="${CX(7) - 8 + 2}" height="44" rx="4" class="vz-cadre"/>` + L(8, 28, CX(7) + 2, 28, "f-line", 0.8) + L(CX(0) - 2, 6, CX(0) - 2, 50, "f-line", 0.8);
      g += T(29, 22, "x", "middle", 12, "f-txt vz-lab") + T(29, 44, "f(x)", "middle", 11, "f-txt vz-lab");
      for (const [i, x] of XS.entries()) {
        const fait = i < k, cour = i === k - 1 || (i === k && k < 7 && p > 0);
        g += T(CX(i) + CW / 2 - 2, 22, nb(x), "middle", 12, "f-txt");
        g += `<text x="${CX(i) + CW / 2 - 2}" y="44" class="f-txt vz-cell${cour && fait ? " f-accent" : ""}" text-anchor="middle" font-size="12" data-x="${x}">${fait ? nb(F.f(x)) : ""}</text>`;
      }
      // repère
      for (let x = -3; x <= 3; x++) g += L(X(x), Y(-7), X(x), Y(9.5), "f-grid", 0.5);
      for (let y = -6; y <= 9; y++) g += L(X(-3.5), Y(y), X(3.5), Y(y), "f-grid", y % 3 ? 0.35 : 0.6);
      g += L(X(-3.5), Y(0), X(3.5), Y(0), "f-line", 1.2) + L(X(0), Y(-7), X(0), Y(9.5), "f-line", 1.2);
      for (const x of [-3, -2, -1, 1, 2, 3]) g += T(X(x), Y(0) + 13, nb(x), "middle", 9, "f-txt muted f-tick");
      for (const y of [-6, -3, 3, 6, 9]) g += T(X(0) - 5, Y(y) + 3, nb(y), "end", 9, "f-txt muted f-tick");
      // points posés (le point courant part de sa case du tableau)
      for (const [i, x] of XS.entries()) {
        if (i >= k) break;
        const vol = i === k - 1 && k <= 7 ? cl(p / 0.55) : 1, x1 = X(x), y1 = Y(F.f(x)), x0 = CX(i) + CW / 2 - 2, y0 = 40;
        const cx = x0 + (x1 - x0) * vol, cy = y0 + (y1 - y0) * vol;
        if (vol < 1) g += L(x0, y0 + 4, cx, cy, "f-accent", 1.2, "3 3");
        g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" class="f-dot vz-point"${vol === 1 ? ` data-x="${x}" data-y="${F.f(x)}"` : ""}/>`;
      }
      // ⑧ on relie
      if (k >= 7 && st.s > 700) {
        const q = cl((st.s - 700) / 100);
        if (st.m === "car") {
          const mid = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
          for (const x of mid) if (q > 0.1) g += `<circle cx="${X(x).toFixed(1)}" cy="${Y(x * x).toFixed(1)}" r="3" class="vz-pt-m vz-inter" data-x="${x}" data-y="${x * x}"/>`;
        }
        if (q > (st.m === "car" ? 0.45 : 0.1)) {
          const t = cl((q - (st.m === "car" ? 0.45 : 0.1)) / 0.5), xb = -3 + 6 * t, pts = [];
          for (let x = -3; x <= xb + 1e-9; x += 0.1) pts.push([X(x), Y(F.f(x))]);
          if (pts.length > 1) g += `<polyline points="${P(pts)}" class="vz-courbe" fill="none" data-m="${st.m}"/>`;
        }
      }
      g += T(160, 76, F.t, "middle", 13, "f-txt vz-lab");
      svg.innerHTML = g;
      const x = XS[Math.min(6, Math.max(0, k - 1))];
      out.innerHTML = k === 0 ? `<div class="small muted">On calcule f(x) pour chaque x du tableau. ▶ ou le curseur</div>`
        : k <= 7 ? `<div>x = ${nb(x)} : f(${nb(x)}) = ${F.c(x)} = <b>${nb(F.f(x))}</b> → point <b>(${nb(x)} ; ${nb(F.f(x))})</b></div>`
          : `<div>${st.m === "car" ? "Avec des valeurs entre les points (x = 0,5 ; 1,5…), on voit que la courbe est arrondie : on ne relie pas à la règle." : "Les points sont alignés : on les relie à la règle."}</div>`
            + `<div><b class="vz-v">${st.m === "lin" ? "Une droite qui passe par l'origine : fonction linéaire." : st.m === "aff" ? "Une droite qui coupe l'axe vertical en 2 (f(0) = 2) : fonction affine." : "Pas une droite : une parabole (fonction du 2e degré)."}</b></div>`;
      if (+rg.value !== st.s) rg.value = st.s;
    };
    const set = (v) => { st.s = Math.max(0, Math.min(800, Math.round(+v))); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; set(calme() ? 800 : 0); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 800, dur: 12, pas: 1 }, () => st.s, set);
    box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { arbre, homothetie, sci, tableau });
})();

// ---------- Collège 1re–4e et MP — 04.12, Collège : visualisations ★★★ du Collège (tools/visualisations.md n° 9 à 15) : parabole,
// cercle trigonométrique, vecteurs, réciproque, exponentielle contre linéaire,
// suite géométrique (serie : quarts seulement, ses défis demandent 1 + 1/2 + 1/4 + …), valeur absolue, exponentielle contre linéaire, 1/2 + 1/4 + …, valeur absolue. Leçons dans la
// table « 12s » (à partir de la 1re : Collège, MP, France ; jamais en 9e–11e). Règles de l'enseignant : étapes explicites,
// pas de valeur qui se confond avec une constante, pas d'affichage numérique inutile, jamais la réponse d'un défi, 360 px,
// calculs vérifiés sur le dessin (tests/visu.html).
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  const segOn = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(sel + " button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); cb(bt.dataset.m); }));
  const press = (box, sel, m) => box.querySelectorAll(sel + " button").forEach((z) => z.setAttribute("aria-pressed", String(z.dataset.m === m)));
  const par = (v, d = 2) => (v < 0 ? "(" + nb(v, d) + ")" : nb(v, d)); // nombre négatif entre parenthèses dans un calcul
  // terme signé d'un polynôme : « + 3x », « − x », « + 2 » (premier terme sans « + »)
  const terme = (c, s, first) => { if (!c) return ""; const a = Math.abs(c), v = s && a === 1 ? "" : nb(a, 3); return (first ? (c < 0 ? "−" : "") : c < 0 ? " − " : " + ") + v + s; };
  const poly = (a, b, c) => (terme(a, "x²", true) + terme(b, "x", !a) + terme(c, "", !a && !b)) || "0";
  const poly3 = (a, b, c) => poly(+(+a).toFixed(3), +(+b).toFixed(3), +(+c).toFixed(3)); // forme canonique : c peut avoir 3 décimales (0,5 · 1,5² = 1,125)
  // une courbe y = f(x) dans un cadre [x0 ; x1] × [y0 ; y1] : morceaux de polylignes (coupés hors du cadre)
  const courbe = (f, X, Y, x0, x1, y0, y1, n = 240) => { const out = []; let cur = [];
    for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = f(x);
      if (isFinite(y) && y >= y0 && y <= y1) cur.push([X(x), Y(y)]); else { if (cur.length > 1) out.push(cur); cur = []; } }
    if (cur.length > 1) out.push(cur); return out; };
  const grille = (X, Y, x0, x1, y0, y1, pas = 1) => { let g = "";
    for (let i = Math.ceil(x0); i <= x1; i += pas) g += L(X(i), Y(y0), X(i), Y(y1), "f-grid", 0.5);
    for (let j = Math.ceil(y0); j <= y1; j += pas) g += L(X(x0), Y(j), X(x1), Y(j), "f-grid", 0.5);
    return g + L(X(x0), Y(0), X(x1), Y(0), "f-line", 1.2) + L(X(0), Y(y0), X(0), Y(y1), "f-line", 1.2); };

  // ---------- 9. Parabole et ses paramètres : a, b, c (ou a, h, k) ; ouverture, sommet, Δ et zéros ----------
  // Départ y = x² + 2x − 3 (sommet (−1 ; −4), zéros −3 et 1) : jamais les paraboles des défis (x² − 4x + 3, x² − 6x + 5,
  // x² − 8x + 20, (x + 3)² − 4, x² − 4x + c). ▶ fait glisser c (ou k) de −6 à 6 : deux zéros, un seul, aucun.
  const parabole = (box) => {
    const st = { m: "abc", a: 1, b: 2, c: -3, h: -1, k: -4 };
    const XA = -10, XB = 10, YA = -8, YB = 8, u = 15, X = (x) => 10 + (x - XA) * u, Y = (y) => 6 + (YB - y) * u;
    box.innerHTML = `<p class="vz-sens">Bouge un paramètre et regarde ce qui change : l'ouverture, le sommet, les zéros (là où la parabole coupe l'axe des x).</p>
      <div class="seg vz-mode" role="group" aria-label="écriture">${[["abc", "y = ax² + bx + c"], ["can", "y = a(x − h)² + k"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 252" role="img" aria-label="parabole dans un repère, son sommet et ses zéros"></svg>
      <label class="vz-range vz-p1"><span class="small muted">a</span><input type="range" min="-2" max="2" step="0.5" value="1" aria-label="a"></label>
      <label class="vz-range vz-p2"><span class="small muted">b</span><input type="range" min="-6" max="6" step="1" value="2" aria-label="b"></label>
      ${ctlHtml({ lab: "c", min: -6, max: 6, step: 1, val: st.c })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), r1 = box.querySelector(".vz-p1 input"), r2 = box.querySelector(".vz-p2 input"), r3 = box.querySelector(".vz-ctl input");
    const l1 = box.querySelector(".vz-p1 span"), l2 = box.querySelector(".vz-p2 span"), l3 = box.querySelector(".vz-ctl .vz-range span");
    // coefficients a, b, c de la parabole affichée (dans les deux écritures)
    const coef = () => st.m === "abc" ? [st.a, st.b, st.c] : [st.a, -2 * st.a * st.h, st.a * st.h * st.h + st.k];
    const ctl = { st, kind: "parabole", coef, X, Y };
    const draw = () => {
      const [a, b, c] = coef(), f = (x) => a * x * x + b * x + c, cs = st.m === "can";
      let g = grille(X, Y, XA, XB, YA, YB);
      for (const i of [-8, -4, 4, 8]) g += T(X(i), Y(0) + 12, nb(i), "middle", 9, "f-txt muted f-tick");
      for (const j of [-4, 4]) g += T(X(0) - 4, Y(j) + 3, nb(j), "end", 9, "f-txt muted f-tick");
      for (const pts of courbe(f, X, Y, XA, XB, YA - 0.5, YB + 0.5)) g += `<polyline points="${P(pts)}" class="f-blue vz-parab" stroke-width="2.4" fill="none"/>`;
      let txt = "";
      if (!a) {
        txt = `<div>a = 0 : y = ${poly(0, b, c)}, il n'y a plus de x² : <b>ce n'est plus une parabole</b>${b ? ", c'est une droite" : ""}.</div>`;
      } else {
        const h = -b / (2 * a), k = f(h), D = b * b - 4 * a * c, dans = h >= XA && h <= XB && k >= YA && k <= YB;
        g += L(X(h), Y(YA), X(h), Y(YB), "f-grid", 1.2, "5 4");
        const zs = Math.abs(D) < 1e-9 ? [h] : D > 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((s, t) => s - t) : [];
        for (const z of zs) if (z >= XA && z <= XB) g += `<circle cx="${X(z).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="5" class="vz-zero" data-x="${+z.toFixed(9)}"/>`;
        if (dans) g += `<circle cx="${X(h).toFixed(1)}" cy="${Y(k).toFixed(1)}" r="5" class="f-dot vz-sommet" data-x="${+h.toFixed(9)}" data-y="${+k.toFixed(9)}"/>` + T(X(h) + 8, Y(k) + (a > 0 ? 16 : -8), "S", "start", 13, "f-txt vz-lab f-halo-t");
        const ent = (v) => Math.abs(v - Math.round(v * 100) / 100) < 1e-7, /* valeur exacte au centième près : « = », sinon « ≈ » */ zt = (z) => (ent(z) ? "= " : "≈ ") + nb(z);
        const eq = cs ? `y = ${a === 1 ? "" : a === -1 ? "−" : nb(a)}${st.h ? "(x " + (st.h > 0 ? "− " : "+ ") + nb(Math.abs(st.h)) + ")²" : "x²"}${st.k ? (st.k > 0 ? " + " : " − ") + nb(Math.abs(st.k)) : ""}` : "y = " + poly(a, b, c);
        txt = `<div class="vz-eq"><b>${eq}</b>${cs ? ` <span class="small muted">(développée : y = ${poly3(a, b, c)})</span>` : ""}</div>`
          + `<div class="small">① a = ${nb(a)} ${a > 0 ? "> 0 : ouverte vers le haut ∪" : "< 0 : ouverte vers le bas ∩"}${Math.abs(a) > 1 ? ", plus étroite que x²" : Math.abs(a) < 1 ? ", plus large que x²" : ""}</div>`
          + (cs ? `<div class="small">② le sommet se lit dans l'écriture : <b>S(${nb(st.h)} ; ${nb(st.k)})</b>${dans ? "" : " (hors de la figure)"}</div>`
            : `<div class="small">② sommet : x = −b ÷ (2a) = ${nb(-b)} ÷ ${par(2 * a)} = ${nb(h)}, y = ${nb(k)} : <b>S(${nb(h)} ; ${nb(k)})</b>${dans ? "" : " (hors de la figure)"}</div>`)
          + `<div class="small">③ Δ = b² − 4ac = ${par(b, 3)}² − 4 · ${par(a)} · ${par(c, 3)} = <b class="vz-delta">${nb(D, 4)}</b></div>`
          + `<div>${D > 1e-9 ? `Δ > 0 : <b>deux zéros</b>, x₁ ${zt(zs[0])} et x₂ ${zt(zs[1])}`
            : Math.abs(D) < 1e-9 ? `Δ = 0 : <b>un seul zéro</b>, x = ${nb(h)} : le sommet touche l'axe des x`
            : `Δ < 0 : <b>aucun zéro</b> : la parabole ne touche pas l'axe des x`}</div>`;
      }
      svg.innerHTML = g; out.innerHTML = txt;
      const v = cs ? [st.a, st.h, st.k] : [st.a, st.b, st.c], nm = cs ? ["a", "h", "k"] : ["a", "b", "c"];
      [l1, l2, l3].forEach((e, i) => (e.textContent = nm[i] + " = " + nb(v[i])));
      if (+r1.value !== v[0]) r1.value = v[0]; if (+r2.value !== v[1]) r2.value = v[1]; if (+r3.value !== v[2]) r3.value = v[2];
    };
    const q = (v, p, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v / p) * p)) + 0; // valeur sur la grille du curseur
    // set(a, b, c) (ou set(a, h, k) en forme canonique) ; un seul argument = le paramètre animé (c ou k)
    const set = (...v) => {
      if (v.length === 1) { if (st.m === "abc") st.c = q(v[0], 1, -6, 6); else st.k = q(v[0], 0.5, -6, 6); }
      else { st.a = q(v[0], 0.5, -2, 2); if (st.m === "abc") { st.b = q(v[1], 1, -6, 6); st.c = q(v[2], 1, -6, 6); } else { st.h = q(v[1], 0.5, -4, 4); st.k = q(v[2], 0.5, -6, 6); } }
      draw(); };
    // changer d'écriture : même parabole quand elle tombe sur les crans des curseurs (sinon la plus proche)
    const mode = (m) => {
      if (m === st.m) return;
      if (m === "can" && st.a) { st.h = q(-st.b / (2 * st.a), 0.5, -4, 4); st.k = q(st.c - (st.b * st.b) / (4 * st.a), 0.5, -6, 6); }
      if (m === "abc") { const [, b, c] = coef(); st.b = q(b, 1, -6, 6); st.c = q(c, 1, -6, 6); }
      st.m = m; press(box, ".vz-mode", m);
      const can = m === "can"; r2.setAttribute("aria-label", can ? "h" : "b"); r3.setAttribute("aria-label", can ? "k" : "c");
      r2.min = can ? -4 : -6; r2.max = can ? 4 : 6; r2.step = can ? 0.5 : 1; r3.step = can ? 0.5 : 1;
      draw(); };
    segOn(box, ".vz-mode", mode);
    r1.addEventListener("input", () => { st.a = q(r1.value, 0.5, -2, 2); draw(); });
    r2.addEventListener("input", () => { if (st.m === "abc") st.b = q(r2.value, 1, -6, 6); else st.h = q(r2.value, 0.5, -4, 4); draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: -6, max: 6, dur: 8, pas: 0.5 }, () => (st.m === "abc" ? st.c : st.k), set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 10. Cercle trigonométrique : M tourne ; cos = abscisse, sin = ordonnée ; la courbe se déroule à côté ----------
  // Pas de valeurs numériques de cos et sin (les défis demandent cos 120°, sin(180° + α)…) : on lit des longueurs et des signes.
  // Pas de radians (défis de trigcercle : π/6, 135° = k · π/4). θ de 0° à 360° par 5° ; ▶ fait un tour complet.
  const cercletrig = (box) => {
    const st = { t: calme() ? 120 : 0, m: "sin" }, R = 56, CX = 64, CY = 80, GX = 136, GW = 176, gx = (t) => GX + (t / 360) * GW;
    box.innerHTML = `<p class="vz-sens">Le point M tourne sur un cercle de rayon 1. Son abscisse, c'est le cosinus ; son ordonnée, c'est le sinus.</p>
      <div class="seg vz-mode" role="group" aria-label="courbe">${[["sin", "Sinus"], ["cos", "Cosinus"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 160" role="img" aria-label="cercle trigonométrique et courbe qui se déroule"></svg>
      ${ctlHtml({ lab: "Angle θ", min: 0, max: 360, step: 5, val: st.t })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const ctl = { st, kind: "cercletrig", R, CX, CY, GX, GW };
    const draw = () => {
      const t = st.t, r = (t * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), mx = CX + R * c, my = CY - R * s, sinM = st.m === "sin";
      const f = sinM ? Math.sin : Math.cos, v = sinM ? s : c;
      let g = "";
      // cercle et axes
      g += L(CX - R - 8, CY, CX + R + 8, CY, "f-line", 1.2) + L(CX, CY - R - 8, CX, CY + R + 8, "f-line", 1.2);
      g += `<circle cx="${CX}" cy="${CY}" r="${R}" class="f-grid vz-cercle" stroke-width="1.6" fill="none"/>`;
      g += T(CX + R + 3, CY + 12, "1", "start", 9, "f-txt muted f-tick") + T(CX - R - 3, CY + 12, "−1", "end", 9, "f-txt muted f-tick") + T(CX - 4, CY - R - 2, "1", "end", 9, "f-txt muted f-tick") + T(CX - 4, CY + R + 9, "−1", "end", 9, "f-txt muted f-tick");
      // arc de l'angle θ (depuis (1 ; 0), sens inverse des aiguilles d'une montre)
      if (t > 0 && t < 360) { const ra = 15; g += `<path d="M ${CX + ra} ${CY} A ${ra} ${ra} 0 ${t > 180 ? 1 : 0} 0 ${(CX + ra * c).toFixed(1)} ${(CY - ra * s).toFixed(1)}" class="f-accent" fill="none" stroke-width="1.6"/>`; }
      g += L(CX, CY, mx, my, "f-line", 1.4);
      // projections : cos sur l'axe horizontal (bleu), sin sur l'axe vertical (or)
      g += L(mx, my, mx, CY, "f-grid", 1.2, "3 3") + L(mx, my, CX, my, "f-grid", 1.2, "3 3");
      g += `<line x1="${CX}" y1="${CY}" x2="${mx.toFixed(2)}" y2="${CY}" class="f-blue vz-cos" stroke-width="${sinM ? 3.4 : 4.4}" data-v="${+c.toFixed(9)}"/>`;
      g += `<line x1="${CX}" y1="${CY}" x2="${CX}" y2="${my.toFixed(2)}" class="vz-courbe vz-sin" stroke-width="${sinM ? 4.4 : 3.4}" data-v="${+s.toFixed(9)}"/>`;
      g += `<circle cx="${mx.toFixed(2)}" cy="${my.toFixed(2)}" r="5" class="f-dot vz-m" data-x="${+c.toFixed(9)}" data-y="${+s.toFixed(9)}"/>` + T(mx - 11 * c - 9 * s, my + 11 * s - 9 * c + 4, "M", "middle", 12, "f-txt vz-lab f-halo-t"); /* « M » à l'intérieur du cercle, à côté du rayon (jamais coupé au bord) */
      // graphe : θ de 0 à 360° en abscisse, même unité verticale que le cercle (rayon 1 = R px)
      g += L(GX, CY, GX + GW + 4, CY, "f-line", 1.2) + L(GX, CY - R - 8, GX, CY + R + 8, "f-line", 1.2) + L(GX - 3, CY - R, GX + GW, CY - R, "f-grid", 0.6, "2 3") + L(GX - 3, CY + R, GX + GW, CY + R, "f-grid", 0.6, "2 3");
      for (const a of [90, 180, 270, 360]) g += L(gx(a), CY - 3, gx(a), CY + 3, "f-line", 1.2) + T(gx(a), CY + 14, a + "°", "middle", 9, "f-txt muted f-tick");
      g += T(GX + GW, CY - R - 12, "θ ↦ " + (sinM ? "sin θ" : "cos θ"), "end", 11, sinM ? "f-txt vz-lab" : "f-txt f-blue");
      // la courbe déroulée de 0 à θ, la suite en pointillé pâle
      const pts = (a0, a1) => { const q = []; for (let a = a0; a <= a1 + 1e-9; a += 2.5) q.push([gx(a), CY - R * f((a * Math.PI) / 180)]); return q; };
      g += `<polyline points="${P(pts(0, 360))}" class="f-grid" fill="none" stroke-width="1.2" stroke-dasharray="3 4"/>`;
      if (t > 0) g += `<polyline points="${P(pts(0, t))}" class="${sinM ? "vz-courbe" : "f-blue"} vz-trace" fill="none" stroke-width="2.4"/>`;
      // report de la valeur au-dessus de θ : pour le sinus, le trait horizontal part de M (même hauteur) ;
      // pour le cosinus, la longueur horizontale du cercle est redressée verticalement sur le graphe
      const px = gx(t), py = CY - R * v;
      if (sinM) g += L(mx, my, px, py, "f-grid", 1.2, "4 3");
      g += `<line x1="${px.toFixed(2)}" y1="${CY}" x2="${px.toFixed(2)}" y2="${py.toFixed(2)}" class="${sinM ? "vz-courbe" : "f-blue"} vz-report" stroke-width="3" data-t="${t}" data-v="${+v.toFixed(9)}"/>`;
      g += `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="4" class="f-dot vz-pc" data-t="${t}" data-v="${+v.toFixed(9)}"/>`;
      svg.innerHTML = g;
      const sg = (x) => (Math.abs(x) < 1e-9 ? "= 0" : x > 0 ? "> 0" : "< 0"), q = t % 90 === 0 ? 0 : Math.floor((t % 360) / 90) + 1;
      const ou = (x, pos, neg) => (Math.abs(x) < 1e-9 ? "sur l'axe" : x > 0 ? pos : neg);
      lab.textContent = "Angle θ = " + t + "°";
      out.innerHTML = `<div class="small">① M a tourné de <b>θ = ${t}°</b> depuis le point (1 ; 0), dans le sens inverse des aiguilles d'une montre${q ? " (" + q + "e quadrant)" : ""}</div>`
        + `<div class="small">② on projette M sur l'axe horizontal : <b>cos θ</b> = abscisse de M, ${ou(c, "à droite de O", "à gauche de O")} : cos θ <span class="vz-sc">${sg(c)}</span></div>`
        + `<div class="small">③ on projette M sur l'axe vertical : <b>sin θ</b> = ordonnée de M, ${ou(s, "au-dessus de O", "au-dessous de O")} : sin θ <span class="vz-ss">${sg(s)}</span></div>`
        + `<div class="small">④ on reporte ${sinM ? "sin θ" : "cos θ"} sur le graphe, à la verticale de θ : la courbe se déroule</div>`
        + (t >= 360 ? `<div><b class="vz-v">Un tour complet : M revient au départ, la courbe recommence. Période 360°.</b></div>` : `<div class="small muted">cos θ et sin θ restent entre −1 et 1 : M ne sort jamais du cercle.</div>`);
      if (+rg.value !== t) rg.value = t;
    };
    const set = (v) => { st.t = Math.max(0, Math.min(360, Math.round(+v / 5) * 5)); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 360, dur: 10, pas: 5 }, () => st.t, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 11. Vecteurs : somme (parallélogramme, Chasles), produit par un réel k (négatif compris) ----------
  // Somme : u = (5 ; 1), v = (2 ; 4) ; k · u : u = (2 ; 1), k de −2 à 2 (jamais les vecteurs des défis de la leçon vecteurs :
  // (1 ; 3), (4 ; 1), A(−2 ; −1) → B(3 ; 3), (2 ; 3)).
  // Somme : étapes 0 à 300 (① les deux vecteurs ② on les recopie bout à bout ③ la diagonale / le raccourci ④ les composantes).
  const vecteurs = (box) => {
    const U = [5, 1], V = [2, 4], W = [2, 1], A = [1, 1], O2 = [5, 3], st = { m: "para", p: calme() ? 300 : 0, k: calme() ? 2 : -2 };
    const XA = -1, XB = 11, YA = -1, YB = 7, u = 26, X = (x) => 4 + (x - XA) * u, Y = (y) => 6 + (YB - y) * u;
    const vec = (t) => `<span class="vz-vec">${t}</span>`;
    box.innerHTML = `<p class="vz-sens">Un vecteur, c'est un déplacement : une direction, un sens, une longueur. On peut le déplacer sans le changer.</p>
      <div class="seg vz-mode" role="group" aria-label="opération">${[["para", "Parallélogramme"], ["chasles", "Chasles"], ["k", "k · u"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="vecteurs dans un quadrillage"></svg>
      ${ctlHtml({ lab: "Étapes", min: 0, max: 300, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const ctl = { st, kind: "vecteurs", U, V, W, A, O2, X, Y };
    const cl = (v) => Math.max(0, Math.min(1, v)), ease = (e) => e * e * (3 - 2 * e);
    // flèche de p à q (en unités) ; data-id, data-a (origine), data-b (extrémité) pour les tests
    const fl = (p, q, cls, w, id) => { const x1 = X(p[0]), y1 = Y(p[1]), x2 = X(q[0]), y2 = Y(q[1]), d = Math.hypot(x2 - x1, y2 - y1);
      const dat = id ? ` data-id="${id}" data-a="${p.map((z) => +z.toFixed(9))}" data-b="${q.map((z) => +z.toFixed(9))}"` : "";
      if (d < 1) return `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.5" class="${cls} vz-fl"${dat}/>`;
      const ex = (x2 - x1) / d, ey = (y2 - y1) / d, hl = Math.min(11, d * 0.45), hw = hl * 0.5, bx = x2 - ex * hl, by = y2 - ey * hl;
      return `<g class="vz-fl"${dat}><line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" class="${cls}" stroke-width="${w}"/><polygon points="${P([[x2, y2], [bx - ey * hw, by + ex * hw], [bx + ey * hw, by - ex * hw]])}" class="${cls}" stroke-width="1"/></g>`; };
    // nom d'un vecteur dans la figure : lettres et petite flèche au-dessus
    const nom = (x, y, t, cls) => { const w = t.length * 6.4; return T(x, y, t, "middle", 13, "f-txt vz-lab f-halo-t " + cls) + `<g class="${cls}">` + L(x - w / 2, y - 13, x + w / 2, y - 13, cls, 1.3) + `<polygon points="${P([[x + w / 2 + 3, y - 13], [x + w / 2 - 2, y - 16], [x + w / 2 - 2, y - 10]])}" class="${cls}"/></g>`; };
    const add = (p, q, t = 1) => [p[0] + t * q[0], p[1] + t * q[1]];
    const pt = (p, n, dx, dy) => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.5" class="f-dot"/>` + T(X(p[0]) + dx, Y(p[1]) + dy, n, "middle", 12, "f-txt vz-lab f-halo-t");
    const mode = (m) => {
      st.m = m; press(box, ".vz-mode", m);
      const k = m === "k"; rg.min = k ? -2 : 0; rg.max = k ? 2 : 300; rg.step = k ? 0.5 : 1; o.min = +rg.min; o.max = +rg.max; o.pas = k ? 0.5 : 1;
      if (!k) st.p = calme() ? 300 : 0; draw(); };
    const draw = () => {
      let g = "";
      for (let i = XA; i <= XB; i++) g += L(X(i), Y(YA), X(i), Y(YB), "f-grid", 0.5);
      for (let j = YA; j <= YB; j++) g += L(X(XA), Y(j), X(XB), Y(j), "f-grid", 0.5);
      let txt = "";
      if (st.m === "k") {
        const k = st.k, ku = [k * W[0], k * W[1]];
        g += fl(O2, add(O2, W), "vz-vu", 2, "u") + nom(X(O2[0] + 1), Y(O2[1] + 0.5) - 10, "u", "vz-vu");
        if (k) g += fl(O2, add(O2, ku), "vz-vs", 3.6, "ku") + nom(X(O2[0] + ku[0] / 2) + 16 * (k < 0 ? -1 : 1), Y(O2[1] + ku[1] / 2) + 22, "k·u", "vz-vs");
        g += pt(O2, "", 0, 0);
        const kt = nb(k), ak = Math.abs(k);
        lab.textContent = "k = " + kt;
        txt = `<div class="small">① ${vec("u")} = (${W[0]} ; ${W[1]})</div>`
          + `<div class="small">② on multiplie chaque composante par k = ${kt} : k · ${vec("u")} = (${kt} · ${W[0]} ; ${kt} · ${W[1]}) = <b class="vz-ku">(${nb(ku[0])} ; ${nb(ku[1])})</b></div>`
          + (k === 0 ? `<div>k = 0 : le vecteur nul, aucun déplacement.</div>`
            : `<div>③ ${k > 0 ? "k > 0 : même sens que " + vec("u") : "k < 0 : <b>sens contraire</b> de " + vec("u")}, même direction ; longueur × ${nb(ak)}${ak > 1 ? " (plus long)" : ak < 1 ? " (plus court)" : " (même longueur)"}</div>`);
      } else {
        const p = st.p, e1 = ease(cl(p / 100)), e2 = ease(cl((p - 100) / 100)), fin = p >= 200, B = add(A, U), C = add(B, V), S = add(U, V);
        lab.textContent = "Étapes";
        if (st.m === "para") {
          const D = add(A, V);
          if (p > 0) { g += fl(add(A, U, e1), add(add(A, U, e1), V), "vz-vv vz-copie", 2, "v2") + fl(add(A, V, e1), add(add(A, V, e1), U), "vz-vu vz-copie", 2, "u2"); }
          g += fl(A, B, "vz-vu", 2.6, "u") + fl(A, D, "vz-vv", 2.6, "v");
          if (p > 100) g += fl(A, add(A, S, e2), "vz-vs", 3.4, "s");
          g += nom(X(A[0] + U[0] / 2), Y(A[1] + U[1] / 2) + 24, "u", "vz-vu") + nom(X(A[0] + V[0] / 2) - 14, Y(A[1] + V[1] / 2), "v", "vz-vv");
          if (fin) g += nom(X(A[0] + 3.5) - 6, Y(A[1] + 2.5) - 8, "u + v", "vz-vs");
          g += pt(A, "A", -9, 4);
          const L1 = ["① " + vec("u") + " et " + vec("v") + " partent du même point A",
            "② on recopie " + vec("v") + " au bout de " + vec("u") + ", et " + vec("u") + " au bout de " + vec("v") + " : un parallélogramme",
            "③ la diagonale issue de A, c'est " + vec("u") + " + " + vec("v")];
          txt = L1.slice(0, p <= 0 ? 1 : p < 100 ? 2 : 3).map((t) => `<div class="small">${t}</div>`).join("");
        } else {
          const vb = add(A, U, e1);
          g += fl(A, B, "vz-vu", 2.6, "u") + fl(vb, add(vb, V), "vz-vv", 2.6, "v");
          if (p > 100) g += fl(A, add(A, S, e2), "vz-vs", 3.4, "s");
          g += nom(X(A[0] + U[0] / 2), Y(A[1] + U[1] / 2) + 24, "AB", "vz-vu") + nom(X(vb[0] + V[0] / 2) + 18, Y(vb[1] + V[1] / 2) + 4, "BC", "vz-vv");
          if (fin) g += nom(X(A[0] + 3.5) - 16, Y(A[1] + 2.5) - 8, "AC", "vz-vs");
          g += pt(A, "A", -9, 4) + pt(B, "B", 9, 14) + (p >= 100 ? pt(C, "C", 0, -9) : "");
          const L1 = ["① " + vec("AB") + " = " + vec("u") + " : on va de A à B",
            "② on place " + vec("v") + " au bout de " + vec("u") + " : " + vec("BC") + " = " + vec("v") + ", on va de B à C",
            "③ de A à C directement : " + vec("AB") + " + " + vec("BC") + " = " + vec("AC") + " (relation de Chasles)"];
          txt = L1.slice(0, p <= 0 ? 1 : p < 100 ? 2 : 3).map((t) => `<div class="small">${t}</div>`).join("");
        }
        if (fin) txt += `<div class="small">④ composantes : ${vec("u")} + ${vec("v")} = (${U[0]} + ${V[0]} ; ${U[1]} + ${V[1]}) = <b class="vz-somme">(${S[0]} ; ${S[1]})</b> : ${S[0]} carreaux à droite, ${S[1]} vers le haut</div>`
          + `<div><b class="vz-v">${st.m === "para" ? "Les deux chemins (u puis v, v puis u) arrivent au même point" : "Bout à bout : on enchaîne les déplacements"} : ${vec("u")} + ${vec("v")} = (${S[0]} ; ${S[1]})</b></div>`;
        else if (p <= 0) txt += `<div class="small muted">${vec("u")} = (${U[0]} ; ${U[1]}), ${vec("v")} = (${V[0]} ; ${V[1]}). ▶ ou le curseur</div>`;
      }
      svg.innerHTML = g; out.innerHTML = txt;
      const val = st.m === "k" ? st.k : st.p; if (+rg.value !== val) rg.value = val;
    };
    const set = (v) => { if (st.m === "k") st.k = Math.max(-2, Math.min(2, Math.round(+v * 2) / 2)); else st.p = Math.max(0, Math.min(300, Math.round(+v))); draw(); };
    const o = { min: 0, max: 300, dur: 8, pas: 1 };
    segOn(box, ".vz-mode", mode);
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, o, () => (st.m === "k" ? st.k : st.p), set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 12. Réciproque = symétrie par rapport à y = x : on échange les coordonnées ----------
  // f(x) = 0,5x + 2 (réciproque 2x − 4), x² sur x ≥ 0 (√x), eˣ (ln x). Jamais les fonctions des défis (2x + 1, 3x − 4,
  // x³ + 1, 2x + 3, 3x − 6, 5x + 2, 2ˣ). Le curseur promène P sur la courbe de f ; son image P' laisse une trace : f⁻¹.
  const FR = {
    aff: { t: "0,5x + 2", f: (x) => 0.5 * x + 2, g: (x) => 2 * x - 4, a0: -3, a1: 7, inv: "f⁻¹(x) = 2x − 4", fn: "f(x) = 0,5x + 2", lf: [-2.6, 1.4, "start"], lg: [1.4, -2.4, "start"] },
    car: { t: "x² (x ≥ 0)", f: (x) => x * x, g: Math.sqrt, a0: 0, a1: 2.6, inv: "f⁻¹(x) = √x", fn: "f(x) = x², pour x ≥ 0", lf: [2.2, 6.2, "end"], lg: [6, 2.9, "middle"] },
    exp: { t: "eˣ", f: Math.exp, g: Math.log, a0: -3, a1: 1.9, inv: "f⁻¹(x) = ln x", fn: "f(x) = eˣ", lf: [1.45, 5.8, "end"], lg: [6, 2.3, "middle"] } }; // lf, lg : place des noms f et f⁻¹
  const reciproque = (box, m0 = "aff", kind = "reciproque") => {
    const st = { m: m0, t: calme() ? 100 : 45 };
    const XA = -3, XB = 7, u = 28, X = (x) => 18 + (x - XA) * u, Y = (y) => 8 + (XB - y) * u;
    box.innerHTML = `<p class="vz-sens">La réciproque défait ce que fait f. Sur le graphique, on échange x et y : c'est un reflet dans le miroir y = x.</p>
      <div class="seg vz-mode" role="group" aria-label="fonction">${Object.entries(FR).map(([k, v]) => `<button type="button" data-m="${k}" aria-pressed="${k === m0}">${v.t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 296" role="img" aria-label="courbe d'une fonction et de sa réciproque, symétriques par rapport à la droite y = x"></svg>
      ${ctlHtml({ lab: "Le point P parcourt la courbe de f", min: 0, max: 100, step: 1, val: st.t })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const ctl = { st, kind, FR, X, Y, a: () => { const F = FR[st.m]; return Math.round((F.a0 + ((F.a1 - F.a0) * st.t) / 100) * 100) / 100; } }; // a au centième (lu exactement)
    const ex = (v) => Math.abs(v - Math.round(v * 100) / 100) < 1e-9; // exact au centième : « = », sinon « ≈ »
    const draw = () => {
      const F = FR[st.m], a = ctl.a(), b = F.f(a), t = st.t;
      let g = grille(X, Y, XA, XB, XA, XB);
      g += T(X(1), Y(0) + 12, "1", "middle", 9, "f-txt muted f-tick") + T(X(0) - 4, Y(1) + 3, "1", "end", 9, "f-txt muted f-tick");
      g += L(X(XA), Y(XA), X(XB), Y(XB), "f-line", 1.4, "6 4") + T(X(-2.2) + 8, Y(-2.2) + 4, "y = x", "start", 11, "f-txt vz-lab f-halo-t");
      for (const pts of courbe(F.f, X, Y, F.a0, F.a1, XA, XB)) g += `<polyline points="${P(pts)}" class="f-blue vz-f" stroke-width="2.6" fill="none"/>`;
      // trace de f⁻¹ : images (f(s) ; s) des points déjà parcourus
      const tr = []; for (let i = 0; i <= 120; i++) { const s = F.a0 + ((a - F.a0) * i) / 120; tr.push([X(F.f(s)), Y(s)]); }
      if (t > 0) g += `<polyline points="${P(tr)}" class="f-accent vz-finv" stroke-width="2.6" fill="none"/>`;
      if (t >= 100) g += T(X(F.lg[0]), Y(F.lg[1]), "f⁻¹", F.lg[2], 13, "f-txt f-accent f-halo-t");
      g += T(X(F.lf[0]), Y(F.lf[1]), "f", F.lf[2], 13, "f-txt f-blue f-halo-t");
      // P, P', le segment PP' et son milieu sur y = x
      const m = (a + b) / 2;
      g += L(X(a), Y(b), X(b), Y(a), "f-grid", 1.4, "3 3") + `<rect x="${(X(m) - 3).toFixed(1)}" y="${(Y(m) - 3).toFixed(1)}" width="6" height="6" class="vz-milieu" data-x="${+m.toFixed(9)}" transform="rotate(45 ${X(m).toFixed(1)} ${Y(m).toFixed(1)})"/>`;
      g += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="5" class="vz-p" data-x="${+a.toFixed(9)}" data-y="${+b.toFixed(9)}"/>` + T(X(a) - 8, Y(b) - 7, "P", "end", 13, "f-txt vz-lab f-halo-t");
      g += `<circle cx="${X(b).toFixed(1)}" cy="${Y(a).toFixed(1)}" r="5" class="f-dot vz-p2" data-x="${+b.toFixed(9)}" data-y="${+a.toFixed(9)}"/>` + T(X(b) + 8, Y(a) + 14, "P'", "start", 13, "f-txt vz-lab f-halo-t");
      svg.innerHTML = g;
      const c = (v) => (ex(v) ? "" : "≈ ") + nb(v), A = c(a), B = c(b);
      out.innerHTML = `<div class="small">① la courbe de <b>${F.fn}</b> et le miroir : la droite y = x</div>`
        + `<div class="small">② P est sur la courbe de f : <b>P(${A} ; ${B})</b>, car f(${A}) ${ex(b) ? "=" : "≈"} ${nb(b)}</div>`
        + `<div class="small">③ on échange les coordonnées : <b>P'(${B} ; ${A})</b>, donc f⁻¹(${B}) ${ex(a) ? "=" : "≈"} ${nb(a)}. P et P' sont symétriques : la droite y = x coupe [PP'] en son milieu, à angle droit</div>`
        + (t >= 100 ? `<div><b class="vz-v">Tous les points P' forment la courbe de ${F.inv} : le reflet de celle de f.</b></div>` : `<div class="small muted">④ fais avancer P : la trace de P' dessine la courbe de f⁻¹</div>`)
        + (st.m === "car" ? `<div class="small">On garde x ≥ 0 : sinon deux nombres ont le même carré (2² = (−2)² = 4) et on ne saurait pas revenir.</div>` : "");
      if (+rg.value !== t) rg.value = t;
    };
    const set = (v) => { st.t = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 100, dur: 8, pas: 1 }, () => st.t, set);
    box.__visu = ctl; return ctl;
  };
  const expln = (box) => reciproque(box, "exp", "expln");

  // ---------- 13. Croissance exponentielle contre linéaire : doubler chaque jour contre ajouter 10 (ou 50) par jour ----------
  // A part de 100 et gagne d par jour ; B part de 1 et double chaque jour. Jamais les valeurs des défis (1'000 CHF à 5 %,
  // bactéries ×2 toutes les 3 h, demi-vie de 5 ou 8 jours, 400 · e^(0,25t)). Jour 0 à 10, échelle fixe (0 à 1'100).
  const expolin = (box) => {
    const st = { n: calme() ? 10 : 0, d: 10 }, N = 10, VM = 1100, X = (n) => 52 + n * 25.6, Y = (v) => 218 - (v * 196) / VM;
    const A = (n) => 100 + st.d * n, B = (n) => 2 ** n, croise = () => { for (let n = 0; n <= N; n++) if (B(n) > A(n)) return n; return null; };
    box.innerHTML = `<p class="vz-sens">Ajouter chaque jour, c'est une croissance linéaire. Doubler chaque jour, c'est une croissance exponentielle : lente au début, puis explosive.</p>
      <div class="seg vz-mode" role="group" aria-label="croissance de A">${[["10", "A : + 10 par jour"], ["50", "A : + 50 par jour"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 250" role="img" aria-label="diagramme en bâtons : jour après jour, A gagne une quantité fixe, B double"></svg>
      ${ctlHtml({ lab: "Jour", min: 0, max: N, step: 1, val: st.n })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const ctl = { st, kind: "expolin", A, B, croise, X, Y, VM };
    const f = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
    const draw = () => {
      const n = st.n, c = croise(), d = st.d;
      let g = "";
      for (const v of [250, 500, 750, 1000]) g += L(X(-0.6), Y(v), X(N) + 12, Y(v), "f-grid", 0.6) + T(X(-0.6) - 3, Y(v) + 3, f(v), "end", 9, "f-txt muted f-tick");
      g += L(X(-0.6), Y(0), X(N) + 12, Y(0), "f-line", 1.2);
      for (let k = 0; k <= N; k++) g += T(X(k), Y(0) + 13, String(k), "middle", 9, "f-txt muted f-tick");
      g += T(X(N) + 12, Y(0) + 26, "jour", "end", 10, "f-txt muted");
      for (let k = 0; k <= n; k++) {
        const ha = Y(0) - Y(A(k)), hb = Y(0) - Y(B(k));
        g += `<rect x="${(X(k) - 10).toFixed(1)}" y="${Y(A(k)).toFixed(1)}" width="9.5" height="${ha.toFixed(1)}" class="vz-a vz-barA" data-n="${k}" data-v="${A(k)}"/>`;
        g += `<rect x="${(X(k) + 0.5).toFixed(1)}" y="${Y(B(k)).toFixed(1)}" width="9.5" height="${Math.max(0.4, hb).toFixed(1)}" class="vz-ab vz-barB" data-n="${k}" data-v="${B(k)}"/>`;
      }
      // valeurs du jour en cours au-dessus des bâtons
      g += T(X(n) - 5, Y(A(n)) - 5, f(A(n)), "middle", 10, "f-txt f-blue f-halo-t") + T(X(n) + (n >= 9 ? 11 : 6), Math.min(Y(B(n)), Y(A(n)) - 14) - 5, f(B(n)), n >= 9 ? "end" : "middle", 10, "f-txt vz-lab f-halo-t");
      if (c !== null && n >= c) g += L(X(c), Y(0) + 18, X(c), Y(VM), "f-accent", 1.4, "4 3") + T(X(c) - 4, Y(880), "B dépasse A", "end", 10, "f-txt f-accent f-halo-t");
      g += `<rect x="58" y="6" width="10" height="10" class="vz-a"/>` + T(72, 15, "A : 100, puis + " + d + " par jour", "start", 10) + `<rect x="58" y="22" width="10" height="10" class="vz-ab"/>` + T(72, 31, "B : 1, puis × 2 chaque jour", "start", 10);
      svg.innerHTML = g;
      lab.textContent = "Jour " + n;
      const hier = n ? `<div class="small">③ du jour ${n - 1} au jour ${n} : A ${f(A(n - 1))} + ${d} = <b class="vz-va">${f(A(n))}</b> ; B ${f(B(n - 1))} × 2 = <b class="vz-vb">${f(B(n))}</b></div>`
        : `<div class="small">③ jour 0 : A = <b class="vz-va">100</b>, B = <b class="vz-vb">1</b> : B est cent fois plus petit</div>`;
      out.innerHTML = `<div class="small">① A ajoute ${d} chaque jour : A = 100 + ${d} · n (linéaire)</div><div class="small">② B double chaque jour : B = 2ⁿ (exponentielle)</div>` + hier
        + (c === null || n < c ? `<div class="small muted">④ A est encore devant${n >= 4 ? ", mais B gagne de plus en plus vite" : " : B semble ne rien faire"}</div>`
          : `<div>④ <b>jour ${c} : B dépasse A</b> (${f(B(c))} > ${f(A(c))})${n > c ? ", et l'écart se creuse chaque jour" : ""}</div>`)
        + (n >= N ? `<div><b class="vz-v">Doubler finit toujours par dépasser ajouter, même en partant de beaucoup plus bas.</b></div>` : "");
      if (+rg.value !== n) rg.value = n;
    };
    const set = (v) => { st.n = Math.max(0, Math.min(N, Math.round(+v))); draw(); };
    segOn(box, ".vz-mode", (m) => { st.d = +m; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: N, dur: 10, pas: 1 }, () => st.n, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 14. Suite géométrique : 1/2 + 1/4 + 1/8 + … = 1 (un carré rempli par moitiés) ; 1/4 + 1/16 + … = 1/3 ----------
  // Moitiés : chaque morceau est la moitié de ce qui reste (en spirale : gauche, haut, droite, bas). Quarts : on partage ce
  // qui reste en 4 ; un quart bleu, un or, un vert : trois couleurs égales qui remplissent le carré, chacune → 1/3.
  // Leçon serie : quarts seulement (« quarts ») : ses défis demandent 1 + 1/2 + 1/4 + … (= 2), que les moitiés donneraient.
  const geom = (box, seul) => {
    const NM = { moities: 8, quarts: 5 }, st = { m: seul ? "quarts" : "moities" }, S = 200, X0 = 60, Y0 = 6, X = (x) => X0 + x * S, Y = (y) => Y0 + y * S;
    box.innerHTML = `<p class="vz-sens">On ajoute des morceaux de plus en plus petits, sans fin. La somme ne devient pas infinie : elle s'approche d'un nombre.</p>
      ${seul ? "" : `<div class="seg vz-mode" role="group" aria-label="suite">${[["moities", "1/2 + 1/4 + …"], ["quarts", "1/4 + 1/16 + …"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>`}
      <svg class="fig vz-fig" viewBox="0 0 320 212" role="img" aria-label="carré d'aire 1 rempli par des morceaux de plus en plus petits"></svg>
      ${ctlHtml({ lab: "Nombre de morceaux", min: 0, max: NM[st.m], step: 1, val: 0 })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    let N = NM[st.m]; st.n = calme() ? N : 0; // 8 moitiés (reste 1/256), 5 quarts (reste 1/1024) : pas de nombres géants
    // morceaux des n premières étapes : { c (couleur : t = terme de la somme, o, v), r: [x0, y0, x1, y1] en unités (y vers le bas) }, et le reste
    const morceaux = (n, m = st.m) => { const out = []; let [x0, y0, x1, y1] = [0, 0, 1, 1];
      for (let k = 1; k <= n; k++) {
        if (m === "moities") { const d = (k - 1) % 4, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
          if (d === 0) { out.push({ c: "t", k, r: [x0, y0, xm, y1] }); x0 = xm; } else if (d === 1) { out.push({ c: "t", k, r: [x0, y0, x1, ym] }); y0 = ym; }
          else if (d === 2) { out.push({ c: "t", k, r: [xm, y0, x1, y1] }); x1 = xm; } else { out.push({ c: "t", k, r: [x0, ym, x1, y1] }); y1 = ym; } }
        else { const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
          out.push({ c: "t", k, r: [x0, ym, xm, y1] }, { c: "o", k, r: [x0, y0, xm, ym] }, { c: "v", k, r: [xm, ym, x1, y1] }); x0 = xm; y1 = ym; } }
      return { P: out, reste: [x0, y0, x1, y1] }; };
    const ctl = { st, kind: seul ? "quarts" : "moities", morceaux, get N() { return N; } };
    const draw = () => {
      const n = st.n, M = morceaux(n), q = st.m === "quarts", b = q ? 4 : 2, Db = b ** n;
      let g = `<rect x="${X(0)}" y="${Y(0)}" width="${S}" height="${S}" class="vz-cadre"/>`;
      for (const p of M.P) { const [x0, y0, x1, y1] = p.r, w = (x1 - x0) * S, h = (y1 - y0) * S;
        g += `<rect x="${X(x0).toFixed(2)}" y="${Y(y0).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" class="${p.c === "t" ? (q || p.k % 2 ? "vz-a" : "vz-c2") : p.c === "o" ? "vz-ab" : "vz-b"} vz-morceau" data-c="${p.c}" data-r="${p.r.map((z) => +z.toFixed(12))}"/>`;
        const sz = Math.min(13, Math.min(w, h * 2) / 3.2);
        if (p.c === "t" && sz >= 7.5) g += T(X((x0 + x1) / 2), Y((y0 + y1) / 2) + sz * 0.36, "1/" + b ** p.k, "middle", sz, "f-txt vz-lab"); }
      if (n) { const [x0, y0, x1, y1] = M.reste; g += `<rect x="${X(x0).toFixed(2)}" y="${Y(y0).toFixed(2)}" width="${((x1 - x0) * S).toFixed(2)}" height="${((y1 - y0) * S).toFixed(2)}" class="vz-moins vz-reste-g"/>`; }
      g += T(X(0) - 6, Y(0.5) + 4, "1", "end", 12, "f-txt muted");
      svg.innerHTML = g;
      lab.textContent = n + " morceau" + (n > 1 ? "x" : "") + (q ? " bleu" + (n > 1 ? "s" : "") : "");
      const termes = n <= 4 ? Array.from({ length: n }, (_, i) => "1/" + b ** (i + 1)).join(" + ") : `1/${b} + 1/${b * b} + … + 1/${f(Db)}`;
      const num = q ? (Db - 1) / 3 : Db - 1;
      let t;
      if (!q) t = [`① on colorie la moitié du carré : 1/2`, `② puis la moitié de ce qui reste, et ainsi de suite : chaque morceau est la moitié du précédent`,
        n ? `③ ${n} morceau${n > 1 ? "x" : ""} : ${termes} = <b class="vz-sn">${f(num)}/${f(Db)}</b> ; il reste <b class="vz-rn">1/${f(Db)}</b>, juste la taille du dernier morceau` : ""];
      else t = [`① on partage le carré en 4 : un quart bleu, un quart or, un quart vert ; le 4e quart reste`, `② on recommence dans le quart qui reste : 1/16 bleu, 1/16 or, 1/16 vert…`,
        n ? `③ bleu = or = vert à chaque étape ; bleu : ${termes} = <b class="vz-sn">${f(num)}/${f(Db)}</b> ; il reste <b class="vz-rn">1/${f(Db)}</b>` : ""];
      out.innerHTML = t.slice(0, n ? 3 : 1).map((x) => `<div class="small">${x}</div>`).join("")
        + (n >= N ? `<div><b class="vz-v">${q ? "Les trois couleurs, égales, remplissent tout le carré : 1/4 + 1/16 + 1/64 + … = 1/3" : "Le reste devient aussi petit qu'on veut : 1/2 + 1/4 + 1/8 + … = 1"}</b></div>`
          : n ? `<div class="small muted">④ ${q ? "chaque couleur s'approche de 1/3" : "la somme s'approche de 1 sans jamais le dépasser"}</div>` : `<div class="small muted">▶ ou le curseur : un morceau à la fois</div>`);
      if (+rg.value !== n) rg.value = n;
    };
    const f = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
    const set = (v) => { st.n = Math.max(0, Math.min(N, Math.round(+v))); draw(); };
    const o = { min: 0, max: N, dur: 8, pas: 1 };
    if (!seul) segOn(box, ".vz-mode", (m) => { st.m = m; N = o.max = NM[m]; rg.max = N; st.n = Math.min(st.n, N); draw(); });
    ctl.set = set; ctl.mode = (m) => { const bt = box.querySelector('.vz-mode button[data-m="' + m + '"]'); if (bt) bt.click(); };
    draw(); anime(box, o, () => st.n, set);
    box.__visu = ctl; return ctl;
  };
  const moities = (box) => geom(box, false), quarts = (box) => geom(box, true);

  // ---------- 15. Valeur absolue = distance sur la droite graduée ----------
  // |a| = distance de a à 0 ; |a − b| = distance entre a et b ; |x − c| = r : les x à distance r de c (2, 1 ou 0 solution).
  // Départs −5 ; −1 et 5 ; |x − 1| = 3 (jamais les défis : |x − 2| = 5 ou 6, −4 et 6 ou 7, |3 − 8|, |2 − 9|).
  const distance = (box) => {
    const st = { m: "zero", a: calme() ? -5 : -7, b: 5, c: 1, r: 3 }, XA = -8, XB = 8, u = 18.5, X = (x) => 12 + (x - XA) * u, Y0 = 60;
    box.innerHTML = `<p class="vz-sens">La valeur absolue, c'est une distance sur la droite graduée : elle n'est jamais négative.</p>
      <div class="seg vz-mode" role="group" aria-label="situation">${[["zero", "|a|"], ["deux", "|a − b|"], ["eq", "|x − c| = r"]].map(([k, t], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 104" role="img" aria-label="droite graduée et distance entre deux nombres"></svg>
      <label class="vz-range vz-p2" style="display:none"><span class="small muted">b</span><input type="range" min="-7" max="7" step="1" value="5" aria-label="b"></label>
      ${ctlHtml({ lab: "a", min: -7, max: 7, step: 1, val: st.a })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const w2 = box.querySelector(".vz-p2"), r2 = w2.querySelector("input"), l2 = w2.querySelector("span");
    const ctl = { st, kind: "distance", X, Y0 };
    const o = { min: -7, max: 7, dur: 7, pas: 1 };
    const s = (v) => nb(v), sp = (v) => (v < 0 ? "(" + nb(v) + ")" : nb(v));
    const pt = (x, nom, cls, id) => `<circle cx="${X(x).toFixed(1)}" cy="${Y0}" r="5.5" class="${cls} vz-pt" data-id="${id}" data-x="${x}"/>` + T(X(x), Y0 - 30, nom, "middle", 12, "f-txt vz-lab f-halo-t");
    // sauts d'une graduation (arcs) de p vers q, numérotés ; data-n = nombre de sauts
    const sauts = (p, q, cls, haut = true) => { const n = Math.abs(q - p), d = Math.sign(q - p); let g = `<g class="vz-sauts" data-n="${n}">`;
      for (let i = 0; i < n; i++) { const x1 = X(p + i * d), x2 = X(p + (i + 1) * d), h = haut ? -1 : 1;
        g += `<path d="M ${x1.toFixed(1)} ${Y0 + h * 3} Q ${((x1 + x2) / 2).toFixed(1)} ${Y0 + h * 17} ${x2.toFixed(1)} ${Y0 + h * 3}" class="${cls}" fill="none" stroke-width="1.6"/>`;
        if (n <= 8 || i === n - 1) g += T((x1 + x2) / 2, Y0 + h * (haut ? 19 : 26), String(i + 1), "middle", 8, "f-txt muted"); }
      return g + "</g>"; };
    const draw = () => {
      let g = L(X(XA) - 4, Y0, X(XB) + 4, Y0, "f-line", 1.4);
      for (let x = XA; x <= XB; x++) g += L(X(x), Y0 - (x ? 4 : 6), X(x), Y0 + (x ? 4 : 6), "f-line", x ? 1 : 1.8) + (x % 2 === 0 ? T(X(x), Y0 + 26, s(x), "middle", 9, "f-txt muted f-tick") : "");
      let txt = "";
      if (st.m === "zero") {
        const a = st.a;
        g += sauts(0, a, "f-accent") + pt(0, "0", "vz-pt-m", "0") + pt(a, "a", "f-dot", "a");
        lab.textContent = "a = " + s(a);
        txt = `<div class="small">① a = ${s(a)} sur la droite graduée</div><div class="small">② sa distance à 0 : on compte les graduations, <b>${Math.abs(a)}</b></div>`
          + `<div>③ <b class="vz-res">|${s(a)}| = ${Math.abs(a)}</b>${a < 0 ? " : on enlève le signe moins, la distance est positive" : a ? " : a est positif, |a| = a" : " : 0 est à distance 0 de lui-même"}</div>`;
      } else if (st.m === "deux") {
        const { a, b } = st, d = Math.abs(a - b);
        g += sauts(a, b, "f-accent") + pt(a, "a", "f-dot", "a") + pt(b, "b", "vz-pt-m", "b");
        lab.textContent = "a = " + s(a); l2.textContent = "b = " + s(b);
        txt = `<div class="small">① a = ${s(a)} et b = ${s(b)}</div><div class="small">② on compte les graduations de l'un à l'autre : <b>${d}</b></div>`
          + `<div>③ <b class="vz-res">|a − b| = |${s(a)} − ${sp(b)}| = |${s(a - b)}| = ${d}</b></div><div class="small">et dans l'autre sens : |b − a| = |${s(b)} − ${sp(a)}| = |${s(b - a)}| = ${d} : la même distance</div>`;
      } else {
        const { c, r } = st, xs = r > 0 ? [c - r, c + r] : r === 0 ? [c] : [];
        const eq = `|x ${c < 0 ? "+ " + s(-c) : c ? "− " + s(c) : ""}| = ${s(r)}`.replace("|x | ", "|x| ");
        if (r > 0) g += sauts(c, c - r, "f-accent") + sauts(c, c + r, "f-accent");
        g += pt(c, "c", "vz-pt-m", "c") + xs.map((x, i) => `<circle cx="${X(x).toFixed(1)}" cy="${Y0}" r="6" class="vz-zero vz-sol" data-x="${x}"/>` + T(X(x), Y0 + 40, "x = " + s(x), "middle", 11, "f-txt vz-lab f-halo-t")).join("");
        lab.textContent = "r = " + s(r); l2.textContent = "c = " + s(c);
        txt = `<div><b>${eq}</b></div><div class="small">① |x − c| = r : la distance de x à c = ${s(c)} vaut r = ${s(r)}</div>`
          + (r > 0 ? `<div class="small">② on part de ${s(c)} et on avance de ${s(r)} graduations, à gauche puis à droite</div><div>③ <b class="vz-res">deux solutions : x = ${s(c - r)} et x = ${s(c + r)}</b></div>`
            : r === 0 ? `<div class="small">② distance 0 : x est c lui-même</div><div>③ <b class="vz-res">une seule solution : x = ${s(c)}</b></div>`
            : `<div class="small">② une distance n'est jamais négative</div><div>③ <b class="vz-res">aucune solution</b></div>`);
      }
      svg.innerHTML = g; out.innerHTML = txt;
      const v = st.m === "eq" ? st.r : st.a, v2 = st.m === "eq" ? st.c : st.b;
      if (+rg.value !== v) rg.value = v; if (+r2.value !== v2) r2.value = v2;
    };
    const mode = (m) => {
      st.m = m; press(box, ".vz-mode", m); w2.style.display = m === "zero" ? "none" : "";
      const e = m === "eq"; rg.min = o.min = e ? -2 : -7; rg.max = o.max = e ? 6 : 7; r2.min = e ? -2 : -7; r2.max = e ? 2 : 7;
      r2.setAttribute("aria-label", e ? "c" : "b"); rg.setAttribute("aria-label", e ? "r" : "a"); draw(); };
    const set = (v, w) => { if (st.m === "eq") { st.r = Math.max(-2, Math.min(6, Math.round(+v))); if (w !== undefined) st.c = Math.max(-2, Math.min(2, Math.round(+w))); }
      else { st.a = Math.max(-7, Math.min(7, Math.round(+v))); if (w !== undefined) st.b = Math.max(-7, Math.min(7, Math.round(+w))); } draw(); };
    r2.addEventListener("input", () => { if (st.m === "eq") st.c = Math.max(-2, Math.min(2, Math.round(+r2.value))); else st.b = Math.round(+r2.value); draw(); });
    segOn(box, ".vz-mode", mode);
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, o, () => (st.m === "eq" ? st.r : st.a), set);
    box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { parabole, cercletrig, vecteurs, reciproque, expln, expolin, moities, quarts, distance });
})();

// ---------- Collège 3e–4e (★★) — 04.12 : visualisations n° 16 à 21 de tools/visualisations.md : limite (zoom), planche de
// Galton → loi binomiale → cloche, rectangles de Riemann, multiplier par i, matrice = transformation du plan, Bayes. Leçons
// dans la table « 14 » (chargée en 3e–4e Collège, MP 3e–4e et France). Règles de l'enseignant : étapes explicites, pas de valeur qui
// se confond avec une constante, pas d'affichage numérique inutile, jamais la réponse d'un défi, 360 px, calculs vérifiés
// sur le dessin (tests/visu.html).
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  const segOn = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(sel + " button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); cb(bt.dataset.m); }));
  const press = (box, sel, m) => box.querySelectorAll(sel + " button").forEach((z) => z.setAttribute("aria-pressed", String(z.dataset.m === m)));
  const modes = (lab, ms, m0) => `<div class="seg vz-mode" role="group" aria-label="${lab}">${ms.map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${k === m0}">${t}</button>`).join("")}</div>`;
  // nombre avec ' pour les milliers (partie entière seulement) : 1'002, −998, 2,001
  const fm = (v, d = 4) => { const [i, f] = nb(v, d).split(","); return i.replace(/\B(?=(\d{3})+(?!\d))/g, "'") + (f ? "," + f : ""); };
  let NCLIP = 0; // identifiants des zones de découpe (plusieurs visualisations dans la page de test)

  // ---------- 16. Limite = zoom : un trou (0 ÷ 0), une asymptote verticale, vers l'infini ----------
  // f(x) = (x² − x − 2) ÷ (x − 2) : trou en (2 ; 3) ; g(x) = (2x − 1) ÷ (x − 1) = 2 + 1 ÷ (x − 1) : asymptotes x = 1 et y = 2.
  // Jamais les fonctions des défis (limites : (x² − 9) ÷ (x − 3), (x² + x − 6) ÷ (x − 2) ; limitinf : (6x² + x − 1) ÷ (2x² + 5),
  // (3x − 4) ÷ (4x + 7)). Zoom z de 0 à 3 : fenêtre × 10^−z (trou, asymptote) ou × 10^z (infini) ; valeurs aux pas 1, 0,1…
  const LIM = {
    trou: { f: (x) => (x * x - x - 2) / (x - 2), nom: "f", a: 2, L: 3 },
    asym: { f: (x) => (2 * x - 1) / (x - 1), nom: "g", a: 1 },
    inf: { f: (x) => (2 * x - 1) / (x - 1), nom: "g", a: 1, L: 2 },
  };
  const limite = (box, m0 = "trou") => {
    const st = { m: m0, z: calme() ? 2 : 0 }, W = 280, H = 190, X0 = 32, Y0 = 8, idc = "vzlim" + ++NCLIP;
    box.innerHTML = `<p class="vz-sens">Une limite, c'est ce que fait la courbe tout près d'un point, ou très loin : on zoome pour voir.</p>
      ${modes("situation", [["trou", "Trou"], ["asym", "Asymptote"], ["inf", "Vers l'infini"]], m0)}
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="courbe vue de plus en plus près, ou de plus en plus loin"></svg>
      ${ctlHtml({ lab: "Zoom", min: 0, max: 3, step: 0.05, val: st.z })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    // fenêtre [x0 ; x1] × [y0 ; y1] du mode et du zoom
    const win = () => { const z = st.z, F = LIM[st.m];
      if (st.m === "trou") { const w = 3 * 10 ** -z, h = (w * H) / W; return { x0: F.a - w, x1: F.a + w, y0: F.L - h, y1: F.L + h }; }
      if (st.m === "asym") { const w = 3 * 10 ** -z; return { x0: F.a - w, x1: F.a + w, y0: -8, y1: 12 }; }
      const w = 12 * 10 ** z; return { x0: 1 - w, x1: 1 + w, y0: -4, y1: 8 }; };
    const k = () => Math.min(3, Math.floor(st.z + 1e-9)); // nombre de décades de zoom franchies
    const ctl = { st, kind: m0 === "inf" ? "limiteinf" : "limite", LIM, win, W, H, X0, Y0 };
    const draw = () => {
      const F = LIM[st.m], { x0, x1, y0, y1 } = win(), X = (x) => X0 + ((x - x0) / (x1 - x0)) * W, Y = (y) => Y0 + ((y1 - y) / (y1 - y0)) * H;
      ctl.X = X; ctl.Y = Y; ctl.inv = (px, py) => [x0 + ((px - X0) / W) * (x1 - x0), y1 - ((py - Y0) / H) * (y1 - y0)];
      let g = `<defs><clipPath id="${idc}"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}"/></clipPath></defs><rect x="${X0}" y="${Y0}" width="${W}" height="${H}" class="f-grid" fill="none" stroke-width="1"/>`;
      // graduations : le point étudié et ± h (h = puissance de 10 qui tient dans la fenêtre)
      const kk = k(), h = st.m === "inf" ? 10 ** (kk + 1) : 10 ** -kk, cx = st.m === "inf" ? 1 : F.a;
      for (const x of [cx - h, cx, cx + h]) if (x >= x0 && x <= x1) g += L(X(x), Y0 + H, X(x), Y0 + H + 4, "f-line", 1) + (st.m === "inf" && x === cx ? "" : T(X(x), Y0 + H + 14, fm(x), "middle", 9, "f-txt muted f-tick"));
      const ys = st.m === "trou" ? [F.L - h * 0.5, F.L, F.L + h * 0.5].filter((y) => y > y0 && y < y1) : st.m === "asym" ? [-5, 2, 10] : [0, 2, 6];
      for (const y of ys) g += L(X0 - 4, Y(y), X0, Y(y), "f-line", 1) + T(X0 - 6, Y(y) + 3, fm(y), "end", 9, "f-txt muted f-tick");
      g += `<g clip-path="url(#${idc})">`;
      if (y0 < 0 && y1 > 0) g += L(X0, Y(0), X0 + W, Y(0), "f-line", 1);
      if (x0 < 0 && x1 > 0) g += L(X(0), Y0, X(0), Y0 + H, "f-line", 1);
      // asymptotes en pointillé
      if (st.m !== "trou") g += `<line x1="${X(1).toFixed(2)}" y1="${Y0}" x2="${X(1).toFixed(2)}" y2="${Y0 + H}" class="f-accent vz-asv" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      if (st.m === "inf") g += `<line x1="${X0}" y1="${Y(2).toFixed(2)}" x2="${X0 + W}" y2="${Y(2).toFixed(2)}" class="f-accent vz-ash" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      // la courbe : 600 points, coupée à x = a (trou ou asymptote) et hors de la fenêtre (marge)
      const N = 600, my = (y1 - y0) * 0.6; let cur = [], vu = 0;
      const fin = () => { if (cur.length > 1) { g += `<polyline points="${P(cur)}" class="f-blue vz-lim" fill="none" stroke-width="2.4"/>`; vu += cur.length; } cur = []; };
      for (let i = 0; i <= N; i++) { const x = x0 + ((x1 - x0) * i) / N;
        if (i && (x - F.a) * (x0 + ((x1 - x0) * (i - 1)) / N - F.a) <= 0 && st.m !== "trou") fin();
        const y = F.f(x); if (!isFinite(y) || y < y0 - my || y > y1 + my) { fin(); continue; } cur.push([X(x), Y(y)]); }
      fin(); g += "</g>";
      if (st.m === "trou") g += `<circle cx="${X(F.a).toFixed(2)}" cy="${Y(F.L).toFixed(2)}" r="4.5" class="vz-trou" style="fill:var(--card);stroke:var(--blue)" stroke-width="2" data-x="${F.a}" data-y="${F.L}"/>`;
      if (st.m === "asym" && !vu) g += T(X0 + W - 6, Y0 + 14, "↑ la courbe est plus haut", "end", 10, "f-txt vz-lab f-halo-t") + T(X0 + 6, Y0 + H - 6, "↓ et plus bas", "start", 10, "f-txt vz-lab f-halo-t");
      svg.innerHTML = g; ctl.vu = vu;
      // tableau de valeurs : h = 1, 0,1, … (trou, asymptote) ou x − 1 = 10, 100, … (infini)
      const lignes = [];
      for (let j = 0; j <= kk; j++) { const d = st.m === "inf" ? 10 ** (j + 1) : 10 ** -j, xa = cx - d, xb = cx + d;
        lignes.push(`<div class="small vz-val" data-x="${xa},${xb}">${F.nom}(${fm(xa)}) = <b>${fm(F.f(xa))}</b> ; ${F.nom}(${fm(xb)}) = <b>${fm(F.f(xb))}</b></div>`); }
      ctl.lignes = lignes.length;
      const zoom = (st.m === "inf" ? "on dézoome" : "on zoome") + (kk ? " (× " + fm(10 ** kk) + ")" : "");
      lab.textContent = (st.m === "inf" ? "Dézoom" : "Zoom") + (kk ? " × " + fm(10 ** kk) : "");
      let txt = "";
      if (st.m === "trou") txt = `<div class="small">① f(x) = (x² − x − 2) ÷ (x − 2) : en x = 2, on obtient 0 ÷ 0. <b>f(2) n'existe pas</b> : la courbe a un trou.</div>`
        + `<div class="small">② ${zoom} autour du trou : la fenêtre se resserre, le trou reste</div><div class="small">③ on calcule f de part et d'autre de 2 :</div>${lignes.join("")}`
        + (kk >= 2 ? `<div>④ des deux côtés, f(x) s'approche de 3 : <b class="vz-v">la limite de f(x) quand x tend vers 2 vaut 3</b>, même si f(2) n'existe pas.</div><div class="small vz-fin">Pourquoi : x² − x − 2 = (x − 2)(x + 1), donc f(x) = x + 1 pour x ≠ 2.</div>` : "");
      else if (st.m === "asym") txt = `<div class="small">① g(x) = (2x − 1) ÷ (x − 1) : en x = 1, on obtient 1 ÷ 0, impossible. <b>g(1) n'existe pas</b>.</div>`
        + `<div class="small">② ${zoom} autour de x = 1 : la courbe s'échappe par le haut et par le bas</div><div class="small">③ on calcule g de part et d'autre de 1 :</div>${lignes.join("")}`
        + (kk >= 2 ? `<div>④ à droite de 1, g(x) devient aussi grand qu'on veut (+∞) ; à gauche, aussi négatif qu'on veut (−∞) : <b class="vz-v">la droite x = 1 est une asymptote verticale</b>.</div>` : "");
      else txt = `<div class="small">① même g(x) = (2x − 1) ÷ (x − 1) ; on regarde très loin, quand x devient très grand (ou très négatif).</div>`
        + `<div class="small">② ${zoom} : la courbe se colle à la droite y = 2</div><div class="small">③ on calcule g loin de 1 :</div>${lignes.join("")}`
        + (kk >= 2 ? `<div>④ g(x) s'approche de 2 : <b class="vz-v">la limite de g(x) en +∞ et en −∞ vaut 2</b> ; la droite y = 2 est une asymptote horizontale.</div><div class="small vz-fin">Pourquoi : g(x) = 2 + 1 ÷ (x − 1), et 1 ÷ (x − 1) devient minuscule.</div>` : "");
      out.innerHTML = txt;
      if (+rg.value !== st.z) rg.value = st.z;
    };
    const set = (v) => { st.z = Math.max(0, Math.min(3, Math.round(+v * 20) / 20)); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; st.z = calme() ? 2 : 0; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 3, dur: 8, pas: 0.05 }, () => st.z, set);
    box.__visu = ctl; return ctl;
  };
  const limiteinf = (box) => limite(box, "inf");

  // ---------- 17. Planche de Galton → loi binomiale → courbe en cloche ----------
  // Planche : 8 rangées de clous, gauche ou droite avec 1/2 ; case k = nombre de « droite » ; C(8 ; k) chemins ; 400 billes
  // (série à graine fixe : tests reproductibles). Cloche : barres de B(n ; 1/2), n de 1 à 40, à l'échelle d'un écart-type,
  // et la courbe de la loi normale de même μ et σ. Toujours p = 1/2 (défis de binomiale : B(5 ; 0,3), dé ; jamais de
  // pourcentage de la règle 68-95-99,7 : défis et prédiction de normale).
  const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const Cnk = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  const binom = (n, k) => Cnk(n, k) / 2 ** n, phi = (t) => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI);
  const galton = (box, m0 = "planche") => {
    const n = 8, NMAX = 400, s = 24, CX = 160, BASE = 240, SU = 44, HS = 480, r0 = rng(11);
    const paths = Array.from({ length: NMAX }, () => Array.from({ length: n }, () => (r0() < 0.5 ? 0 : 1)));
    const st = { m: m0, N: calme() ? NMAX : 0, n: calme() ? 30 : 1 };
    box.innerHTML = `<p class="vz-sens">Chaque bille rebondit au hasard ; ensemble, elles dessinent toujours la même forme.</p>
      ${modes("vue", [["planche", "Planche de Galton"], ["cloche", "Vers la cloche"]], m0)}
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="planche de Galton et histogramme des billes"></svg>
      ${ctlHtml({ lab: "Billes", min: 0, max: NMAX, step: 1, val: m0 === "planche" ? st.N : st.n })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const o = { min: 0, max: NMAX, dur: 10, pas: 1 };
    const bx = (k) => CX + (k - n / 2) * s; // centre de la case k
    const ctl = { st, kind: m0 === "planche" ? "galton" : "cloche", paths, n, s, CX, BASE, SU, HS, bx, binom, phi };
    // écart le plus grand entre le haut des barres (σ · P(X = k)) et la cloche φ((k − μ) ÷ σ), à l'échelle de la figure
    ctl.ecart = (m) => { const sg = Math.sqrt(m) / 2; let e = 0; for (let k = 0; k <= m; k++) e = Math.max(e, Math.abs(sg * binom(m, k) - phi((k - m / 2) / sg))); return e; };
    const draw = () => {
      let g = "", txt = "";
      if (st.m === "planche") {
        const N = st.N, cnt = Array(n + 1).fill(0);
        for (let i = 0; i < N; i++) cnt[paths[i].reduce((a, b) => a + b, 0)]++;
        const S = 105 / Math.max(1, ...cnt, (N * Cnk(n, n / 2)) / 2 ** n);
        ctl.S = S; ctl.cnt = cnt;
        for (let r = 0; r < n; r++) for (let j = 0; j <= r; j++) g += `<circle cx="${(CX + (j - r / 2) * s).toFixed(1)}" cy="${16 + 13 * r}" r="2.6" class="f-dot vz-clou"/>`;
        for (let k = 0; k <= n + 1; k++) g += L(CX + (k - n / 2 - 0.5) * s, 118, CX + (k - n / 2 - 0.5) * s, BASE, "f-grid", 1);
        g += L(CX - (n / 2 + 0.5) * s, BASE, CX + (n / 2 + 0.5) * s, BASE, "f-line", 1.4);
        for (let k = 0; k <= n; k++) {
          const h = cnt[k] * S, e = (N * Cnk(n, k) / 2 ** n) * S;
          if (cnt[k]) g += `<rect x="${(bx(k) - s / 2 + 2).toFixed(1)}" y="${(BASE - h).toFixed(2)}" width="${s - 4}" height="${h.toFixed(2)}" class="vz-a vz-bin" data-k="${k}" data-c="${cnt[k]}"/>`;
          if (N) g += `<line x1="${(bx(k) - s / 2 + 1).toFixed(1)}" y1="${(BASE - e).toFixed(2)}" x2="${(bx(k) + s / 2 - 1).toFixed(1)}" y2="${(BASE - e).toFixed(2)}" class="f-accent vz-att" stroke-width="2" data-k="${k}"/>`;
          g += T(bx(k), BASE + 13, String(Cnk(n, k)), "middle", 10, "f-txt vz-cnk");
        }
        g += T(CX - (n / 2 + 0.5) * s - 4, BASE + 13, "chemins", "end", 9, "f-txt muted");
        let ch = "";
        if (N) { // la dernière bille : son chemin à travers les clous, puis sa case
          const b = paths[N - 1], pts = [[CX, 3]]; let j = 0;
          for (let r = 0; r < n; r++) { pts.push([CX + (j - r / 2) * s, 16 + 13 * r - 6]); j += b[r]; }
          pts.push([bx(j), 116]);
          g += `<polyline points="${P(pts)}" class="vz-courbe vz-chemin" fill="none" stroke-width="2" data-k="${j}"/><circle cx="${bx(j)}" cy="116" r="5" class="vz-bille" style="fill:var(--gold-deep)"/>`;
          ch = b.map((x) => (x ? "D" : "G")).join(" ");
          ctl.dernier = j;
        }
        lab.textContent = "Billes : " + N;
        txt = `<div class="small">① à chaque rangée de clous, la bille part à gauche (G) ou à droite (D) : une chance sur deux</div>`
          + (N ? `<div class="small">② bille n° ${N} : ${ch} : <b>${ctl.dernier} fois D</b>, elle tombe dans la case ${ctl.dernier} (on compte les cases à partir de 0)</div>` : `<div class="small">② lance les billes (▶) ou fais glisser le curseur</div>`)
          + `<div class="small">③ case k : il faut k fois D sur ${n} rangées. Il y a C(${n} ; k) chemins (nombres sous les cases), chacun de probabilité (1/2)<sup>${n}</sup> = 1/256 : le nombre X de D suit la <b>loi binomiale B(${n} ; 1/2)</b>, P(X = k) = C(${n} ; k) ÷ 256</div>`
          + (N >= 100 ? `<div>④ avec ${N} billes, les barres arrivent près des traits rouges (${N} × P(X = k)) : <b class="vz-v">beaucoup de chemins mènent au milieu, un seul à chaque bord</b>.</div>` : "");
      } else {
        const m = st.n, sg = Math.sqrt(m) / 2, w = SU / sg, X = (k) => CX + ((k - m / 2) / sg) * SU;
        g += L(10, BASE, 310, BASE, "f-line", 1.4);
        for (let k = 0; k <= m; k++) { const x = X(k); if (x - w / 2 < 8 || x + w / 2 > 312) continue;
          const h = sg * binom(m, k) * HS; g += `<rect x="${(x - w / 2 + (w > 4 ? 0.5 : 0)).toFixed(2)}" y="${(BASE - h).toFixed(2)}" width="${(w - (w > 4 ? 1 : 0)).toFixed(2)}" height="${h.toFixed(2)}" class="vz-a vz-bar" data-k="${k}"/>`; }
        const cb = []; for (let t = -3.4; t <= 3.4001; t += 0.05) cb.push([CX + t * SU, BASE - phi(t) * HS]);
        g += `<polyline points="${P(cb)}" class="vz-courbe vz-cloche" fill="none" stroke-width="2.4"/>`;
        g += L(CX, BASE, CX, BASE + 5, "f-line", 1.4) + T(CX, BASE + 16, "μ", "middle", 12, "f-txt vz-lab");
        g += L(CX, 36, CX + SU, 36, "f-accent", 1.6) + L(CX, 31, CX, 41, "f-accent", 1.6) + L(CX + SU, 31, CX + SU, 41, "f-accent", 1.6) + T(CX + SU / 2, 28, "σ", "middle", 12, "f-txt f-accent");
        lab.textContent = "Nombre d'épreuves n = " + m;
        const sgt = Number.isInteger(sg) ? nb(sg) : "≈ " + nb(sg);
        txt = `<div class="small">① ${m} épreuve${m > 1 ? "s" : ""}, succès avec la probabilité 1/2 : les barres donnent P(X = k) pour X ∼ B(${m} ; 1/2)</div>`
          + `<div class="small">② centre μ = np = ${nb(m / 2)} ; largeur σ = √(np(1 − p)) = √${m} ÷ 2 ${Number.isInteger(sg) ? "= " : ""}${sgt}</div>`
          + `<div class="small">③ on dessine toujours à la même échelle (une largeur σ) : plus n est grand, plus les barres épousent la courbe en cloche</div>`
          + (m >= 20 ? `<div>④ <b class="vz-v">pour n grand, la loi binomiale ressemble à la loi normale de moyenne μ et d'écart-type σ</b> : la courbe en cloche.</div>` : "");
      }
      svg.innerHTML = g; out.innerHTML = txt;
      const v = st.m === "planche" ? st.N : st.n; if (+rg.value !== v) rg.value = v;
    };
    const set = (v) => { if (st.m === "planche") st.N = Math.max(0, Math.min(NMAX, Math.round(+v))); else st.n = Math.max(1, Math.min(40, Math.round(+v))); draw(); };
    const mode = (m) => { st.m = m; press(box, ".vz-mode", m); const pl = m === "planche";
      rg.min = o.min = pl ? 0 : 1; rg.max = o.max = pl ? NMAX : 40; o.dur = pl ? 10 : 8; rg.setAttribute("aria-label", pl ? "Billes" : "Nombre d'épreuves n"); draw(); };
    segOn(box, ".vz-mode", mode);
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    mode(m0); anime(box, o, () => (st.m === "planche" ? st.N : st.n), set);
    box.__visu = ctl; return ctl;
  };
  const cloche = (box) => galton(box, "cloche");

  // ---------- 18. Rectangles de Riemann : l'aire sous la courbe approchée par 4, 8 puis 16 rectangles ----------
  // f(x) = x² ÷ 4 sur [0 ; 6] (aire exacte 6³ ÷ 12 = 18) : ni le débit de #v-debit, ni les fonctions des défis d'integrale
  // (2x, x − 2 ; réponse 8) et d'aireint (x², mx, x² − 2x). Rectangles à gauche (sous la courbe) ou à droite (au-dessus).
  const RF = (x) => (x * x) / 4, RA = 0, RB = 6, REX = 18, RN = [4, 8, 16];
  const riemann = (box) => {
    const st = { m: "g", i: calme() ? 2 : 0 }, X = (x) => 34 + x * 45, Y = (y) => 196 - y * 19;
    box.innerHTML = `<p class="vz-sens">Une aire sous une courbe, on peut la remplir de rectangles : plus ils sont fins, plus c'est précis.</p>
      ${modes("hauteur des rectangles", [["g", "Bord gauche"], ["d", "Bord droit"]], "g")}
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="rectangles sous la courbe y = x² ÷ 4"></svg>
      ${ctlHtml({ lab: "Rectangles", min: 0, max: 2, step: 1, val: st.i })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const somme = (n, m) => { const dx = (RB - RA) / n; let t = 0; for (let j = 0; j < n; j++) t += RF(RA + (j + (m === "d" ? 1 : 0)) * dx); return t * dx; };
    const ctl = { st, kind: "riemann", X, Y, f: RF, somme, EX: REX, N: RN };
    const draw = () => {
      const n = RN[st.i], dx = (RB - RA) / n, d = st.m === "d";
      let g = "";
      for (let x = 0; x <= 6; x++) g += L(X(x), Y(0), X(x), Y(0) + 4, "f-line", 1) + T(X(x), Y(0) + 15, String(x), "middle", 9, "f-txt muted f-tick");
      for (const y of [3, 6, 9]) g += L(X(0) - 4, Y(y), X(6) + 4, Y(y), "f-grid", 0.6) + T(X(0) - 7, Y(y) + 3, String(y), "end", 9, "f-txt muted f-tick");
      for (let j = 0; j < n; j++) { const a = RA + j * dx, h = RF(d ? a + dx : a);
        if (h > 0) g += `<rect x="${X(a).toFixed(2)}" y="${Y(h).toFixed(2)}" width="${(dx * 45).toFixed(2)}" height="${(h * 19).toFixed(2)}" class="${d ? "vz-ab" : "vz-a"} vz-rect" data-r="${a},${a + dx},${h}"/>`; }
      g += L(X(0), Y(0), X(6) + 8, Y(0), "f-line", 1.4) + L(X(0), Y(0), X(0), Y(9.6), "f-line", 1.4);
      const cb = []; for (let k = 0; k <= 120; k++) { const x = (6.2 * k) / 120; cb.push([X(x), Y(RF(x))]); }
      g += `<polyline points="${P(cb)}" class="f-blue vz-rc" fill="none" stroke-width="2.6"/>` + T(X(1), Y(7.5), "y = x² ÷ 4", "start", 12, "f-txt f-blue f-halo-t");
      svg.innerHTML = g;
      const S = somme(n, st.m), dxs = nb(dx, 3), pts = [0, 1].map((j) => "f(" + nb(RA + (j + (d ? 1 : 0)) * dx, 3) + ")").join(" + ") + " + … + f(" + nb(RA + (n - (d ? 0 : 1)) * dx, 3) + ")";
      const tab = RN.slice(0, st.i + 1).map((k) => `n = ${k} : ≈ ${nb(somme(k, st.m), 2)}`).join(" ; ");
      lab.textContent = "Rectangles : n = " + n;
      out.innerHTML = `<div class="small">① on découpe [0 ; 6] en <b>n = ${n}</b> bandes de largeur 6 ÷ ${n} = ${dxs}</div>`
        + `<div class="small">② hauteur de chaque rectangle : f au bord ${d ? "droit" : "gauche"} de sa bande ; ${d ? "les rectangles dépassent la courbe (trop)" : "les rectangles restent sous la courbe (pas assez)"}</div>`
        + `<div class="small">③ somme des aires : ${dxs} × (${pts}) <b>≈ <span class="vz-s">${nb(S, 2)}</span></b></div>`
        + `<div class="small">④ aire exacte (primitive x³ ÷ 12) : 6³ ÷ 12 = <b>18</b> ; écart ≈ <span class="vz-e">${nb(Math.abs(S - REX), 2)}</span></div>`
        + `<div class="small muted vz-tab">${tab}</div>`
        + (st.i === 2 ? `<div><b class="vz-v">En doublant n, l'écart est à peu près divisé par 2 : à la limite, la somme des rectangles devient l'intégrale, l'aire exacte.</b></div>` : "");
      if (+rg.value !== st.i) rg.value = st.i;
    };
    const set = (v) => { st.i = Math.max(0, Math.min(2, Math.round(+v))); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 2, dur: 4, pas: 1 }, () => st.i, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 19. Multiplier par i = tourner d'un quart de tour ----------
  // z = 3 + i et le point 1 multipliés par i, quart de tour après quart de tour (t de 0 à 4) : i, i² = −1, i³ = −i, i⁴ = 1 ;
  // même distance à O (cercle pointillé), angle droit entre z et iz. Jamais les nombres des défis (cplxalg : (2 + 3i)(1 − i),
  // (5 + 5i) ÷ (1 + 2i) ; cplxtrig : |3 + 4i|, (1 + i)⁸ ; cplxeq : z² − 4z + 13), pas de module ni d'argument chiffrés.
  const foisi = (box) => {
    const Z = [3, 1], st = { t: calme() ? 1 : 0 }, O = [160, 118], u = 29, X = (x) => O[0] + x * u, Y = (y) => O[1] - y * u;
    const NOMS = ["z", "iz", "i²z = −z", "i³z = −iz"], UN = ["1", "i", "i² = −1", "i³ = −i"];
    const cz = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], ip = (q) => [[1, 0], [0, 1], [-1, 0], [0, -1]][((q % 4) + 4) % 4];
    const ec = ([a, b]) => { const re = a ? nb(a) : "", im = b === 0 ? "" : (b === 1 ? "i" : b === -1 ? "−i" : nb(b) + "i"); return re && im ? re + (b > 0 ? " + " : " − ") + im.replace("−", "") : re || im || "0"; };
    box.innerHTML = `<p class="vz-sens">On multiplie par i, encore et encore : regarde où vont les points.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="plan des nombres complexes : le point z tourne autour de O"></svg>
      ${ctlHtml({ lab: "Multiplications par i", min: 0, max: 4, step: 0.05, val: st.t })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), lab = box.querySelector(".vz-ctl .vz-range span");
    const ctl = { st, kind: "foisi", Z, O, u, X, Y, cz, ip };
    const draw = () => {
      const t = st.t, q = Math.floor(t + 1e-9), th = (t * Math.PI) / 2, rot = [Math.cos(th), Math.sin(th)], w = cz(Z, rot), r = Math.hypot(...Z);
      let g = "";
      for (let x = -5; x <= 5; x++) g += L(X(x), Y(-3.9), X(x), Y(3.9), "f-grid", 0.5);
      for (let y = -3; y <= 3; y++) g += L(X(-5.3), Y(y), X(5.3), Y(y), "f-grid", 0.5);
      g += L(X(-5.3), O[1], X(5.3), O[1], "f-line", 1.3) + L(O[0], Y(-3.9), O[0], Y(3.9), "f-line", 1.3);
      g += T(X(1), O[1] + 12, "1", "middle", 10, "f-txt muted f-tick") + T(O[0] - 4, Y(1) + 3, "i", "end", 10, "f-txt muted f-tick") + T(O[0] - 5, O[1] + 12, "O", "end", 10, "f-txt muted f-tick");
      g += `<circle cx="${O[0]}" cy="${O[1]}" r="${(r * u).toFixed(2)}" class="f-grid" fill="none" stroke-width="1.2" stroke-dasharray="4 4"/>`;
      // arc parcouru par z, de son angle de départ à + t quarts de tour
      const a0 = Math.atan2(Z[1], Z[0]), arc = []; for (let k = 0; k <= 80; k++) { const a = a0 + (th * k) / 80; arc.push([X(r * Math.cos(a)), Y(r * Math.sin(a))]); }
      if (t > 0) g += `<polyline points="${P(arc)}" class="vz-courbe" fill="none" stroke-width="1.6" stroke-dasharray="2 3"/>`;
      // positions atteintes à chaque quart de tour (z, iz, −z, −iz) et le point 1 (1, i, −1, −i)
      for (let k = 0; k <= Math.min(q, 3); k++) { const p = cz(Z, ip(k)), e = ip(k), lx = X(p[0] * 1.18), ly = Y(p[1] * 1.18);
        g += `<circle cx="${X(p[0]).toFixed(2)}" cy="${Y(p[1]).toFixed(2)}" r="3.5" class="f-blue vz-q" style="fill:var(--blue-soft)" stroke-width="1.5" data-q="${k}" data-x="${p[0]}" data-y="${p[1]}"/>` + T(lx, ly + 4, NOMS[k], p[0] > 0.5 ? "start" : p[0] < -0.5 ? "end" : "middle", 11, "f-txt f-blue f-halo-t");
        if (k === 2) g += T(X(-1) - 2, O[1] - 8, UN[2], "end", 11, "f-txt vz-lab f-halo-t");
        if (k === 3) g += T(O[0] + 7, Y(-1) + 4, UN[3], "start", 11, "f-txt vz-lab f-halo-t"); }
      if (t >= 1 - 1e-9) { // angle droit entre z et iz
        const e1 = [Z[0] / r, Z[1] / r], e2 = [-e1[1], e1[0]], c = 10;
        g += `<polyline points="${P([[O[0] + c * e1[0], O[1] - c * e1[1]], [O[0] + c * (e1[0] + e2[0]), O[1] - c * (e1[1] + e2[1])], [O[0] + c * e2[0], O[1] - c * e2[1]]])}" class="f-line vz-droit" fill="none" stroke-width="1.2"/>`; }
      g += L(O[0], O[1], X(w[0]), Y(w[1]), "f-blue", 2.2) + `<circle cx="${X(w[0]).toFixed(2)}" cy="${Y(w[1]).toFixed(2)}" r="5.5" class="f-dot vz-w" style="fill:var(--blue)" data-x="${+w[0].toFixed(9)}" data-y="${+w[1].toFixed(9)}"/>`;
      g += L(O[0], O[1], X(rot[0]), Y(rot[1]), "vz-courbe", 2.2) + `<circle cx="${X(rot[0]).toFixed(2)}" cy="${Y(rot[1]).toFixed(2)}" r="4.5" class="vz-un" style="fill:var(--gold-deep)" data-x="${+rot[0].toFixed(9)}" data-y="${+rot[1].toFixed(9)}"/>`;
      if (t === 0) g += T(X(Z[0]) + 9, Y(Z[1]) - 6, "z = 3 + i", "start", 11, "f-txt f-blue f-halo-t");
      svg.innerHTML = g;
      lab.textContent = "Multiplications par i : " + (Number.isInteger(t) ? t : nb(t, 2)) + " (" + Math.round(t * 90) + "°)";
      const sz = (k) => ec(cz(Z, ip(k)));
      out.innerHTML = `<div class="small">① deux points : <b>1</b> (or) et <b>z = 3 + i</b> (bleu), le point (3 ; 1)</div>`
        + (q >= 1 ? `<div class="small">② × i : 1 devient <b>i</b> ; z devient i(3 + i) = 3i + i² = <b class="vz-z1">${sz(1)}</b>. Les deux ont tourné d'<b>un quart de tour</b> (90°) autour de O, sans changer de distance à O</div>` : "")
        + (q >= 2 ? `<div class="small">③ × i encore : i · i arrive en <b>−1</b> : deux quarts de tour, c'est un demi-tour : voilà pourquoi <b>i² = −1</b>. Et z devient <b class="vz-z2">${sz(2)}</b> = −z</div>` : "")
        + (q >= 3 ? `<div class="small">④ × i : 1 arrive en −i, z en <b class="vz-z3">${sz(3)}</b></div>` : "")
        + (q >= 4 ? `<div>⑤ quatre quarts de tour : retour au départ, <b>i⁴ = 1</b>. <b class="vz-v">Multiplier par i, c'est tourner d'un quart de tour autour de O.</b></div>`
          : q < 1 ? `<div class="small muted">${t > 0 ? "on tourne… " + Math.round(t * 90) + "°" : "Lance (▶) ou fais glisser le curseur."}</div>` : "");
      if (+rg.value !== t) rg.value = t;
    };
    const set = (v) => { st.t = Math.max(0, Math.min(4, Math.round(+v * 20) / 20)); draw(); };
    ctl.set = set; ctl.ec = ec;
    draw(); anime(box, { min: 0, max: 4, dur: 10, pas: 0.05 }, () => st.t, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 20. Matrice = transformation du plan : le carré unité devient un parallélogramme, aire × |det| ----------
  // M(t) = (1 − t) I + t A, t de 0 à 1 : le quadrillage, e₁ et e₂ (colonnes de A), le carré unité. Quatre matrices :
  // étire (2 1 ; 1 2), det 3 ; glisse (1 2 ; 0 1), det 1 ; miroir (1 2 ; 2 1), det −3, figure retournée ; écrase (2 1 ; 2 1), det 0.
  // Jamais les matrices des défis (matrices : (3 2 ; 4 5), (1 4 ; 2 −1) ; translin : rotation, (2 1 ; 1 3), symétrie d'axe Ox,
  // homothétie de rapport 3, (1 3 ; 2 −1) ; appllin : (6 −2 ; 9 −3), (1 2 ; 2 4)).
  const MATS = { et: [[2, 1], [1, 2]], gl: [[1, 2], [0, 1]], re: [[1, 2], [2, 1]], ec: [[2, 1], [2, 1]] };
  const matrice = (box) => {
    const st = { m: "et", p: calme() ? 100 : 0 }, u = 50, X = (x) => 92 + x * u, Y = (y) => 196 - y * u;
    box.innerHTML = `<p class="vz-sens">Une matrice déplace tous les points du plan à la fois : regarde ce que devient le carré unité.</p>
      ${modes("matrice", [["et", "Étire"], ["gl", "Glisse"], ["re", "Miroir"], ["ec", "Écrase"]], "et")}
      <svg class="fig vz-fig" viewBox="0 0 320 232" role="img" aria-label="quadrillage transformé par une matrice : le carré unité devient un parallélogramme"></svg>
      ${ctlHtml({ lab: "Transformation (%)", min: 0, max: 100, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
    const Mt = () => { const A = MATS[st.m], t = st.p / 100; return [[1 - t + t * A[0][0], t * A[0][1]], [t * A[1][0], 1 - t + t * A[1][1]]]; };
    const ap = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
    const fl = (q, cls, id) => { const x1 = X(0), y1 = Y(0), x2 = X(q[0]), y2 = Y(q[1]), d = Math.hypot(x2 - x1, y2 - y1);
      if (d < 2) return ""; const ex = (x2 - x1) / d, ey = (y2 - y1) / d, hl = Math.min(11, d * 0.4), bx = x2 - ex * hl, by = y2 - ey * hl;
      return `<g class="vz-fl" data-id="${id}" data-b="${q.map((z) => +z.toFixed(9))}"><line x1="${x1}" y1="${y1}" x2="${bx.toFixed(2)}" y2="${by.toFixed(2)}" class="${cls}" stroke-width="3"/><polygon points="${P([[x2, y2], [bx - ey * hl * 0.5, by + ex * hl * 0.5], [bx + ey * hl * 0.5, by - ex * hl * 0.5]])}" class="${cls}" style="fill:currentColor" stroke-width="1"/></g>`; };
    const coupe = (x1, y1, x2, y2, x0 = 4, X1 = 316, y0 = 4, Y1 = 228) => { let t0 = 0, t1 = 1; const dx = x2 - x1, dy = y2 - y1;
      for (const [p, q] of [[-dx, x1 - x0], [dx, X1 - x1], [-dy, y1 - y0], [dy, Y1 - y1]]) {
        if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
        const r = q / p; if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; } }
      return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy]; };
    const ctl = { st, kind: "matrice", MATS, Mt, ap, X, Y, u };
    const draw = () => {
      const A = MATS[st.m], M = Mt(), dA = A[0][0] * A[1][1] - A[0][1] * A[1][0], fin = st.p >= 100;
      let g = "";
      for (let i = -1; i <= 4; i++) g += L(X(i), 4, X(i), 228, "f-grid", 0.4);
      for (let j = 0; j <= 3; j++) g += L(4, Y(j), 316, Y(j), "f-grid", 0.4);
      // quadrillage transformé : images des droites x = i et y = j, coupées au cadre [4 ; 316] × [4 ; 228] (Liang-Barsky :
      // un trait masqué par une découpe garderait sa vraie largeur et déborderait de l'écran à 360 px)
      for (let i = -3; i <= 6; i++) for (const [p0, p1, k] of [[[i, -3], [i, 6], "x"], [[-3, i], [6, i], "y"]]) { const a = ap(M, p0), b = ap(M, p1), c = coupe(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]));
        if (c) g += `<line x1="${c[0].toFixed(2)}" y1="${c[1].toFixed(2)}" x2="${c[2].toFixed(2)}" y2="${c[3].toFixed(2)}" class="f-blue vz-gr" stroke-width="${i === 0 ? 1.4 : 0.7}" opacity="${i === 0 ? 0.9 : 0.45}" data-l="${k}${i}"/>`; }
      g += L(X(-1.4), Y(0), X(4.4), Y(0), "f-line", 1.2) + L(X(0), Y(-0.6), X(0), Y(3.8), "f-line", 1.2);
      g += `<rect x="${X(0)}" y="${Y(1)}" width="${u}" height="${u}" class="f-line" fill="none" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      const sq = [[0, 0], [1, 0], [1, 1], [0, 1]].map((q) => ap(M, q));
      g += `<polygon points="${P(sq.map(([x, y]) => [X(x), Y(y)]))}" class="vz-a vz-img" opacity="0.85" data-pts="${sq.map((q) => q.map((z) => +z.toFixed(9)).join(",")).join(" ")}"/>`;
      g += `<g style="color:var(--blue)">${fl(sq[1], "f-blue", "e1")}</g><g style="color:var(--gold-deep)">${fl(sq[3], "vz-courbe", "e2")}</g>`;
      // la matrice A, colonnes colorées comme e₁ (bleu) et e₂ (or)
      g += `<rect x="4" y="6" width="72" height="44" rx="6" style="fill:var(--card)" stroke="none" opacity="0.92"/>` + T(8, 32, "A =", "start", 12, "f-txt")
        + `<path d="M 36 12 q -5 0 -5 5 v 22 q 0 5 5 5 M 72 12 q 5 0 5 5 v 22 q 0 5 -5 5" class="f-line" fill="none" stroke-width="1.3"/>`
        + T(45, 25, nb(A[0][0]), "middle", 12, "f-txt f-blue") + T(45, 41, nb(A[1][0]), "middle", 12, "f-txt f-blue") + T(63, 25, nb(A[0][1]), "middle", 12, "f-txt vz-lab") + T(63, 41, nb(A[1][1]), "middle", 12, "f-txt vz-lab");
      svg.innerHTML = g;
      const [[a, b], [c, d]] = A, pr = (v) => (v < 0 ? "(" + nb(v) + ")" : nb(v));
      out.innerHTML = `<div class="small">① le carré unité (pointillé) : côtés e₁ = (1 ; 0) en bleu et e₂ = (0 ; 1) en or, aire 1</div>`
        + (st.p > 0 ? `<div class="small">② A envoie e₁ sur sa 1re colonne <b class="f-blue">(${nb(a)} ; ${nb(c)})</b> et e₂ sur sa 2e colonne <b>(${nb(b)} ; ${nb(d)})</b></div>`
          + `<div class="small">③ tout le quadrillage suit : les droites restent droites et parallèles, le carré devient un parallélogramme${fin && !dA ? ", ici tout aplati" : ""}</div>` : `<div class="small muted">Lance (▶) ou fais glisser le curseur.</div>`)
        + (fin ? `<div class="small">④ aire du parallélogramme = |det A| = |ad − bc| = |${nb(a)} · ${nb(d)} − ${nb(b)} · ${pr(c)}| = <b class="vz-det">${nb(Math.abs(dA))}</b></div>`
          + `<div><b class="vz-v">${dA === 0 ? "det A = 0 : tout le plan est écrasé sur une droite, les aires deviennent 0 : A n'a pas d'inverse." : dA === 1 || dA === -1 ? "Les aires ne changent pas : la figure glisse, mais garde son aire." : "A multiplie toutes les aires par " + nb(Math.abs(dA)) + "."}</b>${dA < 0 ? " det A < 0 : la figure est aussi <b>retournée</b> (e₁ et e₂ ont échangé leur côté)." : ""}</div>` : "");
      if (+rg.value !== st.p) rg.value = st.p;
    };
    const set = (v) => { st.p = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; st.p = calme() ? 100 : 0; draw(); });
    ctl.set = set; ctl.mode = (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click();
    draw(); anime(box, { min: 0, max: 100, dur: 5, pas: 1 }, () => st.p, set);
    box.__visu = ctl; return ctl;
  };

  // ---------- 21. Bayes = le carré unité découpé ----------
  // Carré d'aire 1 = toute la population ; largeur p = malades ; dans chaque bande, la part « test positif » (80 % des malades,
  // 10 % des sains). Aire d'un morceau = produit ; on garde les « + » ; P(M sachant +) = bleu ÷ (bleu + or). Départ p = 10 %
  // (≈ 47 %). Jamais les nombres des défis (condbayes : 99 % / 5 %, 1 % → 17 %, seuil 5 % ; P(A) = 0,4 et 0,12 ; bayes : 1 %,
  // 90 % / 5 %, 15,4 %).
  const BSE = 0.8, BFP = 0.1;
  const bayes = (box) => {
    const st = { s: calme() ? 300 : 0, p: 10 }, C = 180, X0 = 8, Y0 = 24, X = (x) => X0 + x * C, Y = (y) => Y0 + y * C;
    box.innerHTML = `<p class="vz-sens">Une probabilité, c'est une aire : découpe le carré et compare les morceaux.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="carré unité découpé : malades et sains, test positif ou négatif"></svg>
      <label class="vz-range vz-p2"><span class="small muted">Malades</span><input type="range" min="2" max="50" step="1" value="10" aria-label="proportion de malades (%)"></label>
      ${ctlHtml({ lab: "Étapes", min: 0, max: 300, step: 1, val: st.s })}<div class="vz-out" aria-live="off"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input"), r2 = box.querySelector(".vz-p2 input"), l2 = box.querySelector(".vz-p2 span");
    const cl = (v) => Math.max(0, Math.min(1, v));
    const ctl = { st, kind: "bayes", SE: BSE, FP: BFP, X, Y, C };
    const draw = () => {
      const p = st.p / 100, s = st.s, e1 = cl(s / 100 + 0.6), e2 = cl((s - 100) / 60), e3 = cl((s - 200) / 60), fin = s >= 300;
      const mp = p * BSE, sp = (1 - p) * BFP, q = mp / (mp + sp);
      // morceaux (x0, y0, x1, y1 dans le carré unité) : « + » en haut de chaque bande
      const M = [["mp", 0, 0, p, s >= 100 ? BSE : 1, "vz-a"], ["sp", p, 0, 1, s >= 100 ? BFP : 1, s >= 100 ? "vz-ab" : "f-soft"]];
      if (s >= 100) M.push(["mm", 0, BSE, p, 1, "vz-a"], ["sm", p, BFP, 1, 1, "f-soft"]);
      let g = "";
      // opacités : les « − » s'effacent à l'étape ③ ; malades négatifs plus pâles que les positifs
      const OP = { mp: s < 100 ? 0.55 : 1, sp: 1, mm: 0.35 * (1 - 0.8 * e3), sm: 1 - 0.8 * e3 };
      for (const [id, x0, y0, x1, y1, cls] of M) g += `<rect x="${X(x0).toFixed(2)}" y="${Y(y0).toFixed(2)}" width="${((x1 - x0) * C).toFixed(2)}" height="${((y1 - y0) * C).toFixed(2)}" class="${cls} vz-bm" data-id="${id}" data-r="${x0},${y0},${x1},${y1}" opacity="${OP[id].toFixed(2)}"/>`;
      g += `<rect x="${X0}" y="${Y0}" width="${C}" height="${C}" class="f-line" fill="none" stroke-width="1.6"/>`;
      g += `<line x1="${X(p).toFixed(2)}" y1="${Y0}" x2="${X(p).toFixed(2)}" y2="${Y0 + C}" class="f-line" stroke-width="1.6" opacity="${e1.toFixed(2)}"/>`;
      // noms des bandes au-dessus du carré (« sains » décalé si la bande des malades est étroite)
      g += T(X0, Y0 - 6, "malades", "start", 10, "f-txt f-blue") + T(Math.max(X(p) + 4, X0 + 50), Y0 - 6, "sains", "start", 10, "f-txt muted");
      if (s >= 100) { g += L(X0, Y(BSE), X(p), Y(BSE), "f-line", 1.2, "3 2") + L(X(p), Y(BFP), X0 + C, Y(BFP), "f-line", 1.2, "3 2");
        // signe du test dans chaque morceau assez grand (+ en haut, − en bas)
        for (const [x0, y0, x1, y1, sg] of [[0, 0, p, BSE, "+"], [0, BSE, p, 1, "−"], [p, 0, 1, BFP, "+"], [p, BFP, 1, 1, "−"]])
          if ((x1 - x0) * C >= 10 && (y1 - y0) * C >= 12) g += T((X(x0) + X(x1)) / 2, (Y(y0) + Y(y1)) / 2 + 4, sg, "middle", 12, "f-txt" + (sg === "+" ? " vz-lab" : " muted"));
        g += T(X0 + C + 6, Y0 + 10, "+ : test positif", "start", 9, "f-txt muted") + T(X0 + C + 6, Y0 + 22, "− : test négatif", "start", 9, "f-txt muted"); }
      if (fin) { // les positifs seuls, mis bout à bout : bleu (malades) et or (sains)
        const bx = 214, bw = 98, by = 150, bh = 26;
        g += T(bx, by - 8, "les positifs :", "start", 10, "f-txt");
        g += `<rect x="${bx}" y="${by}" width="${(bw * q).toFixed(2)}" height="${bh}" class="vz-a vz-barre" data-id="m" data-w="${+(q).toFixed(9)}"/><rect x="${(bx + bw * q).toFixed(2)}" y="${by}" width="${(bw * (1 - q)).toFixed(2)}" height="${bh}" class="vz-ab vz-barre" data-id="s"/>`
          + T(bx, by + bh + 13, "malades " + Math.round(100 * q) + " %", "start", 10, "f-txt f-blue"); }
      svg.innerHTML = g;
      const pc = nb(p, 2), sc = nb(1 - p, 2), a = +mp.toFixed(4), b = +sp.toFixed(4), pct = Math.round(100 * q);
      l2.textContent = "Malades : " + st.p + " %";
      out.innerHTML = `<div class="small">① le carré d'aire 1, c'est toute la population ; on le coupe : <b>malades</b> à gauche (${st.p} %), sains à droite (${100 - st.p} %)</div>`
        + (s >= 100 ? `<div class="small">② on coupe chaque bande selon le test : positif chez 80 % des malades, et chez 10 % des sains (faux positifs). Aire d'un morceau = produit : P(M et +) = ${pc} × 0,8 = <b class="vz-mp">${nb(a, 4)}</b> ; P(S et +) = ${sc} × 0,1 = <b class="vz-sp">${nb(b, 4)}</b></div>` : "")
        + (s >= 200 ? `<div class="small">③ ton test est positif : on ne garde que les morceaux « + », les autres s'effacent</div>` : "")
        + (fin ? `<div>④ P(M sachant +) = bleu ÷ (bleu + or) = ${nb(a, 4)} ÷ (${nb(a, 4)} + ${nb(b, 4)}) ≈ <b class="vz-q">${pct} %</b></div>`
          + `<div class="small">sur 1'000 personnes : ${fm(1000 * mp, 1)} vrais positifs, ${fm(1000 * sp, 1)} faux positifs</div>`
          + `<div><b class="vz-v">${q < 0.5 ? "Moins d'une chance sur deux d'être malade, malgré le test positif" : "Plus d'une chance sur deux d'être malade"} : les faux positifs viennent de la grande bande des sains ; plus la maladie est rare, plus ils pèsent.</b></div>` : "");
      if (+rg.value !== s) rg.value = s; if (+r2.value !== st.p) r2.value = st.p;
    };
    const set = (v, w) => { st.s = Math.max(0, Math.min(300, Math.round(+v))); if (w !== undefined) st.p = Math.max(2, Math.min(50, Math.round(+w))); draw(); };
    r2.addEventListener("input", () => { st.p = Math.max(2, Math.min(50, Math.round(+r2.value))); draw(); });
    ctl.set = set;
    draw(); anime(box, { min: 0, max: 300, dur: 8, pas: 1 }, () => st.s, set);
    box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { limite, limiteinf, galton, cloche, riemann, foisi, matrice, bayes });
})();

// 05.12 (/app, demandes de l'enseignant du 04.12, tools/visualisations.md n° 34 et 35) : le pommier (arbre de
// factorisation) et la racine-prison. Pas de ▶ ni de curseur : c'est l'élève qui fait pousser l'arbre et libère les
// prisonniers, au toucher (boutons ÷ p, prisonniers touchés). Couleurs nature (tronc, feuillage, pommes) en style
// direct dans le SVG : aucune règle CSS ajoutée (le premier écran ne grossit pas).
(() => {
  const { T, calme } = VISU._h;
  const isP = (x) => { if (x < 2) return false; for (let k = 2; k * k <= x; k++) if (x % k === 0) return false; return true; };
  const facteurs = (n) => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
  // 2 · 2 · 2 · 3 · 3 · 5 → 2³ · 3² · 5 (exposants en caractères, comme ailleurs dans les visualisations)
  const SUP = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶" };
  const puissTxt = (ls) => { const c = new Map(); [...ls].sort((a, b) => a - b).forEach((x) => c.set(x, (c.get(x) || 0) + 1)); return [...c].map(([p, k]) => p + (k > 1 ? SUP[k] : "")).join(" · "); };
  const fade = (dur, de, a) => (calme() ? "" : `<animate attributeName="opacity" from="${de}" to="${a}" dur="${dur}s" fill="freeze"/>`);

  // ---------- 34. Arbre de factorisation = pommier ----------
  // Le nombre au pied du tronc ; à chaque noeud, l'élève divise par un nombre premier (boutons ÷ 2, 3, 5, 7) : la branche
  // se dédouble, le facteur premier devient une pomme rouge (elle ne pousse plus), le quotient continue le tronc. Quand
  // le haut du tronc est premier, c'est la dernière pomme. On cueille : 360 = 2³ · 3² · 5. « Recommencer autrement » :
  // un autre ordre de divisions donne les mêmes pommes (unicité). Jamais 84 ni 90 (défis de premiers) ; arith : PPMC
  // et PGDC (6 et 8, 12 × 18).
  const POM = [360, 252, 1000], PR = [2, 3, 5, 7];
  const COUL = { tronc: "#8a5a2b", feuil: "#3f9a4a", pomme: "#d6322e", queue: "#5a3a16" };
  const pommier = (box) => {
    const st = { n: POM[0], div: [], cueilli: false, runs: [], msg: "" };
    box.innerHTML = `<p class="vz-sens">Chaque branche se divise par un nombre premier. Un nombre premier devient une pomme : il ne pousse plus.</p>
      <div class="seg vz-mode" role="group" aria-label="nombre">${POM.map((v, i) => `<button type="button" data-m="${v}" aria-pressed="${!i}">${v}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 300" role="img" aria-label="pommier : arbre de factorisation"></svg>
      <div class="seg vz-div" role="group" aria-label="diviser par" style="justify-content:center"></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), bt = box.querySelector(".vz-div");
    const cur = () => st.div.length ? st.div[st.div.length - 1].r : st.n;
    const fini = () => isP(cur());
    const pommes = () => fini() ? st.div.map((d) => d.p).concat(cur()) : st.div.map((d) => d.p);
    const ctl = { st, kind: "pommier", isP, facteurs, cur, fini, pommes };
    const draw = () => {
      // l'arbre grandit : la figure s'allonge d'un étage à chaque division (pas de grand vide au départ)
      const k = st.div.length, nn = k + 1, dy = 44, H = 104 + (nn - 1) * dy + (st.cueilli ? 52 : 0), G = H - (st.cueilli ? 52 : 14);
      const X = (i) => 160 + (i % 2 ? 9 : -9), Y = (i) => G - 34 - i * dy;
      const cote = (i) => (i % 2 ? 1 : -1); // côté de la pomme de la division i : gauche, droite, gauche… (le tronc penche de l'autre côté)
      const PX = (i) => X(i) + cote(i) * 74, PY = (i) => Y(i) - dy * 0.55;
      let g = "";
      // feuillage : il grandit avec l'arbre (un disque vert pâle par étage, derrière tout)
      for (let i = 1; i < nn; i++) g += `<circle cx="${X(i)}" cy="${(Y(i) - 4).toFixed(1)}" r="${Math.min(52, 40 + 4 * i)}" style="fill:${COUL.feuil};opacity:0.22"/>`;
      for (let i = 0; i < k; i++) g += `<circle cx="${PX(i)}" cy="${PY(i).toFixed(1)}" r="30" style="fill:${COUL.feuil};opacity:0.22"/>`;
      // sol, tronc, branches
      g += `<line x1="70" y1="${G}" x2="250" y2="${G}" style="stroke:${COUL.queue};stroke-width:2;opacity:.5"/>`;
      g += `<path d="M${X(0)},${Y(0)}${Array.from({ length: k }, (_, i) => ` L${X(i + 1)},${Y(i + 1).toFixed(1)}`).join("")}" style="fill:none;stroke:${COUL.tronc};stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/>`;
      g += `<polygon points="140,${G} 180,${G} ${X(0) + 5},${Y(0)} ${X(0) - 5},${Y(0)}" style="fill:${COUL.tronc}"/>`; // pied du tronc, évasé
      for (let i = 0; i < k; i++) g += `<line x1="${X(i)}" y1="${Y(i)}" x2="${PX(i)}" y2="${PY(i).toFixed(1)}" class="vz-branche" style="stroke:${COUL.tronc};stroke-width:5;stroke-linecap:round"/>`;
      // une pomme : rouge, queue et petite feuille, le nombre en blanc
      const pomme = (x, y, v, cls, anim) => `<g class="${cls}" data-v="${v}">${anim ? fade(0.5, 0, 1) : ""}<line x1="${x}" y1="${y - 14}" x2="${x + 2}" y2="${y - 21}" style="stroke:${COUL.queue};stroke-width:2"/><ellipse cx="${x + 7}" cy="${y - 19}" rx="5" ry="2.5" style="fill:${COUL.feuil}"/><circle cx="${x}" cy="${y}" r="15" style="fill:${COUL.pomme};stroke:#8f1d1a;stroke-width:1"/>` + T(x, y + 5, String(v), "middle", v > 9 ? 12 : 14, "f-txt vz-on") + "</g>";
      const noeud = (x, y, v, on) => { const w = 12 + 8.4 * String(v).length; return `<g class="vz-noeud" data-v="${v}"><rect x="${(x - w / 2).toFixed(1)}" y="${y - 13}" width="${w.toFixed(1)}" height="26" rx="8" style="fill:var(--card);stroke:${on ? "var(--blue)" : COUL.tronc};stroke-width:${on ? 2.6 : 1.6}"/>` + T(x, y + 5, String(v), "middle", 14, "f-txt vz-lab") + "</g>"; };
      if (!st.cueilli) for (let i = 0; i < k; i++) g += pomme(PX(i), PY(i), st.div[i].p, "vz-pomme", i === k - 1);
      for (let i = 0; i < nn; i++) { const v = i ? st.div[i - 1].r : st.n;
        if (i === nn - 1 && fini() && nn > 1) { if (!st.cueilli) g += pomme(X(i), Y(i) - 4, v, "vz-pomme", true); }
        else g += noeud(X(i), Y(i), v, i === nn - 1 && !fini()); }
      // panier : les pommes cueillies, rangées
      if (st.cueilli) { const ps = pommes().sort((a, b) => a - b), w = 36, x0 = 160 - ((ps.length - 1) * w) / 2;
        g += `<path d="M${x0 - 26},${G + 12} L${x0 + (ps.length - 1) * w + 26},${G + 12} L${x0 + (ps.length - 1) * w + 14},${G + 46} L${x0 - 14},${G + 46} Z" style="fill:#c79a5b;stroke:${COUL.tronc};stroke-width:1.5"/>`;
        ps.forEach((v, i) => { g += pomme(x0 + i * w, G + 22, v, "vz-panier", true); }); }
      svg.setAttribute("viewBox", `0 0 320 ${H}`); svg.innerHTML = g;
      // boutons ÷ p (seulement tant qu'il reste un noeud qui pousse)
      const versP = vers(); // 05.12 : prison proposée à côté (11e) → les pommes cueillies peuvent entrer en prison
      bt.innerHTML = fini() ? (st.cueilli ? `<button type="button" class="vz-autre">🔁 Recommencer autrement</button>${versP ? `<button type="button" class="vz-prison">🔒 Les pommes entrent en prison</button>` : ""}` : `<button type="button" class="vz-cueille">🧺 Cueillir les pommes</button>`)
        : PR.map((p) => `<button type="button" data-p="${p}" aria-label="diviser ${cur()} par ${p}">÷ ${p}</button>`).join("");
      bt.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => divise(+b.dataset.p)));
      if (bt.querySelector(".vz-cueille")) bt.querySelector(".vz-cueille").onclick = () => cueille();
      if (bt.querySelector(".vz-autre")) bt.querySelector(".vz-autre").onclick = () => autre();
      if (bt.querySelector(".vz-prison")) bt.querySelector(".vz-prison").onclick = () => enPrison();
      // texte : l'égalité en cours, puis la cueillette
      const egal = st.div.length ? `${st.n} = ${st.div.map((d) => d.p).join(" · ")} · ${fini() ? "<b>" + cur() + "</b>" : cur()}` : "";
      let t = st.msg ? `<div class="small vz-msg">${st.msg}</div>` : "";
      if (!st.div.length) t += `<div class="small muted">Touche un nombre premier qui divise <b>${st.n}</b> : la branche se dédouble.</div>`;
      else if (!fini()) t += `<div>${egal}</div><div class="small muted">${cur()} n'est pas premier : il pousse encore. Divise-le.</div>`;
      else if (!st.cueilli) t += `<div>${egal}</div><div class="small">${cur()} est premier : c'est la dernière pomme. Il ne reste que des pommes : cueille-les !</div>`;
      else {
        t += `<div>${st.n} = ${pommes().sort((a, b) => a - b).join(" · ")} = <b class="vz-v">${puissTxt(pommes())}</b></div>`;
        const ordre = st.div.map((d) => d.p).join(","), av = st.runs.slice(0, -1);
        if (!av.length) t += `<div class="small">Les pommes, ce sont les facteurs premiers de ${st.n}. Recommence en divisant dans un autre ordre : obtiendras-tu d'autres pommes ?</div>`;
        else if (av.some((r) => r === ordre)) t += `<div class="small">Même chemin que la fois d'avant : commence par une autre division.</div>`;
        else t += `<div class="small vz-fin"><b>Autre chemin, mêmes pommes !</b> Quel que soit l'ordre des divisions, on cueille toujours ${puissTxt(pommes())} : la décomposition en facteurs premiers est unique.</div>`;
      }
      out.innerHTML = t;
    };
    const divise = (p) => {
      const x = cur(); if (st.cueilli || fini()) return false;
      if (x % p) { st.msg = `${x} n'est pas divisible par ${p} : cette branche ne pousse pas. Essaie un autre nombre premier.`; draw(); return false; }
      st.msg = ""; st.div.push({ p, r: x / p }); draw(); return true;
    };
    // boîte à choix (monte, VISU.mount) qui propose aussi la prison : seulement en 11e (VISU.lesson de racprop et rac)
    const vers = () => { const o = box.parentElement; return o && Array.isArray(o.__vizs) && o.__vizs.includes("prison") && o.querySelector('.vz-quel button[data-v="prison"]') ? o : null; };
    const enPrison = () => { const o = vers(); if (!o || !st.cueilli) return null; const n = st.n; o.querySelector('.vz-quel button[data-v="prison"]').click(); const P = o.__visu; if (P && P.charge) P.charge(n); return P; };
    const cueille = () => { if (!fini() || st.cueilli) return false; st.cueilli = true; st.runs.push(st.div.map((d) => d.p).join(",")); draw(); return true; };
    const autre = () => { st.div = []; st.cueilli = false; st.msg = ""; draw(); };
    box.querySelectorAll(".vz-mode button").forEach((b) => (b.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === b))); st.n = +b.dataset.m; st.runs = []; autre(); }));
    Object.assign(ctl, { divise, cueille, autre, enPrison, vers, mode: (n) => box.querySelector('.vz-mode button[data-m="' + n + '"]').click(), set: () => {} });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 35. La racine est une prison ----------
  // Sous le radical, les facteurs premiers sont les prisonniers : √72 = √(2 · 2 · 2 · 3 · 3). L'élève touche deux
  // prisonniers IDENTIQUES (trois pour la racine cubique) : l'un se libère et passe devant la racine, l'autre (les
  // autres) se sacrifie et disparaît, car √(2 · 2) = 2. Ceux qui sont sortis se multiplient : √72 = 6√2 ; ∛54 = 3∛2.
  // Deux prisonniers différents : « Il faut deux prisonniers identiques ». Décor sobre (barreaux). Au plus 5 prisonniers
  // (cases de 41 unités, zones tactiles ≈ 38 × 110 px à 360 px). Dans une leçon (racprop : le défi 2 demande √72 = a√2),
  // 72 est remplacé par 48 : jamais la réponse d'un défi.
  const PRI = { 2: [72, 180, 200], 3: [54, 250, 24] };
  const RAD = { 2: "√", 3: "∛" };
  const prison = (box) => {
    const lecon = !!(box.closest && box.closest(".lesson-card"));
    const L2 = lecon ? [48, 180, 200] : PRI[2];
    const st = { m: 2, n: L2[0], dedans: [], dehors: [], sel: [], msg: "", parti: null, uid: 0 };
    const nombres = () => (st.m === 2 ? L2 : PRI[3]);
    box.innerHTML = `<p class="vz-sens">Sous la racine, les facteurs premiers sont des prisonniers. Deux prisonniers identiques : l'un sort, l'autre se sacrifie.</p>
      <div class="seg vz-mode" role="group" aria-label="racine"><button type="button" data-m="2" aria-pressed="true">√ carrée : 2 identiques</button><button type="button" data-m="3" aria-pressed="false">∛ cubique : 3 identiques</button></div>
      <div class="seg vz-nb" role="group" aria-label="nombre sous la racine"></div>
      <svg class="fig vz-fig" viewBox="0 0 320 176" role="img" aria-label="racine dessinée comme une prison, facteurs premiers derrière les barreaux"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), nbx = box.querySelector(".vz-nb");
    const reste = () => st.dedans.reduce((a, q) => a * q.v, 1), devant = () => st.dehors.reduce((a, v) => a * v, 1);
    // encore un groupe de m prisonniers identiques ?
    const groupe = () => { const c = {}; st.dedans.forEach((q) => (c[q.v] = (c[q.v] || 0) + 1)); return Object.keys(c).some((v) => c[v] >= st.m); };
    const ecrit = (a, r) => (r === 1 ? String(a) : (a === 1 ? "" : a) + RAD[st.m] + r); // 6√2, √2, 6
    const ctl = { st, kind: "prison", reste, devant, groupe, ecrit, PRI, L2 };
    const charge = (n) => { st.n = n; st.dedans = facteurs(n).map((v) => ({ v, id: ++st.uid })); st.dehors = []; st.sel = []; st.msg = ""; st.parti = null; st.etapes = []; };
    const OR = "#e07b1a", ORS = "rgba(224,123,26,.2)"; // orange « tenue de prison » (05.12 soir)
    const draw = () => {
      nbx.innerHTML = nombres().map((v) => `<button type="button" data-n="${v}" aria-pressed="${v === st.n}">${RAD[st.m]}${v}</button>`).join("");
      nbx.querySelectorAll("button").forEach((b) => (b.onclick = () => { charge(+b.dataset.n); draw(); }));
      // 05.12 (enseignant : « on voit le sacrifice et la libération simultanément ? ») : pendant la libération (st.anim de 0 à 1,
      // 0,8 s), la prison garde son ancienne disposition ; le libéré glisse hors des barreaux jusque devant la racine pendant
      // que le sacrifié (les sacrifiés) grisent, rétrécissent et s'effacent dans leur cellule, en même temps.
      // 05.12 soir (enseignant) : puis les barreaux se referment sur ceux qui restent (st.anim de 2/3 à 1, 0,4 s) ;
      // prisonniers orange (tenue de prison), libérés bleus, sélection bleue.
      const anim = !!(st.parti && st.parti.oldN && st.anim < 1 && !calme()), ez = (u) => 1 - (1 - u) * (1 - u);
      const e = anim ? ez(Math.min(1, st.anim * 1.5)) : 1, e2 = anim ? ez(Math.max(0, st.anim * 3 - 2)) : 1;
      const n = st.dedans.length, N = anim ? st.parti.oldN : n, x0 = 100, Y0 = 30, Y1 = 150, cy = 98, larg = (m) => (m > 5 ? Math.floor(210 / m) : 41);
      const w = larg(N), wn = larg(n), px = (k) => x0 + w / 2 + k * w; // 5 cases : 100 + 5 · 41 + 6 = 311 < 320 ; 6 (√360, pommes cueillies) : 35
      const pxn = (k) => x0 + wn / 2 + k * wn, mix = (a, b) => a + (b - a) * e2;
      // barreaux de l'ancienne prison : chacun glisse vers sa place dans la nouvelle (ceux d'une cellule vidée se rejoignent)
      const reste0 = anim ? Array.from({ length: N }, (_, k) => !st.parti.fant.includes(k)) : [];
      const barX = (j) => (anim ? mix(x0 + j * w, x0 + reste0.slice(0, j).filter(Boolean).length * wn) : x0 + j * wn);
      let g = "";
      // devant la racine : les libérés (cercles bleus) et leur produit
      st.dehors.forEach((v, i) => { const xf = st.dehors.length > 1 ? 15 + i * 36 : 40, nouveau = anim && i === st.dehors.length - 1;
        const x = nouveau ? px(st.parti.lib) + (xf - px(st.parti.lib)) * e : xf, y = nouveau ? cy + 6 - 6 * e - 78 * Math.sin(Math.PI * e) : cy; // de sa cellule à devant la racine, par-dessus le radical
        const enCours = nouveau && e < 0.5; // orange tant qu'il n'a pas passé le radical, puis bleu (libre)
        g += `<g class="vz-libre" data-v="${v}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" style="fill:${enCours ? ORS : "var(--blue-soft)"};stroke:${enCours ? OR : "var(--blue)"};stroke-width:2"/>` + T(x.toFixed(1), (y + 5).toFixed(1), String(v), "middle", 14, "f-txt vz-lab") + "</g>";
        if (i) g += T(x - 18, cy + 5, "·", "middle", 16, "f-txt"); });
      if (st.dehors.length > 1 && !(anim && e < 1)) g += T(33, cy + 34, "= " + devant(), "middle", 13, "f-txt f-blue");
      // la prison : le radical, toit, sol, barreaux
      const xr = barX(Math.max(1, N)) + 6;
      g += `<path d="M70,${cy + 4} L78,${cy - 2} L90,${Y1} L${x0 - 6},${Y0} L${Math.max(xr, x0 + 60)},${Y0}" style="fill:none;stroke:var(--ink);stroke-width:3;stroke-linejoin:round"/>`;
      if (st.m === 3) g += T(76, cy - 12, "3", "middle", 12, "f-txt vz-lab");
      g += `<line x1="${x0 - 2}" y1="${Y1}" x2="${Math.max(xr, x0 + 60)}" y2="${Y1}" style="stroke:var(--ink-soft);stroke-width:2"/>`;
      for (let i = 0; i <= Math.max(1, N); i++) { const xb = barX(i).toFixed(1); g += `<line x1="${xb}" y1="${Y0 + 3}" x2="${xb}" y2="${Y1}" class="vz-barreau" style="stroke:var(--ink-soft);stroke-width:2.5;opacity:.55"/>`; }
      // le sacrifié (les sacrifiés) : gris, il rétrécit et s'efface dans sa cellule, pendant que le libéré sort
      if (anim && e < 1) st.parti.sac.forEach((k) => { const x = px(k), o = (1 - e).toFixed(2), r = 15 * (1 - 0.55 * e);
        g += `<g class="vz-sacrifie" style="pointer-events:none;opacity:${o}"><circle cx="${x}" cy="${cy - 22}" r="${(9 * (1 - 0.55 * e)).toFixed(1)}" style="fill:var(--card);stroke:var(--ink-soft);stroke-width:1.4"/><circle cx="${x}" cy="${cy + 6}" r="${r.toFixed(1)}" style="fill:var(--line);stroke:var(--ink-soft);stroke-width:1.4"/>`
          + T(x, cy + 11, String(st.parti.v), "middle", 14 * (1 - 0.4 * e), "f-txt muted") + T(x, Y1 - 8, "se sacrifie", "middle", 9, "f-txt muted") + "</g>"; });
      // les prisonniers (zones tactiles : la case entière entre deux barreaux)
      st.dedans.forEach((q, i) => { const x = +(anim ? mix(px(st.parti.old[q.id]), pxn(i)) : pxn(i)).toFixed(1), on = st.sel.includes(q.id), wc = anim ? mix(w, wn) : wn;
        g += `<g class="vz-pris" data-id="${q.id}" data-v="${q.v}" role="button" tabindex="0" aria-label="prisonnier ${q.v}${on ? ", choisi" : ""}" style="cursor:pointer"><rect x="${(x - wc / 2 + 2).toFixed(1)}" y="${Y0 + 4}" width="${(wc - 4).toFixed(1)}" height="${Y1 - Y0 - 6}" style="fill:${on ? "var(--blue-soft)" : "transparent"}"/>`
          + `<circle cx="${x}" cy="${cy - 22}" r="9" style="fill:${ORS};stroke:${OR};stroke-width:1.6"/><circle cx="${x}" cy="${cy + 6}" r="15" style="fill:${ORS};stroke:${on ? "var(--blue)" : OR};stroke-width:${on ? 3.5 : 1.8}"/>`
          + T(x, cy + 11, String(q.v), "middle", 14, "f-txt vz-lab") + "</g>"; });
      if (!n) g += T(x0 + 30, cy + 5, "vide", "middle", 12, "f-txt muted");
      svg.innerHTML = g;
      svg.querySelectorAll(".vz-pris").forEach((e) => { e.onclick = () => touche(+e.dataset.id); e.onkeydown = (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); touche(+e.dataset.id); } }; });
      // texte
      const f0 = facteurs(st.n), r = reste(), a = devant(), R = RAD[st.m];
      let t = `<div>${R}${st.n} = ${R}(${f0.join(" · ")})</div>`;
      st.etapes.forEach((e) => { t += `<div>= ${e}</div>`; });
      if (st.msg) t += `<div class="small vz-msg">${st.msg}</div>`;
      if (groupe()) t += `<div class="small muted">Touche ${st.m === 2 ? "deux" : "trois"} prisonniers identiques.</div>`;
      else if (st.dehors.length) t += `<div><b class="vz-v">${R}${st.n} = ${ecrit(a, r)}</b></div><div class="small vz-fin">${r === 1 ? "Tout le monde est sorti : " + st.n + " est un " + (st.m === 2 ? "carré" : "cube") + " parfait." : "Plus de " + (st.m === 2 ? "paire" : "groupe de trois") + " : " + (st.dedans.length > 1 ? "ceux qui restent restent" : "le " + r + " reste") + " sous la racine. " + (st.dehors.length > 1 ? "Ceux qui sont sortis se multiplient devant : " + st.dehors.join(" · ") + " = " + a + "." : "Le " + a + " sorti reste devant.")}</div>`;
      else t += `<div class="small">Aucun groupe de ${st.m === 2 ? "deux" : "trois"} : ${R}${st.n} ne se simplifie pas.</div>`;
      out.innerHTML = t;
    };
    // toucher un prisonnier : on le choisit ; m identiques choisis → l'un sort, les autres disparaissent
    // animation de la libération (0,8 s) ; avance(p) la fige à un instant (tests, film : une image par instant)
    const lance = () => { if (calme()) { st.anim = 1; return; } const t0 = performance.now();
      const pas = (now) => { if (st.fige || !box.isConnected || !st.parti) return; st.anim = Math.min(1, (now - t0) / 1200); draw(); if (st.anim < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas); };
    const touche = (id) => {
      const q = st.dedans.find((z) => z.id === id); if (!q) return false;
      st.parti = null;
      if (st.sel.includes(id)) { st.sel = st.sel.filter((z) => z !== id); st.msg = ""; draw(); return false; }
      const v0 = st.sel.length ? st.dedans.find((z) => z.id === st.sel[0]).v : q.v;
      if (q.v !== v0) { st.sel = []; st.msg = `Il faut ${st.m === 2 ? "deux" : "trois"} prisonniers identiques : un ${v0} et un ${q.v}, ça ne marche pas.`; draw(); return false; }
      st.sel.push(id); st.msg = "";
      if (st.sel.length < st.m) { if (st.m === 3) st.msg = st.sel.length === 1 ? "" : `Encore un ${q.v} !`; draw(); return false; }
      const idx = st.sel.map((z) => st.dedans.findIndex((p) => p.id === z)).sort((a, b) => a - b);
      const old = {}; st.dedans.forEach((z, k) => (old[z.id] = k));
      const ks = st.sel.map((z) => old[z]).sort((x, y) => x - y); // sort celui qui est le plus près de la racine ; les autres se sacrifient
      st.parti = { v: q.v, fant: idx, oldN: st.dedans.length, old, lib: ks[0], sac: ks.slice(1) };
      st.dedans = st.dedans.filter((z) => !st.sel.includes(z.id)); st.sel = []; st.dehors.push(q.v);
      st.anim = 0; lance();
      const R = RAD[st.m], r = reste(), a = devant();
      // étape écrite : 2√(2 · 3 · 3), puis 2 · 3 · √2 (et enfin 6√2) ; un seul sorti : 3∛2 directement
      const sous = r === 1 ? "" : R + (st.dedans.length > 1 ? "(" + st.dedans.map((z) => z.v).join(" · ") + ")" : r);
      st.etapes.push(st.dehors.length > 1 ? st.dehors.join(" · ") + (sous ? " · " + sous : "") : (sous ? a + sous : String(a)));
      st.msg = st.dehors.length === 1 ? `${R}(${Array(st.m).fill(q.v).join(" · ")}) = ${q.v} : un ${q.v} sort devant la racine, ${st.m === 2 ? "l'autre se sacrifie" : "les deux autres se sacrifient"}.` : `Un ${q.v} de plus sort devant la racine.`;
      if (!groupe() && st.dehors.length > 1) st.etapes.push(ecrit(a, r));
      draw(); return true;
    };
    box.querySelectorAll(".vz-mode button").forEach((b) => (b.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === b))); st.m = +b.dataset.m; charge(nombres()[0]); draw(); }));
    Object.assign(ctl, { avance: (p) => { st.fige = true; st.anim = Math.max(0, Math.min(1, p)); draw(); }, touche, charge: (n) => { charge(n); draw(); }, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(),
      // pour les tests : toucher le prisonnier n° i (dans l'ordre affiché)
      tap: (i) => touche(st.dedans[i] && st.dedans[i].id), set: () => {} });
    charge(st.n); draw(); box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { pommier, prison });
})();

// 05.12 (session principale, demandes de l'enseignant du 05.12, tools/visualisations.md n° 21 et 22) : le tir à la corde des
// relatifs (forces vertes contre forces rouges) et le diagramme de Venn du PGDC et du PPMC (les pommes du pommier rangées
// dans deux cercles). Comme le pommier : pas de ▶ ni de curseur, l'élève agit au toucher ; couleurs en style direct.
(() => {
  const { T, calme } = VISU._h;
  const fade = (dur, de, a) => (calme() ? "" : `<animate attributeName="opacity" from="${de}" to="${a}" dur="${dur}s" fill="freeze"/>`);
  const VERT = "#2e9a4a", ROUGE = "#d6322e";
  const sg = (v) => (v < 0 ? "−" + -v : String(v));
  const par = (v) => (v < 0 ? "(" + sg(v) + ")" : String(v));
  // texte coloré (T() n'accepte qu'une classe) : chiffres blancs sur les pommes et les têtes, titres des cercles
  const TC = (x, y, s, sz, col, w = 800) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" style="fill:${col};font-weight:${w};font-family:var(--font-body)">${s}</text>`;

  // ---------- 22. Relatifs : le tir à la corde ----------
  // Un nombre positif = des forces VERTES qui tirent la corde vers la droite ; un négatif = des forces ROUGES qui tirent vers
  // la gauche. Additionner : une équipe arrive. Soustraire : l'équipe qui arrive CHANGE DE CAMP (soustraire, c'est ajouter
  // l'opposé). « Tirer ! » : chaque verte annule une rouge (paires grises), le noeud part du côté des forces qui restent :
  // c'est le résultat. Jamais les calculs des défis de reladd ((−6) + 9, (−4) + (−7), 4 − (−6)) ni de rel (−5 + 7, 3 − 8,
  // (−2) − (−6), (−5) − (−8), −7 + 4).
  const CORDE = [[6, "+", -4], [-2, "+", -3], [2, "−", -3], [-5, "−", 3]];
  const INTERDITS = ["-6+9", "-4+-7", "4−-6", "-5+7", "3−8", "-2−-6", "-5−-8", "-7+4", "-3−-5"];
  const corde = (box) => {
    const st = { a: 6, op: "+", b: -4, change: false, tire: false, i: 0 };
    box.innerHTML = `<p class="vz-sens">Un nombre positif, ce sont des forces vertes qui tirent vers la droite ; un négatif, des forces rouges qui tirent vers la gauche.</p>
      <div class="seg vz-mode" role="group" aria-label="calcul">${CORDE.map(([a, o, b], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${par(a)} ${o} ${par(b)}</button>`).join("")}<button type="button" data-i="h" aria-pressed="false" aria-label="un calcul au hasard">🎲</button></div>
      <svg class="fig vz-fig" viewBox="0 0 320 124" role="img" aria-label="tir à la corde : forces vertes à droite, forces rouges à gauche"></svg>
      <div class="seg vz-act" style="justify-content:center"></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), act = box.querySelector(".vz-act");
    // l'équipe qui arrive (b) : après « changer de camp », elle compte pour −b
    const bEff = () => (st.op === "−" && st.change ? -st.b : st.b);
    const pret = () => st.op === "+" || st.change; // prêt à tirer
    const res = () => st.a + (st.op === "+" ? st.b : -st.b);
    const forces = () => { // liste des forces : { s: +1 vert / −1 rouge, nouv: vient de b }
      const f = [], add = (v, nouv) => { for (let k = 0; k < Math.abs(v); k++) f.push({ s: Math.sign(v), nouv }); };
      add(st.a, false); add(bEff(), true); return f; };
    const ctl = { st, kind: "corde", res, forces, pret };
    const draw = () => {
      const f = forces(), V = f.filter((z) => z.s > 0), R = f.filter((z) => z.s < 0), np = Math.min(V.length, R.length), r = res();
      const dx = Math.max(V.length, R.length) > 5 ? 15 : 18, cx = 160 + (st.tire ? Math.sign(r) * Math.min(3, Math.abs(r)) * 8 : 0), Y = 58;
      let g = "";
      // sol et repère : la marque du milieu (0)
      g += `<line x1="8" y1="100" x2="312" y2="100" style="stroke:var(--ink-soft);stroke-width:1.5;opacity:.5"/><line x1="160" y1="92" x2="160" y2="108" style="stroke:var(--ink);stroke-width:2"/>` + T(160, 120, "0", "middle", 11, "f-txt");
      // la corde et le noeud (ruban)
      g += `<line x1="10" y1="${Y}" x2="310" y2="${Y}" style="stroke:#a07a45;stroke-width:4;stroke-linecap:round"/>`;
      g += `<g class="vz-noeud" data-x="${cx}">${st.tire && !calme() ? `<animateTransform attributeName="transform" type="translate" from="${160 - cx} 0" to="0 0" dur="0.8s" fill="freeze"/>` : ""}<rect x="${cx - 5}" y="${Y - 14}" width="10" height="28" rx="3" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:1.5"/></g>`;
      // une force : un personnage penché, tête + corps, signe dans la tête
      const perso = (x, s, nouv, annule, k) => { const col = s > 0 ? VERT : ROUGE, pen = s > 0 ? -8 : 8, op = annule && st.tire ? 0.22 : 1;
        return `<g class="vz-force ${s > 0 ? "vz-vert" : "vz-rouge"}${annule && st.tire ? " vz-annule" : ""}" style="opacity:${op}">${annule && st.tire ? fade(0.6, 1, 0.22) : nouv && k === 0 && !st.tire ? fade(0.4, 0, 1) : ""}`
          + `<line x1="${x}" y1="${Y}" x2="${x + pen}" y2="${Y + 38}" style="stroke:${col};stroke-width:3.5;stroke-linecap:round"/>`
          + `<circle cx="${x - pen * 0.7}" cy="${Y - 17}" r="8.5" style="fill:${col};stroke:${nouv ? "var(--gold-deep)" : col};stroke-width:${nouv ? 2.5 : 1}"/>`
          + TC(x - pen * 0.7, Y - 13, s > 0 ? "+" : "−", 12, "#fff") + "</g>"; };
      // verts à droite du noeud, rouges à gauche ; les np premiers de chaque côté sont appariés (annulés au tir)
      V.forEach((z, i) => { g += perso(cx + 16 + i * dx, 1, z.nouv, i < np, i); });
      R.forEach((z, i) => { g += perso(cx - 16 - i * dx, -1, z.nouv, i < np, i); });
      // 05.12 soir (enseignant : « dans 6 + (−4), on s'attend à voir le 6 à gauche ») : la place vient du sens de traction,
      // pas de l'ordre d'écriture — chaque équipe porte son nombre (couleur de l'équipe), et une flèche dit où elle tire.
      const etiq = (lst, x1, x2, v) => { if (!lst) return; const xm = (x1 + x2) / 2; g += TC(xm.toFixed(1), 13, (v > 0 ? "+" : "−") + Math.abs(v), 15, v > 0 ? VERT : ROUGE, 800); };
      const grp = (L, side) => { const na = L.filter((z) => !z.nouv).length, nb = L.length - na, pos = (i) => (side > 0 ? cx + 16 + i * dx : cx - 16 - i * dx);
        if (na) etiq(na, pos(0), pos(na - 1), side * na); if (nb) etiq(nb, pos(na), pos(na + nb - 1), side * nb); };
      grp(V, 1); grp(R, -1);
      if (V.length) g += TC(290, 117, "tire →", 12, VERT, 700);
      if (R.length) g += TC(30, 117, "← tire", 12, ROUGE, 700);
      if (st.tire && np) for (let i = 0; i < np; i++) g += `<line x1="${cx - 16 - i * dx}" y1="${Y - 32 - i * 3}" x2="${cx + 16 + i * dx}" y2="${Y - 32 - i * 3}" class="vz-paire" style="stroke:var(--ink-soft);stroke-width:1;stroke-dasharray:2 2;opacity:.6"/>`;
      svg.innerHTML = g;
      // boutons
      act.innerHTML = st.tire ? `<button type="button" class="vz-rejoue">🔁 Rejouer</button>`
        : !pret() ? `<button type="button" class="vz-camp">↔ Changer de camp</button>` : `<button type="button" class="vz-tire">💪 Tirer !</button>`;
      if (act.querySelector(".vz-camp")) act.querySelector(".vz-camp").onclick = () => camp();
      if (act.querySelector(".vz-tire")) act.querySelector(".vz-tire").onclick = () => tire();
      if (act.querySelector(".vz-rejoue")) act.querySelector(".vz-rejoue").onclick = () => { st.change = false; st.tire = false; draw(); };
      // texte
      const calc = `${par(st.a)} ${st.op} ${par(st.b)}`, nb = Math.abs(st.b), coul = (v) => (v > 0 ? "verte" : "rouge") + (Math.abs(v) > 1 ? "s" : "");
      const cz = (v) => `<b style="color:${v > 0 ? VERT : ROUGE}">${par(v)}</b>`, calcC = `${cz(st.a)} ${st.op} ${cz(st.b)}`;
      const eq = st.op === "−" && st.change ? `${calcC} = ${cz(st.a)} + ${cz(-st.b)}` : calcC;
      /* 16.12 (enseignant, commentaire page-relatifs-le-tir-a-la-corde : « faire apparaître le résultat final à droite en plus gros, par
         exemple +2 en vert ») : résultat signé, deux fois plus grand, vert s'il est positif, rouge s'il est négatif, encre pour 0. */
      const resC = r > 0 ? VERT : r < 0 ? ROUGE : "var(--ink)";
      let t = `<div class="vz-res-l" style="display:flex;align-items:center;flex-wrap:wrap;column-gap:.35em">${eq}${st.tire ? ` = <b class="vz-v vz-res" style="font-size:2em;line-height:1.1;font-weight:800;color:${resC}">${r > 0 ? "+" + r : sg(r)}</b>` : ""}</div>`;
      if (!st.tire && st.op === "+") t += `<div class="small muted">${Math.abs(st.a)} force${Math.abs(st.a) > 1 ? "s" : ""} ${coul(st.a)} au départ ; arrivent ${nb} force${nb > 1 ? "s" : ""} ${coul(st.b)} (cerclées d'or). Qui gagne ? Tire !</div>`;
      else if (!st.tire && !st.change) t += `<div class="small muted">Arrivent ${nb} force${nb > 1 ? "s" : ""} ${coul(st.b)} (cerclées d'or)… mais c'est une <b>soustraction</b> : soustraire, c'est faire changer de camp.</div>`;
      else if (!st.tire) t += `<div class="small">Elles ont changé de camp : ${nb} ${coul(-st.b)}. Soustraire ${par(st.b)}, c'est ajouter ${par(-st.b)}. Maintenant, tire !</div>`;
      else t += `<div class="small vz-fin">${np ? `Chaque verte annule une rouge (${np} paire${np > 1 ? "s" : ""} grise${np > 1 ? "s" : ""}). ` : "Personne en face : les forces s'ajoutent. "}${r === 0 ? "Personne ne reste : le noeud ne bouge pas, résultat 0." : `Il reste ${Math.abs(r)} force${Math.abs(r) > 1 ? "s" : ""} ${coul(r)} : le noeud part ${r > 0 ? "à droite" : "à gauche"}, résultat <b>${r > 0 ? "+" + r : sg(r)}</b>.`}</div>`;
      out.innerHTML = t;
    };
    const camp = () => { if (st.op !== "−" || st.change || st.tire) return false; st.change = true; draw(); return true; };
    const tire = () => { if (!pret() || st.tire) return false; st.tire = true; draw(); return true; };
    const charge = (a, op, b) => { Object.assign(st, { a, op, b, change: false, tire: false }); draw(); };
    const hasard = () => { let a, o, b, k = 0; do { a = (1 + Math.floor(Math.random() * 7)) * (Math.random() < 0.5 ? -1 : 1); b = (1 + Math.floor(Math.random() * 7)) * (Math.random() < 0.5 ? -1 : 1); o = Math.random() < 0.5 ? "+" : "−"; }
      while (k++ < 50 && (INTERDITS.includes(a + o + b) || Math.abs(a) + Math.abs(b) > 9 || (Math.sign(a) === Math.sign(o === "+" ? b : -b) && Math.abs(a) + Math.abs(b) > 7))); charge(a, o, b); };
    box.querySelectorAll(".vz-mode button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt)));
      if (bt.dataset.i === "h") hasard(); else charge(...CORDE[+bt.dataset.i]); }));
    Object.assign(ctl, { camp, tire, charge, hasard, CORDE, INTERDITS, set: () => {} });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 21. PGDC et PPMC : le diagramme de Venn ----------
  // Les pommes (facteurs premiers) de deux nombres sont rangées dans deux cercles. L'élève touche une pomme de chaque cercle
  // portant le MÊME nombre : elles se rejoignent en une seule pomme, au milieu (facteur commun). Quand il n'y a plus de
  // paire : PGDC = produit des pommes du milieu ; PPMC = produit de TOUTES les pommes du dessin (chaque pomme une fois).
  // Jamais les nombres des défis d'arith (6 et 8, rectangle 12 × 18) ni l'exemple PGDC(24 ; 36).
  const VENN = [[36, 60], [40, 28], [45, 75]];
  const fct = (n) => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
  const prod = (l) => l.reduce((x, y) => x * y, 1);
  const venn = (box) => {
    const st = { A: 36, B: 60, ga: [], gb: [], mil: [], sel: null, msg: "", uid: 0, neuf: null };
    box.innerHTML = `<p class="vz-sens">Les pommes de chaque nombre (ses facteurs premiers) dans son cercle. Une pomme commune aux deux va au milieu.</p>
      <div class="seg vz-mode" role="group" aria-label="nombres">${VENN.map(([a, b], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${a} et ${b}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 202" role="img" aria-label="diagramme de Venn : deux cercles qui se chevauchent, facteurs premiers"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const charge = (A, B) => { Object.assign(st, { A, B, mil: [], sel: null, msg: "", neuf: null });
      st.ga = fct(A).map((v) => ({ v, id: ++st.uid })); st.gb = fct(B).map((v) => ({ v, id: ++st.uid })); };
    const paire = () => st.ga.some((q) => st.gb.some((r) => r.v === q.v));
    const vs = (l) => l.map((q) => q.v), pgdc = () => prod(vs(st.mil)), ppmc = () => prod(vs(st.ga)) * prod(vs(st.mil)) * prod(vs(st.gb));
    const ctl = { st, kind: "venn", paire, pgdc, ppmc, fct };
    // 6 places par zone : 2 colonnes × 3 lignes
    const place = (zone, i) => { const xs = { a: [52, 92], m: [146, 174], b: [228, 268] }[zone]; return [xs[i % 2], 72 + Math.floor(i / 2) * 40]; };
    const draw = () => {
      let g = `<circle cx="110" cy="112" r="84" style="fill:${VERT};fill-opacity:.08;stroke:${VERT};stroke-width:2"/><circle cx="210" cy="112" r="84" style="fill:#1a55c4;fill-opacity:.08;stroke:#1a55c4;stroke-width:2"/>`;
      g += TC(62, 18, "pommes de " + st.A, 13, VERT, 700) + TC(258, 18, "pommes de " + st.B, 13, "#1a55c4", 700);
      const pomme = (x, y, q, zone) => { const on = st.sel && st.sel.id === q.id, nv = st.neuf === q.id && !calme();
        return `<g class="vz-pomme" data-z="${zone}" data-id="${q.id}" data-v="${q.v}" role="button" tabindex="0" aria-label="pomme ${q.v}${on ? ", choisie" : ""}" style="cursor:pointer">${nv ? fade(0.5, 0, 1) : ""}`
          + `<rect x="${x - 15}" y="${y - 22}" width="30" height="40" style="fill:transparent"/>`
          + `<line x1="${x}" y1="${y - 14}" x2="${x + 2}" y2="${y - 20}" style="stroke:#5a3a16;stroke-width:2"/><ellipse cx="${x + 7}" cy="${y - 18}" rx="5" ry="2.6" transform="rotate(-25 ${x + 7} ${y - 18})" style="fill:#3f9a4a"/>`
          + `<circle cx="${x}" cy="${y}" r="13" style="fill:#d6322e;stroke:${on ? "var(--gold-deep)" : "#9b1f1c"};stroke-width:${on ? 3.5 : 1.2}"/>` + TC(x, y + 5, String(q.v), 13, "#fff") + "</g>"; };
      st.ga.forEach((q, i) => { const [x, y] = place("a", i); g += pomme(x, y, q, "a"); });
      st.mil.forEach((q, i) => { const [x, y] = place("m", i); g += pomme(x, y, q, "m"); });
      st.gb.forEach((q, i) => { const [x, y] = place("b", i); g += pomme(x, y, q, "b"); });
      svg.innerHTML = g;
      svg.querySelectorAll(".vz-pomme").forEach((e) => { const f = () => touche(+e.dataset.id); e.onclick = f; e.onkeydown = (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); f(); } }; });
      const fa = fct(st.A), fb = fct(st.B);
      let t = `<div class="small">${st.A} = ${fa.join(" · ")} &nbsp; · &nbsp; ${st.B} = ${fb.join(" · ")}</div>`;
      if (st.msg) t += `<div class="small vz-msg">${st.msg}</div>`;
      if (paire()) t += `<div class="small muted">Touche une pomme de ${st.A} puis la même pomme chez ${st.B} : elles se rejoignent au milieu.</div>`;
      else {
        const tout = [...st.ga.map((q) => q.v), ...st.mil.map((q) => q.v), ...st.gb.map((q) => q.v)];
        t += `<div>PGDC(${st.A} ; ${st.B}) = ${st.mil.length ? st.mil.map((q) => q.v).join(" · ") + " = " : ""}<b class="vz-v vz-pgdc">${pgdc()}</b> <span class="small muted">(le milieu)</span></div>`;
        t += `<div>PPMC(${st.A} ; ${st.B}) = ${tout.join(" · ")} = <b class="vz-v vz-ppmc">${ppmc()}</b> <span class="small muted">(tout le dessin)</span></div>`;
        t += `<div class="small vz-fin">${st.mil.length ? "Le milieu, ce que les deux nombres ont en commun : le plus grand diviseur commun. Tout le dessin, chaque pomme une seule fois : le plus petit multiple commun." : "Aucune pomme commune : le PGDC vaut 1 et le PPMC est le produit des deux nombres."}</div>`;
      }
      out.innerHTML = t;
    };
    const touche = (id) => {
      const za = st.ga.find((q) => q.id === id), zb = st.gb.find((q) => q.id === id); st.neuf = null;
      if (!za && !zb) { st.msg = "Cette pomme est déjà au milieu : elle appartient aux deux nombres."; st.sel = null; draw(); return false; }
      const q = za || zb, z = za ? "a" : "b";
      if (!st.sel || st.sel.id === id) { st.sel = st.sel && st.sel.id === id ? null : { id, z, v: q.v }; st.msg = ""; draw(); return false; }
      if (st.sel.z === z) { st.sel = { id, z, v: q.v }; st.msg = "Choisis une pomme dans <b>l'autre</b> cercle."; draw(); return false; }
      if (st.sel.v !== q.v) { st.msg = `Un ${st.sel.v} et un ${q.v} : ce n'est pas la même pomme, elle n'est pas commune.`; st.sel = null; draw(); return false; }
      const ida = z === "a" ? id : st.sel.id, idb = z === "b" ? id : st.sel.id;
      st.ga = st.ga.filter((r) => r.id !== ida); st.gb = st.gb.filter((r) => r.id !== idb);
      const m = { v: q.v, id: ++st.uid }; st.mil.push(m); st.neuf = m.id; st.sel = null;
      st.msg = `Un ${q.v} dans chaque nombre : une seule pomme ${q.v}, au milieu.`; draw(); return true;
    };
    box.querySelectorAll(".vz-mode button").forEach((bt) => (bt.onclick = () => { box.querySelectorAll(".vz-mode button").forEach((z) => z.setAttribute("aria-pressed", String(z === bt))); charge(...VENN[+bt.dataset.i]); draw(); }));
    // pour les tests : toucher la i-ième pomme d'une zone
    const tap = (zone, i) => { const l = { a: st.ga, b: st.gb, m: st.mil }[zone]; return l[i] ? touche(l[i].id) : false; };
    Object.assign(ctl, { touche, tap, charge: (A, B) => { charge(A, B); draw(); }, VENN, set: () => {} });
    charge(st.A, st.B); draw(); box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { corde, venn });
})();

// ---------- 05.12 (/app, mission du 05.12 : six manipulations de 11e, tools/visualisations.md n° 36 à 41) : balance (refaite,
// l'élève agit), rectangle découpé en 4 (double distributivité), identités remarquables (trois onglets, remplacent #v-idrem),
// programmes de calcul = tuyaux, unités d'aire et de volume, roue des restes (décimaux périodiques). Principe : l'élève
// MANIPULE (boutons, curseur, toucher, poignées à glisser) ; pas de ▶. Une image mentale par visualisation (sa phrase-titre).
// Aucune règle CSS ajoutée (quelques styles en ligne, comme le pommier).
(() => {
  const { nb, T, L, P } = VISU._h;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const modes = (cls, lab, M, d0 = M[0][0]) => `<div class="seg ${cls}" role="group" aria-label="${lab}">${M.map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${k === d0}">${t}</button>`).join("")}</div>`;
  const segOn = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((b) => (b.onclick = () => { box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); cb(b.dataset.m); }));
  const range = (cls, lab, min, max, step, val) => `<label class="vz-range ${cls}"><span class="small muted">${lab}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${lab}"></label>`;
  const R = (x, y, w, h, cls, extra = "") => `<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" class="${cls}"${extra}/>`;
  const sur = (s) => `<span style="text-decoration:overline">${s}</span>`;
  // point de la souris / du doigt dans le repère du SVG
  const ptSvg = (svg, e) => { const m = svg.getScreenCTM(); if (!m) return [0, 0]; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [p.x, p.y]; };

  // ---------- 36. L'équation est une balance : 3x + 2 = x + 8, l'élève agit sur chaque plateau ----------
  // Boutons − 1, − x, ÷ 2 sous chaque plateau. Un seul côté changé : la balance penche (« Tu as changé un seul côté »).
  // Même opération de l'autre côté : équilibre retrouvé, nouvelle équation écrite. Fin : x = 3 (jamais la solution d'un
  // défi de eq1 : 5, 4, −4). La balance « connaît » x = 3 pour pencher, mais rien n'affiche 3 avant la fin.
  const balance = (box) => {
    const XV = 3, D0 = { g: [3, 2], d: [1, 8] }, OPS = [["u", "− 1"], ["x", "− x"], ["h", "÷ 2"]], NOM = { u: "− 1", x: "− x", h: "÷ 2" };
    const st = { g: D0.g.slice(), d: D0.d.slice(), pend: { g: [], d: [] }, eqs: ["3x + 2 = x + 8"], hist: [], msg: "" };
    box.innerHTML = `<p class="vz-sens">Une équation est une balance en équilibre : ce que tu fais d'un côté, fais-le aussi de l'autre.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="balance à deux plateaux : boîtes x et poids de 1"></svg>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${["g", "d"].map((c) => `<div style="display:grid;gap:4px"><span class="small muted">${c === "g" ? "Plateau de gauche" : "Plateau de droite"}</span><div class="seg vz-ops" data-c="${c}" role="group" aria-label="${c === "g" ? "plateau de gauche" : "plateau de droite"}">${OPS.map(([k, t]) => `<button type="button" data-op="${k}" style="padding:8px 9px">${t}</button>`).join("")}</div></div>`).join("")}</div>
      <div class="seg"><button type="button" class="btn-ghost small vz-annule">↶ Annuler</button><button type="button" class="btn-ghost small vz-recom">Recommencer</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const poids = (c) => st[c][0] * XV + st[c][1];
    const cote = (c) => { const [b, u] = st[c], xs = b ? (b === 1 ? "x" : b + "x") : ""; return xs && u ? xs + " + " + u : xs || String(u); };
    const synchro = () => st.pend.g.join() === st.pend.d.join();
    const fini = () => synchro() && ((st.g[0] === 1 && !st.g[1] && !st.d[0]) || (st.d[0] === 1 && !st.d[1] && !st.g[0]));
    const ctl = { st, kind: "balance", XV, poids, synchro, fini };
    const op = (c, k) => {
      const [b, u] = st[c], nom = c === "g" ? "à gauche" : "à droite";
      let n = null;
      if (k === "u") n = u ? [b, u - 1] : null;
      else if (k === "x") n = b ? [b - 1, u] : null;
      else n = (b + u) && !(b % 2) && !(u % 2) ? [b / 2, u / 2] : null;
      if (!n) {
        st.msg = k === "u" ? `Il n'y a plus de poids de 1 ${nom}.` : k === "x" ? `Il n'y a plus de boîte x ${nom}.` : `On ne peut pas partager ${cote(c)} en deux moitiés égales : il faudrait couper une boîte ou un poids.`;
        draw(); return false;
      }
      st.hist.push(JSON.stringify({ g: st.g, d: st.d, pend: st.pend, eqs: st.eqs }));
      st[c] = n; st.pend[c].push(k); st.msg = "";
      if (synchro()) { const ops = st.pend.g.map((z) => NOM[z]).join(", puis "); st.eqs.push(cote("g") + " = " + cote("d") + "  (" + ops + " des deux côtés)"); st.pend = { g: [], d: [] }; }
      draw(); return true;
    };
    const draw = () => {
      const wg = poids("g"), wd = poids("d"), ang = Math.max(-14, Math.min(14, (wd - wg) * 3)); ctl.ang = ang;
      const cx = 160, cy = 58, Lb = 98, ra = (ang * Math.PI) / 180, ex = Lb * Math.cos(ra), ey = Lb * Math.sin(ra);
      let g = `<polygon points="${P([[cx, cy], [cx - 22, 206], [cx + 22, 206]])}" class="f-soft"/>` + L(cx - ex, cy - ey, cx + ex, cy + ey, "f-line", 4) + `<circle cx="${cx}" cy="${cy}" r="5" class="f-dot"/>`;
      const pan = (px, py, c) => {
        const [b, u] = st[c], yb = py + 70; let s = L(px, py, px - 52, yb, "f-grid", 1.2) + L(px, py, px + 52, yb, "f-grid", 1.2) + L(px - 56, yb, px + 56, yb, "f-line", 3);
        let x = px - 52, y = yb - 2, hRow = 0;
        const it = [...Array(b).fill(1), ...Array(u).fill(0)];
        for (const q of it) {
          const w = q ? 23 : 14; if (x + w > px + 53) { x = px - 52; y -= hRow + 2; hRow = 0; }
          s += q ? `<rect x="${x.toFixed(1)}" y="${(y - w).toFixed(1)}" width="${w - 1}" height="${w - 1}" rx="3" class="vz-ab vz-bx"/>` + T(x + w / 2 - 0.5, y - w / 2 + 4, "x", "middle", 12, "f-txt vz-lab")
            : `<rect x="${x.toFixed(1)}" y="${(y - w).toFixed(1)}" width="${w - 1}" height="${w - 1}" rx="2" class="vz-a vz-un"/>` + T(x + w / 2 - 0.5, y - w / 2 + 3, "1", "middle", 8, "f-txt");
          x += w; hRow = Math.max(hRow, w);
        }
        return s;
      };
      g += pan(cx - ex, cy - ey, "g") + pan(cx + ex, cy + ey, "d");
      if (!synchro()) g += T(cx, 20, "la balance penche !", "middle", 13, "f-accent f-txt");
      svg.innerHTML = g;
      const seul = st.pend.g.length ? "g" : "d", autre = seul === "g" ? "à droite" : "à gauche";
      const manque = !synchro() && (st.pend.g.length && st.pend.d.length ? null : st.pend[seul].map((z) => "« " + NOM[z] + " »").join(" puis "));
      let t = st.eqs.map((e, i) => `<div${i === st.eqs.length - 1 ? "" : ' class="small muted"'}>${i === st.eqs.length - 1 ? "<b class=\"vz-eq\">" + e.replace(/ {2}\(.*\)$/, "") + "</b>" + (e.match(/ {2}(\(.*\))$/) ? ' <span class="small muted">' + e.match(/ {2}(\(.*\))$/)[1] + "</span>" : "") : e}</div>`).join("");
      if (!synchro()) t += `<div class="fb hint">Tu as changé un seul côté : la balance penche${Math.abs(ang) < 1e-9 ? " (ou reste droite par hasard)" : ""}. ${manque ? "Fais aussi " + manque + " " + autre + "." : "Annule et fais la même chose des deux côtés."}</div>`;
      else if (fini()) t += `<div><b class="vz-v">x = 3</b> : une boîte x pèse autant que 3 poids de 1.</div><div class="small">Vérification dans l'équation de départ : 3 · 3 + 2 = 11 et 3 + 8 = 11 ✓ la balance est restée en équilibre.</div>`;
      else if (st.eqs.length === 1) t += `<div class="small muted">But : une seule boîte x sur un plateau, que des poids de 1 sur l'autre. Choisis une opération sous un plateau.</div>`;
      else t += `<div class="small muted">Toujours en équilibre. Continue : il faut une boîte x seule d'un côté.</div>`;
      if (st.msg) t += `<div class="small fb hint">${st.msg}</div>`;
      out.innerHTML = t;
      box.querySelector(".vz-annule").disabled = !st.hist.length;
    };
    box.querySelectorAll(".vz-ops").forEach((sg) => sg.querySelectorAll("button").forEach((b) => (b.onclick = () => op(sg.dataset.c, b.dataset.op))));
    const annule = () => { if (!st.hist.length) return; Object.assign(st, JSON.parse(st.hist.pop())); st.msg = ""; draw(); };
    const recommence = () => { Object.assign(st, { g: D0.g.slice(), d: D0.d.slice(), pend: { g: [], d: [] }, eqs: ["3x + 2 = x + 8"], hist: [], msg: "" }); draw(); };
    box.querySelector(".vz-annule").onclick = annule; box.querySelector(".vz-recom").onclick = recommence;
    Object.assign(ctl, { op, annule, recommence, set: () => {} });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 37. La double distributivité est un rectangle découpé en 4 ----------
  // Onglet « Nombres » : (a + b)(c + d), l'élève tire les côtés (poignées) ; « Avec x » : (2x + 1)(x + 3), poignée x.
  // L'élève touche les 4 morceaux : chacun s'allume avec son produit, la somme s'écrit. Sens DÉVELOPPER (#v-factor :
  // ranger des tuiles en rectangle = factoriser). Jamais (x + 2)(x + 3) ni (x + 4)(x + 1) (défis de distrib en 11e).
  const rectangle4 = (box) => {
    const st = { m: "nb", a: 6, b: 2, c: 4, d: 3, x: 3, on: [false, false, false, false], ordre: [] };
    box.innerHTML = `<p class="vz-sens">(a + b)(c + d), c'est un rectangle découpé en 4 morceaux : ac + ad + bc + bd.</p>
      ${modes("vz-mode", "exemple", [["nb", "Nombres"], ["x", "Avec x"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 250" role="img" aria-label="rectangle de côtés a + b et c + d découpé en quatre morceaux"></svg>
      <p class="small muted" style="margin:0">Tire les poignées ● pour changer les côtés. Touche chaque morceau pour l'allumer.</p>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const X0 = 64, Y0 = 34;
    // longueurs des 4 côtés (en unités) et noms des morceaux
    const dims = () => st.m === "nb" ? { u: 22, h: [st.a, st.b], v: [st.c, st.d], nh: ["a", "b"], nv: ["c", "d"] }
      : { u: 20, h: [2 * st.x, 1], v: [st.x, 3], nh: ["2x", "1"], nv: ["x", "3"] };
    const NOMS = ["ac", "ad", "bc", "bd"], CLS = ["vz-a", "vz-ab", "vz-ab", "vz-b"];
    const prodX = ["2x²", "6x", "x", "3"]; // (2x + 1)(x + 3) : 2x · x, 2x · 3, 1 · x, 1 · 3
    const morceaux = () => { const D = dims(); return [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => D.h[i] * D.v[j]); };
    const ctl = { st, kind: "rectangle4", morceaux };
    const draw = () => {
      const D = dims(), u = D.u, W = D.h[0] + D.h[1], H = D.v[0] + D.v[1], xs = [X0, X0 + D.h[0] * u, X0 + W * u], ys = [Y0, Y0 + D.v[0] * u, Y0 + H * u];
      let g = "";
      [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([i, j], k) => {
        const x = xs[i], y = ys[j], w = xs[i + 1] - x, h = ys[j + 1] - y, on = st.on[k];
        g += R(x, y, w, h, (on ? CLS[k] : "f-soft") + " vz-m4", ` data-k="${k}" style="cursor:pointer"`);
        if (st.m === "nb") for (let p = 1; p < D.h[i]; p++) g += L(x + p * u, y, x + p * u, y + h, "f-grid", 0.6);
        if (st.m === "nb") for (let p = 1; p < D.v[j]; p++) g += L(x, y + p * u, x + w, y + p * u, "f-grid", 0.6);
        const lab = on ? (st.m === "nb" ? NOMS[k] + " = " + morceaux()[k] : prodX[k]) : "?";
        const fs = Math.min(13, Math.max(9, Math.min(w, h) / 2.6));
        if (w > 10 && h > 10) g += `<text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + fs * 0.35).toFixed(1)}" class="f-txt vz-lab" text-anchor="middle" font-size="${fs.toFixed(1)}" style="pointer-events:none">${lab}</text>`;
      });
      g += R(X0, Y0, W * u, H * u, "vz-reste", ' style="pointer-events:none"');
      g += `<g style="pointer-events:none">${L(xs[1], ys[0], xs[1], ys[2], "f-line", 1.6, "5 3")}${L(xs[0], ys[1], xs[2], ys[1], "f-line", 1.6, "5 3")}</g>`; // traits de découpe
      // cotes : en haut a, b ; à gauche c, d
      for (const i of [0, 1]) g += T((xs[i] + xs[i + 1]) / 2, Y0 - 8, st.m === "nb" ? D.nh[i] + " = " + D.h[i] : D.nh[i], "middle", 11);
      for (const j of [0, 1]) g += T(X0 - 8, (ys[j] + ys[j + 1]) / 2 + 4, st.m === "nb" ? D.nv[j] + " = " + D.v[j] : D.nv[j], "end", 11);
      // poignées (cercle visible + zone de prise de 22 px)
      const hd = (id, x, y, lab) => `<g data-h="${id}" tabindex="0" role="slider" aria-label="${lab}" style="cursor:grab;touch-action:none"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="transparent"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" class="f-dot vz-poignee"/></g>`;
      if (st.m === "nb") g += hd("a", xs[1], Y0, "longueur a") + hd("b", xs[2], (ys[0] + ys[2]) / 2, "longueur b") + hd("c", X0, ys[1], "longueur c") + hd("d", (xs[0] + xs[2]) / 2, ys[2], "longueur d");
      else g += hd("x", xs[1], Y0, "valeur de x") + T(xs[2] + 6, ys[2] + 14, "x = " + nb(st.x), "end", 11, "f-txt muted");
      svg.innerHTML = g;
      const m = morceaux(), tot = m.reduce((s, v) => s + v, 0), n = st.on.filter(Boolean).length;
      const terme = (k) => (st.on[k] ? (st.m === "nb" ? "<b>" + m[k] + "</b>" : "<b>" + prodX[k] + "</b>") : "…");
      let t;
      if (st.m === "nb") {
        t = `<div>(${st.a} + ${st.b})(${st.c} + ${st.d}) = ${st.a + st.b} × ${st.c + st.d} = <b>${tot}</b></div>`
          + `<div>ac + ad + bc + bd = ${[0, 1, 2, 3].map(terme).join(" + ")}${n === 4 ? " = <b>" + tot + "</b> ✓" : ""}</div>`;
        if (n === 4) t += `<div><b class="vz-v">(a + b)(c + d) = ac + ad + bc + bd</b> : chaque terme de la 1re parenthèse multiplie chaque terme de la 2e.</div><div class="small vz-fin">Piège : ac + bd = ${m[0] + m[3]}, pas ${tot}. Il manque les deux morceaux ad et bc.</div>`;
      } else {
        const v = (k) => nb(m[k]);
        t = `<div>(2x + 1)(x + 3) = ${[0, 1, 2, 3].map(terme).join(" + ")}</div>`;
        if (n === 4) t += `<div>= <b class="vz-v">2x² + 7x + 3</b> (on réduit : 6x + x = 7x)</div>`
          + `<div class="small">Pour x = ${nb(st.x)} : (2x + 1)(x + 3) = ${nb(2 * st.x + 1)} × ${nb(st.x + 3)} = ${nb(tot)} et 2x² + 7x + 3 = ${v(0)} + ${nb(m[1] + m[2])} + 3 = ${nb(tot)} ✓ (tire x : ça marche pour tous les x)</div>`;
      }
      if (n < 4) t += `<div class="small muted">${n ? n + " morceau" + (n > 1 ? "x" : "") + " sur 4 : touche les autres." : "Touche les 4 morceaux du rectangle."}</div>`;
      out.innerHTML = t;
    };
    const allume = (k) => { if (st.on[k]) return false; st.on[k] = true; st.ordre.push(k); draw(); return true; };
    // poignées : glisser (souris, doigt) ou flèches du clavier
    const regle = (id, v) => {
      if (id === "a") st.a = cl(Math.round(v), 1, 10 - st.b);
      else if (id === "b") st.b = cl(Math.round(v), 1, 10 - st.a);
      else if (id === "c") st.c = cl(Math.round(v), 1, 8 - st.d);
      else if (id === "d") st.d = cl(Math.round(v), 1, 8 - st.c);
      else st.x = cl(Math.round(v * 2) / 2, 1, 5);
      draw();
    };
    let drag = null;
    svg.addEventListener("pointerdown", (e) => {
      const h = e.target.closest && e.target.closest("[data-h]");
      if (h) { drag = h.dataset.h; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* rien */ } e.preventDefault(); return; }
      const r = e.target.closest && e.target.closest("[data-k]"); if (r) allume(+r.dataset.k);
    });
    svg.addEventListener("pointermove", (e) => {
      if (!drag) return; const [px, py] = ptSvg(svg, e), D = dims(), u = D.u;
      if (drag === "a") regle("a", (px - X0) / u); else if (drag === "b") regle("b", (px - X0) / u - st.a);
      else if (drag === "c") regle("c", (py - Y0) / u); else if (drag === "d") regle("d", (py - Y0) / u - st.c);
      else regle("x", (px - X0) / u / 2);
    });
    const fin = () => { drag = null; }; svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
    svg.addEventListener("keydown", (e) => {
      const h = e.target.closest && e.target.closest("[data-h]"); if (!h) return;
      const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!s) return; e.preventDefault();
      const id = h.dataset.h; regle(id, id === "x" ? st.x + s / 2 : st[id] + s);
      const f = svg.querySelector(`[data-h="${id}"]`); if (f) f.focus();
    });
    segOn(box, ".vz-mode", (m) => { st.m = m; st.on = [false, false, false, false]; st.ordre = []; draw(); });
    Object.assign(ctl, { allume, regle, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), set: (a, b, c, d) => { Object.assign(st, { a, b, c, d }); draw(); } });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 38. Identités remarquables : trois onglets (remplacent l'animation #v-idrem du 01.12) ----------
  // (a + b)² : l'élève fait grandir b (curseur) : deux rectangles ab apparaissent, pas seulement b². (a − b)² : il rogne le
  // carré a² (deux bandes ab), le coin b² est retiré deux fois, il le rend une fois. a² − b² : il découpe le coin, puis
  // replie la bande (curseur) : un rectangle (a + b)(a − b). a = 5 (et b = 2), jamais les valeurs des défis.
  const identites = (box) => {
    const a = 5, b2 = 2, u = 25;
    const st = { m: "plus", b: 2, r1: false, r2: false, rendu: false, coupe: false, p: 0 };
    box.innerHTML = `<p class="vz-sens">Un produit, c'est une aire : fais grandir, rogne ou replie le carré.</p>
      ${modes("vz-mode", "identité", [["plus", "(a + b)²"], ["moins", "(a − b)²"], ["diff", "a² − b²"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 246" role="img" aria-label="carré de côté a découpé en morceaux"></svg>
      <div class="vz-cmd stack"></div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), cmd = box.querySelector(".vz-cmd");
    const X = (x) => 74 + x * u, Y = (y) => 210 - y * u;
    const Rr = (x0, y0, x1, y1, cls, op = 1) => R(X(x0), Y(y1), (x1 - x0) * u, (y1 - y0) * u, cls, op < 1 ? ` opacity="${op.toFixed(2)}"` : "");
    const lab = (x, y, t, sz = 13, cls = "f-txt vz-lab") => T(X(x), Y(y) + sz * 0.35, t, "middle", sz, cls);
    const cote = (x0, x1, y, t) => L(X(x0) + 1, Y(y), X(x1) - 1, Y(y), "f-grid", 1.2) + L(X(x0), Y(y) - 4, X(x0), Y(y) + 4, "f-grid", 1.2) + L(X(x1), Y(y) - 4, X(x1), Y(y) + 4, "f-grid", 1.2) + T((X(x0) + X(x1)) / 2, Y(y) + 14, t, "middle", 11);
    const coteV = (y0, y1, x, t) => L(X(x), Y(y0) - 1, X(x), Y(y1) + 1, "f-grid", 1.2) + L(X(x) - 4, Y(y0), X(x) + 4, Y(y0), "f-grid", 1.2) + L(X(x) - 4, Y(y1), X(x) + 4, Y(y1), "f-grid", 1.2) + T(X(x) - 6, (Y(y0) + Y(y1)) / 2 + 4, t, "end", 11);
    const ctl = { st, kind: "identites" };
    const cmdHtml = () => {
      if (st.m === "plus") cmd.innerHTML = range("vz-b", "Fais grandir b", 0, 3, 0.5, st.b);
      else if (st.m === "moins") cmd.innerHTML = `<div class="seg"><button type="button" data-a="r1">✂ − ab (bande de droite)</button><button type="button" data-a="r2">✂ − ab (bande du bas)</button><button type="button" data-a="rendu">+ b² (rendre le coin)</button></div>`;
      else cmd.innerHTML = `<div class="seg"><button type="button" data-a="coupe">✂ Retirer le coin b²</button></div>${range("vz-p", "Déplace la bande", 0, 100, 1, st.p)}`;
      const rg = cmd.querySelector("input"); if (rg) rg.addEventListener("input", () => (st.m === "plus" ? setB(rg.value) : plie(rg.value)));
      cmd.querySelectorAll("button[data-a]").forEach((bt) => (bt.onclick = () => act(bt.dataset.a)));
    };
    const draw = () => {
      let g = "", t = "";
      if (st.m === "plus") {
        const b = st.b, s = a + b;
        g += Rr(0, 0, a, a, "vz-a") + lab(a / 2, a / 2, "a²") + lab(a / 2, a / 2 - 0.8, "25", 11, "f-txt");
        if (b > 0) {
          g += Rr(a, 0, s, a, "vz-ab vz-rab") + Rr(0, a, a, s, "vz-ab vz-rab") + Rr(a, a, s, s, "vz-b vz-rb");
          if (b >= 1) g += lab(a + b / 2, a / 2, "ab") + lab(a / 2, a + b / 2, "ab") + (b >= 1.5 ? lab(a + b / 2, a + b / 2, "b²", 12) : "");
          g += cote(a, s, -0.6, "b = " + nb(b)) + coteV(a, s, -0.4, "b");
        }
        g += cote(0, a, -0.6, "a = 5") + coteV(0, a, -0.4, "a");
        const ab = a * b, bb = b * b;
        t = `<div>côté a + b = ${nb(s)} : aire (a + b)² = <b>${nb(s * s)}</b></div>`
          + (b > 0 ? `<div>morceaux : a² + ab + ab + b² = 25 + ${nb(ab)} + ${nb(ab)} + ${nb(bb)} = ${nb(s * s)} ✓</div><div><b class="vz-v">(a + b)² = a² + 2ab + b²</b></div><div class="small vz-fin">Piège : a² + b² = ${nb(25 + bb)}, pas ${nb(s * s)}. Il manque les deux rectangles ab, qui grandissent avec b.</div>`
            : `<div class="small muted">b = 0 : il n'y a que le carré a². Fais grandir b.</div>`);
      } else if (st.m === "moins") {
        const b = b2, c = a - b;
        g += Rr(0, 0, a, a, "vz-a");
        if (st.r1) g += Rr(c, 0, a, a, "vz-moins vz-r1") + lab(c + b / 2, a / 2 + 0.6, "− ab");
        if (st.r2) g += Rr(0, 0, a, b, "vz-moins vz-r2") + lab(c / 2, b / 2, "− ab");
        if (st.r1 && st.r2 && !st.rendu) g += Rr(c, 0, a, b, "vz-moins") + lab(c + b / 2, b / 2 + 0.25, "2 fois", 10, "f-accent f-txt");
        if (st.rendu) g += Rr(c, 0, a, b, "vz-b vz-rendu") + lab(c + b / 2, b / 2, "+ b²", 12);
        if (st.r1 && st.r2 && st.rendu) g += R(X(0), Y(a), c * u, c * u, "vz-reste") + lab(c / 2, b + c / 2, "(a − b)²", 12);
        g += cote(0, c, -0.6, "a − b = 3") + cote(c, a, -0.6, "b = 2") + coteV(0, a, -0.4, "a = 5");
        const parts = ["a² = 25"].concat(st.r1 ? ["− ab = 10"] : [], st.r2 ? ["− ab = 10"] : [], st.rendu ? ["+ b² = 4"] : []);
        t = `<div>${parts.join(" ; ")}</div>`;
        if (st.r1 && st.r2 && !st.rendu) t += `<div class="small">Le coin b² est dans les deux bandes : il a été retiré <b>deux fois</b>. Rends-le une fois.</div>`;
        if (st.r1 && st.r2 && st.rendu) t += `<div><b class="vz-v">(a − b)² = a² − 2ab + b²</b> : 25 − 10 − 10 + 4 = 9 = 3²</div>`;
        else if (!st.r1 && !st.r2) t += `<div class="small muted">On veut le carré de côté a − b = 3 : rogne le carré a² avec les deux bandes.</div>`;
      } else {
        const b = b2, c = a - b, s2 = cl(st.p / 100);
        g += Rr(0, 0, c, a, "vz-a");
        if (!st.coupe) g += Rr(c, 0, a, a, "vz-a") + lab(c + b / 2, a - b / 2, "b²", 12) + L(X(c), Y(a - b), X(a), Y(a - b), "f-grid", 1.2, "4 3") + L(X(c), Y(a), X(c), Y(a - b), "f-grid", 1.2, "4 3");
        else {
          if (s2 < 1) g += Rr(c, c, a, a, "vz-moins") + lab(c + b / 2, c + b / 2, "− b²", 12);
          const c0 = [c + b / 2, c / 2], c1 = [c / 2, a + b / 2], cc = [c0[0] + (c1[0] - c0[0]) * s2, c0[1] + (c1[1] - c0[1]) * s2], th = (-Math.PI / 2) * s2;
          const pts = [[-b / 2, -c / 2], [b / 2, -c / 2], [b / 2, c / 2], [-b / 2, c / 2]].map(([x, y]) => [X(cc[0] + x * Math.cos(th) - y * Math.sin(th)), Y(cc[1] + x * Math.sin(th) + y * Math.cos(th))]);
          g += `<polygon points="${P(pts)}" class="vz-ab vz-bande"/>` + (s2 <= 0 || s2 >= 1 ? lab(cc[0], cc[1], "b(a − b)", 10) : "");
          if (s2 >= 1) g += R(X(0), Y(a + b), c * u, (a + b) * u, "vz-reste") + coteV(0, a + b, -0.4, "a + b = 7");
        }
        if (!(st.coupe && s2 >= 1)) g += coteV(0, a, -0.4, "a = 5");
        g += cote(0, c, -0.6, "a − b = 3") + (!(st.coupe && s2 >= 1) ? cote(c, a, -0.6, "b") : "");
        t = `<div>a² − b² = 25 − 4 = <b>21</b> : le carré sans son coin</div>`
          + (!st.coupe ? `<div class="small muted">Retire le coin b² : il reste une forme en L.</div>`
            : s2 >= 1 ? `<div>la bande s'est posée en haut : un rectangle 3 × 7 = 21</div><div><b class="vz-v">a² − b² = (a + b)(a − b)</b></div>`
            : `<div class="small muted">Le L a la même aire. Déplace la bande de droite : elle tourne et se pose en haut.</div>`);
      }
      svg.innerHTML = g; out.innerHTML = t;
      cmd.querySelectorAll("button[data-a]").forEach((bt) => { const k = bt.dataset.a; bt.disabled = !!st[k] || (k === "rendu" && !(st.r1 && st.r2)); });
      const rp = cmd.querySelector(".vz-p input"); if (rp) rp.disabled = !st.coupe;
    };
    const setB = (v) => { st.b = cl(Math.round(+v * 2) / 2, 0, 3); const rg = cmd.querySelector(".vz-b input"); if (rg && +rg.value !== st.b) rg.value = st.b; draw(); };
    const plie = (v) => { if (!st.coupe) return; st.p = cl(Math.round(+v), 0, 100); const rg = cmd.querySelector(".vz-p input"); if (rg && +rg.value !== st.p) rg.value = st.p; draw(); };
    const act = (k) => { if (st[k] || (k === "rendu" && !(st.r1 && st.r2))) return false; st[k] = true; draw(); return true; };
    segOn(box, ".vz-mode", (m) => { Object.assign(st, { m, b: 2, r1: false, r2: false, rendu: false, coupe: false, p: 0 }); cmdHtml(); draw(); });
    Object.assign(ctl, { setB, plie, act, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), set: (v) => (st.m === "plus" ? setB(v) : plie(v)) });
    cmdHtml(); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 39. Un programme de calcul est une suite de tuyaux ----------
  // Deux programmes côte à côte, l'élève fait varier x (curseur) : même sortie pour tous les x essayés → les expressions
  // sont égales, 2(3x + 1) = 6x + 2. Contre-exemple : (x + 3)² et x² + 9, égales pour x = 0 seulement : un x suffit.
  const TUY = {
    egal: { A: [["× 3", (v) => 3 * v, "3x"], ["+ 1", (v) => v + 1, "3x + 1"], ["× 2", (v) => 2 * v, "2(3x + 1)"]], B: [["× 6", (v) => 6 * v, "6x"], ["+ 2", (v) => v + 2, "6x + 2"]], x0: 2 },
    contre: { A: [["+ 3", (v) => v + 3, "x + 3"], ["au carré", (v) => v * v, "(x + 3)²"]], B: [["au carré", (v) => v * v, "x²"], ["+ 9", (v) => v + 9, "x² + 9"]], x0: 0 },
  };
  const tuyaux = (box) => {
    const st = { m: "egal", x: TUY.egal.x0, vus: [TUY.egal.x0] };
    box.innerHTML = `<p class="vz-sens">Un programme de calcul est une suite de tuyaux : x entre en haut, le résultat sort en bas.</p>
      ${modes("vz-mode", "programmes", [["egal", "Deux programmes"], ["contre", "Contre-exemple"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="deux programmes de calcul en tuyaux"></svg>
      ${range("vz-x", "Choisis x", -5, 5, 0.5, st.x)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-x input");
    const sortie = (ops, x) => ops.reduce((v, o) => o[1](v), x);
    const ctl = { st, kind: "tuyaux", sortie: (c, x) => sortie(TUY[st.m][c], x) };
    const draw = () => {
      const D = TUY[st.m], x = st.x, top = 42, bot = 214;
      let g = "";
      const col = (cx, ops, nom) => {
        let s = `<rect x="${cx - 9}" y="${top}" width="18" height="${bot - top}" rx="4" class="f-soft"/>`;
        s += `<circle cx="${cx}" cy="${top - 14}" r="16" class="vz-a"/>` + T(cx, top - 10, nb(x), "middle", 12, "f-txt vz-lab");
        s += T(cx, top - 34, "x", "middle", 11, "f-txt muted");
        let v = x; const pas = (bot - top) / ops.length;
        ops.forEach(([lab, f], i) => {
          const y = top + pas * (i + 0.42); v = f(v);
          s += `<rect x="${cx - 40}" y="${y - 13}" width="80" height="26" rx="13" class="vz-ab vz-vanne"/>` + T(cx, y + 5, lab, "middle", 13, "f-txt vz-lab");
          s += T(cx + 48, y + pas * 0.5 + 4, nb(v), "start", 11, "f-txt f-blue vz-etape");
          s += L(cx + 12, y + pas * 0.5, cx + 44, y + pas * 0.5, "f-grid", 1);
        });
        s += `<rect x="${cx - 34}" y="${bot}" width="68" height="28" rx="6" class="vz-b vz-sortie" data-v="${v}"/>` + T(cx, bot + 19, nb(v), "middle", 14, "f-txt vz-lab");
        s += T(cx, bot + 44, nom, "middle", 11, "f-txt");
        return s;
      };
      const vA = sortie(D.A, x), vB = sortie(D.B, x), egal = Math.abs(vA - vB) < 1e-9;
      g += col(86, D.A, "programme A") + col(234, D.B, "programme B");
      g += T(160, bot + 21, egal ? "=" : "≠", "middle", 22, egal ? "f-txt vz-lab" : "f-accent f-txt");
      svg.innerHTML = g;
      const eA = D.A[D.A.length - 1][2], eB = D.B[D.B.length - 1][2], vus = st.vus.map(nb).join(" ; ");
      let t = `<div>A : x → ${D.A.map((o) => o[2]).join(" → ")}</div><div>B : x → ${D.B.map((o) => o[2]).join(" → ")}</div>`;
      t += `<div>x = ${nb(x)} : A donne <b>${nb(vA)}</b>, B donne <b>${nb(vB)}</b> ${egal ? "→ même sortie" : "→ <b>sorties différentes</b>"}</div>`;
      if (st.m === "egal") {
        t += st.vus.length >= 3 ? `<div class="small">Essayés : x = ${vus}. Toujours la même sortie.</div><div><b class="vz-v">${eA} = ${eB}</b> : les deux programmes font le même calcul. Pour le prouver pour TOUS les x, on développe : 2 · 3x + 2 · 1 = 6x + 2.</div>`
          : `<div class="small muted">Fais varier x : les deux programmes donnent-ils toujours la même sortie ? (${st.vus.length} valeur${st.vus.length > 1 ? "s" : ""} essayée${st.vus.length > 1 ? "s" : ""})</div>`;
      } else {
        const sep = st.vus.find((v) => Math.abs(sortie(D.A, v) - sortie(D.B, v)) > 1e-9);
        t += sep === undefined ? `<div class="small muted">Pour x = 0, les deux sorties sont égales. Est-ce toujours vrai ? Essaie un autre x.</div>`
          : `<div><b class="vz-v">${eA} ≠ ${eB}</b> : pour x = ${nb(sep)}, ${nb(sortie(D.A, sep))} ≠ ${nb(sortie(D.B, sep))}. Un seul x suffit pour séparer deux expressions.</div><div class="small vz-fin">Il manque 2 · 3 · x = 6x : (x + 3)² = x² + 6x + 9. Égales pour x = 0 ne prouve rien.</div>`;
      }
      out.innerHTML = t;
      if (+rg.value !== x) rg.value = x;
    };
    const set = (v) => { st.x = cl(Math.round(+v * 2) / 2, -5, 5); if (!st.vus.includes(st.x)) st.vus.push(st.x); draw(); };
    rg.addEventListener("input", () => set(rg.value));
    segOn(box, ".vz-mode", (m) => { st.m = m; st.x = TUY[m].x0; st.vus = [st.x]; draw(); });
    Object.assign(ctl, { set, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click() });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 40. Les unités d'aire et de volume ----------
  // L'élève découpe (bouton ou toucher la figure) : 1 m = 10 dm ; 1 m² → 10 bandes → 10 × 10 = 100 dm² ; 1 m³ → 10 plaques
  // (cube éclaté) → chaque plaque 10 × 10 → 1 000 dm³. Longueur / aire / volume : × 10, × 100, × 1 000 (10¹, 10², 10³).
  const unites = (box) => {
    const NC = { l: 1, a: 2, v: 2 };
    const st = { m: "a", k: 0 };
    box.innerHTML = `<p class="vz-sens">Une unité d'aire est un carré, une unité de volume un cube : on découpe dans les deux sens (ou les trois).</p>
      ${modes("vz-mode", "grandeur", [["l", "Longueur"], ["a", "Aire"], ["v", "Volume"]], "a")}
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="un mètre, un mètre carré ou un mètre cube découpé en décimètres" style="cursor:pointer"></svg>
      <div class="seg"><button type="button" class="vz-coupe">✂ Découper</button><button type="button" class="btn-ghost small vz-recom">Recommencer</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const ctl = { st, kind: "unites", NC };
    const draw = () => {
      const k = st.k; let g = "";
      if (st.m === "l") {
        const x0 = 40, x1 = 280, y = 120;
        g += L(x0, y, x1, y, "f-line", 6) + T(160, y - 22, "1 m", "middle", 14, "f-txt vz-lab");
        if (k >= 1) { for (let i = 0; i <= 10; i++) g += L(x0 + i * 24, y - 10, x0 + i * 24, y + 10, "f-line", 1.6); g += L(x0, y, x0 + 24, y, "f-accent", 6) + T(x0 + 12, y + 28, "1 dm", "middle", 11, "f-accent f-txt") + T(160, y + 52, "10 morceaux de 1 dm", "middle", 12, "f-txt"); }
      } else if (st.m === "a") {
        const x0 = 60, y0 = 26, S = 200, c = S / 10;
        g += R(x0, y0, S, S, "vz-a");
        if (k >= 1) for (let i = 1; i < 10; i++) g += L(x0 + i * c, y0, x0 + i * c, y0 + S, "f-line", 1);
        if (k >= 2) { for (let i = 1; i < 10; i++) g += L(x0, y0 + i * c, x0 + S, y0 + i * c, "f-line", 1); g += R(x0, y0 + S - c, c, c, "vz-ab vz-dm2"); }
        g += T(x0 + S / 2, y0 + S + 18, "1 m", "middle", 12) + T(x0 - 8, y0 + S / 2 + 4, "1 m", "end", 12);
        if (k === 0) g += T(x0 + S / 2, y0 + S / 2 + 6, "1 m²", "middle", 18, "f-txt vz-lab");
        if (k >= 2) g += T(x0 + c + 6, y0 + S - c / 2 + 4, "← 1 dm²", "start", 12, "f-accent f-txt");
        if (k >= 1) g += T(x0 + S / 2, y0 + S + 34, k === 1 ? "10 bandes de 1 m sur 1 dm" : "10 bandes × 10 carrés = 100 dm²", "middle", 12, "f-txt");
      } else {
        // cube éclaté : 10 plaques d'épaisseur 1 dm, séparées ; la plaque du haut est quadrillée à la 2e découpe
        const S = 130, ox = 58, dx = 62, dy = -44, gap = k >= 1 ? 6 : 0, ep = S / 10, base = 240;
        const face = (pts, cls) => `<polygon points="${P(pts)}" class="${cls}"/>`;
        if (k === 0) g += face([[ox, base], [ox + S, base], [ox + S, base - S], [ox, base - S]], "vz-a vz-plaque") + face([[ox + S, base], [ox + S + dx, base + dy], [ox + S + dx, base - S + dy], [ox + S, base - S]], "vz-c") + face([[ox, base - S], [ox + S, base - S], [ox + S + dx, base - S + dy], [ox + dx, base - S + dy]], "vz-a");
        for (let i = 0; k >= 1 && i < 10; i++) {
          const yb = base - i * (ep + gap), yt = yb - ep;
          const front = [[ox, yb], [ox + S, yb], [ox + S, yt], [ox, yt]], right = [[ox + S, yb], [ox + S + dx, yb + dy], [ox + S + dx, yt + dy], [ox + S, yt]], top = [[ox, yt], [ox + S, yt], [ox + S + dx, yt + dy], [ox + dx, yt + dy]];
          g += face(top, "vz-a");
          g += face(front, "vz-a vz-plaque") + face(right, "vz-c");
          if (k >= 2 && i === 9) {
            for (let j = 1; j < 10; j++) {
              const f = j / 10;
              g += L(ox + S * f, yt, ox + S * f + dx, yt + dy, "f-line", 0.8) + L(ox + dx * f, yt + dy * f, ox + S + dx * f, yt + dy * f, "f-line", 0.8);
              g += L(ox + S * f, yb, ox + S * f, yt, "f-line", 0.8) + L(ox + S + dx * f, yb + dy * f, ox + S + dx * f, yt + dy * f, "f-line", 0.8);
            }
            const s = S / 10, ex = dx / 10, ey = dy / 10; // un petit cube (1 dm³) en or, coin avant gauche
            g += face([[ox, yb], [ox + s, yb], [ox + s, yt], [ox, yt]], "vz-ab vz-dm3") + face([[ox, yt], [ox + s, yt], [ox + s + ex, yt + ey], [ox + ex, yt + ey]], "vz-ab") + face([[ox + s, yb], [ox + s + ex, yb + ey], [ox + s + ex, yt + ey], [ox + s, yt]], "vz-ab");
            g += T(ox - 6, yt + 2, "1 dm³ →", "end", 10, "f-accent f-txt");
          }
        }
        if (k === 0) g += T(ox + S / 2, base - S / 2 + 6, "1 m³", "middle", 18, "f-txt vz-lab");
        g += T(ox + S / 2, base + 16, "1 m", "middle", 11);
        if (k >= 1) g += T(ox + S + dx + 6, base + dy / 2 - 60, "10 plaques", "start", 12, "f-txt vz-lab") + T(ox + S + dx + 6, base + dy / 2 - 44, k === 1 ? "de 1 dm" : "× 100 cubes", "start", 12, "f-txt");
      }
      svg.innerHTML = g;
      const fin = k >= NC[st.m];
      const LIG = { l: ["longueur", "1 m = 10 dm", "× 10", "10¹"], a: ["aire", "1 m² = 10 × 10 dm² = 100 dm²", "× 100", "10²"], v: ["volume", "1 m³ = 10 × 10 × 10 dm³ = 1'000 dm³", "× 1'000", "10³"] };
      let t = "";
      if (!fin) t += `<div class="small muted">${k ? "Encore une découpe, dans l'autre sens." : "Découpe en décimètres (bouton ✂ ou touche la figure)."}</div>`;
      else t += `<div><b class="vz-v">${LIG[st.m][1]}</b> : on passe à l'unité voisine en multipliant par ${LIG[st.m][2].slice(2)}${st.m === "l" ? "" : st.m === "a" ? " (10 dans chaque sens, 2 sens)" : " (10 dans chaque sens, 3 sens)"}.</div>`;
      t += `<div class="small">${["l", "a", "v"].map((z) => (z === st.m && fin ? "<b>" : "") + LIG[z][0] + " : " + LIG[z][2] + " = × " + LIG[z][3] + (z === st.m && fin ? "</b>" : "")).join(" ; ")}</div>`;
      if (fin && st.m !== "l") t += `<div class="small vz-fin">Piège : 1 m² ≠ 10 dm². Et de ${st.m === "a" ? "m² en cm² : × 100 deux fois = × 10'000 = × 10⁴" : "m³ en cm³ : × 1'000 deux fois = × 1'000'000 = × 10⁶"}.</div>`;
      out.innerHTML = t;
      box.querySelector(".vz-coupe").disabled = fin;
    };
    const coupe = () => { if (st.k >= NC[st.m]) return false; st.k++; draw(); return true; };
    box.querySelector(".vz-coupe").onclick = coupe; svg.addEventListener("click", coupe);
    box.querySelector(".vz-recom").onclick = () => { st.k = 0; draw(); };
    segOn(box, ".vz-mode", (m) => { st.m = m; st.k = 0; draw(); });
    Object.assign(ctl, { coupe, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), set: () => {} });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 41. Un décimal périodique, c'est la roue des restes ----------
  // Division posée n ÷ d, chiffre par chiffre (bouton) : chaque reste s'inscrit sur une roue 0 … d − 1. Il n'y a que d − 1
  // restes non nuls : un reste revient forcément, et alors les chiffres se répètent pour toujours (1/7 = 0,142857…, 1/3 =
  // 0,333…). Reste 0 : la division s'arrête (7/8 = 0,875). Retour : x = 0,333…, 10x − x = 3, x = 1/3 ; 0,111… = 1/9.
  // Jamais 3/8, 1/4, 3/4 (défis de fracconv).
  const RFR = { s7: [1, 7], s3: [1, 3], h8: [7, 8] };
  const restes = (box) => {
    const st = { m: "s7", pas: [], rep: -1, r: "s3", k: 0 };
    box.innerHTML = `<p class="vz-sens">Dans une division, il n'y a qu'un nombre fini de restes : quand un reste revient, les chiffres se répètent.</p>
      ${modes("vz-mode", "fraction", [["s7", "1/7"], ["s3", "1/3"], ["h8", "7/8"], ["ret", "Retour"]])}
      <div class="vz-ret" hidden>${modes("vz-rmode", "nombre", [["s3", "0,333…"], ["s1", "0,111…"]])}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="division posée et roue des restes"></svg>
      <div class="seg vz-cmd"></div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), cmd = box.querySelector(".vz-cmd");
    const ctl = { st, kind: "restes" };
    const reste0 = () => RFR[st.m][0] % RFR[st.m][1];
    const decimales = () => st.pas.map((p) => p.q).join("");
    const fini = () => st.rep >= 0 || (st.pas.length && st.pas[st.pas.length - 1].r === 0);
    const cmdHtml = () => {
      cmd.innerHTML = st.m === "ret" ? `<button type="button" data-a="x10">× 10</button><button type="button" data-a="moins">10x − x</button><button type="button" class="btn-ghost small" data-a="raz">Recommencer</button>`
        : `<button type="button" data-a="suiv">Chiffre suivant</button><button type="button" class="btn-ghost small" data-a="raz">Recommencer</button>`;
      cmd.querySelectorAll("button").forEach((b) => (b.onclick = () => ({ suiv: suivant, x10: () => retour(1), moins: () => retour(2), raz })[b.dataset.a]()));
    };
    const suivant = () => {
      if (st.m === "ret" || st.pas.length >= 14) return false;
      const d = RFR[st.m][1], r = st.pas.length ? st.pas[st.pas.length - 1].r : reste0();
      if (r === 0) return false;
      const q = Math.floor((10 * r) / d), r2 = (10 * r) % d;
      st.pas.push({ avant: r, q, r: r2 });
      if (st.rep < 0 && r2 !== 0 && (r2 === reste0() || st.pas.slice(0, -1).some((p) => p.r === r2))) st.rep = st.pas.length;
      draw(); return true;
    };
    const retour = (k) => { if (st.m !== "ret" || st.k !== k - 1) return false; st.k = k; draw(); return true; };
    const raz = () => { st.pas = []; st.rep = -1; st.k = 0; draw(); };
    const draw = () => {
      let g = "", t = "";
      if (st.m !== "ret") {
        const [n, d] = RFR[st.m], cx = 78, cy = 120, Rr = 58;
        const pos = (r) => { const a = -Math.PI / 2 + (2 * Math.PI * r) / d; return [cx + Rr * Math.cos(a), cy + Rr * Math.sin(a)]; };
        g += `<circle cx="${cx}" cy="${cy}" r="${Rr}" class="vz-cadre"/>` + T(cx, cy + 4, "restes", "middle", 10, "f-txt muted");
        // chemin des restes (cordes), puis les cases
        const ch = [reste0(), ...st.pas.map((p) => p.r)];
        for (let i = 1; i < ch.length; i++) { const [x1, y1] = pos(ch[i - 1]), [x2, y2] = pos(ch[i]); g += L(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), i === st.rep ? "f-accent" : "f-blue", i === st.rep ? 2.6 : 1.6); }
        const vus = new Set(ch), cur = ch[ch.length - 1];
        for (let r = 0; r < d; r++) {
          const [x, y] = pos(r), on = vus.has(r), c = r === cur;
          g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" class="${on ? (c && fini() ? (r ? "vz-ab" : "vz-b") : "vz-a") : "f-soft"} vz-case" data-r="${r}"${c ? ' stroke-width="2.6"' : ""}/>` + T(x, y + 4, r, "middle", 11, "f-txt" + (on ? " vz-lab" : " muted"));
        }
        // division posée, ligne par ligne : 10 = 1 × 7 + 3
        const x0 = 158; g += T(x0, 22, `${n} ÷ ${d} = 0,…`, "start", 12, "f-txt vz-lab") + T(x0, 38, `reste ${reste0()}`, "start", 10, "f-txt muted");
        st.pas.slice(-11).forEach((p, i) => { const j = st.pas.length > 11 ? st.pas.length - 11 + i : i; g += T(x0, 56 + i * 16, `${10 * p.avant} = ${p.q} × ${d} + ${p.r}`, "start", 11, "f-txt" + (j + 1 === st.rep ? " f-accent" : "")) + T(312, 56 + i * 16, "→ " + p.q, "end", 11, "f-txt f-blue"); });
        const dec = decimales();
        let ecr;
        if (st.rep > 0) { const deb = ch.indexOf(ch[st.rep]), per = dec.slice(deb, st.rep); ecr = "0," + dec.slice(0, deb) + sur(per) + " = 0," + dec.slice(0, deb) + per + per + "…"; }
        else ecr = "0," + (dec || "…") + (fini() ? "" : "…");
        t = `<div>${n}/${d} = <b>${ecr}</b></div>`;
        if (st.rep > 0) t += `<div>Le reste <b>${ch[st.rep]}</b> revient : la division recommence pareil, les chiffres se répètent pour toujours.</div><div class="small vz-fin">${d - 1} reste${d > 2 ? "s" : ""} possible${d > 2 ? "s" : ""} (sans 0) : au plus ${d - 1} chiffre${d > 2 ? "s" : ""} avant que ça recommence. ${st.m === "s3" ? "Ici un seul reste : 0,333…" : ""}</div>`;
        else if (fini()) t += `<div>Reste <b>0</b> : la division s'arrête. ${n}/${d} = ${nb(n / d, 6)} est un <b>décimal fini</b>.</div>`;
        else t += `<div class="small muted">${st.pas.length ? "Chiffre suivant : on multiplie le reste par 10 et on divise encore par " + d + "." : "Touche « Chiffre suivant » : chaque reste s'inscrit sur la roue."}</div>`;
      } else {
        const c = st.r === "s3" ? "3" : "1", fr = st.r === "s3" ? ["3", "9", "1/3"] : ["1", "9", "1/9"];
        const mono = (x, y, s, cls = "f-txt") => `<text x="${x}" y="${y}" class="${cls}" font-size="15" style="font-family:monospace">${s}</text>`;
        const queue = c.repeat(8) + "…";
        // 10x − x : les queues infinies (identiques) sont barrées, en rouge
        const tq = (barre) => (barre ? `<tspan class="f-accent f-txt vz-queue" style="text-decoration:line-through">${queue}</tspan>` : queue);
        g += mono(10, 50, "    x =  0," + tq(st.k >= 2));
        if (st.k >= 1) g += mono(10, 82, "  10x =  " + c + "," + tq(st.k >= 2), "f-txt f-blue");
        if (st.k >= 2) g += L(10, 94, 210, 94, "f-line", 1.4) + mono(10, 118, "10x − x = " + c + ",00000000", "f-txt vz-lab")
          + mono(10, 160, "    9x = " + fr[0]) + mono(10, 192, "     x = " + fr[0] + "/" + fr[1] + (fr[0] === "3" ? " = 1/3" : ""), "f-txt vz-lab");
        t = `<div>x = 0,${sur(c)} = 0,${c}${c}${c}…</div>`
          + (st.k === 0 ? `<div class="small muted">Multiplie par 10 : la virgule avance d'un rang, la queue de ${c} reste la même.</div>`
            : st.k === 1 ? `<div class="small muted">Les deux queues sont identiques : soustrais x à 10x, elles disparaissent.</div>`
            : `<div><b class="vz-v">0,${sur(c)} = ${fr[2]}</b> : les queues infinies s'annulent, il reste 9x = ${fr[0]}.</div>`);
      }
      svg.innerHTML = g; out.innerHTML = t;
      const sb = cmd.querySelector('[data-a="suiv"]'); if (sb) sb.disabled = (st.pas.length && st.pas[st.pas.length - 1].r === 0) || st.pas.length >= 14;
      const b1 = cmd.querySelector('[data-a="x10"]'), b2 = cmd.querySelector('[data-a="moins"]'); if (b1) { b1.disabled = st.k !== 0; b2.disabled = st.k !== 1; }
    };
    segOn(box, ".vz-mode", (m) => { st.m = m; box.querySelector(".vz-ret").hidden = m !== "ret"; cmdHtml(); raz(); });
    segOn(box, ".vz-rmode", (r) => { st.r = r; raz(); });
    Object.assign(ctl, { suivant, retour, raz, decimales, fini, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), rmode: (r) => box.querySelector('.vz-rmode button[data-m="' + r + '"]').click(), set: () => {} });
    cmdHtml(); draw(); box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { balance, rectangle4, identites, idrem: identites, tuyaux, unites, restes });
})();

// ---------- 05.12 (/app, idées validées le 05.12, tools/visualisations.md n° 7 et 13) : Thalès = l'ombre au soleil ;
// trigonométrie = l'échelle contre le mur. L'élève manipule (curseurs, choix) ; pas de ▶ ; aucune règle CSS ajoutée.
(() => {
  const { nb, T, L, P } = VISU._h;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const range = (cls, lab, min, max, step, val) => `<label class="vz-range ${cls}"><span class="small muted">${lab}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${lab}"></label>`;

  // ---------- 7. Thalès = l'ombre au soleil ----------
  // Arbre de hauteur inconnue (6 m) et bâton de 1,2 m (jamais le défi de thales : bâton 2 m, ombre 3 m, arbre 15 m d'ombre).
  // Rayons du soleil parallèles : à un instant donné, hauteur ÷ ombre est le même pour l'arbre et le bâton. L'élève règle la
  // hauteur du soleil et déplace le bâton : quand la pointe de son ombre touche celle de l'arbre, les deux triangles
  // s'emboîtent (configuration de Thalès) et la hauteur de l'arbre se calcule sans y grimper.
  const ombre = (box) => {
    const HA = 6, HB = 1.2, K = HA / HB, u = 22, X0 = 40, G = 214;
    const st = { th: 40, p: 3 };
    box.innerHTML = `<p class="vz-sens">Les rayons du soleil sont parallèles : à un instant donné, hauteur ÷ ombre est le même pour tous les objets.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 250" role="img" aria-label="un arbre et un bâton au soleil, leurs ombres"></svg>
      ${range("vz-th", "Hauteur du soleil", 30, 70, 1, st.th)}${range("vz-pb", "Place le bâton", 0, 12, 0.1, st.p)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rt = box.querySelector(".vz-th input"), rp = box.querySelector(".vz-pb input");
    const X = (m) => X0 + m * u, Y = (m) => G - m * u;
    const ctl = { st, kind: "ombre", HA, HB };
    const calc = () => { const t = Math.tan((st.th * Math.PI) / 180); return { oA: HA / t, oB: HB / t, t }; };
    const aligne = () => { const { oA, oB } = calc(); return Math.abs(st.p + oB - oA) < 0.12; };
    const draw = () => {
      const { oA, oB } = calc(), al = aligne(), pB = st.p;
      let g = L(0, G, 320, G, "f-line", 2);
      // rayons parallèles (venant d'en haut à gauche), dont ceux qui passent par le haut de l'arbre et du bâton
      const dx = Math.cos((st.th * Math.PI) / 180), dy = Math.sin((st.th * Math.PI) / 180);
      for (let k = -6; k <= 8; k++) { // rayon x = x1 + y · dx / dy, coupé au cadre [0 ; 320] × [0 ; G]
        const x1 = X(k * 2.2), xa = Math.max(0, x1), ya = ((xa - x1) * dy) / dx, xb = Math.min(320, x1 + (G / dy) * dx), yb = ((xb - x1) * dy) / dx;
        if (ya < G && xb > xa) g += L(xa.toFixed(1), ya.toFixed(1), xb.toFixed(1), yb.toFixed(1), "f-grid", 0.8, "3 4"); }
      g += `<circle cx="14" cy="14" r="11" style="fill:#f4c430;stroke:#d89b00"/>`;
      // ombres au sol
      g += `<line x1="${X(0)}" y1="${G}" x2="${X(oA).toFixed(1)}" y2="${G}" style="stroke:#555;stroke-width:6;opacity:.45" class="vz-ombreA"/>`;
      g += `<line x1="${X(pB).toFixed(1)}" y1="${G - 3}" x2="${X(pB + oB).toFixed(1)}" y2="${G - 3}" style="stroke:#333;stroke-width:4;opacity:.6" class="vz-ombreB"/>`;
      // rayons qui rasent le haut de l'arbre et du bâton
      g += L(X(0), Y(HA), X(oA).toFixed(1), G, "f-accent", 1.6) + L(X(pB).toFixed(1), Y(HB), X(pB + oB).toFixed(1), G, "f-accent", 1.6);
      // l'arbre : tronc et feuillage ; le bâton
      g += `<rect x="${X(0) - 4}" y="${Y(HA * 0.55).toFixed(1)}" width="8" height="${(HA * 0.55 * u).toFixed(1)}" style="fill:#8a5a2b"/><ellipse cx="${X(0)}" cy="${Y(HA * 0.78).toFixed(1)}" rx="26" ry="${(HA * 0.23 * u).toFixed(1)}" style="fill:#3f9a4a;opacity:.85"/>`;
      g += L(X(0), Y(HA), X(0), G, "f-blue", 1.2, "2 2");
      g += `<line x1="${X(pB).toFixed(1)}" y1="${Y(HB).toFixed(1)}" x2="${X(pB).toFixed(1)}" y2="${G}" style="stroke:#8a5a2b;stroke-width:4;stroke-linecap:round" class="vz-baton"/>`;
      if (al) g += `<polygon points="${P([[X(0), Y(HA)], [X(0), G], [X(oA), G]])}" class="vz-c" style="opacity:.35"/><polygon points="${P([[X(pB), Y(HB)], [X(pB), G], [X(oA), G]])}" class="vz-ab" style="opacity:.7"/>`;
      g += T(X(0) + 30, Y(HA) + 4, al ? "arbre : " + nb(HB * oA / oB, 1) + " m" : "arbre : ? m", "start", 11, "f-txt vz-lab");
      g += T(X(pB) - 5, Y(HB) + 8, "1,2 m", "end", 10, "f-txt");
      g += T(X(oA / 2), G + 16, "ombre " + nb(oA, 2) + " m", "middle", 10, "f-txt");
      g += T(cl(X(pB + oB / 2), 60, 290), G + 30, "ombre " + nb(oB, 2) + " m", "middle", 10, "f-txt");
      svg.innerHTML = g;
      let t = `<div>bâton : 1,2 ÷ ${nb(oB, 2)} = <b>${nb(HB / oB, 2)}</b> ; arbre : ? ÷ ${nb(oA, 2)} = même rapport</div>`;
      t += al ? `<div>La pointe des deux ombres coïncide : deux triangles emboîtés, côtés parallèles (configuration de Thalès).</div><div><b class="vz-v">hauteur de l'arbre = 1,2 × ${nb(oA, 2)} ÷ ${nb(oB, 2)} = ${nb(HB * oA / oB, 1)} m</b> : on l'a mesurée sans y grimper.</div>`
        : `<div class="small muted">Change la hauteur du soleil : les ombres changent, mais 1,2 ÷ ombre du bâton reste égal à hauteur de l'arbre ÷ ombre de l'arbre. Puis place le bâton pour que la pointe de son ombre touche celle de l'arbre.</div>`;
      out.innerHTML = t;
      if (+rt.value !== st.th) rt.value = st.th; if (+rp.value !== st.p) rp.value = st.p;
    };
    const set = (th, p) => { if (th !== undefined) st.th = cl(Math.round(+th), 30, 70); if (p !== undefined) st.p = cl(Math.round(+p * 10) / 10, 0, 12); draw(); };
    rt.addEventListener("input", () => set(rt.value)); rp.addEventListener("input", () => set(undefined, rp.value));
    Object.assign(ctl, { set, calc, aligne }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 13. Trigonométrie = l'échelle contre le mur ----------
  // Trois échelles (2 m, 3 m, 4 m) au même angle α avec le sol : triangles semblables, donc hauteur ÷ échelle (sin), pied ÷
  // échelle (cos) et hauteur ÷ pied (tan) ne dépendent que de α. L'élève règle α et choisit les échelles. Jamais 30° ni 45°
  // comme angle de départ (défis de trigo).
  const echelle = (box) => {
    const LS = [2, 3, 4], u = 46, XM = 262, G = 222;
    const st = { a: 62, on: [false, true, false] };
    box.innerHTML = `<p class="vz-sens">Même angle, échelles de longueurs différentes : les rapports des côtés ne dépendent que de l'angle.</p>
      <div class="seg vz-ech" role="group" aria-label="échelles">${LS.map((l, i) => `<button type="button" data-i="${i}" aria-pressed="${st.on[i]}">${l} m</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="échelles appuyées contre un mur"></svg>
      ${range("vz-al", "Angle avec le sol", 15, 80, 1, st.a)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ra = box.querySelector(".vz-al input");
    const ctl = { st, kind: "echelle", LS };
    const COUL = ["#2a7de1", "#d89b00", "#2b8f50"];
    const draw = () => {
      const r = (st.a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
      let g = `<rect x="${XM}" y="20" width="16" height="${G - 20}" class="f-soft"/>` + L(10, G, XM + 16, G, "f-line", 2);
      let lastY = G + 30; const pieds = [];
      LS.forEach((l, i) => {
        if (!st.on[i]) return;
        const x0 = XM - l * c * u, y1 = G - l * s * u, nx = -s * 4, ny = -c * 4; // deux montants écartés de 8 px
        g += `<g class="vz-echelle" data-l="${l}" data-h="${+(l * s).toFixed(6)}" data-p="${+(l * c).toFixed(6)}">`;
        g += `<line x1="${(x0 + nx).toFixed(1)}" y1="${(G + ny).toFixed(1)}" x2="${(XM + nx).toFixed(1)}" y2="${(y1 + ny).toFixed(1)}" style="stroke:${COUL[i]};stroke-width:2.4"/><line x1="${(x0 - nx).toFixed(1)}" y1="${(G - ny).toFixed(1)}" x2="${(XM - nx).toFixed(1)}" y2="${(y1 - ny).toFixed(1)}" style="stroke:${COUL[i]};stroke-width:2.4"/>`;
        for (let k = 1; k < l * 4; k++) { const f = k / (l * 4), xm = x0 + (XM - x0) * f, ym = G + (y1 - G) * f; g += `<line x1="${(xm + nx).toFixed(1)}" y1="${(ym + ny).toFixed(1)}" x2="${(xm - nx).toFixed(1)}" y2="${(ym - ny).toFixed(1)}" style="stroke:${COUL[i]};stroke-width:1.4"/>`; }
        g += `</g>` + L(XM - 2, y1, XM - 2, G, "f-grid", 1, "3 3");
        // 05.12 (enseignant : étiquettes qui se chevauchaient) : hauteurs écartées d'au moins 13 px, pieds sur deux lignes si proches
        const yh = Math.min(y1 + 4, lastY - 13); lastY = yh;
        const yp = G + 14 + 12 * pieds.filter((x) => Math.abs(x - x0) < 30).length; pieds.push(x0);
        g += T(x0 - 2, yp, nb(l * c, 2), "middle", 10, "f-txt");
        g += T(XM + 20, yh, nb(l * s, 2), "start", 10, "f-txt");
      });
      const lmax = Math.max(...LS.filter((_, i) => st.on[i]), 2), x0 = XM - lmax * c * u;
      g += `<path d="M${(x0 + 30).toFixed(1)},${G} A30,30 0 0 0 ${(x0 + 30 * c).toFixed(1)},${(G - 30 * s).toFixed(1)}" class="f-accent" stroke-width="1.6"/>` + T(x0 + 36, G - 8, "α", "start", 13, "f-accent f-txt");
      g += T(14, G - 6, "pied (adjacent)", "start", 9, "f-txt muted") + T(XM + 16, 14, "hauteur (opposé)", "end", 9, "f-txt muted");
      svg.innerHTML = g;
      const rows = LS.filter((_, i) => st.on[i]).map((l) => `<tr><td>${l} m</td><td>${nb(l * s, 2)}</td><td>${nb(l * c, 2)}</td><td><b>${nb(s, 3)}</b></td><td><b>${nb(c, 3)}</b></td><td><b>${nb(s / c, 3)}</b></td></tr>`).join("");
      out.innerHTML = `<table class="small" style="border-collapse:collapse;width:100%;text-align:center"><tr><th>échelle</th><th>haut.</th><th>pied</th><th>h ÷ é</th><th>p ÷ é</th><th>h ÷ p</th></tr>${rows}</table>`
        + (st.on.filter(Boolean).length > 1 ? `<div>Même angle α = ${st.a}° : les rapports sont les mêmes pour toutes les échelles (triangles semblables).</div>` : `<div class="small muted">Ajoute une autre échelle (2 m, 3 m, 4 m) : ses rapports seront-ils différents ?</div>`)
        + `<div><b class="vz-v">sin α = opposé ÷ hypoténuse = ${nb(s, 3)} ; cos α = adjacent ÷ hypoténuse = ${nb(c, 3)} ; tan α = opposé ÷ adjacent = ${nb(s / c, 3)}</b></div>`
        + `<div class="small muted">Change l'angle : les rapports changent. Ils ne dépendent QUE de l'angle.</div>`;
      if (+ra.value !== st.a) ra.value = st.a;
    };
    const set = (a) => { st.a = cl(Math.round(+a), 15, 80); draw(); };
    const bascule = (i) => { const n = st.on.filter(Boolean).length; if (st.on[i] && n === 1) return false; st.on[i] = !st.on[i]; box.querySelectorAll(".vz-ech button").forEach((b) => b.setAttribute("aria-pressed", String(st.on[+b.dataset.i]))); draw(); return true; };
    box.querySelectorAll(".vz-ech button").forEach((b) => (b.onclick = () => bascule(+b.dataset.i)));
    ra.addEventListener("input", () => set(ra.value));
    Object.assign(ctl, { set, bascule }); draw(); box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { ombre, echelle });
})();

// ---------- 05.12 soir (/app, idées validées le 05.12, tools/visualisations.md « Validées le 05.12 » n° 11, 12, 14, 15, 17,
// 18, 19, 20) : angles et parallèles, film à l'envers, rubans, roue, papier calque, taxi, pourcentages successifs, point
// d'équilibre. L'élève MANIPULE (boutons, curseur, toucher, poignées) ; une image mentale par visualisation (sa phrase-titre) ;
// aucune règle CSS ajoutée (styles en ligne, comme le pommier et la corde).
(() => {
  const { nb, T, L, P, calme } = VISU._h;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const range = (cls, lab, min, max, step, val) => `<label class="vz-range ${cls}"><span class="small muted">${lab}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${lab}"></label>`;
  const modes = (cls, lab, M, d0 = M[0][0]) => `<div class="seg ${cls}" role="group" aria-label="${lab}">${M.map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${k === d0}">${t}</button>`).join("")}</div>`;
  const segOn = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((b) => (b.onclick = () => { box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); cb(b.dataset.m); }));
  const presse = (box, sel, m) => box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.m === String(m))));
  const ptSvg = (svg, e) => { const m = svg.getScreenCTM(); if (!m) return [0, 0]; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [p.x, p.y]; };
  // texte coloré (T() n'accepte qu'une classe)
  const TC = (x, y, s, sz, col, w = 700, a = "middle") => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" font-size="${sz}" style="fill:${col};font-weight:${w};font-family:var(--font-body)">${s}</text>`;
  const OR = "#d89b00", BLEU = "#2a7de1", ROUGE = "#d6322e";
  // 06.12 (lot 4) : profil français (notation propre à un système ; CHF, milliers et « · » sont localisés par frDom dans la leçon)
  const frP = () => typeof state !== "undefined" && !!state && !!state.profile && state.profile.system === "FR";
  // glisser une poignée [data-h] du SVG (souris, doigt) : cb(id, x, y) en coordonnées du SVG
  const poignees = (svg, cb) => {
    let drag = null;
    svg.addEventListener("pointerdown", (e) => { const h = e.target.closest && e.target.closest("[data-h]"); if (!h) return; drag = h.dataset.h; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* rien */ } e.preventDefault(); cb(drag, ...ptSvg(svg, e), true); });
    svg.addEventListener("pointermove", (e) => { if (drag) cb(drag, ...ptSvg(svg, e), false); });
    const fin = () => { drag = null; }; svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
  };
  const arcPt = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  // secteur angulaire de a1 à a2 (degrés, sens inverse des aiguilles d'une montre, y vers le haut)
  const secteur = (cx, cy, r, a1, a2) => { const [x1, y1] = arcPt(cx, cy, r, a1), [x2, y2] = arcPt(cx, cy, r, a2);
    return `M${cx.toFixed(1)},${cy.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2.toFixed(1)},${y2.toFixed(1)} Z`; };

  // ---------- 12. Angles et parallèles : la sécante tourne, les angles jumeaux restent égaux ----------
  // Deux parallèles d₁, d₂ coupées par une sécante qui tourne autour d'un point entre elles (poignée dorée ou curseur).
  // Angles numérotés 0–3 au croisement du haut (I₁), 4–7 au croisement du bas (I₂), dans le sens inverse des aiguilles d'une
  // montre depuis la droite : 0 = [d → sécante haut], 1 = [sécante haut → d], 2 = [d → sécante bas], 3 = [sécante bas → d].
  // Correspondants : i et i + 4 ; alternes-internes : 2 et 4, 3 et 5. « Pencher d₂ » : plus de parallèles, plus de jumeaux.
  // Départ 58° (jamais 70°, valeur de la leçon angles).
  const paralleles = (box) => {
    const Y1 = 70, Y2 = 158, CX = 160, CY = 114, PH = 14;
    const st = { th: 58, m: "ai", sel: 2, penche: false };
    box.innerHTML = `<p class="vz-sens">Avec deux parallèles, la sécante fait des angles jumeaux : alternes-internes et correspondants ont toujours la même mesure.</p>
      ${modes("vz-mode", "paires d'angles", [["ai", "Alternes-internes"], ["co", "Correspondants"], ["tous", "Tous"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 230" role="img" aria-label="deux droites parallèles coupées par une sécante"></svg>
      ${range("vz-th", "Tourne la sécante (ou glisse la poignée dorée)", 25, 155, 1, st.th)}
      <div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-penche">↗ Pencher d₂</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-th input"), bp = box.querySelector(".vz-penche");
    const phi = () => (st.penche ? PH : 0);
    // croisements de la sécante (direction θ, passant par (CX, CY)) avec d₁ (y = Y1) et d₂ (passe par (CX, Y2), direction φ)
    const points = () => { const r = (st.th * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), tp = Math.tan((phi() * Math.PI) / 180);
      const t1 = (CY - Y1) / s, t2 = (Y2 - CY) / (c * tp - s);
      return [[CX + c * t1, Y1], [CX + c * t2, CY - s * t2]]; };
    // bornes des 8 angles (degrés) et mesures
    const bornes = () => { const th = st.th, f = phi();
      return [[0, th], [th, 180], [180, 180 + th], [180 + th, 360], [f, th], [th, 180 + f], [180 + f, 180 + th], [180 + th, 360 + f]]; };
    const mesures = () => bornes().map(([a, b]) => Math.round((b - a) * 1000) / 1000);
    const jumeau = (i, m = st.m) => (m === "co" ? (i + 4) % 8 : m === "ai" ? ({ 2: 4, 3: 5, 4: 2, 5: 3 })[i] : undefined);
    const ctl = { st, kind: "paralleles", mesures, jumeau, points };
    const draw = () => {
      const [I1, I2] = points(), B = bornes(), M = mesures(), f = phi(), tw = jumeau(st.sel);
      let g = "";
      // droites : d₁ horizontale ; d₂ horizontale ou penchée (passe par (CX, Y2))
      const fr = (f * Math.PI) / 180, d2 = (x) => Y2 - (x - CX) * Math.tan(fr);
      g += L(4, Y1, 316, Y1, "f-line", 2) + L(4, d2(4).toFixed(1), 316, d2(316).toFixed(1), "f-line", 2);
      g += TC(8, Y1 - 6, "d₁", 12, "var(--ink)", 700, "start") + TC(8, d2(8) - 6, "d₂", 12, "var(--ink)", 700, "start");
      if (!st.penche) for (const y of [Y1, Y2]) g += `<path d="M286,${y - 5} L293,${y} L286,${y + 5}" fill="none" style="stroke:var(--ink);stroke-width:1.6"/>`;
      // secteurs : couleur selon le mode ; zone de toucher plus grande (transparente)
      const coul = (i) => { if (st.m === "tous") return i % 2 ? BLEU : OR; return i === st.sel || i === tw ? OR : null; };
      B.forEach(([a, b], i) => {
        const [px, py] = i < 4 ? I1 : I2, c = coul(i), h = (a + b) / 2, half = ((b - a) * Math.PI) / 360;
        g += `<path d="${secteur(px, py, 40, a, b)}" fill="transparent" data-i="${i}" style="cursor:pointer"/>`;
        g += `<path d="${secteur(px, py, 22, a, b)}" class="vz-ang" data-i="${i}" data-deg="${M[i]}" style="cursor:pointer;fill:${c || "var(--line)"};fill-opacity:${c ? 0.6 : 0.28};stroke:${c || "none"};stroke-width:1.2"/>`;
        if (c) { const rl = cl(13 / Math.sin(half), 32, 64), [lx, ly] = arcPt(px, py, rl, h);
          g += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" class="vz-mes" style="fill:${c === OR ? "#9a6b00" : c};font-weight:800;font-family:var(--font-body);paint-order:stroke;stroke:var(--card,#fff);stroke-width:3px">${nb(M[i], 0)}°</text>`; }
      });
      // sécante et poignée (bout du haut)
      // sécante coupée au cadre (x de 2 à 318, y de 12 à 222) : t dans [tB ; tH]
      const r = (st.th * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
      let tH = (CY - 12) / s, tB = (CY - 222) / s;
      if (Math.abs(c) > 1e-9) { const ta = (2 - CX) / c, tb = (318 - CX) / c; tH = Math.min(tH, Math.max(ta, tb)); tB = Math.max(tB, Math.min(ta, tb)); }
      const hx = CX + c * tH, hy = CY - s * tH;
      g += L((CX + c * tB).toFixed(1), (CY - s * tB).toFixed(1), hx.toFixed(1), hy.toFixed(1), "f-accent", 2.4);
      g += `<circle cx="${I1[0].toFixed(1)}" cy="${I1[1].toFixed(1)}" r="2.6" class="f-dot"/><circle cx="${I2[0].toFixed(1)}" cy="${I2[1].toFixed(1)}" r="2.6" class="f-dot"/>`;
      g += `<g data-h="sec" style="cursor:grab;touch-action:none"><circle cx="${cl(hx, 12, 308).toFixed(1)}" cy="${cl(hy, 12, 60).toFixed(1)}" r="20" fill="transparent"/><circle cx="${cl(hx, 12, 308).toFixed(1)}" cy="${cl(hy, 12, 60).toFixed(1)}" r="8" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>`;
      svg.innerHTML = g;
      // texte
      const a = M[st.sel], b = tw !== undefined ? M[tw] : null, eg = b !== null && Math.abs(a - b) < 1e-9;
      let t = "";
      if (st.m === "tous") t = st.penche ? `<div>Droites penchées : en haut ${nb(M[0], 0)}° et ${nb(M[1], 0)}°, en bas ${nb(M[4], 0)}° et ${nb(M[5], 0)}°. Les mesures ne se recopient plus d'un croisement à l'autre.</div>`
        : `<div>Avec des parallèles, seulement <b>deux mesures</b> : <b style="color:#9a6b00">${nb(M[0], 0)}°</b> (or) et <b style="color:${BLEU}">${nb(M[1], 0)}°</b> (bleu), et ${nb(M[0], 0)}° + ${nb(M[1], 0)}° = 180°.</div><div class="small muted">Le croisement du bas est une copie de celui du haut, glissée le long de la sécante.</div>`;
      else if (b === null) t = `<div class="small">Cet angle est à l'extérieur des deux droites : touche un angle <b>entre</b> d₁ et d₂.</div>`;
      else {
        t = st.m === "ai" ? `<div>Angles <b>alternes-internes</b> : entre les deux droites, de part et d'autre de la sécante.</div>` : `<div>Angles <b>correspondants</b> : à la même place aux deux croisements.</div>`;
        t += eg ? `<div><b class="vz-v">${nb(a, 0)}° et ${nb(b, 0)}°</b> : des jumeaux. Tourne la sécante : ils changent ensemble.</div>`
          : `<div><b>${nb(a, 0)}° et ${nb(b, 0)}°</b> : ce ne sont plus des jumeaux. L'égalité vient des parallèles.</div>`;
      }
      t += `<div class="small muted">Touche un angle de la figure pour voir son jumeau.</div>`;
      out.innerHTML = t;
      bp.textContent = st.penche ? "↔ Remettre d₂ parallèle" : "↗ Pencher d₂";
      if (+rg.value !== st.th) rg.value = st.th;
    };
    const set = (th) => { st.th = cl(Math.round(+th), 25, 155); draw(); };
    const choisit = (i) => { st.sel = cl(Math.round(+i), 0, 7); draw(); return jumeau(st.sel) !== undefined; };
    const penche = (v) => { st.penche = v === undefined ? !st.penche : !!v; draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); if (m !== "tous" && jumeau(st.sel) === undefined) st.sel = 2; draw(); };
    segOn(box, ".vz-mode", mode);
    rg.addEventListener("input", () => set(rg.value)); bp.onclick = () => penche();
    svg.addEventListener("click", (e) => { const z = e.target.closest && e.target.closest("[data-i]"); if (z) choisit(+z.dataset.i); });
    poignees(svg, (id, x, y) => { let a = (Math.atan2(CY - y, x - CX) * 180) / Math.PI; if (a < 0) a += 180; set(a); });
    Object.assign(ctl, { set, choisit, penche, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 17. (−) · (−) = le film à l'envers (multiplication des relatifs) ----------
  // Un marcheur part de 0 sur une droite graduée en mètres. Vitesse : + (il marche vers la droite) ou − (vers la gauche) ;
  // temps : + (film à l'endroit, on regarde où il sera) ou − (film à l'envers, on regarde où il était). Position = vitesse ·
  // temps. Film à l'envers d'un marcheur qui va à gauche : on le voit reculer vers la droite → (−2) · (−3) = +6. Deux
  // renversements = endroit. Le tableau des signes se remplit avec les cas joués. Jamais (−3) · (−4) (défi de rel).
  const film = (box) => {
    const u = 18, X0 = 160, G = 104;
    const st = { v: 2, t: 3, vs: 1, ts: 1, s: 0, vus: {} };
    box.innerHTML = `<p class="vz-sens">Multiplier par un négatif, c'est renverser : la marche (vers la gauche) ou le film (à l'envers). Deux renversements, et on revient à l'endroit.</p>
      <div class="seg vz-vit" role="group" aria-label="vitesse"></div>
      <div class="seg vz-tps" role="group" aria-label="film"></div>
      <svg class="fig vz-fig" viewBox="0 0 320 154" role="img" aria-label="un marcheur sur une droite graduée"></svg>
      <div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-proj">▶ Projeter le film</button><button type="button" class="vz-de" aria-label="d'autres nombres">🎲</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), bv = box.querySelector(".vz-vit"), bt = box.querySelector(".vz-tps");
    const sg = (x) => (x < 0 ? "−" + -x : "+" + x), par = (x) => "(" + sg(x) + ")";
    const V = () => st.vs * st.v, Tm = () => st.ts * st.t, res = () => V() * Tm();
    const ctl = { st, kind: "film", res };
    const boutons = () => {
      bv.innerHTML = `<button type="button" data-m="1" aria-pressed="${st.vs > 0}">→ droite (${sg(st.v)} m/s)</button><button type="button" data-m="-1" aria-pressed="${st.vs < 0}">← gauche (${sg(-st.v)} m/s)</button>`;
      bt.innerHTML = `<button type="button" data-m="1" aria-pressed="${st.ts > 0}">🎞️ endroit (${sg(st.t)} s)</button><button type="button" data-m="-1" aria-pressed="${st.ts < 0}">⏪ envers (${sg(-st.t)} s)</button>`;
      bv.querySelectorAll("button").forEach((b) => (b.onclick = () => vitesse(+b.dataset.m)));
      bt.querySelectorAll("button").forEach((b) => (b.onclick = () => sens(+b.dataset.m)));
    };
    // le marcheur : regarde dans le sens de SA marche (vs) ; jambes qui se balancent
    const marcheur = (x, ph) => {
      const f = st.vs, sw = Math.sin(ph) * 7, col = BLEU;
      return `<g class="vz-marcheur" data-x="${x.toFixed(2)}" data-f="${f}">`
        + `<circle cx="${x}" cy="${G - 46}" r="7" style="fill:${col}"/>`
        + `<circle cx="${(x + f * 3).toFixed(1)}" cy="${G - 48}" r="1.6" style="fill:#fff"/><path d="M${(x + f * 6).toFixed(1)},${G - 47} l${f * 4},2 l${-f * 4},2 Z" style="fill:${col}"/>`
        + `<line x1="${x}" y1="${G - 39}" x2="${x}" y2="${G - 18}" style="stroke:${col};stroke-width:3.5;stroke-linecap:round"/>`
        + `<line x1="${x}" y1="${G - 34}" x2="${(x - sw).toFixed(1)}" y2="${G - 24}" style="stroke:${col};stroke-width:2.5;stroke-linecap:round"/><line x1="${x}" y1="${G - 34}" x2="${(x + sw).toFixed(1)}" y2="${G - 24}" style="stroke:${col};stroke-width:2.5;stroke-linecap:round"/>`
        + `<line x1="${x}" y1="${G - 18}" x2="${(x + sw).toFixed(1)}" y2="${G - 1}" style="stroke:${col};stroke-width:3;stroke-linecap:round"/><line x1="${x}" y1="${G - 18}" x2="${(x - sw).toFixed(1)}" y2="${G - 1}" style="stroke:${col};stroke-width:3;stroke-linecap:round"/></g>`;
    };
    const draw = () => {
      const p = res() * st.s, x = X0 + p * u, fin = st.s >= 1;
      let g = L(10, G, 310, G, "f-line", 2);
      for (let k = -8; k <= 8; k++) g += L(X0 + k * u, G - 4, X0 + k * u, G + 4, "f-line", k ? 1 : 2) + (k % 2 === 0 ? T(X0 + k * u, G + 17, k ? sg(k).replace("+", "") : "0", "middle", 10) : "");
      g += T(312, G + 30, "m", "end", 10, "f-txt muted");
      // ce qu'on voit : flèche du déplacement à l'écran
      if (st.s > 0 && Math.abs(p) > 0.05) { const d = Math.sign(p);
        g += `<line x1="${X0}" y1="${G + 26}" x2="${x.toFixed(1)}" y2="${G + 26}" style="stroke:${p > 0 ? "#2b8f50" : ROUGE};stroke-width:3"/><path d="M${x.toFixed(1)},${G + 26} l${-d * 7},-5 l0,10 Z" style="fill:${p > 0 ? "#2b8f50" : ROUGE}"/>`;
        if (fin) g += TC((X0 + x) / 2, G + 42, (p > 0 ? "+" : "−") + nb(Math.abs(p), 0) + " m", 12, p > 0 ? "#2b8f50" : ROUGE, 800); }
      g += marcheur(x, st.s * st.t * Math.PI * 2 + Math.PI / 2); // jambes écartées au départ et à l'arrivée
      // bandeau du film
      const tf = Tm() * st.s;
      g += TC(8, 16, st.ts > 0 ? "🎞️ film à l'endroit" : "⏪ film à l'envers", 12, st.ts > 0 ? "var(--ink)" : ROUGE, 800, "start");
      g += TC(312, 16, "temps " + (tf < 0 ? "−" : tf > 0 ? "+" : "") + nb(Math.abs(tf), 1) + " s", 12, "var(--ink)", 700, "end");
      g += TC(8, 34, "il regarde " + (st.vs > 0 ? "→ (il marche vers la droite)" : "← (il marche vers la gauche)"), 10.5, BLEU, 600, "start");
      svg.innerHTML = g;
      // texte
      /* 16.12 : comme le tir à la corde (commentaire de l'enseignant), résultat final grand et coloré (vert positif, rouge négatif) */
      let t = `<div>position = vitesse · temps = ${par(V())} · ${par(Tm())}${fin ? ` = <b class="vz-v vz-res" style="font-size:2em;line-height:1.1;font-weight:800;color:${res() > 0 ? "#2e9a4a" : res() < 0 ? "#d6322e" : "var(--ink)"}">${sg(res())}</b> m` : " = ?"}</div>`;
      if (!fin) t += `<div class="small muted">${st.s > 0 ? "le film tourne…" : "Choisis la marche et le sens du film, puis projette : où le verra-t-on ?"}</div>`;
      else {
        const nr = (st.vs < 0) + (st.ts < 0);
        t += `<div class="small vz-fin">${nr === 0 ? "Il marche vers la droite, film à l'endroit : il avance vers la droite." : nr === 1 ? (st.vs < 0 ? "Il marche vers la gauche, film à l'endroit : on le voit aller à gauche." : "Il marche vers la droite, mais le film tourne à l'envers : on le voit <b>reculer</b> vers la gauche.") : "Il marche vers la gauche ET le film tourne à l'envers : on le voit reculer… vers la droite ! Deux renversements = l'endroit."} ${nr === 1 ? "Un renversement : résultat négatif." : "Résultat positif."}</div>`;
      }
      // tableau des signes (cas déjà projetés)
      const cas = (a, b) => st.vus[a + "," + b];
      const cell = (a, b) => { const c = cas(a, b); return `<td style="padding:4px 6px;border:1px solid var(--line)${c ? `;font-weight:800;color:${c.r > 0 ? "#2b8f50" : ROUGE}` : ""}">${c ? c.txt : "?"}</td>`; };
      t += `<table class="small vz-signes" style="border-collapse:collapse;width:100%;text-align:center;margin-top:4px"><tr><th></th><th style="padding:4px">endroit (+)</th><th style="padding:4px">envers (−)</th></tr>`
        + `<tr><th style="padding:4px;text-align:left">droite (+)</th>${cell(1, 1)}${cell(1, -1)}</tr><tr><th style="padding:4px;text-align:left">gauche (−)</th>${cell(-1, 1)}${cell(-1, -1)}</tr></table>`;
      if (Object.keys(st.vus).length === 4) t += `<div><b class="vz-v">(+) · (+) = (+) ; (+) · (−) = (−) ; (−) · (+) = (−) ; (−) · (−) = (+)</b></div>`;
      else t += `<div class="small muted">Projette les quatre cas pour remplir le tableau des signes.</div>`;
      out.innerHTML = t;
    };
    let anim = 0;
    const fini = () => { st.s = 1; st.vus[st.vs + "," + st.ts] = { r: res(), txt: sg(res()) }; draw(); };
    const projette = () => {
      cancelAnimationFrame(anim); st.s = 0;
      if (calme()) { fini(); return; }
      let t0 = 0; const dur = 1500;
      const tick = (now) => { if (!box.isConnected) return; if (!t0) t0 = now; st.s = Math.min(1, (now - t0) / dur); if (st.s >= 1) { fini(); return; } draw(); anim = requestAnimationFrame(tick); };
      anim = requestAnimationFrame(tick);
    };
    const vitesse = (m) => { cancelAnimationFrame(anim); st.vs = m < 0 ? -1 : 1; st.s = 0; boutons(); draw(); };
    const sens = (m) => { cancelAnimationFrame(anim); st.ts = m < 0 ? -1 : 1; st.s = 0; boutons(); draw(); };
    // 🎲 : vitesse 1 à 4 m/s, durée 1 à 3 s, produit ≤ 8 (la droite va de −8 à 8), jamais 1 et 1, jamais 3 et 4
    const hasard = () => { let v, t, k = 0; do { v = 1 + Math.floor(Math.random() * 4); t = 1 + Math.floor(Math.random() * 3); } while (k++ < 50 && (v * t > 8 || (v === 1 && t === 1) || (v === st.v && t === st.t)));
      cancelAnimationFrame(anim); Object.assign(st, { v, t, s: 0, vus: {} }); boutons(); draw(); };
    box.querySelector(".vz-proj").onclick = projette; box.querySelector(".vz-de").onclick = hasard;
    Object.assign(ctl, { projette: () => { cancelAnimationFrame(anim); fini(); }, vitesse, sens, hasard, set: (s) => { st.s = cl(+s, 0, 1); if (st.s >= 1) fini(); else draw(); },
      cas: (a, b) => { vitesse(a); sens(b); ctl.projette(); } });
    boutons(); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 20. Diviser par une fraction : combien de morceaux dans le ruban ? ----------
  // Un ruban de longueur a (unités graduées en 1/q) ; l'élève coupe des morceaux de p/q un à un (« ✂ Couper », ou toucher le
  // ruban). a ÷ p/q = nombre de morceaux : on compte les 1/q (a · q), puis on les groupe par p (÷ p) → a · q/p. Dernier
  // morceau partiel : 2 ÷ 3/4 = 2 et 2/3 de morceau = 8/3. Jamais les défis de fracmul (3/4 ÷ 1/8, 2/3 ÷ 4/9).
  const rubans = (box) => {
    const CAS = [[2, 1, 4], [2, 2, 3], [3, 3, 4], [2, 3, 4]], U = 96, X0 = 14, Y = 56, H = 36;
    const FR = { 4: "quarts", 3: "tiers" };
    const st = { i: 0, n: 0 };
    box.innerHTML = `<p class="vz-sens">Diviser par une fraction, c'est compter combien de morceaux de cette taille il y a dans le ruban.</p>
      <div class="seg vz-mode" role="group" aria-label="division">${CAS.map(([a, p, q], i) => `<button type="button" data-m="${i}" aria-pressed="${!i}">${a} ÷ ${p}/${q}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 150" role="img" aria-label="un ruban découpé en morceaux"></svg>
      <div class="seg vz-act" style="justify-content:center"></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), act = box.querySelector(".vz-act");
    const cas = () => { const [a, p, q] = CAS[st.i], N = (a * q) / p, ent = Math.floor(N + 1e-9); return { a, p, q, N, ent, part: N - ent, max: Math.ceil(N - 1e-9) }; };
    const pgcd = (x, y) => (y ? pgcd(y, x % y) : x), frac = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : n / g + "/" + d / g; };
    const ctl = { st, kind: "rubans", cas, CAS };
    const draw = () => {
      const { a, p, q, N, ent, part, max } = cas(), fin = st.n >= max, w = (p / q) * U;
      let g = "";
      // ruban entier (fond) et graduations : unités (traits forts, nombres), 1/q (traits fins)
      g += `<rect x="${X0}" y="${Y}" width="${a * U}" height="${H}" rx="3" style="fill:var(--line);opacity:.35"/>`;
      // morceaux coupés
      for (let k = 0; k < st.n; k++) {
        const x = X0 + k * w, pl = k === ent && part > 1e-9, ww = pl ? part * w : w, c = k % 2 ? BLEU : OR;
        g += `<rect x="${x.toFixed(1)}" y="${Y}" width="${ww.toFixed(1)}" height="${H}" class="vz-morceau" data-w="${(ww / U).toFixed(6)}" style="fill:${c};fill-opacity:${pl ? 0.3 : 0.75};stroke:${c};stroke-width:1.5${pl ? ";stroke-dasharray:4 3" : ""}"/>`;
        if (!pl) g += TC(x + w / 2, Y + H / 2 + 5, k + 1, 13, "#fff", 800);
        else g += TC(x + ww / 2, Y + H / 2 + 5, frac(Math.round(part * p), p), 11, "var(--ink)", 800);
      }
      for (let j = 0; j <= a * q; j++) { const x = X0 + (j * U) / q, fort = j % q === 0; g += L(x.toFixed(1), Y - (fort ? 8 : 3), x.toFixed(1), Y + H + (fort ? 8 : 3), "f-line", fort ? 2 : 0.9); if (fort) g += T(x.toFixed(1), Y + H + 22, j / q, "middle", 12); }
      // le morceau à couper (modèle), au-dessus
      g += `<rect x="${X0}" y="12" width="${w.toFixed(1)}" height="20" rx="2" style="fill:${OR};fill-opacity:.75;stroke:${OR}"/>` + T(X0 + w + 6, 27, `un morceau = ${p}/${q}`, "start", 12, "f-txt vz-lab");
      // fin : les 1/q comptés, puis groupés par p
      if (fin) { g += T(X0, Y + H + 44, p === 1 ? `${a} unités = ${a * q} ${FR[q]} = ${a * q} morceaux` : `${a} unités = ${a * q} ${FR[q]} ; par paquets de ${p} : ${frac(a * q, p)} morceaux`, "start", 11, "f-txt"); }
      svg.innerHTML = g;
      act.innerHTML = fin ? `<button type="button" class="vz-rejoue">🔁 Recommencer</button>` : `<button type="button" class="vz-coupe">✂ Couper un morceau de ${p}/${q}</button><button type="button" class="vz-tout">Tout couper</button>`;
      if (act.querySelector(".vz-coupe")) act.querySelector(".vz-coupe").onclick = () => coupe();
      if (act.querySelector(".vz-tout")) act.querySelector(".vz-tout").onclick = () => { while (coupe()) { /* jusqu'au bout */ } };
      if (act.querySelector(".vz-rejoue")) act.querySelector(".vz-rejoue").onclick = () => { st.n = 0; draw(); };
      let t = `<div>Combien de morceaux de ${p}/${q} dans un ruban de ${a} ? ${fin ? "" : `<b>${st.n}</b> coupé${st.n > 1 ? "s" : ""}…`}</div>`;
      if (fin) {
        const inv = frac(q, p);
        t += part > 1e-9 ? `<div>${ent} morceaux entiers et ${frac(Math.round(part * p), p)} de morceau : <b class="vz-v">${a} ÷ ${p}/${q} = ${frac(a * q, p)}</b></div>` : `<div><b class="vz-v">${a} ÷ ${p}/${q} = ${frac(a * q, p)}</b> morceaux</div>`;
        t += p === 1 ? `<div class="small vz-fin">Dans chaque unité, il y a ${q} ${FR[q] || "morceaux"} : ${a} ÷ 1/${q} = ${a} · ${q}. Diviser par 1/${q}, c'est multiplier par ${q}.</div>`
          : `<div class="small vz-fin">On compte les ${FR[q] || "1/" + q} (${a} · ${q} = ${a * q}), puis on les groupe par ${p} (${a * q} ÷ ${p}) : ${a} ÷ ${p}/${q} = ${a} · ${q}/${p}. Diviser par ${p}/${q}, c'est multiplier par son inverse ${inv}.</div>`;
      } else t += `<div class="small muted">Coupe (ou touche le ruban) : un morceau de plus à chaque fois.</div>`;
      out.innerHTML = t;
    };
    const coupe = () => { if (st.n >= cas().max) return false; st.n++; draw(); return true; };
    const charge = (i) => { st.i = cl(+i, 0, CAS.length - 1); st.n = 0; presse(box, ".vz-mode", st.i); draw(); };
    segOn(box, ".vz-mode", (m) => charge(+m));
    svg.addEventListener("click", (e) => { const [x, y] = ptSvg(svg, e); if (y > Y - 12 && y < Y + H + 12) coupe(); });
    Object.assign(ctl, { coupe, charge, set: (n) => { st.n = cl(Math.round(+n), 0, cas().max); draw(); } });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 11. Périmètre du cercle : la roue qui fait un tour ----------
  // Une roue au pneu peint roule sur le sol (curseur, ou glisser la roue) : la peinture se dépose, le sol est gradué en
  // diamètres. Un tour complet : un peu plus de 3 diamètres (≈ 3,14) = π ; même rapport pour les deux roues. Diamètres 40 et
  // 60 cm (jamais 70 cm, roue de la leçon disque, ni le rayon 6 des défis).
  const roue = (box) => {
    const K = 1.2, X0 = 40, G = 132; /* 06.12 (enseignant : « la roue est rognée au départ ») : départ à X0 ≥ rayon + 4, échelle 1,3 → 1,2 pour que le tour complet tienne aussi à droite */
    const st = { d: 60, s: 0 };
    box.innerHTML = `<p class="vz-sens">Une roue qui fait un tour avance de son périmètre : un peu plus de 3 diamètres. Ce nombre, c'est π.</p>
      ${modes("vz-mode", "roue", [["60", "roue de 60 cm"], ["40", "roue de 40 cm"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 176" role="img" aria-label="une roue peinte qui roule sur le sol" style="touch-action:pan-y"></svg>
      ${range("vz-tour", "Fais rouler la roue (ou glisse-la)", 0, 1, 0.01, 0)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-tour input");
    const ctl = { st, kind: "roue" };
    const draw = () => {
      const D = st.d * K, r = D / 2, Pp = Math.PI * D, av = st.s * Pp, cx = X0 + av, cy = G - r, psi = st.s * 360, fin = st.s >= 1 - 1e-9;
      let g = L(4, G, 316, G, "f-line", 2);
      // sol gradué en diamètres
      for (let k = 1; X0 + k * D < 316; k++) g += L(X0 + k * D, G - 5, X0 + k * D, G + 22, "f-blue", 1.4) + TC(X0 + k * D, G + 34, k + " d", 11, BLEU, 700);
      g += L(X0, G - 5, X0, G + 22, "f-blue", 1.4) + TC(X0, G + 34, "0", 11, BLEU, 700);
      // les diamètres posés bout à bout (bleu clair, sous le sol)
      for (let k = 0; X0 + (k + 1) * D < 316; k++) g += `<rect x="${(X0 + k * D + 1).toFixed(1)}" y="${G + 8}" width="${(D - 2).toFixed(1)}" height="6" rx="2" style="fill:${BLEU};opacity:${k % 2 ? 0.25 : 0.45}"/>`;
      // peinture déposée au sol
      if (av > 0.3) g += `<line x1="${X0}" y1="${G - 1.5}" x2="${cx.toFixed(1)}" y2="${G - 1.5}" class="vz-peint" data-l="${(av / D).toFixed(6)}" style="stroke:${OR};stroke-width:5;stroke-linecap:butt"/>`;
      // la roue : pneu gris, partie encore peinte (angles d'écran de −90° à 270° − ψ), rayons, valve
      g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" style="fill:var(--card,#fff);stroke:var(--ink-soft);stroke-width:6"/>`;
      if (psi < 0.5) g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" style="stroke:${OR};stroke-width:6"/>`;
      else if (!fin) { const a1 = -90, a2 = 270 - psi, [x1, y1] = arcPt(cx, cy, r, a1), [x2, y2] = arcPt(cx, cy, r, a2);
        g += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" style="stroke:${OR};stroke-width:6"/>`; }
      for (let k = 0; k < 6; k++) { const [x, y] = arcPt(cx, cy, r - 4, -90 - psi + k * 60); g += L(cx.toFixed(1), cy.toFixed(1), x.toFixed(1), y.toFixed(1), "f-grid", 1); }
      const [vx, vy] = arcPt(cx, cy, r, -90 - psi); g += `<circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="4" style="fill:${ROUGE}"/>`;
      // diamètre de la roue
      g += L((cx - r).toFixed(1), cy.toFixed(1), (cx + r).toFixed(1), cy.toFixed(1), "f-blue", 2) + TC(cx, cy - 6, "d = " + st.d + " cm", 11, BLEU, 800);
      g += `<g data-h="roue" style="cursor:grab"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="transparent"/></g>`;
      svg.innerHTML = g;
      const cm = (st.s * Math.PI * st.d);
      let t = `<div>${fin ? "Un tour complet" : nb(st.s * 100, 0) + " % d'un tour"} : peinture au sol <b>${nb(cm, 1)} cm</b>, soit ${nb(cm / st.d, 2)} diamètres.</div>`;
      if (fin) t += `<div>Un peu plus de 3 diamètres : ${st.d} + ${st.d} + ${st.d} = ${3 * st.d} cm, plus un petit bout (${nb(cm - 3 * st.d, 1)} cm).</div><div>périmètre ÷ diamètre = ${nb(cm, 1)} ÷ ${st.d} ≈ <b>3,14</b> : c'est le nombre <b>π</b>.</div><div><b class="vz-v">Périmètre du cercle = π · d</b></div><div class="small muted">Change de roue : le périmètre change, le rapport reste π.</div>`;
      else t += `<div class="small muted">Fais faire un tour complet à la roue (la valve rouge revient en bas) : combien de diamètres ?</div>`;
      out.innerHTML = t;
      if (+rg.value !== st.s) rg.value = st.s;
    };
    const set = (s) => { st.s = cl(Math.round(+s * 100) / 100, 0, 1); draw(); };
    segOn(box, ".vz-mode", (m) => { st.d = +m; set(0); });
    rg.addEventListener("input", () => set(rg.value));
    poignees(svg, (id, x) => set((x - X0) / (Math.PI * st.d * K)));
    Object.assign(ctl, { set, mode: (m) => { presse(box, ".vz-mode", m); st.d = +m; set(0); } }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 14. Rotation : le papier calque et la punaise ----------
  // Un drapeau sur la feuille. L'élève décalque le drapeau, plante la punaise en O (centre de rotation), puis fait tourner le
  // calque (curseur ou glisser sur la figure). Chaque point tourne sur un cercle de centre O : OA = OA', même angle pour
  // tous ; le drapeau garde sa forme et sa taille. Sans punaise, le calque refuse de tourner. Angle positif = sens inverse
  // des aiguilles d'une montre (comme la leçon rotation) ; départ 0°, pas de cible (les défis demandent 90°, −60°, −120°).
  const calque = (box) => {
    const POS = { a: [150, 132], s: [205, 162] }, DR = [[205, 162], [205, 100], [247, 114], [205, 126]];
    const st = { o: "a", calque: false, punaise: false, a: 0 };
    box.innerHTML = `<p class="vz-sens">Une rotation, c'est un papier calque qui tourne autour d'une punaise : chaque point tourne autour du centre O, du même angle.</p>
      ${modes("vz-mode", "punaise", [["a", "punaise à côté"], ["s", "punaise au pied du drapeau"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 264" role="img" aria-label="un drapeau, un papier calque et une punaise"></svg>
      ${range("vz-ang", "Tourne le calque (°)", -180, 180, 5, 0)}
      <div class="seg vz-act" style="justify-content:center"></div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ang input"), act = box.querySelector(".vz-act");
    const O = () => POS[st.o];
    const tourne = ([x, y], a) => { const [ox, oy] = O(), r = (a * Math.PI) / 180, dx = x - ox, dy = oy - y; return [ox + dx * Math.cos(r) - dy * Math.sin(r), oy - (dx * Math.sin(r) + dy * Math.cos(r))]; };
    const image = () => DR.map((p) => tourne(p, st.a));
    const ctl = { st, kind: "calque", image, DR, O };
    const draw = () => {
      const [ox, oy] = O(), A = DR[2], Ap = tourne(A, st.a), a = st.a;
      let g = "";
      // la feuille (quadrillage léger) et le drapeau d'origine
      for (let x = 20; x < 320; x += 20) g += L(x, 0, x, 264, "f-grid", 0.5);
      for (let y = 12; y < 264; y += 20) g += L(0, y, 320, y, "f-grid", 0.5);
      const drap = (pts, st2) => `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[1][0].toFixed(1)}" y2="${pts[1][1].toFixed(1)}" style="stroke:${st2.c};stroke-width:3;stroke-linecap:round${st2.d ? ";stroke-dasharray:5 3" : ""}"/><polygon points="${P([pts[1], pts[2], pts[3]])}" style="fill:${st2.f};stroke:${st2.c};stroke-width:1.6${st2.d ? ";stroke-dasharray:5 3" : ""}"/>`;
      g += drap(DR, { c: BLEU, f: "rgba(42,125,225,.35)" }) + TC(A[0] + 8, A[1] + 4, "A", 12, BLEU, 800, "start");
      // le calque : feuille transparente qui tourne autour de O, avec le drapeau décalqué
      if (st.calque) {
        const xs = DR.map((p) => p[0]).concat(ox), ys = DR.map((p) => p[1]).concat(oy), x0 = Math.min(...xs) - 18, y0 = Math.min(...ys) - 18, x1 = Math.max(...xs) + 18, y1 = Math.max(...ys) + 18;
        g += `<g class="vz-calque" transform="rotate(${(-a).toFixed(2)} ${ox} ${oy})"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="3" style="fill:#fffbe8;fill-opacity:.55;stroke:#b9a46a;stroke-width:1.2;stroke-dasharray:6 4"/>${drap(DR, { c: OR, f: "rgba(216,155,0,.25)", d: true })}</g>`;
      }
      // après rotation : trajet de A (arc de centre O), OA et OA', angle
      if (st.punaise && Math.abs(a) >= 5) {
        const r = Math.hypot(A[0] - ox, A[1] - oy), a0 = (Math.atan2(oy - A[1], A[0] - ox) * 180) / Math.PI, a1 = a0 + a, lo = Math.min(a0, a1), hi = Math.max(a0, a1);
        const [x1, y1] = arcPt(ox, oy, r, lo), [x2, y2] = arcPt(ox, oy, r, hi);
        g += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 ${hi - lo > 180 ? 1 : 0} 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" class="vz-trajet" style="stroke:${ROUGE};stroke-width:1.6;stroke-dasharray:4 3"/>`;
        g += L(ox, oy, A[0], A[1], "f-grid", 1.4, "2 3") + L(ox, oy, Ap[0].toFixed(1), Ap[1].toFixed(1), "f-grid", 1.4, "2 3");
        const rr = Math.min(28, r * 0.45), [x3, y3] = arcPt(ox, oy, rr, lo), [x4, y4] = arcPt(ox, oy, rr, hi), [lx, ly] = arcPt(ox, oy, rr + 16, (lo + hi) / 2);
        g += `<path d="M${x3.toFixed(1)},${y3.toFixed(1)} A${rr},${rr} 0 ${hi - lo > 180 ? 1 : 0} 0 ${x4.toFixed(1)},${y4.toFixed(1)}" fill="none" style="stroke:${ROUGE};stroke-width:2"/>`;
        g += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="12" style="fill:${ROUGE};font-weight:800;font-family:var(--font-body);paint-order:stroke;stroke:var(--card,#fff);stroke-width:3px">${a > 0 ? "+" : "−"}${Math.abs(a)}°</text>`;
        g += TC(Ap[0] + 8, Ap[1] + 4, "A'", 12, "#9a6b00", 800, "start");
      }
      // la punaise en O
      if (st.punaise) g += `<circle cx="${ox}" cy="${oy + 2}" r="7" style="fill:#000;opacity:.15"/><circle cx="${ox}" cy="${oy}" r="6.5" style="fill:${ROUGE};stroke:#8f1d1a;stroke-width:1.5"/><circle cx="${ox - 2}" cy="${oy - 2}" r="2" style="fill:#fff;opacity:.7"/>`;
      else g += `<circle cx="${ox}" cy="${oy}" r="3" class="f-dot"/>`;
      g += TC(ox - 10, oy + 18, "O", 12, "var(--ink)", 800);
      svg.innerHTML = g;
      act.innerHTML = !st.calque ? `<button type="button" class="vz-decalque">📄 Décalquer le drapeau</button>` : !st.punaise ? `<button type="button" class="vz-plante">📌 Planter la punaise en O</button>` : `<button type="button" class="vz-rejoue">🔁 Recommencer</button>`;
      const on = (c, f) => { const b = act.querySelector(c); if (b) b.onclick = f; };
      on(".vz-decalque", () => decalque()); on(".vz-plante", () => plante()); on(".vz-rejoue", () => { Object.assign(st, { calque: false, punaise: false, a: 0 }); draw(); });
      let t = "";
      if (!st.calque) t = `<div class="small muted">Décalque d'abord le drapeau sur le papier calque.</div>`;
      else if (!st.punaise) t = st.essai ? `<div class="small">Sans punaise, le calque glisse dans tous les sens : plante d'abord la punaise en O.</div>` : `<div class="small muted">Plante la punaise en O : c'est le centre de rotation.</div>`;
      else if (Math.abs(a) < 5) t = `<div class="small muted">Tourne le calque (curseur, ou glisse sur la figure).</div>`;
      else {
        const OA = Math.hypot(A[0] - ox, A[1] - oy) / 20, OAp = Math.hypot(Ap[0] - ox, Ap[1] - oy) / 20;
        t = `<div>Angle de rotation : <b>${a > 0 ? "+" : "−"}${Math.abs(a)}°</b>, ${a > 0 ? "sens inverse des aiguilles d'une montre" : "sens des aiguilles d'une montre"}.</div>`
          + `<div>A tourne sur un cercle de centre O : <b>OA = OA' = ${nb(OA, 1)}</b> carreaux${Math.abs(OA - OAp) < 1e-6 ? "" : " (!)"}.</div>`
          + `<div class="small vz-fin">${st.o === "s" ? "La punaise est au pied du drapeau : ce point ne bouge pas. " : ""}Le drapeau tourné a la même forme et la même taille, il n'est pas retourné : le centre O est le seul point qui ne bouge pas.</div>`;
      }
      out.innerHTML = t;
      if (+rg.value !== a) rg.value = a;
    };
    const decalque = () => { st.calque = true; draw(); };
    const plante = () => { if (!st.calque) return false; st.punaise = true; st.essai = false; draw(); return true; };
    const set = (v) => { if (!st.punaise) { st.a = 0; st.essai = st.calque; draw(); return false; } st.a = cl(Math.round(+v), -180, 180); draw(); return true; };
    segOn(box, ".vz-mode", (m) => { st.o = m; Object.assign(st, { calque: false, punaise: false, a: 0 }); draw(); });
    rg.addEventListener("input", () => set(rg.value));
    // glisser sur la figure (calque punaisé) : l'angle suit le doigt autour de O
    let prise = null;
    svg.addEventListener("pointerdown", (e) => { if (!st.punaise) return; const [x, y] = ptSvg(svg, e), [ox, oy] = O(); prise = { b: (Math.atan2(oy - y, x - ox) * 180) / Math.PI, a: st.a }; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* rien */ } svg.style.touchAction = "none"; e.preventDefault(); });
    svg.addEventListener("pointermove", (e) => { if (!prise) return; const [x, y] = ptSvg(svg, e), [ox, oy] = O(); let d = (Math.atan2(oy - y, x - ox) * 180) / Math.PI - prise.b; while (d > 180) d -= 360; while (d < -180) d += 360; set(cl(prise.a + d, -180, 180)); });
    const fin = () => { prise = null; }; svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
    Object.assign(ctl, { set, decalque, plante, mode: (m) => { presse(box, ".vz-mode", m); st.o = m; Object.assign(st, { calque: false, punaise: false, a: 0 }); draw(); } });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 15. Fonction affine : le compteur du taxi ----------
  // Le taxi roule (curseur « Roule ») : le compteur affiche le prix, le point (km ; CHF) se place, la droite se dessine.
  // À 0 km on paie déjà la prise en charge (ordonnée à l'origine b) ; chaque km ajoute le prix au km (pente a). L'élève
  // change b (la droite monte, même pente) et a (elle se redresse). Départ 6 CHF + 2,50 CHF/km (pentes des défis d'affine :
  // 2, 3, −0,5 ; ordonnées 1 et −2). #v-pente = l'escalier, #v-tableau = tableau → points ; ici, le sens de a et b.
  const taxi = (box) => {
    const X = (k) => 40 + k * 22, Y = (c) => 252 - c * 3.2, KM = 12;
    const st = { km: 0, b: 6, a: 2.5 };
    box.innerHTML = `<p class="vz-sens">Le compteur du taxi est une fonction affine : la prise en charge, c'est l'ordonnée à l'origine ; le prix au km, c'est la pente.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 276" role="img" aria-label="un taxi, son compteur et le graphique du prix"></svg>
      ${range("vz-km", "Roule (km)", 0, KM, 0.5, 0)}${range("vz-b", "Prise en charge (CHF)", 0, 10, 0.5, st.b)}${range("vz-a", "Prix au km (CHF)", 1, 3.5, 0.1, st.a)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rk = box.querySelector(".vz-km input"), rb = box.querySelector(".vz-b input"), ra = box.querySelector(".vz-a input");
    const chf = (v) => v.toFixed(2).replace(".", ","), f = (x) => st.a * x + st.b;
    const ctl = { st, kind: "taxi", f };
    const draw = () => {
      const { km, a, b } = st, y = f(km);
      let g = "";
      // route et taxi
      g += L(X(0), 40, X(KM), 40, "f-line", 1.2, "6 4");
      const tx = X(km);
      g += `<g class="vz-taxi" data-km="${km}"><rect x="${(tx - 16).toFixed(1)}" y="20" width="32" height="14" rx="4" style="fill:#f4c430;stroke:#b8860b"/><rect x="${(tx - 8).toFixed(1)}" y="13" width="16" height="8" rx="2" style="fill:#f4c430;stroke:#b8860b"/>`
        + `<circle cx="${(tx - 9).toFixed(1)}" cy="36" r="4" style="fill:#333"/><circle cx="${(tx + 9).toFixed(1)}" cy="36" r="4" style="fill:#333"/><text x="${tx.toFixed(1)}" y="31" text-anchor="middle" font-size="7.5" style="font-weight:800;fill:#333;font-family:var(--font-body)">TAXI</text></g>`;
      // compteur
      g += `<rect x="206" y="52" width="108" height="30" rx="5" style="fill:#1d2733"/><text x="306" y="73" text-anchor="end" class="vz-compteur" font-size="17" style="fill:#7cf29c;font-weight:800;font-family:ui-monospace,monospace">${chf(y)} CHF</text>`;
      // repère : km (0–12), CHF (0–60)
      for (let k = 0; k <= KM; k += 2) g += L(X(k), Y(0), X(k), Y(60), "f-grid", 0.6) + T(X(k), Y(0) + 14, k, "middle", 10);
      for (let c = 10; c <= 60; c += 10) g += L(X(0), Y(c), X(KM), Y(c), "f-grid", 0.6) + T(X(0) - 5, Y(c) + 4, c, "end", 10);
      g += L(X(0), Y(0), X(KM) + 4, Y(0), "f-line", 1.4) + L(X(0), Y(0), X(0), Y(62), "f-line", 1.4) + T(X(KM) + 2, Y(0) - 5, "km", "end", 10, "f-txt muted") + T(X(0) + 4, Y(62) + 4, "CHF", "start", 10, "f-txt muted");
      // la droite jusqu'au taxi, points à chaque km entier
      if (km > 0) g += L(X(0), Y(b).toFixed(1), X(km), Y(y).toFixed(1), "f-accent", 2.4);
      for (let k = 1; k <= km + 1e-9; k++) g += `<circle cx="${X(k)}" cy="${Y(f(k)).toFixed(1)}" r="2.6" class="f-dot"/>`;
      // prise en charge = ordonnée à l'origine
      g += `<circle cx="${X(0)}" cy="${Y(b).toFixed(1)}" r="5" class="vz-b0" style="fill:${ROUGE}"/>` + TC(X(0) + 8, Y(b) + 14, "prise en charge " + chf(b).replace(",00", ""), 10.5, ROUGE, 800, "start");
      // une marche : +1 km → +a CHF (dernier km entier parcouru)
      const k1 = Math.floor(km + 1e-9) - 1;
      if (k1 >= 0) { const x0 = X(k1), x1 = X(k1 + 1), y0 = Y(f(k1)), y1 = Y(f(k1 + 1));
        g += L(x0, y0.toFixed(1), x1, y0.toFixed(1), "f-blue", 2) + L(x1, y0.toFixed(1), x1, y1.toFixed(1), "f-blue", 2)
          + TC((x0 + x1) / 2, y0 + 13, "+1 km", 10, BLEU, 800) + (x1 > 270 ? TC(x1 - 5, (y0 + y1) / 2 + 4, "+" + chf(a), 10.5, BLEU, 800, "end") : TC(x1 + 4, (y0 + y1) / 2 + 4, "+" + chf(a), 10.5, BLEU, 800, "start")); }
      g += `<circle cx="${tx.toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" class="f-dot vz-pt" data-xy="${km},${+y.toFixed(6)}"/>`;
      svg.innerHTML = g;
      out.innerHTML = `<div>prix = ${chf(a)} · x + ${chf(b)} (x en km) ; à ${nb(km, 1)} km : <b>${chf(y)} CHF</b></div>`
        + `<div>À 0 km, on paie déjà <b style="color:${ROUGE}">${chf(b)} CHF</b> : la droite coupe l'axe vertical en ${nb(b, 1)}, c'est l'<b>ordonnée à l'origine</b>.</div>`
        + `<div>Chaque km ajoute <b style="color:${BLEU}">${chf(a)} CHF</b> : c'est la <b>pente</b>.</div>`
        + (km >= 3 ? `<div><b class="vz-v">f(x) = ax + b : a = prix au km (pente), b = prise en charge (ordonnée à l'origine)</b></div><div class="small muted">Change la prise en charge : la droite monte ou descend, sans changer de pente. Change le prix au km : elle se redresse.</div>`
          : `<div class="small muted">Fais rouler le taxi.</div>`);
      if (+rk.value !== km) rk.value = km; if (+rb.value !== b) rb.value = b; if (+ra.value !== a) ra.value = a;
    };
    const set = (km, b, a) => { if (km !== undefined && km !== null) st.km = cl(Math.round(+km * 2) / 2, 0, KM); if (b !== undefined && b !== null) st.b = cl(Math.round(+b * 2) / 2, 0, 10); if (a !== undefined && a !== null) st.a = cl(Math.round(+a * 10) / 10, 1, 3.5); draw(); };
    rk.addEventListener("input", () => set(rk.value)); rb.addEventListener("input", () => set(null, rb.value)); ra.addEventListener("input", () => set(null, null, ra.value));
    Object.assign(ctl, { set }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 18. Pourcentages successifs : +20 % puis −20 % ≠ départ ----------
  // Barre de 150 CHF. L'élève applique la hausse et la baisse (dans l'ordre qu'il veut) : chaque pourcentage se calcule sur
  // la barre DU MOMENT ; la baisse de 20 % de 180 (36) est plus grande que la hausse de 20 % de 150 (30) → 144. Dans l'autre
  // ordre : 150 → 120 → 144, même arrivée (× 1,2 · 0,8 = × 0,96). Curseur du pourcentage (10 à 50 %, de 10 en 10 : montants au centime). Jamais 10 % (Devine
  // de pctvar) au départ ; prix 150 (défis : 80, 50, 40).
  const pctsucc = (box) => {
    const V0 = 150, K = 300 / 225, X0 = 10;
    const st = { p: 20, ops: [] };
    box.innerHTML = `<p class="vz-sens">Un pourcentage se calcule toujours sur le montant du moment : après une hausse puis une baisse du même pourcentage, on ne revient pas au départ.</p>
      ${range("vz-p", "Pourcentage", 10, 50, 10, st.p)}
      <div class="seg vz-act" style="justify-content:center"></div>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="barres de prix après une hausse et une baisse"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), act = box.querySelector(".vz-act"), rp = box.querySelector(".vz-p input");
    const etapes = () => { const r = [V0]; for (const o of st.ops) { const v = r[r.length - 1]; r.push(o === "h" ? v * (1 + st.p / 100) : v * (1 - st.p / 100)); } return r; };
    const chf = (v) => { const r = Math.round(v * 100) / 100; return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(".", ","); };
    const ctl = { st, kind: "pctsucc", etapes };
    const draw = () => {
      const E = etapes(), p = st.p;
      let g = "";
      const ligne = (i, y) => {
        const v = E[i], prev = i ? E[i - 1] : null, o = i ? st.ops[i - 1] : null, d = prev !== null ? Math.abs(v - prev) : 0;
        g += T(X0, y - 6, i === 0 ? `Départ : ${chf(v)} CHF` : o === "h" ? `+${p} % de ${chf(prev)} = +${chf(d)} → ${chf(v)} CHF` : `−${p} % de ${chf(prev)} = −${chf(d)} → ${chf(v)} CHF`, "start", 11.5, "f-txt vz-lab");
        if (i === 0 || o === "h") {
          g += `<rect x="${X0}" y="${y}" width="${((prev ?? v) * K).toFixed(1)}" height="26" class="vz-a vz-barre" data-v="${v}"/>`;
          if (o === "h") g += `<rect x="${(X0 + prev * K).toFixed(1)}" y="${y}" width="${(d * K).toFixed(1)}" height="26" class="vz-ab vz-morceau" data-d="${d}"/>` + TC(X0 + prev * K + (d * K) / 2, y + 18, "+" + chf(d), 11, "#7a5300", 800);
        } else {
          g += `<rect x="${X0}" y="${y}" width="${(v * K).toFixed(1)}" height="26" class="vz-a vz-barre" data-v="${v}"/><rect x="${(X0 + v * K).toFixed(1)}" y="${y}" width="${(d * K).toFixed(1)}" height="26" class="vz-moins vz-morceau" data-d="${-d}"/>` + TC(X0 + v * K + (d * K) / 2, y + 18, "−" + chf(d), 11, ROUGE, 800);
        }
      };
      E.forEach((_, i) => ligne(i, 22 + i * 66));
      // repère du départ
      g += `<line x1="${X0 + V0 * K}" y1="12" x2="${X0 + V0 * K}" y2="${22 + (E.length - 1) * 66 + 34}" style="stroke:var(--ink);stroke-width:1.4;stroke-dasharray:4 3"/>`;
      svg.innerHTML = g;
      const n = st.ops.length;
      act.innerHTML = n >= 2 ? `<button type="button" class="vz-rejoue">🔁 Recommencer</button>`
        : (st.ops.includes("h") ? "" : `<button type="button" data-o="h">↑ Hausse de ${p} %</button>`) + (st.ops.includes("b") ? "" : `<button type="button" data-o="b">↓ Baisse de ${p} %</button>`);
      act.querySelectorAll("[data-o]").forEach((b) => (b.onclick = () => applique(b.dataset.o)));
      if (act.querySelector(".vz-rejoue")) act.querySelector(".vz-rejoue").onclick = () => { st.ops = []; draw(); };
      let t = "";
      if (n < 2) t = `<div class="small muted">${n ? "Et maintenant l'autre : reviendra-t-on à 150 CHF ?" : "Applique une hausse et une baisse du même pourcentage, dans l'ordre que tu veux."}</div>`;
      else {
        const f = E[2], c1 = 1 + p / 100, c2 = 1 - p / 100, ecart = V0 - f, h1 = st.ops[0] === "h";
        t = `<div>${chf(E[0])} → ${chf(E[1])} → <b class="vz-v">${chf(f)} CHF</b> : on ne revient pas à 150 CHF, il manque ${chf(ecart)} CHF.</div>`
          + `<div class="small vz-fin">${h1 ? `La baisse porte sur ${chf(E[1])}, un montant plus grand que 150 : elle enlève ${chf(E[1] - f)}, plus que les ${chf(E[1] - E[0])} ajoutés.` : `La hausse porte sur ${chf(E[1])}, un montant plus petit que 150 : elle ajoute ${chf(f - E[1])}, moins que les ${chf(E[0] - E[1])} enlevés.`}</div>`
          + `<div>Coefficients : × ${nb(c1, 2)} et × ${nb(c2, 2)}, donc × ${nb(c1 * c2, 4)} (−${nb((1 - c1 * c2) * 100, 2)} %), dans n'importe quel ordre.</div>`
          + `<div class="small muted">Essaie l'autre ordre, ou un autre pourcentage.</div>`;
      }
      out.innerHTML = t;
      if (+rp.value !== p) rp.value = p;
    };
    const applique = (o) => { if (st.ops.length >= 2 || st.ops.includes(o)) return false; st.ops.push(o); draw(); return true; };
    const set = (p) => { st.p = cl(Math.round(+p / 10) * 10, 10, 50); st.ops = []; draw(); }; // multiples de 10 : montants au centime près
    rp.addEventListener("input", () => set(rp.value));
    Object.assign(ctl, { set, applique }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 19. La moyenne est le point d'équilibre d'une règle ----------
  // Une règle graduée de 0 à 10 ; des cubes posés aux valeurs (3, 4, 4, 9, 10 : moyenne 6, pas au milieu des valeurs ni de la
  // règle). L'élève déplace le pivot (curseur ou triangle à glisser) : la règle penche du côté où les écarts l'emportent ;
  // équilibre quand le pivot est sur la moyenne (somme des écarts = 0). Toucher une graduation ajoute un cube, toucher une
  // pile en retire un. Jamais les séries des défis de diagr (6 ; 6 ; 3, basket, notes 4/5/6) ni de stats (4 ; 5 ; 9).
  const equilibre = (box) => {
    const X0 = 24, U = 27, YR = 132, C = 16;
    const st = { f: 5, n: [0, 0, 0, 1, 2, 0, 0, 0, 0, 1, 1] };
    box.innerHTML = `<p class="vz-sens">La moyenne est le point d'équilibre : posée sur la moyenne, la règle tient en équilibre, les écarts à gauche et à droite se compensent.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 196" role="img" aria-label="une règle graduée avec des cubes, posée sur un pivot" style="touch-action:pan-y"></svg>
      ${range("vz-f", "Déplace le pivot (ou glisse le triangle)", 0, 10, 0.1, st.f)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rf = box.querySelector(".vz-f input");
    const vals = () => st.n.flatMap((k, v) => Array(k).fill(v)), moy = () => { const V = vals(); return V.reduce((a, b) => a + b, 0) / V.length; };
    const ecarts = () => vals().map((v) => v - st.f), somme = () => ecarts().reduce((a, b) => a + b, 0);
    const equil = () => Math.abs(st.f - moy()) <= 0.05 + 1e-9;
    const ctl = { st, kind: "equilibre", moy, somme, equil, vals };
    const draw = () => {
      const S = somme(), eq = equil(), deg = eq ? 0 : cl(S * 2.2, -12, 12), px = X0 + st.f * U, V = vals();
      let g = L(4, 186, 316, 186, "f-line", 1.5);
      // pivot (triangle à glisser)
      g += `<g data-h="pivot" style="cursor:grab;touch-action:none"><rect x="${(px - 22).toFixed(1)}" y="${YR + 2}" width="44" height="52" fill="transparent"/><polygon points="${P([[px, YR + 4], [px - 15, 186], [px + 15, 186]])}" class="vz-pivot" style="fill:${eq ? "#2b8f50" : "var(--ink-soft)"};stroke:var(--ink);stroke-width:1.2"/></g>`;
      g += TC(px, YR + 46, nb(st.f, 1), 12, "#fff", 800);
      // la règle et les cubes tournent autour du pivot
      g += `<g class="vz-regle" data-deg="${deg.toFixed(3)}" transform="rotate(${deg.toFixed(2)} ${px.toFixed(1)} ${YR})">`;
      g += `<rect x="${X0 - 10}" y="${YR - 4}" width="${10 * U + 20}" height="8" rx="2" style="fill:#e8c98a;stroke:#a07a45;stroke-width:1.2"/>`;
      for (let v = 0; v <= 10; v++) g += L(X0 + v * U, YR - 4, X0 + v * U, YR + 1, "f-line", 1) + `<text x="${X0 + v * U}" y="${YR + 15}" text-anchor="middle" font-size="10" class="f-txt">${v}</text>`;
      st.n.forEach((k, v) => { for (let j = 0; j < k; j++) g += `<rect x="${X0 + v * U - C / 2}" y="${YR - 4 - (j + 1) * (C + 1)}" width="${C}" height="${C}" rx="2" class="vz-cube" data-v="${v}" style="fill:${BLEU};fill-opacity:.8;stroke:#1d4f99;cursor:pointer"/>`; });
      for (let v = 0; v <= 10; v++) g += `<rect x="${X0 + v * U - U / 2}" y="${YR - 62}" width="${U}" height="78" fill="transparent" data-v="${v}" class="vz-case" style="cursor:pointer"/>`;
      g += `</g>`;
      svg.innerHTML = g;
      const ec = ecarts().map((e) => (e > 0 ? "+" : e < 0 ? "−" : "") + nb(Math.abs(e), 1)).join(" ; "), Sg = (S > 0 ? "+" : S < 0 ? "−" : "") + nb(Math.abs(S), 1);
      let t = `<div>Valeurs : ${V.join(" ; ")} (${V.length} cubes). Pivot en <b>${nb(st.f, 1)}</b>.</div><div class="small">écarts au pivot : ${ec} ; somme ${Sg}</div>`;
      if (eq) { const sum = V.reduce((a, b) => a + b, 0);
        t += `<div><b class="vz-v">Équilibre en ${nb(moy(), 2)}</b> : les écarts à gauche et à droite se compensent.</div><div>moyenne = somme ÷ effectif = ${sum} ÷ ${V.length} = ${nb(moy(), 2)}</div>`
          + `<div class="small muted">Touche la règle pour ajouter un cube, touche une pile pour en retirer un : où est le nouvel équilibre ?</div>`; }
      else t += `<div class="small muted">La règle penche ${S > 0 ? "à droite" : "à gauche"} : les écarts ${S > 0 ? "à droite" : "à gauche"} l'emportent. Déplace le pivot jusqu'à l'équilibre.</div>`;
      out.innerHTML = t;
      if (+rf.value !== st.f) rf.value = st.f;
    };
    const set = (f) => { st.f = cl(Math.round(+f * 10) / 10, 0, 10); draw(); };
    const ajoute = (v) => { if (st.n[v] >= 4 || vals().length >= 10) return false; st.n[v]++; draw(); return true; };
    const retire = (v) => { if (!st.n[v] || vals().length <= 1) return false; st.n[v]--; draw(); return true; };
    svg.addEventListener("click", (e) => { const c = e.target.closest && e.target.closest("[data-v]"); if (!c) return; const v = +c.dataset.v; if (st.n[v] && c.classList.contains("vz-cube")) retire(v); else ajoute(v); });
    rf.addEventListener("input", () => set(rf.value));
    poignees(svg, (id, x) => set((x - X0) / U));
    Object.assign(ctl, { set, ajoute, retire, charge: (n) => { st.n = n.slice(); draw(); } }); draw(); box.__visu = ctl; return ctl;
  };

  // ======================= 06.12 (lot 2, CO 9e–10e, tools/visualisations.md n° 22 à 33) =======================
  const VERT = "#2b8f50";
  // ---------- 26. Somme des angles d'un triangle : les trois coins déchirés se recollent en angle plat ----------
  // L'élève déforme le triangle (sommet C à glisser), puis « ✂ Déchirer les coins » : les trois coins se posent côte à côte
  // sur une droite et forment un demi-tour (180°), quelle que soit la forme. Leçon angtri (Devine : pentagone 540°) : le
  // triangle est la brique de (n − 2) · 180°.
  const coins = (box) => {
    const A = [40, 186], B = [280, 186], M = [160, 280];
    const st = { C: [118, 54], dechire: false };
    box.innerHTML = `<p class="vz-sens">Déchire les trois coins d'un triangle et recolle-les côte à côte : ils forment toujours un angle plat, 180°.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 300" role="img" aria-label="un triangle dont on déchire les coins" style="touch-action:pan-y"></svg>
      <div class="seg vz-act" style="justify-content:center"></div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), act = box.querySelector(".vz-act");
    const dir = (p, q) => (Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI; // direction de p vers q (degrés, y vers le haut)
    const norm = (a) => ((a % 360) + 360) % 360;
    // angle intérieur au sommet P entre les côtés vers Q et R : [début, fin] dans le sens trigonométrique
    const coin = (P, Q, R) => { let a1 = norm(dir(P, Q)), a2 = norm(dir(P, R)); let d = norm(a2 - a1); if (d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; } return { a1, d }; };
    const angles = () => { const C = st.C; return { A: coin(A, B, C), B: coin(B, C, A), C: coin(C, A, B) }; };
    const ctl = { st, kind: "coins", angles };
    const COL = { A: OR, B: BLEU, C: VERT };
    const draw = () => {
      const C = st.C, an = angles(), r = 26;
      let g = `<polygon points="${P([A, B, C])}" style="fill:var(--line);fill-opacity:.25;stroke:var(--ink);stroke-width:1.6"/>`;
      const lab = { A, B, C };
      for (const k of ["A", "B", "C"]) { const p = lab[k], { a1, d } = an[k];
        g += `<path d="${secteur(p[0], p[1], r, a1, a1 + d)}" class="vz-coin" data-k="${k}" data-deg="${d.toFixed(6)}" style="fill:${COL[k]};fill-opacity:${st.dechire ? 0.12 : 0.7};stroke:${COL[k]};stroke-dasharray:${st.dechire ? "3 3" : "0"}"/>`;
        const [lx, ly] = arcPt(p[0], p[1], r + 14, a1 + d / 2); g += TC(lx, ly + 4, k, 12, COL[k], 800); }
      // poignée C
      g += `<g data-h="C" style="cursor:grab;touch-action:none"><circle cx="${C[0]}" cy="${C[1]}" r="20" fill="transparent"/><circle cx="${C[0]}" cy="${C[1]}" r="7" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>`;
      // les coins recollés sur la droite : B puis C puis A, de 0° à 180°
      g += L(10, M[1], 310, M[1], "f-line", 1.6);
      if (st.dechire) { let a = 0; const R0 = 44;
        for (const k of ["B", "C", "A"]) { const d = an[k].d; g += `<path d="${secteur(M[0], M[1], R0, a, a + d)}" class="vz-recolle" data-a="${a.toFixed(6)}" data-d="${d.toFixed(6)}" style="fill:${COL[k]};fill-opacity:.75;stroke:#fff;stroke-width:1.5"/>`;
          const [lx, ly] = arcPt(M[0], M[1], R0 + 13, a + d / 2); g += TC(lx, ly + 4, k, 12, COL[k], 800); a += d; }
        g += TC(M[0], M[1] + 16, "angle plat : 180°", 11, "var(--ink)", 800); }
      svg.innerHTML = g;
      act.innerHTML = st.dechire ? `<button type="button" class="vz-recoud">↩ Remettre les coins</button>` : `<button type="button" class="vz-dechire">✂ Déchirer les coins</button>`;
      act.querySelector("button").onclick = () => (st.dechire ? remet() : dechire());
      const m = (k) => Math.round(an[k].d), s = m("A") + m("B") + m("C");
      out.innerHTML = st.dechire ? `<div>${m("A")}° + ${m("B")}° + ${m("C")}° = <b class="vz-v">180°</b>${s !== 180 ? " (arrondis)" : ""} : les trois coins remplissent exactement un demi-tour.</div><div class="small muted">Change la forme (glisse le sommet doré) : les coins changent, la somme reste 180°.</div>`
        : `<div>Angles : A ≈ ${m("A")}°, B ≈ ${m("B")}°, C ≈ ${m("C")}°.</div><div class="small muted">Glisse le sommet doré pour changer le triangle, puis déchire les coins : que forment-ils ensemble ?</div>`;
    };
    const dechire = () => { st.dechire = true; draw(); }, remet = () => { st.dechire = false; draw(); };
    const set = (x, y) => { st.C = [cl(Math.round(+x), 12, 308), cl(Math.round(+y), 30, 160)]; draw(); };
    poignees(svg, (id, x, y) => set(x, y));
    Object.assign(ctl, { set, dechire, remet }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 25. Aire du parallélogramme et du triangle : découper, déplacer ----------
  // Parallélogramme base 6, hauteur 4 (décalage 2) : on coupe le triangle de gauche le long de la hauteur, on le glisse à droite
  // → rectangle 6 × 4. Triangle (même base, même hauteur) : une copie tourne d'un demi-tour autour du milieu d'un côté → le
  // parallélogramme : le triangle en est la moitié. Valeurs ≠ défis d'aire1 (8 × 3,5 ; 9 et 6 ; 5 et 12).
  const decoupe = (box) => {
    const u = 28, X0 = 34, Y0 = 210, bs = 6, h = 4, dc = 2; // la copie qui tourne reste dans le cadre (rayon ≈ 4,5 carreaux)
    const st = { m: "para", coupe: false, p: 0 };
    box.innerHTML = `<p class="vz-sens">Découpe et déplace : un parallélogramme devient un rectangle de même base et même hauteur ; deux triangles identiques font un parallélogramme.</p>
      ${modes("vz-mode", "figure", [["para", "Parallélogramme"], ["tri", "Triangle"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 278" role="img" aria-label="figure découpée et recomposée"></svg>
      <div class="seg vz-act" style="justify-content:center"></div>${range("vz-p", "Déplace le morceau", 0, 100, 1, 0)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), act = box.querySelector(".vz-act"), rp = box.querySelector(".vz-p input");
    const X = (x) => X0 + x * u, Y = (y) => Y0 - y * u, S = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
    const aireP = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[(i + 1) % pts.length]; s += a * d - b * c; } return Math.abs(s) / 2; };
    // morceaux en unités
    const morceaux = () => {
      const t = st.p / 100;
      if (st.m === "para") { const fixe = [[dc, 0], [bs, 0], [bs + dc, h], [dc, h]], tri = [[0, 0], [dc, 0], [dc, h]].map(([x, y]) => [x + bs * t, y]); return { fixe, mob: tri }; }
      const T3 = [[0, 0], [bs, 0], [dc, h]], Mi = [(bs + dc) / 2, h / 2], th = Math.PI * t; // copie : demi-tour autour du milieu de [BC]
      const rot = ([x, y]) => { const dx = x - Mi[0], dy = y - Mi[1]; return [Mi[0] + dx * Math.cos(th) - dy * Math.sin(th), Mi[1] + dx * Math.sin(th) + dy * Math.cos(th)]; };
      return { fixe: T3, mob: st.coupe ? T3.map(rot) : null };
    };
    const ctl = { st, kind: "decoupe", morceaux, aireP };
    const draw = () => {
      const { fixe, mob } = morceaux(), fin = st.p >= 100;
      let g = "";
      for (let i = 0; i <= 8; i++) g += L(X(i), Y(0), X(i), Y(h + 0.6), "f-grid", 0.5);
      for (let j = 0; j <= h; j++) g += L(X(0), Y(j), X(8.4), Y(j), "f-grid", 0.5);
      if (st.m === "para" && !st.coupe) g += `<polygon points="${P(S([[0, 0], [bs, 0], [bs + dc, h], [dc, h]]))}" class="vz-a vz-piece" data-aire="${bs * h}"/>`;
      else { g += `<polygon points="${P(S(fixe))}" class="vz-a vz-piece" data-aire="${aireP(fixe)}"/>`; if (mob) g += `<polygon points="${P(S(mob))}" class="vz-ab vz-piece vz-mob" data-pts="${mob.map((q) => q.map((z) => +z.toFixed(6)).join(",")).join(" ")}" data-aire="${aireP(mob)}"/>`; }
      if (st.m === "para") { g += L(X(dc), Y(0), X(dc), Y(h), "f-accent", 1.6, st.coupe ? "" : "4 3"); g += TC(X(dc) + 5, Y(h / 2), "h = 4", 11, ROUGE, 800, "start"); }
      else g += L(X(dc), Y(0), X(dc), Y(h), "f-accent", 1.4, "4 3") + TC(X(dc) + 5, Y(h / 2), "h = 4", 11, ROUGE, 800, "start");
      g += TC(X(bs / 2 + (st.m === "para" && st.coupe ? dc * (st.p / 100) : 0)), Y(0) + 16, "base 6", 11, BLEU, 800);
      svg.innerHTML = g;
      act.innerHTML = st.coupe ? `<button type="button" class="vz-rejoue">🔁 Recommencer</button>` : st.m === "para" ? `<button type="button" class="vz-coupe">✂ Couper le long de la hauteur</button>` : `<button type="button" class="vz-coupe">📄 Copier le triangle</button>`;
      act.querySelector("button").onclick = () => (st.coupe ? (Object.assign(st, { coupe: false, p: 0 }), draw()) : coupe());
      rp.disabled = !st.coupe;
      let t = "";
      if (st.m === "para") t = !st.coupe ? `<div class="small muted">Coupe le parallélogramme le long de la hauteur, puis déplace le morceau.</div>`
        : fin ? `<div>C'est un rectangle de base 6 et de hauteur 4 : <b class="vz-v">aire = base · hauteur = 6 · 4 = 24</b> (carreaux), comme le parallélogramme : rien n'a été ajouté ni enlevé.</div>` : `<div class="small muted">Glisse le triangle jusqu'au bout…</div>`;
      else t = !st.coupe ? `<div>Triangle de base 6 et de hauteur 4. <span class="small muted">Copie-le, puis fais tourner la copie.</span></div>`
        : fin ? `<div>Les deux triangles identiques forment un parallélogramme de base 6 et de hauteur 4 (aire 6 · 4 = 24).</div><div><b class="vz-v">Aire du triangle = base · hauteur ÷ 2 = 24 ÷ 2 = 12</b></div>` : `<div class="small muted">La copie tourne d'un demi-tour autour du milieu d'un côté…</div>`;
      out.innerHTML = t;
      if (+rp.value !== st.p) rp.value = st.p;
    };
    const coupe = () => { st.coupe = true; st.p = 0; draw(); };
    const set = (p) => { if (!st.coupe) return false; st.p = cl(Math.round(+p), 0, 100); draw(); return true; };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); Object.assign(st, { coupe: false, p: 0 }); draw(); };
    segOn(box, ".vz-mode", mode); rp.addEventListener("input", () => set(rp.value));
    Object.assign(ctl, { set, coupe, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 22. Fractions = parts d'une barre : découper pour avoir des parts de même taille ----------
  // Deux barres (a/b en haut, c/d en bas). L'élève redécoupe chaque part en k (− / +) : quand les parts ont la même taille,
  // « égales » se voit (même longueur coloriée) et « additionner » devient possible (mettre bout à bout). Jamais 1/3 + 1/4
  // (Devine de fracadd), 1/4 et 1/6, 2/3 et 3/5, 3/8 et 5/12 (défis), 2/3 et 4/6, 3/4 → 12 (fracsimp).
  const parts = (box) => {
    const CAS = [["+", 1, 2, 1, 3], ["+", 1, 4, 3, 8], ["+", 2, 7, 1, 2], ["=", 3, 5, 6, 10], ["=", 4, 6, 6, 9]];
    const W = 280, X0 = 20, Y1 = 30, Y2 = 104, Y3 = 192, H = 34;
    const st = { i: 0, k1: 1, k2: 1, bout: false };
    box.innerHTML = `<p class="vz-sens">On ne compare et on n'additionne que des parts de même taille : redécoupe les parts jusqu'à ce qu'elles soient pareilles.</p>
      <div class="seg vz-mode" role="group" aria-label="calcul">${CAS.map(([o, a, b, c, d], i) => `<button type="button" data-m="${i}" aria-pressed="${!i}">${a}/${b} ${o === "+" ? "+" : "et"} ${c}/${d}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="deux barres partagées en parts"></svg>
      <div class="seg vz-k" style="justify-content:center"></div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), bk = box.querySelector(".vz-k");
    const cas = () => { const [o, a, b, c, d] = CAS[st.i]; return { o, a, b, c, d, n1: b * st.k1, n2: d * st.k2 }; };
    const pareil = () => { const { n1, n2 } = cas(); return n1 === n2; };
    const pgcd = (x, y) => (y ? pgcd(y, x % y) : x);
    const ctl = { st, kind: "parts", cas, pareil, CAS };
    const barre = (y, num, den, k, col, lab) => {
      const n = den * k, w = W / n; let g = TC(X0, y - 6, lab, 12, col, 800, "start");
      for (let j = 0; j < n; j++) g += `<rect x="${(X0 + j * w).toFixed(2)}" y="${y}" width="${w.toFixed(2)}" height="${H}" class="vz-part" data-c="${j < num * k ? 1 : 0}" style="fill:${j < num * k ? col : "var(--card,#fff)"};fill-opacity:${j < num * k ? 0.7 : 1};stroke:var(--ink);stroke-width:${j % k === 0 ? 1.6 : 0.6}"/>`;
      return g;
    };
    const draw = () => {
      const { o, a, b, c, d, n1, n2 } = cas(), eg = pareil();
      let g = barre(Y1, a, b, st.k1, OR, `${a}/${b}${st.k1 > 1 ? " = " + a * st.k1 + "/" + n1 : ""}`) + barre(Y2, c, d, st.k2, BLEU, `${c}/${d}${st.k2 > 1 ? " = " + c * st.k2 + "/" + n2 : ""}`);
      // bouts des parties coloriées (superposition)
      const e1 = X0 + (W * a) / b, e2 = X0 + (W * c) / d;
      g += L(e1, Y1, e1, Y2 + H + 6, o === "=" ? "f-accent" : "f-grid", 1.4, "4 3") + (o === "=" ? L(e2, Y2 - 6, e2, Y2 + H + 6, "f-accent", 1.4, "4 3") : "");
      if (o === "+" && st.bout) { const n = n1, w = W / n, p = a * st.k1, q = c * st.k2;
        g += TC(X0, Y3 - 6, `somme = ${p + q}/${n}`, 12, "var(--ink)", 800, "start");
        for (let j = 0; j < n; j++) g += `<rect x="${(X0 + j * w).toFixed(2)}" y="${Y3}" width="${w.toFixed(2)}" height="${H}" class="vz-somme" data-c="${j < p ? 1 : j < p + q ? 2 : 0}" style="fill:${j < p ? OR : j < p + q ? BLEU : "var(--card,#fff)"};fill-opacity:.7;stroke:var(--ink);stroke-width:0.8"/>`; }
      svg.innerHTML = g;
      const stp = (id, k, lab) => `<span class="small" style="display:inline-flex;align-items:center;gap:4px">${lab}<span class="act-stepper"><button type="button" data-s="${id}" data-d="-1" aria-label="moins">−</button><b>× ${k}</b><button type="button" data-s="${id}" data-d="1" aria-label="plus">+</button></span></span>`;
      bk.innerHTML = stp("k1", st.k1, "haut") + stp("k2", st.k2, "bas") + (o === "+" && eg && !st.bout ? `<button type="button" class="vz-bout">➕ Mettre bout à bout</button>` : "");
      bk.querySelectorAll("[data-s]").forEach((x) => (x.onclick = () => decoupe(x.dataset.s, st[x.dataset.s] + +x.dataset.d)));
      if (bk.querySelector(".vz-bout")) bk.querySelector(".vz-bout").onclick = () => bout();
      let t = `<div>Parts : en haut ${n1}, en bas ${n2} ${eg ? "— <b>même taille !</b>" : "— pas la même taille."}</div>`;
      if (o === "=") t += eg ? `<div><b class="vz-v">${a}/${b} = ${a * st.k1}/${n1} = ${c * st.k2}/${n2} = ${c}/${d}</b> : même nombre de parts de même taille, les deux parties coloriées se superposent.</div>`
        : `<div class="small muted">Les bouts coloriés s'arrêtent-ils au même endroit ? Redécoupe (× 2, × 3…) pour le prouver avec des parts égales.</div>`;
      else if (st.bout) { const p = a * st.k1 + c * st.k2, gg = pgcd(p, n1); t += `<div><b class="vz-v">${a}/${b} + ${c}/${d} = ${a * st.k1}/${n1} + ${c * st.k2}/${n2} = ${p}/${n1}${gg > 1 ? " = " + p / gg + "/" + n1 / gg : ""}</b> : on additionne des parts de même taille, le dénominateur reste ${n1}.</div>`; }
      else t += `<div class="small muted">${eg ? "Les parts sont pareilles : mets les morceaux coloriés bout à bout." : "Pour additionner, il faut des parts de même taille : redécoupe chaque barre."}</div>`;
      out.innerHTML = t;
    };
    const decoupe = (id, k) => { st[id] = cl(Math.round(+k), 1, 7); st.bout = false; draw(); };
    const bout = () => { if (!pareil() || cas().o !== "+") return false; st.bout = true; draw(); return true; };
    const charge = (i) => { Object.assign(st, { i: cl(+i, 0, CAS.length - 1), k1: 1, k2: 1, bout: false }); presse(box, ".vz-mode", st.i); draw(); };
    segOn(box, ".vz-mode", (m) => charge(+m));
    Object.assign(ctl, { decoupe, bout, charge, set: (k1, k2) => { st.k1 = cl(+k1, 1, 7); st.k2 = cl(+k2, 1, 7); st.bout = false; draw(); } });
    draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 28. Proportionnalité : tableau ↔ points alignés avec l'origine (et ce qui casse sinon) ----------
  // Deux situations : glaces à 3 CHF la boule (proportionnel) et location de vélo 5 CHF + 2 CHF par heure (pas proportionnel).
  // L'élève choisit une quantité (curseur) et la note : la colonne s'ajoute au tableau (avec le quotient prix ÷ quantité),
  // le point se place. Proportionnel : quotient constant, points alignés avec l'origine ; sinon la droite coupe l'axe en 5.
  // Jamais les croissants (Devine de prop), le tissu, l'essence, le taxi 6 + 2 (Devine de proptab).
  const propor = (box) => {
    const SIT = { g: { nom: "glaces", u: "boules", f: (x) => 3 * x, t: "3 CHF la boule" }, v: { nom: "vélo", u: "heures", f: (x) => 5 + 2 * x, t: "5 CHF + 2 CHF par heure" } };
    const X = (x) => 40 + x * 40, Y = (y) => 196 - y * 9;
    const st = { m: "g", x: 2, notes: [] };
    box.innerHTML = `<p class="vz-sens">Proportionnel : le prix ÷ la quantité ne change jamais, et les points sont alignés avec l'origine.</p>
      ${modes("vz-mode", "situation", [["g", "🍦 3 CHF la boule"], ["v", "🚲 vélo : 5 CHF + 2 CHF/h"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 218" role="img" aria-label="graphique du prix en fonction de la quantité"></svg>
      ${range("vz-x", "Quantité", 1, 6, 1, st.x)}<div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-note">📌 Noter dans le tableau</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x input");
    const S = () => SIT[st.m], chf = (v) => nb(v, 2);
    const ctl = { st, kind: "propor", SIT };
    const draw = () => {
      const s = S(), N = st.notes.slice().sort((a, b) => a - b);
      let g = "";
      for (let x = 0; x <= 6; x++) g += L(X(x), Y(0), X(x), Y(20), "f-grid", 0.6) + T(X(x), Y(0) + 14, x, "middle", 10);
      for (let y = 5; y <= 20; y += 5) g += L(X(0), Y(y), X(6.5), Y(y), "f-grid", 0.6) + T(X(0) - 5, Y(y) + 4, y, "end", 10);
      g += L(X(0), Y(0), X(6.6), Y(0), "f-line", 1.4) + L(X(0), Y(0), X(0), Y(21), "f-line", 1.4) + T(X(6.6), Y(0) - 5, s.u, "end", 10, "f-txt muted") + T(X(0) + 4, Y(20.5), "CHF", "start", 10, "f-txt muted");
      // droite passant par les points notés, prolongée jusqu'à l'axe vertical
      if (N.length >= 2) g += `<line x1="${X(0)}" y1="${Y(s.f(0)).toFixed(1)}" x2="${X(6.3)}" y2="${Y(s.f(6.3)).toFixed(1)}" class="vz-droite" style="stroke:${st.m === "g" ? VERT : ROUGE};stroke-width:2;stroke-dasharray:6 4"/>`
        + (st.m === "v" ? `<circle cx="${X(0)}" cy="${Y(5)}" r="5" style="fill:${ROUGE}"/>` + TC(X(0) + 8, Y(5) + 16, "à 0 h : déjà 5 CHF", 11, ROUGE, 800, "start") : `<circle cx="${X(0)}" cy="${Y(0)}" r="5" style="fill:${VERT}"/>` + TC(X(0) + 8, Y(0) - 8, "origine", 11, VERT, 800, "start"));
      for (const x of N) g += `<circle cx="${X(x)}" cy="${Y(s.f(x)).toFixed(1)}" r="5" class="f-dot vz-pt" data-xy="${x},${s.f(x)}"/>`;
      g += `<circle cx="${X(st.x)}" cy="${Y(s.f(st.x)).toFixed(1)}" r="7" style="fill:none;stroke:var(--gold-deep);stroke-width:2"/>`;
      svg.innerHTML = g;
      const cell = (v, b) => `<td style="padding:3px 5px;border:1px solid var(--line)${b ? ";font-weight:800" : ""}">${v}</td>`;
      let t = `<div>${s.nom} : ${s.t} ; ${st.x} ${s.u} → <b>${chf(s.f(st.x))} CHF</b></div>`;
      if (N.length) t += `<table class="small vz-tab" style="border-collapse:collapse;width:100%;text-align:center"><tr><th style="text-align:left">${s.u}</th>${N.map((x) => cell(x)).join("")}</tr><tr><th style="text-align:left">prix</th>${N.map((x) => cell(chf(s.f(x)))).join("")}</tr><tr><th style="text-align:left">prix ÷ ${s.u}</th>${N.map((x) => cell(nb(s.f(x) / x, 2), 1)).join("")}</tr></table>`;
      if (N.length >= 3) t += st.m === "g" ? `<div><b class="vz-v">Proportionnel</b> : prix ÷ boules = 3 à chaque colonne (le coefficient), et les points sont alignés avec l'origine. Deux fois plus de boules, deux fois plus cher.</div>`
        : `<div><b class="vz-v">Pas proportionnel</b> : prix ÷ heures change d'une colonne à l'autre ; les points sont alignés, mais la droite ne passe pas par l'origine (5 CHF déjà payés). ${N.includes(2) && N.includes(4) ? "2 h → 9 CHF, 4 h → 13 CHF : deux fois plus d'heures, mais pas deux fois plus cher." : "Compare 2 h et 4 h."}</div>`;
      else t += `<div class="small muted">Choisis une quantité et note-la dans le tableau (au moins 3 colonnes).</div>`;
      out.innerHTML = t;
      if (+rx.value !== st.x) rx.value = st.x;
    };
    const set = (x) => { st.x = cl(Math.round(+x), 1, 6); draw(); };
    const note = () => { if (st.notes.includes(st.x)) return false; st.notes.push(st.x); draw(); return true; };
    const mode = (m) => { st.m = m; st.notes = []; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rx.addEventListener("input", () => set(rx.value)); box.querySelector(".vz-note").onclick = note;
    Object.assign(ctl, { set, note, mode, ajoute: (...xs) => { for (const x of xs) { set(x); note(); } } }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 29. Pourcentage = barre de 100 : 1 % = un carré = le prix ÷ 100 ----------
  // Le prix est un carré de 100 petits carrés (100 %). L'élève choisit le pourcentage (curseur, jusqu'à 150 % : un second
  // carré se remplit pour une hausse) ; on compte les carrés : p % de 240 = p carrés de 2,40. Prix 240, 60, 15 CHF
  // (défis de pct : 100, 50 → 60, 100 après +25 %).
  const cent = (box) => {
    const PX = [240, 60, 15], c = 13.4, G1 = 12, G2 = 166, Y0 = 24;
    const st = { prix: 240, p: 35 };
    box.innerHTML = `<p class="vz-sens">Un pourcentage, c'est un nombre de carrés sur 100 : 1 % = un carré = le prix divisé par 100.</p>
      ${modes("vz-mode", "prix", PX.map((v) => [String(v), v + " CHF"]), "240")}
      <svg class="fig vz-fig" viewBox="0 0 320 178" role="img" aria-label="un carré de 100 petits carrés"></svg>
      ${range("vz-p", "Pourcentage", 0, 150, 1, st.p)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rp = box.querySelector(".vz-p input");
    const chf = (v) => { const r = Math.round(v * 100) / 100; return Number.isInteger(r) ? String(r).replace(/\B(?=(\d{3})+$)/g, "'") : r.toFixed(2).replace(".", ","); };
    const ctl = { st, kind: "cent" };
    const draw = () => {
      const { p, prix } = st, u = prix / 100;
      let g = TC(G1, Y0 - 8, "100 % = " + chf(prix) + " CHF", 11, BLEU, 800, "start");
      const grille = (x0, n0, lab) => { let h = ""; for (let k = 0; k < 100; k++) { const i = k % 10, j = Math.floor(k / 10), on = n0 + k < p;
          h += `<rect x="${(x0 + i * c).toFixed(1)}" y="${(Y0 + j * c).toFixed(1)}" width="${c - 1}" height="${c - 1}" class="vz-carre" data-on="${on ? 1 : 0}" style="fill:${on ? (n0 ? OR : BLEU) : "var(--line)"};fill-opacity:${on ? 0.8 : 0.35}"/>`; } return h + (lab ? TC(x0, Y0 - 8, lab, 11, OR, 800, "start") : ""); };
      g += grille(G1, 0);
      if (p > 100) g += grille(G2, 100, "en plus : " + (p - 100) + " %");
      else g += TC(G2 + 2, Y0 + 30, "1 carré = 1 %", 12, "var(--ink)", 700, "start") + TC(G2 + 2, Y0 + 50, "= " + chf(prix) + " ÷ 100", 12, "var(--ink)", 700, "start") + TC(G2 + 2, Y0 + 70, "= " + chf(u) + " CHF", 12, BLEU, 800, "start");
      svg.innerHTML = g;
      out.innerHTML = `<div>${p} carrés de ${chf(u)} CHF : <b class="vz-v">${p} % de ${chf(prix)} = ${chf(p * u)} CHF</b></div>`
        + (p > 100 ? `<div class="small">Plus de 100 % : le prix de départ entier, et encore ${p - 100} % (hausse de ${p - 100} % : ${chf(prix)} + ${chf((p - 100) * u)} = ${chf(p * u)}).</div>`
          : `<div class="small muted">${p === 100 ? "100 % : le prix entier." : p === 50 ? "50 % : la moitié." : p === 25 ? "25 % : le quart." : p === 10 ? "10 % : une rangée, le dixième." : "Essaie 10 %, 25 %, 50 %, puis plus de 100 %."}</div>`);
      if (+rp.value !== p) rp.value = p;
    };
    const set = (p) => { st.p = cl(Math.round(+p), 0, 150); draw(); };
    const mode = (m) => { st.prix = +m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rp.addEventListener("input", () => set(rp.value));
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 23. Droite graduée qui zoome : entre deux graduations, dix plus petites (dixièmes, centièmes, millièmes) ----------
  // En haut, l'intervalle « parent » (l'intervalle choisi en doré) ; en bas, le même intervalle agrandi, coupé en 10.
  // L'élève touche un des 10 intervalles pour zoomer (jusqu'aux millièmes), ◀ pour revenir. Deux missions : comparer 6,5 et
  // 6,47 (le plus long n'est pas le plus grand) ; arrondir 8,637 (au dixième : 8,6 ; au centième : 8,64, milieu en pointillé).
  // Jamais 4,5 / 4,12 (Devine de deccomp), 2,7–2,8, 0,09–0,1, 3,07… (défis), 7,96 (Devine de decarr), 3,476, 12,738, 59,97.
  const graduee = (box) => {
    const MIS = { cmp: { n: 6, pts: [[6.5, BLEU], [6.47, ROUGE]] }, arr: { n: 8, pts: [[8.637, ROUGE]] } };
    const X0 = 20, W = 280, YP = 36, YZ = 112;
    const st = { m: "cmp", n: 6, L: 0 };
    box.innerHTML = `<p class="vz-sens">Entre deux graduations, on peut toujours zoomer : dix graduations plus petites apparaissent.</p>
      ${modes("vz-mode", "mission", [["cmp", "Comparer 6,5 et 6,47"], ["arr", "Arrondir 8,637"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 160" role="img" aria-label="droite graduée agrandie"></svg>
      <div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-dez">◀ Dézoomer</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const f = (v, d) => (d <= 0 ? String(Math.round(v)) : v.toFixed(d).replace(".", ","));
    const ctl = { st, kind: "graduee", MIS };
    const draw = () => {
      const { n } = st, lv = st.L, p10 = 10 ** lv, lo = n / p10, w = 1 / p10, pn = Math.floor(n / 10), plo = pn * 10 / p10, k = n % 10;
      const XZ = (v) => X0 + ((v - lo) / w) * W, XP = (v) => X0 + ((v - plo) / (10 * w)) * W;
      const pts = MIS[st.m].pts;
      let g = `<polygon points="${P([[XP(lo), YP], [XP(lo + w), YP], [X0 + W, YZ], [X0, YZ]])}" style="fill:${OR};fill-opacity:0.14"/>`;
      // ligne parent
      g += L(X0, YP, X0 + W, YP, "f-line", 1.4);
      for (let i = 0; i <= 10; i++) g += L(XP(plo + i * w).toFixed(1), YP - 5, XP(plo + i * w).toFixed(1), YP + 5, "f-line", 1);
      g += `<line x1="${XP(lo).toFixed(1)}" y1="${YP}" x2="${XP(lo + w).toFixed(1)}" y2="${YP}" style="stroke:${OR};stroke-width:5"/>`;
      g += T(X0, YP - 10, f(plo, lv - 1), "middle", 10) + T(X0 + W, YP - 10, f(plo + 10 * w, lv - 1), "middle", 10);
      if (k > 1) g += TC(XP(lo), YP - 10, f(lo, lv), 10, OR, 800); if (k < 8) g += TC(XP(lo + w), YP - 10, f(lo + w, lv), 10, OR, 800);
      for (const [v, c] of pts) if (v >= plo - 1e-9 && v <= plo + 10 * w + 1e-9) g += `<circle cx="${XP(v).toFixed(1)}" cy="${YP}" r="3.5" style="fill:${c}"/>`;
      // ligne agrandie : 10 intervalles touchables
      for (let i = 0; i < 10; i++) g += `<rect x="${XZ(lo + i * w / 10).toFixed(1)}" y="${YZ - 22}" width="${(W / 10).toFixed(1)}" height="44" data-i="${i}" class="vz-int" style="fill:transparent;cursor:${lv < 2 ? "pointer" : "default"}"/>`;
      g += L(X0, YZ, X0 + W, YZ, "f-line", 2);
      for (let i = 0; i <= 10; i++) { const x = XZ(lo + i * w / 10), bout = i === 0 || i === 10;
        g += L(x.toFixed(1), YZ - (bout ? 9 : i === 5 ? 7 : 5), x.toFixed(1), YZ + (bout ? 9 : i === 5 ? 7 : 5), "f-line", bout ? 1.8 : 1.1);
        const s = f(lo + i * w / 10, bout && lv === 0 ? 0 : lv + 1);
        g += bout ? TC(x, YZ + 22, s, 11, "var(--ink)", 800) : T(x.toFixed(1), YZ + (i % 2 ? 18 : 31), s, "middle", 9, "f-txt muted"); }
      if (st.m === "arr") { const mid = lo + (Math.floor((8.637 - lo) / (w / 10) + 1e-9) + 0.5) * w / 10;
        if (mid > lo && mid < lo + w) g += L(XZ(mid).toFixed(1), YZ - 16, XZ(mid).toFixed(1), YZ + 8, "f-accent", 1.2, "3 3") + TC(XZ(mid), YZ - 19, "milieu " + f(mid, lv + 2), 9, ROUGE, 700); }
      pts.forEach(([v, c], j) => { if (v < lo - 1e-9 || v > lo + w + 1e-9) return; const x = XZ(v);
        g += `<circle cx="${x.toFixed(1)}" cy="${YZ}" r="5.5" class="vz-mark" data-v="${v}" style="fill:${c};stroke:#fff;stroke-width:1.5"/>` + TC(x, YZ - (st.m === "arr" ? 32 : 14 + 14 * j), f(v, 3).replace(/0+$/, ""), 12, c, 800); });
      svg.innerHTML = g;
      svg.querySelectorAll(".vz-int").forEach((r) => (r.onclick = () => zoom(+r.dataset.i)));
      // texte
      const unite = ["dixièmes", "centièmes", "millièmes"][lv], a = f(lo, lv), b = f(lo + w, lv);
      let t = `<div>Entre ${a} et ${b} : 10 ${unite}${lv ? ` (${a} = ${f(lo, lv + 1)} et ${b} = ${f(lo + w, lv + 1)})` : ""}.</div>`;
      if (st.m === "cmp") {
        t += lv === 0 ? `<div class="small muted">Touche l'intervalle où se trouve 6,47 pour zoomer.</div><div>6,47 est à gauche de 6,5 : <b class="vz-v">6,47 &lt; 6,5</b>, même s'il a plus de chiffres.</div>`
          : lo <= 6.47 && 6.47 < lo + w ? `<div>6,5 = 6,50 et 6,47 : 47 centièmes, c'est moins que 50 centièmes : <b class="vz-v">6,47 &lt; 6,50</b>.</div>`
          : `<div class="small muted">6,47 n'est pas dans cet intervalle : dézoome.</div>`;
      } else {
        const v = 8.637, pas = w / 10;
        if (v >= lo && v < lo + w) { const g0 = lo + Math.floor((v - lo) / pas + 1e-9) * pas, g1 = g0 + pas, r = v - g0 < g1 - v ? g0 : g1;
          t += `<div>8,637 est entre ${f(g0, lv + 1)} et ${f(g1, lv + 1)}, plus près de ${f(r, lv + 1)} : <b class="vz-v">arrondi au ${["dixième", "centième", "millième"][lv]} : ${f(r, lv + 1)}</b>.</div>`
            + (lv < 2 ? `<div class="small muted">Zoome sur cet intervalle pour arrondir au ${["centième", "millième"][lv]}.</div>` : `<div class="small muted">Aux millièmes, 8,637 tombe pile sur une graduation.</div>`);
        } else t += `<div class="small muted">8,637 n'est pas dans cet intervalle : dézoome.</div>`;
      }
      out.innerHTML = t;
      box.querySelector(".vz-dez").disabled = lv === 0;
    };
    const zoom = (i) => { if (st.L >= 2) return false; st.n = st.n * 10 + cl(Math.round(+i), 0, 9); st.L++; draw(); return true; };
    const dezoom = () => { if (!st.L) return false; st.n = Math.floor(st.n / 10); st.L--; draw(); return true; };
    const mode = (m) => { st.m = m; st.n = MIS[m].n; st.L = 0; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); box.querySelector(".vz-dez").onclick = dezoom;
    Object.assign(ctl, { zoom, dezoom, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 27. Symétrie = pliage : on plie la feuille le long de l'axe, le drapeau se décalque de l'autre côté ----------
  // Un drapeau (asymétrique, pour voir qu'il est retourné) au pied P, déplaçable sur le quadrillage (poignée dorée).
  // Curseur « plier » 0 → 180° : la moitié de feuille tourne autour de l'axe (Oy ou Ox), le décalque rouge arrive sur l'image ;
  // symétrie de centre O : demi-tour autour de O. À 180° : P et P′, le segment PP′ et son milieu sur l'axe (ou en O).
  // Jamais A(4 ; 1) (Devine), B(−2 ; 3), C(3 ; 2), D(−1 ; −2) (défis) comme départ : P(2 ; 1).
  const pliage = (box) => {
    const FL = [[0, 0], [0, 3], [2, 2.4], [0, 1.8]], X = (v) => 150 + v * 24, Y = (v) => 136 - v * 24;
    const st = { m: "v", a: 2, b: 1, t: 0 };
    box.innerHTML = `<p class="vz-sens">Symétrie axiale : on plie la feuille le long de l'axe, la figure se décalque de l'autre côté, à la même distance.</p>
      ${modes("vz-mode", "symétrie", [["v", "Axe Oy"], ["h", "Axe Ox"], ["c", "Centre O"]])}
      <svg class="fig vz-fig" viewBox="0 0 300 272" role="img" aria-label="un drapeau sur un quadrillage et son image" style="touch-action:none"></svg>
      ${range("vz-t", "Plier", 0, 180, 5, 0)}<div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-tout">Plier jusqu'au bout</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rt = box.querySelector(".vz-t input");
    const z = (v) => String(Math.round(v * 1e9) / 1e9 + 0).replace("-", "−"), co = (x, y) => `(${z(x)} ; ${z(y)})`;
    // image au temps t (degrés) du point (x ; y)
    const im = (x, y, t) => { const r = (t * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
      return st.m === "v" ? [x * c, y] : st.m === "h" ? [x, y * c] : [x * c - y * s, x * s + y * c]; };
    const ctl = { st, kind: "pliage" };
    const drap = (pts, col, op, cls) => `<g class="${cls}" data-pts="${pts.map((p) => p.map((v) => +v.toFixed(6)).join(",")).join(";")}"><line x1="${X(pts[0][0]).toFixed(1)}" y1="${Y(pts[0][1]).toFixed(1)}" x2="${X(pts[1][0]).toFixed(1)}" y2="${Y(pts[1][1]).toFixed(1)}" style="stroke:${col};stroke-width:3;stroke-opacity:${op}"/>`
      + `<polygon points="${P([pts[1], pts[2], pts[3]].map(([x, y]) => [X(x), Y(y)]))}" style="fill:${col};fill-opacity:${0.55 * op};stroke:${col};stroke-width:1.4;stroke-opacity:${op}"/></g>`;
    const draw = () => {
      const { a, b, t, m } = st, fin = t === 180, pts = FL.map(([x, y]) => [a + x, b + y]), cp = pts.map(([x, y]) => im(x, y, t));
      let g = "";
      for (let v = -5; v <= 5; v++) g += L(X(v), Y(-5), X(v), Y(5), "f-grid", 0.7) + L(X(-5), Y(v), X(5), Y(v), "f-grid", 0.7);
      // la moitié de feuille qui se plie (axiale) ; le côté de la figure
      if (m !== "c" && t > 0 && !fin) { const sg = m === "v" ? Math.sign(a + 1) || 1 : Math.sign(b + 1) || 1, e = 5.3 * sg * Math.cos((t * Math.PI) / 180);
        g += m === "v" ? `<rect x="${Math.min(X(0), X(e)).toFixed(1)}" y="${Y(5.3)}" width="${Math.abs(X(e) - X(0)).toFixed(1)}" height="${(10.6 * 24).toFixed(1)}" style="fill:${OR};fill-opacity:${t > 90 ? 0.22 : 0.12}"/>`
          : `<rect x="${X(-5.3)}" y="${Math.min(Y(0), Y(e)).toFixed(1)}" width="${(10.6 * 24).toFixed(1)}" height="${Math.abs(Y(e) - Y(0)).toFixed(1)}" style="fill:${OR};fill-opacity:${t > 90 ? 0.22 : 0.12}"/>`; }
      g += L(X(-5.5), Y(0), X(5.5), Y(0), m === "h" ? "f-accent" : "f-line", m === "h" ? 2.6 : 1.3) + L(X(0), Y(5.5), X(0), Y(-5.5), m === "v" ? "f-accent" : "f-line", m === "v" ? 2.6 : 1.3);
      g += T(X(5.5), Y(0) - 5, "x", "end", 11) + T(X(0) + 5, Y(5.5) + 9, "y", "start", 11) + T(X(0) - 4, Y(0) + 13, "O", "end", 11);
      if (m === "c") { g += `<circle cx="${X(0)}" cy="${Y(0)}" r="4.5" style="fill:${ROUGE}"/>`;
        if (t > 0) { const r = Math.hypot(a, b), a0 = (Math.atan2(b, a) * 180) / Math.PI; g += `<path d="${secteur(X(0), Y(0), r * 24, a0, a0 + t).replace(/^M[^L]*L/, "M")}" style="fill:none;stroke:${ROUGE};stroke-width:1.2;stroke-dasharray:3 3"/>`; } }
      g += drap(pts, BLEU, 1, "vz-fig0");
      if (t > 0) g += drap(cp, ROUGE, m !== "c" && t > 90 && !fin ? 0.6 : 1, "vz-copie");
      if (fin) { const [xp, yp] = cp[0], mx = (a + xp) / 2, my = (b + yp) / 2;
        g += L(X(a), Y(b), X(xp).toFixed(1), Y(yp).toFixed(1), "f-accent", 1.3, "5 4") + `<circle cx="${X(mx).toFixed(1)}" cy="${Y(my).toFixed(1)}" r="3.5" class="vz-milieu" style="fill:var(--ink)"/>`
          + `<circle cx="${X(xp).toFixed(1)}" cy="${Y(yp).toFixed(1)}" r="4" style="fill:${ROUGE}"/>` + TC(X(xp) + (xp < 0 ? -7 : 7), Y(yp) + (yp > b || (yp === b && b < 0) ? -8 : 15), "P′", 13, ROUGE, 800, xp < 0 ? "end" : "start"); }
      g += `<g data-h="P" class="vz-poig" style="cursor:grab;touch-action:none"><circle cx="${X(a)}" cy="${Y(b)}" r="20" fill="transparent"/><circle cx="${X(a)}" cy="${Y(b)}" r="8" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>` + TC(X(a) + (a < 0 ? -11 : 11), Y(b) + 15, "P", 13, BLEU, 800, a < 0 ? "end" : "start");
      svg.innerHTML = g;
      const [xp, yp] = im(a, b, 180), dist = m === "v" ? Math.abs(a) : m === "h" ? Math.abs(b) : null;
      out.innerHTML = fin ? `<div>P${co(a, b)} → <b class="vz-v">P′${co(xp, yp)}</b></div><div class="small">${m === "v" ? `Même hauteur ; même distance à l'axe (${z(dist)} carreau${dist > 1 ? "x" : ""}), de l'autre côté. Le drapeau est retourné.`
          : m === "h" ? `Même abscisse ; même distance à l'axe (${z(dist)} carreau${dist > 1 ? "x" : ""}), de l'autre côté. Le drapeau est retourné.`
          : "Demi-tour autour de O : O est le milieu de PP′. Le drapeau n'est pas retourné, il a la tête en bas."}</div>`
        : `<div>P${co(a, b)} ; ${t ? "on plie… " + t + "°" : "déplace le drapeau (poignée dorée), puis plie."}</div><div class="small muted">${m === "c" ? "Centre O : on fait un demi-tour (180°) autour de O." : "La feuille tourne autour de l'axe comme une page de livre."}</div>`;
      if (+rt.value !== t) rt.value = t;
    };
    const set = (t) => { st.t = cl(Math.round(+t / 5) * 5, 0, 180); draw(); };
    const place = (a, b) => { const na = cl(Math.round(+a), -5, 3), nb2 = cl(Math.round(+b), -5, 2); if (na === st.a && nb2 === st.b) return; st.a = na; st.b = nb2; draw(); };
    const mode = (m) => { st.m = m; st.t = 0; presse(box, ".vz-mode", m); box.querySelector(".vz-sens").textContent = m === "c" ? "Symétrie centrale : un demi-tour autour de O ; O est le milieu entre la figure et son image." : SENS; draw(); };
    const SENS = box.querySelector(".vz-sens").textContent;
    segOn(box, ".vz-mode", mode); rt.addEventListener("input", () => set(rt.value)); box.querySelector(".vz-tout").onclick = () => set(180);
    poignees(svg, (id, x, y) => place((x - 150) / 24, (136 - y) / 24));
    Object.assign(ctl, { set, place, mode, im }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 31. PGDC = le plus grand carré qui pave le rectangle (algorithme d'Euclide en carrés) ----------
  // L'élève coupe, un par un, le plus grand carré possible dans ce qui reste du rectangle. Le dernier carré pave tout : il
  // pave les carrés plus grands, donc les deux côtés ; son côté est le PGDC. Divisions d'Euclide écrites à la fin, puis
  // « Voir le quadrillage » : le petit carré pave tout le rectangle. Jamais 6 et 8, 12 × 18 (défis d'arith), 24 et 36,
  // ni les nombres du diagramme de Venn (36 et 60, 40 et 28, 45 et 75).
  const EUC = [[21, 15], [35, 14], [32, 20], [13, 8]];
  const euclide = (box) => {
    const COL = [OR, BLEU, VERT, ROUGE, "#8a5cd1"];
    const st = { i: 0, n: 0, gr: false };
    box.innerHTML = `<p class="vz-sens">Coupe le plus grand carré possible, encore et encore : le dernier carré pave tout le rectangle. Son côté est le PGDC.</p>
      <div class="seg vz-mode" role="group" aria-label="rectangle">${EUC.map(([a, b], i) => `<button type="button" data-m="${i}" aria-pressed="${!i}">${a} × ${b}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 196" role="img" aria-label="rectangle découpé en carrés"></svg>
      <div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-coupe">✂ Couper le plus grand carré</button><button type="button" class="vz-grille">Voir le quadrillage</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), bc = box.querySelector(".vz-coupe"), bg = box.querySelector(".vz-grille");
    const carres = (a, b) => { const r = []; let x = 0, y = 0, w = a, h = b; while (w > 0 && h > 0) { if (w >= h) { r.push([x, y, h]); x += h; w -= h; } else { r.push([x, y, w]); y += w; h -= w; } } return r; };
    const ctl = { st, kind: "euclide", EUC, carres };
    const draw = () => {
      const [a, b] = EUC[st.i], C = carres(a, b), k = Math.min(280 / a, 164 / b), x0 = (320 - a * k) / 2, y0 = 8, fin = st.n === C.length, g0 = C[C.length - 1][2];
      const cotes = [...new Set(C.map((c) => c[2]))];
      let g = `<rect x="${x0.toFixed(1)}" y="${y0}" width="${(a * k).toFixed(1)}" height="${(b * k).toFixed(1)}" style="fill:var(--line);fill-opacity:0.35"/>`;
      // 06.12 : étiquettes APRÈS le quadrillage, sur un halo de la couleur du carré (le pointillé passait sur le « 8 » au centre)
      let lab = "";
      C.slice(0, st.n).forEach(([x, y, s], j) => { const c = COL[cotes.indexOf(s) % COL.length], px = x0 + x * k, py = y0 + y * k, fz = Math.min(15, (s * k) / 2.4);
        g += `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${(s * k).toFixed(1)}" height="${(s * k).toFixed(1)}" class="vz-carre" data-r="${x},${y},${s}" style="fill:${c};fill-opacity:${j === st.n - 1 && !fin ? 0.75 : 0.45};stroke:#fff;stroke-width:1.5"/>`;
        if (fz >= 7) { const cx = px + (s * k) / 2, cy = py + (s * k) / 2, hw = fz * 0.42 * String(s).length + 3, hh = fz * 0.62;
          lab += `<rect x="${(cx - hw).toFixed(1)}" y="${(cy - hh).toFixed(1)}" width="${(2 * hw).toFixed(1)}" height="${(2 * hh).toFixed(1)}" rx="3" style="fill:#fff;fill-opacity:0.85"/>` + TC(cx, cy + fz * 0.35, s, fz, "var(--ink)", 800); } });
      if (st.gr && fin) for (let u = g0; u < Math.max(a, b); u += g0) { if (u < a) g += L((x0 + u * k).toFixed(1), y0, (x0 + u * k).toFixed(1), (y0 + b * k).toFixed(1), "f-line", 0.8, "3 2"); if (u < b) g += L(x0.toFixed(1), (y0 + u * k).toFixed(1), (x0 + a * k).toFixed(1), (y0 + u * k).toFixed(1), "f-line", 0.8, "3 2"); }
      g += lab;
      g += `<rect x="${x0.toFixed(1)}" y="${y0}" width="${(a * k).toFixed(1)}" height="${(b * k).toFixed(1)}" style="fill:none;stroke:var(--ink);stroke-width:2"/>`;
      g += TC(x0 + (a * k) / 2, y0 + b * k + 14, a, 11, "var(--ink)", 700) + TC(x0 - 4, y0 + (b * k) / 2 + 4, b, 11, "var(--ink)", 700, "end");
      svg.innerHTML = g;
      // divisions d'Euclide : un groupe de carrés de même côté = une division
      const div = []; let r0 = a, r1 = b; if (r1 > r0) [r0, r1] = [r1, r0]; while (r1) { div.push(`${r0} = ${Math.floor(r0 / r1)} · ${r1} + ${r0 % r1}`); [r0, r1] = [r1, r0 % r1]; }
      const reste = C.length > st.n ? "Il reste un rectangle : coupe encore." : "";
      out.innerHTML = !st.n ? `<div>Rectangle ${a} × ${b}. Quel est le plus grand carré qu'on peut y couper ?</div>`
        : !fin ? `<div>${st.n} carré${st.n > 1 ? "s" : ""} coupé${st.n > 1 ? "s" : ""} (côtés : ${C.slice(0, st.n).map((c) => c[2]).join(" ; ")}). ${reste}</div>`
        : `<div>Plus rien ne reste : le dernier carré, de côté ${g0}, pave les carrés plus grands, donc tout le rectangle. <b class="vz-v">PGDC(${a} ; ${b}) = ${g0}</b></div>`
          + `<div class="small">Les divisions d'Euclide : ${div.join(" ; ")}.${g0 === 1 ? " PGDC = 1 : " + a + " et " + b + " sont premiers entre eux." : ""}</div>`
          + (st.gr ? `<div class="small">${a} = ${a / g0} · ${g0} et ${b} = ${b / g0} · ${g0} : ${(a / g0) * (b / g0)} carrés de côté ${g0}.</div>` : "");
      bc.disabled = fin; bg.disabled = !fin; bg.setAttribute("aria-pressed", String(st.gr));
    };
    const coupe = () => { const [a, b] = EUC[st.i]; if (st.n >= carres(a, b).length) return false; st.n++; draw(); return true; };
    const cas = (i) => { st.i = cl(+i, 0, EUC.length - 1); st.n = 0; st.gr = false; presse(box, ".vz-mode", st.i); draw(); };
    const grille = (on = !st.gr) => { const [a, b] = EUC[st.i]; if (st.n < carres(a, b).length) return false; st.gr = !!on; draw(); return true; };
    segOn(box, ".vz-mode", cas); bc.onclick = coupe; bg.onclick = () => grille();
    Object.assign(ctl, { coupe, cas, grille, tout: () => { while (coupe()); } }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 32. Puissances = doublements : les grains de riz sur l'échiquier ----------
  // Case 1 : 1 grain ; chaque case suivante double. L'élève touche une case : nombre de grains écrit en puissance de 2 (et en
  // entier, BigInt), masse (1 grain ≈ 0,025 g) et une comparaison. Deuxième case touchée : de l'une à l'autre, autant de
  // doublements que de cases d'écart, × 2ⁿ. On n'écrit jamais 2⁰ ni d'exposant négatif (Devine et défis de puiss : 2⁻³, 2⁰,
  // 1/2, 1/8), ni 2⁵ · 2³ (défi « plus »).
  const echiquier = (box) => {
    const c = 32, X0 = 32, Y0 = 6, SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = (n) => String(n).split("").map((d) => SUP[+d]).join("");
    const st = { n: 11, ref: null };
    box.innerHTML = `<p class="vz-sens">Chaque case double le nombre de grains : l'exposant compte les doublements.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 270" role="img" aria-label="échiquier de 64 cases, les grains doublent à chaque case" style="touch-action:manipulation"></svg>
      ${range("vz-n", "Case", 1, 64, 1, st.n)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rn = box.querySelector(".vz-n input");
    const ent = (k) => (2n ** BigInt(k)).toString().replace(/\B(?=(\d{3})+$)/g, "'");
    const pw = (k) => (k ? "2" + sup(k) : "1");
    const masse = (k) => { const g = 2 ** k * 0.025, f = (v) => nb(v, v < 10 ? 1 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
      const m = g < 1000 ? f(g) + " g" : g < 1e6 ? f(g / 1000) + " kg" : g < 1e12 ? f(g / 1e6) + " t" : g < 1e15 ? f(g / 1e12) + " millions de tonnes" : f(g / 1e15) + " milliards de tonnes";
      const an = g / 1e6 / 5.2e8; // récolte mondiale de riz ≈ 520 millions de tonnes par an
      const cmp = k < 6 ? "à peine visible sur la balance" : k < 13 ? "une poignée de riz" : k < 17 ? "un paquet de riz" : k < 23 ? "un gros sac" : k < 28 ? "une voiture" : k < 34 ? "des camions" : k < 41 ? "un cargo" : k < 48 ? "des centaines de cargos" : k < 54 ? "la récolte de riz d'un grand pays" : "≈ " + nb(an, an < 10 ? 1 : 0) + " année" + (an >= 2 ? "s" : "") + " de récolte mondiale de riz";
      return m + " (" + cmp + ")"; };
    const ctl = { st, kind: "echiquier", ent };
    const draw = () => {
      let g = "";
      for (let i = 0; i < 64; i++) { const r = Math.floor(i / 8), q = r % 2 ? 7 - i % 8 : i % 8, x = X0 + q * c, y = Y0 + (7 - r) * c, k = i, sel = i + 1 === st.n, rf = i + 1 === st.ref;
        g += `<g class="vz-case" data-n="${i + 1}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${c - 1}" height="${c - 1}" style="fill:${OR};fill-opacity:${(0.1 + 0.75 * (k / 63)).toFixed(2)};stroke:${sel ? BLEU : rf ? ROUGE : "none"};stroke-width:3"/>`
          + TC(x + c / 2 - 0.5, y + c / 2 + 4, k < 10 ? String(2 ** k) : pw(k), k < 10 ? 10 : 11, sel ? BLEU : rf ? ROUGE : "var(--ink)", sel || rf ? 800 : 600) + "</g>"; }
      // le chemin des cases (serpentin) : flèches de rangée
      for (let r = 0; r < 7; r++) { const x = r % 2 ? X0 - 6 : X0 + 8 * c + 5, y = Y0 + (7 - r) * c - 1; g += TC(x, y + 4, "↑", 11, "var(--muted)", 700); }
      g += TC(X0 - 6, Y0 + 7 * c + c / 2 + 4, "→", 11, "var(--muted)", 700);
      svg.innerHTML = g;
      svg.querySelectorAll(".vz-case").forEach((e) => (e.onclick = () => touche(+e.dataset.n)));
      const k = st.n - 1;
      let t = `<div>Case ${st.n} : ${k ? `${k} doublement${k > 1 ? "s" : ""} → <b class="vz-v">${pw(k)} = ${ent(k)} grains</b>` : `<b class="vz-v">1 grain</b>, le départ`}</div><div class="small">≈ ${masse(k)}</div>`;
      if (st.ref != null && st.ref !== st.n) { const d = Math.abs(st.n - st.ref), [p, q] = st.n > st.ref ? [st.ref, st.n] : [st.n, st.ref];
        t += `<div>De la case ${p} à la case ${q} : ${d} doublement${d > 1 ? "s" : ""}, <b class="vz-rap">× 2${sup(d)} = × ${ent(d)}</b>${p > 1 ? ` : ${pw(p - 1)} · 2${sup(d)} = ${pw(q - 1)}` : ""}.</div>`; }
      else t += `<div class="small muted">Touche une autre case pour comparer.</div>`;
      out.innerHTML = t;
      if (+rn.value !== st.n) rn.value = st.n;
    };
    const touche = (n) => { n = cl(Math.round(+n), 1, 64); if (n === st.n) return; st.ref = st.n; st.n = n; draw(); };
    const set = (n) => { st.n = cl(Math.round(+n), 1, 64); st.ref = null; draw(); };
    rn.addEventListener("input", () => set(rn.value));
    Object.assign(ctl, { touche, set, masse }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 30. Volume du prisme = empilement de tranches : aire de la base × hauteur ----------
  // Trois bases qui ne sont pas des rectangles (triangle 7,5 cm², L 11 cm², trapèze 15 cm²) ; l'élève empile des tranches
  // de 1 cm (bouton ou curseur) : chaque tranche a la forme de la base et vaut « aire de la base × 1 cm ». Perspective
  // cavalière, faces cachées par l'ordre de dessin. Jamais le pavé 4 × 3 × 2 ni 24 (Devine de vol), ni les bases 4 × 3,
  // 5 × 2, triangle de 6 cm² et les volumes 36, 70, 48 (défis) : aucun multiple ≤ 8 de 7,5, 11 ou 15 n'en fait partie.
  const PRI = { tri: { nom: "triangle", pts: [[0, 0], [5, 0], [1.5, 3]], A: 7.5, calc: "5 · 3 ÷ 2 = 7,5" },
    L: { nom: "en L", pts: [[0, 0], [5, 0], [5, 1], [3, 1], [3, 3], [0, 3]], A: 11, calc: "5 · 1 + 3 · 2 = 11" }, // 06.12 : L peu profond (le bras de 5 cm en profondeur semblait flotter)
    trap: { nom: "trapèze", pts: [[0, 0], [7, 0], [5, 3], [2, 3]], A: 15, calc: "(7 + 3) · 3 ÷ 2 = 15" } };
  const tranches = (box) => {
    const ox = 0.6 * Math.cos(0.7), oy = 0.6 * Math.sin(0.7), HM = 6;
    const st = { m: "L", h: 3 };
    box.innerHTML = `<p class="vz-sens">Un prisme, c'est une pile de tranches qui ont toutes la forme de la base : volume = aire de la base × hauteur.</p>
      ${modes("vz-mode", "base", Object.entries(PRI).map(([k, b]) => [k, "Base " + b.nom]), "L")}
      <svg class="fig vz-fig" viewBox="0 0 320 250" role="img" aria-label="prisme fait de tranches empilées"></svg>
      ${range("vz-h", "Hauteur (cm)", 1, HM, 1, st.h)}<div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-plus">+ Empiler une tranche</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rh = box.querySelector(".vz-h input");
    const ctl = { st, kind: "tranches", PRI };
    const draw = () => {
      const B = PRI[st.m], xs = B.pts.map((p) => p[0]), zs = B.pts.map((p) => p[1]), zm = Math.max(...zs), wx = Math.max(...xs) + zm * ox;
      const Y0 = 238, u = Math.min(250 / wx, (Y0 - 26) / (HM + zm * oy)), X0 = (320 - wx * u) / 2 + 12;
      const pr = (x, y, z) => [X0 + (x + z * ox) * u, Y0 - (y + z * oy) * u];
      const n = B.pts.length, aire2 = (q) => q.reduce((s, p, i) => { const r = q[(i + 1) % q.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0);
      // faces latérales visibles : même orientation à l'écran que la face avant (arête z = 0) ; de la plus lointaine à la plus proche
      const quad = (i, y) => { const a = B.pts[i], b = B.pts[(i + 1) % n]; return [pr(a[0], y, a[1]), pr(b[0], y, b[1]), pr(b[0], y + 1, b[1]), pr(a[0], y + 1, a[1])]; };
      const sv = Math.sign(aire2(quad(0, 0)));
      const vis = B.pts.map((a, i) => i).filter((i) => Math.sign(aire2(quad(i, 0))) === sv).sort((i, j) => (B.pts[j][1] + B.pts[(j + 1) % n][1]) - (B.pts[i][1] + B.pts[(i + 1) % n][1]));
      let g = `<polygon points="${P(B.pts.map(([x, z]) => pr(x, 0, z)))}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3"/>`;
      for (let k = 0; k < st.h; k++) { const der = k === st.h - 1, cs = der ? "#f0d27a" : k % 2 ? "#bcd3f3" : "#cfe0f7", ct = der ? "#f8e5a8" : "#e6eefb";
        g += `<g class="vz-tranche" data-y="${k}">`;
        for (const i of vis) g += `<polygon points="${P(quad(i, k))}" style="fill:${cs};stroke:var(--ink);stroke-width:0.8"/>`;
        g += `<polygon points="${P(B.pts.map(([x, z]) => pr(x, k + 1, z)))}" class="vz-dessus" style="fill:${ct};stroke:var(--ink);stroke-width:${der ? 1.4 : 0.8}"/></g>`; }
      // cote de hauteur, à gauche ; étiquette de la tranche du dessus, au-dessus du solide
      const [hx, hy0] = pr(0, 0, 0), [, hy1] = pr(0, st.h, 0);
      g += L((hx - 10).toFixed(1), hy0.toFixed(1), (hx - 10).toFixed(1), hy1.toFixed(1), "f-accent", 1.4) + TC(hx - 14, (hy0 + hy1) / 2 + 4, st.h + " cm", 11, ROUGE, 800, "end");
      const yt = Math.min(...B.pts.map(([x, z]) => pr(x, st.h, z)[1]));
      g += TC(160, yt - 8, "1 tranche = " + nb(B.A, 1) + " cm³", 12, "#b07d00", 800);
      svg.innerHTML = g;
      out.innerHTML = `<div>Base ${B.nom} : aire = ${B.calc} cm² ; une tranche de 1 cm d'épaisseur = ${nb(B.A, 1)} cm³.</div>`
        + `<div>${st.h} tranche${st.h > 1 ? "s" : ""} : <b class="vz-v">V = ${nb(B.A, 1)} · ${st.h} = ${nb(B.A * st.h, 1)} cm³</b></div>`;
      if (+rh.value !== st.h) rh.value = st.h; box.querySelector(".vz-plus").disabled = st.h >= HM;
    };
    const set = (h) => { st.h = cl(Math.round(+h), 1, HM); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rh.addEventListener("input", () => set(rh.value)); box.querySelector(".vz-plus").onclick = () => set(st.h + 1);
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 34. Même périmètre, aire différente : la corde de 20 m ----------
  // Rectangle : l'élève fait glisser la longueur (curseur ou poignée) ; largeur = 10 − longueur, l'aire se lit sur le
  // graphique (le carré 5 × 5 gagne, 25 m²). « Autres formes » : triangle équilatéral, carré, hexagone, disque de même
  // périmètre 20 m, plus c'est rond, plus c'est grand. Jamais 7,5 × 4, le carré de 34 cm ni le jardin en L (défis de perim).
  const enclos = (box) => {
    const k = 11.5, G = { x0: 172, x1: 312, y0: 128, y1: 14 };
    const st = { m: "rect", L: 8 };
    box.innerHTML = `<p class="vz-sens">Même corde, même périmètre, mais pas la même aire : plus l'enclos est « carré », plus il est grand.</p>
      ${modes("vz-mode", "forme", [["rect", "Rectangles"], ["formes", "Autres formes"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 156" role="img" aria-label="enclos fermé par une corde de 20 m" style="touch-action:none"></svg>
      ${range("vz-L", "Longueur (m)", 0.5, 9.5, 0.5, st.L)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rL = box.querySelector(".vz-L input"), lab = box.querySelector(".vz-L");
    const GX = (L) => G.x0 + (L / 10) * (G.x1 - G.x0), GY = (a) => G.y0 - (a / 25) * (G.y0 - G.y1);
    const FORMES = [["triangle", 3, 100 / (3 * Math.sqrt(3))], ["carré", 4, 25], ["hexagone", 6, (3 * Math.sqrt(3) / 2) * (20 / 6) ** 2], ["disque", 0, 100 / Math.PI]];
    const ctl = { st, kind: "enclos", FORMES };
    const draw = () => {
      let g = "";
      if (st.m === "rect") {
        const Lo = st.L, l = 10 - Lo, A = Lo * l, x = 12, y = 140 - l * k;
        g += `<rect x="${x}" y="${y.toFixed(1)}" width="${(Lo * k).toFixed(1)}" height="${(l * k).toFixed(1)}" class="vz-enclos" data-a="${A}" style="fill:${VERT};fill-opacity:0.25;stroke:#8a5a2b;stroke-width:3"/>`;
        g += TC(x + (Lo * k) / 2, 152, nb(Lo, 1) + " m", 11, "var(--ink)", 700) + TC(x + Lo * k + 4, y + (l * k) / 2 + 4, nb(l, 1) + " m", 11, "var(--ink)", 700, "start");
        if (l * k > 18 && Lo * k > 64) g += TC(x + (Lo * k) / 2, y + (l * k) / 2 + 5, nb(A, 2) + " m²", 13, VERT, 800);
        g += `<g data-h="L" style="cursor:ew-resize;touch-action:none"><circle cx="${(x + Lo * k).toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="transparent"/><circle cx="${(x + Lo * k).toFixed(1)}" cy="${y.toFixed(1)}" r="7" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>`;
        // graphique aire(longueur)
        g += L(G.x0, G.y0, G.x1 + 4, G.y0, "f-line", 1.2) + L(G.x0, G.y0, G.x0, G.y1 - 4, "f-line", 1.2) + T((G.x0 + G.x1) / 2, G.y0 + 25, "longueur (m)", "middle", 9, "f-txt muted") + T(G.x0 + 3, G.y1 - 6, "aire (m²)", "start", 9, "f-txt muted");
        for (const v of [5, 10]) g += T(GX(v), G.y0 + 13, v, "middle", 9); for (const a of [10, 20, 25]) g += T(G.x0 - 3, GY(a) + 3, a, "end", 9) + L(G.x0, GY(a), G.x1, GY(a), "f-grid", 0.6);
        let d = ""; for (let t = 0; t <= 100; t++) { const v = t / 10; d += (t ? "L" : "M") + GX(v).toFixed(1) + "," + GY(v * (10 - v)).toFixed(1); }
        g += `<path d="${d}" style="fill:none;stroke:${VERT};stroke-width:2"/><circle cx="${GX(Lo).toFixed(1)}" cy="${GY(A).toFixed(1)}" r="5" class="vz-gpt" style="fill:${OR};stroke:#fff;stroke-width:1.5"/>`;
        out.innerHTML = `<div>${nb(Lo, 1)} m + ${nb(l, 1)} m + ${nb(Lo, 1)} m + ${nb(l, 1)} m = 20 m ; aire ${nb(Lo, 1)} · ${nb(l, 1)} = <b class="vz-v">${nb(A, 2)} m²</b></div>`
          + `<div class="small ${Lo === 5 ? "" : "muted"}">${Lo === 5 ? "Le carré 5 × 5 : 25 m², la plus grande aire de tous les rectangles de périmètre 20 m." : "Même périmètre pour tous ; cherche l'aire la plus grande."}</div>`;
      } else {
        const xs = [42, 120, 198, 276], cy = 62, s = 6.6;
        FORMES.forEach(([nom, n, A], i) => { const cx = xs[i];
          if (n) { const R = (20 / n) / (2 * Math.sin(Math.PI / n)) * s, a0 = n === 4 ? 45 : 90; g += `<polygon points="${P([...Array(n)].map((_, j) => arcPt(cx, cy, R, a0 + (360 * j) / n)))}" class="vz-forme" data-a="${A}" style="fill:${VERT};fill-opacity:0.25;stroke:#8a5a2b;stroke-width:2.5"/>`; }
          else g += `<circle cx="${cx}" cy="${cy}" r="${((20 / (2 * Math.PI)) * s).toFixed(1)}" class="vz-forme" data-a="${A}" style="fill:${VERT};fill-opacity:0.25;stroke:#8a5a2b;stroke-width:2.5"/>`;
          g += TC(cx, 112, nom, 11, "var(--ink)", 700) + TC(cx, 128, (Number.isInteger(A) ? "" : "≈ ") + nb(A, 1) + " m²", 12, VERT, 800);
          g += `<rect x="${cx - 30}" y="138" width="${((A / 32) * 60).toFixed(1)}" height="8" style="fill:${VERT};fill-opacity:0.6"/>`; });
        out.innerHTML = `<div>Quatre enclos fermés par la même corde de 20 m : <b class="vz-v">plus la forme est ronde, plus l'aire est grande</b> (le disque : ≈ 31,8 m²).</div>`;
      }
      lab.style.display = st.m === "rect" ? "" : "none";
      svg.innerHTML = g;
      if (+rL.value !== st.L) rL.value = st.L;
    };
    const set = (L) => { st.L = cl(Math.round(+L * 2) / 2, 0.5, 9.5); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rL.addEventListener("input", () => set(rL.value));
    poignees(svg, (id, x) => set((x - 12) / k));
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 35. Peut-on fermer le triangle ? trois bâtons qui pivotent (inégalité triangulaire) ----------
  // Le plus long bâton est posé ; les deux autres pivotent autour de ses bouts (poignées dorées ou curseurs d'angle). Les
  // bouts se rejoignent seulement si les deux petits bâtons ensemble dépassent le grand : 3 + 4 < 8 (il manque 1), 3 + 5 = 8
  // (triangle aplati), 5 + 6 > 8 (fermé). « Les cercles » : tous les endroits que chaque bout peut atteindre.
  const BAT = [[3, 4, 8], [3, 5, 8], [5, 6, 8]];
  const batons = (box) => {
    const u = 32, AX = 32, AY = 200, D = Math.PI / 180;
    const st = { i: 0, al: 60, be: 50, cer: false };
    box.innerHTML = `<p class="vz-sens">Les deux petits bâtons ne ferment le triangle que si, mis bout à bout, ils sont plus longs que le grand.</p>
      <div class="seg vz-mode" role="group" aria-label="bâtons">${BAT.map((b, i) => `<button type="button" data-m="${i}" aria-pressed="${!i}">${b.join(", ")}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 230" role="img" aria-label="trois bâtons : peut-on fermer le triangle ?" style="touch-action:none"></svg>
      <div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-ferme">Fermer au mieux</button><button type="button" class="vz-cer">Les cercles</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const ctl = { st, kind: "batons", BAT };
    const bouts = () => { const [a, b, c] = BAT[st.i]; return [[a * Math.cos(st.al * D), a * Math.sin(st.al * D)], [c - b * Math.cos(st.be * D), b * Math.sin(st.be * D)]]; };
    const X = (x) => AX + x * u, Y = (y) => AY - y * u;
    const draw = () => {
      const [a, b, c] = BAT[st.i], [ta, tb] = bouts(), d = Math.hypot(ta[0] - tb[0], ta[1] - tb[1]), fer = d < 0.12 && ta[1] > 0.3; // à plat, ce n'est pas un triangle
      let g = "";
      if (st.cer) g += `<circle cx="${X(0)}" cy="${Y(0)}" r="${a * u}" style="fill:none;stroke:${BLEU};stroke-width:1.2;stroke-dasharray:4 4;opacity:.7"/><circle cx="${X(c)}" cy="${Y(0)}" r="${b * u}" style="fill:none;stroke:${ROUGE};stroke-width:1.2;stroke-dasharray:4 4;opacity:.7"/>`;
      if (fer) g += `<polygon points="${P([[X(0), Y(0)], [X(c), Y(0)], [X(ta[0]), Y(ta[1])]])}" style="fill:${VERT};fill-opacity:0.18"/>`;
      // le grand bâton, juste sous les pivots (à plat, les petits bâtons restent visibles au-dessus)
      g += `<line x1="${X(0)}" y1="${Y(0) + 7}" x2="${X(c)}" y2="${Y(0) + 7}" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>` + TC(X(c / 2), Y(0) + 24, c, 12, "var(--ink)", 800);
      const stick = (x0, y0, [x, y], col, lab, id) => `<line x1="${X(x0)}" y1="${Y(y0)}" x2="${X(x).toFixed(1)}" y2="${Y(y).toFixed(1)}" class="vz-baton" data-b="${id}" style="stroke:${col};stroke-width:6;stroke-linecap:round"/>`
        + TC(X((x0 + x) / 2) + (id === "a" ? -10 : 10), Y((y0 + y) / 2) - 6, lab, 12, col, 800, id === "a" ? "end" : "start")
        + `<g data-h="${id}" style="cursor:grab;touch-action:none"><circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="18" fill="transparent"/><circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>`;
      g += stick(0, 0, ta, BLEU, a, "a") + stick(c, 0, tb, ROUGE, b, "b");
      svg.innerHTML = g;
      const s = a + b;
      out.innerHTML = fer ? `<div><b class="vz-v">Fermé !</b> ${a} + ${b} = ${s} &gt; ${c} : le triangle existe.</div>`
        : `<div>Écart entre les deux bouts : <b>${nb(d, 1)}</b>.</div>` + (st.vu ? `<div><b class="vz-v">${s < c ? `Impossible : ${a} + ${b} = ${s} &lt; ${c}, même à plat il manque ${c - s}.` : s === c ? `${a} + ${b} = ${c} : les bouts se touchent seulement à plat, le triangle est aplati.` : ""}</b></div>` : `<div class="small muted">Fais tourner les bâtons (poignées), puis « Fermer au mieux ».</div>`);
    };
    const set = (al, be) => { st.al = cl(+al, 0, 90); st.be = cl(+be, 0, 90); draw(); }; // angles jusqu'à 90° : les bâtons restent dans le cadre
    const ferme = () => { const [a, b, c] = BAT[st.i]; st.vu = true;
      if (a + b > c) { const al = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / D, be = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / D; set(al, be); } else set(0, 0);
      return a + b > c; };
    const cas = (i) => { st.i = cl(+i, 0, BAT.length - 1); st.al = 60; st.be = 50; st.vu = false; presse(box, ".vz-mode", st.i); draw(); };
    segOn(box, ".vz-mode", cas); box.querySelector(".vz-ferme").onclick = ferme;
    box.querySelector(".vz-cer").onclick = () => { st.cer = !st.cer; box.querySelector(".vz-cer").setAttribute("aria-pressed", String(st.cer)); draw(); };
    poignees(svg, (id, x, y) => { const [, , c] = BAT[st.i], px = (x - AX) / u, py = Math.max(0, (AY - y) / u);
      if (id === "a") set(Math.atan2(py, px) / D, st.be); else set(st.al, Math.atan2(py, c - px) / D); });
    Object.assign(ctl, { set, ferme, cas, bouts, cercles: (on) => { st.cer = !!on; draw(); } }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 36. Le patron qui se plie : cube ou pavé, les arêtes de même couleur se rejoignent ----------
  // Patron en croix (fond au milieu, couvercle attaché à l'arrière). Curseur « Plier » 0 → 90° : chaque face tourne autour
  // de sa charnière, le couvercle tourne deux fois (autour de l'arrière, qui tourne lui-même). Les 7 paires d'arêtes qui se
  // collent ont la même couleur. Vue axonométrique, faces triées de la plus lointaine à la plus proche. Pas de nombres de
  // faces / sommets / arêtes (défis de solides), pas de cube d'arête 5 ni de pavé 8 × 5 × 3 (volpave).
  const PAT = { cube: [2, 2, 2], pave: [3, 2, 1.4] };
  const patron = (box) => {
    const D = Math.PI / 180, phi = 28 * D, k1 = 0.55, k2 = 0.85, COLS = ["#d6322e", "#2a7de1", "#2b8f50", "#8a5cd1", "#d89b00", "#e05fa8", "#1aa3a3"];
    const st = { m: "cube", t: 0 };
    box.innerHTML = `<p class="vz-sens">On plie le patron : chaque arête colorée vient se coller à l'arête de même couleur.</p>
      ${modes("vz-mode", "solide", [["cube", "Cube"], ["pave", "Pavé"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 230" role="img" aria-label="patron qui se plie en solide"></svg>
      ${range("vz-t", "Plier", 0, 90, 5, 0)}<div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-tout">Plier jusqu'au bout</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rt = box.querySelector(".vz-t input");
    // faces : (s, t) ∈ [0 ; 1]² → point 3D, pour l'angle th
    const faces = (th) => { const [a, b, h] = PAT[st.m], c = Math.cos(th * D), sn = Math.sin(th * D), c2 = Math.cos(2 * th * D), s2 = Math.sin(2 * th * D);
      return { fond: (s, t) => [s * a, t * b, 0], avant: (s, t) => [s * a, -t * h * c, t * h * sn], arriere: (s, t) => [s * a, b + t * h * c, t * h * sn],
        gauche: (s, t) => [-t * h * c, s * b, t * h * sn], droite: (s, t) => [a + t * h * c, s * b, t * h * sn], dessus: (s, t) => [s * a, b + h * c + t * b * c2, h * sn + t * b * s2] }; };
    // paires d'arêtes à coller : [face, (s,t) début, (s,t) fin]
    const PAIRES = [[["avant", [0, 0], [0, 1]], ["gauche", [0, 0], [0, 1]]], [["avant", [1, 0], [1, 1]], ["droite", [0, 0], [0, 1]]], [["arriere", [0, 0], [0, 1]], ["gauche", [1, 0], [1, 1]]],
      [["arriere", [1, 0], [1, 1]], ["droite", [1, 0], [1, 1]]], [["dessus", [0, 1], [1, 1]], ["avant", [0, 1], [1, 1]]], [["dessus", [0, 0], [0, 1]], ["gauche", [0, 1], [1, 1]]], [["dessus", [1, 0], [1, 1]], ["droite", [0, 1], [1, 1]]]];
    const rot = ([x, y, z]) => [x * Math.cos(phi) - y * Math.sin(phi), x * Math.sin(phi) + y * Math.cos(phi), z];
    const scr = (p, S) => { const [xr, yr, z] = rot(p); return [S.cx + xr * S.u, S.cy + (yr * k1 - z * k2) * S.u]; };
    const echelle = () => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const th of [0, 45, 90]) for (const f of Object.values(faces(th))) for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const [xr, yr, z] = rot(f(s, t)); const Y = yr * k1 - z * k2; x0 = Math.min(x0, xr); x1 = Math.max(x1, xr); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
      const u = Math.min(296 / (x1 - x0), 214 / (y1 - y0)); return { u, cx: 160 - ((x0 + x1) / 2) * u, cy: 115 - ((y0 + y1) / 2) * u }; };
    const ctl = { st, kind: "patron", PAT, faces, PAIRES };
    const draw = () => {
      const S = echelle(), F = faces(st.t), fin = st.t === 90;
      const prof = (f) => { let d = 0; for (const [s, t] of [[0.5, 0.5]]) { const [, yr, z] = rot(F[f](s, t)); d = yr * k2 + z * k1; } return d; };
      const ordre = Object.keys(F).sort((p, q) => prof(p) - prof(q));
      let g = "";
      for (const f of ordre) {
        g += `<polygon points="${P([[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => scr(F[f](s, t), S)))}" class="vz-face" data-f="${f}" style="fill:${f === "fond" ? "#e6eefb" : "#f6f0de"};fill-opacity:0.92;stroke:var(--ink);stroke-width:1"/>`;
        PAIRES.forEach((pr, i) => pr.forEach(([ff, a, b]) => { if (ff !== f) return; const A = scr(F[f](...a), S), B = scr(F[f](...b), S);
          g += `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" class="vz-arete" data-p="${i}" style="stroke:${COLS[i]};stroke-width:4;stroke-linecap:round"/>`; }));
      }
      svg.innerHTML = g;
      out.innerHTML = fin ? `<div><b class="vz-v">Fermé !</b> Chaque arête colorée est collée à sa jumelle : le patron est devenu ${st.m === "cube" ? "un cube" : "un pavé"}.</div>`
        : `<div>${st.t ? "On plie… " + st.t + "°" : "Le patron à plat : 6 faces."} <span class="small muted">Repère les arêtes de même couleur : elles vont se rejoindre.</span></div>`;
      if (+rt.value !== st.t) rt.value = st.t;
    };
    const set = (t) => { st.t = cl(Math.round(+t / 5) * 5, 0, 90); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rt.addEventListener("input", () => set(rt.value)); box.querySelector(".vz-tout").onclick = () => set(90);
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 37. L'échelle de la carte : on zoome, « 1 cm = … » change, la distance réelle reste ----------
  // Une petite région (village A, gare B à 6 km, chalet C à 4,5 km, lac, rivière). Quatre échelles (curseur) : la carte grandit
  // ou rétrécit, la règle (1 carreau = 1 cm) mesure la distance sur la carte ; distance réelle = mesure × échelle, toujours la
  // même. Jamais 1 : 25'000, 3 km, 1 : 200, 1 : 100 ni 4 cm → 1 km (Devine et défis d'echelle).
  const carte = (box) => {
    const ECH = [50000, 75000, 100000, 200000], CM = 20, O = [36, 178];
    const PTS = { A: [0, 0], B: [6, 0], C: [2.7, 3.6] };
    const st = { e: 0, cible: "B" };
    box.innerHTML = `<p class="vz-sens">On zoome sur la carte : la mesure en cm change, l'échelle aussi, mais la distance réelle reste la même.</p>
      ${modes("vz-mode", "mesurer", [["B", "A → gare B"], ["C", "A → chalet C"]], "B")}
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="carte avec une règle en centimètres"></svg>
      ${range("vz-e", "Dézoomer →", 0, 3, 1, 0)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), re = box.querySelector(".vz-e input");
    const mil = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "'");
    const ctl = { st, kind: "carte", ECH, PTS };
    const draw = () => {
      const E = ECH[st.e], k = (100000 / E) * CM; // pixels par km
      const S = ([x, y]) => [O[0] + x * k, O[1] - y * k];
      let g = `<rect x="0" y="0" width="320" height="214" style="fill:#eef5e6"/>`;
      const [lx, ly] = S([4.4, 2.6]); g += `<ellipse cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" rx="${(1.1 * k).toFixed(1)}" ry="${(0.6 * k).toFixed(1)}" style="fill:#a9d0f2"/>`;
      g += `<path d="M${P([[-1, 1.6], [1, 1.2], [2.5, 1.8], [4.4, 2.6]].map(S)).replace(/ /g, " L")}" style="fill:none;stroke:#a9d0f2;stroke-width:${Math.max(2, 0.12 * k).toFixed(1)}"/>`;
      g += `<path d="M${P([[0, 0], [2, -0.4], [4, 0.3], [6, 0]].map(S)).replace(/ /g, " L")}" style="fill:none;stroke:#c9a46a;stroke-width:3"/>`;
      for (const [x, y] of [[0.8, 2.7], [1.3, 3.1], [0.5, 3.4], [5.2, 1.0], [5.6, 1.4]]) { const [a, b] = S([x, y]); g += `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${Math.max(2.5, 0.18 * k).toFixed(1)}" style="fill:#7fb069"/>`; }
      // règle de A vers la cible, graduée en cm
      const T0 = S(PTS.A), T1 = S(PTS[st.cible]), dk = Math.hypot(...PTS[st.cible]), dcm = (dk * 100000) / E, ux = (T1[0] - T0[0]) / (dcm * CM), uy = (T1[1] - T0[1]) / (dcm * CM), nx = -uy, ny = ux;
      g += `<line x1="${T0[0]}" y1="${T0[1]}" x2="${T1[0].toFixed(1)}" y2="${T1[1].toFixed(1)}" class="vz-regle" data-cm="${+dcm.toFixed(6)}" style="stroke:${OR};stroke-width:5;stroke-opacity:.85"/>`;
      for (let i = 0; i <= Math.floor(dcm + 1e-9); i++) { const x = T0[0] + ux * i * CM, y = T0[1] + uy * i * CM; g += L((x - nx * 6).toFixed(1), (y - ny * 6).toFixed(1), (x + nx * 6).toFixed(1), (y + ny * 6).toFixed(1), "f-line", 1.2); }
      for (const [n, p] of Object.entries(PTS)) { const [a, b] = S(p); if (a > 316 || b < 4) continue; g += `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="5" style="fill:${n === "A" ? ROUGE : BLEU}"/>` + TC(a, b + (n === "C" ? -9 : 17), n, 12, "var(--ink)", 800); }
      g += `<rect x="204" y="4" width="112" height="20" rx="4" style="fill:#fff;opacity:.9"/>` + TC(260, 18, (frP() ? "1/" : "1 : ") + mil(E), 12, "var(--ink)", 800); // 06.12 : en France, échelle 1/n
      g += `<rect x="6" y="6" width="${CM}" height="6" style="fill:var(--ink)"/>` + TC(CM + 10, 13, "1 cm = " + nb(E / 100000, 2) + " km", 11, "var(--ink)", 700, "start");
      svg.innerHTML = g;
      out.innerHTML = `<div>Sur la carte : ${nb(dcm, 2)} cm ; ${nb(dcm, 2)} · ${mil(E)} = ${mil(Math.round(dcm * E))} cm = <b class="vz-v">${nb(dk, 1)} km</b> en vrai.</div>`
        + `<div class="small muted">${st.e === 3 ? "Zoome (curseur vers la gauche) : " : "Dézoome (curseur vers la droite) : "}la carte change, la distance réelle reste ${nb(dk, 1)} km.</div>`;
      if (+re.value !== st.e) re.value = st.e;
    };
    const set = (e) => { st.e = cl(Math.round(+e), 0, 3); draw(); };
    const mode = (m) => { st.cible = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); re.addEventListener("input", () => set(re.value));
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 38. La médiane : les élèves rangés par taille, celui du milieu ----------
  // Des élèves (barres, taille en cm) arrivent dans le désordre ; « Ranger par taille » les trie ; la médiane est celui du
  // milieu (impair) ou entre les deux du milieu (pair). « + / − un élève » change l'effectif ; « Un basketteur arrive »
  // (205 cm) : la moyenne bouge, la médiane presque pas. Jamais la série 2 ; 3 ; 100 (Devine de stats) ni la série des défis
  // de quartiles (2 ; 4 ; 5 ; 7 ; 9 ; 12 ; 15).
  const TAILLES = [158, 147, 170, 152, 165, 161, 149, 175, 156];
  const mediane = (box) => {
    const st = { n: 7, tri: false, geant: false };
    box.innerHTML = `<p class="vz-sens">La médiane, c'est l'élève du milieu quand la classe est rangée par taille : autant de plus petits que de plus grands.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 210" role="img" aria-label="élèves représentés par des barres de leur taille"></svg>
      <div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-tri">Ranger par taille</button><button type="button" class="vz-moins">− un élève</button><button type="button" class="vz-plus">+ un élève</button><button type="button" class="vz-geant">🏀 Un basketteur</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const serie = () => { const s = TAILLES.slice(0, st.n); if (st.geant) s.push(205); return s; };
    const ctl = { st, kind: "mediane", serie };
    const draw = () => {
      const s = serie(), N = s.length, ord = s.map((v, i) => [v, i]), tri = ord.slice().sort((p, q) => p[0] - q[0]);
      const vue = st.tri ? tri : ord, w = Math.min(32, 258 / N), x0 = 56, Y = (v) => 188 - (v - 120) * 1.85;
      const m1 = Math.floor((N - 1) / 2), m2 = Math.floor(N / 2), med = (tri[m1][0] + tri[m2][0]) / 2, moy = s.reduce((a, b) => a + b, 0) / N;
      let g = "";
      vue.forEach(([v, i], j) => { const mil = st.tri && (j === m1 || j === m2), x = x0 + j * w;
        g += `<rect x="${(x + 2).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(w - 4).toFixed(1)}" height="${(188 - Y(v)).toFixed(1)}" rx="4" class="vz-eleve" data-v="${v}" data-mil="${mil ? 1 : 0}" style="fill:${mil ? OR : v === 205 ? ROUGE : BLEU};fill-opacity:${mil ? 0.9 : 0.55}"/>`
          + `<circle cx="${(x + w / 2).toFixed(1)}" cy="${(Y(v) - 7).toFixed(1)}" r="${Math.min(6, w / 4).toFixed(1)}" style="fill:${mil ? OR : v === 205 ? ROUGE : BLEU}"/>` + TC(x + w / 2, 202, v, 9, "var(--ink)", mil ? 800 : 600); });
      // étiquettes à gauche des barres (colonne 0–52) ; la moyenne au-dessus de sa ligne, la médiane au-dessous
      if (st.tri) { g += L(x0 - 4, Y(med).toFixed(1), x0 + N * w + 4, Y(med).toFixed(1), "f-accent", 1.6, "5 3") + TC(52, Y(med) + 10, "médiane", 10, "#b07d00", 800, "end");
        if (st.geant) g += L(x0 - 4, Y(moy).toFixed(1), x0 + N * w + 4, Y(moy).toFixed(1), "f-line", 1.2, "2 3") + TC(52, Math.min(Y(moy), Y(med) - 4) - 3, "moyenne", 10, "var(--ink)", 700, "end"); }
      svg.innerHTML = g;
      const f = (v) => nb(v, 1);
      out.innerHTML = !st.tri ? `<div>${N} élèves dans le désordre. Range-les par taille pour trouver celui du milieu.</div>`
        : (N % 2 ? `<div>${N} élèves : ${m1} plus petits, ${m1} plus grands ; le ${m1 + 1}e est au milieu : <b class="vz-v">médiane = ${f(med)} cm</b></div>`
          : `<div>${N} élèves : pas d'élève tout seul au milieu, on prend entre le ${m1 + 1}e et le ${m2 + 1}e : <b class="vz-v">médiane = (${tri[m1][0]} + ${tri[m2][0]}) ÷ 2 = ${f(med)} cm</b></div>`)
          + (st.geant ? `<div class="small">Avec le basketteur : moyenne ${f(moy)} cm, tirée vers le haut ; la médiane, elle, a juste glissé d'une place.</div>` : "");
      box.querySelector(".vz-tri").setAttribute("aria-pressed", String(st.tri)); box.querySelector(".vz-geant").setAttribute("aria-pressed", String(st.geant));
      box.querySelector(".vz-moins").disabled = st.n <= 4; box.querySelector(".vz-plus").disabled = st.n >= TAILLES.length;
    };
    const effectif = (n) => { st.n = cl(Math.round(+n), 4, TAILLES.length); draw(); };
    const range_ = (on = !st.tri) => { st.tri = !!on; draw(); };
    const geant = (on = !st.geant) => { st.geant = !!on; draw(); };
    box.querySelector(".vz-tri").onclick = () => range_(); box.querySelector(".vz-moins").onclick = () => effectif(st.n - 1); box.querySelector(".vz-plus").onclick = () => effectif(st.n + 1); box.querySelector(".vz-geant").onclick = () => geant();
    Object.assign(ctl, { effectif, ranger: range_, geant }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 39. Deux trains, un graphique : distance–temps, le croisement des droites = la rencontre ----------
  // Genève – Lausanne (63 km). Train bleu depuis Genève à 90 km/h (1,5 km/min), train rouge depuis Lausanne à 120 km/h
  // (2 km/min), ensemble ou 7 min plus tard. L'élève fait avancer l'horloge (curseur) : les trains roulent sur la voie (en
  // haut) et tracent leur droite sur le graphique ; ils se croisent là où les droites se coupent (18 min et 27 km ; 22 min et
  // 33 km). Jamais x + y = 8 / x − y = 2, ni les droites des défis de sys2, ni les têtes et pattes de sysprob.
  const TRN = { ens: { r0: 0 }, tard: { r0: 7 } };
  const trains = (box) => {
    const D = 63, TM = 40, gx = (t) => 40 + t * 6.6, gy = (d) => 204 - d * 2.15, vx = (d) => 30 + d * (270 / D);
    const st = { m: "ens", t: 6 };
    box.innerHTML = `<p class="vz-sens">Chaque train trace sa droite (distance depuis Genève en fonction du temps) : ils se croisent là où les droites se coupent.</p>
      ${modes("vz-mode", "départs", [["ens", "Départs ensemble"], ["tard", "Rouge part 7 min après"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 230" role="img" aria-label="deux trains et leur graphique distance-temps"></svg>
      ${range("vz-t", "Temps (min)", 0, TM, 1, st.t)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rt = box.querySelector(".vz-t input");
    const dB = (t) => 1.5 * t, dR = (t) => D - 2 * Math.max(0, t - TRN[st.m].r0);
    const rdv = () => { const r0 = TRN[st.m].r0, t = (D + 2 * r0) / 3.5; return [t, 1.5 * t]; };
    const ctl = { st, kind: "trains", dB, dR, rdv };
    const draw = () => {
      const t = st.t, [tr, drv] = rdv(), vu = t >= tr - 1e-9;
      let g = L(vx(0), 22, vx(D), 22, "f-line", 3) + TC(vx(0), 12, "Genève", 10, "var(--ink)", 800, "start") + TC(vx(D), 12, "Lausanne", 10, "var(--ink)", 800, "end");
      const tB = cl(dB(t), 0, D), tR = cl(dR(t), 0, D);
      g += `<rect x="${(vx(tB) - 9).toFixed(1)}" y="26" width="18" height="9" rx="3" class="vz-train" data-d="${tB}" style="fill:${BLEU}"/><rect x="${(vx(tR) - 9).toFixed(1)}" y="26" width="18" height="9" rx="3" class="vz-train" data-d="${tR}" style="fill:${ROUGE}"/>`;
      // graphique
      for (let m = 0; m <= TM; m += 10) g += L(gx(m), gy(0), gx(m), gy(D), "f-grid", 0.6) + T(gx(m), gy(0) + 13, m, "middle", 9);
      for (const d of [0, 20, 40, 63]) g += L(gx(0), gy(d), gx(TM), gy(d), "f-grid", 0.6) + T(gx(0) - 4, gy(d) + 3, d, "end", 9);
      g += T((gx(0) + gx(TM)) / 2, gy(0) + 24, "temps (min)", "middle", 9, "f-txt muted") + T(gx(0) + 3, gy(D) - 5, "km depuis Genève", "start", 9, "f-txt muted");
      const ligne = (f, col) => { let d = ""; for (let s = 0; s <= t; s += 0.5) { const v = f(s); if (v < 0 || v > D) break; d += (d ? "L" : "M") + gx(s).toFixed(1) + "," + gy(v).toFixed(1); } return d ? `<path d="${d}" style="fill:none;stroke:${col};stroke-width:2.4"/>` : ""; };
      g += ligne(dB, BLEU) + ligne(dR, ROUGE);
      g += `<circle cx="${gx(t).toFixed(1)}" cy="${gy(tB).toFixed(1)}" r="4.5" class="vz-gb" style="fill:${BLEU}"/><circle cx="${gx(t).toFixed(1)}" cy="${gy(tR).toFixed(1)}" r="4.5" class="vz-gr" style="fill:${ROUGE}"/>`;
      if (vu) g += `<circle cx="${gx(tr).toFixed(1)}" cy="${gy(drv).toFixed(1)}" r="7" class="vz-rdv" style="fill:none;stroke:${OR};stroke-width:2.5"/>` + L(gx(tr).toFixed(1), gy(drv).toFixed(1), gx(tr).toFixed(1), gy(0), "f-accent", 1, "3 3") + L(gx(0), gy(drv).toFixed(1), gx(tr).toFixed(1), gy(drv).toFixed(1), "f-accent", 1, "3 3");
      svg.innerHTML = g;
      const f = (v) => nb(v, 1), r0 = TRN[st.m].r0;
      out.innerHTML = `<div>À ${t} min : bleu à <b>${f(tB)} km</b> de Genève (1,5 · ${t}) ; rouge à <b>${f(tR)} km</b> (${r0 && t < r0 ? "pas encore parti" : `63 − 2 · ${r0 ? "(" + t + " − 7)" : t}`}).</div>`
        + (vu ? `<div><b class="vz-v">Rencontre à ${f(tr)} min, à ${f(drv)} km de Genève</b> : le point où les deux droites se coupent.</div>` : `<div class="small muted">Fais avancer le temps jusqu'à ce que les trains se croisent.</div>`);
      if (+rt.value !== t) rt.value = t;
    };
    const set = (t) => { st.t = cl(Math.round(+t), 0, TM); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rt.addEventListener("input", () => set(rt.value));
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 40. La loupe sur la courbe : en zoomant, la courbe devient droite ; sa pente = le nombre dérivé ----------
  // f(x) = 0,25x³ − x + 2, trois points (a = −1, 0, 2). Curseur de zoom ×1 → ×256 autour du point : le carré pointillé montre
  // ce que la loupe va agrandir ; la pente « de ce qu'on voit » (corde de part et d'autre du point, sur la largeur de la
  // fenêtre) s'approche de f'(a). Complète #v-deriv (sécante → tangente) : ici, on ne trace aucune droite, on zoome.
  // Jamais x², 0,5x² − 1, A d'abscisse 3 (Devine et défis de nbderive et tangente).
  const loupe = (box) => {
    const f = (x) => 0.25 * x ** 3 - x + 2, fp = (x) => 0.75 * x * x - 1, AS = [-1, 0, 2], ZM = [1, 4, 16, 64, 256];
    const st = { a: 2, z: 0 };
    box.innerHTML = `<p class="vz-sens">Zoome sur un point de la courbe : elle finit par ressembler à une droite, dont la pente est le nombre dérivé.</p>
      ${modes("vz-mode", "point", AS.map((a) => [String(a), "a = " + nb(a)]), "2")}
      <svg class="fig vz-fig" viewBox="0 0 320 220" role="img" aria-label="courbe vue à la loupe"></svg>
      ${range("vz-z", "Loupe", 0, 4, 1, 0)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rz = box.querySelector(".vz-z input");
    const ctl = { st, kind: "loupe", f, fp };
    const pente = () => { const w = 3 / ZM[st.z], a = st.a; return (f(a + w) - f(a - w)) / (2 * w); };
    const draw = () => {
      const a = st.a, Z = ZM[st.z], w = 3 / Z, u = 140 / w, cx = 160, cy = 110, X = (x) => cx + (x - a) * u, Y = (y) => cy - (y - f(a)) * u;
      let g = `<defs><clipPath id="vz-lp"><rect x="8" y="4" width="304" height="212"/></clipPath></defs><g clip-path="url(#vz-lp)">`;
      // quadrillage à la bonne échelle (pas = puissance de 10 adaptée)
      const pas = 10 ** Math.floor(Math.log10(w)), x0 = Math.ceil((a - 1.2 * w) / pas) * pas;
      for (let x = x0; x < a + 1.2 * w; x += pas) g += L(X(x).toFixed(1), 0, X(x).toFixed(1), 220, "f-grid", 0.5);
      const y0 = Math.ceil((f(a) - 0.9 * w) / pas) * pas; for (let y = y0; y < f(a) + 0.9 * w; y += pas) g += L(0, Y(y).toFixed(1), 320, Y(y).toFixed(1), "f-grid", 0.5);
      let d = ""; for (let i = 0; i <= 160; i++) { const x = a - 1.2 * w + (2.4 * w * i) / 160, y = Y(f(x)); d += (i ? "L" : "M") + X(x).toFixed(1) + "," + cl(y, -500, 700).toFixed(1); }
      g += `<path d="${d}" class="vz-courbe" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`;
      if (st.z < 4) g += `<rect x="${cx - 35}" y="${cy - 35}" width="70" height="70" style="fill:none;stroke:${OR};stroke-width:1.6;stroke-dasharray:5 4"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="5" style="fill:${ROUGE}"/></g>` + TC(cx + 10, cy + 20, "A", 13, ROUGE, 800, "start");
      g += `<rect x="236" y="6" width="78" height="20" rx="4" style="fill:#fff;opacity:.9"/>` + TC(275, 20, "zoom × " + Z, 12, "var(--ink)", 800);
      svg.innerHTML = g;
      const p = pente(), fin = st.z === 4;
      out.innerHTML = `<div>Pente de ce qu'on voit (largeur ${nb(2 * w, 4)}) : <b>${nb(p, 4)}</b></div>`
        + (fin ? `<div>À ce zoom, la courbe est une droite : <b class="vz-v">f′(${nb(a)}) = ${nb(fp(a), 2)}</b>, la pente de la tangente en A.</div>` : `<div class="small muted">Zoome (curseur) : le carré doré est ce que la loupe va agrandir.</div>`);
      if (+rz.value !== st.z) rz.value = st.z;
    };
    const set = (z) => { st.z = cl(Math.round(+z), 0, 4); draw(); };
    const mode = (m) => { st.a = +m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rz.addEventListener("input", () => set(rz.value));
    Object.assign(ctl, { set, mode, pente }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 41. Convexité : la tangente qui glisse reste au-dessous (convexe) ou au-dessus (concave) ; inflexion = elle traverse ----------
  // f(x) = 0,25(x − 0,5)³ − (x − 0,5) + 2 : concave avant 0,5, convexe après, point d'inflexion en 0,5. L'élève fait glisser le
  // point de contact (curseur ou poignée) ; l'écart entre la courbe et la tangente est coloré (vert : courbe au-dessus, rouge :
  // au-dessous). Jamais x³ (Devine), x³ − 6x² + 5x ni x⁴ − 6x² (défis de derivseconde), ni les abscisses 2 et 1.
  const convexe = (box) => {
    const c0 = 0.5, f = (x) => 0.25 * (x - c0) ** 3 - (x - c0) + 2, fp = (x) => 0.75 * (x - c0) ** 2 - 1, fs = (x) => 1.5 * (x - c0);
    const XA = -2.5, XB = 3.5, X = (x) => 16 + (x - XA) * 48, Y = (y) => 204 - (y + 2) * 24;
    const st = { a: 2.5 };
    box.innerHTML = `<p class="vz-sens">Convexe : la courbe reste au-dessus de ses tangentes ; concave : au-dessous. Au point d'inflexion, la tangente traverse la courbe.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="tangente qui glisse le long d'une courbe" style="touch-action:none"></svg>
      ${range("vz-a", "Point de contact a", -2, 3, 0.25, st.a)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ra = box.querySelector(".vz-a input");
    const ctl = { st, kind: "convexe", f, fp, fs };
    const draw = () => {
      const a = st.a, ya = f(a), m = fp(a), t = (x) => ya + m * (x - a), N = 120;
      let g = `<defs><clipPath id="vz-cvx"><rect x="0" y="0" width="320" height="214"/></clipPath></defs><g clip-path="url(#vz-cvx)">`;
      for (let x = -2; x <= 3; x++) g += L(X(x), 0, X(x), 214, "f-grid", 0.5) + T(X(x), Y(0) + 13, String(x).replace("-", "−"), "middle", 9);
      for (let y = -1; y <= 6; y++) g += L(0, Y(y), 320, Y(y), "f-grid", 0.5);
      g += L(0, Y(0), 320, Y(0), "f-line", 1) + L(X(0), 0, X(0), 214, "f-line", 1);
      // écart courbe – tangente, coloré selon le côté (fenêtre de ±1,6 autour de a)
      // fenêtre limitée à l'intervalle de convexité qui contient a (au-delà de l'inflexion, la courbe repasse de l'autre côté)
      const lo = Math.max(XA, a - 1.6, a > c0 ? c0 : -Infinity), hi = Math.min(XB, a + 1.6, a < c0 ? c0 : Infinity);
      for (let i = 0; i < N; i++) { const x1 = lo + ((hi - lo) * i) / N, x2 = lo + ((hi - lo) * (i + 1)) / N, xm = (x1 + x2) / 2, d = f(xm) - t(xm);
        if (Math.abs(d) < 1e-9) continue; g += `<polygon points="${P([[X(x1), Y(f(x1))], [X(x2), Y(f(x2))], [X(x2), Y(t(x2))], [X(x1), Y(t(x1))]])}" class="vz-ecart" data-s="${d > 0 ? 1 : -1}" style="fill:${d > 0 ? VERT : ROUGE};fill-opacity:0.28"/>`; }
      let d = ""; for (let i = 0; i <= 150; i++) { const x = XA + ((XB - XA) * i) / 150; d += (i ? "L" : "M") + X(x).toFixed(1) + "," + Y(f(x)).toFixed(1); }
      g += `<path d="${d}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>` + L(X(XA).toFixed(1), Y(t(XA)).toFixed(1), X(XB).toFixed(1), Y(t(XB)).toFixed(1), "f-accent", 2);
      g += `<circle cx="${X(c0)}" cy="${Y(f(c0)).toFixed(1)}" r="3" style="fill:var(--ink)"/></g>`;
      g += `<g data-h="a" style="cursor:grab;touch-action:none"><circle cx="${X(a).toFixed(1)}" cy="${Y(ya).toFixed(1)}" r="18" fill="transparent"/><circle cx="${X(a).toFixed(1)}" cy="${Y(ya).toFixed(1)}" r="7" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>`;
      svg.innerHTML = g;
      const s = fs(a), etat = Math.abs(s) < 1e-9 ? "inflexion" : s > 0 ? "convexe" : "concave";
      out.innerHTML = `<div>En a = ${nb(a)} : f″(a) = ${etat === "inflexion" ? "0" : nb(s, 3) + (s > 0 ? " &gt; 0" : " &lt; 0")}.</div>`
        + `<div><b class="vz-v">${etat === "convexe" ? "Convexe ici : la courbe est au-dessus de la tangente (vert)." : etat === "concave" ? "Concave ici : la courbe est au-dessous de la tangente (rouge)." : "Point d'inflexion : la tangente traverse la courbe (rouge d'un côté, vert de l'autre)."}</b></div>`;
      if (+ra.value !== a) ra.value = a;
    };
    const set = (a) => { st.a = cl(Math.round(+a * 4) / 4, -2, 3); draw(); };
    ra.addEventListener("input", () => set(ra.value)); poignees(svg, (id, x) => set(XA + (x - 16) / 48));
    Object.assign(ctl, { set }); draw(); box.__visu = ctl; return ctl;
  };

  // ---------- 42. Suite récurrente en escalier (toile d'araignée) : u(n+1) = f(u(n)), convergence ou fuite ----------
  // Trois fonctions affines (0,5x + 3 : escalier vers 6 ; −0,6x + 8 : spirale vers 5 ; 1,5x − 2 : fuite loin de 4). L'élève
  // choisit u₀ (curseur) puis avance terme par terme : monter (ou descendre) jusqu'à la courbe = calculer f(uₙ), aller à
  // la droite y = x = reporter uₙ₊₁ sur l'axe. Les termes s'écrivent sous le graphique.
  const TOI = { a: { m: 0.5, p: 3, t: "0,5x + 3" }, b: { m: -0.6, p: 8, t: "−0,6x + 8" }, c: { m: 1.5, p: -2, t: "1,5x − 2" } };
  const toile = (box) => {
    const X = (x) => 24 + x * 24, Y = (y) => 206 - y * 16.5, N = 12;
    const st = { m: "a", u0: 1, n: 0 };
    box.innerHTML = `<p class="vz-sens">uₙ₊₁ = f(uₙ) : on monte jusqu'à la courbe, on revient sur la droite y = x, et on recommence. L'escalier converge… ou s'enfuit.</p>
      ${modes("vz-mode", "fonction", Object.entries(TOI).map(([k, o]) => [k, "f(x) = " + o.t]))}
      <svg class="fig vz-fig" viewBox="0 0 320 216" role="img" aria-label="escalier d'une suite récurrente"></svg>
      ${range("vz-u", "u₀", 0, 12, 0.5, st.u0)}<div class="seg vz-act" style="justify-content:center"><button type="button" class="vz-pas">Terme suivant →</button><button type="button" class="vz-raz">Recommencer</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ru = box.querySelector(".vz-u input");
    const termes = () => { const o = TOI[st.m], u = [st.u0]; for (let i = 0; i < st.n; i++) u.push(o.m * u[i] + o.p); return u; };
    const ctl = { st, kind: "toile", TOI, termes };
    const draw = () => {
      const o = TOI[st.m], u = termes(), lp = o.p / (1 - o.m);
      let g = `<defs><clipPath id="vz-toi"><rect x="24" y="6" width="290" height="200"/></clipPath></defs>`;
      for (let v = 0; v <= 12; v += 2) g += L(X(v), Y(0), X(v), Y(12), "f-grid", 0.5) + T(X(v), Y(0) + 12, v, "middle", 9) + L(X(0), Y(v), X(12), Y(v), "f-grid", 0.5) + (v ? T(X(0) - 4, Y(v) + 3, v, "end", 9) : "");
      g += `<g clip-path="url(#vz-toi)">` + L(X(0), Y(0), X(12), Y(12), "f-line", 1.4, "5 4") + L(X(0), Y(o.p).toFixed(1), X(12), Y(o.m * 12 + o.p).toFixed(1), "f-blue", 2.4);
      let d = `M${X(u[0]).toFixed(1)},${Y(0)}`; for (let i = 0; i < st.n; i++) d += ` L${X(u[i]).toFixed(1)},${Y(u[i + 1]).toFixed(1)} L${X(u[i + 1]).toFixed(1)},${Y(u[i + 1]).toFixed(1)}`;
      g += `<path d="${d}" class="vz-escalier" style="fill:none;stroke:${OR};stroke-width:2"/>`;
      g += `<circle cx="${X(lp).toFixed(1)}" cy="${Y(lp).toFixed(1)}" r="4" style="fill:none;stroke:var(--ink);stroke-width:1.4"/></g>`;
      u.slice(-1).forEach((v) => { if (v >= 0 && v <= 12) g += `<circle cx="${X(v).toFixed(1)}" cy="${Y(0)}" r="4.5" style="fill:${ROUGE}"/>`; });
      g += TC(X(10.4) + 6, Y(10.4) + 12, "y = x", 10, "var(--muted)", 700, "start");
      svg.innerHTML = g;
      const f = (v) => nb(v, 3), dern = u[u.length - 1], loin = Math.abs(dern - lp) > 8;
      out.innerHTML = `<div class="small">${u.map((v, i) => `u<sub>${i}</sub> = ${f(v)}`).join(" ; ")}</div>`
        + (st.n >= 5 || loin ? `<div><b class="vz-v">${o.m > 1 || o.m < -1 ? (Math.abs(st.u0 - lp) < 1e-9 ? `Partie de ${nb(lp)}, la suite y reste (point fixe) ; ailleurs, elle s'enfuit.` : "La suite s'enfuit : chaque marche est plus grande que la précédente.") : `La suite converge vers ${nb(lp)}, là où la courbe coupe la droite y = x${o.m < 0 ? " (en spirale)" : ""}.`}</b></div>` : `<div class="small muted">Avance terme par terme (au moins 5 termes).</div>`);
      box.querySelector(".vz-pas").disabled = st.n >= N || loin;
      if (+ru.value !== st.u0) ru.value = st.u0;
    };
    const pas = () => { const u = termes(); if (st.n >= N || Math.abs(u[u.length - 1] - TOI[st.m].p / (1 - TOI[st.m].m)) > 8) return false; st.n++; draw(); return true; };
    const depart = (u0) => { st.u0 = cl(Math.round(+u0 * 2) / 2, 0, 12); st.n = 0; draw(); };
    const mode = (m) => { st.m = m; st.n = 0; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); ru.addEventListener("input", () => depart(ru.value)); box.querySelector(".vz-pas").onclick = pas; box.querySelector(".vz-raz").onclick = () => depart(st.u0);
    Object.assign(ctl, { pas, depart, mode, tout: () => { while (pas()); } }); draw(); box.__visu = ctl; return ctl;
  };

  Object.assign(VISU, { paralleles, film, rubans, roue, calque, taxi, pctsucc, equilibre, coins, decoupe, parts, propor, cent, graduee, pliage, euclide, echiquier, tranches, enclos, batons, patron, carte, mediane, trains, loupe, convexe, toile });
})();

// ---------- 06.12 (/app, lot 4 : « on arrive à en construire d'autres ? ») : trous de 11e et de 1re Collège (et leurs notions
// françaises : 3e et 4e, 2nde, Tle). L'élève MANIPULE ; une image mentale par visualisation (sa phrase-titre) ; aucune règle CSS
// (styles en ligne) ; valeurs jamais celles du Devine ni des défis de la leçon. Liste : tools/visualisations.md (lot 4).
(() => {
  const { nb, T, L, P } = VISU._h;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const range = (cls, lab, min, max, step, val) => `<label class="vz-range ${cls}"><span class="small muted">${lab}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${lab}"></label>`;
  const modes = (cls, lab, M, d0 = M[0][0]) => `<div class="seg ${cls}" role="group" aria-label="${lab}">${M.map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${k === d0}">${t}</button>`).join("")}</div>`;
  const segOn = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((b) => (b.onclick = () => { box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); cb(b.dataset.m); }));
  const presse = (box, sel, m) => box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.m === String(m))));
  const ptSvg = (svg, e) => { const m = svg.getScreenCTM(); if (!m) return [0, 0]; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [p.x, p.y]; };
  const TC = (x, y, s, sz, col, w = 700, a = "middle") => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" font-size="${sz}" style="fill:${col};font-weight:${w};font-family:var(--font-body)">${s}</text>`;
  const OR = "#d89b00", BLEU = "#2a7de1", ROUGE = "#d6322e", VERT = "#2e9a4a";
  const poignees = (svg, cb) => {
    let drag = null;
    svg.addEventListener("pointerdown", (e) => { const h = e.target.closest && e.target.closest("[data-h]"); if (!h) return; drag = h.dataset.h; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* rien */ } e.preventDefault(); cb(drag, ...ptSvg(svg, e), true); });
    svg.addEventListener("pointermove", (e) => { if (drag) cb(drag, ...ptSvg(svg, e), false); });
    const fin = () => { drag = null; }; svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
  };
  // poignée dorée : cercle de toucher (r = 18) + point visible
  const poig = (id, x, y) => `<g data-h="${id}" style="cursor:grab;touch-action:none"><circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="18" fill="transparent"/><circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="6.5" style="fill:var(--gold);stroke:var(--gold-deep);stroke-width:2"/></g>`;
  const sg = (v) => (v < 0 ? "− " + nb(-v) : "+ " + nb(v)); // « + 3 », « − 2 » dans une expression

  // ---------- L4-1. Produit nul : un rectangle n'a une aire nulle que si un côté est nul ----------
  // Les deux facteurs sont les côtés d'un rectangle (signés : un côté négatif part à gauche ou vers le bas ; aire positive en
  // vert, négative en rouge). L'élève fait varier x (curseur) : le rectangle ne s'aplatit (aire 0) que lorsqu'un des deux côtés
  // vaut 0. Les valeurs de x trouvées s'allument sur la droite du bas. (x − 3)(x + 1) et (2x − 5)(x + 2) ; jamais (x − 2)(x + 5)
  // (Devine et défis d'eq2), x² = 3x ni x² = 16 (eq2fact).
  const PRN = { a: { t: "(x − 3)(x + 1)", f: [[1, -3], [1, 1]] }, b: { t: "(2x − 5)(x + 2)", f: [[2, -5], [1, 2]] } };
  const XMIN = -2, XMAX = 4;
  const produit = (box) => {
    const st = { m: "a", x: 1, vus: [] };
    box.innerHTML = `<p class="vz-sens">Un rectangle n'a une aire nulle que si l'un de ses côtés est nul : un produit vaut 0 seulement si l'un des facteurs vaut 0.</p>
      ${modes("vz-mode", "produit", Object.entries(PRN).map(([k, o]) => [k, o.t]))}
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="rectangle dont les côtés sont les deux facteurs"></svg>
      ${range("vz-x", "x", XMIN, XMAX, 0.5, st.x)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x input");
    const fac = (x) => PRN[st.m].f.map(([p, q]) => p * x + q);
    const zeros = () => PRN[st.m].f.map(([p, q]) => -q / p);
    const ctl = { st, kind: "produit", PRN, fac, zeros };
    const cadre = () => { let a0 = 0, a1 = 0, b0 = 0, b1 = 0; for (let x = XMIN; x <= XMAX; x += 0.5) { const [a, b] = fac(x); a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
      const u = Math.min(292 / (a1 - a0), 176 / (b1 - b0)); return { u, ox: 14 + -a0 * u + (292 - (a1 - a0) * u) / 2, oy: 10 + b1 * u }; };
    const draw = () => {
      const [A, B] = fac(st.x), p = A * B, { u, ox, oy } = cadre(), F = PRN[st.m].f;
      const fx = (k) => `${F[k][0] === 1 ? "" : F[k][0]}x ${sg(F[k][1])}`;
      let g = L(4, oy, 316, oy, "f-grid", 1) + L(ox, 4, ox, 196, "f-grid", 1);
      const x0 = Math.min(ox, ox + A * u), y0 = Math.min(oy, oy - B * u), w = Math.abs(A) * u, h = Math.abs(B) * u;
      if (A && B) g += `<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" class="vz-rect" data-a="${A}" data-b="${B}" style="fill:${p > 0 ? VERT : ROUGE};fill-opacity:.28;stroke:${p > 0 ? VERT : ROUGE};stroke-width:2"/>`
        + (w > 60 && h > 26 ? TC(x0 + w / 2, y0 + h / 2 + 5, "aire " + nb(p), 13, p > 0 ? VERT : ROUGE, 800) : "");
      else g += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 + w).toFixed(1)}" y2="${(y0 + h).toFixed(1)}" class="vz-rect vz-plat" data-a="${A}" data-b="${B}" style="stroke:${OR};stroke-width:5;stroke-linecap:round"/>`;
      // côtés : le 1er facteur à l'horizontale (bleu), le 2e à la verticale (orange)
      g += `<line x1="${ox}" y1="${oy}" x2="${(ox + A * u).toFixed(1)}" y2="${oy}" style="stroke:${BLEU};stroke-width:4"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${(oy - B * u).toFixed(1)}" style="stroke:${OR};stroke-width:4"/>`;
      g += TC(ox + (A * u) / 2 + (A ? 0 : 30), oy + (B > 0 ? 17 : -8), fx(0) + " = " + nb(A), 12, BLEU, 800);
      g += TC(ox + (A > 0 ? -6 : 6), oy - (B * u) / 2 + 4, fx(1) + " = " + nb(B), 12, "#a06d00", 800, A > 0 ? "end" : "start");
      // droite des x en bas : x actuel, valeurs trouvées
      const Xd = (x) => 30 + ((x - XMIN) / (XMAX - XMIN)) * 260, yd = 228;
      g += L(Xd(XMIN) - 8, yd, Xd(XMAX) + 8, yd, "f-line", 1.4);
      for (let x = XMIN; x <= XMAX; x++) g += L(Xd(x), yd - 4, Xd(x), yd + 4, "f-line", 1.2) + T(Xd(x), yd + 17, nb(x), "middle", 10);
      for (const z of st.vus) g += `<circle cx="${Xd(z).toFixed(1)}" cy="${yd}" r="7" class="vz-zero" data-z="${z}" style="fill:${OR}"/>`;
      g += `<path d="M${Xd(st.x).toFixed(1)},${yd - 7} l-6,-9 h12 z" style="fill:var(--ink)"/>` + T(8, yd + 4, "x", "start", 12, "f-txt muted");
      svg.innerHTML = g;
      const tous = zeros().every((z) => st.vus.includes(z));
      const par = (v) => (v < 0 ? "(" + nb(v) + ")" : nb(v));
      out.innerHTML = `<div>x = ${nb(st.x)} : ${PRN[st.m].t} = ${par(A)} · ${par(B)} = <b>${nb(p)}</b></div>`
        + (p === 0 ? `<div><b class="vz-v">Un côté vaut 0 : le rectangle est tout plat, l'aire vaut 0.</b></div>` : `<div class="small muted">${p > 0 ? "Les deux côtés ont le même signe : aire positive." : "Côtés de signes contraires : aire négative."} Cherche les x qui aplatissent le rectangle.</div>`)
        + (tous ? `<div class="small vz-fin">Trouvés : x = ${zeros().map((z) => nb(z)).join(" et x = ")}. Ce sont les seuls : partout ailleurs, aucun côté n'est nul et l'aire n'est jamais 0. Un produit est nul si et seulement si l'un des facteurs est nul.</div>` : "");
      if (+rx.value !== st.x) rx.value = st.x;
    };
    const set = (x) => { st.x = cl(Math.round(+x * 2) / 2, XMIN, XMAX); const [A, B] = fac(st.x); if (A * B === 0 && !st.vus.includes(st.x)) st.vus.push(st.x); draw(); };
    const mode = (m) => { st.m = m; st.vus = []; presse(box, ".vz-mode", m); set(st.x); };
    segOn(box, ".vz-mode", mode); rx.addEventListener("input", () => set(rx.value));
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { produit });

  // ---------- L4-2. Cercle de Thalès : l'équerre qui glisse ----------
  // Deux clous A et B ; une équerre dont les deux côtés s'appuient toujours sur les clous. On la fait glisser (curseur ou
  // poignée) : son coin laisse une trace, qui dessine le cercle de diamètre [AB]. Puis « Point libre » : C se déplace partout ;
  // l'angle ACB est obtus dans le disque, droit sur le cercle, aigu dehors (le cercle sépare les trois cas). AB = 8 unités ;
  // jamais un angle de 35° ni AB = 10 (défis de cercthales). La leçon a déjà son « Manipule » (C sur le cercle, angle en A) :
  // ici, la réciproque (où est l'angle droit ?).
  const equerre = (box) => {
    const u = 26, OX = 160, OY = 124, R = 4 * u, D = Math.PI / 180;
    const st = { m: "eq", phi: 120, trace: [], cx: 1.5, cy: 5.5, cercle: false };
    box.innerHTML = `<p class="vz-sens">Une équerre dont les côtés touchent toujours les clous A et B : son coin dessine le cercle de diamètre [AB].</p>
      ${modes("vz-mode", "mode", [["eq", "📐 Équerre"], ["libre", "Point libre"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 250" role="img" aria-label="équerre appuyée sur deux clous A et B" style="touch-action:none"></svg>
      <div class="vz-eqc">${range("vz-phi", "Fais glisser l'équerre", 6, 354, 2, st.phi)}</div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rp = box.querySelector(".vz-phi input"), eqc = box.querySelector(".vz-eqc");
    const A = [OX - R, OY], B = [OX + R, OY];
    const Cpt = () => (st.m === "eq" ? [OX + R * Math.cos(st.phi * D), OY - R * Math.sin(st.phi * D)] : [OX + st.cx * u, OY - st.cy * u]);
    const angle = (C) => { const a = [A[0] - C[0], A[1] - C[1]], b = [B[0] - C[0], B[1] - C[1]]; return Math.acos(cl((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b)), -1, 1)) / D; };
    const ctl = { st, kind: "equerre", angle: () => angle(Cpt()), dist: () => Math.hypot(Cpt()[0] - OX, Cpt()[1] - OY) / u };
    const draw = () => {
      const C = Cpt(), ang = angle(C), d = Math.hypot(C[0] - OX, C[1] - OY), droit = Math.abs(ang - 90) < 0.5, cas = droit ? "droit" : ang > 90 ? "obtus" : "aigu";
      const col = droit ? VERT : ang > 90 ? ROUGE : BLEU, voir = st.cercle || st.m === "libre";
      let g = "";
      if (voir) g += `<circle cx="${OX}" cy="${OY}" r="${R}" class="vz-cercle" style="fill:${st.m === "libre" ? "rgba(214,50,46,.06)" : "none"};stroke:${VERT};stroke-width:2;stroke-dasharray:6 4"/>`;
      for (const f of st.trace) g += `<circle cx="${(OX + R * Math.cos(f * D)).toFixed(1)}" cy="${(OY - R * Math.sin(f * D)).toFixed(1)}" r="3" class="vz-trace" style="fill:${OR}"/>`;
      g += L(A[0], A[1], B[0], B[1], "f-grid", 1, "3 3");
      const ua = [A[0] - C[0], A[1] - C[1]].map((v) => v / Math.hypot(A[0] - C[0], A[1] - C[1])), ub = [B[0] - C[0], B[1] - C[1]].map((v) => v / Math.hypot(B[0] - C[0], B[1] - C[1]));
      if (st.m === "eq") {
        // l'équerre : coin en C, côtés le long de CA et CB (longueurs fixes), trait jusqu'aux clous
        const p1 = [C[0] + ua[0] * 70, C[1] + ua[1] * 70], p2 = [C[0] + ub[0] * 52, C[1] + ub[1] * 52];
        g += L(C[0].toFixed(1), C[1].toFixed(1), A[0], A[1], "f-line", 1.2, "4 3") + L(C[0].toFixed(1), C[1].toFixed(1), B[0], B[1], "f-line", 1.2, "4 3");
        g += `<polygon points="${P([C, p1, p2])}" class="vz-equerre" style="fill:${OR};fill-opacity:.35;stroke:#a06d00;stroke-width:2;stroke-linejoin:round"/>`;
      } else g += `<polygon points="${P([A, C, B])}" style="fill:${col};fill-opacity:.12;stroke:var(--ink);stroke-width:1.8"/>`;
      // marque de l'angle en C
      const q = 13;
      if (droit) g += `<path d="M${(C[0] + ua[0] * q).toFixed(1)},${(C[1] + ua[1] * q).toFixed(1)} L${(C[0] + (ua[0] + ub[0]) * q).toFixed(1)},${(C[1] + (ua[1] + ub[1]) * q).toFixed(1)} L${(C[0] + ub[0] * q).toFixed(1)},${(C[1] + ub[1] * q).toFixed(1)}" style="fill:none;stroke:${col};stroke-width:2.2"/>`;
      else { const a1 = Math.atan2(-ua[1], ua[0]) / D, a2 = Math.atan2(-ub[1], ub[0]) / D; let s0 = Math.min(a1, a2), s1 = Math.max(a1, a2); if (s1 - s0 > 180) [s0, s1] = [s1, s0 + 360];
        const r = 20, pa = [C[0] + r * Math.cos(s0 * D), C[1] - r * Math.sin(s0 * D)], pb = [C[0] + r * Math.cos(s1 * D), C[1] - r * Math.sin(s1 * D)];
        g += `<path d="M${C[0].toFixed(1)},${C[1].toFixed(1)} L${pa[0].toFixed(1)},${pa[1].toFixed(1)} A${r},${r} 0 0 0 ${pb[0].toFixed(1)},${pb[1].toFixed(1)} Z" style="fill:${col};fill-opacity:.35;stroke:${col};stroke-width:1.5"/>`; }
      // étiquette de l'angle, du côté opposé à [AB]
      const bis = [-(ua[0] + ub[0]), -(ua[1] + ub[1])], nbis = Math.hypot(...bis) || 1, lx = cl(C[0] + (bis[0] / nbis) * 26, 24, 296), ly = cl(C[1] + (bis[1] / nbis) * 26 + 4, 14, 244);
      g += `<rect x="${(lx - 22).toFixed(1)}" y="${(ly - 12).toFixed(1)}" width="44" height="16" rx="3" style="fill:#fff;opacity:.85"/>` + TC(lx, ly, Math.round(ang) + "°", 12.5, col, 800);
      // clous
      for (const [n, p] of [["A", A], ["B", B]]) g += `<circle cx="${p[0]}" cy="${p[1]}" r="5" style="fill:#555"/>` + TC(p[0] + (n === "A" ? -9 : 9), p[1] + 5, n, 13, "var(--ink)", 800, n === "A" ? "end" : "start");
      g += poig("c", C[0], C[1]);
      svg.innerHTML = g;
      eqc.style.display = st.m === "eq" ? "" : "none";
      if (st.m === "eq") out.innerHTML = `<div>Angle du coin : <b style="color:${VERT}">90°</b>, toujours (c'est une équerre).</div>`
        + (st.trace.length >= 8 ? `<div class="small vz-fin"><b class="vz-v">Les traces du coin forment un cercle de diamètre [AB].</b> Tous les points d'où l'on voit [AB] sous un angle droit sont sur ce cercle : c'est le cercle de Thalès.</div>`
          : `<div class="small muted">Fais glisser l'équerre, en haut puis en bas : regarde les traces du coin (${st.trace.length} / 8).</div>`);
      else out.innerHTML = `<div>Angle ACB : <b style="color:${col}">${Math.round(ang)}°</b>, angle <b style="color:${col}">${cas}</b> ; C est ${droit ? "sur le cercle" : d < R ? "dans le disque" : "hors du disque"}.</div>`
        + `<div class="small muted">Dans le disque : angle obtus. Sur le cercle : angle droit. Dehors : angle aigu. Promène C pour le vérifier.</div>`;
      if (+rp.value !== st.phi) rp.value = st.phi;
    };
    const set = (phi) => { let f = Math.round(+phi / 2) * 2; f = ((f % 360) + 360) % 360; if (f > 172 && f < 180) f = 172; else if (f >= 180 && f < 188) f = 188; f = cl(f, 6, 354);
      st.phi = f; const k = Math.round(f / 10) * 10; if (!st.trace.includes(k) && Math.abs(f - k) <= 3 && k % 180) st.trace.push(k); if (st.trace.length >= 8) st.cercle = true; draw(); };
    const place = (x, y) => { let cx = cl(+x, -5.8, 5.8), cy = cl(+y, -4.4, 4.4); const r = Math.hypot(cx, cy); if (Math.abs(r - 4) < 0.18 && Math.abs(cy) > 0.3) { cx *= 4 / r; cy *= 4 / r; } st.cx = cx; st.cy = cy; draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); rp.addEventListener("input", () => set(rp.value));
    poignees(svg, (id, x, y) => { if (st.m === "eq") set(Math.atan2(OY - y, x - OX) / D); else place((x - OX) / u, (OY - y) / u); });
    Object.assign(ctl, { set, place, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { equerre });
  // ---------- L4-3. Réciproque de Pythagore : la charnière ----------
  // Deux côtés fixes a et b articulés en C (charnière) ; l'élève ouvre ou ferme l'angle γ (poignée en A ou curseur). Le
  // troisième côté c change ; barres : a² + b² (bleu + orange) contre c² (or). c² < a² + b² : γ aigu ; c² = a² + b² pile à 90° ;
  // c² > a² + b² : γ obtus. Côtés 9 et 12 (c = 15) puis 5 et 12 (c = 13) ; jamais 6-8, 7-25, 20-21 (défis de pythrec),
  // 5-7-9 (Devine), 10-11-15 ni 5-5 (questions de la leçon).
  const CHA = [[9, 12], [5, 12]];
  const charniere = (box) => {
    const D = Math.PI / 180, G0 = 40, G1 = 140;
    const st = { i: 0, g: 70, vus: [] };
    box.innerHTML = `<p class="vz-sens">On ouvre la charnière : l'angle est droit pile quand c² = a² + b² ; plus fermé, c² est plus petit ; plus ouvert, plus grand.</p>
      ${modes("vz-mode", "côtés", CHA.map((c, i) => [String(i), `a = ${c[0]}, b = ${c[1]}`]), "0")}
      <svg class="fig vz-fig" viewBox="0 0 320 262" role="img" aria-label="triangle articulé et comparaison de c² avec a² + b²" style="touch-action:none"></svg>
      ${range("vz-g", "Ouvre la charnière (angle en C)", G0, G1, 1, st.g)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-g input");
    const c2 = () => { const [a, b] = CHA[st.i]; return st.g === 90 ? a * a + b * b : a * a + b * b - 2 * a * b * Math.cos(st.g * D); };
    const ech = () => { const [a, b] = CHA[st.i], x0 = b * Math.cos(G1 * D), u = Math.min(290 / (a - x0), 128 / b); return { u, cx: 160 - ((a + x0) / 2) * u, cy: 146 }; };
    const ctl = { st, kind: "charniere", CHA, c2 };
    const draw = () => {
      const [a, b] = CHA[st.i], { u, cx, cy } = ech(), C = [cx, cy], B = [cx + a * u, cy], A = [cx + b * Math.cos(st.g * D) * u, cy - b * Math.sin(st.g * D) * u];
      const s2 = a * a + b * b, k2 = c2(), cas = st.g === 90 ? "droit" : st.g < 90 ? "aigu" : "obtus", col = cas === "droit" ? VERT : cas === "aigu" ? BLEU : ROUGE;
      let g = `<polygon points="${P([A, B, C])}" style="fill:${col};fill-opacity:.1;stroke:none"/>`;
      g += `<line x1="${C[0].toFixed(1)}" y1="${C[1]}" x2="${B[0].toFixed(1)}" y2="${B[1]}" style="stroke:${BLEU};stroke-width:5;stroke-linecap:round"/>`
        + `<line x1="${C[0].toFixed(1)}" y1="${C[1]}" x2="${A[0].toFixed(1)}" y2="${A[1].toFixed(1)}" style="stroke:${OR};stroke-width:5;stroke-linecap:round"/>`
        + `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1]}" class="vz-c" style="stroke:var(--ink);stroke-width:2.5;stroke-dasharray:6 3"/>`;
      // angle en C
      if (cas === "droit") g += `<path d="M${(C[0] + 14).toFixed(1)},${C[1]} l0,-14 l-14,0" style="fill:none;stroke:${VERT};stroke-width:2.2"/>`;
      else { const r = 22, pe = [C[0] + r * Math.cos(st.g * D), C[1] - r * Math.sin(st.g * D)]; g += `<path d="M${C[0].toFixed(1)},${C[1]} L${(C[0] + r).toFixed(1)},${C[1]} A${r},${r} 0 0 0 ${pe[0].toFixed(1)},${pe[1].toFixed(1)} Z" style="fill:${col};fill-opacity:.35;stroke:${col};stroke-width:1.5"/>`; }
      g += TC(C[0] + 30 * Math.cos((st.g / 2) * D) + 4, C[1] - 30 * Math.sin((st.g / 2) * D) + 4, st.g + "°", 12, col, 800, "start");
      g += TC((C[0] + B[0]) / 2, C[1] + 17, "a = " + a, 12, BLEU, 800) + TC((C[0] + A[0]) / 2 - 8, (C[1] + A[1]) / 2, "b = " + b, 12, "#a06d00", 800, "end");
      const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; g += TC(m[0] + 8, m[1] - 6, "c " + (Number.isInteger(Math.sqrt(k2)) && cas === "droit" ? "= " + Math.sqrt(k2) : "≈ " + nb(Math.sqrt(k2), 1)), 12, "var(--ink)", 800, "start");
      g += TC(C[0] - 4, C[1] + 16, "C", 12, "var(--ink)", 800, "end") + poig("a", A[0], A[1]);
      // barres : a² + b² contre c²
      const K = 286 / (a * a + b * b + 2 * a * b * Math.cos((180 - G1) * D)), X0 = 16, y1 = 184, y2 = 226;
      g += `<rect x="${X0}" y="${y1}" width="${(a * a * K).toFixed(1)}" height="18" style="fill:${BLEU};fill-opacity:.75"/><rect x="${(X0 + a * a * K).toFixed(1)}" y="${y1}" width="${(b * b * K).toFixed(1)}" height="18" style="fill:${OR};fill-opacity:.75"/>`
        + T(X0, y1 - 5, `a² + b² = ${a * a} + ${b * b} = ${s2}`, "start", 11.5, "f-txt");
      g += `<rect x="${X0}" y="${y2}" width="${(k2 * K).toFixed(1)}" height="18" class="vz-barc" data-c2="${+k2.toFixed(6)}" style="fill:var(--gold);stroke:var(--gold-deep)"/>` + T(X0, y2 - 5, `c² ${cas === "droit" ? "=" : "≈"} ${nb(k2, 1)}`, "start", 11.5, "f-txt");
      g += L(X0 + s2 * K, y1 - 2, X0 + s2 * K, y2 + 22, "f-line", 1.4, "4 3");
      svg.innerHTML = g;
      const fin = ["aigu", "droit", "obtus"].every((x) => st.vus.includes(x));
      out.innerHTML = `<div>Angle en C : <b style="color:${col}">${st.g}°</b> ; c² ${cas === "droit" ? "=" : cas === "aigu" ? "&lt;" : "&gt;"} a² + b² (${nb(k2, 1)} ${cas === "droit" ? "=" : cas === "aigu" ? "&lt;" : "&gt;"} ${s2}) : angle <b style="color:${col}">${cas}</b>.</div>`
        + (fin ? `<div class="small vz-fin"><b class="vz-v">c² = a² + b² seulement quand l'angle en face de c est droit.</b> C'est la réciproque de Pythagore : on calcule c² et a² + b² ; égaux → rectangle ; c² plus petit → aigu ; c² plus grand → obtus.</div>`
          : `<div class="small muted">Trouve l'angle où la barre de c² arrive pile au trait (${st.vus.length} / 3 cas vus : aigu, droit, obtus).</div>`);
      if (+rg.value !== st.g) rg.value = st.g;
    };
    const set = (g) => { st.g = cl(Math.round(+g), G0, G1); const cas = st.g === 90 ? "droit" : st.g < 90 ? "aigu" : "obtus"; if (!st.vus.includes(cas)) st.vus.push(cas); draw(); };
    const cas = (i) => { st.i = cl(+i, 0, CHA.length - 1); st.vus = []; presse(box, ".vz-mode", st.i); set(70); };
    segOn(box, ".vz-mode", cas); rg.addEventListener("input", () => set(rg.value));
    poignees(svg, (id, x, y) => { const { cx, cy } = ech(); set(Math.atan2(cy - y, x - cx) / D); });
    Object.assign(ctl, { set, cas }); st.vus = []; draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { charniere });
  // ---------- L4-4. Dénombrer : les tenues forment un tableau ----------
  // L'élève ajoute ou retire des t-shirts (colonnes), des pantalons (rangées), puis des casquettes (le tableau entier est
  // recopié une fois par casquette). Chaque case = une tenue, dessinée. Un pantalon de plus = une rangée de plus = autant de
  // tenues que de t-shirts (pas « + 1 ») : on multiplie. Départ 2 t-shirts, 3 pantalons ; au plus 4 t-shirts, 3 pantalons,
  // 2 casquettes ; jamais 2 casquettes × 5 t-shirts (Devine) ni 3 t-shirts × 4 pantalons (défi 1 de denombr).
  const TSH = ["#e4572e", "#2a7de1", "#2e9a4a", "#8a5cd1"], PAN = ["#34495e", "#a0522d", "#8e9aa6"], CAS = ["#f4c430", "#e05fa8"];
  const tenues = (box) => {
    const st = { t: 2, p: 3, c: 0, der: null };
    box.innerHTML = `<p class="vz-sens">Chaque t-shirt va avec chaque pantalon : les tenues forment un tableau, on multiplie.</p>
      <div class="seg vz-act" style="justify-content:center;flex-wrap:wrap">
        <button type="button" data-a="t+">+ 👕</button><button type="button" data-a="t-">− 👕</button><button type="button" data-a="p+">+ 👖</button><button type="button" data-a="p-">− 👖</button><button type="button" data-a="c+">+ 🧢</button><button type="button" data-a="c-">− 🧢</button></div>
      <svg class="fig vz-fig" viewBox="0 0 320 244" role="img" aria-label="tableau des tenues : t-shirts en colonnes, pantalons en rangées"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const MAX = { t: 4, p: 3, c: 2 }, MIN = { t: 1, p: 1, c: 0 };
    const total = () => st.t * st.p * Math.max(1, st.c);
    const ctl = { st, kind: "tenues", total };
    const tenue = (x, y, w, h, ct, cp, cc) => {
      const cx = x + w / 2, s = Math.min(w / 30, h / 44);
      let g = "";
      if (cc) g += `<path d="M${(cx - 8 * s).toFixed(1)},${(y + 9 * s).toFixed(1)} a${(8 * s).toFixed(1)},${(7 * s).toFixed(1)} 0 0 1 ${(16 * s).toFixed(1)},0 l${(5 * s).toFixed(1)},0 z" style="fill:${cc}"/>`;
      const y0 = y + 11 * s;
      g += `<polygon points="${P([[cx - 7 * s, y0], [cx + 7 * s, y0], [cx + 12 * s, y0 + 5 * s], [cx + 9 * s, y0 + 9 * s], [cx + 7 * s, y0 + 7 * s], [cx + 7 * s, y0 + 17 * s], [cx - 7 * s, y0 + 17 * s], [cx - 7 * s, y0 + 7 * s], [cx - 9 * s, y0 + 9 * s], [cx - 12 * s, y0 + 5 * s]])}" style="fill:${ct}"/>`;
      g += `<polygon points="${P([[cx - 7 * s, y0 + 18 * s], [cx + 7 * s, y0 + 18 * s], [cx + 7 * s, y0 + 32 * s], [cx + 1.5 * s, y0 + 32 * s], [cx, y0 + 23 * s], [cx - 1.5 * s, y0 + 32 * s], [cx - 7 * s, y0 + 32 * s]])}" style="fill:${cp}"/>`;
      return `<g class="vz-tenue">${g}</g>`;
    };
    const draw = () => {
      const nb_ = Math.max(1, st.c), gap = 10, W = (300 - (nb_ - 1) * gap) / nb_, cw = Math.min(52, (W - 14) / st.t), ch = Math.min(60, 162 / st.p);
      let g = "";
      for (let k = 0; k < nb_; k++) {
        const bx = 10 + k * (W + gap), x0 = bx + 14 + (W - 14 - cw * st.t) / 2, y0 = 34;
        if (st.c) g += `<rect x="${bx.toFixed(1)}" y="4" width="${W.toFixed(1)}" height="${(y0 + ch * st.p + 6).toFixed(1)}" rx="6" style="fill:${CAS[k]};fill-opacity:.12;stroke:${CAS[k]};stroke-width:1.5"/>`;
        for (let i = 0; i < st.t; i++) g += `<rect x="${(x0 + i * cw + cw / 2 - 7).toFixed(1)}" y="${y0 - 16}" width="14" height="9" rx="2" style="fill:${TSH[i]}"/>`;
        for (let j = 0; j < st.p; j++) g += `<rect x="${(x0 - 13).toFixed(1)}" y="${(y0 + j * ch + ch / 2 - 6).toFixed(1)}" width="9" height="12" rx="2" style="fill:${PAN[j]}"/>`;
        for (let i = 0; i < st.t; i++) for (let j = 0; j < st.p; j++) {
          const nouv = (st.der === "t+" && i === st.t - 1) || (st.der === "p+" && j === st.p - 1) || (st.der === "c+" && k === st.c - 1);
          g += `<rect x="${(x0 + i * cw + 1).toFixed(1)}" y="${(y0 + j * ch + 1).toFixed(1)}" width="${(cw - 2).toFixed(1)}" height="${(ch - 2).toFixed(1)}" rx="3" style="fill:${nouv ? "rgba(216,155,0,.22)" : "transparent"};stroke:var(--line)"/>` + tenue(x0 + i * cw, y0 + j * ch + 2, cw, ch - 4, TSH[i], PAN[j], st.c ? CAS[k] : null);
        }
      }
      const yb = 34 + ch * st.p + 30;
      g += T(160, Math.min(yb, 238), `${st.t} t-shirt${st.t > 1 ? "s" : ""} · ${st.p} pantalon${st.p > 1 ? "s" : ""}${st.c ? ` · ${st.c} casquette${st.c > 1 ? "s" : ""}` : ""} = ${total()} tenue${total() > 1 ? "s" : ""}`, "middle", 13, "f-txt vz-lab");
      svg.innerHTML = g;
      const n = total(), calc = st.c ? `${st.t} · ${st.p} · ${st.c}` : `${st.t} · ${st.p}`;
      const msg = { "t+": `Un t-shirt de plus : une colonne de plus, donc <b>${st.p * Math.max(1, st.c)} tenues de plus</b> (une par pantalon${st.c ? " et par casquette" : ""}), pas 1.`,
        "p+": `Un pantalon de plus : une rangée de plus, donc <b>${st.t * Math.max(1, st.c)} tenues de plus</b> (une par t-shirt${st.c ? " et par casquette" : ""}), pas 1.`,
        "c+": st.c === 1 ? "Une casquette pour toutes les tenues : le nombre ne change pas encore." : `Une casquette de plus : <b>tout le tableau est recopié</b>, le nombre de tenues est multiplié.`,
        "t-": "Un t-shirt de moins : une colonne entière disparaît.", "p-": "Un pantalon de moins : une rangée entière disparaît.", "c-": "Une casquette de moins : un tableau de moins." }[st.der] || "Ajoute un t-shirt, un pantalon, puis des casquettes.";
      out.innerHTML = `<div>${calc} = <b class="vz-v">${n} tenue${n > 1 ? "s" : ""}</b></div><div class="small">${msg}</div>`
        + (st.c >= 2 ? `<div class="small vz-fin">Choix successifs : on multiplie les nombres de possibilités (c'est aussi un arbre : ${st.c} branches, puis ${st.t}, puis ${st.p}).</div>` : "");
      box.querySelectorAll(".vz-act button").forEach((b) => { const [k, sgn] = [b.dataset.a[0], b.dataset.a[1]]; b.disabled = sgn === "+" ? st[k] >= MAX[k] : st[k] <= MIN[k]; });
    };
    const act = (a) => { const k = a[0], d = a[1] === "+" ? 1 : -1; if (st[k] + d > MAX[k] || st[k] + d < MIN[k]) return false; st[k] += d; st.der = a; draw(); return true; };
    box.querySelectorAll(".vz-act button").forEach((b) => (b.onclick = () => act(b.dataset.a)));
    Object.assign(ctl, { act, set: () => {} }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { tenues });
  // ---------- L4-5. Inéquations : multiplier par un négatif retourne la droite ----------
  // Deux nombres a < b (points bleu et rouge) sur la droite du haut ; l'élève choisit k (curseur) : leurs images k · a et k · b
  // sur la droite du bas, reliées par des flèches. k > 0 : les flèches ne se croisent pas, l'ordre reste ; k < 0 : elles se
  // croisent, l'ordre se retourne ; k = 0 : tout arrive en 0. Mode « + k » : une translation ne retourne jamais. Paires (−1 ; 2)
  // et (1 ; 3) ; jamais −3x > 12, −2x > 6, 3x − 4 ≤ 11, 5 − x < 2 (Devine et défis d'ineq).
  const MIR = [[-1, 2], [1, 3]];
  const miroir = (box) => {
    const u = 15.5, X = (v) => 160 + v * u, Y1 = 74, Y2 = 176;
    const st = { op: "f", k: 2, i: 0, vus: [] };
    box.innerHTML = `<p class="vz-sens">Multiplier par un nombre négatif fait faire un demi-tour à la droite : le plus petit devient le plus grand.</p>
      ${modes("vz-mode", "opération", [["f", "× k"], ["p", "+ k"]])}
      ${modes("vz-ab", "nombres", MIR.map((m, i) => [String(i), `a = ${nb(m[0])}, b = ${nb(m[1])}`]), "0")}
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="deux nombres et leurs images sur une droite graduée"></svg>
      ${range("vz-k", "k", -3, 3, 0.5, st.k)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rk = box.querySelector(".vz-k input"), lk = box.querySelector(".vz-k span");
    const im = (v) => (st.op === "f" ? st.k * v : st.k + v);
    const ctl = { st, kind: "miroir", MIR, im };
    const cmp = (x, y) => (x < y ? "&lt;" : x > y ? "&gt;" : "=");
    const draw = () => {
      const [a, b] = MIR[st.i], ia = im(a), ib = im(b), sens = ia < ib ? "garde" : ia > ib ? "retourne" : "nul";
      let g = "";
      for (const [y, lab] of [[Y1, "avant"], [Y2, "après"]]) {
        g += L(X(-9.6), y, X(9.6), y, "f-line", 1.4);
        for (let v = -9; v <= 9; v++) g += L(X(v), y - (v % 5 ? 3 : 5), X(v), y + (v % 5 ? 3 : 5), "f-line", 1) + (v % 3 ? "" : T(X(v), y + 17, nb(v), "middle", 10));
        g += T(6, y - 10, lab, "start", 11, "f-txt muted");
      }
      const fl = (x1, x2, col) => `<line x1="${X(x1).toFixed(1)}" y1="${Y1 + 7}" x2="${X(x2).toFixed(1)}" y2="${Y2 - 9}" class="vz-fleche" style="stroke:${col};stroke-width:2;opacity:.75"/>`
        + `<path d="M${X(x2).toFixed(1)},${Y2 - 6} l-4,-8 h8 z" style="fill:${col}"/>`;
      g += fl(a, ia, BLEU) + fl(b, ib, ROUGE);
      g += `<circle cx="${X(a)}" cy="${Y1}" r="6" style="fill:${BLEU}"/><circle cx="${X(b)}" cy="${Y1}" r="6" style="fill:${ROUGE}"/>`
        + `<circle cx="${X(ia).toFixed(1)}" cy="${Y2}" r="6" class="vz-im" data-v="${ia}" style="fill:${BLEU}"/><circle cx="${X(ib).toFixed(1)}" cy="${Y2}" r="6" class="vz-im" data-v="${ib}" style="fill:${ROUGE};${ia === ib ? "opacity:.6" : ""}"/>`;
      g += TC(X(a), Y1 - 11, "a", 12, BLEU, 800) + TC(X(b), Y1 - 11, "b", 12, ROUGE, 800);
      g += TC(250, 30, `${nb(a)} &lt; ${nb(b)}`, 14, "var(--ink)", 800) + TC(250, Y2 + 38, `${nb(ia)} ${cmp(ia, ib)} ${nb(ib)}`, 14, sens === "retourne" ? ROUGE : sens === "nul" ? OR : VERT, 800);
      svg.innerHTML = g;
      const opT = st.op === "f" ? `× ${st.k < 0 ? "(" + nb(st.k) + ")" : nb(st.k)}` : `${st.k < 0 ? "− " + nb(-st.k) : "+ " + nb(st.k)}`;
      const fin = st.vus.includes("retourne") && st.vus.includes("garde");
      out.innerHTML = `<div>${nb(a)} &lt; ${nb(b)} ; ${opT} : ${nb(ia)} ${cmp(ia, ib)} ${nb(ib)} → <b style="color:${sens === "retourne" ? ROUGE : sens === "nul" ? OR : VERT}">${sens === "retourne" ? "l'ordre se retourne" : sens === "nul" ? "les deux arrivent en 0 : plus d'inégalité" : "l'ordre reste"}</b>.</div>`
        + (st.op === "p" ? `<div class="small muted">Ajouter (ou soustraire) un nombre fait glisser la droite : l'ordre ne change jamais.</div>` : sens === "retourne" ? `<div class="small muted">Les flèches se croisent : le plus petit est devenu le plus grand.</div>` : "")
        + (fin ? `<div class="small vz-fin"><b class="vz-v">Multiplier ou diviser les deux membres par un nombre négatif retourne le sens de l'inégalité</b> ; par un nombre positif, ou en ajoutant, le sens reste.</div>` : "");
      if (+rk.value !== st.k) rk.value = st.k;
    };
    const set = (k) => { st.k = st.op === "f" ? cl(Math.round(+k * 2) / 2, -3, 3) : cl(Math.round(+k), -5, 5); if (st.op === "f" && st.k) { const z = st.k < 0 ? "retourne" : "garde"; if (!st.vus.includes(z)) st.vus.push(z); } draw(); };
    const mode = (m) => { st.op = m; presse(box, ".vz-mode", m); rk.min = m === "f" ? -3 : -5; rk.max = m === "f" ? 3 : 5; rk.step = m === "f" ? 0.5 : 1; lk.textContent = m === "f" ? "k (on multiplie)" : "k (on ajoute)"; set(m === "f" ? 2 : 3); };
    const paire = (i) => { st.i = cl(+i, 0, MIR.length - 1); presse(box, ".vz-ab", st.i); draw(); };
    segOn(box, ".vz-mode", mode); segOn(box, ".vz-ab", paire); rk.addEventListener("input", () => set(rk.value));
    lk.textContent = "k (on multiplie)";
    Object.assign(ctl, { set, mode, paire }); st.vus = []; set(st.k); st.vus = []; draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { miroir });
  // ---------- L4-6. Translation d'un graphe : f(x − a) + b ----------
  // Le graphe de base (x² ou |x|, en pointillé) et g(x) = f(x − a) + b (bleu). L'élève déplace le sommet (poignée dorée) ou
  // règle a et b (curseurs). Le point P(1 ; f(1)) et son image P'(1 + a ; f(1) + b) : g(1 + a) = f(1) + b, la même valeur que f,
  // a unités plus loin → « x − a » pousse le graphe vers la DROITE de a. Départ a = 0, b = 0 ; jamais (x − 3)² ni (x + 4)²
  // proposés d'office (Devine et défis de transf).
  const DEC = { car: { t: "x²", f: (x) => x * x, e: (a) => `(${a})²` }, abs: { t: "|x|", f: (x) => Math.abs(x), e: (a) => `|${a}|` } };
  const decale = (box) => {
    const u = 21, X = (v) => 160 + v * u, Y = (v) => 118 - v * u;
    const st = { m: "car", a: 0, b: 0, vus: [] };
    box.innerHTML = `<p class="vz-sens">Remplacer x par x − a pousse le graphe de a vers la droite : il faut aller a plus loin pour retrouver les mêmes valeurs.</p>
      ${modes("vz-mode", "fonction de base", Object.entries(DEC).map(([k, o]) => [k, "f(x) = " + o.t]))}
      <svg class="fig vz-fig" viewBox="0 0 320 206" role="img" aria-label="graphe de f et graphe translaté" style="touch-action:none"></svg>
      ${range("vz-a", "a (horizontal)", -4, 4, 1, 0)}${range("vz-b", "b (vertical)", -3, 4, 1, 0)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ra = box.querySelector(".vz-a input"), rb = box.querySelector(".vz-b input");
    const f = (x) => DEC[st.m].f(x), g = (x) => f(x - st.a) + st.b;
    const expr = () => { const a = st.a, b = st.b, in_ = a === 0 ? "x" : a > 0 ? "x − " + a : "x + " + -a; return DEC[st.m].e(in_) + (b ? (b > 0 ? " + " + b : " − " + -b) : ""); };
    const ctl = { st, kind: "decale", g, f, expr };
    const courbe = (h, cls, sty) => { let d = "", pen = false; for (let i = 0; i <= 280; i++) { const x = -7 + (14 * i) / 280, y = h(x); if (y > 4.2 || y < -4.2) { pen = false; continue; } d += (pen ? "L" : "M") + X(x).toFixed(1) + "," + Y(y).toFixed(1) + " "; pen = true; } return `<path d="${d}" class="${cls}" style="fill:none;${sty}"/>`; };
    const draw = () => {
      const { a, b } = st;
      let s_ = "";
      for (let v = -7; v <= 7; v++) s_ += L(X(v), Y(-3.8), X(v), Y(4.2), "f-grid", 0.6);
      for (let v = -3; v <= 4; v++) s_ += L(X(-7), Y(v), X(7), Y(v), "f-grid", 0.6);
      s_ += L(X(-7), Y(0), X(7), Y(0), "f-line", 1.3) + L(X(0), Y(-3.8), X(0), Y(4.2), "f-line", 1.3);
      for (const v of [-6, -4, -2, 2, 4, 6]) s_ += T(X(v), Y(0) + 13, nb(v), "middle", 9.5, "f-txt muted");
      for (const v of [-2, 2, 4]) s_ += T(X(0) - 4, Y(v) + 3, nb(v), "end", 9.5, "f-txt muted");
      s_ += courbe(f, "vz-f", "stroke:#8e9aa6;stroke-width:2;stroke-dasharray:5 4") + courbe(g, "vz-g", `stroke:${BLEU};stroke-width:3`);
      // P et P'
      const P0 = [1, f(1)], P1 = [1 + a, f(1) + b];
      if (a || b) s_ += `<line x1="${X(P0[0])}" y1="${Y(P0[1])}" x2="${X(P1[0])}" y2="${Y(P1[1])}" style="stroke:${OR};stroke-width:2;stroke-dasharray:4 3"/>`;
      s_ += `<circle cx="${X(P0[0])}" cy="${Y(P0[1])}" r="4.5" style="fill:#8e9aa6"/>` + `<circle cx="${X(P1[0])}" cy="${Y(P1[1])}" r="5" class="vz-p1" data-xy="${P1}" style="fill:${OR}"/>`;
      s_ += TC(X(P0[0]) + 7, Y(P0[1]) + 4, "P", 11, "#6b7785", 800, "start") + (a || b ? TC(X(P1[0]) + 7, Y(P1[1]) < 34 ? Y(P1[1]) + 22 : Y(P1[1]) - 5, "P′", 11, "#a06d00", 800, "start") : ""); // 06.12 : P′ confondu avec P, une seule étiquette
      s_ += poig("s", X(a), Y(b)) + TC(X(a) - 9, Y(b) + (b === 0 ? -10 : 19), `(${nb(a)} ; ${nb(b)})`, 11, BLEU, 800, "end"); // 06.12 (lot 5) : sur l'axe, au-dessus (chevauchait la graduation −2)
      s_ += `<rect x="168" y="3" width="148" height="20" rx="4" style="fill:#fff;opacity:.85"/>` + TC(312, 18, "g(x) = " + expr(), 13, BLEU, 800, "end");
      svg.innerHTML = s_;
      const sensA = a > 0 ? `de ${a} vers la droite` : a < 0 ? `de ${-a} vers la gauche` : "", sensB = b > 0 ? `de ${b} vers le haut` : b < 0 ? `de ${-b} vers le bas` : "";
      out.innerHTML = `<div>g(x) = ${expr()} : le graphe de f est déplacé ${[sensA, sensB].filter(Boolean).join(" et ") || "de 0 (pas encore bougé)"}. Le sommet passe de (0 ; 0) à <b>(${nb(a)} ; ${nb(b)})</b>.</div>`
        + (a ? `<div class="small">P(1 ; ${nb(f(1))}) devient P′(${nb(1 + a)} ; ${nb(f(1) + b)}) : g(${nb(1 + a)}) = f(${nb(1 + a)} ${a > 0 ? "− " + a : "+ " + -a}) ${b ? (b > 0 ? "+ " + b : "− " + -b) : ""} = f(1)${b ? (b > 0 ? " + " + b : " − " + -b) : ""}. <b>${a > 0 ? `Le « − ${a} » retarde x : g fait la même chose que f, ${a} plus loin, donc à droite.` : `Le « + ${-a} » avance x : g fait la même chose que f, ${-a} plus tôt, donc à gauche.`}</b></div>`
          : `<div class="small muted">Déplace le sommet (poignée) ou règle a et b.</div>`);
      if (+ra.value !== a) ra.value = a; if (+rb.value !== b) rb.value = b;
    };
    const set = (a, b) => { if (a !== null && a !== undefined) st.a = cl(Math.round(+a), -4, 4); if (b !== null && b !== undefined) st.b = cl(Math.round(+b), -3, 4); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode); ra.addEventListener("input", () => set(ra.value)); rb.addEventListener("input", () => set(null, rb.value));
    poignees(svg, (id, x, y) => set((x - 160) / u, (118 - y) / u));
    Object.assign(ctl, { set, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { decale });
  // ---------- L4-7. Valeurs exactes : deux triangles à couper ----------
  // Un carré de côté 1 coupé par sa diagonale (√2 par Pythagore) : 45°. Un triangle équilatéral de côté 2 coupé par sa hauteur
  // (√3) : 30° et 60°. L'élève coupe, puis choisit un angle : côté opposé (rouge), adjacent (bleu), hypoténuse (or), et les
  // rapports exacts sin, cos, tan. Bilan (tableau) après les trois angles. Jamais 12 · sin 30°, 20 · cos 60° ni pente en %
  // (défis de trigexact).
  const EXA = {
    car: { t: "Demi-carré", ang: [45], pyth: "1² + 1² = 2 : la diagonale mesure √2" },
    equi: { t: "Demi-équilatéral", ang: [60, 30], pyth: "2² − 1² = 3 : la hauteur mesure √3" } };
  const VAL = { 45: { o: "1", a: "1", h: "√2", sin: "1/√2 = √2/2", cos: "1/√2 = √2/2", tan: "1/1 = 1", v: [Math.SQRT1_2, Math.SQRT1_2, 1] },
    60: { o: "√3", a: "1", h: "2", sin: "√3/2", cos: "1/2", tan: "√3/1 = √3", v: [Math.sqrt(3) / 2, 0.5, Math.sqrt(3)] },
    30: { o: "1", a: "√3", h: "2", sin: "1/2", cos: "√3/2", tan: "1/√3 = √3/3", v: [0.5, Math.sqrt(3) / 2, 1 / Math.sqrt(3)] } };
  const exactes = (box) => {
    const st = { m: "car", coupe: false, a: null, vus: [] };
    box.innerHTML = `<p class="vz-sens">Les valeurs exactes sortent de deux triangles : le demi-carré (45°) et le demi-triangle équilatéral (30° et 60°).</p>
      ${modes("vz-mode", "triangle", Object.entries(EXA).map(([k, o]) => [k, o.t]))}
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="triangle coupé en deux, côtés opposé, adjacent, hypoténuse"></svg>
      <div class="seg vz-act" style="justify-content:center;flex-wrap:wrap"></div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), act = box.querySelector(".vz-act");
    const ctl = { st, kind: "exactes", EXA, VAL };
    const seg = (p, q, col, w, cls = "") => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" class="${cls}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/>`;
    const draw = () => {
      let g = "";
      const a = st.a, V = a ? VAL[a] : null, cO = ROUGE, cA = BLEU, cH = "#c99000";
      if (st.m === "car") {
        const A = [80, 184], B = [230, 184], C = [230, 34], D = [80, 34];
        g += `<polygon points="${P([A, B, C, D])}" style="fill:${st.coupe ? "#eef2f7" : "rgba(42,125,225,.12)"};stroke:var(--ink);stroke-width:1.5${st.coupe ? ";stroke-dasharray:4 3" : ""}"/>`;
        if (st.coupe) {
          g += `<polygon points="${P([A, B, C])}" style="fill:rgba(42,125,225,.12)"/>`;
          g += seg(A, B, a ? cA : "var(--ink)", a ? 5 : 2, "vz-adj") + seg(B, C, a ? cO : "var(--ink)", a ? 5 : 2, "vz-opp") + seg(A, C, a ? cH : "var(--ink)", a ? 5 : 2.5, "vz-hyp");
          g += `<path d="M${B[0] - 14},${B[1]} l0,-14 l14,0" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>`;
          g += TC((A[0] + B[0]) / 2, B[1] + 18, "1", 13, a ? cA : "var(--ink)", 800) + TC(B[0] + 10, (B[1] + C[1]) / 2 + 4, "1", 13, a ? cO : "var(--ink)", 800, "start") + TC((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 6, "√2", 13, a ? cH : "var(--ink)", 800, "end");
          if (a) g += `<path d="M${A[0]},${A[1]} L${A[0] + 30},${A[1]} A30,30 0 0 0 ${(A[0] + 30 * Math.cos(Math.PI / 4)).toFixed(1)},${(A[1] - 30 * Math.sin(Math.PI / 4)).toFixed(1)} Z" style="fill:${OR};fill-opacity:.45"/>` + TC(A[0] + 38, A[1] - 8, "45°", 12, "#a06d00", 800, "start");
        } else g += TC(155, 112, "1", 13, "var(--ink)", 800) + TC(155, 200, "côté 1", 12, "var(--ink)", 700);
      } else {
        const h = 90 * Math.sqrt(3), A = [70, 196], B = [250, 196], C = [160, 196 - h], H = [160, 196];
        g += `<polygon points="${P([A, B, C])}" style="fill:${st.coupe ? "#eef2f7" : "rgba(42,125,225,.12)"};stroke:var(--ink);stroke-width:1.5${st.coupe ? ";stroke-dasharray:4 3" : ""}"/>`;
        if (st.coupe) {
          g += `<polygon points="${P([A, H, C])}" style="fill:rgba(42,125,225,.12)"/>`;
          const opp = a === 60 ? [H, C] : [A, H], adj = a === 60 ? [A, H] : [H, C];
          g += seg(A, H, a ? (a === 60 ? cA : cO) : "var(--ink)", a ? 5 : 2) + seg(H, C, a ? (a === 60 ? cO : cA) : "var(--ink)", a ? 5 : 2) + seg(A, C, a ? cH : "var(--ink)", a ? 5 : 2.5);
          g += `<g style="display:none" class="vz-meta" data-opp="${opp.flat().join(",")}" data-adj="${adj.flat().join(",")}"></g>`;
          g += `<path d="M${H[0] - 13},${H[1]} l0,-13 l13,0" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>`;
          g += TC((A[0] + H[0]) / 2, H[1] + 17, "1", 13, a ? (a === 60 ? cA : cO) : "var(--ink)", 800) + TC(H[0] + 8, (H[1] + C[1]) / 2 + 4, "√3", 13, a ? (a === 60 ? cO : cA) : "var(--ink)", 800, "start") + TC((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2, "2", 13, a ? cH : "var(--ink)", 800, "end");
          if (a === 60) g += `<path d="M${A[0]},${A[1]} L${A[0] + 30},${A[1]} A30,30 0 0 0 ${(A[0] + 15).toFixed(1)},${(A[1] - 26).toFixed(1)} Z" style="fill:${OR};fill-opacity:.45"/>` + TC(A[0] + 36, A[1] - 9, "60°", 12, "#a06d00", 800, "start");
          if (a === 30) g += `<path d="M${C[0]},${C[1]} L${C[0]},${C[1] + 34} A34,34 0 0 1 ${(C[0] - 17).toFixed(1)},${(C[1] + 29.4).toFixed(1)} Z" style="fill:${OR};fill-opacity:.45"/>` + TC(C[0] + 8, C[1] + 50, "30°", 12, "#a06d00", 800, "start");
        } else g += TC(110, 120, "2", 13, "var(--ink)", 800, "end") + TC(210, 120, "2", 13, "var(--ink)", 800, "start") + TC(160, 212, "2", 13, "var(--ink)", 800);
      }
      svg.innerHTML = g;
      const E = EXA[st.m];
      act.innerHTML = st.coupe ? E.ang.map((x) => `<button type="button" data-a="${x}" aria-pressed="${a === x}">Angle ${x}°</button>`).join("") : `<button type="button" class="vz-coupe">✂ Couper en deux</button>`;
      act.querySelectorAll("button").forEach((b) => (b.onclick = () => (b.dataset.a ? angle(+b.dataset.a) : coupe())));
      const fin = [30, 45, 60].every((x) => st.vus.includes(x));
      out.innerHTML = !st.coupe ? `<div class="small muted">${st.m === "car" ? "Un carré de côté 1." : "Un triangle équilatéral de côté 2 : trois angles de 60°."} Coupe-le en deux.</div>`
        : `<div>${E.pyth} (Pythagore).</div>` + (V ? `<div>Angle ${a}° : opposé <b style="color:${cO}">${V.o}</b>, adjacent <b style="color:${cA}">${V.a}</b>, hypoténuse <b style="color:${cH}">${V.h}</b></div>`
          + `<div class="vz-v">sin ${a}° = ${V.sin} ; cos ${a}° = ${V.cos} ; tan ${a}° = ${V.tan}</div>` : `<div class="small muted">Choisis un angle du demi-triangle.</div>`)
        + (fin ? `<div class="small vz-fin"><b>Les trois angles :</b> sin 30° = cos 60° = 1/2 ; sin 45° = cos 45° = √2/2 ; sin 60° = cos 30° = √3/2. Pas besoin d'apprendre par cœur : on redessine le demi-carré ou le demi-triangle.</div>` : "");
    };
    const coupe = () => { st.coupe = true; draw(); return true; };
    const angle = (x) => { if (!st.coupe || !EXA[st.m].ang.includes(+x)) return false; st.a = +x; if (!st.vus.includes(st.a)) st.vus.push(st.a); draw(); return true; };
    const mode = (m) => { st.m = m; st.coupe = false; st.a = null; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-mode", mode);
    Object.assign(ctl, { coupe, angle, mode, set: () => {} }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { exactes });
  // ---------- L4-8. Médianes : elles se croisent toujours, aux deux tiers ----------
  // Triangle à déformer (trois poignées). Les trois médianes (sommet → milieu du côté opposé) se coupent en G, quel que soit le
  // triangle ; chaque médiane est partagée en trois parts égales (marques) : deux du côté du sommet (bleu), une du côté du
  // milieu (orange). Longueurs mesurées sur la médiane choisie. Jamais une médiane de 12 ni une hypoténuse de 10 (défis de
  // droitesrem) au départ.
  const gravite = (box) => {
    const u = 20, X = (v) => 10 + v * u, Y = (v) => 222 - v * u;
    const st = { S: { A: [1.5, 1.5], B: [13.5, 3], C: [5, 9.5] }, med: "A", moves: 0 };
    box.innerHTML = `<p class="vz-sens">Déforme le triangle comme tu veux : les trois médianes se croisent toujours en un même point G, aux deux tiers de chacune.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 232" role="img" aria-label="triangle, ses trois médianes et le centre de gravité" style="touch-action:none"></svg>
      ${modes("vz-med", "médiane mesurée", [["A", "Médiane de A"], ["B", "de B"], ["C", "de C"]])}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const mil = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const G = () => { const { A, B, C } = st.S; return [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; };
    const opp = { A: ["B", "C"], B: ["A", "C"], C: ["A", "B"] };
    const M = (k) => mil(st.S[opp[k][0]], st.S[opp[k][1]]);
    const aire = (S) => Math.abs((S.B[0] - S.A[0]) * (S.C[1] - S.A[1]) - (S.C[0] - S.A[0]) * (S.B[1] - S.A[1])) / 2;
    const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const ctl = { st, kind: "gravite", G, M };
    const draw = () => {
      const S = st.S, g0 = G(), sc = (p) => [X(p[0]), Y(p[1])];
      let g = "";
      for (let v = 0; v <= 15; v++) g += L(X(v), Y(0), X(v), Y(10.5), "f-grid", 0.5);
      for (let v = 0; v <= 10; v++) g += L(X(0), Y(v), X(15), Y(v), "f-grid", 0.5);
      g += `<polygon points="${P([S.A, S.B, S.C].map(sc))}" style="fill:rgba(42,125,225,.08);stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>`;
      for (const k of ["A", "B", "C"]) {
        const V = S[k], Mk = M(k), on = k === st.med, w = on ? 3.5 : 2;
        g += `<line x1="${X(V[0]).toFixed(1)}" y1="${Y(V[1]).toFixed(1)}" x2="${X(g0[0]).toFixed(1)}" y2="${Y(g0[1]).toFixed(1)}" class="vz-med" data-k="${k}" style="stroke:${BLEU};stroke-width:${w};opacity:${on ? 1 : 0.55}"/>`
          + `<line x1="${X(g0[0]).toFixed(1)}" y1="${Y(g0[1]).toFixed(1)}" x2="${X(Mk[0]).toFixed(1)}" y2="${Y(Mk[1]).toFixed(1)}" style="stroke:${OR};stroke-width:${w};opacity:${on ? 1 : 0.55}"/>`;
        // marques aux tiers
        for (const t of [1 / 3, 2 / 3]) { const p = [V[0] + (Mk[0] - V[0]) * t, V[1] + (Mk[1] - V[1]) * t]; g += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${on ? 3.2 : 2.4}" style="fill:#fff;stroke:var(--ink);stroke-width:1.2"/>`; }
        g += `<rect x="${(X(Mk[0]) - 3.5).toFixed(1)}" y="${(Y(Mk[1]) - 3.5).toFixed(1)}" width="7" height="7" style="fill:var(--ink)"/>`;
      }
      g += `<circle cx="${X(g0[0]).toFixed(1)}" cy="${Y(g0[1]).toFixed(1)}" r="6" class="vz-g" style="fill:${ROUGE};stroke:#fff;stroke-width:1.5"/>` + TC(X(g0[0]) + 9, Y(g0[1]) - 8, "G", 13, ROUGE, 800, "start");
      const Mm = M(st.med); g += TC(X(Mm[0]) + (Mm[0] > g0[0] ? 9 : -9), Y(Mm[1]) + (Mm[1] > g0[1] ? -6 : 16), "M", 12, "var(--ink)", 800, Mm[0] > g0[0] ? "start" : "end");
      for (const k of ["A", "B", "C"]) { const V = S[k], dx = V[0] - g0[0], dy = V[1] - g0[1], n = Math.hypot(dx, dy) || 1; g += poig(k, X(V[0]), Y(V[1])) + TC(cl(X(V[0]) + (dx / n) * 20, 10, 310), cl(Y(V[1]) - (dy / n) * 20 + 5, 12, 228), k, 13, "var(--ink)", 800); }
      svg.innerHTML = g;
      const V = S[st.med], tot = d(V, Mm);
      out.innerHTML = `<div>Médiane [${st.med}M] ≈ ${nb(tot, 1)}, coupée en trois parts égales (≈ ${nb(tot / 3, 1)}) : <b style="color:${BLEU}">${st.med}G = 2 parts</b>, <b style="color:${OR}">GM = 1 part</b>.</div>`
        + (st.moves >= 3 ? `<div class="small vz-fin"><b class="vz-v">Quel que soit le triangle, les trois médianes passent par G (le centre de gravité), situé aux deux tiers de chaque médiane depuis le sommet.</b> Un triangle en carton tient en équilibre sur la pointe d'un crayon placée en G.</div>`
          : `<div class="small muted">Déplace les sommets (poignées dorées) : les trois médianes se croisent-elles toujours ? (${st.moves} / 3)</div>`);
    };
    const set = (k, x, y) => { const S = Object.assign({}, st.S, { [k]: [cl(Math.round(+x * 2) / 2, 0.5, 14.5), cl(Math.round(+y * 2) / 2, 0.5, 10)] }); if (aire(S) < 6) return false; const ch = String(S[k]) !== String(st.S[k]); st.S = S; if (ch) st.moves++; draw(); return true; };
    const med = (k) => { st.med = k; presse(box, ".vz-med", k); draw(); };
    segOn(box, ".vz-med", med);
    poignees(svg, (id, x, y) => set(id, (x - 10) / u, (222 - y) / u));
    Object.assign(ctl, { set, med }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { gravite });
  VISU._h4 = { cl, range, modes, segOn, presse, TC, poignees, poig, OR, BLEU, ROUGE, VERT }; // 06.12 : outils repris par le lot 5
})();

// ---------- 06.12 (/app, lot 5 : « continue le travail de visualisations ») : d'abord les idées « Plus tard » du lot 4, puis
// un nouvel inventaire des trous (1re–2e Collège, 3e–4e, 6e–5e France, lycée français, 9e–10e CO). Mêmes règles que le lot 4 :
// l'élève MANIPULE ; une image mentale (phrase-titre) ; aucune règle CSS ; valeurs jamais celles du Devine ni des défis de la
// leçon ; textes par profil (× en France, · en Suisse). Liste : tools/visualisations.md (lot 5).
(() => {
  const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
  const { cl, range, modes, segOn, presse, TC, poignees, poig, OR, BLEU, ROUGE, VERT } = VISU._h4;
  const fr = () => typeof state !== "undefined" && !!state && !!state.profile && state.profile.system === "FR";
  const FX = () => (fr() ? "×" : "·"); // produit écrit : « × » en France, « · » en Suisse
  const D = Math.PI / 180, ORF = "#a06d00";
  const bouton = (cls, t) => `<button type="button" class="btn-ghost small ${cls}">${t}</button>`;
  const fond = (x, y, w, h) => `<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${w}" height="${h}" rx="3" style="fill:#fff;opacity:.85"/>`;
  const seg = (p, q, col, w, dash, cls = "") => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"${cls ? ` class="${cls}"` : ""} style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? `;stroke-dasharray:${dash}` : ""}"/>`;
  const pt = (p, r, col, cls = "") => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"${cls ? ` class="${cls}"` : ""} style="fill:${col}"/>`;
  // petite animation de 0 à 1 (ou retour) en 0,7 s ; mouvement réduit ou « tout de suite » : directement à la fin
  const glisse = (box, st, k, to, draw, vite) => {
    if (vite || calme()) { st[k] = to; draw(); return; }
    const t0 = performance.now(), p0 = st[k];
    const pas = (now) => { if (!box.isConnected) return; const a = Math.min(1, (now - t0) / 700); st[k] = p0 + (to - p0) * a; draw(); if (a < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  };

  // ---------- L5-1. Pyramide : le triangle rectangle caché (airepyr, 11e CO) ----------
  // Pyramide régulière en verre, base carrée de côté 14 (demi-côté 7) ; l'élève la tourne (curseur), règle la hauteur (curseur
  // ou poignée au sommet) et « sort » le triangle hauteur – demi-côté – apothème, qui se pose à plat à côté, rectangle au centre
  // de la base. Jamais 6 et 4 (Devine), 10 et 12, 16 et 10, 8 et 3 (défis), 12 et 8 (« plus ») : la base vaut toujours 14.
  const apotheme = (box) => {
    const C2 = 7, s = 9, e = 22 * D, cx = 112, cy = 150, O2 = [246, 118];
    const st = { h: 8, th: 30, p: 0, vu: false, hs: [] };
    box.innerHTML = `<p class="vz-sens">Dans la pyramide se cache un triangle rectangle : la hauteur, le demi-côté de la base et l'apothème.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 198" role="img" aria-label="pyramide à base carrée et son triangle rectangle caché" style="touch-action:none"></svg>
      ${range("vz-th", "Tourner la pyramide", 0, 355, 5, st.th)}${range("vz-h", "Hauteur h", 3, 12, 1, st.h)}
      <div class="seg" style="justify-content:center">${bouton("vz-sort", "↗ Sortir le triangle")}</div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rth = box.querySelector(".vz-th input"), rh = box.querySelector(".vz-h input"), bs = box.querySelector(".vz-sort");
    const ctl = { st, kind: "apotheme", a: () => Math.sqrt(st.h * st.h + C2 * C2) };
    const pr = ([x, y, z]) => { const t = st.th * D, xr = x * Math.cos(t) - y * Math.sin(t), yr = x * Math.sin(t) + y * Math.cos(t); return [cx + s * xr, cy - s * (z * Math.cos(e) + yr * Math.sin(e))]; };
    const BS = [[C2, C2], [-C2, C2], [-C2, -C2], [C2, -C2]];
    const visible = (i) => { const [a, b] = [BS[i], BS[(i + 1) % 4]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = Math.hypot(...m), t = st.th * D, dy = (m[0] / n) * Math.sin(t) + (m[1] / n) * Math.cos(t);
      return -st.h * dy * Math.cos(e) + C2 * Math.sin(e) > 0; };
    const draw = () => {
      const h = st.h, S3 = [0, 0, h], S = pr(S3), B = BS.map(([x, y]) => pr([x, y, 0])), vis = [0, 1, 2, 3].map(visible), p = st.p;
      let g = "";
      // arêtes cachées (pointillés), puis triangle caché, puis faces visibles (verre) et arêtes visibles
      const ar = []; for (let i = 0; i < 4; i++) { ar.push([B[i], B[(i + 1) % 4], vis[i]]); ar.push([S, B[i], vis[i] || vis[(i + 3) % 4]]); }
      for (const [a, b, v] of ar) if (!v) g += seg(a, b, "#8e9aa6", 1.3, "4 3");
      // le triangle : O (centre de la base), S (sommet), M (milieu d'une arête) ; à plat à droite quand on le sort
      const Oi = pr([0, 0, 0]), Mi = pr([C2, 0, 0]), Of = O2, Mf = [O2[0] + C2 * s, O2[1]], Sf = [O2[0], O2[1] - h * s];
      const lp = (a, b) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], O = lp(Oi, Of), M = lp(Mi, Mf), Sx = lp(S, Sf);
      if (p > 0) g += `<polygon points="${P([Oi, S, Mi])}" style="fill:none;stroke:#8e9aa6;stroke-width:1;stroke-dasharray:3 3"/>`;
      g += `<polygon points="${P([O, Sx, M])}" class="vz-tri5" style="fill:${OR};fill-opacity:.22;stroke:none"/>`;
      g += seg(O, Sx, ROUGE, 3, "", "vz-h5") + seg(O, M, BLEU, 3, "", "vz-c5") + seg(Sx, M, VERT, 3, "", "vz-a5");
      // angle droit en O (dans le plan du triangle)
      const u1 = [(M[0] - O[0]), (M[1] - O[1])], u2 = [(Sx[0] - O[0]), (Sx[1] - O[1])], n1 = Math.hypot(...u1) || 1, n2 = Math.hypot(...u2) || 1, q = 8;
      g += `<path d="M${(O[0] + (u1[0] / n1) * q).toFixed(1)},${(O[1] + (u1[1] / n1) * q).toFixed(1)} l${((u2[0] / n2) * q).toFixed(1)},${((u2[1] / n2) * q).toFixed(1)} l${((-u1[0] / n1) * q).toFixed(1)},${((-u1[1] / n1) * q).toFixed(1)}" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>`;
      for (let i = 0; i < 4; i++) if (vis[i]) g += `<polygon points="${P([S, B[i], B[(i + 1) % 4]])}" style="fill:${BLEU};fill-opacity:.07;stroke:none"/>`;
      for (const [a, b, v] of ar) if (v) g += seg(a, b, "var(--ink)", 1.8);
      // côté de la base : sous l'arête la plus en avant
      let iv = 0; for (let i = 1; i < 4; i++) if (B[i][1] + B[(i + 1) % 4][1] > B[iv][1] + B[(iv + 1) % 4][1]) iv = i;
      const mb = [(B[iv][0] + B[(iv + 1) % 4][0]) / 2, (B[iv][1] + B[(iv + 1) % 4][1]) / 2];
      g += TC(cl(mb[0], 24, 200), Math.min(194, mb[1] + 15), "14", 11, "var(--ink)", 700);
      // étiquettes : lettres dans la pyramide, valeurs une fois le triangle sorti
      if (p >= 1) {
        g += TC(Sf[0] - 6, (Sf[1] + Of[1]) / 2 + 4, "h = " + h, 12, ROUGE, 800, "end") + TC((Of[0] + Mf[0]) / 2, Of[1] + 16, "7", 12, BLEU, 800);
        g += TC((Sf[0] + Mf[0]) / 2 + 7, (Sf[1] + Mf[1]) / 2 - 2, "a", 13, VERT, 800, "start");
      } else if (p === 0) {
        const mh = [(O[0] + Sx[0]) / 2, (O[1] + Sx[1]) / 2], ma = [(Sx[0] + M[0]) / 2, (Sx[1] + M[1]) / 2];
        g += TC(mh[0] - 5, mh[1] + 4, "h", 12, ROUGE, 800, "end") + TC(ma[0] + (ma[0] >= mh[0] ? 6 : -6), ma[1], "a", 12, VERT, 800, ma[0] >= mh[0] ? "start" : "end");
      }
      if (p === 0) g += poig("s", S[0], S[1]);
      svg.innerHTML = g;
      const a2 = h * h + C2 * C2, a = Math.sqrt(a2), x = FX();
      out.innerHTML = `<div>hauteur h = <b>${h}</b>, demi-côté 14 ÷ 2 = <b>7</b> ; a² = ${h}² + 7² = ${h * h} + 49 = ${a2}, apothème a = √${a2} ≈ <b class="vz-v">${nb(a, 1)}</b></div>`
        + (st.vu ? `<div class="small vz-fin"><b>La hauteur, le demi-côté et l'apothème forment un triangle rectangle au centre de la base</b> : a² = h² + (c ÷ 2)². L'apothème est la hauteur d'une face (une face : c ${x} a ÷ 2) ; il est toujours plus long que h.</div>`
          : `<div class="small muted">Tourne la pyramide : le triangle reste caché à l'intérieur. Change la hauteur, puis sors le triangle.</div>`);
      bs.textContent = p >= 0.5 ? "↙ Le remettre dedans" : "↗ Sortir le triangle";
      if (+rth.value !== st.th) rth.value = st.th; if (+rh.value !== h) rh.value = h;
    };
    const setH = (h) => { st.h = cl(Math.round(+h), 3, 12); if (!st.hs.includes(st.h)) st.hs.push(st.h); draw(); };
    const tourne = (t) => { st.th = ((Math.round(+t / 5) * 5) % 360 + 360) % 360; draw(); };
    const sortir = (v, vite) => { const to = v === undefined ? (st.p >= 0.5 ? 0 : 1) : v ? 1 : 0; if (to === 1) st.vu = true; glisse(box, st, "p", to, draw, vite); };
    rh.addEventListener("input", () => setH(rh.value)); rth.addEventListener("input", () => tourne(rth.value)); bs.onclick = () => sortir();
    poignees(svg, (id, x, y) => setH((cy - y) / (s * Math.cos(e))));
    Object.assign(ctl, { setH, tourne, sortir, set: setH }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { apotheme });

  // ---------- L5-2. Signe d'une parabole (ineq2 : 1re Collège, 1re France) ----------
  // L'élève promène x (curseur ou poignée sur l'axe) : un trait vertical va de l'axe à la courbe, vert au-dessus (f(x) > 0),
  // rouge au-dessous ; la bande « signe de f(x) » se peint sous le graphe au fil des x visités. Le signe ne change qu'en un zéro.
  // Quatre paraboles : deux zéros (ouverte vers le haut, vers le bas), un zéro double, aucun zéro. Jamais (x − 1)(x − 5)
  // (Devine et défis) ni x² ≤ 16 (défi 3) : zéros −2 et 3, −1 et 4, 2.
  const SIG = { a: { t: "(x + 2)(x − 3)", f: (x) => (x + 2) * (x - 3), z: [-2, 3] }, b: { t: "−(x + 1)(x − 4)", f: (x) => -(x + 1) * (x - 4), z: [-1, 4] },
    c: { t: "(x − 2)²", f: (x) => (x - 2) ** 2, z: [2] }, d: { t: "x² − 2x + 3", f: (x) => x * x - 2 * x + 3, z: [] } };
  const signe = (box) => {
    const X = (x) => 30 + (x + 4) * 26, Y = (y) => 92 - y * 9.5, yb = 196;
    const st = { m: "a", x: 0.5, vus: [] };
    box.innerHTML = `<p class="vz-sens">Le signe de f(x), c'est la courbe au-dessus ou au-dessous de l'axe : il ne change qu'en un zéro.</p>
      <div class="seg vz-mode" role="group" aria-label="parabole" style="flex-wrap:wrap">${Object.entries(SIG).map(([k, o], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${o.t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="parabole et signe de f(x) sous le graphe" style="touch-action:none"></svg>
      ${range("vz-x", "Promène x", -4, 6, 0.5, st.x)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x input");
    const f = (x) => SIG[st.m].f(x), sgn = (v) => (Math.abs(v) < 1e-12 ? 0 : v > 0 ? 1 : -1);
    // régions entre les zéros : un x visité dans chacune, et chaque zéro visité → bilan
    const regions = () => { const z = SIG[st.m].z, b = [-Infinity, ...z, Infinity]; return b.slice(1).map((r, i) => [b[i], r]); };
    const fini = () => SIG[st.m].z.every((z) => st.vus.includes(z)) && regions().every(([a, b]) => st.vus.some((x) => x > a && x < b)) && st.vus.length >= 5;
    const ctl = { st, kind: "signe", SIG, f, fini };
    const draw = () => {
      const x = st.x, y = f(x), s0 = sgn(y);
      let g = "";
      for (let v = -4; v <= 6; v++) g += L(X(v), Y(9), X(v), Y(-8.5), "f-grid", 0.6);
      g += L(X(-4) - 6, Y(0), X(6) + 6, Y(0), "f-line", 1.3) + L(X(0), Y(9), X(0), Y(-8.5), "f-line", 1.1);
      for (const v of [-4, -2, 2, 4, 6]) g += T(X(v), Y(0) + 13, nb(v), "middle", 9.5, "f-txt muted");
      let d = "", pen = false; for (let i = 0; i <= 200; i++) { const t = -4.3 + (10.6 * i) / 200, v = f(t); if (v > 9 || v < -8.5) { pen = false; continue; } d += (pen ? "L" : "M") + X(t).toFixed(1) + "," + Y(v).toFixed(1) + " "; pen = true; }
      g += `<path d="${d}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`;
      // trait de l'axe à la courbe (coupé au bord de la fenêtre)
      const yc = cl(y, -8.5, 9), col = s0 > 0 ? VERT : s0 < 0 ? ROUGE : OR;
      if (s0) g += `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(yc).toFixed(1)}" class="vz-trait" data-y="${y}" style="stroke:${col};stroke-width:4"/>`;
      if (y <= 9 && y >= -8.5) g += pt([X(x), Y(y)], 5, col);
      // bande du signe : un morceau par x visité
      g += TC(30, yb - 10, "signe de f(x)", 10.5, "var(--ink)", 700, "start") + L(X(-4) - 6, yb, X(6) + 6, yb, "f-line", 1);
      for (const v of st.vus) { const s1 = sgn(f(v)); g += s1 ? `<rect x="${(X(v) - 6.5).toFixed(1)}" y="${yb - 6}" width="13" height="12" class="vz-bande" data-s="${s1}" style="fill:${s1 > 0 ? VERT : ROUGE};opacity:.75"/>`
        : `<circle cx="${X(v)}" cy="${yb}" r="6" class="vz-bande" data-s="0" style="fill:#fff;stroke:${OR};stroke-width:3"/>`; }
      for (const v of st.vus) if (sgn(f(v)) === 0) g += TC(X(v), yb + 17, "0", 10.5, ORF, 800);
      g += poig("x", X(x), Y(0));
      svg.innerHTML = g;
      const par = (v) => (v < 0 ? "(" + nb(v) + ")" : nb(v)), fx = st.m === "d" ? `${nb(x)}² − 2 ${FX()} ${par(x)} + 3` : st.m === "c" ? `(${nb(x)} − 2)²` : st.m === "a" ? `(${nb(x)} + 2)(${nb(x)} − 3)` : `−(${nb(x)} + 1)(${nb(x)} − 4)`;
      let html = `<div>f(${nb(x)}) = ${fx} = <b style="color:${col}">${nb(y)}</b> : ${s0 > 0 ? "au-dessus de l'axe, positif" : s0 < 0 ? "au-dessous de l'axe, négatif" : "sur l'axe, c'est un zéro"}</div>`;
      if (fini()) {
        const z = SIG[st.m].z, rg = regions().map(([a, b]) => (sgn(f(a === -Infinity && b === Infinity ? 0 : a === -Infinity ? b - 1 : b === Infinity ? a + 1 : (a + b) / 2)) > 0 ? "+" : "−"));
        const parts = []; rg.forEach((sg_, i) => { parts.push(`<b style="color:${sg_ === "+" ? VERT : ROUGE}">${sg_}</b>`); if (i < z.length) parts.push(`0 en ${nb(z[i])}`); });
        html += `<div class="vz-sgn">signe de f(x) : ${parts.join(" | ")}</div><div class="small vz-fin">${z.length === 2 ? `Entre les zéros, la parabole est ${rg[1] === "−" ? "sous" : "au-dessus de"} l'axe ; en dehors, de l'autre côté. ` : z.length === 1 ? "Un zéro double : la parabole touche l'axe sans le traverser, le signe ne change pas. " : "Aucun zéro : la parabole ne coupe jamais l'axe, le signe ne change jamais. "}<b>Pour résoudre f(x) < 0 ou f(x) > 0 : chercher les zéros, puis lire le signe de chaque morceau.</b></div>`;
      } else html += `<div class="small muted">Promène x d'un bout à l'autre : la bande du signe se peint. Où change-t-elle de couleur ?</div>`;
      out.innerHTML = html;
      if (+rx.value !== x) rx.value = x;
    };
    const set = (x) => { st.x = cl(Math.round(+x * 2) / 2, -4, 6); if (!st.vus.includes(st.x)) st.vus.push(st.x); draw(); };
    const mode = (m) => { st.m = m; st.vus = []; presse(box, ".vz-mode", m); set(st.x); };
    segOn(box, ".vz-mode", mode); rx.addEventListener("input", () => set(rx.value));
    poignees(svg, (id, x) => set((x - 30) / 26 - 4));
    Object.assign(ctl, { set, mode }); set(st.x); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { signe });

  // ---------- L5-3. Théorèmes de la hauteur et d'Euclide, en aires (euclide : 1re Collège) ----------
  // Hypoténuse AB = 12 fixe ; C glisse sur le demi-cercle (poignée ou curseur p). La hauteur CH coupe [AB] en p et q. En bas, à
  // la même échelle, quadrillés : le carré de côté h et le rectangle p × q (mode « Hauteur ») ; le carré de côté AC et le
  // rectangle c × p (mode « Cathète », Euclide). Ils gardent toujours la même aire. Jamais 4 et 9, 2 et 8 (Devine, défis,
  // Retiens) ni l'hypoténuse 13 (défi 2) : p + q = 12.
  const hauteur = (box) => {
    const c = 12, s = 22, x0 = 28, yb = 152;
    const st = { m: "h", p: 3, vus: [] };
    box.innerHTML = `<p class="vz-sens">Dans un triangle rectangle, le carré de la hauteur a la même aire que le rectangle des deux projections : h² = p ${FX()} q.</p>
      ${modes("vz-mode", "théorème", [["h", "Hauteur"], ["e", "Cathète (Euclide)"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 272" role="img" aria-label="triangle rectangle, sa hauteur, un carré et un rectangle de même aire" style="touch-action:none"></svg>
      ${range("vz-p", "Fais glisser C (projection p)", 0.5, 11.5, 0.5, st.p)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rp = box.querySelector(".vz-p input");
    const ctl = { st, kind: "hauteur" };
    // forme quadrillée (unité u px), coin haut-gauche (x, y)
    const quad = (x, y, w, h, u, col, cls) => { let g = `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(w * u).toFixed(1)}" height="${(h * u).toFixed(1)}" class="${cls}" data-w="${w}" data-h="${h}" style="fill:${col};fill-opacity:.25;stroke:${col};stroke-width:1.8"/>`;
      for (let i = 1; i < w; i++) g += L(x + i * u, y, x + i * u, y + h * u, "f-grid", 0.5); for (let j = 1; j < h; j++) g += L(x, y + j * u, x + w * u, y + j * u, "f-grid", 0.5); return g; };
    const draw = () => {
      const p = st.p, q = c - p, h = Math.sqrt(p * q), A = [x0, yb], B = [x0 + c * s, yb], H = [x0 + p * s, yb], C = [H[0], yb - h * s], ac = Math.sqrt(p * c), x = FX();
      let g = `<path d="M${A[0]},${yb} A${(c * s) / 2},${(c * s) / 2} 0 0 1 ${B[0]},${yb}" style="fill:none;stroke:#8e9aa6;stroke-width:1;stroke-dasharray:4 4"/>`;
      g += `<polygon points="${P([A, B, C])}" style="fill:${BLEU};fill-opacity:.06;stroke:var(--ink);stroke-width:1.8"/>`;
      if (st.m === "h") g += seg(C, H, ROUGE, 3, "", "vz-h5") + seg(A, H, BLEU, 4, "", "vz-p5") + seg(H, B, VERT, 4, "", "vz-q5");
      else g += seg(A, C, ROUGE, 3.5, "", "vz-ac5") + seg(A, H, BLEU, 4, "", "vz-p5") + seg(C, H, "#8e9aa6", 1.3, "3 3");
      // angle droit en C et en H
      const ua = [(A[0] - C[0]), (A[1] - C[1])], ub = [(B[0] - C[0]), (B[1] - C[1])], na = Math.hypot(...ua), nb_ = Math.hypot(...ub), k = 9;
      g += `<path d="M${(C[0] + (ua[0] / na) * k).toFixed(1)},${(C[1] + (ua[1] / na) * k).toFixed(1)} l${((ub[0] / nb_) * k).toFixed(1)},${((ub[1] / nb_) * k).toFixed(1)} l${((-ua[0] / na) * k).toFixed(1)},${((-ua[1] / na) * k).toFixed(1)}" style="fill:none;stroke:var(--ink);stroke-width:1.2"/>`;
      if (st.m === "h") g += `<path d="M${H[0] + 7},${yb} v-7 h-7" style="fill:none;stroke:var(--ink);stroke-width:1.1"/>`;
      g += TC(A[0] - 5, yb + 4, "A", 12, "var(--ink)", 800, "end") + TC(B[0] + 5, yb + 4, "B", 12, "var(--ink)", 800, "start") + TC(C[0], C[1] - 9, "C", 12, "var(--ink)", 800);
      g += TC((A[0] + H[0]) / 2, yb + 15, "p", 12, BLEU, 800) + (st.m === "h" ? TC((H[0] + B[0]) / 2, yb + 15, "q", 12, VERT, 800) + TC(H[0] + 5, (yb + C[1]) / 2 + 4, "h", 12, ROUGE, 800, "start")
        : TC((A[0] + C[0]) / 2 - 6, (yb + C[1]) / 2, "AC", 12, ROUGE, 800, "end") + TC(B[0], yb + 15, "c = 12", 11, "var(--ink)", 700, "end"));
      g += poig("c", C[0], C[1]);
      // en bas : deux formes de même aire, même unité
      const y1 = 196;
      if (st.m === "h") { const u = 10, w = Math.max(p, q), t = Math.min(p, q);
        g += quad(30, y1, h, h, u, ROUGE, "vz-carre") + TC(30, y1 - 7, "carré h²", 11, ROUGE, 800, "start");
        g += quad(140, y1, w, t, u, BLEU, "vz-rectpq") + TC(140, y1 - 7, `rectangle p ${x} q`, 11, BLEU, 800, "start"); }
      else { const u = 6;
        g += quad(30, y1, ac, ac, u, ROUGE, "vz-carre") + TC(30, y1 - 7, "carré AC²", 11, ROUGE, 800, "start");
        g += quad(160, y1, c, p, u, BLEU, "vz-rectpq") + TC(160, y1 - 7, `rectangle c ${x} p`, 11, BLEU, 800, "start"); }
      svg.innerHTML = g;
      const fin = st.vus.length >= 4;
      out.innerHTML = st.m === "h"
        ? `<div>p = <b>${nb(p)}</b>, q = 12 − ${nb(p)} = <b>${nb(q)}</b> : p ${x} q = <b class="vz-v">${nb(p * q)}</b> = h², h = √${nb(p * q)} ≈ ${nb(h, 2)}</div>`
          + (fin ? `<div class="small vz-fin"><b>Où que soit C, le carré de la hauteur et le rectangle p ${x} q ont la même aire : h² = p ${x} q</b> (théorème de la hauteur).</div>` : `<div class="small muted">Fais glisser C sur le demi-cercle : compare le carré et le rectangle.</div>`)
        : `<div>AC² = c ${x} p = 12 ${x} ${nb(p)} = <b class="vz-v">${nb(c * p)}</b>, AC = √${nb(c * p)} ≈ ${nb(ac, 2)}</div>`
          + (fin ? `<div class="small vz-fin"><b>Le carré d'une cathète a la même aire que le rectangle formé par l'hypoténuse et la projection de cette cathète : AC² = c ${x} p</b> (théorème d'Euclide).</div>` : `<div class="small muted">Fais glisser C : le carré de la cathète AC et le rectangle c ${x} p restent de même aire.</div>`);
      if (+rp.value !== p) rp.value = p;
    };
    const set = (p) => { st.p = cl(Math.round(+p * 2) / 2, 0.5, 11.5); if (!st.vus.includes(st.p)) st.vus.push(st.p); draw(); };
    const mode = (m) => { st.m = m; st.vus = []; presse(box, ".vz-mode", m); set(st.p); };
    segOn(box, ".vz-mode", mode); rp.addEventListener("input", () => set(rp.value));
    poignees(svg, (id, x) => set((x - x0) / s));
    Object.assign(ctl, { set, mode }); st.vus = []; draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { hauteur });

  // ---------- L5-4. Taux de variation moyen : la voiture fantôme (tauxvar : 3e Collège, 1re France) ----------
  // Distance parcourue d(t) (km) d'une voiture qui ralentit au milieu du trajet. L'élève place A et B (poignées ou curseurs) puis
  // lance le trajet (▶ ou curseur) : la voiture suit la courbe, un fantôme roule à vitesse CONSTANTE sur la sécante ; ils partent
  // et arrivent ensemble. Vitesse du fantôme = taux de variation moyen = pente de la sécante. Jamais la température 8 h – 14 h
  // (Devine) ni f(x) = x² (défis) ; taux toujours entre 0,3 et 2,2 km/min (jamais 2,5, 5 ni −1).
  const dist = (t) => 0.3 * t + 0.0028 * ((t - 15) ** 3 + 3375);
  const fantome = (box) => {
    const X = (t) => 38 + t * 9, Y = (d) => 154 - d * 5, Xr = (d) => 70 + d * 8.2;
    const st = { a: 4, b: 24, u: 0 };
    box.innerHTML = `<p class="vz-sens">Le taux de variation moyen, c'est la vitesse du fantôme qui part et arrive en même temps, à vitesse constante : la pente de la sécante.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="distance parcourue en fonction du temps, sécante, voiture et fantôme" style="touch-action:none"></svg>
      ${range("vz-a", "Départ A (min)", 0, 28, 1, st.a)}${range("vz-b", "Arrivée B (min)", 2, 30, 1, st.b)}
      ${ctlHtml({ lab: "Trajet de A à B (%)", min: 0, max: 100, step: 1, val: 0 })}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ra = box.querySelector(".vz-a input"), rb = box.querySelector(".vz-b input"), ru = box.querySelector(".vz-ctl input");
    const taux = () => (dist(st.b) - dist(st.a)) / (st.b - st.a), tNow = () => st.a + ((st.b - st.a) * st.u) / 100;
    const ctl = { st, kind: "fantome", dist, taux, tNow, fant: () => dist(st.a) + taux() * (tNow() - st.a) };
    const auto = (x, y, col, ghost, cls) => `<g class="${cls}" data-x="${x.toFixed(2)}"><rect x="${(x - 11).toFixed(1)}" y="${y - 6}" width="22" height="10" rx="3" style="fill:${ghost ? "#fff" : col};stroke:${col};stroke-width:1.6${ghost ? ";stroke-dasharray:3 2" : ""}"/>`
      + `<circle cx="${(x - 6).toFixed(1)}" cy="${y + 5}" r="2.6" style="fill:${ghost ? "#fff" : "#333"};stroke:${col};stroke-width:1"/><circle cx="${(x + 6).toFixed(1)}" cy="${y + 5}" r="2.6" style="fill:${ghost ? "#fff" : "#333"};stroke:${col};stroke-width:1"/></g>`;
    const draw = () => {
      const { a, b } = st, da = dist(a), db = dist(b), r = taux(), t = tNow(), dv = dist(t), df = da + r * (t - a), fin = st.u >= 100;
      let g = "";
      for (let k = 0; k <= 30; k += 5) g += L(X(k), Y(0), X(k), Y(28), "f-grid", 0.6) + T(X(k), Y(0) + 12, k, "middle", 9.5, "f-txt muted");
      for (let k = 5; k <= 25; k += 5) g += L(X(0), Y(k), X(30), Y(k), "f-grid", 0.6) + T(X(0) - 4, Y(k) + 3, k, "end", 9.5, "f-txt muted");
      g += L(X(0), Y(0), X(30) + 4, Y(0), "f-line", 1.3) + L(X(0), Y(0), X(0), Y(28), "f-line", 1.3);
      g += TC(X(0) + 4, 10, "distance d (km)", 10.5, "var(--ink)", 700, "start") + TC(X(30), Y(0) - 5, "t (min)", 10.5, "var(--ink)", 700, "end");
      const pts = []; for (let i = 0; i <= 120; i++) { const tt = (30 * i) / 120; pts.push([X(tt), Y(dist(tt))]); }
      g += `<polyline points="${P(pts)}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`;
      g += seg([X(a), Y(da)], [X(b), Y(db)], OR, 2.6, fin ? "" : "6 4", "vz-sec");
      g += L(X(t), Y(0), X(t), Y(Math.max(dv, df)), "f-grid", 1.2, "3 3");
      g += pt([X(t), Y(df)], 5, "#8e9aa6", "vz-pf") + pt([X(t), Y(dv)], 5, BLEU, "vz-pv");
      g += poig("a", X(a), Y(da)) + poig("b", X(b), Y(db)) + TC(X(a) - 9, Y(da) - 6, "A", 12, ORF, 800, "end") + TC(X(b) + (b > 26 ? -10 : 9), Y(db) + (b > 26 ? 4 : 14), "B", 12, ORF, 800, b > 26 ? "end" : "start");
      // la route : deux voies
      const y1 = 180, y2 = 202;
      g += TC(4, y1 + 3, "voiture", 10.5, BLEU, 700, "start") + TC(4, y2 + 3, "fantôme", 10.5, "#6b7785", 700, "start");
      g += L(Xr(0), y1 + 10, Xr(28), y1 + 10, "f-line", 1) + L(Xr(0), y2 + 10, Xr(28), y2 + 10, "f-line", 1);
      g += L(Xr(da), y1 - 9, Xr(da), y2 + 11, "f-grid", 1.4, "3 2") + L(Xr(db), y1 - 9, Xr(db), y2 + 11, "f-grid", 1.4, "3 2");
      g += auto(Xr(dv), y1, BLEU, false, "vz-voit") + auto(Xr(df), y2, "#6b7785", true, "vz-fant");
      svg.innerHTML = g;
      const x = FX();
      out.innerHTML = `<div>De A à B : d(${b}) − d(${a}) = ${nb(db, 2)} − ${nb(da, 2)} = ${nb(db - da, 2)} km en ${b} − ${a} = ${b - a} min</div>`
        + `<div>taux moyen = ${nb(db - da, 2)} ÷ ${b - a} ≈ <b class="vz-v">${nb(r, 2)}</b> km/min = pente de la sécante</div>`
        + (fin ? `<div class="small vz-fin"><b>Le fantôme roule toujours à ${nb(r, 2)} km/min et arrive en même temps que la voiture : le taux de variation moyen est cette vitesse constante.</b> Il ne voit pas les ralentissements : c'est une moyenne entre A et B (${nb(r, 2)} ${x} ${b - a} = ${nb(db - da, 2)} km).</div>`
          : st.u > 0 ? `<div class="small">à t = ${nb(t, 1)} min : voiture ${nb(dv, 1)} km, fantôme ${nb(df, 1)} km</div>` : `<div class="small muted">Lance le trajet (▶) : regarde la voiture et le fantôme.</div>`);
      if (+ra.value !== a) ra.value = a; if (+rb.value !== b) rb.value = b; if (+ru.value !== st.u) ru.value = st.u;
    };
    const bornes = (a, b) => { a = cl(Math.round(+a), 0, 28); b = cl(Math.round(+b), 2, 30); if (b - a < 2) { if (a !== st.a) b = Math.min(30, a + 2); else a = Math.max(0, b - 2); } if (b - a < 2) a = b - 2; st.a = a; st.b = b; st.u = 0; draw(); };
    const set = (u) => { st.u = cl(Math.round(+u), 0, 100); draw(); };
    ra.addEventListener("input", () => bornes(ra.value, st.b)); rb.addEventListener("input", () => bornes(st.a, rb.value));
    poignees(svg, (id, x) => { const t = (x - 38) / 9; if (id === "a") bornes(t, st.b); else bornes(st.a, t); });
    anime(box, { min: 0, max: 100, dur: 4, pas: 1 }, () => st.u, set);
    Object.assign(ctl, { set, bornes }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { fantome });

  // ---------- L5-5. Système d'inéquations : deux zones, la solution est là où elles se recouvrent (sysineq : 1re Collège) ----------
  // Au CO-Collège, sysineq est un système à UNE inconnue (x > a et x ≤ b) : pas de demi-plans (hors programme), mais deux zones
  // sur la droite. Chaque condition éclaire une zone (bleue, orange) ; la solution est la partie éclairée deux fois. L'élève
  // retourne le sens de chaque condition, choisit large ou stricte, et promène un x d'essai (deux lampes : vraie / fausse).
  // Bornes −1 et 3 : jamais 2 et 5, −2 et −5 (Devine, défis).
  const zones = (box) => {
    const X = (x) => 30 + (x + 5) * 22, yl = 176, BD = [-1, 3];
    const st = { c: [{ s: ">", l: true }, { s: "<", l: false }], x: 1, cas: [] };
    box.innerHTML = `<p class="vz-sens">« et » : chaque condition éclaire une zone ; la solution, c'est là où les deux zones se recouvrent.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 206" role="img" aria-label="deux zones sur une droite graduée et leur partie commune" style="touch-action:none"></svg>
      <div class="seg" style="flex-wrap:wrap;justify-content:center">${bouton("vz-s0", "⇄ sens ①")}${bouton("vz-l0", "① large / stricte")}${bouton("vz-s1", "⇄ sens ②")}${bouton("vz-l1", "② large / stricte")}</div>
      ${range("vz-x", "x d'essai", -5, 7, 0.5, st.x)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x input");
    const op = (c) => (c.s === ">" ? (c.l ? "≥" : ">") : c.l ? "≤" : "<");
    const vrai = (i, x) => { const c = st.c[i], b = BD[i]; return c.s === ">" ? (c.l ? x >= b : x > b) : c.l ? x <= b : x < b; };
    // solution : intervalle [lo ; hi] (bornes incluses ou non), ou null si vide
    const sol = () => { let lo = -Infinity, li = false, hi = Infinity, hi_ = false;
      st.c.forEach((c, i) => { const b = BD[i]; if (c.s === ">") { if (b > lo || (b === lo && !c.l)) { lo = b; li = c.l; } } else if (b < hi || (b === hi && !c.l)) { hi = b; hi_ = c.l; } });
      return lo < hi || (lo === hi && li && hi_) ? { lo, li, hi, hi: hi, hi_ } : null; };
    const ecrit = (S) => (!S ? "∅" : (S.lo === -Infinity ? "]−∞" : (S.li ? "[" : "]") + nb(S.lo)) + " ; " + (S.hi === Infinity ? "+∞[" : nb(S.hi) + (S.hi_ ? "]" : "[")));
    const ctl = { st, kind: "zones", vrai, sol, ecrit, BD };
    const draw = () => {
      let g = "";
      const cols = [BLEU, OR], ys = [44, 96];
      st.c.forEach((c, i) => { const b = BD[i], x0 = c.s === ">" ? X(b) : 16, x1 = c.s === ">" ? 304 : X(b), y = ys[i];
        g += `<rect x="${x0.toFixed(1)}" y="${y}" width="${(x1 - x0).toFixed(1)}" height="22" class="vz-zone" data-i="${i}" style="fill:${cols[i]};fill-opacity:.3"/>`;
        g += `<path d="M${c.s === ">" ? 304 : 16},${y + 11} l${c.s === ">" ? -9 : 9},-7 v14 z" style="fill:${cols[i]}"/>`;
        g += `<circle cx="${X(b)}" cy="${y + 11}" r="5.5" style="fill:${c.l ? cols[i] : "#fff"};stroke:${cols[i]};stroke-width:2.5"/>`;
        g += L(X(b), y + 22, X(b), yl, "f-grid", 1, "3 3");
        const tx = c.s === ">" ? cl((X(b) + 304) / 2, 70, 260) : cl((16 + X(b)) / 2, 50, 260);
        g += TC(tx, y - 5, `${["①", "②"][i]} x ${op(c)} ${nb(b)}`, 13.5, i ? ORF : BLEU, 800); });
      // droite graduée et solution
      for (let v = -5; v <= 7; v++) g += L(X(v), yl - 4, X(v), yl + 4, "f-line", 1) + T(X(v), yl + 17, nb(v), "middle", BD.includes(v) ? 11 : 9.5, BD.includes(v) ? "f-txt" : "f-txt muted");
      g += L(16, yl, 304, yl, "f-line", 1.3);
      const S = sol();
      if (S) { const a = S.lo === -Infinity ? 16 : X(S.lo), b = S.hi === Infinity ? 304 : X(S.hi);
        g += `<line x1="${a}" y1="${yl}" x2="${b}" y2="${yl}" class="vz-sol" data-lo="${S.lo}" data-hi="${S.hi}" style="stroke:${VERT};stroke-width:7;stroke-linecap:butt"/>`;
        if (S.lo > -Infinity) g += `<circle cx="${a}" cy="${yl}" r="5" style="fill:${S.li ? VERT : "#fff"};stroke:${VERT};stroke-width:2.5"/>`;
        if (S.hi < Infinity && S.hi !== S.lo) g += `<circle cx="${b}" cy="${yl}" r="5" style="fill:${S.hi_ ? VERT : "#fff"};stroke:${VERT};stroke-width:2.5"/>`; }
      else g += TC(160, yl - 9, "aucune partie commune", 11.5, ROUGE, 800);
      // x d'essai
      const v0 = vrai(0, st.x), v1 = vrai(1, st.x);
      g += L(X(st.x), 30, X(st.x), yl, "f-line", 1.6, "2 2") + poig("x", X(st.x), yl);
      svg.innerHTML = g;
      const lampe = (v) => `<b style="color:${v ? VERT : ROUGE}">${v ? "vraie ✓" : "fausse ✗"}</b>`;
      const fin = st.cas.length >= 3;
      out.innerHTML = `<div>x = ${nb(st.x)} : ① ${lampe(v0)}, ② ${lampe(v1)} → ${v0 && v1 ? `<b style="color:${VERT}">solution</b>` : "pas solution"}</div>`
        + `<div>x ${op(st.c[0])} ${nb(BD[0])} et x ${op(st.c[1])} ${nb(BD[1])} : S = <b class="vz-v">${ecrit(S)}</b></div>`
        + (fin ? `<div class="small vz-fin"><b>La solution d'un système, c'est la partie commune des zones de chaque condition.</b> Elle peut être un intervalle, une seule des deux zones (l'autre la contient), ou vide. Point plein : borne comprise (≤, ≥) ; point vide : exclue.</div>`
          : `<div class="small muted">Retourne le sens d'une condition (⇄) : que devient la partie commune ?</div>`);
      if (+rx.value !== st.x) rx.value = st.x;
    };
    const note = () => { const k = st.c.map((c) => c.s).join(""); if (!st.cas.includes(k)) st.cas.push(k); };
    const sens = (i) => { st.c[i].s = st.c[i].s === ">" ? "<" : ">"; note(); draw(); };
    const large = (i) => { st.c[i].l = !st.c[i].l; draw(); };
    const set = (x) => { st.x = cl(Math.round(+x * 2) / 2, -5, 7); draw(); };
    [0, 1].forEach((i) => { box.querySelector(".vz-s" + i).onclick = () => sens(i); box.querySelector(".vz-l" + i).onclick = () => large(i); });
    rx.addEventListener("input", () => set(rx.value)); poignees(svg, (id, x) => set((x - 30) / 22 - 5));
    Object.assign(ctl, { set, sens, large }); note(); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { zones });

  // ---------- L5-6. Graphe d'une fonction : la règle verticale (graphefct : 1re Collège) ----------
  // Une règle verticale x = k balaie la fenêtre (curseur ou poignée) ; ses points communs avec la courbe s'allument. Deux points
  // sur une même verticale : un x aurait deux images, ce n'est pas le graphe d'une fonction. Cinq courbes : parabole, cercle,
  // demi-cercle, parabole couchée, hyperbole (deux morceaux). Cercle de rayon 3 : jamais le rayon 5 ni x = 3 du défi (x² + y² = 25).
  const VER = {
    par: { t: "parabole", f: true, y: (k) => [k * k / 2 - 2], d: (X, Y) => { const p = []; for (let x = -5; x <= 5.001; x += 0.1) p.push([X(x), Y(x * x / 2 - 2)]); return [p]; } },
    cer: { t: "cercle", f: false, y: (k) => (Math.abs(k) < 3 ? [Math.sqrt(9 - k * k), -Math.sqrt(9 - k * k)] : Math.abs(k) === 3 ? [0] : []), d: (X, Y) => { const p = []; for (let a = 0; a <= 360; a += 4) p.push([X(3 * Math.cos(a * D)), Y(3 * Math.sin(a * D))]); return [p]; } },
    demi: { t: "demi-cercle", f: true, y: (k) => (Math.abs(k) <= 3 ? [Math.sqrt(9 - k * k)] : []), d: (X, Y) => { const p = []; for (let a = 0; a <= 180; a += 4) p.push([X(3 * Math.cos(a * D)), Y(3 * Math.sin(a * D))]); return [p]; } },
    cou: { t: "couchée", f: false, y: (k) => (k > -2 ? [Math.sqrt(2 * (k + 2)), -Math.sqrt(2 * (k + 2))] : k === -2 ? [0] : []), d: (X, Y) => { const p = []; for (let y = -3.6; y <= 3.601; y += 0.1) p.push([X(y * y / 2 - 2), Y(y)]); return [p]; } },
    hyp: { t: "hyperbole", f: true, y: (k) => (k ? [3 / k] : []), d: (X, Y) => { const a = [], b = []; for (let x = 0.7; x <= 5.001; x += 0.05) { a.push([X(x), Y(3 / x)]); b.push([X(-x), Y(-3 / x)]); } return [a, b]; } } };
  const verticale = (box) => {
    const X = (x) => 160 + x * 24, Y = (y) => 106 - y * 24; // même échelle : le cercle est rond
    const st = { m: "par", k: -4, vus: [], max: 0, kmax: null };
    box.innerHTML = `<p class="vz-sens">Une courbe est le graphe d'une fonction si aucune droite verticale ne la coupe deux fois : un x, une image au plus.</p>
      <div class="seg vz-mode" role="group" aria-label="courbe" style="flex-wrap:wrap">${Object.entries(VER).map(([k, o], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${o.t}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 216" role="img" aria-label="courbe et droite verticale qui la balaie" style="touch-action:none"></svg>
      ${range("vz-k", "Fais glisser la règle verticale", -5, 5, 0.25, st.k)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rk = box.querySelector(".vz-k input");
    const ys = () => VER[st.m].y(st.k);
    const verdict = () => (st.max >= 2 ? false : Math.min(...st.vus) <= -4 && Math.max(...st.vus) >= 4 ? true : null);
    const ctl = { st, kind: "verticale", VER, ys, verdict };
    const draw = () => {
      const M = VER[st.m], k = st.k, y = ys();
      let g = "";
      for (let v = -5; v <= 5; v++) g += L(X(v), Y(4.2), X(v), Y(-4.2), "f-grid", 0.5);
      for (let v = -4; v <= 4; v++) g += L(X(-5.3), Y(v), X(5.3), Y(v), "f-grid", 0.5);
      g += L(X(-5.5), Y(0), X(5.5), Y(0), "f-line", 1.2) + L(X(0), Y(4.3), X(0), Y(-4.3), "f-line", 1.2);
      for (const v of [-4, -2, 2, 4]) g += T(X(v), Y(0) + 13, nb(v), "middle", 9.5, "f-txt muted");
      for (const p of M.d(X, Y)) g += `<polyline points="${P(p.filter(([a, b]) => b > 2 && b < 206))}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`;
      const col = y.length >= 2 ? ROUGE : VERT;
      g += `<line x1="${X(k).toFixed(1)}" y1="6" x2="${X(k).toFixed(1)}" y2="202" class="vz-regle" style="stroke:${col};stroke-width:2.4;stroke-dasharray:6 3"/>`;
      for (const v of y) if (Math.abs(v) <= 4.3) g += pt([X(k), Y(v)], 6, col, "vz-inter");
      g += poig("k", X(k), 196);
      g += fond(X(k) + (k > 2 ? -82 : 8), 8, 74, 18) + TC(X(k) + (k > 2 ? -45 : 45), 21, y.length + (y.length > 1 ? " points" : " point"), 11.5, col, 800);
      svg.innerHTML = g;
      const v = verdict(), hors = y.some((t) => Math.abs(t) > 4.3);
      out.innerHTML = `<div>x = ${nb(k)} : <b style="color:${col}">${y.length}</b> point${y.length > 1 ? "s" : ""} de la courbe sur cette verticale${y.length ? " (y = " + y.map((t) => nb(t, 2)).join(" ou y = ") + ")" : ""}${hors ? ", hors de la fenêtre" : ""}${!y.length && st.m === "hyp" ? " : 0 n'a pas d'image" : ""}</div>`
        + (v === false ? `<div class="small vz-fin"><b class="vz-v">Pas le graphe d'une fonction</b> : en x = ${nb(st.kmax)}, la verticale coupe la courbe en deux points, donc deux images pour le même x.</div>`
          : v === true ? `<div class="small vz-fin"><b class="vz-v">Graphe d'une fonction</b> : partout, la verticale coupe la courbe en un point au plus${st.m === "hyp" ? " (même en deux morceaux)" : st.m === "demi" ? " (seule la moitié du haut est gardée)" : ""}.</div>`
            : `<div class="small muted">Balaie toute la fenêtre, de −4 à 4 : la règle coupe-t-elle la courbe deux fois quelque part ?</div>`);
      if (+rk.value !== k) rk.value = k;
    };
    const set = (k) => { st.k = cl(Math.round(+k * 4) / 4, -5, 5); if (!st.vus.includes(st.k)) st.vus.push(st.k); const n = ys().length; if (n > st.max) { st.max = n; st.kmax = st.k; } draw(); };
    const mode = (m) => { st.m = m; st.vus = []; st.max = 0; st.kmax = null; presse(box, ".vz-mode", m); set(st.k); };
    segOn(box, ".vz-mode", mode); rk.addEventListener("input", () => set(rk.value)); poignees(svg, (id, x) => set((x - 160) / 24));
    Object.assign(ctl, { set, mode }); set(st.k); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { verticale });

  // ---------- L5-7. Équations trigonométriques : une hauteur, deux points, et ça recommence (trigeq : 2e Collège, MP) ----------
  // sin x = k : la droite horizontale y = k coupe le cercle en deux points (x et 180° − x), puis la courbe déroulée en ces
  // mêmes angles à chaque tour (+ 360°). cos x = k : la verticale du cercle (x et −x). L'élève règle k (curseur ou poignée) :
  // deux points, un seul (k = ±1), aucun (|k| > 1). k ne vaut jamais ±0,5 (Devine : sin x = 0,5 ; défis : 0,5, −0,5, tan 1).
  const horizontale = (box) => {
    const cx = 62, cy = 108, R = 50, X0 = 132, sx = 0.25, Xa = (a) => X0 + a * sx, Yv = (v) => cy - v * R;
    const st = { m: "sin", k: 0.3, vus: [] };
    box.innerHTML = `<p class="vz-sens">Une même hauteur coupe le cercle en deux points ; la courbe repasse par ces valeurs à chaque tour : deux solutions par tour, + 360°.</p>
      ${modes("vz-mode", "équation", [["sin", "sin x = k"], ["cos", "cos x = k"]])}
      <svg class="fig vz-fig" viewBox="0 0 320 196" role="img" aria-label="cercle trigonométrique et courbe déroulée coupés par la droite y = k" style="touch-action:none"></svg>
      ${range("vz-k", "Valeur k", -1.2, 1.2, 0.05, st.k)}<div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rk = box.querySelector(".vz-k input");
    const fn = (a) => (st.m === "sin" ? Math.sin(a * D) : Math.cos(a * D));
    // solutions dans [0° ; 360°[, puis sur [0° ; 720°]
    const sols = () => { const k = st.k; if (Math.abs(k) > 1) return []; const b = (st.m === "sin" ? Math.asin(k) : Math.acos(k)) / D, n = (a) => +(((a % 360) + 360) % 360).toFixed(6);
      const l = st.m === "sin" ? [n(b), n(180 - b)] : [n(b), n(-b)]; return [...new Set(l)].sort((u, v) => u - v); };
    const tous = () => { const r = []; for (const a of sols()) for (const t of [0, 360, 720]) if (a + t <= 720) r.push(a + t); return r.sort((u, v) => u - v); };
    const ctl = { st, kind: "horizontale", sols, tous, fn };
    const draw = () => {
      const k = st.k, S = sols(), col = S.length ? VERT : ROUGE, ang = (a) => [cx + R * Math.cos(a * D), cy - R * Math.sin(a * D)];
      let g = L(cx - R - 8, cy, cx + R + 8, cy, "f-line", 1) + L(cx, cy - R - 8, cx, cy + R + 8, "f-line", 1) + `<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>`;
      // courbe déroulée
      g += L(X0, cy, Xa(720) + 4, cy, "f-line", 1) + L(X0, Yv(1.25), X0, Yv(-1.25), "f-line", 1);
      for (const a of [180, 360, 540, 720]) g += L(Xa(a), cy - 3, Xa(a), cy + 3, "f-line", 1) + TC(Xa(a), Yv(-1) + 16, a + "°", 9.5, "#6b7785", 600, a === 720 ? "end" : "middle");
      for (const v of [1, -1]) g += L(X0 - 3, Yv(v), X0 + 3, Yv(v), "f-line", 1) + TC(X0 - 5, Yv(v) + 3, nb(v), 9.5, "#6b7785", 600, "end");
      const pts = []; for (let a = 0; a <= 720; a += 5) pts.push([Xa(a), Yv(fn(a))]);
      g += `<polyline points="${P(pts)}" style="fill:none;stroke:${BLEU};stroke-width:2.4"/>`;
      // la hauteur (sin) ou la verticale du cercle (cos) ; sur la courbe, toujours y = k
      if (st.m === "sin") g += `<line x1="${cx - R - 8}" y1="${Yv(k).toFixed(1)}" x2="${Xa(720) + 4}" y2="${Yv(k).toFixed(1)}" class="vz-k" style="stroke:${col};stroke-width:2;stroke-dasharray:6 3"/>`;
      else g += `<line x1="${(cx + k * R).toFixed(1)}" y1="${cy - R - 8}" x2="${(cx + k * R).toFixed(1)}" y2="${cy + R + 8}" class="vz-k" style="stroke:${col};stroke-width:2;stroke-dasharray:6 3"/>`
        + `<line x1="${X0}" y1="${Yv(k).toFixed(1)}" x2="${Xa(720) + 4}" y2="${Yv(k).toFixed(1)}" style="stroke:${col};stroke-width:2;stroke-dasharray:6 3"/>`;
      const cols = [OR, ROUGE];
      S.forEach((a, i) => { const p = ang(a); g += seg([cx, cy], p, cols[i], 1.6, "3 2") + pt(p, 5.5, cols[i], "vz-sc"); });
      tous().forEach((a) => { const i = S.indexOf(+(a % 360).toFixed(6)); g += `<circle cx="${Xa(a).toFixed(1)}" cy="${Yv(k).toFixed(1)}" r="5" class="vz-sx" data-a="${a}" style="fill:${cols[Math.max(0, i)]}"/>`; });
      g += st.m === "sin" ? poig("k", cx, Yv(k)) : poig("k", cx + k * R, cy);
      g += TC(cx, 14, st.m === "sin" ? "sin = hauteur" : "cos = abscisse", 10.5, "var(--ink)", 700) + TC(Xa(360), 14, "la courbe déroulée", 10.5, "var(--ink)", 700);
      svg.innerHTML = g;
      const x = st.m;
      out.innerHTML = `<div>${x} x = <b>${nb(k)}</b> : <b style="color:${col}">${S.length}</b> point${S.length > 1 ? "s" : ""} sur le cercle${S.length ? " → x ≈ " + S.map((a) => nb(a, 1) + "°").join(" et x ≈ ") : Math.abs(k) > 1 ? ` (${x} est toujours entre −1 et 1)` : ""}</div>`
        + (S.length ? `<div class="small">${S.length === 2 ? (x === "sin" ? `les deux : x et 180° − x (même hauteur)` : `les deux : x et −x, soit 360° − x (même abscisse)`) : "un seul point : le haut, le bas ou le bord du cercle"} ; puis à chaque tour : ${tous().filter((a) => a >= 360).map((a) => nb(a, 1) + "°").join(", ")}…</div>` : "")
        + (st.vus.length >= 3 && [0, 1, 2].every((n) => st.vus.includes(n)) ? `<div class="small vz-fin"><b class="vz-v">${x} x = k : deux solutions par tour si −1 < k < 1, une seule si k = ±1, aucune sinon ; toutes les autres s'obtiennent en ajoutant des tours (+ 360°).</b></div>`
          : `<div class="small muted">Change k : deux points, un seul, aucun ? Regarde aussi la courbe sur deux tours.</div>`);
      if (+rk.value !== k) rk.value = k;
    };
    const set = (k) => { let v = cl(Math.round(+k * 20) / 20, -1.2, 1.2); if (Math.abs(Math.abs(v) - 0.5) < 1e-9) v = v > 0 ? (v >= st.k ? 0.55 : 0.45) : v <= st.k ? -0.55 : -0.45; st.k = +v.toFixed(2);
      const n = sols().length; if (!st.vus.includes(n)) st.vus.push(n); draw(); };
    const mode = (m) => { st.m = m; st.vus = []; presse(box, ".vz-mode", m); set(st.k); };
    segOn(box, ".vz-mode", mode); rk.addEventListener("input", () => set(rk.value));
    poignees(svg, (id, x, y) => set(st.m === "sin" ? (cy - y) / R : (x - cx) / R));
    Object.assign(ctl, { set, mode }); set(st.k); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { horizontale });

  // ---------- L5-8. Fonction inverse : le rectangle qui garde son aire (racinv : 1re Collège, 2nde France) ----------
  // P glisse sur la courbe de f(x) = 6/x (x > 0) : le rectangle de O à P change de forme, jamais d'aire (x · f(x) = 6). « × 2 » :
  // le rectangle devient deux fois plus large et deux fois moins haut (l'ancien reste en pointillés). Jamais 12/x (Devine,
  // Retiens, défis f(3) = 4, préimage de 4) ni √x = 9.
  const hyperbole = (box) => {
    const K = 6, X = (x) => 34 + x * 34, Y = (y) => 196 - y * 21, UX = 34, UY = 21;
    const st = { x: 2, av: null, vus: [] };
    box.innerHTML = `<p class="vz-sens">Sous la courbe de f(x) = 6/x, tous les rectangles ont la même aire : quand x double, f(x) est divisé par 2.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 212" role="img" aria-label="courbe de la fonction inverse et rectangle d'aire constante" style="touch-action:none"></svg>
      ${range("vz-x", "Fais glisser P (x)", 0.75, 8, 0.25, st.x)}
      <div class="seg" style="justify-content:center">${bouton("vz-d2", "x ÷ 2")}${bouton("vz-f2", "x × 2")}</div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x input");
    const ctl = { st, kind: "hyperbole", f: (x) => K / x };
    const draw = () => {
      const x = st.x, y = K / x, fx = FX();
      let g = "";
      for (let v = 1; v <= 8; v++) g += L(X(v), Y(0), X(v), Y(8.6), "f-grid", 0.5) + T(X(v), Y(0) + 12, v, "middle", 9.5, "f-txt muted");
      for (let v = 1; v <= 8; v++) g += L(X(0), Y(v), X(8.2), Y(v), "f-grid", 0.5) + T(X(0) - 4, Y(v) + 3, v, "end", 9.5, "f-txt muted");
      g += L(X(0), Y(0), X(8.4), Y(0), "f-line", 1.3) + L(X(0), Y(0), X(0), Y(8.8), "f-line", 1.3);
      if (st.av) g += `<rect x="${X(0)}" y="${Y(K / st.av).toFixed(1)}" width="${(st.av * UX).toFixed(1)}" height="${((K / st.av) * UY).toFixed(1)}" class="vz-avant" style="fill:none;stroke:#8e9aa6;stroke-width:1.6;stroke-dasharray:5 3"/>`;
      g += `<rect x="${X(0)}" y="${Y(y).toFixed(1)}" width="${(x * UX).toFixed(1)}" height="${(y * UY).toFixed(1)}" class="vz-rect5" data-x="${x}" data-y="${y}" style="fill:${OR};fill-opacity:.3;stroke:${ORF};stroke-width:1.8"/>`;
      const pts = []; for (let t = 0.69; t <= 8.21; t += 0.03) pts.push([X(t), Y(K / t)]);
      g += `<polyline points="${P(pts)}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`;
      if (x * UX > 50 && y * UY > 22) g += TC(X(x / 2), Y(y / 2) + 5, "aire 6", 13, ORF, 800);
      g += poig("p", X(x), Y(y)) + TC(Math.min(X(x) + 9, 300), Math.max(Y(y) - 8, 12), "P", 12, "var(--ink)", 800, X(x) + 9 > 300 ? "end" : "start");
      svg.innerHTML = g;
      const fin = st.vus.length >= 2;
      out.innerHTML = `<div>x = <b>${nb(x)}</b>, f(x) = 6 ÷ ${nb(x)} = <b>${nb(y, 3)}</b> : rectangle ${nb(x)} ${fx} ${nb(y, 3)}, aire <b class="vz-v">${nb(x * y)}</b></div>`
        + (st.av ? `<div class="small">avant : ${nb(st.av)} ${fx} ${nb(K / st.av, 3)} ; ${x > st.av ? "x × 2 : deux fois plus large, deux fois moins haut" : "x ÷ 2 : deux fois moins large, deux fois plus haut"}, même aire.</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>x ${fx} f(x) = 6 pour tout x : si x est multiplié par 2, f(x) est divisé par 2.</b> La courbe s'approche des axes sans jamais les toucher : 0 n'a pas d'image, et f(x) n'est jamais 0.</div>`
          : `<div class="small muted">Fais glisser P, puis essaie « x × 2 » et « x ÷ 2 ».</div>`);
      if (+rx.value !== x) rx.value = x;
    };
    const set = (x) => { st.x = cl(Math.round(+x * 4) / 4, 0.75, 8); st.av = null; draw(); };
    const fois = (k) => { const n = st.x * k; if (n < 0.75 || n > 8) return false; st.av = st.x; st.x = n; if (!st.vus.includes(k)) st.vus.push(k); draw(); return true; };
    rx.addEventListener("input", () => set(rx.value)); box.querySelector(".vz-f2").onclick = () => fois(2); box.querySelector(".vz-d2").onclick = () => fois(0.5);
    poignees(svg, (id, x) => set((x - 34) / UX));
    Object.assign(ctl, { set, fois }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { hyperbole });

  // ---------- L5-9. Probabilité d'une réunion : le milieu compté deux fois (probaxiomes : 3e Collège, 2nde France) ----------
  // 25 issues équiprobables (points). Deux disques A (bleu) et B (orange) à déplacer (poignées). « Compter A puis B » : chaque
  // point reçoit 1 par disque qui le contient ; ceux du milieu reçoivent 2. P(A ∪ B) = P(A) + P(B) − P(A ∩ B). 25 issues :
  // jamais P(A) = 0,5 (défi : 0,5 ; 0,4 ; 0,2 → 0,7) ; rien sur deux dés (Devine).
  const PTS = (() => { let r = 7; const rd = () => ((r = (r * 1103515245 + 12345) % 2147483648) / 2147483648); const p = [];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) p.push([40 + i * 60 + (rd() - 0.5) * 18, 28 + j * 34 + (rd() - 0.5) * 10]); return p; })();
  const reunion = (box) => {
    const R = 58, N = 25;
    const st = { a: [124, 96], b: [192, 96], cpt: false, vus: [] };
    box.innerHTML = `<p class="vz-sens">Pour « A ou B », on compte A, puis B : les issues du milieu ont été comptées deux fois, on les retire une fois.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 190" role="img" aria-label="25 issues, deux disques A et B qui se chevauchent" style="touch-action:none"></svg>
      <div class="seg" style="justify-content:center">${bouton("vz-cpt", "Compter A puis B")}</div><div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), bc = box.querySelector(".vz-cpt");
    const dans = (c, p) => Math.hypot(p[0] - c[0], p[1] - c[1]) < R;
    const compte = () => { let a = 0, b = 0, ab = 0; for (const p of PTS) { const x = dans(st.a, p), y = dans(st.b, p); a += x; b += y; ab += x && y; } return { a, b, ab, u: a + b - ab }; };
    const ctl = { st, kind: "reunion", PTS, compte, dans, N };
    const draw = () => {
      const c = compte();
      let g = `<rect x="6" y="6" width="308" height="176" rx="6" style="fill:none;stroke:#8e9aa6;stroke-width:1.2"/>` + TC(12, 20, "Ω", 12, "#6b7785", 700, "start");
      g += `<circle cx="${st.a[0]}" cy="${st.a[1]}" r="${R}" style="fill:${BLEU};fill-opacity:.15;stroke:${BLEU};stroke-width:2"/><circle cx="${st.b[0]}" cy="${st.b[1]}" r="${R}" style="fill:${OR};fill-opacity:.15;stroke:${OR};stroke-width:2"/>`;
      PTS.forEach((p) => { const x = dans(st.a, p), y = dans(st.b, p), n = x + y, col = n === 2 ? ROUGE : x ? BLEU : y ? ORF : "#8e9aa6";
        g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${n === 2 ? 5.5 : 4.5}" class="vz-is" data-n="${n}" style="fill:${col}"/>`;
        if (st.cpt && n) g += TC(p[0] + 8, p[1] - 5, n, n === 2 ? 11 : 9.5, col, 800, "start"); });
      // poignées en anneau : le point du centre reste visible
      const ann = (id, c) => `<g data-h="${id}" style="cursor:grab;touch-action:none"><circle cx="${c[0]}" cy="${c[1]}" r="18" fill="transparent"/><circle cx="${c[0]}" cy="${c[1]}" r="10" style="fill:none;stroke:var(--gold);stroke-width:3.5"/></g>`;
      g += ann("a", st.a) + ann("b", st.b);
      svg.innerHTML = g;
      const f = (k) => `${k}/25 = ${nb(k / N, 2)}`, fin = st.cpt && st.vus.includes(0) && st.vus.some((k) => k > 0);
      out.innerHTML = `<div><b style="color:${BLEU}">A</b> (disque bleu) : ${c.a} issues · <b style="color:${ORF}">B</b> (orange) : ${c.b} · <b style="color:${ROUGE}">A et B</b> (le milieu) : ${c.ab}</div>`
        + (st.cpt ? `<div>A ou B : ${c.a} + ${c.b} − ${c.ab} = <b class="vz-v">${c.u}</b> issues${c.ab ? ` (sans le − ${c.ab}, on trouverait ${c.a + c.b} : ${c.ab === 1 ? "l'issue du milieu, comptée" : `les ${c.ab} issues du milieu, comptées`} deux fois)` : " : rien au milieu, on ne retire rien"}</div><div>P(A ∪ B) = ${f(c.u)}</div>`
          : `<div class="small muted">Touche « Compter A puis B », puis déplace les disques (poignées).</div>`)
        + (fin ? `<div class="small vz-fin"><b>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</b> : on retire une fois le milieu, compté deux fois. Disques séparés (A et B incompatibles) : P(A ∪ B) = P(A) + P(B).</div>` : "");
      bc.setAttribute("aria-pressed", String(st.cpt));
    };
    const note = () => { const k = compte().ab; if (!st.vus.includes(k)) st.vus.push(k); };
    const bouge = (id, x, y) => { st[id] = [cl(Math.round(+x), 20, 300), cl(Math.round(+y), 20, 168)]; note(); draw(); };
    const compter = (v) => { st.cpt = v === undefined ? !st.cpt : !!v; draw(); };
    bc.onclick = () => compter(); poignees(svg, (id, x, y) => bouge(id, x, y));
    Object.assign(ctl, { bouge, compter, set: (x) => bouge("b", x, st.b[1]) }); note(); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { reunion });

  // ---------- L5-10. Quadrilatères : ce sont les diagonales qui décident (quadri : 9e CO, 5e France) ----------
  // Deux diagonales [AC] (bleue) et [BD] (orange), extrémités à déplacer sur un quadrillage (poignées). Le quadrilatère ABCD
  // se dessine ; trois propriétés s'allument : même milieu, même longueur, perpendiculaires ; le nom suit (parallélogramme,
  // rectangle, losange, carré). Défi : fabriquer les quatre. Aucune longueur ni aucun angle affichés (défis : losange de
  // périmètre 36, angle de 70°, AC = 13 et OB).
  const NOMS = ["parallélogramme", "rectangle", "losange", "carré"];
  const diagonales = (box) => {
    const u = 22, X = (x) => 28 + x * u, Y = (y) => 212 - y * u;
    const st = { A: [1, 2], C: [10, 6], B: [7, 1], D: [3, 8], faits: [] };
    box.innerHTML = `<p class="vz-sens">Ce sont les diagonales qui décident : même milieu, même longueur, perpendiculaires.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 232" role="img" aria-label="quadrilatère et ses deux diagonales sur un quadrillage" style="touch-action:none"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const props = () => { const { A, B, C, D } = st, ac = [C[0] - A[0], C[1] - A[1]], bd = [D[0] - B[0], D[1] - B[1]];
      const cr = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
      const coupe = cr(A, C, B) * cr(A, C, D) < 0 && cr(B, D, A) * cr(B, D, C) < 0;
      const mil = A[0] + C[0] === B[0] + D[0] && A[1] + C[1] === B[1] + D[1], lon = ac[0] ** 2 + ac[1] ** 2 === bd[0] ** 2 + bd[1] ** 2, per = ac[0] * bd[0] + ac[1] * bd[1] === 0;
      const nom = !coupe ? null : mil ? (lon && per ? "carré" : lon ? "rectangle" : per ? "losange" : "parallélogramme") : "quadrilatère quelconque";
      return { coupe, mil, lon, per, nom }; };
    const ctl = { st, kind: "diagonales", props, NOMS };
    const tick = (p, q, n) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), nn = [-d[1] / l, d[0] / l], t = [d[0] / l, d[1] / l]; let g = "";
      for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 4; g += seg([m[0] + t[0] * o - nn[0] * 6, m[1] + t[1] * o - nn[1] * 6], [m[0] + t[0] * o + nn[0] * 6, m[1] + t[1] * o + nn[1] * 6], "var(--ink)", 1.6, "", "vz-tick"); } return g; };
    const draw = () => {
      const pr = props(), P4 = ["A", "B", "C", "D"].map((k) => [X(st[k][0]), Y(st[k][1])]), [A, B, C, D] = P4;
      let g = "";
      for (let v = 0; v <= 12; v++) g += L(X(v), Y(0), X(v), Y(8), "f-grid", 0.7);
      for (let v = 0; v <= 8; v++) g += L(X(0), Y(v), X(12), Y(v), "f-grid", 0.7);
      g += `<polygon points="${P(P4)}" class="vz-quad" style="fill:${pr.nom && pr.nom !== "quadrilatère quelconque" ? VERT : "#8e9aa6"};fill-opacity:.14;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>`;
      g += seg(A, C, BLEU, 3) + seg(B, D, OR, 3);
      if (pr.coupe) { // point d'intersection O des diagonales
        const d1 = [C[0] - A[0], C[1] - A[1]], d2 = [D[0] - B[0], D[1] - B[1]], den = d1[0] * d2[1] - d1[1] * d2[0], t = ((B[0] - A[0]) * d2[1] - (B[1] - A[1]) * d2[0]) / den, O = [A[0] + t * d1[0], A[1] + t * d1[1]];
        if (pr.mil) { const n1 = 1, n2 = pr.lon ? 1 : 2; g += tick(A, O, n1) + tick(O, C, n1) + tick(B, O, n2) + tick(O, D, n2); }
        if (pr.per) { const a = [d1[0] / Math.hypot(...d1), d1[1] / Math.hypot(...d1)], b = [d2[0] / Math.hypot(...d2), d2[1] / Math.hypot(...d2)], q = 9;
          g += `<path d="M${(O[0] + a[0] * q).toFixed(1)},${(O[1] + a[1] * q).toFixed(1)} l${(b[0] * q).toFixed(1)},${(b[1] * q).toFixed(1)} l${(-a[0] * q).toFixed(1)},${(-a[1] * q).toFixed(1)}" class="vz-droit" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>`; }
        g += pt(O, 3.5, "var(--ink)"); }
      const G = [(A[0] + B[0] + C[0] + D[0]) / 4, (A[1] + B[1] + C[1] + D[1]) / 4];
      ["A", "B", "C", "D"].forEach((k, i) => { const p = P4[i], d = [p[0] - G[0], p[1] - G[1]], l = Math.hypot(...d) || 1;
        g += TC(cl(p[0] + (d[0] / l) * 15, 10, 310), cl(p[1] + (d[1] / l) * 15 + 4, 13, 228), k, 12.5, i % 2 ? ORF : BLEU, 800); });
      ["A", "B", "C", "D"].forEach((k, i) => (g += poig(k, P4[i][0], P4[i][1])));
      svg.innerHTML = g;
      const ch = (v, t) => `<span style="white-space:nowrap;color:${v ? VERT : "#8e9aa6"};font-weight:${v ? 800 : 500}">${v ? "✓" : "✗"} ${t}</span>`;
      const tous = NOMS.every((n) => st.faits.includes(n));
      out.innerHTML = `<div>${ch(pr.mil, "même milieu")} · ${ch(pr.lon, "même longueur")} · ${ch(pr.per, "perpendiculaires")}</div>`
        + `<div>ABCD : <b class="vz-v">${pr.nom || "les diagonales ne se coupent pas"}</b>${pr.nom ? "" : " (pas un quadrilatère convexe)"}</div>`
        + (tous ? `<div class="small vz-fin"><b>Même milieu → parallélogramme ; et même longueur → rectangle ; et perpendiculaires → losange ; les trois → carré.</b> Un carré est donc à la fois un rectangle et un losange.</div>`
          : `<div class="small">Fabrique : ${NOMS.map((n) => `<span style="white-space:nowrap">${st.faits.includes(n) ? "☑" : "☐"} ${n}</span>`).join(", ")}. Déplace les extrémités des diagonales.</div>`);
    };
    const place = (k, x, y) => { const p = [cl(Math.round(+x), 0, 12), cl(Math.round(+y), 0, 8)]; if (["A", "B", "C", "D"].some((j) => j !== k && st[j][0] === p[0] && st[j][1] === p[1])) return false;
      st[k] = p; const n = props().nom; if (NOMS.includes(n) && !st.faits.includes(n)) st.faits.push(n); draw(); return true; };
    poignees(svg, (id, x, y) => place(id, (x - 28) / u, (212 - y) / u));
    Object.assign(ctl, { place, set: (x) => place("A", x, st.A[1]) }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { diagonales });
})();

// ---------- 06.12 soir (/app, lot 6 : « encore plus de visualisations ») : d'abord les « Portent le sens, gardés pour plus tard »
// du lot 5, puis les visualisations « déjà couvertes » à brancher après vérification contre les défis, puis de nouveaux trous.
// Mêmes règles : l'élève MANIPULE ; une phrase-titre ; aucune règle CSS ; jamais les valeurs du Devine ni des défis de la leçon ;
// textes par profil (× en France, · en Suisse). Liste : tools/visualisations.md (lot 6).
(() => {
  const { nb, T, L, P, calme } = VISU._h;
  const { cl, range, modes, segOn, presse, TC, poignees, poig, OR, BLEU, ROUGE, VERT } = VISU._h4;
  const fr = () => typeof state !== "undefined" && !!state && !!state.profile && state.profile.system === "FR";
  const FX = () => (fr() ? "×" : "·");
  const ORF = "#a06d00", GRIS = "#8e9aa6";
  const bouton = (cls, t) => `<button type="button" class="btn-ghost small ${cls}">${t}</button>`;
  const seg = (p, q, col, w, dash, cls = "") => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"${cls ? ` class="${cls}"` : ""} style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? `;stroke-dasharray:${dash}` : ""}"/>`;
  const pt = (p, r, col, cls = "") => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"${cls ? ` class="${cls}"` : ""} style="fill:${col}"/>`;
  const fond = (x, y, w, h) => `<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${w}" height="${h}" rx="3" style="fill:#fff;opacity:.85"/>`;

  // ---------- L6-1. Lagrange et Rolle : la tangente parallèle à la corde (derivth : 3e Collège) ----------
  // Courbe fixe f(x) = (x³ − 9x² + 24x) ÷ 4 sur [0 ; 6] ; l'élève place a et b (poignées A et B, pas de 0,5), puis promène C
  // sur la courbe entre les deux : la tangente en C tourne ; quand elle est parallèle à la corde, elle devient verte (c exact :
  // f'(c) = 3(c² − 6c + 8) ÷ 4 = m, c = 3 ± √(1 + 4m/3)). « Rolle » : a = 1, b = 4, f(a) = f(b) = 4, corde horizontale, c = 2.
  // Jamais x² − 6x + 1 sur [1 ; 5] ni √x sur [1 ; 9] (défis), ni |x| (Devine).
  const lagrange = (box) => {
    const f = (x) => (x * x * x - 9 * x * x + 24 * x) / 4, d = (x) => (3 * x * x - 18 * x + 24) / 4;
    const X = (x) => 28 + x * 46, Y = (y) => 196 - y * 19;
    const st = { a: 0.5, b: 5.5, c: 2.5, vus: [] };
    box.innerHTML = `<p class="vz-sens">Entre A et B, il y a toujours un point où la tangente est parallèle à la corde : là, f'(c) est la pente de la corde.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="courbe, corde AB et tangente au point C" style="touch-action:none"></svg>
      ${range("vz-c", "Promène C sur la courbe", 0, 6, 0.01, st.c)}
      <div class="seg" style="justify-content:center">${bouton("vz-rolle", "Rolle : f(a) = f(b)")}${bouton("vz-autre", "Autre corde")}</div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rc = box.querySelector(".vz-c input");
    const pente = () => (f(st.b) - f(st.a)) / (st.b - st.a);
    const sols = () => { const m = pente(), q = 1 + (4 * m) / 3; if (q < 0) return []; const r = Math.sqrt(q); return [3 - r, 3 + r].filter((c, i, A) => c > st.a + 1e-9 && c < st.b - 1e-9 && A.indexOf(c) === i); };
    const par = () => sols().find((c) => Math.abs(c - st.c) < 1e-6);
    const ctl = { st, kind: "lagrange", f, d, pente, sols };
    const draw = () => {
      const { a, b, c } = st, m = pente(), A = [X(a), Y(f(a))], B = [X(b), Y(f(b))], C = [X(c), Y(f(c))], ok = par() !== undefined, fx = FX();
      let g = "";
      for (let v = 1; v <= 6; v++) g += L(X(v), Y(0), X(v), Y(9.6), "f-grid", 0.5) + T(X(v), Y(0) + 12, v, "middle", 9.5, "f-txt muted");
      for (let v = 2; v <= 8; v += 2) g += L(X(0), Y(v), X(6.3), Y(v), "f-grid", 0.5) + T(X(0) - 4, Y(v) + 3, v, "end", 9.5, "f-txt muted");
      g += L(X(0), Y(0), X(6.4), Y(0), "f-line", 1.3) + L(X(0), Y(0), X(0), Y(9.8), "f-line", 1.3);
      const pts = []; for (let t = 0; t <= 6.0001; t += 0.05) pts.push([X(t), Y(f(t))]);
      g += `<polyline points="${P(pts)}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`;
      // corde (prolongée en pointillés) et tangente en C (même longueur visible, verte si parallèle)
      const ext = (p, sl, k) => { const ux = 46, uy = -19 * sl, n = Math.hypot(ux, uy), dx = ux / n, dy = uy / n; let t = k; /* rogné au cadre (4 … 316, 4 … 210) */ if (p[0] + t * dx > 316) t = (316 - p[0]) / dx; if (p[0] + t * dx < 4) t = (4 - p[0]) / dx; if (p[1] + t * dy > 210) t = (210 - p[1]) / dy; if (p[1] + t * dy < 4) t = (4 - p[1]) / dy; return [p[0] + t * dx, p[1] + t * dy]; };
      g += seg(ext(A, m, -30), A, GRIS, 1.4, "4 3") + seg(B, ext(B, m, 30), GRIS, 1.4, "4 3") + seg(A, B, ORF, 2.4, "", "vz-corde");
      g += seg(ext(C, d(c), -62), ext(C, d(c), 62), ok ? VERT : ROUGE, ok ? 3 : 2.2, ok ? "" : "6 4", "vz-tan");
      g += poig("A", ...A) + poig("B", ...B) + poig("C", ...C);
      g += TC(A[0] - 10, A[1] - 9, "A", 12, "var(--ink)", 800) + TC(B[0] + (B[0] > 290 ? -12 : 10), B[1] - 9, "B", 12, "var(--ink)", 800) + TC(C[0], C[1] + (f(c) > 7 ? 20 : -12), "C", 12, ok ? VERT : ROUGE, 800);
      svg.innerHTML = g;
      const fin = st.vus.includes("r") && st.vus.includes("l");
      out.innerHTML = `<div>Corde : pente (f(b) − f(a)) ÷ (b − a) = (${nb(f(b), 3)} − ${nb(f(a), 3)}) ÷ ${nb(b - a)} = <b>${nb(m, 3)}</b></div>`
        + `<div>Tangente en C (c = ${nb(c, 2)}) : f'(c) = <b class="vz-v">${nb(d(c), 3)}</b>${ok ? ` <b class="vz-par">= pente de la corde : parallèles</b>` : ""}</div>`
        + (fin ? `<div class="small vz-fin"><b>Lagrange : entre a et b, il existe c avec f'(c) = (f(b) − f(a)) ÷ (b − a).</b> Rolle en est le cas f(a) = f(b) : corde horizontale, donc tangente horizontale, f'(c) = 0. On trouve c en résolvant f'(c) = pente de la corde ; parfois il y a deux points.</div>`
          : `<div class="small muted">${ok ? (st.vus.includes("r") ? "Bravo. Essaie « Autre corde » ou déplace A et B." : "Bravo. Essaie maintenant « Rolle ».") : "Promène C jusqu'à ce que la tangente soit parallèle à la corde. Tu peux aussi déplacer A et B."}</div>`);
      if (Math.abs(+rc.value - c) > 1e-9) rc.value = c;
    };
    const note = () => { if (par() !== undefined) { const k = Math.abs(f(st.a) - f(st.b)) < 1e-9 ? "r" : "l"; if (!st.vus.includes(k)) st.vus.push(k); } };
    // C : aimanté sur la solution à moins de 0,08 ; sinon au centième
    const setC = (c) => { c = cl(+c, st.a + 0.05, st.b - 0.05); const s = sols().find((z) => Math.abs(z - c) < 0.08); st.c = s !== undefined ? s : Math.round(c * 100) / 100; note(); draw(); };
    const setAB = (k, x) => { x = Math.round(cl(+x, 0, 6) * 2) / 2; if (k === "a" && x > st.b - 1) x = st.b - 1; if (k === "b" && x < st.a + 1) x = st.a + 1; st[k] = x; st.c = cl(st.c, st.a + 0.05, st.b - 0.05); setC(st.c); };
    const rolle = () => { st.a = 1; st.b = 4; setC(1.6); };
    const autre = () => { const L2 = [[0, 5], [0.5, 6], [1.5, 6], [0, 6]], k = L2.findIndex(([a, b]) => a === st.a && b === st.b); [st.a, st.b] = L2[(k + 1) % L2.length]; setC((st.a + st.b) / 2); };
    rc.addEventListener("input", () => setC(rc.value));
    box.querySelector(".vz-rolle").onclick = rolle; box.querySelector(".vz-autre").onclick = autre;
    poignees(svg, (id, x) => (id === "C" ? setC((x - 28) / 46) : setAB(id === "A" ? "a" : "b", (x - 28) / 46)));
    Object.assign(ctl, { setC, setAB, rolle, autre, par }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { lagrange });

  // ---------- L6-2. Équation du cercle : Pythagore du point qui tourne (cercle : 2e Collège ; cart : distance, 2e Collège) ----------
  // Centre C (poignée, coordonnées entières), rayon r (curseur), point P qui tourne sur le cercle (poignée ou curseur d'angle) :
  // triangle rectangle C – (x ; b) – P, côtés x − a, y − b et r. Les deux carrés font toujours r². Équation écrite avec les bons
  // signes. Jamais (−3 ; 2) r = 4 (Devine), (2 ; −1) r = 3, (−1 ; 2) r = 5, (3 ; −2) r = 4 (défis), ni les écarts 8 et 6, 12 et 5 (cart).
  const pythcercle = (box) => {
    const U = 14, X = (x) => 160 + x * U, Y = (y) => 120 - y * U;
    const st = { a: 1, b: -1, r: 3, t: 50, qs: [], cb: false };
    box.innerHTML = `<p class="vz-sens">Un point P du cercle, c'est un triangle rectangle d'hypoténuse r : (x − a)² + (y − b)² = r², c'est Pythagore.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 240" role="img" aria-label="cercle dans un repère, point P et triangle rectangle" style="touch-action:none"></svg>
      ${range("vz-t", "Fais tourner P", 0, 355, 5, st.t)}${range("vz-r", "Rayon r", 1, 5, 1, st.r)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rt = box.querySelector(".vz-t input"), rr = box.querySelector(".vz-r input");
    const coord = () => { const t = (st.t * Math.PI) / 180; return [st.a + st.r * Math.cos(t), st.b + st.r * Math.sin(t)]; };
    const sq = (v, k) => (v === 0 ? k + "²" : `(${k} ${v > 0 ? "−" : "+"} ${nb(Math.abs(v))})²`);
    const ctl = { st, kind: "pythcercle", coord };
    const draw = () => {
      const { a, b, r } = st, [x, y] = coord(), dx = x - a, dy = y - b, C = [X(a), Y(b)], Pp = [X(x), Y(y)], H = [X(x), Y(b)];
      let g = "";
      for (let v = -7; v <= 7; v++) g += L(X(v), Y(-7.4), X(v), Y(7.4), "f-grid", 0.5) + L(X(-7.4), Y(v), X(7.4), Y(v), "f-grid", 0.5);
      g += L(X(-7.6), Y(0), X(7.6), Y(0), "f-line", 1.2) + L(X(0), Y(-7.6), X(0), Y(7.6), "f-line", 1.2);
      g += T(X(7.6), Y(0) - 4, "x", "end", 10, "f-txt muted") + T(X(0) + 5, Y(7.6) + 8, "y", "start", 10, "f-txt muted");
      g += `<circle cx="${C[0]}" cy="${C[1]}" r="${r * U}" style="fill:none;stroke:${BLEU};stroke-width:2.4"/>`;
      if (Math.abs(dx) > 0.05 && Math.abs(dy) > 0.05) { const sx = dx > 0 ? -1 : 1, sy = dy > 0 ? 1 : -1; g += `<polyline points="${P([[H[0] + sx * 7, H[1]], [H[0] + sx * 7, H[1] - sy * 7], [H[0], H[1] - sy * 7]])}" class="vz-droit" style="fill:none;stroke:var(--ink);stroke-width:1"/>`; }
      g += seg(C, H, ROUGE, 3, "", "vz-dx") + seg(H, Pp, VERT, 3, "", "vz-dy") + seg(C, Pp, ORF, 2.6, "", "vz-hyp");
      // étiquettes des côtés : longueurs, du côté extérieur du triangle
      const lx = (C[0] + H[0]) / 2, ly = H[1] + (dy > 0 ? 13 : -6), mx = H[0] + (dx > 0 ? 6 : -6), my = (H[1] + Pp[1]) / 2 + 4;
      if (Math.abs(dx) > 0.6) g += fond(lx - 16, ly - 10, 32, 13) + TC(lx, ly, nb(Math.abs(dx), 1), 10.5, ROUGE, 800);
      if (Math.abs(dy) > 0.6) g += fond(mx - (dx > 0 ? 0 : 32), my - 10, 32, 13) + TC(mx, my, nb(Math.abs(dy), 1), 10.5, VERT, 800, dx > 0 ? "start" : "end");
      g += pt(C, 4, "var(--ink)") + poig("C", ...C) + poig("P", ...Pp);
      g += TC(C[0] + (dx > 0 ? -10 : 10), C[1] + (dy > 0 ? 14 : -8), "C", 12, "var(--ink)", 800) + TC(Math.min(Math.max(Pp[0] + (dx > 0 ? 11 : -11), 10), 310), Pp[1] + (dy > 0 ? -7 : 16), "P", 12, "var(--ink)", 800);
      svg.innerHTML = g;
      const fin = st.qs.length >= 3 && st.cb;
      out.innerHTML = `<div>C(${nb(a)} ; ${nb(b)}), P(${nb(x, 2)} ; ${nb(y, 2)}) : x − a ≈ <b style="color:${ROUGE}">${nb(dx, 2)}</b>, y − b ≈ <b style="color:${VERT}">${nb(dy, 2)}</b></div>`
        + `<div>(x − a)² + (y − b)² ≈ ${nb(dx * dx, 2)} + ${nb(dy * dy, 2)} = <b class="vz-v">${nb(r * r)}</b> = ${r}²</div>`
        + `<div>Équation : <b class="vz-eq">${sq(a, "x")} + ${sq(b, "y")} = ${r * r}</b></div>`
        + (fin ? `<div class="small vz-fin"><b>Tous les points du cercle sont à la distance r du centre : (x − a)² + (y − b)² = r², c'est Pythagore.</b> Même calcul pour la distance de deux points : AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²).</div>`
          : `<div class="small muted">Fais tourner P dans plusieurs quarts du cercle${st.cb ? "" : ", puis déplace le centre C"} : la somme des deux carrés change-t-elle ?</div>`);
      if (+rt.value !== st.t) rt.value = st.t; if (+rr.value !== r) rr.value = r;
    };
    const quart = () => { const q = Math.floor((((st.t % 360) + 360) % 360) / 90); if (!st.qs.includes(q)) st.qs.push(q); };
    const setT = (t) => { st.t = ((Math.round(+t / 5) * 5) % 360 + 360) % 360; quart(); draw(); };
    const fit = () => { st.r = Math.min(st.r, 7 - Math.abs(st.a), 7 - Math.abs(st.b)); };
    const setR = (r) => { st.r = cl(Math.round(+r), 1, 5); st.a = cl(st.a, st.r - 7, 7 - st.r); st.b = cl(st.b, st.r - 7, 7 - st.r); draw(); };
    const setC = (a, b) => { a = Math.round(cl(+a, -6, 6)); b = Math.round(cl(+b, -6, 6)); if (a === st.a && b === st.b) return; st.a = a; st.b = b; fit(); st.cb = true; draw(); };
    rt.addEventListener("input", () => setT(rt.value)); rr.addEventListener("input", () => setR(rr.value));
    poignees(svg, (id, x, y) => { if (id === "C") setC((x - 160) / U, (120 - y) / U); else setT((Math.atan2(-(y - Y(st.b)), x - X(st.a)) * 180) / Math.PI); });
    quart(); Object.assign(ctl, { setT, setR, setC }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { pythcercle });

  // ---------- L6-3. Équation différentielle : le champ de directions (eqdiff : 4e Collège, Tle France) ----------
  // En chaque point, un petit trait de pente y' = a·y + b. L'élève pose le point de départ y(0) (poignée sur l'axe) : la
  // solution suit les traits. Deux équations : y' = −0,8y + 4 (équilibre 5 : toutes les solutions y tendent) et y' = 0,4y
  // (y = y(0)·e^{0,4x} : on s'éloigne de 0). Les anciennes courbes restent en gris. Jamais y' = 2y (Devine), k = 0,5, le café
  // (−0,5T, 20 °C), −2y + 6, −0,5T + 10 (défis et exemples).
  const champ = (box) => {
    const X = (x) => 30 + x * 45, Y = (y) => 202 - y * 17.5;
    const EQ = { eq: { a: -0.8, b: 4 }, cr: { a: 0.4, b: 0 } };
    const st = { m: "eq", y0: 1, traces: [], vus: { eq: new Set(), cr: new Set() } };
    box.innerHTML = `<p class="vz-sens">Une équation différentielle donne la pente en chaque point : la solution suit les petits traits, comme un bouchon sur le courant.</p>
      ${modes("vz-m", "Équation", [["eq", "y' = −0,8y + 4"], ["cr", "y' = 0,4y"]], "eq")}
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="champ de directions et courbe solution" style="touch-action:none"></svg>
      ${range("vz-y0", "Départ y(0)", 0, 10, 0.5, st.y0)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ry = box.querySelector(".vz-y0 input");
    const fp = (y) => { const { a, b } = EQ[st.m]; return a * y + b; };
    const sol = (y0, x) => { const { a, b } = EQ[st.m]; const e = -b / a; return b ? e + (y0 - e) * Math.exp(a * x) : y0 * Math.exp(a * x); };
    const ctl = { st, kind: "champ", fp, sol };
    const courbe = (y0, col, w, cls) => { const p = []; for (let x = 0; x <= 6.0001; x += 0.05) { const y = sol(y0, x); if (y > 10.6 || y < -0.6) break; p.push([X(x), Y(y)]); } return p.length > 1 ? `<polyline${cls ? ` class="${cls}"` : ""} points="${P(p)}" style="fill:none;stroke:${col};stroke-width:${w}"/>` : ""; };
    const draw = () => {
      const fx = FX(), { a, b } = EQ[st.m], e = b ? -b / a : 0;
      let g = "";
      for (let v = 1; v <= 6; v++) g += T(X(v), Y(0) + 12, v, "middle", 9.5, "f-txt muted");
      for (let v = 2; v <= 10; v += 2) g += T(X(0) - 4, Y(v) + 3, v, "end", 9.5, "f-txt muted");
      g += L(X(0), Y(0), X(6.3), Y(0), "f-line", 1.3) + L(X(0), Y(0), X(0), Y(10.5), "f-line", 1.3);
      // champ : traits de longueur fixe (12 px), pente y' (en unités du repère)
      for (let x = 0.5; x <= 6; x += 0.5) for (let y = 0.5; y <= 10; y += 1) {
        const s = fp(y), ux = 45, uy = -17.5 * s, n = Math.hypot(ux, uy), dx = (6 * ux) / n, dy = (6 * uy) / n;
        g += `<line x1="${(X(x) - dx).toFixed(1)}" y1="${(Y(y) - dy).toFixed(1)}" x2="${(X(x) + dx).toFixed(1)}" y2="${(Y(y) + dy).toFixed(1)}" class="vz-fl" data-p="${s}" style="stroke:${GRIS};stroke-width:1.4;stroke-linecap:round"/>`;
      }
      if (b) g += seg([X(0), Y(e)], [X(6.2), Y(e)], VERT, 1.6, "6 4", "vz-equi") + TC(X(6.2), Y(e) - 5, "équilibre", 10, VERT, 800, "end");
      for (const y0 of st.traces) g += courbe(y0, "#b9c2cc", 1.8, "vz-trace");
      g += courbe(st.y0, BLEU, 2.8, "vz-sol") + poig("y0", X(0), Y(st.y0));
      svg.innerHTML = g;
      const v = st.vus[st.m], fin = st.m === "eq" ? [...v].some((y) => y > e) && [...v].some((y) => y < e) && v.size >= 3 : v.size >= 3;
      const eqT = st.m === "eq" ? `y' = −0,8 ${fx} y + 4` : `y' = 0,4 ${fx} y`;
      out.innerHTML = `<div>${eqT} : au départ, y = <b>${nb(st.y0)}</b>, pente y' = <b class="vz-v">${nb(fp(st.y0))}</b>${fp(st.y0) === 0 ? " : la courbe reste plate" : fp(st.y0) > 0 ? " : la courbe monte" : " : la courbe descend"}</div>`
        + (fin ? (st.m === "eq" ? `<div class="small vz-fin"><b>y' = 0 quand −0,8 ${fx} y + 4 = 0, c'est-à-dire y = 5 : la solution constante (l'équilibre).</b> Au-dessus, la pente est négative, au-dessous positive : toutes les solutions s'en approchent, y = 5 + (y(0) − 5) ${fx} e<sup>−0,8x</sup>.</div>`
          : `<div class="small vz-fin"><b>y' = 0,4 ${fx} y : plus y est grand, plus ça monte vite.</b> Les solutions sont y = y(0) ${fx} e<sup>0,4x</sup> : on s'éloigne de 0 (seule y(0) = 0 reste à 0).</div>`)
          : `<div class="small muted">Pose plusieurs départs (au-dessus et au-dessous de la ligne verte s'il y en a une) : les anciennes courbes restent en gris.</div>`);
      if (+ry.value !== st.y0) ry.value = st.y0;
    };
    const setY = (y, garde) => { y = Math.round(cl(+y, 0, 10) * 2) / 2; if (garde && y !== st.y0 && !st.traces.includes(st.y0)) st.traces = [...st.traces, st.y0].slice(-4); st.y0 = y; st.vus[st.m].add(y); draw(); };
    ry.addEventListener("change", () => setY(ry.value, true)); ry.addEventListener("input", () => setY(ry.value, false));
    segOn(box, ".vz-m", (m) => { st.m = m; st.traces = []; st.vus[m].add(st.y0); draw(); });
    poignees(svg, (id, x, y, debut) => setY((202 - y) / 17.5, debut));
    const mode = (m) => { st.m = m; presse(box, ".vz-m", m); st.traces = []; st.vus[m].add(st.y0); draw(); };
    st.vus.eq.add(st.y0); Object.assign(ctl, { setY, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { champ });

  // ---------- L6-4. Polygone régulier : les parts de pizza (polyreg : 10e CO, 5e France) ----------
  // Polygone régulier à n côtés découpé du centre en n triangles isocèles (« parts ») : n angles au centre font un tour, 360 ÷ n ;
  // à chaque sommet, deux demi-angles de base de deux parts voisines se rejoignent : angle intérieur = 180° − angle au centre.
  // L'élève choisit n et écarte les parts (curseur). n = 5, 6 et 9 jamais proposés (défis : 72°, 108°, 140° ; Devine : 120°).
  const pizza = (box) => {
    const NS = [3, 4, 7, 8, 10, 12], cx = 198, cy = 104, R = 78; // centre à droite : la légende (en haut à gauche) reste libre même parts écartées
    const st = { n: 8, e: 0, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Un polygone régulier, c'est une pizza : n parts égales autour du centre. Les angles au centre font un tour ; à chaque sommet, deux bords de parts se rejoignent.</p>
      ${modes("vz-n", "Nombre de côtés", NS.map((n) => [String(n), String(n)]), "8")}
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="polygone régulier découpé en triangles depuis le centre" style="touch-action:none"></svg>
      ${range("vz-e", "Écarter les parts", 0, 1, 0.05, st.e)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), re = box.querySelector(".vz-e input");
    const ctl = { st, kind: "pizza", NS, centre: () => 360 / st.n, interieur: () => 180 - 360 / st.n };
    const arc = (c, r, a0, a1, col, cls) => { const p = []; for (let k = 0; k <= 16; k++) { const a = a0 + ((a1 - a0) * k) / 16; p.push([c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]); } return `<path${cls ? ` class="${cls}"` : ""} d="M${c[0].toFixed(1)},${c[1].toFixed(1)} L${P(p).replace(/ /g, " L")} Z" style="fill:${col};fill-opacity:.45;stroke:${col};stroke-width:1"/>`; };
    // secteur au sommet V entre les directions V→p et V→q (le plus petit angle)
    const arcV = (V, p, q, r, col, cls) => { const t1 = Math.atan2(-(p[1] - V[1]), p[0] - V[0]); let dt = Math.atan2(-(q[1] - V[1]), q[0] - V[0]) - t1; while (dt > Math.PI) dt -= 2 * Math.PI; while (dt < -Math.PI) dt += 2 * Math.PI; return arc(V, r, t1, t1 + dt, col, cls); };
    const draw = () => {
      const n = st.n, a = (2 * Math.PI) / n, off = Math.PI / 2 - a / 2, gap = 14 * st.e, ac = 360 / n, ai = 180 - ac;
      let g = "";
      for (let k = 0; k < n; k++) {
        const m = off + a * k + a / 2, d = [gap * Math.cos(m), -gap * Math.sin(m)], O = [cx + d[0], cy + d[1]];
        const A = [O[0] + R * Math.cos(off + a * k), O[1] - R * Math.sin(off + a * k)], B = [O[0] + R * Math.cos(off + a * (k + 1)), O[1] - R * Math.sin(off + a * (k + 1))];
        g += `<polygon points="${P([O, A, B])}" class="vz-part" style="fill:${k % 2 ? "#fff3d6" : "#ffe8b0"};stroke:${ORF};stroke-width:1.4"/>`;
        if (k === 0) g += arc(O, 18, off, off + a, ROUGE, "vz-ac");
        // les deux demi-angles de base qui se rejoignent au sommet commun des parts 0 et 1 (en haut à gauche)
        if (k === 0) g += arcV(B, O, A, 16, VERT, "vz-ab");
        if (k === 1) g += arcV(A, O, B, 16, VERT, "vz-ab");
      }
      g += fond(8, 6, 116, 34) + TC(12, 20, "au centre : " + nb(ac, 2) + "°", 11.5, ROUGE, 800, "start") + TC(12, 35, "au sommet : " + nb(ai, 2) + "°", 11.5, VERT, 800, "start");
      svg.innerHTML = g;
      const fx = FX(), fin = st.vus.size >= 3;
      out.innerHTML = `<div>${n} parts : angle au centre = 360° ÷ ${n} = <b style="color:${ROUGE}" class="vz-v">${nb(ac, 2)}°</b></div>`
        + `<div>Chaque part est isocèle : ses deux angles de base valent (180° − ${nb(ac, 2)}°) ÷ 2. Au sommet, deux d'entre eux se rejoignent : angle intérieur = 180° − ${nb(ac, 2)}° = <b style="color:${VERT}" class="vz-ai">${nb(ai, 2)}°</b></div>`
        + (fin ? `<div class="small vz-fin"><b>Angle au centre = 360° ÷ n ; angle intérieur = 180° − angle au centre.</b> Plus il y a de côtés, plus l'angle au centre est petit et l'angle intérieur proche de 180° : le polygone ressemble à un cercle. (n ${fx} angle au centre = 360°.)</div>`
          : `<div class="small muted">Change le nombre de côtés et écarte les parts : au sommet, les deux angles verts forment l'angle intérieur.</div>`);
      if (+re.value !== st.e) re.value = st.e;
    };
    const setN = (n) => { n = +n; if (!NS.includes(n)) return false; st.n = n; st.vus.add(n); presse(box, ".vz-n", n); draw(); return true; };
    const setE = (e) => { st.e = cl(+e, 0, 1); draw(); };
    segOn(box, ".vz-n", (m) => setN(m)); re.addEventListener("input", () => setE(re.value));
    st.vus.add(st.n); Object.assign(ctl, { setN, setE }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { pizza });

  // ---------- L6-5. Aire latérale : le prisme et le cylindre déroulés (airelat : 10e CO, 6e–5e France) ----------
  // Base vue de dessus (à gauche) ; on déroule la surface latérale (curseur) : elle devient un rectangle dont la longueur est
  // le périmètre de la base et la hauteur celle du solide ; les côtés de la base déjà déroulés pâlissent. Prisme à base
  // triangle 3, 4, 5 (cm) ; cylindre de rayon 2 cm. Hauteur réglable. Jamais le triangle équilatéral de 4 et 20 cm, ni le rayon
  // 4 et la hauteur 11, ni la pièce 5 × 4 × 3 (Devine et défis).
  const deroule = (box) => {
    const U = 16, X0 = 26, Y0 = 202;
    const st = { m: "pr", t: 0, h: 6, fini: new Set() };
    box.innerHTML = `<p class="vz-sens">La surface latérale déroulée est un rectangle : sa longueur est le périmètre de la base, sa largeur la hauteur du solide.</p>
      ${modes("vz-m", "Solide", [["pr", "Prisme"], ["cy", "Cylindre"]], "pr")}
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="base du solide et surface latérale déroulée" style="touch-action:none"></svg>
      ${range("vz-t", "Dérouler", 0, 1, 0.05, st.t)}${range("vz-h", "Hauteur h (cm)", 2, 7, 1, st.h)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rt = box.querySelector(".vz-t input"), rh = box.querySelector(".vz-h input");
    const COL = ["#e8a33d", "#5b8def", "#3fa36b"];
    const per = () => (st.m === "pr" ? 12 : 4 * Math.PI);
    const ctl = { st, kind: "deroule", per, aire: () => per() * st.h };
    const draw = () => {
      const fx = FX(), p = per(), h = st.h, L1 = p * st.t;
      let g = "";
      // base, vue de dessus
      if (st.m === "pr") {
        const A = [30, 70], B = [30 + 4 * U, 70], C = [30, 70 - 3 * U], S = [[A, B, 4], [B, C, 5], [C, A, 3]];
        let acc = 0;
        S.forEach(([p1, p2, l], i) => { const fait = Math.min(1, Math.max(0, (L1 - acc) / l)); acc += l;
          g += seg(p1, p2, COL[i], 4, fait >= 1 ? "2 4" : "", "vz-bord") + TC((p1[0] + p2[0]) / 2 + (i === 1 ? 10 : i === 2 ? -9 : 0), (p1[1] + p2[1]) / 2 + (i === 0 ? 15 : 4), l, 11, COL[i], 800); });
        g += TC(130, 50, "base (vue de dessus)", 10.5, "var(--ink)", 700, "start");
      } else {
        const c = [64, 50], r = 2 * U, a = (L1 / p) * 2 * Math.PI;
        g += `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" style="fill:none;stroke:${COL[1]};stroke-width:4;stroke-dasharray:${(2 * Math.PI * r * (1 - L1 / p)).toFixed(1)} 999"/>`;
        if (a > 0) g += `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" style="fill:none;stroke:${COL[1]};stroke-width:2;stroke-dasharray:2 4;opacity:.7"/>`;
        g += seg(c, [c[0] + r, c[1]], "var(--ink)", 1.4, "") + TC(c[0] + r / 2, c[1] - 5, "2", 11, "var(--ink)", 800) + TC(130, 54, "base (vue de dessus)", 10.5, "var(--ink)", 700, "start");
      }
      // rectangle déroulé
      g += L(X0 - 4, Y0, X0 + 12.6 * U + 6, Y0, "f-line", 1);
      if (L1 > 0) {
        if (st.m === "pr") { let acc = 0; [4, 5, 3].forEach((l, i) => { const w = Math.max(0, Math.min(l, L1 - acc)); if (w > 0) g += `<rect x="${(X0 + acc * U).toFixed(1)}" y="${Y0 - h * U}" width="${(w * U).toFixed(1)}" height="${h * U}" class="vz-face" style="fill:${COL[i]};fill-opacity:.28;stroke:${COL[i]};stroke-width:1.6"/>`; acc += l; }); }
        else g += `<rect x="${X0}" y="${Y0 - h * U}" width="${(L1 * U).toFixed(1)}" height="${h * U}" class="vz-face" style="fill:${COL[1]};fill-opacity:.28;stroke:${COL[1]};stroke-width:1.6"/>`;
        g += TC(X0 + L1 * U + 5, Y0 - (h * U) / 2 + 4, "h = " + h, 11, "var(--ink)", 800, "start");
      }
      if (st.t >= 1) g += fond(X0 + (p * U) / 2 - 58, Y0 + 3, 116, 14) + TC(X0 + (p * U) / 2, Y0 + 14, st.m === "pr" ? "4 + 5 + 3 = 12" : "2 " + fx + " π " + fx + " 2 = 4π", 11, "var(--ink)", 800);
      svg.innerHTML = g;
      const fin = st.fini.size >= 2;
      out.innerHTML = `<div>Déroulé : longueur ${st.t >= 1 ? `<b>${st.m === "pr" ? "12" : "4π ≈ " + nb(4 * Math.PI, 2)}</b> cm (le périmètre de la base)` : nb(L1, 2) + " cm sur " + (st.m === "pr" ? "12" : "4π ≈ " + nb(4 * Math.PI, 2))}, largeur ${h} cm</div>`
        + (st.t >= 1 ? `<div>Aire latérale = ${st.m === "pr" ? "12" : "4π"} ${fx} ${h} = <b class="vz-v">${st.m === "pr" ? nb(12 * h) : nb(4 * h) + "π"}</b> cm²${st.m === "cy" ? " ≈ " + nb(4 * Math.PI * h, 1) + " cm²" : ""}</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>Aire latérale = périmètre de la base ${fx} hauteur</b>, pour tout prisme droit et tout cylindre. Aire totale : on ajoute les deux bases.</div>`
          : `<div class="small muted">Déroule jusqu'au bout${st.fini.size ? ", puis essaie l'autre solide" : ""}.</div>`);
      if (+rt.value !== st.t) rt.value = st.t; if (+rh.value !== h) rh.value = h;
    };
    const setT = (t) => { st.t = cl(Math.round(+t * 20) / 20, 0, 1); if (st.t >= 1) st.fini.add(st.m); draw(); };
    const setH = (h) => { st.h = cl(Math.round(+h), 2, 7); draw(); };
    const mode = (m) => { st.m = m; st.t = 0; presse(box, ".vz-m", m); draw(); };
    segOn(box, ".vz-m", mode); rt.addEventListener("input", () => setT(rt.value)); rh.addEventListener("input", () => setH(rh.value));
    Object.assign(ctl, { setT, setH, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { deroule });

  // ---------- L6-6. Triangle quelconque : la charnière (triaire : aire ½·a·b·sin γ ; sinlaw : c² = a² + b² − 2ab·cos γ) ----------
  // Deux côtés fixes a = 7 (CB, à plat) et b = 5 (CA) articulés en C ; l'élève ouvre l'angle γ (curseur ou poignée en A).
  // Mode Aire : la hauteur issue de A tombe sur la droite CB, h = b·sin γ ; aire = ½·a·h. Mode Côté : c² comparé à a² + b²,
  // l'écart est −2ab·cos γ (nul à 90° : Pythagore). Jamais 6 et 8 à 30°, 10 et 4, 6 et 6, 5 et 8, 3 et 4 (Devine et défis).
  const kashi = (box) => {
    const A7 = 7, B5 = 5, U = 19, C0 = [126, 176], Dg = Math.PI / 180;
    const st = { m: "aire", g: 60, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Deux côtés et l'angle entre eux suffisent : l'angle ouvre la charnière, il fixe la hauteur et le troisième côté.</p>
      ${modes("vz-m", "Ce qu'on calcule", [["aire", "Aire"], ["cote", "Côté c"]], "aire")}
      <svg class="fig vz-fig" viewBox="0 0 320 210" role="img" aria-label="triangle à charnière : côtés 7 et 5, angle gamma" style="touch-action:none"></svg>
      ${range("vz-g", "Angle γ (°)", 15, 165, 5, st.g)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-g input");
    const val = () => { const g = st.g * Dg, h = B5 * Math.sin(g), c2 = A7 * A7 + B5 * B5 - 2 * A7 * B5 * Math.cos(g); return { h, aire: 0.5 * A7 * h, c2, c: Math.sqrt(c2), corr: -2 * A7 * B5 * Math.cos(g) }; };
    const ctl = { st, kind: "kashi", val };
    const draw = () => {
      const g = st.g * Dg, v = val(), fx = FX(), C = C0, B = [C0[0] + A7 * U, C0[1]], A = [C0[0] + B5 * U * Math.cos(g), C0[1] - B5 * U * Math.sin(g)], H = [A[0], C0[1]];
      let gg = "";
      gg += L(Math.min(H[0], C[0]) - 10, C[1], B[0] + 8, C[1], "f-grid", 1);
      gg += `<polygon points="${P([A, B, C])}" class="vz-tri" style="fill:${OR};fill-opacity:${st.m === "aire" ? 0.25 : 0.1};stroke:none"/>`;
      // angle γ en C
      const ar = []; for (let k = 0; k <= 20; k++) { const t = (g * k) / 20; ar.push([C[0] + 22 * Math.cos(t), C[1] - 22 * Math.sin(t)]); }
      gg += `<polyline points="${P(ar)}" style="fill:none;stroke:${ROUGE};stroke-width:2"/>`;
      if (st.m === "aire") {
        gg += seg(A, H, VERT, 2.4, "5 3", "vz-h");
        if (Math.abs(st.g - 90) > 0.1) { const s = H[0] > C[0] ? -1 : 1; gg += `<polyline points="${P([[H[0] + s * 7, H[1]], [H[0] + s * 7, H[1] - 7], [H[0], H[1] - 7]])}" style="fill:none;stroke:var(--ink);stroke-width:1"/>`; }
        const gauche = st.g > 90, hx = gauche ? Math.max(A[0] - 6, 46) : A[0] + 9, hy = (A[1] + H[1]) / 2 + 1;
        gg += fond(gauche ? hx - 44 : hx - 3, hy - 11, 46, 14) + TC(hx, hy, "h ≈ " + nb(v.h, 1), 11, VERT, 800, gauche ? "end" : "start");
      } else gg += seg(A, B, ROUGE, 3, "", "vz-c") + fond((A[0] + B[0]) / 2 + 4, (A[1] + B[1]) / 2 - 18, 44, 14) + TC((A[0] + B[0]) / 2 + 8, (A[1] + B[1]) / 2 - 7, "c ≈ " + nb(v.c, 1), 11, ROUGE, 800, "start");
      gg += seg(C, B, BLEU, 3, "", "vz-a") + seg(C, A, ORF, 3, "", "vz-b");
      gg += TC((C[0] + B[0]) / 2, C[1] + 15, "a = 7", 11, BLEU, 800) + TC(C[0] - 6, C[1] + 15, "C", 12, "var(--ink)", 800) + TC(B[0] + 4, B[1] + 15, "B", 12, "var(--ink)", 800);
      const mb = [(C[0] + A[0]) / 2, (C[1] + A[1]) / 2], bd = st.m === "aire" && st.g > 90; gg += fond(bd ? mb[0] + 4 : mb[0] - 44, mb[1] - 12, 38, 14) + TC(bd ? mb[0] + 8 : mb[0] - 8, mb[1] - 1, "b = 5", 11, ORF, 800, bd ? "start" : "end");
      gg += TC(C[0] + 30 * Math.cos(g / 2), C[1] - 30 * Math.sin(g / 2) + 4, "γ", 12, ROUGE, 800) + poig("A", ...A) + TC(A[0], A[1] - 12, "A", 12, "var(--ink)", 800);
      svg.innerHTML = gg;
      st.vus.add(st.g < 90 ? "aigu" : st.g > 90 ? "obtus" : "droit");
      const fin = st.vus.size >= 3;
      out.innerHTML = (st.m === "aire"
        ? `<div>h = b ${fx} sin γ = 5 ${fx} sin ${st.g}° ≈ <b style="color:${VERT}">${nb(v.h, 2)}</b></div><div>Aire = ½ ${fx} a ${fx} h = ½ ${fx} 7 ${fx} 5 ${fx} sin ${st.g}° ≈ <b class="vz-v">${nb(v.aire, 2)}</b></div>`
        : `<div>a² + b² = 49 + 25 = 74 ; correction −2ab ${fx} cos γ = −70 ${fx} cos ${st.g}° ≈ <b>${nb(v.corr, 2)}</b></div><div>c² = 74 ${v.corr < -1e-9 ? "−" : "+"} ${nb(Math.abs(v.corr), 2)} ≈ <b class="vz-v">${nb(v.c2, 2)}</b>, c ≈ ${nb(v.c, 2)}</div>`)
        + (fin ? `<div class="small vz-fin">${st.m === "aire" ? `<b>Aire = ½ ${fx} a ${fx} b ${fx} sin γ</b> : la hauteur vaut b ${fx} sin γ. Elle est la plus grande à 90°, et γ et 180° − γ donnent la même aire.` : `<b>c² = a² + b² − 2ab ${fx} cos γ</b> : à 90°, cos γ = 0 et on retrouve Pythagore ; angle aigu, c² < a² + b² ; angle obtus, c² > a² + b².`}</div>`
          : `<div class="small muted">Ouvre la charnière : angle aigu, droit, obtus.</div>`);
      if (+rg.value !== st.g) rg.value = st.g;
    };
    const setG = (x) => { st.g = cl(Math.round(+x / 5) * 5, 15, 165); draw(); };
    const mode = (m) => { st.m = m; st.vus = new Set(); presse(box, ".vz-m", m); draw(); };
    segOn(box, ".vz-m", (m) => { st.m = m; st.vus = new Set(); draw(); }); rg.addEventListener("input", () => setG(rg.value));
    poignees(svg, (id, x, y) => setG((Math.atan2(C0[1] - y, x - C0[0]) * 180) / Math.PI));
    Object.assign(ctl, { setG, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { kashi });

  // ---------- L6-7. Bijection : la règle horizontale (bijection : 2e Collège) ----------
  // f(x) = (x³ − 12x) ÷ 4 ; l'élève promène une droite horizontale y = k (poignée à droite) et règle l'intervalle [m ; M]
  // (poignées sur l'axe des x, pas de 0,5). Points de rencontre comptés ; injective sur [m ; M] si aucune droite ne coupe
  // deux fois : c'est le cas si [m ; M] évite les deux bosses (−2 et 2). Jamais les paraboles des défis ni x² (Devine).
  const regleh = (box) => {
    const f = (x) => (x * x * x - 12 * x) / 4, X = (x) => 160 + x * 32, Y = (y) => 108 - y * 13;
    const st = { m: -4, M: 4, k: 1, inj: new Set() };
    box.innerHTML = `<p class="vz-sens">Une fonction est injective si chaque droite horizontale coupe la courbe au plus une fois : chaque image a un seul antécédent.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 216" role="img" aria-label="courbe et droite horizontale" style="touch-action:none"></svg>
      ${range("vz-k", "Droite horizontale y = k", -6, 6, 0.5, st.k)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rk = box.querySelector(".vz-k input");
    // racines de f(x) = k dans [m ; M] (dichotomie sur les trois branches monotones)
    const ant = (k) => { const r = [], br = [[-6, -2], [-2, 2], [2, 6]]; for (const [a, b] of br) { const lo = Math.max(a, st.m), hi = Math.min(b, st.M); if (lo > hi) continue; const ga = f(lo) - k, gb = f(hi) - k; if (ga * gb > 0) continue;
      let u = lo, v = hi; for (let i = 0; i < 60; i++) { const w = (u + v) / 2; if ((f(u) - k) * (f(w) - k) <= 0) v = w; else u = w; } const z = (u + v) / 2; if (!r.some((q) => Math.abs(q - z) < 1e-6)) r.push(z); } return r.sort((p, q) => p - q); };
    const injective = () => !(st.m < -2 && st.M > -2) && !(st.m < 2 && st.M > 2) && !(st.m < -2 && st.M > 2);
    const ctl = { st, kind: "regleh", f, ant, injective };
    const draw = () => {
      const R = ant(st.k), inj = injective();
      let g = "";
      for (let v = -4; v <= 4; v++) if (v) g += T(X(v), Y(0) + 12, nb(v), "middle", 9, "f-txt muted");
      g += L(X(-4.6), Y(0), X(4.6), Y(0), "f-line", 1.2) + L(X(0), Y(-7.6), X(0), Y(7.6), "f-line", 1.2);
      const pts = (a, b) => { const p = []; for (let x = a; x <= b + 1e-9; x += 0.05) p.push([X(x), Y(f(x))]); return P(p); };
      g += `<polyline points="${pts(-4.4, 4.4)}" style="fill:none;stroke:#c8d0d8;stroke-width:2"/>`;
      g += `<polyline points="${pts(st.m, st.M)}" class="vz-dom" style="fill:none;stroke:${BLEU};stroke-width:3"/>`;
      g += seg([X(st.m), Y(0)], [X(st.M), Y(0)], BLEU, 5, "", "vz-int");
      g += seg([X(-4.6), Y(st.k)], [X(4.6), Y(st.k)], R.length > 1 ? ROUGE : VERT, 2, "6 4", "vz-hz");
      for (const z of R) g += pt([X(z), Y(st.k)], 5, R.length > 1 ? ROUGE : VERT, "vz-pt");
      g += poig("m", X(st.m), Y(0)) + poig("M", X(st.M), Y(0)) + poig("k", 300, Y(st.k));
      g += TC(Math.min(Math.max(X(st.m), 10), 300), Y(0) + 26, "m", 11, BLEU, 800) + TC(Math.min(Math.max(X(st.M), 10), 300), Y(0) + 26, "M", 11, BLEU, 800);
      svg.innerHTML = g;
      if (inj) st.inj.add(st.m + ";" + st.M);
      const fin = st.inj.size >= 2;
      out.innerHTML = `<div>Sur [${nb(st.m)} ; ${nb(st.M)}], la droite y = ${nb(st.k)} coupe la courbe <b class="vz-v">${R.length}</b> fois${R.length > 1 ? " : deux nombres ont la même image" : ""}.</div>`
        + `<div>${inj ? `<b style="color:${VERT}">Injective sur [${nb(st.m)} ; ${nb(st.M)}]</b> : aucune droite ne coupe deux fois.` : `Pas injective sur [${nb(st.m)} ; ${nb(st.M)}] : une bosse de la courbe est dans l'intervalle.`}</div>`
        + (fin ? `<div class="small vz-fin"><b>Pour rendre une fonction injective, on restreint son ensemble de départ à un morceau où elle ne fait que monter ou que descendre.</b> Ici, les bosses sont en x = −2 et x = 2.</div>`
          : `<div class="small muted">Déplace m et M (sur l'axe) pour que plus aucune droite horizontale ne coupe deux fois.</div>`);
      if (+rk.value !== st.k) rk.value = st.k;
    };
    const setK = (k) => { st.k = cl(Math.round(+k * 2) / 2, -6, 6); draw(); };
    const setI = (id, x) => { x = Math.round(cl(+x, -4, 4) * 2) / 2; if (id === "m") st.m = Math.min(x, st.M - 0.5); else st.M = Math.max(x, st.m + 0.5); draw(); };
    rk.addEventListener("input", () => setK(rk.value));
    poignees(svg, (id, x, y) => (id === "k" ? setK((108 - y) / 13) : setI(id, (x - 160) / 32)));
    Object.assign(ctl, { setK, setI }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { regleh });

  // ---------- L6-8. Cercle et disque : le compas (cercle6 : 6e France) ----------
  // Centre O, rayon r (curseur). L'élève promène M (poignée) : distance OM lue sur un compas ; M devient vert sur le cercle
  // (OM = r), bleu dans le disque, gris dehors. Il plante des points à la distance r (bouton) : ils dessinent peu à peu le cercle.
  // Unités du quadrillage. Jamais 4 autour de 6, 3 à gauche de 8, ni le rayon 4,5 (Devine et défis).
  const compas = (box) => {
    const U = 20, O = [160, 110];
    const st = { r: 3, M: [5, 1], pts: [], vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Un cercle, c'est tous les points à la même distance du centre ; le disque, ce sont aussi les points plus proches.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 222" role="img" aria-label="cercle de centre O et point M" style="touch-action:none"></svg>
      ${range("vz-r", "Rayon r (carreaux)", 2, 5, 0.5, st.r)}
      <div class="seg" style="justify-content:center">${bouton("vz-plante", "📍 Planter un point à r de O")}</div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rr = box.querySelector(".vz-r input");
    const om = () => Math.hypot(st.M[0], st.M[1]);
    const ou = () => { const d = om(); return Math.abs(d - st.r) < 1e-9 ? "sur" : d < st.r ? "dans" : "hors"; };
    const ctl = { st, kind: "compas", om, ou };
    const draw = () => {
      const r = st.r, d = om(), w = ou(), Mp = [O[0] + st.M[0] * U, O[1] - st.M[1] * U];
      let g = "";
      for (let x = -7; x <= 7; x++) g += L(O[0] + x * U, 6, O[0] + x * U, 216, "f-grid", 0.5);
      for (let y = -5; y <= 5; y++) g += L(16, O[1] - y * U, 304, O[1] - y * U, "f-grid", 0.5);
      g += `<circle cx="${O[0]}" cy="${O[1]}" r="${r * U}" class="vz-disque" style="fill:${BLEU};fill-opacity:.1;stroke:${BLEU};stroke-width:2.4"/>`;
      for (const q of st.pts) g += pt([O[0] + q[0] * U, O[1] - q[1] * U], 4, VERT, "vz-plant");
      g += seg(O, Mp, w === "sur" ? VERT : w === "dans" ? BLEU : GRIS, 2.2, "5 3", "vz-om");
      g += pt(O, 4, "var(--ink)") + TC(O[0] - 9, O[1] + 15, "O", 12, "var(--ink)", 800) + poig("M", ...Mp);
      const lx = Math.min(Math.max(Mp[0] + (st.M[0] >= 0 ? 10 : -10), 14), 306);
      g += TC(lx, Math.min(Math.max(Mp[1] - 10, 14), 214), "M", 12, w === "sur" ? VERT : "var(--ink)", 800, st.M[0] >= 0 ? "start" : "end");
      svg.innerHTML = g;
      st.vus.add(w);
      const fin = st.vus.size >= 3 && st.pts.length >= 4;
      out.innerHTML = `<div>OM ≈ <b class="vz-v">${nb(d, 2)}</b> carreaux, r = ${nb(r)} : M est <b class="vz-ou">${w === "sur" ? "sur le cercle" : w === "dans" ? "dans le disque (à l'intérieur)" : "hors du disque"}</b></div>`
        + (fin ? `<div class="small vz-fin"><b>Le cercle de centre O et de rayon r : tous les points M tels que OM = r. Le disque : tous les points tels que OM ≤ r.</b> Les points plantés à r de O dessinent le cercle ; le diamètre mesure 2 ${FX()} r.</div>`
          : `<div class="small muted">Promène M : sur le cercle, dedans, dehors. Plante au moins 4 points à r de O.</div>`);
      if (+rr.value !== r) rr.value = r;
    };
    const setM = (x, y) => { // aimant : à moins de 0,2 carreau du cercle, M se pose sur le cercle ; sinon au dixième
      let X = +x, Y = +y; const d = Math.hypot(X, Y); if (Math.abs(d - st.r) < 0.2 && d > 0) { X = (X * st.r) / d; Y = (Y * st.r) / d; } else { X = Math.round(X * 10) / 10; Y = Math.round(Y * 10) / 10; }
      st.M = [cl(X, -7, 7), cl(Y, -5, 5)]; draw(); };
    const setR = (r) => { st.r = cl(Math.round(+r * 2) / 2, 2, 5); st.pts = []; setM(...st.M); };
    const plante = () => { const k = st.pts.length, a = ((37 + 71 * k) * Math.PI) / 180; st.pts.push([st.r * Math.cos(a), st.r * Math.sin(a)]); st.M = st.pts[k].slice(); draw(); };
    rr.addEventListener("input", () => setR(rr.value)); box.querySelector(".vz-plante").onclick = plante;
    poignees(svg, (id, x, y) => setM((x - O[0]) / U, (O[1] - y) / U));
    Object.assign(ctl, { setM, setR, plante }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { compas });

  // ---------- L6-9. Les trois hauteurs : trois bases, une seule aire (hauteurs5 : 5e France) ----------
  // Triangle ABC, BC = 9 fixe ; l'élève déplace A (poignée, nœuds du quadrillage) et choisit la base (BC, CA, AB). La hauteur
  // tombe perpendiculairement sur la droite qui porte la base (prolongée en pointillés si le pied est dehors : triangle obtus).
  // base × hauteur ÷ 2 donne toujours la même aire. Jamais BC = 8 et 5, AB = 10, ni 6 et 7 (Devine et défis).
  const hauteurs = (box) => {
    const U = 26, X0 = 34, Y0 = 186, B = [0, 0], C = [9, 0];
    const st = { A: [3, 4], b: "BC", vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Chaque côté peut servir de base : sa hauteur tombe à angle droit depuis le sommet opposé. Base × hauteur ÷ 2 donne toujours la même aire.</p>
      ${modes("vz-b", "Base", [["BC", "Base BC"], ["CA", "Base CA"], ["AB", "Base AB"]], "BC")}
      <svg class="fig vz-fig" viewBox="0 0 320 206" role="img" aria-label="triangle ABC et une de ses hauteurs" style="touch-action:none"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const S = (p) => [X0 + p[0] * U, Y0 - p[1] * U];
    const pied = (P0, Q, R) => { const ux = R[0] - Q[0], uy = R[1] - Q[1], t = ((P0[0] - Q[0]) * ux + (P0[1] - Q[1]) * uy) / (ux * ux + uy * uy); return { H: [Q[0] + t * ux, Q[1] + t * uy], t }; };
    const geo = () => { const A = st.A, T = { BC: [A, B, C], CA: [B, C, A], AB: [C, A, B] }[st.b], [S0, Q, R] = T, { H, t } = pied(S0, Q, R);
      return { S0, Q, R, H, t, base: Math.hypot(R[0] - Q[0], R[1] - Q[1]), h: Math.hypot(S0[0] - H[0], S0[1] - H[1]), aire: Math.abs((C[0] - B[0]) * (A[1] - B[1]) - (A[0] - B[0]) * (C[1] - B[1])) / 2 }; };
    const ctl = { st, kind: "hauteurs", geo };
    const draw = () => {
      const G = geo(), fx = FX(), A = st.A;
      let g = "";
      for (let x = 0; x <= 10; x++) g += L(S([x, 0])[0], S([0, -0.3])[1], S([x, 0])[0], S([0, 6.6])[1], "f-grid", 0.5);
      for (let y = 0; y <= 6; y++) g += L(S([-1, 0])[0], S([0, y])[1], S([10.6, 0])[0], S([0, y])[1], "f-grid", 0.5);
      g += `<polygon points="${P([S(A), S(B), S(C)])}" class="vz-tri" style="fill:${OR};fill-opacity:.22;stroke:var(--ink);stroke-width:1.6"/>`;
      // côté de base en bleu, prolongé si le pied tombe dehors
      g += seg(S(G.Q), S(G.R), BLEU, 3.4, "", "vz-base");
      if (G.t < 0) g += seg(S(G.H), S(G.Q), BLEU, 1.4, "4 3", "vz-prol"); if (G.t > 1) g += seg(S(G.R), S(G.H), BLEU, 1.4, "4 3", "vz-prol");
      g += seg(S(G.S0), S(G.H), VERT, 2.6, "", "vz-haut");
      // angle droit au pied
      const ux = (G.R[0] - G.Q[0]) / G.base, uy = (G.R[1] - G.Q[1]) / G.base, vx = (G.S0[0] - G.H[0]) / (G.h || 1), vy = (G.S0[1] - G.H[1]) / (G.h || 1), e = 0.28;
      if (G.h > 0.4) g += `<polyline class="vz-droit" points="${P([S([G.H[0] + e * ux, G.H[1] + e * uy]), S([G.H[0] + e * ux + e * vx, G.H[1] + e * uy + e * vy]), S([G.H[0] + e * vx, G.H[1] + e * vy])])}" style="fill:none;stroke:var(--ink);stroke-width:1"/>`;
      for (const [n, p, dx, dy] of [["B", B, -12, 14], ["C", C, 10, 14]]) g += TC(S(p)[0] + dx, S(p)[1] + dy, n, 12, "var(--ink)", 800);
      g += poig("A", ...S(A)) + TC(S(A)[0], Math.max(S(A)[1] - 12, 12), "A", 12, "var(--ink)", 800);
      svg.innerHTML = g;
      st.vus.add(st.b);
      const fin = st.vus.size >= 3;
      out.innerHTML = `<div>Base ${st.b} ≈ <b style="color:${BLEU}">${nb(G.base, 2)}</b>, hauteur ≈ <b style="color:${VERT}">${nb(G.h, 2)}</b> : ${nb(G.base, 2)} ${fx} ${nb(G.h, 2)} ÷ 2 ≈ <b class="vz-v">${nb((G.base * G.h) / 2, 2)}</b></div>`
        + (G.t < 0 || G.t > 1 ? `<div class="small">Le pied de la hauteur tombe hors du côté : on prolonge la base (triangle obtus).</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>Un triangle a trois hauteurs, une par côté ; base ${fx} hauteur ÷ 2 donne toujours la même aire</b> (ici ${nb(G.aire, 2)} carreaux).</div>`
          : `<div class="small muted">Change de base : l'aire change-t-elle ? Déplace A pour rendre le triangle obtus.</div>`);
    };
    const setA = (x, y) => { const X = Math.round(cl(+x, 0, 9)), Y = Math.round(cl(+y, 1, 6)); /* angle obtus possible en A seulement : les pieds restent dans le cadre */ st.A = [X, Y]; draw(); };
    const base = (b) => { st.b = b; presse(box, ".vz-b", b); draw(); };
    segOn(box, ".vz-b", (b) => { st.b = b; draw(); });
    poignees(svg, (id, x, y) => setA((x - X0) / U, (Y0 - y) / U));
    Object.assign(ctl, { setA, base }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { hauteurs });

  // ---------- L6-10. Diagramme circulaire : des parts de 360° (statfreq : 5e France, MP) ----------
  // Trois réponses (vélo, bus, à pied), effectifs réglables (curseurs) ; chaque secteur mesure fréquence × 360°. Le total
  // change, les angles suivent ; la somme fait toujours 360°. Départ 9, 6, 3 (sur 18) : jamais 10 sur 40, 30 % de 60, ni 72°.
  const camembert = (box) => {
    const NOMS = ["vélo", "bus", "à pied"], COL = [BLEU, OR, VERT], c = [96, 104], R = 78;
    const st = { n: [9, 6, 3], vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Dans un diagramme circulaire, chaque part est une fraction du tour : angle = fréquence ${FX()} 360°.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 208" role="img" aria-label="diagramme circulaire de trois réponses" style="touch-action:none"></svg>
      ${NOMS.map((n, i) => range("vz-n" + i, "Effectif « " + n + " »", 0, 20, 1, st.n[i])).join("")}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rs = NOMS.map((_, i) => box.querySelector(".vz-n" + i + " input"));
    const tot = () => st.n.reduce((a, b) => a + b, 0), ang = () => st.n.map((v) => (tot() ? (v / tot()) * 360 : 0));
    const ctl = { st, kind: "camembert", tot, ang };
    const draw = () => {
      const A = ang(), T = tot(), fx = FX();
      let g = "", a0 = -90;
      if (!T) g += `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" style="fill:none;stroke:${GRIS};stroke-dasharray:4 3"/>`;
      A.forEach((a, i) => {
        if (a <= 0) return;
        if (a >= 359.999) { g += `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" class="vz-sect" data-a="${a}" style="fill:${COL[i]};fill-opacity:.55;stroke:#fff;stroke-width:2"/>`; }
        else { const r0 = (a0 * Math.PI) / 180, r1 = ((a0 + a) * Math.PI) / 180, p0 = [c[0] + R * Math.cos(r0), c[1] + R * Math.sin(r0)], p1 = [c[0] + R * Math.cos(r1), c[1] + R * Math.sin(r1)];
          g += `<path class="vz-sect" data-a="${a}" d="M${c[0]},${c[1]} L${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${R},${R} 0 ${a > 180 ? 1 : 0} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} Z" style="fill:${COL[i]};fill-opacity:.55;stroke:#fff;stroke-width:2"/>`; }
        if (a >= 28) { const m = ((a0 + a / 2) * Math.PI) / 180; g += TC(c[0] + 0.62 * R * Math.cos(m), c[1] + 0.62 * R * Math.sin(m) + 4, nb(a, 1) + "°", 11, "var(--ink)", 800); }
        a0 += a;
      });
      // légende
      NOMS.forEach((n, i) => { g += `<rect x="196" y="${40 + i * 30}" width="14" height="14" rx="3" style="fill:${COL[i]};fill-opacity:.55"/>` + TC(216, 52 + i * 30, n + " : " + st.n[i], 11.5, "var(--ink)", 700, "start"); });
      g += TC(196, 150, "total : " + T, 11.5, "var(--ink)", 800, "start");
      svg.innerHTML = g;
      if (T) st.vus.add(st.n.join(","));
      const fin = st.vus.size >= 3;
      out.innerHTML = T ? NOMS.map((n, i) => `<div>${n} : ${st.n[i]} ÷ ${T} ${fx} 360° = <b class="vz-a${i}">${nb(A[i], 1)}°</b></div>`).join("") + `<div>Somme : <b class="vz-v">${nb(A.reduce((a, b) => a + b, 0), 1)}°</b></div>`
        + (fin ? `<div class="small vz-fin"><b>Angle d'un secteur = effectif ÷ total ${fx} 360° = fréquence ${fx} 360°.</b> Les fréquences font 1 (100 %), les angles 360°.</div>` : `<div class="small muted">Change les effectifs : les angles suivent, la somme reste 360°.</div>`)
        : `<div>Aucune réponse : pas de diagramme.</div>`;
      rs.forEach((r, i) => { if (+r.value !== st.n[i]) r.value = st.n[i]; });
    };
    const setN = (i, v) => { st.n[i] = cl(Math.round(+v), 0, 20); draw(); };
    rs.forEach((r, i) => r.addEventListener("input", () => setN(i, r.value)));
    Object.assign(ctl, { setN }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { camembert });
})();

// ---------- 06.12 soir (/app, lot 7 : « d'autres visus », en autonomie) : sept idées vérifiées contre les liens existants
// (tools/visualisations.md, lot 7). Mêmes règles : l'élève MANIPULE ; une phrase-titre ; aucune règle CSS ; jamais les valeurs
// du Devine ni des défis de la leçon au départ ; textes par profil (× en France, · en Suisse).
(() => {
  const { nb } = VISU._h;
  const { cl, range, modes, segOn, presse, TC, poignees, poig, OR, BLEU, ROUGE, VERT } = VISU._h4;
  const fr = () => typeof state !== "undefined" && !!state && !!state.profile && state.profile.system === "FR";
  const FX = () => (fr() ? "×" : "·");
  const GRIS = "#8e9aa6", ORF = "#a06d00";
  const bouton = (cls, t) => `<button type="button" class="btn-ghost small ${cls}">${t}</button>`;
  const seg = (p, q, col, w, dash, cls = "") => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"${cls ? ` class="${cls}"` : ""} style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? `;stroke-dasharray:${dash}` : ""}"/>`;
  const pt = (p, r, col, cls = "") => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"${cls ? ` class="${cls}"` : ""} style="fill:${col}"/>`;
  const rad = (d) => (d * Math.PI) / 180, norm = (d) => ((d % 360) + 360) % 360;

  // ---------- L7-1. Angle inscrit et angle au centre (angles : 11e CO, Collège ; pas en France, hors programme) ----------
  // A, B et M sur le cercle (poignées, degré entier) ; l'angle au centre est celui de l'arc AB qui ne contient pas M. M promené :
  // l'angle en M ne change pas ; M passé sur l'autre arc : il intercepte l'autre arc. Départ 110° / 55° : jamais 38/76, 130/65,
  // 100/50 ni 35/70 (défis et leçon).
  const inscrit = (box) => {
    const O = [160, 110], R = 84, Pc = (t) => [O[0] + R * Math.cos(rad(t)), O[1] - R * Math.sin(rad(t))];
    const st = { a: 215, b: 325, m: 90, vus: new Set(), ab: 0 };
    box.innerHTML = `<p class="vz-sens">Promène M sur le cercle : l'angle inscrit en M ne bouge pas, et il vaut toujours la moitié de l'angle au centre.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 220" role="img" aria-label="cercle de centre O, angle au centre AOB et angle inscrit AMB" style="touch-action:none"></svg>
      ${range("vz-m", "Promène M sur le cercle", 0, 359, 1, st.m)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rm = box.querySelector(".vz-m input");
    const geo = () => { const ab = norm(st.b - st.a), mIn = norm(st.m - st.a) < ab, cen = mIn ? 360 - ab : ab; return { cen, ins: cen / 2, mIn, de: mIn ? st.b : st.a }; };
    const ctl = { st, kind: "inscrit", geo, Pc, O, R };
    let cote = null;
    const draw = () => {
      const G = geo(), A = Pc(st.a), B = Pc(st.b), M = Pc(st.m), mil = norm(G.de + G.cen / 2), Mi = Pc(mil);
      let g = "";
      // arc intercepté (épais, doré) et secteur de l'angle au centre
      const arc = (r, t0, dt) => { const n = Math.max(2, Math.ceil(dt / 4)), p = []; for (let i = 0; i <= n; i++) { const t = rad(t0 + (dt * i) / n); p.push((O[0] + r * Math.cos(t)).toFixed(1) + "," + (O[1] - r * Math.sin(t)).toFixed(1)); } return p.join(" "); };
      g += `<polygon class="vz-sect" points="${O[0]},${O[1]} ${arc(26, G.de, G.cen)}" style="fill:${OR};fill-opacity:.22;stroke:none"/>`;
      g += `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" style="fill:none;stroke:var(--ink-soft);stroke-width:1.6"/>`;
      g += `<polyline class="vz-arc" points="${arc(R, G.de, G.cen)}" style="fill:none;stroke:${OR};stroke-width:5;stroke-linecap:round;opacity:.8"/>`;
      g += seg(O, A, OR, 2.2, "", "vz-oa") + seg(O, B, OR, 2.2, "", "vz-ob") + seg(M, A, BLEU, 2.4, "", "vz-ma") + seg(M, B, BLEU, 2.4, "", "vz-mb");
      // petit arc de l'angle en M
      const am = Math.atan2(-(A[1] - M[1]), A[0] - M[0]), bm = Math.atan2(-(B[1] - M[1]), B[0] - M[0]);
      let d0 = am, dd = bm - am; while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI;
      const pm = []; for (let i = 0; i <= 12; i++) { const t = d0 + (dd * i) / 12; pm.push((M[0] + 17 * Math.cos(t)).toFixed(1) + "," + (M[1] - 17 * Math.sin(t)).toFixed(1)); }
      g += `<polyline points="${pm.join(" ")}" style="fill:none;stroke:${BLEU};stroke-width:2"/>`;
      // étiquettes : A, B, M à l'extérieur ; O à l'opposé de l'angle au centre ; valeurs le long des bissectrices
      const lab = (t, s, col) => { const p = [O[0] + (R + 13) * Math.cos(rad(t)), O[1] - (R + 13) * Math.sin(rad(t)) + 4]; return TC(p[0], p[1], s, 12, col, 800); };
      g += lab(st.a, "A", "var(--ink)") + lab(st.b, "B", "var(--ink)") + lab(st.m, "M", BLEU);
      const u = [Math.cos(rad(mil)), -Math.sin(rad(mil))];
      g += pt(O, 3.5, "var(--ink)") + TC(O[0] - 15 * u[0], O[1] - 15 * u[1] + 4, "O", 11, "var(--ink)", 800);
      g += TC(O[0] + 42 * u[0], O[1] + 42 * u[1] + 4, nb(G.cen, 0) + "°", 11.5, ORF, 800);
      const v = [Mi[0] - M[0], Mi[1] - M[1]], nv = Math.hypot(...v) || 1;
      g += TC(M[0] + (34 * v[0]) / nv, M[1] + (34 * v[1]) / nv + 4, nb(G.ins, 1) + "°", 11.5, BLEU, 800);
      g += poig("A", ...A) + poig("B", ...B) + poig("M", ...M);
      svg.innerHTML = g;
      const fin = st.vus.size >= 3 && st.ab > 0;
      out.innerHTML = `<div>Angle inscrit AMB = <b class="vz-v" style="color:${BLEU}">${nb(G.ins, 1)}°</b> ; angle au centre AOB = <b class="vz-c">${nb(G.cen, 0)}°</b> ; ${nb(G.cen, 0)} ÷ 2 = ${nb(G.ins, 1)}</div>`
        + (cote !== null && cote !== G.mIn ? `<div class="small">M est passé sur l'autre arc : il « regarde » maintenant l'autre arc AB.</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>L'angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc.</b> Tant que M reste sur le même arc, l'angle en M ne change pas : tous les angles inscrits qui interceptent le même arc sont égaux.</div>`
          : `<div class="small muted">${st.vus.size < 3 ? "Promène M le long du cercle : l'angle en M change-t-il ?" : "Déplace maintenant A ou B : les deux angles changent ensemble."}</div>`);
      cote = G.mIn;
      if (+rm.value !== st.m) rm.value = st.m;
    };
    const loin = (t, u) => Math.min(norm(t - u), norm(u - t)) >= 14;
    const setM = (t) => { t = norm(Math.round(+t)); if (!loin(t, st.a) || !loin(t, st.b)) return; st.m = t; const G = geo(); st.vus.add(st.a + "," + st.b + "," + G.mIn + "," + t); draw(); };
    const setAB = (k, t) => { t = norm(Math.round(+t)); const o = k === "a" ? st.b : st.a; if (!loin(t, o) || Math.min(norm(t - o), norm(o - t)) < 24 || !loin(t, st.m)) return; st[k] = t; st.ab++; draw(); };
    rm.addEventListener("input", () => setM(rm.value));
    poignees(svg, (id, x, y) => { const t = (Math.atan2(O[1] - y, x - O[0]) * 180) / Math.PI; if (id === "M") setM(t); else setAB(id === "A" ? "a" : "b", t); });
    Object.assign(ctl, { setM, setAB }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { inscrit });

  // ---------- L7-2. Diviseurs : ranger n carrés en rectangles (premiers : 9e CO, 4e France ; après le pommier) ----------
  // n de 2 à 36 (départ 20), nombre de rangées r : rangées pleines → r et n ÷ r sont des diviseurs ; sinon il manque des carrés
  // (en pointillés). Un nombre premier : une seule rangée. Jamais 84, 90 ni 91 (défis, Devine), ni 12 ou 18 (défis de multdiv).
  const diviseurs = (box) => {
    const st = { n: 20, r: 3, trouv: {}, fini: new Set() };
    box.innerHTML = `<p class="vz-sens">Un diviseur de n, c'est un nombre de rangées qui tombe juste quand on range n carrés en rectangle.</p>
      ${range("vz-n", "Nombre de carrés n", 2, 36, 1, st.n)}${range("vz-r", "Nombre de rangées", 1, 36, 1, st.r)}
      <svg class="fig vz-fig" viewBox="0 0 320 170" role="img" aria-label="carrés rangés en rangées"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rn = box.querySelector(".vz-n input"), rr = box.querySelector(".vz-r input");
    const divs = (n) => { const d = []; for (let k = 1; k <= n; k++) if (n % k === 0) d.push(k); return d; };
    const paires = (n) => divs(n).filter((d) => d * d <= n).map((d) => [d, n / d]);
    const ctl = { st, kind: "diviseurs", divs, paires };
    const draw = () => {
      const { n, r } = st, c = Math.ceil(n / r), plein = n % r === 0, sz = Math.min(24, 300 / c, 160 / r), x0 = (320 - c * sz) / 2, y0 = (170 - r * sz) / 2, fx = FX();
      let g = "";
      for (let k = 0; k < r * c; k++) { const i = Math.floor(k / c), j = k % c, x = x0 + j * sz + 1, y = y0 + i * sz + 1;
        g += k < n ? `<rect class="vz-sq" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(sz - 2).toFixed(1)}" height="${(sz - 2).toFixed(1)}" rx="2" style="fill:${plein ? VERT : BLEU};fill-opacity:.55"/>`
          : `<rect class="vz-trou" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(sz - 2).toFixed(1)}" height="${(sz - 2).toFixed(1)}" rx="2" style="fill:none;stroke:${ROUGE};stroke-width:1.5;stroke-dasharray:3 2"/>`; }
      svg.innerHTML = g;
      if (plein) { const t = st.trouv[n] || (st.trouv[n] = new Set()); t.add(Math.min(r, n / r)); }
      const P = paires(n), T = st.trouv[n] || new Set(), tout = P.every(([a]) => T.has(a)), prem = P.length === 1;
      if (tout) st.fini.add(prem ? "p" : "c");
      const liste = P.filter(([a]) => T.has(a)).map(([a, b]) => `<b>${a} ${fx} ${b}</b>`).join(", ");
      const fin = st.fini.has("p") && st.fini.has("c");
      out.innerHTML = (plein ? `<div>${r} ${r > 1 ? "rangées" : "rangée"} de ${n / r} : <b class="vz-v">${n} = ${r} ${fx} ${n / r}</b> ✓</div>`
          : `<div>${r} rangées : la dernière n'est pas pleine, il manque <b class="vz-v">${r * c - n}</b> ${r * c - n > 1 ? "carrés" : "carré"} ; ${r} ne divise pas ${n}.</div>`)
        + `<div class="small">Rectangles trouvés pour ${n} : ${liste || "aucun pour l'instant"}${tout ? ` <b class="vz-tout">✓ Tous trouvés. ${prem ? `${n} est premier : une seule rangée possible.` : `${n} a ${divs(n).length} diviseurs : ${divs(n).join(", ")}.`}</b>` : ""}</div>`
        + (fin ? `<div class="small vz-fin"><b>Un nombre premier n'a que deux diviseurs, 1 et lui-même : on ne peut le ranger qu'en une seule rangée.</b> Les autres se rangent en plusieurs rectangles ; chaque rectangle donne deux diviseurs.</div>`
          : `<div class="small muted">Trouve tous les rectangles d'un nombre, puis cherche un nombre qui ne se range qu'en une rangée.</div>`);
      if (+rn.value !== n) rn.value = n; rr.max = n; if (+rr.value !== r) rr.value = r;
    };
    const setN = (v) => { st.n = cl(Math.round(+v), 2, 36); st.r = cl(st.r, 1, st.n); draw(); };
    const setR = (v) => { st.r = cl(Math.round(+v), 1, st.n); draw(); };
    rn.addEventListener("input", () => setN(rn.value)); rr.addEventListener("input", () => setR(rr.value));
    Object.assign(ctl, { setN, setR }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { diviseurs });

  // ---------- L7-3. Ensembles de nombres : ranger chaque nombre dans le plus petit ensemble (ensco : 9e CO) ----------
  // Cases emboîtées ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ; on touche un nombre puis une case (dans la figure ou par les boutons). Trop petit : « il n'y est
  // pas » ; trop grand : « il y est, mais ce n'est pas le plus petit ». Jamais −7, 12/4, 2,5, 0, −9/3, 2/3 ni 5/11 (défis, Devine).
  const ensembles = (box) => {
    const NB = [["7", 0, "7 est un entier positif"], ["−4", 1, "−4 est un entier, mais négatif"], ["½", 2, "½ = 0,5 n'est pas entier, mais c'est un quotient d'entiers (1 ÷ 2)"],
      ["0,25", 2, "0,25 = 25 ÷ 100 = ¼ : un quotient d'entiers"], ["√2", 3, "√2 = 1,41421356… : ses décimales ne s'arrêtent pas et ne se répètent pas"],
      ["π", 3, "π = 3,14159265… : ses décimales ne s'arrêtent pas et ne se répètent pas"], ["√9", 0, "√9 = 3 : un entier positif"], ["0,333…", 2, "0,333… = ⅓ : une écriture périodique, donc un quotient d'entiers"]];
    const Z = [["ℕ", "naturels"], ["ℤ", "relatifs"], ["ℚ", "rationnels"], ["ℝ", "réels"]];
    const RC = [[52, 124, 216, 92], [36, 86, 248, 142], [20, 48, 280, 192], [4, 4, 312, 248]], COL = [VERT, BLEU, OR, ROUGE];
    const st = { sel: null, pl: {}, msg: "" };
    box.innerHTML = `<p class="vz-sens">Chaque ensemble contient le précédent : ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Range chaque nombre dans le plus petit qui le contient.</p>
      <div class="seg vz-pool" role="group" aria-label="nombres à ranger">${NB.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="false">${x[0]}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 256" role="img" aria-label="ensembles emboîtés N, Z, Q, R"></svg>
      <div class="seg vz-zones" role="group" aria-label="ranger dans">${Z.map((z, k) => `<button type="button" data-z="${k}">${z[0]} ${z[1]}</button>`).join("")}</div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const ctl = { st, kind: "ensembles", NB };
    const draw = () => {
      let g = "";
      for (let k = 3; k >= 0; k--) { const [x, y, w, h] = RC[k]; g += `<rect data-z="${k}" class="vz-zone" x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:${COL[k]};fill-opacity:.09;stroke:${COL[k]};stroke-width:2;cursor:pointer"/>`
        + TC(x + 10, y + 22, Z[k][0], 17, COL[k], 800, "start") + TC(x + 28, y + 21, Z[k][1], 10.5, "var(--ink-soft)", 700, "start"); }
      for (let k = 0; k < 4; k++) { const [x, y] = RC[k], L2 = NB.map((n, i) => i).filter((i) => st.pl[i] === k);
        L2.forEach((i, j) => { const cx = x + 112 + (j % 3) * 50, cy = y + 16 + Math.floor(j / 3) * 30 + (k === 0 ? 10 : 0);
          g += `<g class="vz-pose" data-i="${i}" style="pointer-events:none"><rect x="${cx - 22}" y="${cy - 11}" width="44" height="22" rx="11" style="fill:#fff;stroke:${COL[k]};stroke-width:1.6"/>${TC(cx, cy + 4.5, NB[i][0], 12, "var(--ink)", 800)}</g>`; }); }
      svg.innerHTML = g;
      box.querySelectorAll(".vz-pool button").forEach((b) => { const i = +b.dataset.i; b.style.display = st.pl[i] !== undefined ? "none" : ""; b.setAttribute("aria-pressed", String(st.sel === i)); });
      const fin = Object.keys(st.pl).length === NB.length;
      out.innerHTML = (st.msg ? `<div class="vz-msg">${st.msg}</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ : un nombre de ℕ est aussi dans ℤ, ℚ et ℝ.</b> On simplifie d'abord (√9 = 3), puis on le range dans le plus petit ensemble : entier positif → ℕ, entier négatif → ℤ, quotient d'entiers (décimal ou périodique) → ℚ, sinon (√2, π) → ℝ.</div>`
          : `<div class="small muted">${st.sel === null ? "Touche un nombre, puis la case où il va." : "Touche maintenant la case (ℕ, ℤ, ℚ ou ℝ) pour " + NB[st.sel][0] + "."}</div>`);
    };
    const pick = (i) => { st.sel = st.pl[i] === undefined ? i : null; st.msg = ""; draw(); };
    const pose = (k) => {
      if (st.sel === null) { st.msg = "Touche d'abord un nombre."; draw(); return null; }
      const [t, s, why] = NB[st.sel];
      if (k === s) { st.pl[st.sel] = k; st.msg = `✓ ${t} va dans ${Z[k][0]} : ${why}.`; st.sel = null; }
      else if (k < s) st.msg = `Non : ${why} ; ${t} n'est pas dans ${Z[k][0]}.`;
      else st.msg = `${t} est bien dans ${Z[k][0]}, mais ce n'est pas le plus petit ensemble : ${why}.`;
      draw(); return k === s;
    };
    box.querySelectorAll(".vz-pool button").forEach((b) => (b.onclick = () => pick(+b.dataset.i)));
    box.querySelectorAll(".vz-zones button").forEach((b) => (b.onclick = () => pose(+b.dataset.z)));
    svg.addEventListener("click", (e) => { const z = e.target.closest && e.target.closest("[data-z]"); if (z) pose(+z.dataset.z); });
    Object.assign(ctl, { pick, pose }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { ensembles });

  // ---------- L7-4. Compléter le carré : x² + bx en tuiles (f2formes : 1re Collège, 1re France ; après la parabole) ----------
  // Trois étapes : le carré x² et le rectangle b · x ; le rectangle coupé en deux (b/2 · x à droite et en dessous) ; le coin manquant
  // (b/2)² complète le carré (x + b/2)². b = 2, 4 ou 10, jamais −8 ni 6 (défis : x² − 8x + 20, x² + 6x + 5). x réglable : la règle
  // ne dépend pas de x (vérification numérique).
  const carre = (box) => {
    const st = { b: 4, x: 3, e: 1, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Pour écrire x² + bx comme un carré, on coupe le rectangle en deux et on ajoute le coin qui manque.</p>
      ${modes("vz-b", "coefficient b", [["2", "x² + 2x"], ["4", "x² + 4x"], ["10", "x² + 10x"]], "4")}
      <svg class="fig vz-fig" viewBox="0 0 320 210" role="img" aria-label="tuiles : carré x², rectangles et coin"></svg>
      ${modes("vz-e", "étape", [["1", "1. Tuiles"], ["2", "2. Couper en deux"], ["3", "3. Compléter"]], "1")}
      ${range("vz-x", "Longueur x", 2, 6, 0.5, st.x)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x input");
    const ctl = { st, kind: "carre" };
    const draw = () => {
      const cx = (k) => (k === 1 ? "x" : nb(k) + "x");
      const { b, x, e } = st, h = b / 2, u = Math.min(270 / (x + b), 170 / (x + h)), X0 = 30, Y0 = 24, fx = FX(), xp = x * u;
      const rc = (cls, x0, y0, w, hh, col, lab) => `<rect class="${cls}" data-w="${(w / u).toFixed(4)}" data-h="${(hh / u).toFixed(4)}" x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" style="fill:${col};fill-opacity:.35;stroke:${col};stroke-width:1.8"/>`
        + (lab ? TC(x0 + w / 2, y0 + hh / 2 + 4.5, lab, w < 40 || hh < 26 ? 10.5 : 13, "var(--ink)", 800) : "");
      let g = rc("vz-x2", X0, Y0, xp, xp, BLEU, "x²") + TC(X0 + xp / 2, Y0 - 7, "x", 12, BLEU, 800) + TC(X0 - 8, Y0 + xp / 2 + 4, "x", 12, BLEU, 800);
      if (e === 1) g += rc("vz-bx", X0 + xp, Y0, b * u, xp, OR, b + "x") + TC(X0 + xp + (b * u) / 2, Y0 - 7, nb(b), 12, ORF, 800);
      else {
        g += rc("vz-hx", X0 + xp, Y0, h * u, xp, OR, cx(h)) + rc("vz-hx", X0, Y0 + xp, xp, h * u, OR, cx(h));
        g += TC(X0 + xp + (h * u) / 2, Y0 - 7, nb(h), 12, ORF, 800) + TC(X0 - 8, Y0 + xp + (h * u) / 2 + 4, nb(h), 12, ORF, 800);
        if (e === 3) g += rc("vz-coin", X0 + xp, Y0 + xp, h * u, h * u, VERT, nb(h * h))
          + `<rect x="${X0}" y="${Y0}" width="${((x + h) * u).toFixed(1)}" height="${((x + h) * u).toFixed(1)}" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4"/>`
          + TC(X0 + (x + h) * u + 8, Y0 + ((x + h) * u) / 2 + 4, "x + " + nb(h), 12, "var(--ink)", 800, "start");
        else g += `<rect x="${(X0 + xp + 1).toFixed(1)}" y="${(Y0 + xp + 1).toFixed(1)}" width="${(h * u - 2).toFixed(1)}" height="${(h * u - 2).toFixed(1)}" style="fill:none;stroke:${GRIS};stroke-width:1.5;stroke-dasharray:4 3"/>` + TC(X0 + xp + (h * u) / 2, Y0 + xp + (h * u) / 2 + 5, "?", 14, GRIS, 800);
      }
      svg.innerHTML = g;
      if (e === 3) st.vus.add(b);
      const c = h * h, v = x * x + b * x;
      out.innerHTML = (e === 1 ? `<div>x² + ${b}x : un carré <b style="color:${BLEU}">x²</b> et un rectangle <b style="color:${ORF}">${b} ${fx} x</b>. Ce n'est pas un carré.</div>`
        : e === 2 ? `<div>On coupe le rectangle en deux : <b style="color:${ORF}">${cx(h)} + ${cx(h)} = ${b}x</b>, un morceau à droite, un en dessous. Il manque un coin pour faire un carré.</div>`
        : `<div>Le coin manquant : <b class="vz-v" style="color:${VERT}">${nb(h)} ${fx} ${nb(h)} = ${nb(c)}</b>. Donc <b>x² + ${b}x + ${nb(c)} = (x + ${nb(h)})²</b>, et <b class="vz-canon">x² + ${b}x = (x + ${nb(h)})² − ${nb(c)}</b>.</div>`
          + `<div class="small">Avec x = ${nb(x)} : ${nb(x * x)} + ${nb(b * x)} = ${nb(v)} et (${nb(x)} + ${nb(h)})² − ${nb(c)} = ${nb((x + h) ** 2)} − ${nb(c)} = <b class="vz-verif">${nb((x + h) ** 2 - c)}</b>.</div>`)
        + (st.vus.size >= 2 ? `<div class="small vz-fin"><b>Compléter le carré : x² + bx = (x + b/2)² − (b/2)².</b> On prend la moitié de b, on l'élève au carré et on la retire. C'est ainsi qu'on passe à la forme canonique et qu'on lit le sommet.</div>`
          : `<div class="small muted">${e < 3 ? "Passe à l'étape suivante." : "Essaie un autre b : la moitié de b, au carré, donne toujours le coin."}</div>`);
      if (+rx.value !== x) rx.value = x;
    };
    const setB = (b) => { st.b = [2, 4, 10].includes(+b) ? +b : 4; presse(box, ".vz-b", st.b); draw(); };
    const etape = (k) => { st.e = cl(Math.round(+k), 1, 3); presse(box, ".vz-e", st.e); draw(); };
    const setX = (v) => { st.x = cl(Math.round(+v * 2) / 2, 2, 6); draw(); };
    segOn(box, ".vz-b", (m) => setB(m)); segOn(box, ".vz-e", (m) => etape(m)); rx.addEventListener("input", () => setX(rx.value));
    Object.assign(ctl, { setB, etape, setX }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { carre });

  // ---------- L7-5. Le cône déroulé : un secteur de disque (volcone : 11e CO ; après la pyramide et Archimède) ----------
  // r (rayon de la base) et g (génératrice) réglables, g > r ; même échelle pour le cône et le secteur. L'arc du secteur = le périmètre
  // de la base : angle = 360° · r ÷ g, aire latérale = π · r · g. Départ r = 2, g = 6 (120°) : jamais r = 3, h = 4 (leçon).
  const cone = (box) => {
    const U = 8.5, C0 = [222, 112], st = { r: 2, g: 6, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Déroulé, un cône devient une part de disque : son arc a la longueur du tour de la base.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 200" role="img" aria-label="cône et son patron : un secteur de disque"></svg>
      ${range("vz-r", "Rayon de la base r", 1, 5, 0.5, st.r)}${range("vz-g", "Génératrice g", 2, 10, 0.5, st.g)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rr = box.querySelector(".vz-r input"), rg = box.querySelector(".vz-g input");
    const theta = () => (360 * st.r) / st.g;
    const ctl = { st, kind: "cone", theta, U, C0 };
    const draw = () => {
      const { r, g } = st, h = Math.sqrt(g * g - r * r), th = theta(), fx = FX(), R = g * U;
      const A = [64, 186 - h * U - r * U * 0.3 - 6], B = [64, A[1] + h * U];
      let s = `<ellipse cx="${B[0]}" cy="${B[1].toFixed(1)}" rx="${(r * U).toFixed(1)}" ry="${(r * U * 0.3).toFixed(1)}" style="fill:${OR};fill-opacity:.25;stroke:${ORF};stroke-width:2"/>`;
      s += seg(A, [B[0] - r * U, B[1]], BLEU, 2.2) + seg(A, [B[0] + r * U, B[1]], BLEU, 2.2, "", "vz-gc") + seg(A, B, GRIS, 1.2, "4 3") + seg(B, [B[0] + r * U, B[1]], ORF, 2, "", "vz-rc");
      s += TC(B[0] + (r * U) / 2, B[1] - 5, "r", 12, ORF, 800) + TC(A[0] + (r * U) / 2 + 10, (A[1] + B[1]) / 2, "g", 12, BLEU, 800, "start");
      // secteur : symétrique autour de la verticale, ouvert vers le haut
      const a0 = -90 - th / 2, pts = [], n = Math.max(6, Math.ceil(th / 4));
      for (let i = 0; i <= n; i++) { const t = rad(a0 + (th * i) / n); pts.push([C0[0] + R * Math.cos(t), C0[1] + R * Math.sin(t)]); }
      s += `<circle cx="${C0[0]}" cy="${C0[1]}" r="${R.toFixed(1)}" style="fill:none;stroke:${GRIS};stroke-width:1.2;stroke-dasharray:4 4"/>`;
      s += `<path class="vz-sect" data-th="${th}" d="M${C0[0]},${C0[1]} L${pts.map((p) => p[0].toFixed(2) + "," + p[1].toFixed(2)).join(" L")} Z" style="fill:${BLEU};fill-opacity:.18;stroke:${BLEU};stroke-width:2"/>`;
      s += `<polyline class="vz-arc" points="${pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")}" style="fill:none;stroke:${ORF};stroke-width:3.5"/>`;
      const e0 = [Math.cos(rad(a0)), Math.sin(rad(a0))], gm = [C0[0] + (R / 2) * e0[0] + 11 * e0[1], C0[1] + (R / 2) * e0[1] - 11 * e0[0] + 4];
      s += TC(gm[0], gm[1], "g", 12, BLEU, 800) + TC(C0[0], C0[1] - R - 8, nb(th, 1) + "°", 11.5, "var(--ink)", 800);
      svg.innerHTML = s;
      st.vus.add(r + "," + g);
      const fin = st.vus.size >= 4;
      out.innerHTML = `<div>Arc du secteur = tour de la base : <b style="color:${ORF}">2π ${fx} ${nb(r)} ≈ ${nb(2 * Math.PI * r, 2)}</b> ; tour complet du disque de rayon g : 2π ${fx} ${nb(g)} ≈ ${nb(2 * Math.PI * g, 2)}</div>`
        + `<div>Angle : 360° ${fx} ${nb(r)} ÷ ${nb(g)} = <b class="vz-v">${nb(th, 1)}°</b> ; aire latérale : π ${fx} ${nb(r)} ${fx} ${nb(g)} = <b class="vz-al">${nb(r * g, 2)}π</b> ≈ ${nb(Math.PI * r * g, 1)}</div>`
        + (fin ? `<div class="small vz-fin"><b>Le patron d'un cône : un disque pour la base et un secteur de rayon g dont l'arc mesure 2πr.</b> La part du disque est r ÷ g : angle 360° ${fx} r ÷ g, aire latérale (r ÷ g) ${fx} πg² = πrg. Plus g est grand, plus le cône est pointu et le secteur étroit.</div>`
          : `<div class="small muted">Change r et g : quand l'angle atteint-il 180° ? Et si g est à peine plus grand que r ?</div>`);
      if (+rr.value !== r) rr.value = r; if (+rg.value !== g) rg.value = g;
    };
    const setR = (v) => { st.r = cl(Math.round(+v * 2) / 2, 1, 5); if (st.g < st.r + 0.5) st.g = st.r + 0.5; draw(); };
    const setG = (v) => { st.g = cl(Math.round(+v * 2) / 2, Math.max(2, st.r + 0.5), 10); draw(); };
    rr.addEventListener("input", () => setR(rr.value)); rg.addEventListener("input", () => setG(rg.value));
    Object.assign(ctl, { setR, setG }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { cone });

  // ---------- L7-6. Trigonométrie : agrandir le triangle, les rapports restent (trigo : 1re Collège, MP ; après l'échelle) ----------
  // Angle α fixe (35°, 50° ou 65° : jamais 30°, 45° ni cos α = 0,6 des défis), hypoténuse de 2 à 10 : les côtés changent, les
  // rapports opp ÷ hyp, adj ÷ hyp, opp ÷ adj restent ; les triangles déjà vus restent dessinés (agrandissements de sommet A).
  const trigsim = (box) => {
    const U = 16, A = [34, 178], st = { a: 35, k: 4, vus: {} };
    box.innerHTML = `<p class="vz-sens">Pour un même angle, un grand ou un petit triangle rectangle a les mêmes rapports de côtés : ce sont sin, cos et tan.</p>
      ${modes("vz-a", "angle", [["35", "α = 35°"], ["50", "α = 50°"], ["65", "α = 65°"]], "35")}
      <svg class="fig vz-fig" viewBox="0 0 320 196" role="img" aria-label="triangles rectangles semblables d'angle alpha"></svg>
      ${range("vz-k", "Agrandir : hypoténuse", 2, 10, 1, st.k)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rk = box.querySelector(".vz-k input");
    const cotes = (k = st.k) => ({ hyp: k, opp: k * Math.sin(rad(st.a)), adj: k * Math.cos(rad(st.a)) });
    const ctl = { st, kind: "trigsim", cotes, U, A };
    const draw = () => {
      const { hyp, opp, adj } = cotes(), C = [A[0] + adj * U, A[1]], B = [C[0], A[1] - opp * U], fx = FX();
      (st.vus[st.a] || (st.vus[st.a] = new Set())).add(st.k);
      let g = "";
      for (const k of st.vus[st.a]) { if (k === st.k) continue; const c = cotes(k); g += `<polygon class="vz-ombre" points="${A[0]},${A[1]} ${(A[0] + c.adj * U).toFixed(1)},${A[1]} ${(A[0] + c.adj * U).toFixed(1)},${(A[1] - c.opp * U).toFixed(1)}" style="fill:none;stroke:${GRIS};stroke-width:1.2;stroke-dasharray:4 3"/>`; }
      g += `<polygon points="${A[0]},${A[1]} ${C[0].toFixed(1)},${C[1]} ${B[0].toFixed(1)},${B[1].toFixed(1)}" style="fill:${BLEU};fill-opacity:.12;stroke:none"/>`;
      g += seg(A, B, "var(--ink)", 2.6, "", "vz-hyp") + seg(B, C, ROUGE, 2.6, "", "vz-opp") + seg(A, C, VERT, 2.6, "", "vz-adj");
      g += `<polyline points="${(C[0] - 9).toFixed(1)},${C[1]} ${(C[0] - 9).toFixed(1)},${C[1] - 9} ${C[0].toFixed(1)},${C[1] - 9}" style="fill:none;stroke:var(--ink);stroke-width:1.2"/>`;
      const p = []; for (let i = 0; i <= 10; i++) { const t = rad((st.a * i) / 10); p.push((A[0] + 22 * Math.cos(t)).toFixed(1) + "," + (A[1] - 22 * Math.sin(t)).toFixed(1)); }
      g += `<polyline points="${p.join(" ")}" style="fill:none;stroke:var(--ink);stroke-width:1.4"/>` + TC(A[0] - 7, A[1] - 3, "α", 13, "var(--ink)", 800, "end");
      g += TC(C[0] + 7, (B[1] + C[1]) / 2 + 4, "opp", 11, ROUGE, 800, "start") + TC((A[0] + C[0]) / 2, A[1] + 14, "adj", 11, VERT, 800);
      svg.innerHTML = g;
      const vus = st.vus[st.a].size, nA = Object.keys(st.vus).filter((a) => st.vus[a].size >= 2).length, fin = vus >= 3 && Object.keys(st.vus).length >= 2 && nA >= 1;
      const n3 = (v) => v.toFixed(3).replace(".", ",");
      out.innerHTML = `<div>α = ${st.a}° : hyp = <b>${nb(hyp, 2)}</b>, <span style="color:${ROUGE}">opp ≈ <b>${nb(opp, 2)}</b></span>, <span style="color:${VERT}">adj ≈ <b>${nb(adj, 2)}</b></span></div>`
        + `<div>opp ÷ hyp ≈ <b class="vz-sin">${n3(Math.sin(rad(st.a)))}</b> ; adj ÷ hyp ≈ <b class="vz-cos">${n3(Math.cos(rad(st.a)))}</b> ; opp ÷ adj ≈ <b class="vz-tan">${n3(Math.tan(rad(st.a)))}</b></div>`
        + (fin ? `<div class="small vz-fin"><b>Les rapports ne dépendent que de l'angle : sin α = opp ÷ hyp, cos α = adj ÷ hyp, tan α = opp ÷ adj.</b> Les triangles d'un même angle sont des agrandissements les uns des autres (triangles semblables) : on peut donc calculer un côté avec un seul côté et l'angle, par exemple opp = hyp ${fx} sin α.</div>`
          : `<div class="small muted">${vus < 3 ? "Agrandis le triangle : les côtés changent-ils ? Et les rapports ?" : "Change d'angle : les rapports changent, mais restent fixes quand on agrandit."}</div>`);
      if (+rk.value !== st.k) rk.value = st.k;
    };
    const setK = (v) => { st.k = cl(Math.round(+v), 2, 10); draw(); };
    const angle = (a) => { st.a = [35, 50, 65].includes(+a) ? +a : 35; presse(box, ".vz-a", st.a); draw(); };
    segOn(box, ".vz-a", (m) => angle(m)); rk.addEventListener("input", () => setK(rk.value));
    Object.assign(ctl, { setK, angle }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { trigsim });

  // ---------- L7-7. Boîte à moustaches : on déplace les valeurs (quartiles : MP, 3e et 2nde France ; après la médiane) ----------
  // 11 valeurs entières de 0 à 20 (poignées) : avec 11 valeurs, Q1 = 3e, médiane = 6e, Q3 = 9e valeur triée, dans les deux
  // conventions (moitiés en Suisse ; rangs n/4 et 3n/4 arrondis au-dessus en France) ; la règle affichée suit le profil.
  // Jamais 3 ; 9 ; 15 ; 4 ni 2 ; 4 ; 5 ; 7 ; 9 ; 12 ; 15 (défis).
  const boite = (box) => {
    const X = (v) => 20 + v * 14, AX = 150, st = { v: [1, 3, 4, 6, 7, 8, 10, 11, 13, 16, 18], n: 0, ext: false };
    box.innerHTML = `<p class="vz-sens">La boîte à moustaches résume une série : déplace des valeurs et regarde ce qui bouge.</p>
      <svg class="fig vz-fig" viewBox="0 52 320 170" role="img" aria-label="onze valeurs sur un axe et leur boîte à moustaches" style="touch-action:none"></svg>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out");
    const res = () => { const t = st.v.slice().sort((a, b) => a - b); return { t, min: t[0], q1: t[2], me: t[5], q3: t[8], max: t[10] }; };
    const ctl = { st, kind: "boite", res, X };
    const draw = () => {
      const R = res(), fx = FX();
      let g = "";
      for (let v = 0; v <= 20; v++) g += `<line x1="${X(v)}" y1="${AX - (v % 5 ? 3 : 6)}" x2="${X(v)}" y2="${AX + (v % 5 ? 3 : 6)}" style="stroke:var(--ink-soft);stroke-width:1"/>` + (v % 5 ? "" : TC(X(v), AX + 18, v, 10.5, "var(--ink-soft)", 700));
      g += `<line x1="${X(0) - 6}" y1="${AX}" x2="${X(20) + 6}" y2="${AX}" style="stroke:var(--ink);stroke-width:1.5"/>`;
      const pile = {}, cnt = {}; st.v.forEach((v) => (cnt[v] = (cnt[v] || 0) + 1));
      const pas = Math.min(13, 80 / Math.max(1, Math.max(...Object.values(cnt)) - 1));
      const ordre = st.v.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      ordre.forEach(([v, i], rang) => { const k = (pile[v] = (pile[v] || 0) + 1) - 1, y = AX - 12 - k * pas, col = rang === 5 ? ROUGE : rang === 2 || rang === 8 ? ORF : BLEU;
        g += `<g data-h="p${i}" class="vz-pt" data-v="${v}" style="cursor:grab;touch-action:none"><circle cx="${X(v)}" cy="${y}" r="14" fill="transparent"/><circle cx="${X(v)}" cy="${y}" r="5.5" style="fill:${col};stroke:#fff;stroke-width:1.2"/></g>`; });
      // boîte
      const yb = 198;
      g += `<line class="vz-mous" x1="${X(R.min)}" y1="${yb}" x2="${X(R.q1)}" y2="${yb}" style="stroke:var(--ink);stroke-width:1.8"/><line class="vz-mous" x1="${X(R.q3)}" y1="${yb}" x2="${X(R.max)}" y2="${yb}" style="stroke:var(--ink);stroke-width:1.8"/>`;
      g += `<line x1="${X(R.min)}" y1="${yb - 7}" x2="${X(R.min)}" y2="${yb + 7}" style="stroke:var(--ink);stroke-width:1.8"/><line x1="${X(R.max)}" y1="${yb - 7}" x2="${X(R.max)}" y2="${yb + 7}" style="stroke:var(--ink);stroke-width:1.8"/>`;
      g += `<rect class="vz-boite" x="${X(R.q1)}" y="${yb - 12}" width="${X(R.q3) - X(R.q1)}" height="24" style="fill:${OR};fill-opacity:.25;stroke:${ORF};stroke-width:2"/>`;
      g += `<line class="vz-med" x1="${X(R.me)}" y1="${yb - 12}" x2="${X(R.me)}" y2="${yb + 12}" style="stroke:${ROUGE};stroke-width:3"/>`;
      svg.innerHTML = g;
      const regle = fr() ? "Q1 : la 3e valeur (rang 11 ÷ 4 = 2,75, arrondi à 3) ; Q3 : la 9e (rang 33 ÷ 4 = 8,25, arrondi à 9)" : "Q1 : médiane des 5 valeurs du bas (la 3e) ; Q3 : médiane des 5 valeurs du haut (la 9e)";
      const fin = st.n >= 4 && st.ext;
      out.innerHTML = `<div>Série triée : ${R.t.map((v, r) => (r === 5 ? `<b style="color:${ROUGE}">${v}</b>` : r === 2 || r === 8 ? `<b style="color:${ORF}">${v}</b>` : v)).join(" ; ")}</div>`
        + `<div>min <b class="vz-min">${R.min}</b> ; Q1 <b class="vz-q1" style="color:${ORF}">${R.q1}</b> ; médiane <b class="vz-me" style="color:${ROUGE}">${R.me}</b> ; Q3 <b class="vz-q3" style="color:${ORF}">${R.q3}</b> ; max <b class="vz-max">${R.max}</b></div><div>Écart interquartile : ${R.q3} − ${R.q1} = <b>${R.q3 - R.q1}</b></div>`
        + `<div class="small">Médiane : la 6e des 11 valeurs. ${regle}.</div>`
        + (st.der ? `<div class="small">Une valeur extrême a bougé : seules les moustaches changent, la boîte et la médiane restent.</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>La boîte va de Q1 à Q3 et contient environ la moitié des valeurs ; la médiane les partage en deux.</b> Les valeurs extrêmes ne font bouger que les moustaches : la médiane et les quartiles résistent aux valeurs exceptionnelles, contrairement à la moyenne.</div>`
          : `<div class="small muted">Glisse les points sur l'axe : essaie de déplacer le plus grand ou le plus petit, puis une valeur du milieu.</div>`);
    };
    const setV = (i, v) => {
      v = cl(Math.round(+v), 0, 20); if (st.v[i] === v) return;
      const R0 = res(); st.der = false; const ext = (st.v[i] === R0.min || st.v[i] === R0.max) && (v <= R0.q1 || v >= R0.q3);
      st.v[i] = v; st.n++; const R = res(); if (ext && R.q1 === R0.q1 && R.me === R0.me && R.q3 === R0.q3) st.ext = st.der = true; draw();
    };
    poignees(svg, (id, x) => setV(+id.slice(1), (x - 20) / 14));
    Object.assign(ctl, { setV }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { boite });
})();

// ---------- 09.12 (lot 8, session principale) : nouveaux trous (inventaire : notions sans VISU.lesson, 11e et 1re Collège
// d'abord ; tools/visualisations.md, lot 8). Mêmes règles : l'élève MANIPULE ; une phrase-titre ; aucune règle CSS ; jamais les
// valeurs du Devine ni des défis de la leçon ; textes par profil (« antécédent » en France, « préimage » en Suisse).
(() => {
  const { nb, ctlHtml, anime } = VISU._h;
  const { cl, range, modes, segOn, presse, TC, poignees, poig, OR, BLEU, ROUGE, VERT } = VISU._h4;
  const fr = () => typeof state !== "undefined" && !!state && !!state.profile && state.profile.system === "FR";
  const seg = (p, q, col, w, dash, cls = "") => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"${cls ? ` class="${cls}"` : ""} style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? `;stroke-dasharray:${dash}` : ""}"/>`;
  const pt = (p, r, col, cls = "") => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"${cls ? ` class="${cls}"` : ""} style="fill:${col};stroke:#fff;stroke-width:1.2"/>`;
  const ORF0 = "#a06d00";

  // ---------- L8-1. Image et préimages (fimg : 1re Collège, MP) ----------
  // Deux courbes : parabole p(x) = (x − 1)² − 2 et cubique c(x) = (x³ − 12x) ÷ 4 (jamais x² − 3 ni 6, 13, −4 du Devine et
  // des défis). Mode « Image » : l'élève promène x sur l'axe (poignée ou curseur) ; la verticale ne rencontre la courbe
  // qu'une fois : une seule image. Mode « Préimages » : il promène la droite y = k ; 0, 1, 2 ou 3 points de rencontre.
  const COURBES = {
    p: { nom: "parabole", tex: "(x − 1)² − 2", f: (x) => (x - 1) * (x - 1) - 2, br: [[-4.5, 1], [1, 4.5]] },
    c: { nom: "cubique", tex: "(x³ − 12x) ÷ 4", f: (x) => (x * x * x - 12 * x) / 4, br: [[-4.5, -2], [-2, 2], [2, 4.5]] },
  };
  const images = (box) => {
    const X = (x) => 160 + x * 32, Y = (y) => 112 - y * 13, Xi = (u) => (u - 160) / 32, Yi = (v) => (112 - v) / 13;
    const st = { c: "p", m: "img", x: 2.5, k: 3, nImg: new Set(), nPre: new Set() };
    const mot = () => (fr() ? "antécédent" : "préimage");
    box.innerHTML = `<p class="vz-sens">Un nombre a toujours une seule image ; mais une image peut avoir zéro, une, deux ou trois ${fr() ? "antécédents" : "préimages"}.</p>
      ${modes("vz-c", "courbe", [["p", "Parabole"], ["c", "Cubique"]], st.c)}
      ${modes("vz-mode", "sens", [["img", "x → image"], ["pre", "image → " + (fr() ? "antécédents" : "préimages")]], st.m)}
      <svg class="fig vz-fig" viewBox="0 0 320 206" role="img" aria-label="graphe d'une fonction, droite verticale ou horizontale" style="touch-action:none"></svg>
      ${range("vz-x", "Nombre x", -4, 4, 0.5, st.x)}${range("vz-k", "Hauteur k (image cherchée)", -5, 6, 0.5, st.k)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rx = box.querySelector(".vz-x"), rk = box.querySelector(".vz-k");
    const ix = rx.querySelector("input"), ik = rk.querySelector("input");
    const C = () => COURBES[st.c];
    // solutions de f(x) = k sur [−4,5 ; 4,5] : dichotomie sur chaque branche monotone, doublons retirés (point de contact)
    const ant = (k) => { const f = C().f, r = [];
      for (const [a, b] of C().br) { const ga = f(a) - k, gb = f(b) - k; if (ga * gb > 0) continue;
        let u = a, v = b; for (let i = 0; i < 60; i++) { const w = (u + v) / 2; if ((f(u) - k) * (f(w) - k) <= 0) v = w; else u = w; }
        const z = (u + v) / 2; if (!r.some((q) => Math.abs(q - z) < 1e-6)) r.push(z); }
      return r.sort((p, q) => p - q); };
    const ctl = { st, kind: "images", ant, COURBES, X, Y };
    const vx = (z) => (Math.abs(z - Math.round(z * 2) / 2) < 1e-9 ? "= " + nb(z, 2) : "≈ " + nb(z, 2));
    const draw = () => {
      const f = C().f; let g = "";
      for (let x = -4; x <= 4; x++) g += seg([X(x), Y(-6.5)], [X(x), Y(7)], "var(--line, #dde3ea)", 0.7);
      for (let y = -6; y <= 7; y++) g += seg([X(-4.8), Y(y)], [X(4.8), Y(y)], "var(--line, #dde3ea)", 0.7);
      g += seg([X(-4.8), Y(0)], [X(4.8), Y(0)], "var(--ink)", 1.4) + seg([X(0), Y(-6.5)], [X(0), Y(7)], "var(--ink)", 1.4);
      for (let x = -4; x <= 4; x += 2) if (x) g += TC(X(x), Y(0) + 13, nb(x, 0), 10, "var(--ink-soft)", 600);
      for (let y = -4; y <= 6; y += 2) if (y) g += TC(X(0) - 9, Y(y) + 4, nb(y, 0), 10, "var(--ink-soft)", 600);
      // courbe, coupée hors du cadre
      let pts = [], parts = [];
      for (let i = 0; i <= 360; i++) { const x = -4.6 + (9.2 * i) / 360, y = f(x); if (y > 7.2 || y < -6.7) { if (pts.length > 1) parts.push(pts); pts = []; } else pts.push(X(x).toFixed(1) + "," + Y(y).toFixed(1)); }
      if (pts.length > 1) parts.push(pts);
      parts.forEach((q) => (g += `<polyline class="vz-courbe" points="${q.join(" ")}" style="fill:none;stroke:${BLEU};stroke-width:2.6"/>`));
      { const lab = "f(x) = " + C().tex; /* fond blanc : la courbe passe sous l'étiquette (09.12) */
        g += `<rect x="${X(-4.3) - 3}" y="${Y(6.2) - 11}" width="${lab.length * 6.4 + 6}" height="15" rx="3" style="fill:#fff;opacity:.9"/>` + TC(X(-4.3), Y(6.2), lab, 11, BLEU, 700, "start"); }
      let txt = "";
      if (st.m === "img") {
        const y = f(st.x), dans = y <= 7 && y >= -6.5, P = [X(st.x), Y(cl(y, -6.5, 7))];
        g += seg([X(st.x), Y(-6.5)], [X(st.x), Y(7)], OR, 1.4, "4 4", "vz-vert");
        g += seg([X(st.x), Y(0)], P, ROUGE, 2.4) + (dans ? seg(P, [X(0), P[1]], ROUGE, 2.4, "5 4") + pt(P, 5, ROUGE, "vz-pt") + pt([X(0), P[1]], 4, ROUGE) : "");
        g += poig("x", X(st.x), Y(0));
        txt = `<div>x = <b>${nb(st.x, 2)}</b> → f(${nb(st.x, 2)}) = <b class="vz-v" style="color:${ROUGE}">${nb(y, 3)}</b></div>`
          + `<div class="small">La verticale passant par x rencontre la courbe <b>une seule fois</b> : une seule image.</div>`;
      } else {
        const A = ant(st.k), n = A.length;
        g += seg([X(-4.8), Y(st.k)], [X(4.8), Y(st.k)], OR, 2, "", "vz-hor");
        A.forEach((z) => (g += seg([X(z), Y(st.k)], [X(z), Y(0)], VERT, 2, "5 4") + pt([X(z), Y(st.k)], 5, VERT, "vz-pt") + pt([X(z), Y(0)], 4, VERT)));
        g += poig("k", X(0), Y(st.k));
        const pl = n > 1 ? "s" : "";
        txt = `<div>k = <b>${nb(st.k, 2)}</b> : la droite y = ${nb(st.k, 2)} rencontre la courbe <b class="vz-v" style="color:${VERT}">${n === 0 ? "zéro fois" : n + " fois"}</b></div>`
          + `<div class="small">${n === 0 ? `Aucun nombre n'a ${nb(st.k, 2)} pour image : pas de ${mot()}.` : `${n} ${mot()}${pl} : ` + A.map((z) => "x " + vx(z)).join(" ; ")}</div>`;
      }
      svg.innerHTML = g;
      const fin = st.nImg.size >= 2 && st.nPre.size >= 3;
      out.innerHTML = txt + (fin ? `<div class="small vz-fin"><b>Une fonction donne à chaque nombre UNE image (une verticale coupe le graphe au plus une fois). Dans l'autre sens, une image peut avoir 0, 1, 2 ou plusieurs ${fr() ? "antécédents" : "préimages"} : on les lit avec une horizontale.</b></div>`
        : `<div class="small muted">${st.nPre.size < 3 ? `Passe en mode « image → ${fr() ? "antécédents" : "préimages"} » et cherche une hauteur avec 0, puis 1, puis 2 points de rencontre (ou 3 avec la cubique).` : "Repasse en mode « x → image » : la verticale coupe-t-elle parfois deux fois ?"}</div>`);
      rx.style.display = st.m === "img" ? "" : "none"; rk.style.display = st.m === "pre" ? "" : "none";
      if (+ix.value !== st.x) ix.value = st.x; if (+ik.value !== st.k) ik.value = st.k;
    };
    const setX = (v) => { st.x = cl(Math.round(+v * 2) / 2, -4, 4); st.nImg.add(st.c + st.x); draw(); };
    const setK = (v) => { st.k = cl(Math.round(+v * 2) / 2, -5, 6); st.nPre.add(ant(st.k).length); draw(); };
    const courbe = (c) => { st.c = c; presse(box, ".vz-c", c); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mode", m); draw(); };
    segOn(box, ".vz-c", courbe); segOn(box, ".vz-mode", mode);
    ix.addEventListener("input", () => setX(ix.value)); ik.addEventListener("input", () => setK(ik.value));
    poignees(svg, (id, x, y) => (id === "x" ? setX(Xi(x)) : setK(Yi(y))));
    Object.assign(ctl, { setX, setK, courbe, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { images });

  // ---------- L8-2. Domaine de définition : la machine qui casse (domaine : 1re Collège, MP) ----------
  // Trois fonctions : √(x + 2), 1 ÷ (x − 1) et leur quotient (jamais √(x − 3), 1 ÷ (x − 7), √(x + 5), 1 ÷ (x² − 16) du
  // Devine et des défis). L'élève promène x (poignée ou curseur, pas de 0,5) : la machine calcule étape par étape ou « casse »
  // (racine d'un négatif, division par 0) ; chaque essai laisse une marque verte ou une croix rouge sur la droite graduée.
  // Après des essais des deux sortes, le domaine se colore.
  const FD = {
    r: { tex: "√(x + 2)", ok: (x) => x + 2 >= 0, f: (x) => Math.sqrt(x + 2), dom: "[−2 ; +∞[", regle: "sous la racine, il faut x + 2 ≥ 0" },
    i: { tex: "1 ÷ (x − 1)", ok: (x) => x !== 1, f: (x) => 1 / (x - 1), dom: "ℝ \\ {1}", regle: "le dénominateur x − 1 ne doit pas valoir 0" },
    q: { tex: "√(x + 2) ÷ (x − 1)", ok: (x) => x + 2 >= 0 && x !== 1, f: (x) => Math.sqrt(x + 2) / (x - 1), dom: "[−2 ; +∞[ \\ {1}", regle: "x + 2 ≥ 0 ET x − 1 ≠ 0" },
  };
  const domaine = (box) => {
    const X = (x) => 160 + x * 28, Yg = (y) => 82 - y * 16, AX = 182, Xi = (u) => (u - 160) / 28;
    const st = { f: "r", x: 3, vus: {} };
    box.innerHTML = `<p class="vz-sens">Une fonction est une machine : pour certains nombres, le calcul est impossible. Ces nombres sont hors du domaine.</p>
      ${modes("vz-f", "fonction", [["r", "√(x + 2)"], ["i", "1 ÷ (x − 1)"], ["q", "les deux"]], st.f)}
      <svg class="fig vz-fig" viewBox="0 0 320 204" role="img" aria-label="graphe d'une fonction et droite graduée des nombres essayés" style="touch-action:none"></svg>
      ${range("vz-x", "Nombre x essayé", -5, 5, 0.5, st.x)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ix = box.querySelector(".vz-x input");
    const F = () => FD[st.f], V = () => (st.vus[st.f] = st.vus[st.f] || new Map());
    const ctl = { st, kind: "domaine", FD };
    const etapes = (x) => {
      const a = x + 2, d = x - 1, E = [];
      if (st.f !== "i") E.push(a >= 0 ? `x + 2 = ${nb(a, 2)} → √${nb(a, 2)} = ${nb(Math.sqrt(a), 3)}` : `x + 2 = ${nb(a, 2)} → <b style="color:${ROUGE}">√${nb(a, 2)} impossible</b> (aucun nombre au carré n'est négatif)`);
      if (st.f !== "r" && !(st.f === "q" && a < 0)) E.push(d !== 0 ? `x − 1 = ${nb(d, 2)}` + (st.f === "i" ? ` → 1 ÷ ${nb(d, 2)} = ${nb(1 / d, 3)}` : ` → ${nb(Math.sqrt(a), 3)} ÷ ${nb(d, 2)} = ${nb(Math.sqrt(a) / d, 3)}`) : `x − 1 = 0 → <b style="color:${ROUGE}">division par 0 impossible</b>`);
      return E;
    };
    const draw = () => {
      const D = F(), M = V(), ok = D.ok(st.x); let g = "";
      // repère du graphe (haut)
      g += seg([X(-5.4), Yg(0)], [X(5.4), Yg(0)], "var(--ink-soft)", 1) + seg([X(0), Yg(-4.6)], [X(0), Yg(4.6)], "var(--ink-soft)", 1);
      let pts = [], parts = [];
      for (let i = 0; i <= 440; i++) { const x = -5.3 + (10.6 * i) / 440, y = D.ok(x) && Math.abs(x - 1) > 0.02 ? D.f(x) : NaN;
        if (!isFinite(y) || Math.abs(y) > 4.6) { if (pts.length > 1) parts.push(pts); pts = []; } else pts.push(X(x).toFixed(1) + "," + Yg(y).toFixed(1)); }
      if (pts.length > 1) parts.push(pts);
      parts.forEach((q) => (g += `<polyline points="${q.join(" ")}" style="fill:none;stroke:${BLEU};stroke-width:2.4"/>`));
      g += TC(X(-5.2), Yg(4) + 4, "f(x) = " + D.tex, 11, BLEU, 700, "start");
      if (ok && Math.abs(D.f(st.x)) <= 4.6) g += seg([X(st.x), AX], [X(st.x), Yg(D.f(st.x))], OR, 1.4, "4 4") + pt([X(st.x), Yg(D.f(st.x))], 5, OR);
      else g += seg([X(st.x), AX], [X(st.x), Yg(4.6)], ROUGE, 1.4, "2 5");
      // droite graduée des essais (bas)
      const fin = [...M.values()].some((v) => v) && [...M.values()].some((v) => !v) && M.size >= 6;
      if (fin) { // domaine colorié
        const deb = st.f === "i" ? -5.4 : -2;
        g += `<rect x="${X(deb).toFixed(1)}" y="${AX - 6}" width="${(X(5.4) - X(deb)).toFixed(1)}" height="12" rx="3" style="fill:${VERT};fill-opacity:.25"/>`;
        if (st.f !== "r") g += `<circle cx="${X(1)}" cy="${AX}" r="5" style="fill:var(--card, #fff);stroke:${ROUGE};stroke-width:2"/>`;
        if (st.f !== "i") g += seg([X(-2), AX - 9], [X(-2), AX + 9], VERT, 3);
      }
      g += seg([X(-5.4), AX], [X(5.4), AX], "var(--ink)", 1.5);
      for (let x = -5; x <= 5; x++) g += seg([X(x), AX - 4], [X(x), AX + 4], "var(--ink)", 1) + TC(X(x), AX + 16, nb(x, 0), 10, "var(--ink-soft)", 600);
      M.forEach((v, x) => { g += v ? pt([X(x), AX - 11], 3.5, VERT) : `<path d="M${X(x) - 4},${AX - 15} l8,8 m0,-8 l-8,8" style="stroke:${ROUGE};stroke-width:2"/>`; });
      g += poig("x", X(st.x), AX);
      svg.innerHTML = g;
      out.innerHTML = `<div>x = <b>${nb(st.x, 2)}</b> : ${etapes(st.x).join(" ; ")}</div>`
        + `<div>${ok ? `<b class="vz-v" style="color:${VERT}">${nb(st.x, 2)} est dans le domaine</b>` : `<b class="vz-v" style="color:${ROUGE}">${nb(st.x, 2)} est interdit</b> : la machine casse`}</div>`
        + (fin ? `<div class="small vz-fin"><b>Domaine : ${D.dom}</b> — ${D.regle}. On ne cherche pas en essayant tous les nombres : on écrit la condition et on la résout.</div>`
          : `<div class="small muted">Essaie plusieurs nombres (au moins 6), des deux côtés : lesquels font casser la machine ?</div>`);
      if (+ix.value !== st.x) ix.value = st.x;
    };
    const setX = (v) => { st.x = cl(Math.round(+v * 2) / 2, -5, 5); V().set(st.x, F().ok(st.x)); draw(); };
    const fct = (f) => { st.f = f; presse(box, ".vz-f", f); draw(); };
    segOn(box, ".vz-f", fct); ix.addEventListener("input", () => setX(ix.value));
    poignees(svg, (id, x) => setX(Xi(x)));
    Object.assign(ctl, { setX, fct }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { domaine });

  // ---------- L8-3. Mettre en équation : le modèle en barres (probeq : 10e CO) ----------
  // Trois situations (jamais 36, 48, 75, 98 du Devine et des défis) : consécutifs de somme 63, âges (père = 3 fois le fils,
  // ensemble 52), partage (Léa a 8 de plus que Noé, ensemble 50). L'élève règle la barre inconnue n jusqu'à ce que la longueur
  // totale atteigne le repère ; « Ranger » regroupe les barres n puis les morceaux connus : l'équation se lit sur le dessin.
  const SIT = {
    c: { lab: "Consécutifs", txt: "Trois nombres entiers consécutifs ont pour somme 63.", tot: 63, rows: [["le 1er", 1, 0], ["le 2e", 1, 1], ["le 3e", 1, 2]], inc: "n = le plus petit", eq: "n + (n + 1) + (n + 2) = 63", red: "3n + 3 = 63" },
    a: { lab: "Âges", txt: "Un père a trois fois l'âge de son fils ; ensemble, ils ont 52 ans.", tot: 52, rows: [["le fils", 1, 0], ["le père", 3, 0]], inc: "n = l'âge du fils", eq: "n + 3n = 52", red: "4n = 52" },
    p: { lab: "Partage", txt: "Léa a 8 billes de plus que Noé ; ensemble, ils en ont 50.", tot: 50, rows: [["Noé", 1, 0], ["Léa", 1, 8]], inc: "n = les billes de Noé", eq: "n + (n + 8) = 50", red: "2n + 8 = 50" },
  };
  const barres = (box) => {
    const X0 = 58, XM = 304; let u = 4;
    const st = { s: "c", n: 10, range: false, ok: new Set(), rg: 0 };
    box.innerHTML = `<p class="vz-sens">Une équation, c'est l'histoire dessinée en barres : les barres inconnues n et les morceaux connus doivent faire le total.</p>
      ${modes("vz-s", "situation", Object.entries(SIT).map(([k, v]) => [k, v.lab]), st.s)}
      <p class="small vz-txt"></p>
      <svg class="fig vz-fig" viewBox="0 0 320 196" role="img" aria-label="modèle en barres d'un problème"></svg>
      ${range("vz-n", "Longueur de la barre n", 1, 30, 1, st.n)}
      <div class="seg" style="justify-content:center"><button type="button" class="btn-ghost small vz-ranger">⇄ Ranger les barres</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), inn = box.querySelector(".vz-n input"), btr = box.querySelector(".vz-ranger"), ptx = box.querySelector(".vz-txt");
    const S = () => SIT[st.s];
    const tot = () => S().rows.reduce((a, [, k, c]) => a + k * st.n + c, 0);
    const ctl = { st, kind: "barres", SIT, tot };
    // barre coupée au bord droit (XM) : la suite est signalée par « … »
    const bar = (x, y, w, col, t) => { const ww = Math.min(w, XM - x); if (ww <= 0) return ""; return `<rect x="${x.toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="16" rx="2" style="fill:${col};fill-opacity:.8;stroke:#fff;stroke-width:1.2"/>` + (ww > 14 ? TC(x + ww / 2, y + 12, t, 10, "#fff", 800) : "") + (ww < w ? TC(XM + 8, y + 12, "…", 12, "var(--ink)", 800) : ""); };
    const draw = () => {
      const Z = S(), n = st.n, T = tot(), juste = T === Z.tot; let g = ""; u = 200 / Z.tot;
      ptx.textContent = Z.txt + " (" + Z.inc + ")";
      if (!st.range) {
        Z.rows.forEach(([nm, k, c], i) => { const y = 10 + i * 26; let x = X0; g += TC(X0 - 6, y + 12, nm, 10, "var(--ink-soft)", 700, "end");
          for (let j = 0; j < k; j++) { g += bar(x, y, n * u, BLEU, "n"); x += n * u; }
          if (c) g += bar(x, y, c * u, OR, nb(c, 0)); });
      } else { // rangé : toutes les barres n, puis tous les morceaux connus, sur une seule ligne
        const K = Z.rows.reduce((a, [, k]) => a + k, 0), Cst = Z.rows.reduce((a, [, , c]) => a + c, 0); let x = X0;
        g += TC(X0 - 6, 22, "rangé", 10, "var(--ink-soft)", 700, "end");
        for (let j = 0; j < K; j++) { g += bar(x, 10, n * u, BLEU, "n"); x += n * u; }
        if (Cst) g += bar(x, 10, Cst * u, OR, nb(Cst, 0));
      }
      // ligne du total et repère cible
      const yT = 112, xT = X0 + Z.tot * u, xN = X0 + T * u;
      g += TC(X0 - 6, yT + 12, "total", 10, "var(--ink-soft)", 700, "end");
      g += `<rect x="${X0}" y="${yT}" width="${Math.min(T * u, XM - X0).toFixed(1)}" height="16" rx="2" style="fill:${juste ? VERT : "var(--ink-soft)"};fill-opacity:${juste ? ".75" : ".35"}"/>`;
      g += seg([xT, yT - 8], [xT, yT + 24], ROUGE, 2.4) + TC(xT, yT + 38, nb(Z.tot, 0), 11, ROUGE, 800);
      g += TC(Math.min(xN, XM - 10), yT - 8, nb(T, 0), 10.5, juste ? VERT : "var(--ink)", 800);
      svg.innerHTML = g;
      const rangee = st.range ? `<div>Barres rangées : <b>${Z.red}</b></div>` : "";
      const fin = st.ok.size >= 2 && st.rg > 0;
      out.innerHTML = `<div>Ce que dit le dessin : <b>${Z.eq}</b></div>${rangee}`
        + `<div>avec n = ${n} : total ${T} ${juste ? `= ${Z.tot} <b class="vz-v" style="color:${VERT}">✓ juste</b>` : T < Z.tot ? `< ${Z.tot} : allonge n` : `> ${Z.tot} : raccourcis n`}</div>`
        + (fin ? `<div class="small vz-fin"><b>Mettre en équation, c'est écrire ce que montre le dessin : on nomme l'inconnue n, on assemble les barres, et le total donne l'équation.</b> Range les barres : on retire les morceaux connus du total, puis on partage le reste entre les barres n.</div>`
          : `<div class="small muted">${st.ok.size < 2 ? "Règle n pour que le total tombe juste, dans au moins deux situations." : "Appuie sur « Ranger les barres » : l'équation réduite apparaît."}</div>`);
      if (+inn.value !== n) inn.value = n;
      btr.textContent = st.range ? "⇄ Remettre par personne" : "⇄ Ranger les barres";
    };
    const setN = (v) => { st.n = cl(Math.round(+v), 1, 30); if (tot() === S().tot) st.ok.add(st.s); draw(); };
    const sit = (k) => { st.s = k; st.range = false; presse(box, ".vz-s", k); draw(); };
    const ranger = () => { st.range = !st.range; if (st.range) st.rg++; draw(); };
    segOn(box, ".vz-s", sit); inn.addEventListener("input", () => setN(inn.value)); btr.onclick = ranger;
    Object.assign(ctl, { setN, sit, ranger }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { barres });

  // ---------- L8-4. Transformer une formule : éplucher l'oignon (formule : 11e CO, MP) ----------
  // La lettre cherchée est au centre, entourée des opérations qui la « emballent » (la dernière faite = la couche du dehors).
  // L'élève choisit l'opération qui défait la couche du DEHORS ; elle se fait des deux côtés ; l'équation suit. Jamais
  // P = 4c, v = d ÷ t, A = (B + b) · h ÷ 2 (défis) ; exemple chiffré pour vérifier.
  const FO = () => { const x = fr() ? "×" : "·"; return {
    f: { lab: "°C → °F", cible: "C", cou: [x + " 9", "÷ 5", "+ 32"], inv: ["− 32", x + " 5", "÷ 9"],
      eq: ["F = 9 " + x + " C ÷ 5 + 32", "F − 32 = 9 " + x + " C ÷ 5", "(F − 32) " + x + " 5 = 9 " + x + " C", "(F − 32) " + x + " 5 ÷ 9 = C"],
      ex: ["avec F = 50", "50 − 32 = 18", "18 " + x + " 5 = 90", "90 ÷ 9 = 10 °C"] },
    d: { lab: "Disque", cible: "r", cou: ["²", x + " π"], inv: ["÷ π", "√"],
      eq: ["A = π " + x + " r²", "A ÷ π = r²", "√(A ÷ π) = r"], ex: ["avec A = 36π", "36π ÷ π = 36", "√36 = 6"] },
    p: { lab: "Pyramide", cible: "a", cou: ["²", x + " h", "÷ 3"], inv: [x + " 3", "÷ h", "√"],
      eq: ["V = a² " + x + " h ÷ 3", "3V = a² " + x + " h", "3V ÷ h = a²", "√(3V ÷ h) = a"], ex: ["avec V = 60 et h = 5", "3 " + x + " 60 = 180", "180 ÷ 5 = 36", "√36 = 6"] },
  }; };
  const oignon = (box) => {
    const st = { f: "f", k: 0, faux: 0, finis: new Set() };
    box.innerHTML = `<p class="vz-sens">Pour isoler une lettre, on défait les opérations dans l'ordre inverse : on épluche d'abord la couche du dehors.</p>
      ${modes("vz-fo", "formule", Object.entries(FO()).map(([k, v]) => [k, v.lab]), st.f)}
      <svg class="fig vz-fig" viewBox="0 0 320 172" role="img" aria-label="lettre entourée de couches d'opérations"></svg>
      <div class="seg vz-ops" style="justify-content:center;flex-wrap:wrap"></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ops = box.querySelector(".vz-ops");
    const F = () => FO()[st.f];
    const ctl = { st, kind: "oignon", FO };
    let msg = "";
    const draw = () => {
      const Z = F(), n = Z.cou.length, reste = n - st.k, cx = 160, cy = 86; let g = "";
      // couches restantes : de la plus grande (dehors, dernière opération) à la plus petite ; étiquette en haut de chaque couche
      for (let i = reste - 1; i >= 0; i--) { const w = 70 + i * 74, h = 44 + i * 40, out0 = i === reste - 1;
        g += `<rect class="vz-cou" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2}" style="fill:${out0 ? OR : BLEU};fill-opacity:${(0.1 + 0.06 * i).toFixed(2)};stroke:${out0 ? OR : BLEU};stroke-width:${out0 ? 3 : 1.5}"/>`;
        g += TC(cx, cy - h / 2 + 14, Z.cou[i], 13, out0 ? "#a06d00" : BLEU, 800); }
      g += TC(cx, cy + 17, Z.cible, 24, ROUGE, 800);
      svg.innerHTML = g;
      const choix = [...new Set([...Z.inv, ...Z.cou])].sort();
      ops.innerHTML = reste ? choix.map((o) => `<button type="button" class="btn-ghost small vz-op" data-o="${o}">${o}</button>`).join("") : `<button type="button" class="btn-ghost small vz-re">↺ Recommencer</button>`;
      ops.querySelectorAll(".vz-op").forEach((b) => (b.onclick = () => joue(b.dataset.o)));
      const re = ops.querySelector(".vz-re"); if (re) re.onclick = () => { st.k = 0; msg = ""; draw(); };
      const fin = st.finis.size >= 2;
      out.innerHTML = `<div><b class="vz-eq">${Z.eq[st.k]}</b></div>`
        + `<div class="small">${Z.ex.slice(0, st.k + 1).join(" ; ")}</div>` + (msg ? `<div class="small">${msg}</div>` : "")
        + (reste ? `<div class="small muted">Couche du dehors : <b>${Z.cou[reste - 1]}</b>. Quelle opération la défait ?</div>` : `<div><b class="vz-v" style="color:${VERT}">${Z.cible} est isolé ✓</b></div>`)
        + (fin ? `<div class="small vz-fin"><b>On défait de l'extérieur vers l'intérieur : la dernière opération faite sur la lettre est la première qu'on défait, avec l'opération contraire, des deux côtés.</b></div>` : "");
    };
    const joue = (o) => {
      const Z = F(), reste = Z.cou.length - st.k; if (!reste) return false;
      if (o === Z.inv[st.k]) { st.k++; msg = ""; if (st.k === Z.cou.length) st.finis.add(st.f); draw(); return true; }
      st.faux++; const i = Z.cou.indexOf(o), j = Z.inv.indexOf(o);
      msg = j >= 0 && j < st.k ? `La couche « ${Z.cou[Z.cou.length - 1 - j]} » est déjà épluchée.` : i >= 0 ? `« ${o} » refait l'opération au lieu de la défaire : il faut l'opération contraire.` : `« ${o} » défait une couche du dedans : elle n'est pas encore à l'air libre. On commence par le dehors (${Z.cou[reste - 1]}).`;
      draw(); return false;
    };
    const formule = (k) => { st.f = k; st.k = 0; msg = ""; presse(box, ".vz-fo", k); draw(); };
    segOn(box, ".vz-fo", formule);
    Object.assign(ctl, { joue, formule }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { oignon });

  // ---------- L8-5. Vitesse : le graphe distance-temps (vitesse : 10e CO, 4e France) ----------
  // Une route de 0 à 160 km ; un bus à 40 km/h et un scooter à 50 km/h. Le temps avance (▶ ou curseur : le temps qui s'écoule) :
  // les deux graphes se tracent ; plus raide = plus rapide ; vitesse = distance ÷ durée.
  // Option « pause de 30 min à 1 h » : la vitesse moyenne est la pente de la corde (origine → arrivée), pas la vitesse en roulant.
  // 16.12 (/contenu curseurs) : plus de curseur de vitesse (réglage qui faisait tâtonner ; la manipulation de la leçon est le
  // point d'arrivée glissé sur le graphe) ; seul reste le temps qui s'écoule. Jamais 60, 80 ni 120 km/h (défis).
  const horaire = (box) => {
    const TM = 3, X = (t) => 44 + t * 86, Y = (d) => 200 - d * 0.95, Ro = (d) => 22 + d * 1.7;
    const st = { v: 50, t: 0, pause: false, vu: false, pz: 0 };
    box.innerHTML = `<p class="vz-sens">La vitesse se lit sur le graphe distance-temps : c'est la pente. Plus c'est raide, plus ça va vite.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 244" role="img" aria-label="route avec un bus et un scooter, graphe distance-temps" style="touch-action:none"></svg>
      ${ctlHtml({ lab: "Temps écoulé (h)", min: 0, max: TM, step: 0.25, val: 0 })}
      <div class="seg" style="justify-content:center"><button type="button" class="btn-ghost small vz-pause" aria-pressed="false">☕ Pause de 30 min à 1 h</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), it = box.querySelector(".vz-ctl input"), bp = box.querySelector(".vz-pause");
    // distance du scooter à l'instant t (pause de 1 h à 1,5 h si demandée), bornée à 160 km
    const dS = (t) => Math.min(160, st.v * (st.pause ? (t <= 1 ? t : t <= 1.5 ? 1 : t - 0.5) : t)), dB = (t) => Math.min(160, 40 * t);
    const ctl = { st, kind: "horaire", dS, dB };
    const draw = () => {
      const t = st.t; let g = "";
      // route (haut)
      g += seg([Ro(0), 14], [Ro(160), 14], "var(--ink-soft)", 6) + TC(Ro(0), 30, "0", 9.5, "var(--ink-soft)", 600) + TC(Ro(160), 30, "160 km", 9.5, "var(--ink-soft)", 600);
      g += pt([Ro(dB(t)), 14], 6, ORF0) + pt([Ro(dS(t)), 14], 6, BLEU);
      // graphe (bas)
      for (let k = 0; k <= TM; k++) g += seg([X(k), Y(0)], [X(k), Y(160)], "var(--line, #dde3ea)", 0.7) + TC(X(k), Y(0) + 13, k + " h", 9.5, "var(--ink-soft)", 600);
      for (let d = 0; d <= 160; d += 40) g += seg([X(0), Y(d)], [X(TM), Y(d)], "var(--line, #dde3ea)", 0.7) + (d ? TC(X(0) - 6, Y(d) + 4, d, 9.5, "var(--ink-soft)", 600, "end") : ""); // « 0 » : déjà sous l'axe (0 h)
      g += seg([X(0), Y(0)], [X(TM), Y(0)], "var(--ink)", 1.3) + seg([X(0), Y(0)], [X(0), Y(165)], "var(--ink)", 1.3) + TC(X(0) + 5, Y(160) - 3, "km", 9.5, "var(--ink-soft)", 600, "start");
      const trace = (f, col, cls) => { const p = []; for (let i = 0; i <= 120; i++) { const u = (t * i) / 120; p.push(X(u).toFixed(1) + "," + Y(f(u)).toFixed(1)); } return `<polyline class="${cls}" points="${p.join(" ")}" style="fill:none;stroke:${col};stroke-width:2.6"/>`; };
      if (t > 0) g += trace(dB, ORF0, "vz-bus") + trace(dS, BLEU, "vz-sco");
      if (st.pause && t >= 1.5) g += seg([X(0), Y(0)], [X(t), Y(dS(t))], ROUGE, 1.8, "5 4", "vz-corde");
      svg.innerHTML = g;
      const d = dS(t), vm = t > 0 ? d / t : 0;
      const fin = st.vu && st.pz > 0;
      out.innerHTML = `<div>Après ${nb(t, 2)} h : scooter <b style="color:${BLEU}">${nb(d, 2)} km</b> ; bus <b style="color:${ORF0}">${nb(dB(t), 2)} km</b> (40 km/h)</div>`
        + (t > 0 ? `<div>vitesse moyenne du scooter = distance ÷ durée = ${nb(d, 2)} ÷ ${nb(t, 2)} = <b class="vz-v">${nb(vm, 2)} km/h</b>${st.pause && t > 1 ? ` <span class="small">(pause comprise ; en roulant : ${st.v} km/h)</span>` : ""}</div>` : "")
        + (st.pause && t >= 1.5 ? `<div class="small">Le palier plat, c'est la pause : la distance n'avance pas. La vitesse moyenne est la pente du pointillé rouge (départ → maintenant), plus faible que ${st.v} km/h.</div>` : "")
        + (fin ? `<div class="small vz-fin"><b>Sur un graphe distance-temps, la vitesse est la pente : distance parcourue ÷ durée. Une pause fait un palier ; la vitesse moyenne se calcule sur le trajet entier, pauses comprises.</b></div>`
          : `<div class="small muted">${!st.vu ? "Fais avancer le temps (▶) : quelle droite monte le plus vite ?" : "Active la pause, puis fais avancer le temps au-delà de 1 h 30 : le bus rattrape-t-il le scooter ?"}</div>`);
      if (+it.value !== st.t) it.value = st.t;
      bp.setAttribute("aria-pressed", String(st.pause));
    };
    const setT = (v) => { st.t = cl(Math.round(+v * 4) / 4, 0, TM); if (st.pause && st.t >= 1.5) st.pz++; if (st.t === TM) st.vu = true; draw(); };
    const pause = (on) => { st.pause = on === undefined ? !st.pause : !!on; draw(); };
    anime(box, { min: 0, max: TM, pas: 0.25, dur: 6 }, () => st.t, setT); bp.onclick = () => pause();
    Object.assign(ctl, { setT, pause }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { horaire });

  // ---------- L8-6. Masse volumique : la masse en fonction du volume (gquot : 11e CO) ----------
  // Trois matières (fer 7,8, verre 2,5, bois 0,6 g/cm³ : jamais l'or, l'aluminium ni la glace des défis) : chaque matière est une
  // droite qui part de 0, de pente ρ. Mode « même volume » : l'élève règle V (poignée ou curseur), trois cubes de même taille,
  // trois masses. Mode « même masse » : il règle m, la droite horizontale coupe chaque matière à son volume.
  const MAT = [["fer", 7.8, "#6b7785"], ["verre", 2.5, "#2a9d8f"], ["bois", 0.6, "#a0652a"]];
  const densite = (box) => {
    const X = (v) => 40 + v * 5.2, Y = (m) => 176 - m * 0.4, Xi = (u) => (u - 40) / 5.2, Yi = (w) => (176 - w) / 0.4;
    const st = { m: "V", V: 20, M: 150, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Pour une même matière, la masse est proportionnelle au volume : la masse volumique, c'est la pente.</p>
      ${modes("vz-mo", "comparer", [["V", "même volume"], ["M", "même masse"]], st.m)}
      <svg class="fig vz-fig" viewBox="0 0 320 208" role="img" aria-label="masse en fonction du volume pour trois matières" style="touch-action:none"></svg>
      ${range("vz-V", "Volume V (cm³)", 1, 50, 1, st.V)}${range("vz-M", "Masse m (g)", 10, 390, 10, st.M)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rV = box.querySelector(".vz-V"), rM = box.querySelector(".vz-M"), iV = rV.querySelector("input"), iM = rM.querySelector("input");
    const ctl = { st, kind: "densite", MAT };
    const draw = () => { let g = "";
      for (let v = 0; v <= 50; v += 10) g += seg([X(v), Y(0)], [X(v), Y(400)], "var(--line, #dde3ea)", 0.7) + TC(X(v), Y(0) + 13, v, 9.5, "var(--ink-soft)", 600);
      for (let m = 0; m <= 400; m += 100) g += seg([X(0), Y(m)], [X(50), Y(m)], "var(--line, #dde3ea)", 0.7) + TC(X(0) - 5, Y(m) + 4, m, 9.5, "var(--ink-soft)", 600, "end");
      g += seg([X(0), Y(0)], [X(51), Y(0)], "var(--ink)", 1.3) + seg([X(0), Y(0)], [X(0), Y(410)], "var(--ink)", 1.3);
      g += TC(X(50), Y(0) + 25, "cm³", 9.5, "var(--ink-soft)", 600, "end") + TC(X(0) + 4, Y(400) + 2, "g", 9.5, "var(--ink-soft)", 600, "start");
      MAT.forEach(([nm, r, col]) => { const vE = Math.min(50, 400 / r); g += seg([X(0), Y(0)], [X(vE), Y(r * vE)], col, 2.4, "", "vz-mat") + TC(X(vE) + (vE < 50 ? 0 : -2), Y(r * vE) - 6, nm, 10.5, col, 800, vE < 50 ? "middle" : "end"); });
      let lignes;
      if (st.m === "V") {
        g += seg([X(st.V), Y(0)], [X(st.V), Y(400)], OR, 1.6, "4 4");
        MAT.forEach(([, r, col]) => (g += pt([X(st.V), Y(r * st.V)], 5, col, "vz-pt")));
        g += poig("V", X(st.V), Y(0));
        lignes = MAT.map(([nm, r, col]) => `<span style="color:${col}"><b>${nm}</b></span> ${nb(r, 2)} · ${st.V} = <b>${nb(r * st.V, 2)} g</b>`).join(" ; ");
        lignes = `<div>Même volume ${st.V} cm³ : ${lignes}</div>`;
      } else {
        g += seg([X(0), Y(st.M)], [X(51), Y(st.M)], OR, 1.6, "4 4");
        MAT.forEach(([, r, col]) => { const v = st.M / r; if (v <= 50) g += pt([X(v), Y(st.M)], 5, col, "vz-pt"); });
        g += poig("M", X(0), Y(st.M));
        lignes = MAT.map(([nm, r, col]) => { const v = st.M / r; return `<span style="color:${col}"><b>${nm}</b></span> ${st.M} ÷ ${nb(r, 2)} ≈ <b>${nb(v, 1)} cm³</b>${v > 50 ? " (hors du dessin)" : ""}`; }).join(" ; ");
        lignes = `<div>Même masse ${st.M} g : ${lignes}</div>`;
      }
      svg.innerHTML = g;
      const fin = st.vus.has("V") && st.vus.has("M");
      out.innerHTML = lignes + `<div class="small">ρ = m ÷ V : fer ${nb(7.8, 1)}, verre ${nb(2.5, 1)}, bois ${nb(0.6, 1)} g/cm³ (la pente de chaque droite).</div>`
        + (fin ? `<div class="small vz-fin"><b>La masse volumique ne dépend pas de la taille du morceau : c'est la pente de la droite de la matière. À volume égal, la matière la plus dense est la plus lourde ; à masse égale, elle prend le moins de place.</b></div>`
          : `<div class="small muted">${st.vus.has("V") ? "Passe en « même masse » : quelle matière prend le plus de place ?" : "Change le volume : les trois masses restent-elles dans le même rapport ?"}</div>`);
      rV.style.display = st.m === "V" ? "" : "none"; rM.style.display = st.m === "M" ? "" : "none";
      if (+iV.value !== st.V) iV.value = st.V; if (+iM.value !== st.M) iM.value = st.M;
    };
    const setV = (v) => { st.V = cl(Math.round(+v), 1, 50); st.vus.add("V"); draw(); };
    const setM = (v) => { st.M = cl(Math.round(+v / 10) * 10, 10, 390); st.vus.add("M"); draw(); };
    const mode = (m) => { st.m = m; presse(box, ".vz-mo", m); draw(); };
    segOn(box, ".vz-mo", mode); iV.addEventListener("input", () => setV(iV.value)); iM.addEventListener("input", () => setM(iM.value));
    poignees(svg, (id, x, y) => (id === "V" ? setV(Xi(x)) : setM(Yi(y))));
    Object.assign(ctl, { setV, setM, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { densite });

  // repère commun des lots 8-7 et 8-8 : x de −4 à 4, y de −6 à 6 (cadre 320 × 210)
  const rep = (X, Y, xs, ys) => { let g = "";
    for (let x = -4; x <= 4; x++) g += seg([X(x), Y(ys[0])], [X(x), Y(ys[1])], "var(--line, #dde3ea)", 0.7);
    for (let y = ys[0]; y <= ys[1]; y += 2) g += seg([X(xs[0]), Y(y)], [X(xs[1]), Y(y)], "var(--line, #dde3ea)", 0.7) + (y ? TC(X(0) - 8, Y(y) + 4, nb(y, 0), 9.5, "var(--ink-soft)", 600) : "");
    for (let x = -4; x <= 4; x += 2) if (x) g += TC(X(x), Y(0) + 13, nb(x, 0), 9.5, "var(--ink-soft)", 600);
    return g + seg([X(xs[0]), Y(0)], [X(xs[1]), Y(0)], "var(--ink)", 1.3) + seg([X(0), Y(ys[0])], [X(0), Y(ys[1])], "var(--ink)", 1.3); };
  const courbe = (X, Y, f, col, w, x0, x1, ymax, cls = "") => { const parts = []; let q = [];
    for (let i = 0; i <= 400; i++) { const x = x0 + ((x1 - x0) * i) / 400, y = f(x); if (!isFinite(y) || Math.abs(y) > ymax) { if (q.length > 1) parts.push(q); q = []; } else q.push(X(x).toFixed(1) + "," + Y(y).toFixed(1)); }
    if (q.length > 1) parts.push(q);
    return parts.map((z) => `<polyline${cls ? ` class="${cls}"` : ""} points="${z.join(" ")}" style="fill:none;stroke:${col};stroke-width:${w}"/>`).join(""); };

  // ---------- L8-7. Intersection d'une parabole et d'une droite (inter : 1re Collège, MP ; 2nde France) ----------
  // Parabole fixe y = x² − 2x ; droite y = mx + q réglée par l'élève (m de −3 à 3, q de −4 à 5, pas de 0,5). Points communs =
  // solutions de x² − (2 + m)x − q = 0 ; Δ = (2 + m)² + 4q : deux, un (droite tangente) ou zéro point. Jamais y = x² avec
  // y = −1 (Devine) ni y = x + 6 (défis).
  const intersection = (box) => {
    const X = (x) => 160 + x * 34, Y = (y) => 112 - y * 15;
    const st = { m: 1, q: 1, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Les points communs de deux graphes sont les solutions de l'équation f(x) = g(x) : bouge la droite et compte-les.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 210" role="img" aria-label="parabole et droite, points d'intersection"></svg>
      ${range("vz-m", "Pente m de la droite", -3, 3, 0.5, st.m)}${range("vz-q", "Ordonnée à l'origine q", -4, 5, 0.5, st.q)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), im = box.querySelector(".vz-m input"), iq = box.querySelector(".vz-q input");
    const sol = () => { const b = 2 + st.m, D = b * b + 4 * st.q; if (D < -1e-12) return { D, x: [] }; if (Math.abs(D) < 1e-12) return { D: 0, x: [b / 2] }; const r = Math.sqrt(D); return { D, x: [(b - r) / 2, (b + r) / 2] }; };
    const ctl = { st, kind: "intersection", sol };
    // écriture d'un polynôme sans « 1x », « + 0 » ni « + −2 » : termes [coefficient, puissance]
    const poly = (T) => { const t = T.filter(([c]) => c !== 0); if (!t.length) return "0";
      return t.map(([c, k], n) => { const a = Math.abs(c), v = k === 2 ? "x²" : k === 1 ? "x" : "", co = v && a === 1 ? "" : nb(a, 2);
        return (n ? (c < 0 ? " − " : " + ") : c < 0 ? "−" : "") + co + v; }).join(""); };
    const sg = (v) => (v < 0 ? "− " + nb(-v, 2) : "+ " + nb(v, 2));
    const draw = () => {
      const S = sol(), f = (x) => x * x - 2 * x, d = (x) => st.m * x + st.q; let g = rep(X, Y, [-4.4, 4.4], [-6, 6]);
      g += courbe(X, Y, f, BLEU, 2.6, -4.4, 4.4, 6.3) + courbe(X, Y, d, OR, 2.4, -4.4, 4.4, 6.3, "vz-droite");
      S.x.forEach((x) => { if (Math.abs(f(x)) <= 6.2) g += pt([X(x), Y(f(x))], 5.5, ROUGE, "vz-pt"); });
      g += TC(X(-4.2), Y(5.4), "y = x² − 2x", 11, BLEU, 800, "start");
      svg.innerHTML = g;
      const n = S.x.length, b = 2 + st.m;
      const dr = poly([[st.m, 1], [st.q, 0]]), eq = `x² − 2x = ${dr} ⇔ ${poly([[1, 2], [-b, 1], [-st.q, 0]])} = 0`;
      const fin = st.vus.size >= 3;
      out.innerHTML = `<div>droite y = ${dr}</div><div>${eq}</div>`
        + `<div>Δ = ${b < 0 ? "(" + nb(b, 2) + ")" : nb(b, 2)}²${st.q ? " " + sg(4 * st.q) : ""} = <b>${nb(S.D, 2)}</b> → <b class="vz-v" style="color:${ROUGE}">${n === 0 ? "aucun point commun" : n === 1 ? "un seul point : la droite est tangente" : "deux points communs"}</b>${n ? " (" + S.x.map((x) => "x " + (Math.abs(x * 2 - Math.round(x * 2)) < 1e-9 ? "= " : "≈ ") + nb(x, 2)).join(" ; ") + ")" : ""}</div>`
        + (fin ? `<div class="small vz-fin"><b>Δ > 0 : deux points ; Δ = 0 : la droite touche la parabole (tangente) ; Δ < 0 : elle passe à côté. Le signe de Δ se voit sur le dessin.</b></div>`
          : `<div class="small muted">Trouve une droite qui coupe deux fois, une qui ne touche pas, et une qui touche une seule fois.</div>`);
      if (+im.value !== st.m) im.value = st.m; if (+iq.value !== st.q) iq.value = st.q;
    };
    const set = (m, q) => { st.m = cl(Math.round(+m * 2) / 2, -3, 3); st.q = cl(Math.round(+q * 2) / 2, -4, 5); st.vus.add(sol().x.length); draw(); };
    im.addEventListener("input", () => set(im.value, st.q)); iq.addEventListener("input", () => set(st.m, iq.value));
    Object.assign(ctl, { set }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { intersection });

  // ---------- L8-8. Équation rationnelle : la solution parasite (eqrat : 2e Collège) ----------
  // Deux équations (jamais 12 ÷ (x + 2) = 3, (x + 3) ÷ (x − 1) = 5/2, x² ÷ (x − 3) = 9 ÷ (x − 3) des défis, ni 6 ÷ (x − 1) = 2
  // du Devine) : x² ÷ (x − 1) = 1 ÷ (x − 1) (parasite x = 1) et 6 ÷ (x + 1) = x (pas de parasite). Les deux membres sont
  // dessinés ; « Multiplier par … » les remplace par les membres sans dénominateur : un point commun de plus peut apparaître,
  // exactement à la valeur interdite. Le curseur x promène une verticale et compare les deux membres.
  const EQR = {
    a: { t: "x² ÷ (x − 1) = 1 ÷ (x − 1)", g: (x) => (x * x) / (x - 1), d: (x) => 1 / (x - 1), mul: "(x − 1)", t2: "x² = 1", g2: (x) => x * x, d2: () => 1, interdit: 1, sol2: [-1, 1] },
    b: { t: "6 ÷ (x + 1) = x", g: (x) => 6 / (x + 1), d: (x) => x, mul: "(x + 1)", t2: "6 = x² + x", g2: () => 6, d2: (x) => x * x + x, interdit: -1, sol2: [-3, 2] },
  };
  const parasite = (box) => {
    const X = (x) => 160 + x * 34, Y = (y) => 112 - y * 15;
    const st = { e: "a", mul: false, x: -2.5, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Multiplier par un dénominateur peut ajouter une fausse solution : elle tombe sur la valeur interdite.</p>
      ${modes("vz-e", "équation", Object.entries(EQR).map(([k, v]) => [k, v.t]), st.e)}
      <svg class="fig vz-fig" viewBox="0 0 320 210" role="img" aria-label="les deux membres d'une équation dessinés"></svg>
      ${range("vz-x", "Valeur de x", -4, 4, 0.5, st.x)}
      <div class="seg" style="justify-content:center"><button type="button" class="btn-ghost small vz-mul">× Multiplier les deux membres</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ix = box.querySelector(".vz-x input"), bm = box.querySelector(".vz-mul");
    const E = () => EQR[st.e];
    const ctl = { st, kind: "parasite", EQR };
    const draw = () => {
      const Z = E(), g1 = st.mul ? Z.g2 : Z.g, d1 = st.mul ? Z.d2 : Z.d; let g = rep(X, Y, [-4.4, 4.4], [-6, 6]);
      g += seg([X(Z.interdit), Y(-6)], [X(Z.interdit), Y(6)], ROUGE, 1.4, "3 4");
      g += courbe(X, Y, g1, BLEU, 2.6, -4.4, 4.4, 6.3) + courbe(X, Y, d1, OR, 2.4, -4.4, 4.4, 6.3);
      /* étiquette sur fond blanc, par-dessus les courbes (09.12) */
      const sx = Z.interdit < 0 ? -49 : 3; /* du côté opposé à l'axe des y (graduations) */
      g += `<rect x="${X(Z.interdit) + sx}" y="${Y(-5.1)}" width="46" height="14" rx="3" style="fill:#fff;opacity:.9"/>` + TC(X(Z.interdit) + sx + 23, Y(-5.1) + 11, "interdit", 9.5, ROUGE, 700);
      const pts = st.mul ? Z.sol2 : Z.sol2.filter((x) => x !== Z.interdit);
      pts.forEach((x) => { const y = g1(x), par = x === Z.interdit; if (Math.abs(y) <= 6.2) g += par ? `<circle class="vz-par" cx="${X(x)}" cy="${Y(y)}" r="7" style="fill:none;stroke:${ROUGE};stroke-width:2.5"/>` : pt([X(x), Y(y)], 5.5, VERT, "vz-pt"); });
      const x = st.x, vg = g1(x), vd = d1(x), bad = !st.mul && x === Z.interdit;
      g += seg([X(x), Y(-6)], [X(x), Y(6)], "var(--ink-soft)", 1, "2 3");
      svg.innerHTML = g;
      const val = (v) => (isFinite(v) ? nb(v, 3) : "impossible");
      const fin = st.vus.has("a") && st.vus.has("b");
      out.innerHTML = `<div><b>${st.mul ? Z.t2 : Z.t}</b>${st.mul ? ` <span class="small">(les deux membres multipliés par ${Z.mul})</span>` : ""}</div>`
        + `<div>x = ${nb(x, 2)} : gauche <b style="color:${BLEU}">${bad ? "impossible" : val(vg)}</b> ; droite <b style="color:${ORF0}">${bad ? "impossible" : val(vd)}</b>${!bad && Math.abs(vg - vd) < 1e-9 ? ` <b style="color:${VERT}">égaux</b>` : ""}${bad ? ` <span style="color:${ROUGE}">(division par 0)</span>` : ""}</div>`
        + (st.mul ? `<div>Après multiplication : x = ${Z.sol2.map((z) => nb(z, 0)).join(" ou x = ")}. ${Z.sol2.includes(Z.interdit) ? `<b class="vz-v" style="color:${ROUGE}">x = ${nb(Z.interdit, 0)} est interdit dans l'équation de départ : c'est une solution parasite, on la rejette.</b>` : `<b class="vz-v" style="color:${VERT}">Aucune n'est interdite : les deux sont bonnes.</b>`}</div>` : `<div class="small muted">Appuie sur « Multiplier » : un point commun apparaît-il ?</div>`)
        + (fin ? `<div class="small vz-fin"><b>On écrit d'abord les valeurs interdites ; après avoir multiplié par le dénominateur, on vérifie chaque solution : celle qui est interdite est rejetée.</b></div>` : "");
      bm.textContent = st.mul ? "↺ Revenir à l'équation de départ" : "× Multiplier les deux membres par " + Z.mul;
      if (+ix.value !== st.x) ix.value = st.x;
    };
    const setX = (v) => { st.x = cl(Math.round(+v * 2) / 2, -4, 4); draw(); };
    const mul = (on) => { st.mul = on === undefined ? !st.mul : !!on; if (st.mul) st.vus.add(st.e); draw(); };
    const eq = (k) => { st.e = k; st.mul = false; presse(box, ".vz-e", k); draw(); };
    segOn(box, ".vz-e", eq); ix.addEventListener("input", () => setX(ix.value)); bm.onclick = () => mul();
    Object.assign(ctl, { setX, mul, eq }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { parasite });
  VISU._h8 = { seg, pt, rep, courbe }; // 10.12 : outils repris par le lot 9
})();

// ---------- 10.12 (/app, lot 9 : « tu nous fais des petites visu ? ») : trous de 11e (calcul littéral, Pythagore dans
// l'espace) et de 1re Collège (argumenter, équations irrationnelles) ; inventaire : tools/visualisations.md, lot 9. Mêmes
// règles : l'élève MANIPULE ; une phrase-titre ; aucune règle CSS (styles en ligne) ; jamais les valeurs du Devine ni des
// défis de la leçon ; cercle de toucher 18 px (poig) ; aucun <span> dans un texte de SVG.
(() => {
  const { nb } = VISU._h;
  const { cl, range, modes, segOn, presse, TC, poignees, poig, OR, BLEU, ROUGE, VERT } = VISU._h4;
  const { seg, pt, rep, courbe } = VISU._h8;
  const BOIS = "#b9793a", ORF = "#a06d00";

  // ---------- L9-1. Interpréter une expression : les allumettes (litinterp : 11e CO, Collège, MP) ----------
  // Motifs de n carrés (ou n triangles) en ligne. L'élève règle n et touche les morceaux de l'expression : chaque morceau
  // s'allume sur la figure (3n = les 3 allumettes qu'ajoute chaque carré, + 1 = la toute première). Deuxième lecture :
  // 4n − (n − 1) (chaque carré compté entier, les murs partagés comptés deux fois). Jamais le taxi 2,5k + 6 ni n(n + 1)
  // des défis, ni le rectangle L · l du Devine.
  const MOTIFS = {
    c: { nom: "carrés", un: "carré", k: 3, lec: [["3n", "+ 1"], ["4n", "− (n − 1)"]], tout: 4 },
    t: { nom: "triangles", un: "triangle", k: 2, lec: [["2n", "+ 1"], ["3n", "− (n − 1)"]], tout: 3 },
  };
  const allumettes = (box) => {
    const B = 100, SZ = { c: [34, 18], t: [56, 24] }; // côté et départ (px) : les figures grandissent vers la droite
    const st = { m: "c", lec: 0, n: 4, on: { a: false, b: false }, vusN: new Set([4]), vusP: new Set() };
    box.innerHTML = `<p class="vz-sens">Une expression se lit sur la figure : chaque morceau compte un groupe d'allumettes.</p>
      ${modes("vz-m", "motif", [["c", "Carrés"], ["t", "Triangles"]], st.m)}
      <svg class="fig vz-fig" viewBox="0 0 320 130" role="img" aria-label="allumettes formant des carrés ou des triangles en ligne"></svg>
      ${range("vz-n", "Nombre n de figures", 1, 8, 1, st.n)}
      <div class="seg vz-lec" role="group" aria-label="lecture"></div>
      <div class="seg vz-part" role="group" aria-label="morceaux de l'expression à allumer"></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), inN = box.querySelector(".vz-n input");
    const M = () => MOTIFS[st.m];
    // allumettes : { p, q, g } (g = numéro de la figure qui l'ajoute, 0 = la première), mur = partagée avec la figure suivante
    const liste = () => {
      const n = st.n, A = [], [S, X0] = SZ[st.m];
      if (st.m === "c") {
        A.push({ p: [X0, B], q: [X0, B - S], g: 0 });
        for (let k = 1; k <= n; k++) { const x = X0 + (k - 1) * S;
          A.push({ p: [x, B - S], q: [x + S, B - S], g: k }, { p: [x, B], q: [x + S, B], g: k }, { p: [x + S, B], q: [x + S, B - S], g: k, mur: k < n }); }
      } else {
        const b = (i) => [X0 + i * S, B], t = (i) => [X0 + S / 2 + i * S, B - S * 0.87];
        A.push({ p: b(0), q: t(0), g: 0 });
        for (let k = 1; k <= n; k++) { const j = Math.floor((k - 1) / 2);
          if (k % 2) A.push({ p: b(j), q: b(j + 1), g: k }, { p: b(j + 1), q: t(j), g: k, mur: k < n });
          else A.push({ p: t(j), q: t(j + 1), g: k }, { p: t(j + 1), q: b(j + 1), g: k, mur: k < n }); }
      }
      return A;
    };
    const ctl = { st, kind: "allumettes", MOTIFS, liste };
    const boutons = () => {
      const L = M().lec;
      box.querySelector(".vz-lec").innerHTML = L.map((e, i) => `<button type="button" data-m="${i}" aria-pressed="${i === st.lec}">${e.join(" ")}</button>`).join("");
      box.querySelector(".vz-part").innerHTML = ["a", "b"].map((k, i) => `<button type="button" data-m="${k}" aria-pressed="${st.on[k]}">Allumer « ${L[st.lec][i]} »</button>`).join("");
      segOn(box, ".vz-lec", (i) => lecture(+i));
      box.querySelectorAll(".vz-part button").forEach((b) => (b.onclick = () => part(b.dataset.m)));
    };
    const draw = () => {
      const Z = M(), n = st.n, A = liste(), [S, X0] = SZ[st.m], h = S * 0.87; let g = "";
      const col = (a) => {
        if (st.lec === 0) { if (st.on.b && a.g === 0) return BLEU; if (st.on.a && a.g > 0) return a.g % 2 ? OR : ORF; }
        else { if (st.on.b && a.mur) return ROUGE; if (st.on.a) return a.g % 2 || a.g === 0 ? OR : ORF; }
        return BOIS;
      };
      A.forEach((a) => {
        const c = col(a), dx = a.q[0] - a.p[0], dy = a.q[1] - a.p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        const p = [a.p[0] + ux * 2.5, a.p[1] + uy * 2.5], q = [a.q[0] - ux * 2.5, a.q[1] - uy * 2.5];
        g += `<g class="vz-al">${seg(p, q, c, 4.2)}<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.1" style="fill:${c === BOIS ? ROUGE : c}"/></g>`;
        // deuxième lecture : un mur partagé est compté deux fois (double trait)
        if (st.lec === 1 && st.on.b && a.mur) g += seg([p[0] + 5, p[1]], [q[0] + 5, q[1]], ROUGE, 1.6, "3 3");
      });
      // numéros des figures (première lecture : chaque figure apporte k allumettes)
      if (st.on.a) for (let k = 1; k <= n; k++) { const j = Math.floor((k - 1) / 2);
        const [xc, yc] = st.m === "c" ? [X0 + (k - 0.5) * S, B - S / 2] : k % 2 ? [X0 + j * S + S / 2, B - h / 3] : [X0 + S + j * S, B - (2 * h) / 3];
        g += TC(xc, yc + 4, String(k), 11, "var(--ink-soft)", 700); }
      g += TC(160, 122, n + " " + (n > 1 ? Z.nom : Z.un) + " · " + A.length + " allumettes", 11, "var(--ink)", 700);
      svg.innerHTML = g; svg.setAttribute("viewBox", st.m === "c" ? "0 52 320 80" : "0 40 320 92"); // pas de vide au-dessus des carrés
      const L = Z.lec[st.lec], tot = st.lec === 0 ? Z.k * n + 1 : Z.tout * n - (n - 1);
      let txt = `<div><b>${L.join(" ")}</b> avec n = ${n} : ${st.lec === 0 ? `${Z.k} · ${n} + 1` : `${Z.tout} · ${n} − (${n} − 1)`} = <b class="vz-v">${tot}</b> ; sur la figure : ${A.length} allumettes</div>`;
      if (st.lec === 0) {
        if (st.on.a) txt += `<div class="small"><b style="color:${ORF}">${L[0]}</b> : chaque ${Z.un} ajouté apporte ${Z.k} allumettes (le coefficient ${Z.k}) ; ${n} ${Z.nom} → ${Z.k} · ${n} = ${Z.k * n}.</div>`;
        if (st.on.b) txt += `<div class="small"><b style="color:${BLEU}">+ 1</b> : la toute première allumette, à gauche, comptée une seule fois, quel que soit n (la part fixe).</div>`;
      } else {
        if (st.on.a) txt += `<div class="small"><b style="color:${ORF}">${L[0]}</b> : on compte chaque ${Z.un} en entier, ${Z.tout} allumettes ; ${n} ${Z.nom} → ${Z.tout * n}.</div>`;
        if (st.on.b) txt += `<div class="small"><b style="color:${ROUGE}">− (n − 1)</b> : les ${n - 1} allumettes partagées par deux ${Z.nom} voisins ont été comptées deux fois ; on les retire une fois.</div>`;
      }
      const fin = st.vusN.size >= 3 && st.vusP.size >= 3;
      txt += fin ? `<div class="small vz-fin"><b>Le coefficient dit ce qu'ajoute chaque ${Z.un} (n augmente de 1 → ${Z.k} allumettes de plus) ; le terme seul est une part fixe, comptée une fois. Deux lectures de la même figure donnent deux expressions équivalentes : ${Z.lec[0].join(" ")} = ${Z.lec[1].join(" ")}.</b></div>`
        : `<div class="small muted">Allume chaque morceau, dans les deux lectures, et change n : qu'est-ce qui reste pareil ?</div>`;
      out.innerHTML = txt;
      if (+inN.value !== st.n) inN.value = st.n;
    };
    const setN = (v) => { st.n = cl(Math.round(+v), 1, 8); st.vusN.add(st.n); draw(); };
    const part = (k, on) => { st.on[k] = on === undefined ? !st.on[k] : !!on; if (st.on[k]) st.vusP.add(st.lec + k); presse(box, ".vz-part", ""); box.querySelectorAll(".vz-part button").forEach((b) => b.setAttribute("aria-pressed", String(st.on[b.dataset.m]))); draw(); };
    const lecture = (i) => { st.lec = i; st.on = { a: false, b: false }; boutons(); draw(); };
    const motif = (m) => { st.m = m; presse(box, ".vz-m", m); st.on = { a: false, b: false }; boutons(); draw(); };
    segOn(box, ".vz-m", motif); inN.addEventListener("input", () => setN(inN.value));
    Object.assign(ctl, { setN, part, lecture, motif, nAl: () => box.querySelectorAll("svg .vz-al").length });
    boutons(); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { allumettes });
  // ---------- L9-2. Démontrer : le rangement qui marche pour tous les n (demoalg : 11e CO, 1re Collège) ----------
  // k entiers consécutifs (3, 4 ou 5) en colonnes de cubes : n cubes bleus chacun, plus 0, 1, 2… cubes dorés. « Ranger » répartit
  // les cubes dorés : 3 colonnes égales de n + 1 (multiple de 3), 4 colonnes de n + 1 et 2 cubes de trop (jamais un multiple
  // de 4), 5 colonnes de n + 2. Deux impairs 2n + 1 et 2m + 1 : des paires et un point seul chacun ; les deux seuls font une
  // paire. L'élève change n APRÈS avoir rangé : le rangement ne change pas, c'est la preuve. Jamais deux pairs consécutifs
  // (2n + (2n + 2), défi) ni n(n + 10) + 25 (défi).
  const niveler = (box) => {
    const C = 19, X0 = 50; // lignes de cubes horizontales (lisibles à 360 px) ; étiquettes à gauche
    const st = { m: "3", n: 5, n2: 3, range: false, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Une démonstration, c'est un rangement qui marche pour tous les n : on peut changer n, il marche encore.</p>
      ${modes("vz-m", "nombres", [["3", "3 de suite"], ["4", "4 de suite"], ["5", "5 de suite"], ["i", "2 impairs"]], st.m)}
      <svg class="fig vz-fig" viewBox="0 0 320 136" role="img" aria-label="entiers dessinés en lignes de cubes ou en paires de points"></svg>
      ${range("vz-n", "n", 1, 9, 1, st.n)}${range("vz-n2", "m (deuxième impair)", 1, 9, 1, st.n2)}
      <div class="seg" style="justify-content:center"><button type="button" class="btn-ghost small vz-ranger">Ranger</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), inN = box.querySelector(".vz-n input"), inM = box.querySelector(".vz-n2 input"), br = box.querySelector(".vz-ranger");
    const ctl = { st, kind: "niveler" };
    const cube = (x, y, col, cls = "vz-cube") => `<rect class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${C - 2}" height="${C - 2}" rx="2.5" style="fill:${col};stroke:#fff;stroke-width:1"/>`;
    const point = (x, y, col, cls = "vz-pt2") => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" style="fill:${col}"/>`;
    // lignes après rangement : n cubes bleus et q dorés chacune, reste r (cubes rouges, ligne à part)
    const plan = () => { const k = +st.m, s = (k * (k - 1)) / 2, q = Math.floor(s / k), r = s - q * k; return { k, s, q, r }; };
    ctl.plan = plan;
    const draw = () => {
      let g = "", txt = "";
      const n = st.n;
      if (st.m !== "i") {
        const { k, s, q, r } = plan(), dy = 25, y0 = 6, tot = k * n + s;
        for (let i = 0; i < k; i++) {
          const y = y0 + i * dy, dor = st.range ? q : i;
          for (let j = 0; j < n; j++) g += cube(X0 + j * C, y, BLEU);
          for (let j = 0; j < dor; j++) g += cube(X0 + (n + j) * C, y, OR, "vz-cube vz-dor");
          g += TC(X0 - 6, y + C / 2 + 3, st.range ? "n + " + q : i ? "n + " + i : "n", 11, "var(--ink-soft)", 700, "end");
        }
        if (st.range && r) { const y = y0 + k * dy; for (let j = 0; j < r; j++) g += cube(X0 + j * C, y, ROUGE, "vz-cube vz-reste"); g += TC(X0 - 6, y + C / 2 + 3, "reste", 11, ROUGE, 700, "end"); }
        if (st.range) { const xl = X0 + (n + q) * C + 1; g += seg([xl, y0 - 3], [xl, y0 + (k - 1) * dy + C + 1], VERT, 2, "4 3"); }
        svg.innerHTML = g; svg.setAttribute("viewBox", "0 0 320 " + (y0 + Math.max(4, k + (st.range && r ? 1 : 0)) * dy + 4));
        const somme = Array.from({ length: k }, (_, i) => (i ? "(n + " + i + ")" : "n")).join(" + ");
        const ex = Array.from({ length: k }, (_, i) => n + i).join(" + ");
        txt = `<div>${somme} = <b>${k}n + ${s}</b>${st.range ? ` = <b class="vz-v">${k}(n + ${q})${r ? " + " + r : ""}</b>` : ""}</div>`
          + `<div class="small">Avec n = ${n} : ${ex} = ${tot}${st.range ? ` = ${k} · ${n + q}${r ? " + " + r : ""}` : ""}</div>`
          + (st.range ? `<div class="small">${r ? `Toujours ${r} cubes de trop, quel que soit n : la somme de ${k} entiers consécutifs n'est <b>jamais</b> un multiple de ${k}.` : `${k} lignes égales de n + ${q}, quel que soit n : la somme est <b>toujours</b> un multiple de ${k}.`}</div>` : `<div class="small muted">Range les cubes dorés : peut-on faire ${k} lignes égales ?</div>`);
      } else {
        const m = st.n2, D = 13.5, X1 = 70;
        // un impair = deux rangées de points (des paires) et un point seul (doré)
        const nombre = (y, p, seul) => { let h = ""; for (let j = 0; j < p; j++) h += point(X1 + j * D, y, BLEU) + point(X1 + j * D, y + D, BLEU); if (seul) h += point(X1 + p * D, y, OR, "vz-pt2 vz-seul"); return h; };
        if (!st.range) { g += nombre(14, n, true) + nombre(70, m, true); g += TC(X1 - 12, 14 + D / 2 + 4, "2n + 1", 11, "var(--ink-soft)", 700, "end") + TC(X1 - 12, 70 + D / 2 + 4, "2m + 1", 11, "var(--ink-soft)", 700, "end"); }
        else { g += nombre(40, n + m, false) + point(X1 + (n + m) * D, 40, OR, "vz-pt2 vz-seul") + point(X1 + (n + m) * D, 40 + D, OR, "vz-pt2 vz-seul");
          g += TC(X1 - 12, 40 + D / 2 + 4, "somme", 11, "var(--ink-soft)", 700, "end") + TC(X1 + ((n + m) * D) / 2, 84, "n + m + 1 paires", 11, VERT, 700); }
        svg.innerHTML = g; svg.setAttribute("viewBox", "0 0 320 100");
        const a = 2 * n + 1, b = 2 * m + 1;
        txt = `<div>(2n + 1) + (2m + 1) = <b>2n + 2m + 2</b>${st.range ? ` = <b class="vz-v">2(n + m + 1)</b>` : ""}</div>`
          + `<div class="small">Avec n = ${n} et m = ${m} : ${a} + ${b} = ${a + b}${st.range ? ` = 2 · ${n + m + 1}` : ""}</div>`
          + (st.range ? `<div class="small">Les deux points seuls forment une paire : tout est en paires, quels que soient n et m. La somme de deux impairs est <b>toujours</b> paire.</div>` : `<div class="small muted">Un impair, ce sont des paires et un point seul. Range : que deviennent les deux points seuls ?</div>`);
      }
      const fin = st.vus.size >= 2;
      out.innerHTML = txt + (fin ? `<div class="small vz-fin"><b>Le rangement ne dépend pas de n : c'est lui, écrit avec des lettres, qui démontre (3n + 3 = 3(n + 1)). Un exemple chiffré ne fait que l'illustrer, et un seul contre-exemple suffirait à réfuter.</b></div>`
        : st.range ? `<div class="small muted">Change n : le rangement marche-t-il encore ? Puis essaie un autre cas.</div>` : "");
      br.textContent = st.range ? "↺ Défaire" : "Ranger";
      box.querySelector(".vz-n2").style.display = st.m === "i" ? "" : "none";
      box.querySelector(".vz-n span").textContent = st.m === "i" ? "n (premier impair 2n + 1)" : "n (le plus petit)";
      if (+inN.value !== st.n) inN.value = st.n; if (+inM.value !== st.n2) inM.value = st.n2;
    };
    // la preuve : rangé, puis n (ou m) changé : 3 valeurs vues rangées → cas compris ; bilan après deux cas
    const essais = new Map();
    const note = () => { if (!st.range) return; const e = essais.get(st.m) || new Set(); e.add(st.n + "," + st.n2); essais.set(st.m, e); if (e.size >= 3) st.vus.add(st.m); };
    const setN = (v) => { st.n = cl(Math.round(+v), 1, 9); note(); draw(); };
    const setM = (v) => { st.n2 = cl(Math.round(+v), 1, 9); note(); draw(); };
    const ranger = (on) => { st.range = on === undefined ? !st.range : !!on; note(); draw(); };
    const mode = (m) => { st.m = m; st.range = false; presse(box, ".vz-m", m); draw(); };
    segOn(box, ".vz-m", mode); inN.addEventListener("input", () => setN(inN.value)); inM.addEventListener("input", () => setM(inM.value)); br.onclick = () => ranger();
    Object.assign(ctl, { setN, setM, ranger, mode }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { niveler });
  // ---------- L9-3. Réduire : des termes semblables grandissent ensemble (reduire : 10e–11e CO, Collège, MP ; 5e–3e France) ----------
  // Tuiles : x² (carré de côté x), x (barre 1 × x), 1 (petit carré). L'élève choisit une somme et la « fusion » proposée, puis
  // fait varier x : la fusion de termes semblables a toujours la même aire que la somme ; sinon elle ne l'a que pour une
  // valeur de x, par hasard (x = 1). Jamais 3x + 2x² (Devine) ni les expressions des défis (3x + 5 − x + 2 − 4, …).
  const SEMB = {
    a: { t: "x + 4x", f: "5x", av: [[1, 1], [4, 1]], ap: [[5, 1]], ok: true },
    b: { t: "3x + 3", f: "6x", av: [[3, 1], [3, 0]], ap: [[6, 1]], ok: false },
    c: { t: "x² + 2x", f: "3x²", av: [[1, 2], [2, 1]], ap: [[3, 2]], ok: false },
    d: { t: "2x² + x²", f: "3x²", av: [[2, 2], [1, 2]], ap: [[3, 2]], ok: true },
  };
  const semblables = (box) => {
    const U = 22, COL = { 2: OR, 1: BLEU, 0: VERT };
    const st = { e: "a", x: 2, vus: {} };
    box.innerHTML = `<p class="vz-sens">Des termes semblables grandissent ensemble : seuls eux s'additionnent.</p>
      ${modes("vz-e", "somme", Object.entries(SEMB).map(([k, v]) => [k, v.t + " → " + v.f]), st.e)}
      <svg class="fig vz-fig" viewBox="0 0 320 184" role="img" aria-label="tuiles x², x et 1 : une somme et la fusion proposée"></svg>
      ${range("vz-x", "Longueur x", 0.5, 3, 0.25, st.x)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ix = box.querySelector(".vz-x input");
    const E = () => SEMB[st.e];
    const aire = (L, x) => L.reduce((a, [c, d]) => a + c * x ** d, 0);
    const ctl = { st, kind: "semblables", SEMB, aire };
    // une rangée de tuiles posées sur la ligne de base yb, de gauche à droite ; rend [svg, x de fin]
    const rangee = (L, x, yb, x0) => { let g = "", cx = x0;
      L.forEach(([c, d]) => { for (let i = 0; i < c; i++) { const w = d === 2 ? x * U : U, h = d === 0 ? U : x * U;
        g += `<rect class="vz-tuile" data-d="${d}" x="${cx.toFixed(1)}" y="${(yb - h).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="${(h - 2).toFixed(1)}" rx="2" style="fill:${COL[d]};fill-opacity:.85;stroke:#fff;stroke-width:1"/>`; cx += w + 1; }
        cx += 9; });
      return [g, cx]; };
    const draw = () => {
      const Z = E(), x = st.x, A = aire(Z.av, x), F = aire(Z.ap, x), eg = Math.abs(A - F) < 1e-9; let g = "";
      const [g1] = rangee(Z.av, x, 84, 14), [g2] = rangee(Z.ap, x, 180, 14);
      g += TC(14, 12, "La somme " + Z.t, 11, "var(--ink)", 700, "start") + g1 + TC(14, 106, "La fusion " + Z.f, 11, "var(--ink)", 700, "start") + g2;
      g += TC(306, 12, "aire " + nb(A, 4), 11, "var(--ink-soft)", 700, "end") + TC(306, 106, "aire " + nb(F, 4), 11, eg ? VERT : ROUGE, 700, "end");
      svg.innerHTML = g;
      const V = (st.vus[st.e] = st.vus[st.e] || new Set()); V.add(x);
      const xs = [...V], tous = xs.every((u) => Math.abs(aire(Z.av, u) - aire(Z.ap, u)) < 1e-9);
      let txt = `<div>x = <b>${nb(x, 2)}</b> : ${Z.t} = <b>${nb(A, 4)}</b> ; ${Z.f} = <b>${nb(F, 4)}</b> → <b class="vz-v" style="color:${eg ? VERT : ROUGE}">${eg ? "même aire" : "aires différentes"}</b></div>`;
      if (xs.length >= 3) txt += Z.ok ? `<div class="small">Égales pour les ${xs.length} valeurs de x essayées, et pour toutes : ${Z.t.includes("²") ? "x² et x²" : "x et x"} ont la même forme, on additionne les nombres devant (${Z.av.map(([c]) => c).join(" + ")} = ${Z.ap[0][0]}).</div>`
        : `<div class="small">${tous ? "Égales pour l'instant… essaie d'autres x." : `Égales seulement pour x = 1, par hasard : ${Z.av.map(([, d]) => (d === 2 ? "x²" : d === 1 ? "x" : "1")).join(" et ")} n'ont pas la même forme, ils ne grandissent pas ensemble. ${Z.t} ne se réduit pas.`}</div>`;
      else txt += `<div class="small muted">Fais varier x (au moins 3 valeurs) : la fusion garde-t-elle la même aire ?</div>`;
      const comp = (k) => (st.vus[k] || new Set()).size >= 3;
      if (Object.keys(SEMB).some((k) => SEMB[k].ok && comp(k)) && Object.keys(SEMB).some((k) => !SEMB[k].ok && comp(k)))
        txt += `<div class="small vz-fin"><b>Réduire, c'est regrouper les termes semblables (même lettre, même exposant) : ils ont la même forme pour tous les x, on additionne leurs coefficients. x, x² et les nombres seuls restent séparés.</b></div>`;
      out.innerHTML = txt;
      if (+ix.value !== st.x) ix.value = st.x;
    };
    const setX = (v) => { st.x = cl(Math.round(+v * 4) / 4, 0.5, 3); draw(); };
    const somme = (k) => { st.e = k; presse(box, ".vz-e", k); draw(); };
    segOn(box, ".vz-e", somme); ix.addEventListener("input", () => setX(ix.value));
    Object.assign(ctl, { setX, somme }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { semblables });
  // ---------- L9-4. Pythagore dans le pavé : la grande diagonale (pythfig : 10e–11e CO, Collège ; 4e France) ----------
  // Pavé a × b × c (curseurs), à tourner. Étape 1 : le triangle du sol (a, b, d), rectangle en B : d² = a² + b². Étape 2 : le
  // triangle debout (d, c, D), rectangle au pied de l'arête verticale : D² = d² + c². Étape 3 : D² = a² + b² + c² (d² suffit).
  // Départ 4 × 4 × 7 (D = 9) : jamais le pavé 2 × 3 × 6, le rectangle 9 × 12 (défis) ni 6 × 8 (Devine).
  const diagpave = (box) => {
    const DG = Math.PI / 180, e = 32 * DG, s = 15.5, cx = 160, cy = 158;
    const st = { a: 4, b: 4, c: 7, th: 55, et: "sol", vusEt: new Set(["sol"]), dims: new Set(["4,4,7"]) };
    box.innerHTML = `<p class="vz-sens">La grande diagonale du pavé : un triangle rectangle au sol, puis un deuxième, debout.</p>
      ${modes("vz-et", "étape", [["sol", "1. Le sol"], ["debout", "2. Debout"], ["tout", "3. Les deux"]], st.et)}
      <svg class="fig vz-fig" viewBox="0 0 320 208" role="img" aria-label="pavé droit, diagonale du sol et grande diagonale"></svg>
      ${range("vz-th", "Tourner le pavé", 0, 355, 5, st.th)}${range("vz-a", "Longueur a", 2, 8, 1, st.a)}${range("vz-b", "Largeur b", 2, 8, 1, st.b)}${range("vz-c", "Hauteur c", 2, 8, 1, st.c)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), inp = (k) => box.querySelector(".vz-" + k + " input");
    const ctl = { st, kind: "diagpave" };
    const rot = ([x, y]) => { const t = st.th * DG; return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; };
    const pr = ([x, y, z]) => { const [xr, yr] = rot([x, y]); return [cx + s * xr, cy - s * (z * Math.cos(e) + yr * Math.sin(e))]; };
    const racine = (N) => { const r = Math.round(Math.sqrt(N)); return r * r === N ? String(r) : "√" + N + " ≈ " + nb(Math.sqrt(N), 2); };
    ctl.pr = pr;
    const draw = () => {
      const { a, b, c } = st, ha = a / 2, hb = b / 2;
      const V = []; for (const z of [0, c]) for (const [x, y] of [[-ha, -hb], [ha, -hb], [ha, hb], [-ha, hb]]) V.push([x, y, z]);
      const P2 = V.map(pr);
      // sommet caché : en bas, le plus au fond (yr le plus grand) ; ses trois arêtes en pointillés
      let ic = 0; for (let i = 1; i < 4; i++) if (rot(V[i])[1] > rot(V[ic])[1]) ic = i;
      const E = []; for (let i = 0; i < 4; i++) E.push([i, (i + 1) % 4], [i + 4, ((i + 1) % 4) + 4], [i, i + 4]);
      let g = "";
      for (const [i, j] of E) if (i === ic || j === ic) g += seg(P2[i], P2[j], "#8e9aa6", 1.3, "4 3");
      // A = coin du bas le plus à gauche, C = coin opposé (à droite) : la diagonale du sol et le triangle debout se voient de face
      // (un coin avant → coin arrière serait vu en enfilade) ; B = voisin de A le long de a ; G au-dessus de C
      let i0 = 0; for (let i = 1; i < 4; i++) if (P2[i][0] < P2[i0][0]) i0 = i;
      const iA = i0, iB = i0 ^ 1, iC = (i0 + 2) % 4, A = P2[iA], B = P2[iB], C = P2[iC], G = P2[iC + 4], vSol = true, vDeb = st.et !== "sol";
      ctl.coins = { iA, iB, iC, iG: iC + 4 }; ctl.V = V;
      const angle = (O, U, W) => { const u = [U[0] - O[0], U[1] - O[1]], w = [W[0] - O[0], W[1] - O[1]], nu = Math.hypot(...u) || 1, nw = Math.hypot(...w) || 1, q = 7;
        return `<path class="vz-droit" d="M${(O[0] + (u[0] / nu) * q).toFixed(1)},${(O[1] + (u[1] / nu) * q).toFixed(1)} l${((w[0] / nw) * q).toFixed(1)},${((w[1] / nw) * q).toFixed(1)} l${((-u[0] / nu) * q).toFixed(1)},${((-u[1] / nu) * q).toFixed(1)}" style="fill:none;stroke:var(--ink);stroke-width:1.2"/>`; };
      if (vSol) g += `<polygon class="vz-tsol" points="${[A, B, C].map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" style="fill:${OR};fill-opacity:.25"/>` + angle(B, A, C);
      if (vDeb) g += `<polygon class="vz-tdeb" points="${[A, C, G].map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" style="fill:${ROUGE};fill-opacity:.15"/>` + angle(C, A, G);
      for (const [i, j] of E) if (i !== ic && j !== ic) g += seg(P2[i], P2[j], "var(--ink)", 1.7);
      g += seg(A, B, BLEU, 3) + seg(B, C, BLEU, 3) + seg(A, C, VERT, 3, "", "vz-d");
      if (vDeb) g += seg(C, G, BLEU, 3) + seg(A, G, ROUGE, 3.2, "", "vz-D");
      // étiquettes : au milieu de chaque segment, poussées loin du centre du dessin (fond blanc)
      const ctr = pr([0, 0, c / 2]);
      const lab = (p, q, t, col, k = 12, f = 0.5) => { const m = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], d = [m[0] - ctr[0], m[1] - ctr[1]], n = Math.hypot(...d) || 1, L = [cl(m[0] + (d[0] / n) * k, 10, 310), cl(m[1] + (d[1] / n) * k + 4, 12, 204)];
        return `<rect x="${(L[0] - 6).toFixed(1)}" y="${(L[1] - 11).toFixed(1)}" width="12" height="14" rx="3" style="fill:#fff;opacity:.85"/>` + TC(L[0], L[1], t, 12, col, 800); };
      // d et D : poussées perpendiculairement à leur segment, d du côté opposé à G, D du côté opposé à C (jamais l'une sur l'autre)
      const labN = (p, q, t, col, f, loin, k = 11) => { const m = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], L0 = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
        let n = [-(q[1] - p[1]) / L0, (q[0] - p[0]) / L0]; if ((loin[0] - m[0]) * n[0] + (loin[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
        const L = [cl(m[0] + n[0] * k, 10, 310), cl(m[1] + n[1] * k + 4, 12, 204)];
        return `<rect x="${(L[0] - 6).toFixed(1)}" y="${(L[1] - 11).toFixed(1)}" width="12" height="14" rx="3" style="fill:#fff;opacity:.85"/>` + TC(L[0], L[1], t, 12, col, 800); };
      g += lab(A, B, "a", BLEU) + lab(B, C, "b", BLEU) + labN(A, C, "d", VERT, 0.45, G);
      if (vDeb) g += lab(C, G, "c", BLEU) + labN(A, G, "D", ROUGE, 0.6, C);
      svg.innerHTML = g;
      const d2 = a * a + b * b, D2 = d2 + c * c;
      let txt = `<div class="small">Pavé ${a} × ${b} × ${c}</div><div><b style="color:${ORF}">Au sol</b>, triangle rectangle (a, b, d) : d² = ${a}² + ${b}² = <b>${d2}</b>${st.et === "sol" ? ` → d = ${racine(d2)}` : ""}</div>`;
      if (vDeb) txt += `<div><b style="color:${ROUGE}">Debout</b>, triangle rectangle (d, c, D) : D² = d² + ${c}² = ${d2} + ${c * c} = <b>${D2}</b> → <b class="vz-v">D = ${racine(D2)}</b></div>`;
      if (st.et === "tout") txt += `<div class="small">D² = a² + b² + c² : on n'a jamais eu besoin de d, seulement de d².</div>`;
      const fin = st.vusEt.has("tout") && st.dims.size >= 3;
      txt += fin ? `<div class="small vz-fin"><b>La grande diagonale est l'hypoténuse d'un triangle debout, dont un côté est la diagonale du sol : deux fois Pythagore, D² = a² + b² + c².</b></div>`
        : `<div class="small muted">${st.vusEt.has("tout") ? "Change les dimensions : la recette marche-t-elle pour tous les pavés ?" : "Tourne le pavé, puis passe aux étapes 2 et 3."}</div>`;
      out.innerHTML = txt;
      for (const k of ["th", "a", "b", "c"]) if (+inp(k).value !== st[k]) inp(k).value = st[k];
    };
    const set = (k, v) => { st[k] = k === "th" ? ((Math.round(+v / 5) * 5) % 360 + 360) % 360 : cl(Math.round(+v), 2, 8); if (k !== "th") st.dims.add(st.a + "," + st.b + "," + st.c); draw(); };
    const etape = (m) => { st.et = m; st.vusEt.add(m); presse(box, ".vz-et", m); draw(); };
    segOn(box, ".vz-et", etape);
    for (const k of ["th", "a", "b", "c"]) inp(k).addEventListener("input", () => set(k, inp(k).value));
    Object.assign(ctl, { set, etape }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { diagpave });
  // ---------- L9-5. Implication : la patate P dans la patate Q (implication : 1re Collège) ----------
  // Les entiers de 1 à 24 rangés dans deux patates (propriétés P et Q au choix). « Si P, alors Q » est vraie exactement quand la
  // patate P est entièrement dans Q ; sinon, les nombres de P hors de Q (en rouge) sont des contre-exemples. « ⇄ Réciproque »
  // échange P et Q ; « Contraposée » allume les nombres hors de Q : tous hors de P ⇔ implication vraie. Jamais « multiple de 4 »
  // ni « pair → multiple de 4 » (Devine, défi : 6), ni « premier » (contre-exemple 2 du défi de contrex).
  const PROP = { m6: ["multiple de 6", (k) => k % 6 === 0], m3: ["multiple de 3", (k) => k % 3 === 0], pair: ["pair", (k) => k % 2 === 0],
    m10: ["multiple de 10", (k) => k % 10 === 0], m5: ["multiple de 5", (k) => k % 5 === 0] };
  const patates = (box) => {
    const N = 24;
    const st = { p: "m6", q: "m3", contra: false, sel: null, vus: new Set() };
    const opts = (v) => Object.entries(PROP).map(([k, [t]]) => `<option value="${k}"${k === v ? " selected" : ""}>${t}</option>`).join("");
    box.innerHTML = `<p class="vz-sens">« Si P, alors Q » est vraie quand la patate P est tout entière dans la patate Q.</p>
      <div class="seg" style="flex-wrap:wrap;gap:6px;align-items:center"><label class="small">P : <select class="vz-p">${opts(st.p)}</select></label><label class="small">Q : <select class="vz-q">${opts(st.q)}</select></label></div>
      <svg class="fig vz-fig" viewBox="0 0 320 224" role="img" aria-label="les entiers de 1 à 24 rangés dans deux ensembles P et Q"></svg>
      <div class="seg" style="justify-content:center;flex-wrap:wrap"><button type="button" class="btn-ghost small vz-rec">⇄ Réciproque</button><button type="button" class="btn-ghost small vz-con" aria-pressed="false">Contraposée</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), sp = box.querySelector(".vz-p"), sq = box.querySelector(".vz-q");
    const ctl = { st, kind: "patates", PROP };
    const regions = () => { const P = PROP[st.p][1], Q = PROP[st.q][1], R = { pq: [], p: [], q: [], o: [] };
      for (let k = 1; k <= N; k++) R[P(k) ? (Q(k) ? "pq" : "p") : Q(k) ? "q" : "o"].push(k); return R; };
    ctl.regions = regions;
    // contraposée : les nombres de Q s'éteignent, on regarde ceux qui sont hors de Q
    const pastille = (k, x, y, cls, col, fond) => { const on = st.sel === k, eteint = st.contra && PROP[st.q][1](k);
      return `<g class="vz-nb ${cls}" data-k="${k}" style="cursor:pointer${eteint ? ";opacity:.25" : ""}"><circle cx="${x}" cy="${y}" r="${on ? 10.5 : 9.5}" style="fill:${fond};stroke:${on ? "var(--ink)" : col};stroke-width:${on ? 2.4 : 1.4}"/>${TC(x, y + 4, String(k), 10, "var(--ink)", 700)}</g>`; };
    const grille = (L, x0, y0, cols, cls, col, fond) => L.map((k, i) => pastille(k, x0 + (i % cols) * 22, y0 + Math.floor(i / cols) * 21, cls, col, fond)).join("");
    /* 12.12 (enseignant, planche du lot 9 : « attention que les éléments soient bien dans les patates ») : placement calculé.
       Chaque pastille (rayon 10,5 au plus) est tout entière dans sa région : dans l'ellipse voulue à 12 près, hors de l'autre à 12 près,
       loin des lettres P et Q ; points d'une grille de pas 22 × 21, les plus proches du cœur de la région. */
    const dansE = (E, x, y, m) => ((x - E[0]) / (E[2] - m)) ** 2 + ((y - E[1]) / (E[3] - m)) ** 2 <= 1;
    const horsE = (E, x, y, m) => ((x - E[0]) / (E[2] + m)) ** 2 + ((y - E[1]) / (E[3] + m)) ** 2 >= 1;
    const placer = (L, ok, lettres, cls, col, fond) => {
      if (!L.length) return "";
      for (const [dx, dy] of [[22, 21], [21, 20], [20, 19]]) for (const [ox, oy] of [[0, 0], [dx / 2, 0], [0, dy / 2], [dx / 2, dy / 2]]) {
        const C = [];
        for (let y = 12 + oy; y <= 152; y += dy) for (let x = 12 + ox; x <= 308; x += dx)
          if (ok(x, y) && lettres.every(([lx, ly]) => Math.hypot(x - lx, y - ly) > 19)) C.push([x, y]);
        if (C.length < L.length) continue;
        const mx = C.reduce((a, c) => a + c[0], 0) / C.length, my = C.reduce((a, c) => a + c[1], 0) / C.length;
        const pris = C.sort((a, b) => Math.hypot(a[0] - mx, (a[1] - my) * 1.4) - Math.hypot(b[0] - mx, (b[1] - my) * 1.4)).slice(0, L.length)
          .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
        return L.map((k, i) => pastille(k, pris[i][0], pris[i][1], cls, col, fond)).join("");
      }
      return grille(L, 20, 20, 6, cls, col, fond); /* jamais atteint (test : 20 couples) */
    };
    const draw = () => {
      const R = regions(), [tp] = PROP[st.p], [tq] = PROP[st.q], vrai = R.p.length === 0, cf = st.contra;
      let g = "";
      const ell = (cx, cy, rx, ry, col, cls) => `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${col};fill-opacity:.12;stroke:${col};stroke-width:2"/>`;
      const fP = cf ? "#fff" : "#e8f0fd", fQ = cf ? "#fff" : "#fdf3dc";
      const M = 12; let EP, EQ, lP, lQ;
      if (vrai) { EQ = [170, 78, 146, 72]; EP = [96, 80, 58, 44]; lQ = [274, 18]; lP = [96, 30]; } // P dans Q
      else if (R.q.length === 0) { EP = [150, 78, 146, 72]; EQ = [234, 80, 58, 44]; lP = [46, 18]; lQ = [234, 30]; } // Q dans P
      else { EP = [104, 80, 98, 70]; EQ = [216, 80, 98, 70]; lP = [36, 18]; lQ = [284, 18]; } // chevauchement
      g += vrai ? ell(...EQ, OR, "vz-Q") + ell(...EP, BLEU, "vz-P") : ell(...EP, BLEU, "vz-P") + ell(...EQ, OR, "vz-Q");
      g += TC(lP[0], lP[1], "P", 14, BLEU, 800) + TC(lQ[0], lQ[1], "Q", 14, ORF, 800);
      const lt = [[lP[0], lP[1] - 5], [lQ[0], lQ[1] - 5]];
      g += placer(R.p, (x, y) => dansE(EP, x, y, M) && horsE(EQ, x, y, M), lt, "vz-p", ROUGE, "#fde8e7");
      g += placer(R.pq, (x, y) => dansE(EP, x, y, M) && dansE(EQ, x, y, M), lt, "vz-pq", BLEU, fP);
      g += placer(R.q, (x, y) => dansE(EQ, x, y, M) && horsE(EP, x, y, M), lt, "vz-q", OR, fQ);
      g += TC(8, 172, "ni P ni Q", 10, "var(--ink-soft)", 700, "start");
      g += grille(R.o, 18, 188, 14, "vz-o", "#8e9aa6", cf ? "#e7f6ea" : "var(--card, #fff)");
      svg.innerHTML = g;
      svg.querySelectorAll(".vz-nb").forEach((n) => n.addEventListener("click", () => touche(+n.dataset.k)));
      let txt = `<div>« Si un nombre est <b style="color:${BLEU}">${tp}</b>, alors il est <b style="color:${ORF}">${tq}</b> » : <b class="vz-v" style="color:${vrai ? VERT : ROUGE}">${vrai ? "vraie" : "fausse"}</b></div>`;
      txt += vrai ? `<div class="small">La patate P est tout entière dans Q : aucun nombre de P n'est hors de Q.</div>`
        : `<div class="small">Contre-exemple${R.p.length > 1 ? "s" : ""} (dans P, hors de Q) : <b style="color:${ROUGE}">${R.p.join(", ")}</b>. Un seul suffit à montrer que c'est faux.</div>`;
      if (cf) txt += `<div class="small"><b>Contraposée</b> : « si un nombre n'est pas ${tq}, alors il n'est pas ${tp} ». On ne regarde que les nombres hors de Q (les autres sont éteints) : ${vrai ? `aucun n'est dans P, <b style="color:${VERT}">vraie</b>, comme l'implication.` : `${R.p[0]} est hors de Q mais dans P, <b style="color:${ROUGE}">fausse</b>, comme l'implication.`}</div>`;
      if (st.sel) { const k = st.sel; txt += `<div class="small">${k} : ${Object.values(PROP).filter(([, f]) => f(k)).map(([t]) => t).join(", ") || "ni multiple de 3, ni de 5, ni pair"}.</div>`; }
      const fin = st.vus.has("vrai") && st.vus.has("faux") && st.vus.has("rec") && st.vus.has("con");
      txt += fin ? `<div class="small vz-fin"><b>« Si P, alors Q » : P est dans Q. La réciproque (« si Q, alors P ») est une autre affirmation, souvent fausse : Q n'est pas forcément dans P. La contraposée (« si non Q, alors non P ») dit la même chose que l'implication : hors de Q, on est forcément hors de P.</b></div>`
        : `<div class="small muted">Cherche une implication vraie et une fausse, puis essaie la réciproque et la contraposée.</div>`;
      out.innerHTML = txt;
      st.vus.add(vrai ? "vrai" : "faux");
      sp.value = st.p; sq.value = st.q;
      box.querySelector(".vz-con").setAttribute("aria-pressed", String(cf));
    };
    // P et Q toujours différentes : choisir pour l'une la propriété de l'autre les échange
    const props = (p, q) => { const p0 = st.p, q0 = st.q; if (p) st.p = p; if (q) st.q = q; if (st.p === st.q) { if (p && p !== p0) st.q = p0; else st.p = q0; } st.sel = null; draw(); };
    const reciproque = () => { [st.p, st.q] = [st.q, st.p]; st.vus.add("rec"); st.sel = null; draw(); };
    const contraposee = (on) => { st.contra = on === undefined ? !st.contra : !!on; if (st.contra) st.vus.add("con"); draw(); };
    const touche = (k) => { st.sel = st.sel === k ? null : k; draw(); };
    sp.addEventListener("change", () => props(sp.value)); sq.addEventListener("change", () => props(null, sq.value));
    box.querySelector(".vz-rec").onclick = reciproque; box.querySelector(".vz-con").onclick = () => contraposee();
    Object.assign(ctl, { props, reciproque, contraposee, touche }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { patates });
  // ---------- L9-6. Équation irrationnelle : élever au carré réveille la branche cachée (eqirr : 1re Collège) ----------
  // Membre de gauche y = √(…) (demi-parabole couchée), membre de droite : une droite. « Élever au carré » remplace la racine
  // par y² = … : la branche du dessous (−√…) apparaît, et la droite peut la couper : solution parasite (là où le membre de
  // droite est négatif). Trois équations : √(x + 1) = x − 1 (parasite 0), √(2x + 3) = x (parasite −1), √(x + 2) = x ÷ 2 + 1
  // (aucune). Jamais √(x + 3) = x − 3 (Devine) ni √(x + 7) = x + 1, √(x + 7) = 4 (défis).
  const EQI = {
    a: { t: "√(x + 1) = x − 1", ra: "x + 1", u: (x) => x + 1, d: (x) => x - 1, t2: "x + 1 = (x − 1)²", sol2: [0, 3] },
    b: { t: "√(2x + 3) = x", ra: "2x + 3", u: (x) => 2 * x + 3, d: (x) => x, t2: "2x + 3 = x²", sol2: [-1, 3] },
    c: { t: "√(x + 2) = x ÷ 2 + 1", ra: "x + 2", u: (x) => x + 2, d: (x) => x / 2 + 1, t2: "x + 2 = (x ÷ 2 + 1)²", sol2: [-2, 2] },
  };
  const branche = (box) => {
    const X = (x) => 140 + x * 27, Y = (y) => 104 - y * 22, x0 = -4.4, x1 = 6.2, ym = 4.4;
    const st = { e: "a", car: false, x: 4.5, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Élever au carré réveille la branche cachée de la racine : la fausse solution est dessus.</p>
      ${modes("vz-e", "équation", Object.entries(EQI).map(([k, v]) => [k, v.t]), st.e)}
      <svg class="fig vz-fig" viewBox="0 0 320 210" role="img" aria-label="les deux membres d'une équation avec racine, dessinés"></svg>
      ${range("vz-x", "Valeur de x", -4, 6, 0.5, st.x)}
      <div class="seg" style="justify-content:center"><button type="button" class="btn-ghost small vz-car">² Élever au carré</button></div>
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), ix = box.querySelector(".vz-x input"), bc = box.querySelector(".vz-car");
    const E = () => EQI[st.e];
    const ctl = { st, kind: "branche", EQI };
    // vraie solution : √u(x) = d(x), donc d(x) ≥ 0 ; parasite : d(x) < 0 (point sur la branche −√u)
    ctl.vraies = (k) => EQI[k].sol2.filter((x) => Math.abs(Math.sqrt(EQI[k].u(x)) - EQI[k].d(x)) < 1e-9);
    const draw = () => {
      const Z = E(); let g = "";
      for (let x = -4; x <= 6; x++) g += seg([X(x), Y(-4.4)], [X(x), Y(ym)], "var(--line, #dde3ea)", 0.7);
      for (let y = -4; y <= 4; y++) g += seg([X(x0), Y(y)], [X(x1), Y(y)], "var(--line, #dde3ea)", 0.7);
      g += seg([X(x0), Y(0)], [X(x1), Y(0)], "var(--ink)", 1.3) + seg([X(0), Y(-4.4)], [X(0), Y(ym)], "var(--ink)", 1.3);
      for (let x = -4; x <= 6; x += 2) if (x) g += TC(X(x), Y(0) + 13, nb(x, 0), 9.5, "var(--ink-soft)", 600);
      for (let y = -4; y <= 4; y += 2) if (y) g += TC(X(0) - 8, Y(y) + 4, nb(y, 0), 9.5, "var(--ink-soft)", 600);
      const r = (x) => (Z.u(x) >= 0 ? Math.sqrt(Z.u(x)) : NaN);
      g += courbe(X, Y, r, BLEU, 2.8, x0, x1, ym, "vz-haut");
      if (st.car) g += courbe(X, Y, (x) => -r(x), BLEU, 2.4, x0, x1, ym, "vz-bas").replace(/stroke-width:2.4/g, "stroke-width:2.4;stroke-dasharray:6 4");
      g += courbe(X, Y, Z.d, OR, 2.4, x0, x1, ym);
      const pts = st.car ? Z.sol2 : ctl.vraies(st.e);
      pts.forEach((x) => { const y = Z.d(x), par = y < 0; g += par ? `<circle class="vz-par" cx="${X(x)}" cy="${Y(y)}" r="7" style="fill:none;stroke:${ROUGE};stroke-width:2.5"/>` : pt([X(x), Y(y)], 5.5, VERT, "vz-pt"); });
      if (st.car) { const lab = "−√(" + Z.ra + ")"; g += `<rect x="${X(4.2) - 4}" y="${Y(-2.9) - 11}" width="${lab.length * 6.6 + 8}" height="15" rx="3" style="fill:#fff;opacity:.9"/>` + TC(X(4.2), Y(-2.9), lab, 11, BLEU, 700, "start"); }
      const lab2 = "√(" + Z.ra + ")"; g += `<rect x="${X(-3.9) - 4}" y="${Y(3.6) - 11}" width="${lab2.length * 6.6 + 8}" height="15" rx="3" style="fill:#fff;opacity:.9"/>` + TC(X(-3.9), Y(3.6), lab2, 11, BLEU, 700, "start");
      g += seg([X(st.x), Y(-4.4)], [X(st.x), Y(ym)], "var(--ink-soft)", 1, "2 3");
      svg.innerHTML = g;
      const x = st.x, u = Z.u(x), d = Z.d(x), gs = u >= 0 ? Math.sqrt(u) : NaN;
      let txt = `<div><b>${st.car ? Z.t2 : Z.t}</b>${st.car ? ` <span class="small">(les deux membres élevés au carré)</span>` : ""}</div>`;
      txt += `<div>x = ${nb(x, 2)} : gauche <b style="color:${BLEU}">${u < 0 ? "√ d'un négatif : impossible" : "√" + nb(u, 2) + " = " + nb(gs, 3)}</b> ; droite <b style="color:${ORF}">${nb(d, 3)}</b>${u >= 0 && Math.abs(gs - d) < 1e-9 ? ` <b style="color:${VERT}">égaux</b>` : ""}</div>`;
      txt += `<div class="small">Au carré : ${nb(u, 2)} et ${nb(d * d, 3)}${Math.abs(u - d * d) < 1e-9 ? ` <b style="color:${u >= 0 && Math.abs(gs - d) < 1e-9 ? VERT : ROUGE}">égaux</b>${d < 0 ? " — mais pas les membres : le carré a effacé le signe de " + nb(d, 3) : ""}` : ""}</div>`;
      if (st.car) { const par = Z.sol2.filter((z) => Z.d(z) < 0);
        txt += `<div>Après le carré : x = ${Z.sol2.map((z) => nb(z, 0)).join(" ou x = ")}. ${par.length ? `<b class="vz-v" style="color:${ROUGE}">x = ${par.map((z) => nb(z, 0)).join(", ")} : le membre de droite y est négatif, le point est sur la branche −√ ; une racine n'est jamais négative : solution parasite, rejetée.</b>` : `<b class="vz-v" style="color:${VERT}">Les deux points sont sur la vraie branche (membre de droite ≥ 0) : deux solutions.</b>`}</div>`; }
      else txt += `<div class="small muted">Appuie sur « Élever au carré » : que devient la courbe bleue ?</div>`;
      if (st.vus.size >= 2) txt += `<div class="small vz-fin"><b>Élever au carré, c'est résoudre aussi −√(…) = … : on peut gagner des solutions. On vérifie toujours chaque solution dans l'équation de départ (ou on exige que le membre de droite soit ≥ 0).</b></div>`;
      out.innerHTML = txt;
      bc.textContent = st.car ? "↺ Revenir à l'équation de départ" : "² Élever au carré";
      if (+ix.value !== st.x) ix.value = st.x;
    };
    const setX = (v) => { st.x = cl(Math.round(+v * 2) / 2, -4, 6); draw(); };
    const carre = (on) => { st.car = on === undefined ? !st.car : !!on; if (st.car) st.vus.add(st.e); draw(); };
    const eq = (k) => { st.e = k; st.car = false; presse(box, ".vz-e", k); draw(); };
    segOn(box, ".vz-e", eq); ix.addEventListener("input", () => setX(ix.value)); bc.onclick = () => carre();
    Object.assign(ctl, { setX, carre, eq }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { branche });
  // ---------- L9-7. Équations impossibles ou indéterminées : chaque membre est une droite (eqspec : 1re Collège, MP) ----------
  // Membre de gauche fixe 2(x − 1) + 1 = 2x − 1 ; membre de droite mx + p réglé par l'élève (curseurs). Les droites se croisent :
  // une solution ; parallèles : l'écart reste le même partout, aucune solution (0x = p + 1) ; confondues : tout x convient
  // (0x = 0). Jamais 3x + 1 = 3x + 4 (Devine), 2x + 3 = 2x + 5, 3(x + 1) = 3x + 3, 4x + 1 = x + 1 (défis) : le membre de gauche
  // 2x − 1 ne figure dans aucun.
  const membres = (box) => {
    const X = (x) => 160 + x * 26, Y = (y) => 108 - y * 13, x0 = -5.5, x1 = 5.5, ym = 7.6;
    const st = { m: 1, p: 2, vus: new Set() };
    box.innerHTML = `<p class="vz-sens">Chaque membre d'une équation est une droite : la solution est là où elles se croisent.</p>
      <svg class="fig vz-fig" viewBox="0 0 320 214" role="img" aria-label="les deux membres d'une équation du premier degré, dessinés comme deux droites"></svg>
      ${range("vz-m", "Nombre devant x à droite (m)", -2, 4, 0.5, st.m)}${range("vz-p", "Nombre seul à droite (p)", -4, 4, 1, st.p)}
      <div class="vz-out" aria-live="polite"></div>`;
    const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), im = box.querySelector(".vz-m input"), ip = box.querySelector(".vz-p input");
    const G = (x) => 2 * x - 1, Dr = (x) => st.m * x + st.p;
    const cas = () => (st.m !== 2 ? "une" : st.p === -1 ? "toutes" : "aucune");
    const ctl = { st, kind: "membres", G, Dr, cas };
    const ecr = (m, p) => { const a = m === 0 ? "" : (m === 1 ? "x" : m === -1 ? "−x" : nb(m, 2) + "x"), b = p === 0 ? "" : (p < 0 ? " − " + nb(-p, 0) : (a ? " + " : "") + nb(p, 0)); return (a + b) || "0"; };
    ctl.ecr = ecr;
    const draw = () => {
      let g = "";
      for (let x = -5; x <= 5; x++) g += seg([X(x), Y(-7.6)], [X(x), Y(ym)], "var(--line, #dde3ea)", 0.7);
      for (let y = -7; y <= 7; y++) g += seg([X(x0), Y(y)], [X(x1), Y(y)], "var(--line, #dde3ea)", 0.7);
      g += seg([X(x0), Y(0)], [X(x1), Y(0)], "var(--ink)", 1.3) + seg([X(0), Y(-7.6)], [X(0), Y(ym)], "var(--ink)", 1.3);
      for (let x = -4; x <= 4; x += 2) if (x) g += TC(X(x), Y(0) + 13, nb(x, 0), 9.5, "var(--ink-soft)", 600);
      const c = cas();
      g += courbe(X, Y, Dr, OR, c === "toutes" ? 7 : 2.6, x0, x1, ym, "vz-dr") + courbe(X, Y, G, BLEU, 2.6, x0, x1, ym, "vz-ga");
      if (c === "une") { const xs = (st.p + 1) / (2 - st.m), ys = G(xs); if (Math.abs(xs) <= 5.5 && Math.abs(ys) <= 7.6) g += pt([X(xs), Y(ys)], 5.5, VERT, "vz-pt") + seg([X(xs), Y(ys)], [X(xs), Y(0)], VERT, 1.6, "4 3"); }
      if (c === "aucune") for (const x of [-3, 0, 3]) { const a = G(x), b = Dr(x); if (Math.max(Math.abs(a), Math.abs(b)) <= 7.6) g += seg([X(x), Y(a)], [X(x), Y(b)], ROUGE, 2, "", "vz-ecart"); }
      const lg = "à gauche   2x − 1", ld = "à droite   " + ecr(st.m, st.p);
      g += `<rect x="6" y="4" width="${Math.max(lg.length, ld.length) * 6.3 + 10}" height="34" rx="4" style="fill:#fff;opacity:.92"/>` + TC(12, 18, lg, 11, BLEU, 700, "start") + TC(12, 33, ld, 11, ORF, 700, "start");
      svg.innerHTML = g;
      const k = 2 - st.m, r = st.p + 1;
      let txt = `<div><b>2(x − 1) + 1 = ${ecr(st.m, st.p)}</b></div><div class="small">On regroupe les x à gauche, les nombres à droite : <b>${k === 0 ? "0x" : ecr(k, 0)} = ${nb(r, 0)}</b></div>`;
      txt += c === "une" ? `<div>Les droites se croisent une fois : <b class="vz-v" style="color:${VERT}">une solution, x = ${nb((st.p + 1) / (2 - st.m), 3)}</b></div>`
        : c === "aucune" ? `<div>Même pente : les droites sont parallèles, l'écart vaut toujours ${nb(Math.abs(r), 0)}. <b class="vz-v" style="color:${ROUGE}">0x = ${nb(r, 0)} : aucune solution</b> (impossible).</div>`
        : `<div>Les deux droites sont confondues : les membres sont égaux pour tout x. <b class="vz-v" style="color:${VERT}">0x = 0 : tous les nombres sont solutions</b> (indéterminée).</div>`;
      st.vus.add(c);
      txt += st.vus.size >= 3 ? `<div class="small vz-fin"><b>Quand les x disparaissent (0x = …), les deux membres ont la même pente : si les nombres seuls diffèrent, jamais égaux (aucune solution) ; s'ils sont égaux aussi, toujours égaux (une infinité).</b></div>`
        : `<div class="small muted">Règle m et p : trouve des droites qui se croisent, des parallèles, puis des droites confondues.</div>`;
      out.innerHTML = txt;
      if (+im.value !== st.m) im.value = st.m; if (+ip.value !== st.p) ip.value = st.p;
    };
    const set = (m, p) => { if (m !== null && m !== undefined) st.m = cl(Math.round(+m * 2) / 2, -2, 4); if (p !== null && p !== undefined) st.p = cl(Math.round(+p), -4, 4); draw(); };
    im.addEventListener("input", () => set(im.value)); ip.addEventListener("input", () => set(null, ip.value));
    Object.assign(ctl, { set }); draw(); box.__visu = ctl; return ctl;
  };
  Object.assign(VISU, { membres });
})();
