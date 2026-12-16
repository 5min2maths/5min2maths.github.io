# /contenu pilote 1 — 16.12.2026 (branche agent/contenu)

Cahier validé par l'enseignant : `suivi/pistes_asie_cahier_2026-12-15.md`, « Pilote 1 : Trouve la première ligne fausse
et Qui a raison ? » (1a et 1b). Pilote 1 seulement (pas 2 ni 3). Cycle CO 9e–10e–11e (romand) ; France inchangée
(formes servies seulement si système CH, hors MP ; contrôle dans la page de test).

## Ce qui change

Nouveau fichier `src/reflexion.js` (dans build.py entre riche_mp34.js et curieux.js), trois morceaux :

| Morceau | Paquet / chapitre | Classes | Contenu |
|---|---|---|---|
| @2 | 9s, chapitre fracadd | 9e | Qui a raison ? (fracadd N2) |
| @4 | 10p, chapitres eq1 distrib reduire idrem | 10e, 11e (RETIRE_0212 ailleurs) | Trouve la première ligne fausse (moteur générique) |
| @6 | 10s, chapitres eq1 pctvar | 10e | Qui a raison ? (eq1 N2, pctvar N2) |

Les formes s'ajoutent aux entrées existantes de `VARX[id][lv]` (enveloppe : part fixe ≈ 0,12 du tirage de la classe,
mesurée 10–16 % via Engine.build) ; rien n'est retiré. ctx : `ligne-fausse`, `qui-a-raison`.

### 1a. Trouve la première ligne fausse

Calcul en 3 à 5 lignes, une seule fausse ; l'élève donne le numéro de la **première** ligne fausse (QCM numéroté,
pavé à choix). Les lignes après l'erreur en sont des conséquences justes (comme un vrai élève).

| Notion | Niveau | Classes | Écritures |
|---|---|---|---|
| eq1 | N2 | 10e, 11e | a(x+p) = cx+d ; m − (x+p) = cx+d ; m − bx = cx+d |
| eq1 | N3 | 10e, 11e | a(x+p) − b(x+q) = cx+d ; m − (bx+p) = c(x+q) |
| distrib | N2 | 10e, 11e | a(bx+p) − c(x+q) |
| distrib | N3 | 10e, 11e | (ax+p)(x+q) − c(x+r) |
| reduire | N2 | 10e, 11e | mx − (bx+p) + ex + n |
| idrem | N2 | 11e | (x+p)² − x(x+r) |

Catalogue d'erreurs : distributivité partielle, signe devant une parenthèse, double produit oublié, produit oublié,
constante qui change de côté sans changer de signe, signe d'un terme au regroupement, division par un coefficient
négatif (signe), soustraction au lieu de division. Position de l'erreur tirée uniformément (contrôlé : équilibrée).

- Mauvais numéro avant l'erreur : « La ligne (j) est juste : <raison>. L'erreur est plus bas. »
- Mauvais numéro après l'erreur : « La ligne (j) découle correctement de la ligne d'avant : l'erreur est plus haut. »
- Les messages ne citent jamais la bonne ligne ni la correction.
- **N3 « deux parties »** : la grille interdit le QCM au N3, donc la question demande la **bonne solution** (valeur de x
  ou expression réduite) ; le pas à pas = (1) numéro de la première ligne fausse (choix), (2) bonne solution. Le résultat
  faux de l'élève fictif est un piège (message dédié).

### 1b. Qui a raison ?

Deux élèves fictifs (prénoms variés), deux démarches ; choix (1) A, (2) B, (3) Les deux, (4) Aucun des deux.
« Les deux » = deux méthodes différentes et justes (jamais le même calcul recopié). N2 seulement.

| Notion | Classes | Méthodes justes | Erreurs |
|---|---|---|---|
| fracadd | 9e | dénominateur commun ppcm / produit puis simplification | (a+c)/(b+d) ; dénominateur changé sans le numérateur |
| eq1 | 10e | x à gauche / x à droite | signe en changeant de côté ; division |
| pctvar | 10e | coefficients multiplicateurs / prix successifs | pourcentages additionnés ; coefficient t/100 |

Réponses (1)–(4) tirées uniformément (contrôlé 20–30 % chacune). Messages par mauvais choix sans la réponse.

### Techniques (TECH : grille « Je sais… », test du Jour J)

Chaque forme rejoint la technique qu'elle exerce, dans la classe visée seulement (accesseur posé après ceux des classes,
copie : les tableaux partagés 9e / 11e ne sont pas modifiés) :

