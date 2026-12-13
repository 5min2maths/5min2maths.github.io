# /contenu — tri 11e, suite (13.12) : les 9 cartes, eqverif combien-x2, vrais N3

Mission (ETAT, file du 13.12, item « 0 TRI11 ») : appliquer les décisions de l'enseignant du 12.12 au soir sur la planche
tri_11e_12-12 (« suis tes recommandations », les 9 cartes), le commentaire de la planche contenu_12-12_soir sur eqverif
combien-x2, puis écrire les vrais N3 manquants (MUST 3 de tools/must.py). 11e seulement (profil 11college), 10e vérifiée
pour eqverif. Branche agent/contenu.

## A. Les 9 cartes

| carte | décision | fait |
|---|---|---|
| 1 | sys2 verif-param → N2 | N3 de sys2 : 5 formes (verif-param2 reste N3, verdict 11.12) |
| 2 | formule N3 gardé | rien |
| 3 | ucomp : la règle, puis 3 vrais N3 | un facteur (× 1000, ÷ 60) au N1 : argent, colibri, cuivre, fer, or, pingpong, son-air, son-eau ; deux facteurs (m/min → km/h, L/min → m³/h) au N2 : nage, marche, escalator, pompe, robinet ; 3 N3 neufs (tunnel, benne, coeur) PUIS montagne, oiseaux, parc, route, t-m3-g-l au N2. N1 23 · N2 19 · N3 5 formes |
| 4 | pythrec compter, thalesrec compter / compter-decimaux gardés N3 | exceptions écrites (champ `exception` de tools/diff_attr.json) |
| 5 | angles iso-rayons, cercthales angle → N2 ; cote → N2 après un N1 de remplacement | N1 neuf `diametre-circ` (hypoténuse = 2 × rayon, rayon sur la figure, question d'une ligne ; figure contrôlée à 360 px, étiquette loin de [AC]) ; cercthales N1 = thales-sommet, milieu, diametre-circ |
| 6 | thales equation, pythrec menuisier → N2 | equation au N2 avec sa figure ; menuisier au N2 sans figure (pythrec N1–N2 sans figure, décision du 30.11) |
| 7 | sysprob ages-futur, proba defauts → N3 ; probeq2 bordure, proba tableau-ou restent N2 | tableau-ou relu (tableau DONNÉ : méthode du chapitre → règle N2) ; bordure = exception écrite |
| 8 | thalesrec contraposee, racprop extraire-cubique(-grand), 23 formes de R1 gardés N2 | exceptions écrites (21 formes R1 encore divergentes + 3 ; pythrec racines = verdict déjà écrit) |
| 9 | litinterp : un vrai N3, puis programme-red → N2 | N3 neuf `programmes-egaux` (deux programmes à traduire, équation, nombre de départ ; réponse jamais lisible dans l'énoncé) ; N3 = perim-rel, coef-inverse, programmes-egaux |
| + | eq2fact evidence → N2 | liste N1 propre à la 11e (add11), la 1re Collège garde la sienne (référence 12college inchangée) |

## B. eqverif combien-x2 (planche contenu_12-12_soir)

En 11e, eqverif (notion de 10e, en rappel) sert le tirage de BASE : « Combien de ces nombres… » (x², sans étiquette) au N3.
Il est désormais écarté en 11e (CO_X.hors[11], src/ch1c_eq.js). 11e : N3 = v27-ver-seul, v27-ver-p (2 formes : notion de
rappel, hors du contrôle des notions de l'année) ; N2 = lequel-rel seul.
Essai annulé (suite complète) : reprendre en 11e les niveaux de 10e (VARX f.co = [11]) — contraire à la règle « en 11e
seulement les formes de 10e reprises » (tests/parcours nickel10_ch9) et à l'ordre des paquets (tools/poids.py ordre) ; et
combien-x2 au N2 en 10e — tests/ref_co exige ≥ 4 formes au N3 de 10e. **10e inchangée** ; à l'AUDIT 10e : combien-x2,
verif-combien et v27-ver-seul sont des vérifications répétées (règle N2) → il faudra d'abord des N3 neufs.
À décider (enseignant) : en 11e, eqverif en rappel n'a que 1 forme au N2 et 2 au N3 (avant comme après) — l'enrichir ou laisser.

## C. Vrais N3 (déclarés N3 ET classés N3 par la règle)

| notion | avant | après | formes neuves (sans QCM, pas à pas avec « Plan », pièges, attributs « lu ») |
|---|---|---|---|
| factor | 0 | 3 | aire-l (texte → (2x + b)² − c², facteurs réduits), rect-perimetre (aire → dimension → périmètre, inverse), preuve-multiple ((n + a)² − (n − b)² = m · (…)) |
| ucomp | 2 | 5 | tunnel (km/h → m/s, tunnel + train), benne (g/cm³ → t/m³, hauteur de chargement en cm), coeur (mL/min → L/h, citerne en m³) |
| eq2fact | 2 | 4 | nombre-trinome (phrase → trinôme, solution négative), carre-fois ((x + k)² = m x², deux cas) |
| pythrec | 2 | 3 | terrain-aire (sans figure : la réciproque débloque l'aire ; terrain, voile, parcelle) |
| litinterp | 2 | 3 | programmes-egaux (ci-dessus) |

Aucun N2 « gonflé » : les N3 existants que la règle classe N2 (factor cube, maximal-carre…, eq2fact carres-egaux…) restent
divergents connus (R9 non tranchée).

## Mesures

- `tools/must.py --court`, ligne 11e : **vrais N3 25/30 → 30/30 notions** ; classement 703/703 relu.
- `tools/diff_attr.py CH11` : **82 → 53 divergences**, toutes lues ; `--connues` réécrit (53) ; 28 exceptions avec leur raison
  (champ `exception`) ; 701 formes servies (11 neuves), 0 sans attributs.
- Sonde `tools/difficulte.py CH11` (alerte) : **10/30 → 13/30 conformes** (pythrec, factor, litinterp, cercthales conformes) ;
  ucomp « à revoir » comme prévu par la carte 3 (la sonde voit les conversions « de tête »).
- ≥ 3 formes par niveau partout (minimum 3 : cercthales N1, litinterp N3, parenth N3) ; aucune forme retirée (Jour J inchangé).
- Références régénérées, changements voulus seulement : tests/suisse_ref.js (11 notions-profils, toutes 11college :
  angles, cercthales, eq2fact, factor, litinterp, proba, pythrec, sys2, sysprob, thales, ucomp) et
  tests/difficulte_exp.js (CH11 les mêmes). France intacte.

## Reste

- 10e eqverif : combien-x2, verif-combien et v27-ver-seul au N3 (vérifications répétées) — AUDIT 10e.
- Divergences connues (53) : R1 gardées N2 (21), R9 (enchaînement non guidé, 11), figures à ajouter (airepyr patron ×3,
  thales homme-ombre, volcone section-rayon), doublons de niveaux, cartes 4 et 8.
- ucomp : la sonde reste « à revoir » ; à juger sur les temps réels en janvier.
