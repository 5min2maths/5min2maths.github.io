# /contenu — correctifs des lectures du 16.12, arrondi exigé (16.12 soir)

Commits sur agent/contenu :
- 1bae5f10 : correctifs.
- bb2e4203 : arrondi exigé.
- Les vrais N3 de la 10e sont dans un commit à part, avec leur propre rapport : `contenu_n3_10e_16-12.md`.

## 1. Lecture 11e ch. 4 (`suivi/lectures/2026-12-16.md`)

Déjà corrigé sur master : le grave 1 (indice vitesse), les moyens 3 à 7 et le faible 9. Le patch des pièges partagés était déjà appliqué.

Encore ouvert, corrigé ce soir :

| point | avant | après |
|---|---|---|
| ucomp, Devine | question sans lien avec la conversion | « 1 cm³ d'eau pèse 1 g : combien pèse 1 m³ ? » (1'000 kg) ; masse et volume convertis séparément |
| ucomp, granit et béton | pas d'indice propre | indice « 1 m³ = 1'000'000 cm³ … » |
| vitesse-3 (train, voiture) | 40 min, sans explication | pas à pas « 40 min = 40/60 h = 2/3 h » |
| gquot, pièges | le message donnait la formule | le message nomme l'erreur (« Tu as divisé : plusieurs litres pèsent-ils moins qu'un seul ? ») |
| pièges à décimales infinies | une saisie arrondie (1,67 pour 5/3) n'était pas reconnue | `diagnose` reconnaît la valeur arrondie ou tronquée à la précision tapée (au moins 2 décimales) |
| huile, baignoire | message du piège vague | message qui nomme la cause |

## 2. Lecture 9e ch. 1 (`2026-12-16_c9.md`)

Corrigé :
- défi decadd : indice b) et c) ;
- piège inverse de decdiv-2 ;
- numer, forme egypte : indice propre, étape détaillée ;
- decarr : l'étape dit le chiffre des dixièmes ;
- pluriels « 1 centième » et « 1 millième ».

Non traité :
- **Indice unique en G3** (deccomp, tradexpr, prio-3-2) : dépend de la décision en attente sur les 22 notions, à cause du poids.
- **Moyen 3** : les leçons ne couvrent pas toutes les formes.
- **Formulations** : je n'en ai plus trouvé.

## 3. Robot du 16.12

- Résultat : « rien de grave », 1 problème : eq1-1-hb0 (MP 2e) avait pour solution x = 1, une valeur triviale.
- Correction : le coefficient du N1 n'est plus jamais 1 (`src/ch1c_eq.js`, `nz1`).

## 4. Contractions « de le / à le / de les / à les »

- Balayage : 617'000 tirages, tous profils.
- Avant : 9 vrais défauts, dont « à le Soleil », « de le père », « de le noir » et « Effectif de le 6 ».
- Après : 0. Correction par les fonctions `deArt` / `aArt` (`src/generators.js`), appliquées à 7 générateurs.
- Les occurrences restantes sont des pronoms légitimes (« à le multiplier », « de les additionner »).

## 5. Remédiation vers une notion « à venir »

- `Engine.remediation` ne propose plus que des notions vues ou en cours.
- Reproduction, avant : 9e 5 sur 8, 10e 9 sur 29, 11e 4 sur 44 remédiations allaient vers une notion à venir. Après : 0.
- Simulation (SimEleves, 9e à 11e, 7 profils, 3 graines, 14 semaines) : « remédiation non vue » passe de 2 à 0. Aucune régression : 10e faible, 1er essai, de 36,9 à 37,3 %.
- Test ajouté dans `tests/test.html`.

## A. Arrondi exigé (commentaire de l'enseignant, planche 10e, rac-calc)

**Défaut.** À la question « À la calculatrice, donne √3 arrondi au centième », la saisie √3 était acceptée et l'aperçu affichait ≈.

**Ampleur.**
- Avant : 123'400 tirages, dont 17'854 réponses arrondies. Une seule forme acceptait la formule de l'énoncé tapée telle quelle : rac-calc.
- Détection automatique (`spec.arr`) : 4 formes sont marquées. Ce sont rac-calc, l'étape « sans calculatrice » de gquot estim-air, et les étapes « ordre de grandeur » de decdiv en 6e et 5e françaises.

**Correction.**
- Une formule, ou un nombre non arrondi, donne « forme » avec la consigne « Donne l'arrondi en chiffres » ou « Arrondis : garde k chiffres ».
- Plus d'aperçu ≈.
- Test ajouté dans `tests/calculatrice.html`.

## France

Changements volontaires, tous liés aux correctifs ci-dessus (références `tests/france_ref.js` régénérées) :
- contractions en 6e, 8e (ordgr) et 10e (valnum) ;
- pièges gquot en 9e française ;
- eq1 en 8e et 9e françaises ;
- étapes decdiv avec arr ;
- plafond du N1 de carres.

## À décider

1. Indice unique en G3 en 9e (22 notions) : décision sur le poids en attente.
   - **Recommandation** : n'ajouter des indices que pour deccomp, tradexpr et prio (moins de 1 Ko).
2. Leçons 9e qui ne couvrent pas toutes les formes (moyen 3).
   - **Recommandation** : à reprendre lors d'une passe sur les leçons, pas en correctif.
3. Arr sur les étapes de calcul N3 : non marquées. Conformément à la décision du 13.12, le champ sert de calculatrice quand on demande un arrondi.
   - **Recommandation** : garder.
4. Étape decarr en 6e française (saisie de 1/3) : non marquée.
   - **Recommandation** : laisser, la formule y est un raccourci admis.
