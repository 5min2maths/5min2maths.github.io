# /contenu — vrais N3 en 10e (16.12 soir)

Critère 3 du MUST : chaque notion doit avoir au moins 3 « vrais N3 ». Un vrai N3 est une forme déclarée N3 que la règle de `tools/diff_attr.py` classe aussi N3. Ce travail porte sur la 10e seulement ; la 9e est traitée par l'agent contenu2.

## Mesure (registre `tools/diff_attr.json`, CH10, après `--maj`)

| notion | avant | après | formes ajoutées (ctx) |
|---|---|---|---|
| echelle | 1 | 3 | plan-meubles, carte-temps |
| fracmul | 2 | 3 | reservoir |
| grandmanq | 2 | 3 | jardin-cloture |
| polyreg | 2 | 3 | bassin-poly |
| puiss | 2 | 3 | bacteries |
| reduire | 2 | 3 | freres |
| sci | 0 | 4 | feuille, cheveu-pousse, plus-grand, coeur-annee |
| tabval | 0 | 3 | kayak, deux-carres, chute-deux |
| carres | 6 | 6 | (aucune ; N1 plafonné, voir plus bas) |

Les 14 nouvelles entrées sont marquées « lu » dans le registre, avec une note. Le N3 de sci en a 4, parce que `tests/ref_co.js` exige au moins 4 formes par niveau dans un chapitre « prêt ».

Chaque forme est un problème en trois étapes :
- la correction commence par « Plan : … » ;
- chaque étape est un vrai calcul (le pas à pas ne compte pas une étape « Plan », d'où des intitulés sans ce préfixe) ;
- chaque piège nomme sa cause ;
- chaque forme a son indice (`q.hint`).

Les formes sont enregistrées par `tech()` pour le Jour J. Le code est dans `src/riche_10.js`, dans le bloc « 16.12 soir », avant la recomposition.

Tests mis à jour : `tests/difficulte_exp.js` (formes prévues par niveau) et `tests/calculatrice.html`. Le test rac-calc construit maintenant l'énoncé lui-même, car cette page ne charge pas le paquet 10e.

Toutes les grandeurs restent vraisemblables :
- épaisseur d'une feuille de 0,08 à 0,15 mm ;
- capacité d'un réservoir de 400 L au plus ;
- durée de marche donnée en minutes entières.

## Commentaires de l'enseignant traités

**carres** (« niveau 1 plus dur que niveau 2 ; au N1, au plus 169 sous la racine et 13 au carré »)
- `src/ch11_no2.js` CA[1] :
  - racine de 6² à 13² ;
  - carré de 11 à 13 ;
  - cube de 2, 3, 4, 5 ou 10 ;
  - aire / potager de 5 à 13.
- CA[1] est partagé avec la 11e et avec le N1 de carres en France : le plafond y vaut aussi, ce qui est voulu.

**sci-3 renorm-petit** (« pas niveau 3, 2 au max »)
- Le N3 de sci ne contient plus que les 4 problèmes ci-dessus.
- renorm-petit, la somme et les conversions d'unités d'aire et de volume (km³, km², dm³, cm³, mm², cm²) passent au N2. Ce sont des calculs nus, de la même classe de défaut.
- Le code sci-3-az1pj9 vient de la grille de la **11e**, où sci est une reprise (`src/riche_11c.js`). En 10e, le même code donne km3. `Engine.fromCode`, profils 10e et 11e, le confirme.
  - En 11e, le N3 de sci devient : conv-renorm (conversion d'unité, puis renormaliser) et les conversions de volume (km³, cm³, dm³).
  - renorm-petit, la somme et les conversions d'aire restent au N2, où elles figuraient déjà.
- En 10e, 400 tirages au N3 de sci ne servent plus que les 4 problèmes.

## Classe de défaut « N1 plus dur que N2 » (balayage 10e)

Méthode : médiane du plus grand nombre de l'énoncé et médiane de la réponse, N1 contre N2, sur 120 graines. L'heuristique est grossière.

Notions signalées : prio, arith, vol, ordgr, decmul, decdiv, fracconv, fractout, sci, rac, vitesse, echelle, polyreg, carres, scicalc, pythfig, pctvar, pente, isom.

- **Vrai défaut corrigé** : carres.
- **Écart normal** (la nature du N2 diffère) : sci, echelle, polyreg.
- **À relire, signal fort** (hors périmètre ce soir) : rac (N1 jusqu'à 125), decmul, decdiv, ordgr, vitesse, pctvar, pente.

## Poids

- 10e : 1'341 Ko gzip, pour un plafond de 1'348. Il reste 7 Ko de marge (`tools/poids.py`, build du 16.12 soir).
- Rien n'a été ajouté en 9e.

## Écartés et décisions prises seul

- **Forme écartée** : « aire réelle d'une pièce sur un plan ». Les aires à l'échelle sont hors 10e (`HORS_CO[10].echelle`). Elle est remplacée par « place libre le long d'un mur ».
- **Collision de nom** : « offres » existait déjà en pctvar. La forme de tabval s'appelle « kayak ».

## À décider

- 11e, sci N3 : il n'y a plus que 2 formes, et ce sont des conversions, pas des problèmes. Les 3 problèmes de la 10e sont dans `riche_10.js`, paquet « 10 », que la 11e ne charge pas.
  - **Recommandation** : les déplacer dans `riche_11c.js` (paquet 10p, chargé par la 10e et au-dessus) pour les servir aussi en 11e. Coût : environ 1 Ko gzip en 11e. La 11e « tous chapitres vus » a environ 10 Ko de marge.

- Relire les notions où le N1 dépasse nettement le N2 (liste ci-dessus).
  - **Recommandation** : même traitement que carres, avec des plafonds de nombres au N1.
- `--maj` a aussi rafraîchi quelques entrées auto qui ne sont pas les miennes : disque arc-horloge et secteur ajoutés, eq1 deuxcotes « papier », polyreg deduction « figure ». Ces entrées ne sont pas « lu ».
  - **Recommandation** : les garder, le registre reflète ce qui est servi.
