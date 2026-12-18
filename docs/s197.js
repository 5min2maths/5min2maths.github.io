











const VISU=(()=>{
const pret=(ks)=>ks.every((k)=>typeof VISU[k]==="function");

const load=(ks)=>(VISU._h&&(!ks||pret(ks))?Promise.resolve()
:typeof window.loadPack==="function"?window.loadPack("v"):Promise.reject(new Error("visualisations absentes")));


const monte=(box,v)=>{
if(!Array.isArray(v))return VISU[v](box);
box.innerHTML=`<div class="seg vz-quel" role="group" aria-label="visualisation">${v.map((k,i)=>`<button type="button" data-v="${k}" aria-pressed="${!i}">${VISU.COURT[k]||VISU.TITRES[k]}</button>`).join("")}</div><div class="stack vz-in"></div>`;
const inn=box.querySelector(".vz-in"),go=(k)=>{box.querySelectorAll(".vz-quel button").forEach((b)=>b.setAttribute("aria-pressed",String(b.dataset.v===k)));box.__visu=VISU[k](inn);return box.__visu;};
box.querySelectorAll(".vz-quel button").forEach((b)=>(b.onclick=()=>go(b.dataset.v)));
box.__vizs=v;return go(v[0]);
};


const mount=(box,v)=>{
const ks=Array.isArray(v)?v:[v];
if(pret(ks))return monte(box,v);
box.innerHTML=`<p class="small muted vz-charge" role="status">Chargement de l'animation…</p>`;
box.__visuP=load(ks).then(()=>(box.isConnected&&pret(ks)?monte(box,v):null),()=>{
box.innerHTML=`<p class="small muted vz-charge" role="status">Pas de connexion : l'animation n'est pas encore sur cet appareil.</p><button type="button" class="btn-ghost small vz-reessai">Réessayer</button>`;
box.querySelector(".vz-reessai").onclick=()=>mount(box,v);
return null;
});
return null;
};
return{
lesson:{},mount,load,
TITRES:{
idrem:"Identités remarquables en aires",pyth:"Pythagore en déplaçant des triangles",
debit:"Débit d'eau et intégrale",revol:"Solide de révolution",deriv:"Dérivée : la sécante devient la tangente",
agrand:"Agrandir : longueurs, aires, volumes",pyrcube:"Pyramide : le tiers du cube",pente:"Pente : le même escalier partout",disque:"Aire du disque : des parts en rectangle",balance:"L'équation est une balance",
factor:"Factoriser : ranger les tuiles en rectangle",systeme:"Système : deux droites qui se croisent",archimede:"Archimède : cône, demi-boule, cylindre",frequence:"Fréquence et probabilité : lancer un dé",
arbre:"Arbre de probabilités : on multiplie sur une branche",homothetie:"Homothétie : centre O, rapport k",sci:"Notation scientifique : de l'atome à la galaxie",tableau:"Tableau de valeurs → points → courbe",
parabole:"Parabole : ouverture, sommet, zéros",cercletrig:"Cercle trigonométrique : cos et sin",vecteurs:"Vecteurs : somme et multiplication par un réel",
reciproque:"Réciproque : le reflet dans la droite y = x",expln:"Exponentielle et logarithme : le reflet dans y = x",
expolin:"Doubler contre ajouter : exponentielle et linéaire",
moities:"1/2 + 1/4 + 1/8 + … : un carré rempli par moitiés",quarts:"1/4 + 1/16 + … : trois couleurs égales",
distance:"Valeur absolue : une distance sur la droite graduée",
limite:"Limite : zoomer sur la courbe",limiteinf:"Limite à l'infini : dézoomer",
galton:"Planche de Galton : la loi binomiale",cloche:"Loi binomiale → courbe en cloche",
riemann:"Aire sous la courbe : des rectangles de plus en plus fins",foisi:"Multiplier par i : un quart de tour",
matrice:"Matrice : le carré unité devient un parallélogramme",bayes:"Bayes : le carré unité découpé",
pommier:"Le pommier : un arbre de factorisation",prison:"La racine est une prison",
corde:"Relatifs : le tir à la corde",
venn:"PGDC et PPMC : les pommes dans deux cercles",

rectangle4:"La double distributivité est un rectangle découpé en 4",identites:"Identités remarquables en aires",
tuyaux:"Un programme de calcul est une suite de tuyaux",
ombre:"Thalès : l'ombre au soleil",echelle:"Trigonométrie : l'échelle contre le mur",
unites:"Unités d'aire et de volume : × 100, × 1'000",restes:"Un décimal périodique, c'est la roue des restes",
paralleles:"Angles et parallèles : les angles jumeaux",film:"(−) · (−) : le film à l'envers",
rubans:"Diviser par une fraction : les rubans",roue:"Le périmètre du cercle : la roue qui fait un tour",
calque:"Rotation : le papier calque et la punaise",taxi:"Fonction affine : le compteur du taxi",
pctsucc:"+20 % puis −20 % : pas de retour au départ",equilibre:"La moyenne est le point d'équilibre",
coins:"Somme des angles : les coins déchirés",decoupe:"Aire : découper et déplacer",parts:"Fractions : des parts de même taille",propor:"Proportionnel ou pas : le tableau et le graphique",cent:"Pourcentage : 100 petits carrés",graduee:"Décimaux : la droite graduée qui zoome",pliage:"Symétrie : plier la feuille",euclide:"PGDC : le plus grand carré (Euclide)",echiquier:"Puissances : le riz sur l'échiquier",tranches:"Volume du prisme : des tranches empilées",enclos:"Même périmètre, aire différente",batons:"Peut-on fermer le triangle ?",patron:"Le patron qui se plie",carte:"L'échelle de la carte",mediane:"La médiane : l'élève du milieu",trains:"Deux trains, un graphique",loupe:"La loupe sur la courbe",convexe:"Convexité : la tangente qui glisse",toile:"Suite récurrente : l'escalier",
produit:"Produit nul : le rectangle qui s'aplatit",equerre:"Cercle de Thalès : l'équerre qui glisse",charniere:"Réciproque de Pythagore : la charnière",tenues:"Dénombrer : les tenues forment un tableau",miroir:"Inéquations : le demi-tour des négatifs",decale:"f(x − a) + b : le graphe qui glisse",exactes:"Valeurs exactes : deux triangles à couper",gravite:"Les médianes : toujours un point commun, aux deux tiers",
apotheme:"Pyramide : le triangle rectangle caché",signe:"Le signe d'une parabole : au-dessus ou au-dessous de l'axe",hauteur:"Hauteur et Euclide : un carré et un rectangle de même aire",fantome:"Taux de variation moyen : la voiture fantôme",zones:"Système d'inéquations : là où les deux zones se recouvrent",verticale:"Graphe d'une fonction : la règle verticale",horizontale:"Équations trigonométriques : deux points par tour",hyperbole:"Fonction inverse : le rectangle qui garde son aire",reunion:"« A ou B » : le milieu compté deux fois",diagonales:"Quadrilatères : ce sont les diagonales qui décident",camembert:"Diagramme circulaire : des parts de 360°",hauteurs:"Les trois hauteurs : une seule aire",compas:"Cercle et disque : le compas",regleh:"Injective : la règle horizontale",kashi:"Triangle quelconque : la charnière",deroule:"Aire latérale : le prisme et le cylindre déroulés",pizza:"Polygone régulier : les parts de pizza",champ:"Équation différentielle : suivre le courant",pythcercle:"Équation du cercle : Pythagore du point qui tourne",lagrange:"Lagrange : la tangente parallèle à la corde",
inscrit:"Angle inscrit : la moitié de l'angle au centre",diviseurs:"Diviseurs : ranger les carrés en rectangles",ensembles:"Ensembles de nombres : ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ",carre:"Compléter le carré : le coin qui manque",cone:"Le cône déroulé : une part de disque",trigsim:"Trigonométrie : agrandir le triangle, les rapports restent",boite:"Boîte à moustaches : déplacer les valeurs",
images:"Une image, combien de préimages ?",domaine:"Domaine : la machine qui casse",barres:"Mettre en équation : le modèle en barres",oignon:"Transformer une formule : éplucher l'oignon",horaire:"Vitesse : la pente du graphe distance-temps",densite:"Masse volumique : la pente de chaque matière",intersection:"Parabole et droite : combien de points communs",parasite:"Équation rationnelle : la solution parasite",
allumettes:"Lire une expression : les allumettes",niveler:"Démontrer : un rangement qui marche pour tous les n",semblables:"Réduire : les tuiles qui grandissent ensemble",diagpave:"Pythagore dans le pavé : la grande diagonale",patates:"Si P, alors Q : la patate dans la patate",branche:"Équation avec racine : la branche cachée",membres:"Aucune ou toutes les solutions : deux droites",
},
COURT:{images:"Image et préimages",domaine:"Machine qui casse",barres:"Barres",oignon:"Oignon",horaire:"Graphe distance-temps",densite:"Masse et volume",intersection:"Points communs",parasite:"Solution parasite",trigsim:"Agrandir le triangle",echelle:"Échelle",boite:"Boîte à moustaches",cone:"Cône déroulé",carre:"Compléter le carré",parabole:"Parabole",inscrit:"Angle inscrit",diviseurs:"Rangées",paralleles:"Parallèles",toile:"Escalier",moities:"Moitiés",loupe:"Loupe",deriv:"Sécante → tangente",trains:"Deux trains",systeme:"Deux droites",mediane:"Médiane",equilibre:"Moyenne (équilibre)",batons:"Trois bâtons",coins:"Coins déchirés",enclos:"Enclos de 20 m",decoupe:"Découper",tranches:"Tranches",euclide:"Carrés (Euclide)",pliage:"Pliage",cent:"100 carrés",graduee:"Droite qui zoome",pctsucc:"Hausse puis baisse",taxi:"Taxi",pente:"Escalier",film:"Film à l'envers",roue:"Périmètre (roue)",disque:"Aire (parts)",pommier:"Pommier",prison:"Prison",venn:"Deux cercles",corde:"Tir à la corde",debit:"Débit",riemann:"Rectangles",pyrcube:"Pyramide",archimede:"Boule (Archimède)",frequence:"Fréquence",arbre:"Arbre",agrand:"Agrandir",homothetie:"Homothétie",sci:"Atome → galaxie",unites:"Unités",ombre:"Ombre au soleil"},



FORMAT:["idrem","pyth","debit","revol","deriv","pyrcube","pente","disque","balance","factor","systeme","archimede","frequence","homothetie","parabole","cercletrig","vecteurs","reciproque","expln","distance","limite","limiteinf","galton","cloche","riemann","foisi","matrice","pommier","prison","corde","venn","rectangle4","identites","tuyaux","ombre","echelle","unites","restes","paralleles","film","rubans","taxi","equilibre","coins","decoupe","parts","cent","graduee","pliage","echiquier","tranches","enclos","batons","patron","carte","mediane","trains","loupe","convexe","toile","produit","equerre","charniere","tenues","miroir","decale","gravite","apotheme","signe","hauteur","fantome","zones","verticale","horizontale","hyperbole","reunion","diagonales","camembert","hauteurs","compas","regleh","pizza","champ","pythcercle","lagrange","inscrit","diviseurs","ensembles","carre","boite","images","domaine","oignon","densite","intersection","parasite","allumettes","niveler","semblables","patates","branche","membres"],

};
})();





