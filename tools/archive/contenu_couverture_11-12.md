# /contenu couverture « Je sais… » — 11.12.2026 (branche agent/couverture)

Mission : MUST 2, ≥ 9 formes par ligne « Je sais… » (et ≥ 3 par niveau), 11e puis 10e puis 9e ; lignes du 09.12 inchangées.

## Commits

- ecb34c8 — 11e : 16 lignes complétées (formes nouvelles + liens FORMES), difficulte_exp complété.
- d65947f — 10e : riche_10.js : interprétation d'expressions, Pythagore (hypoténuse), rotation (2 lignes), grandmanq N3 ;
  liens 10e et 9e dans tools/ref_co.py, tests/suisse_ref.js régénéré ; correctif 11e expr-graphe-pb (figure) ;
  solides N3 10e : pyr-inverse-aretes et pyr-inverse-faces dans une case chacune (le test parcours niv10 tirait 4/60) ;
  src/app.js (hors périmètre /contenu, à valider par /app) : plus d'échange d'automatisme juste après la leçon de la notion
  (court.html instable ~40 % : leçon de litinterp puis automatisme de fracadd, bug latent révélé par les nouveaux tirages 9e).
- 08b7679 — 9e : riche_9.js : fractions (représentation, périodiques).

## Mesures (tools/must.py, lignes ≥ 9 formes ; 30 graines par niveau)

| classe | avant | après |
|---|---|---|
| 11e | 50/66 | 66/66 |
| 10e | 78/82 | 82/82 |
| 9e | 57/59 | 59/59 |

Sonde `python3 tools/difficulte.py CH10` : notions conformes 11/34 → 12/34.
- grandmanq N3 : accord 0 % → 20 %, niveau estimé 1,6 → 2,1, drapeau « N3 souvent estimé 1 » levé
  (3 vrais problèmes : dalles-dim, cadre-perim, mur-hauteur ; r-aire au N3 seul, tri-meme-aire au N2, repere longueur-lue au N1 conservés).
- pyth : conforme (N3 accord 80 %).
- rotation : drapeau « N3 faisable de tête » levé ; accord N3 toujours 0 % (heuristique).
- litconv : N3 accord 40 % → 5 % (interp-groupe / interp-erreur / interp-compare estimées N2 par l'heuristique) — à juger.

## Formes nouvelles (ctx)

11e : point-courbe-puiss, image-puiss-frac, antecedent-puiss, coef-puiss, puiss-rapport, racine-dec, point-parabole,
para-min-tableau, pente-sens, interp-choix, vidange, ordonnee-lue, expr-choix, expr-graphe-pb, justif-vf, justif-relation,
boule-formule, billes-fonte, dome-peinture, patron-pyr-faces, patron-arete, patron-hauteur, patron-feuille ; liens de formes
existantes (repere, intrus-tableau, hyp, cath, cath-fig, carrecercle, negatif, v27-dist-*, aire-cadre, prog-dist, rapport-fig,
chaine-proprietes, volcomp boite-balles / vase-bille pour 11GM2.05).
10e : interp-groupe, interp-erreur, interp-compare (10FA1.05) ; hyp-unites (N2, QCM), hyp-angles, hyp-egalite-fausse (10GM4.01) ;
demi-tour-centre, carre-sommets (10ES3.01) ; aiguille-inverse, centre-demi-tour, polygone-sommets (10ES3.02) ; gm dalles-dim,
cadre-perim, mur-hauteur (grandmanq N3).
9e : repr-carreaux, repr-droite-inverse (9NO6.01) ; per-choix, per-simplifier, per-note (9NO6.06).

## Lignes « en classe »

11e (rapport seul) : tangente (11ES2.04) = décision du 30.11, rien ; priorités de la calculatrice = exerçable (prédire
l'affichage d'une suite de touches) ; système graphique = exerçable avec sys2 lecture-graphe et fctlec inter-lue, mais la
maquette le marque @?.
9e (proposition, rien fait) — exerçables : calculatrice et ordre des opérations (9NO2.08, prédire l'affichage) ; vocabulaire
point / droite / demi-droite / segment (9ES1.01, reconnaître une notation sur une figure) ; angle au rapporteur (9ES1.06,
lecture d'un rapporteur dessiné) ; cercle rayon / diamètre (9ES2.01) ; hauteurs, médianes, cercles inscrit/circonscrit
(9ES3.03–05, reconnaître la droite remarquable sur une figure) ; développement du cube / pavé (9ES4.02, quel patron se replie) ;
diagramme (9DO1.02, choisir la graduation / le diagramme juste). Restent en classe : tracer parallèles/perpendiculaires,
croquis puis dessin précis, distance point-droite (@?), construire quadrilatères et triangles, perspective (9ES4.03).

## Tests

Suite complète verte sur 08b7679 (124 pages). Historique : 3 pages rouges au 1er passage 11e (difficulte_exp, proba hors ]0;1[ capture / roue-angle reformulées avec
« Combien », corrige_valeur persp-segments) puis 3 au passage 10e–9e (difficulte_exp, × entre deux nombres dans cadre-perim,
solides N3 parcours niv10), puis court.html (échange d'automatisme après une leçon, app.js) ; tous corrigés, seuils et plafonds inchangés. tests/difficulte_exp.js : ajouts seulement.

## Planche

~/Projets/5min2maths-presentation/controle/couverture_11-12/index.html (copie Dropbox) : 88 questions, 20 figures,
captures 360 px dans captures/, boutons OK / À revoir, export « Télécharger ».

## À décider

1. litconv N3 (interprétation) : l'heuristique les estime N2 ; garder au N3 ou descendre au N2 ?
2. Proba capture / roue-angle reformulées en « Combien … » (règle du domaine ]0;1[).
3. volcomp lié à 11GM2.05 (boule : boîte de balles, vase et bille) ; 11GM1.01 compte des formes aussi comptées en 11GM1.02.
4. Lignes 9e « en classe » exerçables (liste ci-dessus) : lesquelles ouvrir ?
