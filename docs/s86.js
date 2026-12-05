











const VISU = (() => {
const pret = (ks) => ks.every((k) => typeof VISU[k] === "function");

const load = (ks) => (VISU._h && (!ks || pret(ks)) ? Promise.resolve()
: typeof window.loadPack === "function" ? window.loadPack("v") : Promise.reject(new Error("visualisations absentes")));


const monte = (box, v) => {
if (!Array.isArray(v)) return VISU[v](box);
box.innerHTML = `<div class="seg vz-quel" role="group" aria-label="visualisation">${v.map((k, i) => `<button type="button" data-v="${k}" aria-pressed="${!i}">${VISU.COURT[k] || VISU.TITRES[k]}</button>`).join("")}</div><div class="stack vz-in"></div>`;
const inn = box.querySelector(".vz-in"), go = (k) => { box.querySelectorAll(".vz-quel button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === k))); box.__visu = VISU[k](inn); return box.__visu; };
box.querySelectorAll(".vz-quel button").forEach((b) => (b.onclick = () => go(b.dataset.v)));
box.__vizs = v; return go(v[0]);
};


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
TITRES: {
idrem: "Identités remarquables en aires", pyth: "Pythagore en déplaçant des triangles",
debit: "Débit d'eau et intégrale", revol: "Solide de révolution", deriv: "Dérivée : la sécante devient la tangente",
agrand: "Agrandir : longueurs, aires, volumes", pyrcube: "Pyramide : le tiers du cube", pente: "Pente : le même escalier partout", disque: "Aire du disque : des parts en rectangle", balance: "Équation : une balance en équilibre",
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
},
COURT: { debit: "Débit", riemann: "Rectangles", pyrcube: "Pyramide", archimede: "Boule (Archimède)", frequence: "Fréquence", arbre: "Arbre", agrand: "Agrandir", homothetie: "Homothétie" },
};
})();