| Classe | Notion | Forme | Technique |
|---|---|---|---|
| 9e | fracadd | qui-a-raison | Dénominateur commun (PPMC) |
| 10e | eq1 | qui-a-raison / ligne-fausse | Inconnue dans les deux membres / Avec des parenthèses |
| 10e | distrib, reduire | ligne-fausse | Développer, puis réduire / Réduire (une lettre, 1er degré) |
| 10e | pctvar | qui-a-raison | Variations successives, pièges |
| 11e | eq1 | ligne-fausse | Trouver l'erreur dans une résolution |
| 11e | distrib | ligne-fausse | Développer et réduire une somme de produits |

(11e reduire et idrem : pas de TECH de classe.) Registres de tests mis à jour : `tests/difficulte_exp.js` (formes
prévues par niveau, 9e–11e) et `tools/diff_attr.json` (CH11|idrem|ligne-fausse, attributs lus : N2, QCM, 2 étapes).

### Défauts trouvés par la première suite complète et corrigés

- étapes « numéro de ligne » du pas à pas avec pavé à choix sans ⌨ (tests/ergo.html) : spec sans `choix`, comme les QCM
  existants (GS) ;
- corrigé N2 d'eq1 qui finissait par la solution (« x = 5 ») et non par la réponse (corrige_valeur) : il se termine
  maintenant par « Première ligne fausse : (k). » ;
- idrem : explication de l'erreur de regroupement « x² − x² = 0x² » → « = 0 ».

## Contrôles (tests/trouve_erreur.html, section « Pilote 1 »)

Lecture **indépendante** de chaque ligne (TeX → Expr ; équation : racine de chaque ligne ; expression : valeurs en
4 points) sur des milliers de tirages par forme et par classe :
- la première ligne qui diffère = réponse annoncée ; lignes précédentes justes ; conséquences justes après l'erreur ;
- N3 : bonne solution / expression recalculée, piège = résultat faux ; pas de QCM au N3 ;
- messages : n − 1 par question, orientés plus haut / plus bas, ne citent pas la bonne ligne ;
- Qui a raison : réponse recalculée, « les deux » = méthodes différentes, messages sans « les deux » / « aucun » ;
- commun : pas de NaN, trivialQ, Engine.mixHint (entrelacement), réponses et étapes acceptées, dernière étape = réponse ;
- rendu 360 px (question et correction) sans débordement ;
- part servie via Engine.build (600 graines, 9e–12e) : 10–16 %, 0 hors des classes visées ; jamais servi en France.

Résultat : tout est bon. Captures (MathJax réel, iframe 360 px) : `tests/_shots/contenu/pilote1/` (13, non suivies),
dont message de mauvais choix, correction N3, pctvar, fracadd.

Référence suisse (`tests/suisse_ref.js`) régénérée : 9 notions-profils changées, exactement les attendues
(10e distrib, eq1, pctvar, reduire ; 11e distrib, eq1, idrem, reduire ; 9e fracadd), 39'168 tirages.

## Poids (tests/poids.html, Ko gzip, plafonds inchangés)

| Classe | Avant | Après |
|---|---|---|
| 9e premier / tous chapitres | 1'135 (reste 3) | 1'135 (reste 3) / 1'137 |
| 10e premier / tous chapitres | 1'340 (reste 8) | 1'340 (reste 8) / 1'347 |
| 11e premier | 1'392 (reste 68) | 1'392 |
| 11e tous chapitres | 1'489 (reste 7) | 1'493 (**reste 3**) |
| autres classes | — | inchangées |

Tout le pilote est en chapitres à la demande : premier chargement inchangé partout. Pour tenir la 11e, le moteur de
1a a été réécrit en générique (une seule chaîne pour équations et expressions) et Qui a raison eq1 / pctvar sont
servis en 10e seulement.

## À décider (recommandation)

1. **N3 « deux parties »** en réponse construite + pas à pas (ligne puis solution) plutôt qu'en QCM : **garder** (grille).
2. **Qui a raison au N2 seulement** (cahier : N2–N3) : **garder** ; un N3 demanderait une réponse construite (« corrige »).
3. **Qui a raison eq1 en 10e seulement** (poids 11e) : **garder** ; la 11e a 1a sur eq1.
4. **Marge 11e « tous chapitres » : 3 Ko** : à surveiller ; tout ajout 11e devra libérer de la place (/entretien poids).
5. **Part 0,12 par forme** (10–16 % servis) : **garder** pour le pilote, réévaluer après usage.
6. **Grille** : N3 équations = mise en équation ; ici N3 = résolution à corriger en deux parties. **Accepter** comme
   exception documentée (la compétence visée est le contrôle, pas la mise en équation).
7. Erreurs ajoutées au catalogue : signe d'un terme au regroupement, soustraction au lieu de division. **Garder.**

## Suite complète

Première suite : 5 pages en échec (ergo, corrige_valeur#jeu=co, difficulte, ref_co, diff_attr), toutes dues au pilote et
corrigées (voir plus haut). Seconde suite : 129 pages, aucun échec (code 0). Référence suisse régénérée après les retouches.
