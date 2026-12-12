# /contenu — tri des cas douteux de 11e avec la règle R6–R8 (12.12 soir)

Mission (session principale, 12.12 soir) : appliquer les retouches de règle décidées par l'enseignant, puis re-trier les
62 cas douteux du passage « attributs » (tools/archive/contenu_attributs11_12-12.md) et les 6 cas douteux de l'AUDIT 11e
(tools/archive/contenu_audit11_12-12.md). Branche agent/contenu.

## Décision de l'enseignant (12.12 soir)

- **R7, R6, R8 acceptées**, appliquées dans `regle()` (tools/diff_attr.py) et dans tools/grille_difficulte.md § Règle exécutable :
  - R7 : N1 seulement si la méthode est donnée (dite ou seule méthode du chapitre) ; plus d'exception « ou données sur la figure » ;
  - R6 : géométrie sans figure (notion de GEO, données « à chercher ») + deux étapes → N3 (repere3d ajouté à GEO) ;
  - R8 : un piège classique n'est jamais N1.
- **R1 (nombres → au moins N2) et R5 (géométrie, données dans le texte → au moins N2) : refusées 12.12.**
- R9 (attribut « enchaînement non guidé ») : non tranchée, non appliquée (11 formes d'algèbre restent divergentes, connues).

## Divergences (formes de 11e, règle ≠ niveau déclaré)

- **121 → 108** avec R6 + R7 + R8 (13 résolues, 0 nouvelle) : commit e5a5322.
- **108 → 79** après le tri (26 formes déplacées + 2 attributs relus ; 0 nouvelle) : commit aafba9f ;
- **79 → 82** après la suite complète (5cb1322) : 3 déplacements annulés (voir « Essais annulés »). **Bilan : 121 → 82.**
- `--controle` : « ok CH11 : 690 formes avec attributs, 82 divergences connues ». Liste réécrite (`--connues`).
- Correctif de l'outil : `--maj` supprimait les attributs « lu » d'une forme rare non tirée dans les 120 tirages
  (volcone section-rayon perdue au premier passage) ; il les garde désormais et le signale. Deux formes rares ne sont pas
  tirées par la sonde : volcone section-rayon (N2 sans figure, toujours une divergence réelle : figure à ajouter) et ucomp vent
  (jamais tirée jusqu'ici, lue ce soir : comme cheval, N1).

## Déplacements appliqués (listes de 11e seulement : add11 / S11 / L11 / VARX co 11 ; aucun effet France ni 1re)

| notion | forme | | motif |
|---|---|---|---|
| formule | cone, cylindre-aire, moyenne3, puissance, pythagore, sphere | N3 → N2 | deux opérations à défaire |
| formule | isocele | N1 → N2 | deux opérations (− b puis ÷ 2) |
| formule | temperature | N2 → N3 | trois opérations |
| formule | gaz | N2 → N1 | une opération (÷ nR) |
| demoalg | critere-11, impairs-trois | N2 → N1 | même texte à trous qu'impairs-somme (N1) |
| denombr | election | N2 → N1 | n · (n − 1), une règle, de tête |
| eq2disc | racines-a | N3 → N2 | formule, racine non simplifiable (comme formule-a) |
| litequiv | compte-carre3 | N3 → N2 | même structure que compte-carre |
| proba | ni-ni | N3 → N2 | contraire puis soustraction, données directes |
| simil | simi-image | N3 → N2 | homothétie puis translation, chaque étape dite |
| sysprob | nombres | N3 → N2 | traduction directe, comme somme-diff |
| eq2 | construire-eq | N2 → N3 | problème inverse : produit puis développer |
| probeq2 | pythagore, cartes | N2 → N3 | modéliser seul (Pythagore + identité ; n(n − 1)) |
| simil | kdepuisaire | N2 → N3 | inverse : aires → k² → k |
| sysprob | echange | N2 → N3 | 2e total à déduire, trois étapes |
| volcone | sphere-aire-vol | N2 → N3 | même problème que sphere-aire-vol2 (N3), en valeur exacte |

Attributs relus (pas de déplacement) : demoalg carre-b (méthode à trouver, la déduction de b est la conclusion → N2,
conforme) ; denombr code-diff (jusqu'à 9 · 8 · 7 = 504 : calcul sur papier comme podium → N2, conforme).

Garde-fous : ≥ 3 formes par niveau partout (formule N3 : 6 ; litequiv N3 : 5 ; pythrec, eq2disc, simil, sysprob ≥ 5) ;
aucune forme retirée (compétences et Jour J inchangés) ; verdicts de l'enseignant intouchés (N1 mâchés 11.12, pythrec
racines N2, volcomp cône N2, verif-param2 N3). Références régénérées, changement voulu : tests/suisse_ref.js (11college
seulement : demoalg, denombr, eq2, eq2disc, formule, litequiv, proba, probeq2, simil, sysprob, volcone ; factor et racprop
revenus à l'identique) et tests/difficulte_exp.js (CH11, les mêmes notions).

Essais annulés (la sonde de difficulté faisait perdre la conformité, comme thalesrec compter au passage précédent) :
ucomp nage / marche / escalator / pompe / robinet N1 → N2 (ucomp conforme → à revoir) et thalesrec contraposee N2 → N1
(thalesrec conforme → à revoir). Les deux vont sur la planche (cartes 3 et 8).
Annulés après la suite complète (5cb1322) : factor trinome-pos N2 → N1 (tests/ref_co : le trinôme à petits nombres positifs
est une technique du N2, jamais du N1 — gardé N2, tranché) ; racprop extraire-cubique et extraire-cubique-grand N2 → N1
(tests/plusdefi : l'élève fort de 11e n'a plus de questions plus difficiles avec « Plus de défi », +3 au lieu de ≥ +10 ;
carte 8).

## Mesures

- Sonde `tools/difficulte.py CH11` : **10/30 conformes avant, 10/30 après** (niveaux qui montent 20 → 21 / 30). Bonne bande en baisse sur des notions déjà
  « à revoir » : litequiv 43 → 32 %, demoalg 45 → 37 %, racprop 43 → 38 %, volcone 33 → 27 %, factor 48 → 43 % ; en hausse :
  sysprob 32 → 45 % (N3 enfin estimé au-dessus de 2 : 0 → 35 %), probeq2 47 → 48 %. eq2, eq2disc, simil restent conformes.
  La sonde est une heuristique (calcul de tête, longueur) ; la règle est celle de l'enseignant.
- `tools/must.py` : 11e 66/66 lignes, 10/30 notions, avant et après.

## Les 62 cas douteux : ce qu'ils deviennent

- **Déplacés (23)** et **relus (2)** : ci-dessus. **Gardé N2 par la suite (1)** : factor trinome-pos (ref_co).
- **Net mais non appliqué (1)** : eq2fact evidence N1 → N2 (R8 : piège « diviser par y » ; deux étapes). Le N1 de 11e est
  la liste de base, commune avec la 1re : déplacer demande un filtre propre à la 11e. À faire au prochain passage.
- **Laissés à l'enseignant (35 formes, 9 cartes)** :
  1. sys2 verif-param (N3, règle N2) ;
  2. formule N3 = seulement « exprime X » (audit) ;
  3. ucomp (18 formes) : deux facteurs au N1, un facteur au N2, N3 maigre ;
  4. vérification répétée : pythrec compter, thalesrec compter, compter-decimaux ;
  5. figure complète, deux propriétés au N1 : angles iso-rayons, cercthales angle, cercthales cote ;
  6. géométrie sans figure en un seul pas : thales equation, pythrec menuisier ;
  7. problème court à construire en deux pas au N2 : probeq2 bordure, sysprob ages-futur, proba defauts, proba tableau-ou ;
  8. une étape au N2, la règle dit N1, les mesures s'y opposent : thalesrec contraposee (sonde), racprop extraire-cubique et
     extraire-cubique-grand (simulation plusdefi) ; même question pour les 23 formes de R1 refusée ;
  9. N3 maigre : litinterp programme-red (N3 = 3 formes).

## Les 6 cas douteux de l'AUDIT 11e

- formule N3 « tout en exprime X » : carte 2 (le N3 est maintenant fait des formules à trois opérations).
- demoalg, texte à trous à tous les niveaux : tranché, conforme à la règle (N1 = une règle à trous ; N2 = deux ; N3 = programme
  à traduire seul : prog-carres, prog-consec, carres-consec, diff-carres-a).
- ucomp dm-min (N2, une division) : tranché, conforme (deux facteurs : dm → L et min → h) ; rejoint la carte 3 pour l'ensemble.
- volcone section-forme (N2, QCM de vocabulaire) : tranché, conforme (méthode à trouver, un QCM n'est jamais N3).
- thales étang / rivière / cfg-texte (N3 ; N2 déjà sans figure) : tranché, conformes par R6 (sans figure + deux étapes = N3) ;
  le N2 sans figure (homme-ombre) est dans la liste des figures à ajouter.
- repere3d diagonale (N3 sans figure) : tranché, conforme par R6.

## N2 « figure à ajouter » (pour le chantier figures, non faits)

airepyr patron-aire, airepyr patron-apo, airepyr patron-arete, thales homme-ombre, volcone section-rayon.

## Restent connues (82)

Règle trop grossière sans R1 / R5 (≈ 28, dont les 23 de R1), enchaînement non guidé R9 (11), doublons de niveaux (5),
figures à ajouter (4 tirées + section-rayon), verdict enseignant pythrec racines (1), cartes ci-dessus (35), eq2fact evidence, factor trinome-pos (ref_co).

## Tests

1er passage complet (aafba9f) : 2 échecs dus au tri — ref_co (factor trinome-pos au N1) et plusdefi (racprop) — corrigés
en 5cb1322 (pages repassées vertes). **2e passage complet sur 5cb1322 : 127 pages, aucun échec.**

## Planche

~/Projets/5min2maths-presentation/controle/tri_11e_12-12/index.html (copie Dropbox) : 9 cartes et la liste des 5 figures.