VISU.SUITE={"equilibre|diagr":"~moyenne moy-* notes","coins|angtri":"~°","batons|angtri":"",
"pommier|premiers":"recompose decomp-* carre-decomp carre-parfait petit-facteur grand-facteur* nb-facteurs nb-distincts exposant simplifier-premiers ~décompos",
"diviseurs|premiers":"premier-* compte-premiers compter-premiers est-premier lequel-premier petit-facteur","restes|fracconv":"per* f2d f2d3",
"unites|sci":"cm2 cm3 dm3 km2 km3 km6 mm2 conv-*","enclos|perim":"meme-perim","decoupe|aire1":"tri-* hauteur-hyp","enclos|aire1":"",
"patron|volpave":"cube-aire pave-aire cube-arete boite-ouverte","diagonales|quadri":"nature nature-quadri* diag-long para-diag proprietes rect-diag* vrai-faux losange-diag",
"pliage|symetries":"sym-ox v27-sym-* axe-repere image-axe","corde|rel":"addition dec-rel dec-somme moins-negatif plongeur temperature denivele ecart-temp suite",
"film|rel":"division dec-division* dec-produit prod-signes produit regle-signes signe-produit div-manquant partage-dette variation nb-negatifs puiss-par puiss-comp",
"archimede|vol":"","rubans|fracmul":"division escargot erreur eval-div bouteilles ruban parendiv inverse",
"cent|pct":"- hausse-depart baisse-depart club-depart barres-pct-hausse-depart barres-pct-baisse-depart",
"disque|disque":"a-* sect-* formule-secteur rayon-aire parts demi-disque couronne secteur-angle arroseur chevre","frequence|proba":"freq-* frequence frequence-attendue estimer-composition de-*",
"densite|gquot":"~masse","paralleles|angles":"adjacent alternes* co-internes correspondants deux-etapes justif-* oppose para-* paralleles-ou-non plat* propriete chaine-proprietes equation",
"inscrit|angles":"inscrit* meme-arc* quadri-inscrit iso-rayons isocele equation-cercle chaine-cercle chaine-diametre trou-cercle","tenues|denombr":"- poignees tournoi tournoi-ar diagonales",
"pyrcube|volcone":"pyr pyr-base pyrrect pyrcube pyr-apotheme cone cornet conegen cone-approx conr-k","archimede|volcone":"boule boule-* sphere sphere-* demiboule billes-fonte cone cyl-k",
"hyperbole|racinv":"inv-* image-inv preimage-inv","gravite|droitesrem":"CG GM mediane isocele-G","reunion|probaxiomes":"reunion intersection a-seulement incompatibles sondage-* jass",
"lagrange|derivth":"rolle* lagrange-* tangente-horizontale-delta radar-taf majoration","equilibre|varalea":"esperance jeu-* loi-manquante transformation-E mise-equitable urne-esperance valeur-inconnue",
"equilibre|statdesc":"moyenne-classes affine-m-* ajout-valeur deux-groupes effectif-inconnu","camembert|statfreq":"angle angle-vers-*","equilibre|stats":"moyenne ponderee decalage-moyenne valeur-manquante classes-moy",
"mediane|stats":"mediane-* classe-mediane","carre|f2formes":"canon-* sommet-canon canonique-lue sommet-frac"};


