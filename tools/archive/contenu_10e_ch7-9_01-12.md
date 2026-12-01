# /contenu — 01.12 d (branche `agent/contenu`, seul agent) : 10e chapitres 7 à 9 « prêts pour le test »

Suite des chapitres 1 à 6 (rapports `contenu_3d11-10e_01-12b.md`, `contenu_10e_ch2-6_01-12.md`). Même mécanisme : une entrée
VARX par niveau réservée à la 10e (`f.co = [10]`, `f.only`, `f.d10`), posée à la fin de `src/riche_10.js` (même IIFE que les
chapitres 2 à 6, avant le repère `//@@SUITE@@` ; paquet 10s, 10e seule) ; TECH et COMPS de 10e par accesseurs ; niveaux =
difficulté (1 = automatismes de 10e, 2 = enchaînement, 3 = niveau de l'évaluation), au moins 3 techniques et 4 formes à
chaque niveau. Les formes « nickel » du 28.11 sont gardées et reprises par leur ctx (`old`) ; 20 formes seulement sont
nouvelles (poids : +10 Ko gzip pour 12 notions, contre +25 Ko pour les chapitres 2 à 6).

Modèles (données ; aucune donnée d'élève, aucun fichier de notes ouvert) : propositions d'évaluation commune 10e LS et LC v0
(`<établissement>/Groupe Maths/Eval commune 10eme/`) : Q8 (2x · (−3x²) · x³ ; −2x(x² − 4x + 3) ; 3(2y − 1) − 2(y − 4) ;
LC 3xy · 2x + (−5x²y)), Q9 (a² − 2ab + b pour a = −3, b = 2), Q10 (terrasse 3x sur 4 moins un carré de côté x : aire,
périmètre, valeurs pour x = 2), Q15 (isocèle de base 10 et de côtés 13 : hauteur puis aire), Q16 LS (boîte 6 × 8 × 24) et
LC (poutre de 12 m, câble de 20 m), Q17 (5x − 3 = 2x + 9 ; 2(x − 1) = 7 − x ; père trois fois l'âge de sa fille, double
dans 12 ans ; LC 7 − 3x = x − 5, trois entiers consécutifs) ; MER 10e (Livre 10E 2025 : FA170, FA198–FA219, GM61 « Où est
l'hypoténuse ? ») ; `tools/niveau_910.md` (E10-7-*, E10-9-*). Plan de 10e respecté : simple distributivité seulement, pas de
réciproque de Pythagore, pas de a√b.

## Commits
| commit | contenu |
|---|---|
| (voir `git log agent/contenu`) | 10e ch. 7 à 9 (`src/riche_10.js`, `src/engine.js` HORS_CO monomes, `src/figures.js` FIG.notchRect, `src/variantes.js` « + 0 » de paren3, référentiel, tests, registre de niveau, ETAT) |

## Par chapitre (formes NOUVELLES en gras ; toutes réservées à la 10e)

### 7. Calcul littéral (10FA1.01–09 ; valnum, litelab, reduire, distrib, monomes, litconv)
- valnum : formes existantes réparties (une lettre, deux lettres, décimaux / fractions, formules) ; **formule des degrés
  Fahrenheit avec C négatif** (formule avec relatifs, niveaux 1–2).
- litelab : **traduire puis réduire** (« le triple de la somme de x et de 5, augmenté du quintuple de x ») ; **terrasse**
  (Q10 : aire 12x − x², périmètre 6x + 8 = celui du rectangle, aire pour x = n) avec la figure `FIG.notchRect` (rectangle
  moins un carré dans un coin).
- reduire : **produit puis réduction** (LC Q8c, aussi en monomes) ; **réduire et ordonner jusqu'au degré 6** (LS).
- distrib : **−kx(ax² + bx + c)** (Q8b) ; **k(ax + b) + cx** au niveau 1 (FA170, avec k = 1,5).
- monomes : **trois facteurs, degré ≤ 6** (Q8a). Le niveau 3 revient en 10e (HORS_CO : `monomes` niveau 3 retiré seulement
  hors des niveaux de 10e) avec un contenu nouveau, ni quotient ni racine (À DÉCIDER n° 1).
- litconv : **interpréter une expression** (10FA1.05, rattachée : quelle phrase traduit k(x + a), kx − a, x² + a, (x + a)² ?
  que représente nx + p au cinéma, 2x + 2(x + a) pour un rectangle, 2x + a pour deux âges ?) ; « même valeur » (une
  équation, avant le chapitre 9) n'est plus servi en 10e.

### 8. Théorème de Pythagore (10GM4.01–05 ; pyth, pythfig)
- pyth : **identifier l'hypoténuse** (rectangle en Q ; ou trois longueurs) et **quelle égalité est juste ?** (10GM4.01,
  rattachée) ; formes existantes réparties : hypoténuse, cathète, problèmes en plusieurs étapes (parc, terrain, jogging,
  hauteur issue de l'angle droit).
- pythfig : **isocèle : hauteur puis aire** (Q15, figure GF.isoH) ; **poutre et câble** (Q16 LC, croquis à faire par
  l'élève) ; **grande diagonale d'une boîte en deux étapes** (Q16 LS, figure FIG.box ; boîte en cm, caisse ou aquarium en dm).

### 9. Équations (10FA2.01–05 ; eq1, eqfrac, eqverif, probeq)
- eq1 : **a(x − b) = c − dx** (Q17b) ; formes existantes réparties (ax + b = c ; deux membres ; parenthèses ; aucune / toutes
  les solutions, paramètre). Corrigé de paren3 : plus de « 2x + 0 » (`src/variantes.js`).
- eqfrac : **« Si l'on ajoute a au tiers d'un nombre, on obtient la moitié de ce nombre »** (MER 10e, E10-9-4).
- eqverif : formes de base étiquetées (lequel, lequel-rel, combien-x2) ; tester dans une équation avec x² (E10-9-3, sans la
  résoudre) dès le niveau 1.
- probeq : **père n fois l'âge de son enfant, double / triple dans k ans** (Q17c) ; formes existantes par technique (nombres
  et âges, deux sortes d'objets, géométrie, prix et pourcentages).

## Engine et référentiel
- `src/engine.js` : HORS_CO[10].monomes = niveau 3 hors des niveaux de 10e (comme racenc 2 et puiss 3 le 01.12 c).
- `tools/ref_co.py` → `src/ref_co.js` : 10FA1, 10GM4, 10FA2 par notions entières + formes par compétence (FORMES) ;
  **10FA1.05** (interpréter) et **10GM4.01** (identifier l'hypoténuse) rattachées ; 10FA2.04 = eqfrac + eq1 à parenthèses.
  10e : 78 compétences sur 84 avec questions (76 avant).
- `tests/ref_co.js` : chapPret « 10e Calcul littéral », « 10e Pythagore », « 10e Équations » (compétences, une question de 10e
  par compétence au test complet, ≥ 3 techniques et ≥ 4 formes par niveau, toute forme servie a sa technique, toute forme de
  TECH est servie).
- `tools/niveau.json` : 12 notions de 10e « au niveau (01.12 d) ».

## Tests
- Sondes non commitées (`tests/_c10g`–`_c10j`, `tests/_cv10`) : profil 10e, 200 tirages par notion × niveau (techniques,
  formes, q.co = [10]) ; contrôle « réponse dans le corrigé » de `tests/corrige_valeur.js` sur 10'800 questions des chapitres 7
  à 9 (dernière étape = réponse, pièges ≠ réponse, zone rouge : TeX hors formule, signes collés) : 0 écart (un « 2x + 0 » de
  paren3 trouvé et corrigé) ; AnsShow (zone rouge) sur la réponse et chaque étape de 5'400 questions : 0 écart.
- Suite : corrige_valeur ×5 (ch, defis, fr, frl, rouge&n=4), questions#section=qcm, parcours#section=niv10, parcours#section=exemples30,
  ref_co, poids : 11 pages, aucun échec ; `tools/poids.py ordre` (39 contrôles) et `tools/test_nom.py` verts.
- Planches (formes nouvelles, 360 px) : `5min2maths-presentation/controle/litteral_10e/`, `pythagore_10e/`, `equations_10e/` (index.html).
- Poids : 10e 1447 → 1457 Ko gzip (+10), 11e 1531 → 1532 (+1 : référentiel, figure, HORS_CO) ; plafonds relevés de ces mesures.

## À décider (enseignant)
1. **monomes niveau 3** revient en 10e (décision du 30.11 : « LS, plus servi ») avec un contenu NOUVEAU sans quotient ni racine :
   trois facteurs jusqu'au degré 6 (Q8a de l'évaluation commune), produit puis réduction (LC Q8c). D'accord ?
2. **Tester dans une équation avec x²** (x² + 48 = 14x : lequel de ces nombres ?) dès le niveau 1 de eqverif (E10-9-3) : d'accord,
   ou seulement au niveau 3 ?
3. **Pyramides** (hauteur d'une pyramide régulière, apothème de la pyramide du Louvre) gardées au niveau 3 de pythfig (10GM4.05,
   « dans l'espace », LS) ?
4. Poutre et isocèle sans figure dans la consigne de l'évaluation (« faire un croquis ») : poutre sans figure, isocèle avec la
   figure GF.isoH. Garder ce choix ?

## Reste
- 10e ch. 10 (Proportionnalité : echelle, pctvar, pente, prop), 11 (Fonctions), 12 (Figures planes), 13 (Transformations),
  14 (Diagrammes) au standard TECH / chapPret.
- corrige_valeur construit sans profil : les formes réservées à une classe n'y passent pas (sondes en profil 10e à la place) → /entretien.
