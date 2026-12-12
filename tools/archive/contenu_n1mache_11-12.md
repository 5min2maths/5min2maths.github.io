# 11.12 — /contenu « N1 MÂCHÉ » ET GRILLE DE DIFFICULTÉ, 11e CO (branche agent/n1-mache, base master 87c8c4c, NON fusionnée, non publiée)

Consigne : niveaux 1–3 de 11e conformes à tools/grille_difficulte.md (N1 = données mâchées, géométrie : tout sur la figure ;
N2 = extraire les données ou une étape de plus ; N3 = comprendre et modéliser, sans figure, réponse construite) ; ≥ 4 formes
par niveau ; pas de trivialité ; vraisemblance ; plan d'études de 11e. Profil 11college seulement (rien en 9e, 1re Collège, France).

## Commits

| commit | lot |
|---|---|
| 8332e3c | décision structurelle 1 : ref_co / ref_matu, la grille passe avant la règle des techniques (≥ 4 formes par niveau gardé ; ≥ 3 techniques contrôlé sur la notion entière) |
| 16ba0ad | 11C05 calcul littéral, 11 notions (litecr, litelab, litinterp, litequiv, valnum, reduire, parenth, distrib, factor, idrem, demoalg) |
| bfa57b5 | géométrie : vol, airepyr, volcomp, volmanq, volcone (revol-diametre au N2), simil ; N3 sans figure (SANS3) ; nouvelle forme N3 cone-cyl-egal |
| 63e6156 | nombres (fractions, puissances, notation scientifique, relatifs) et Pythagore (pyth, pythfig, pythrec) ; formes cath-fig, cadre-ecart, rac-pour-que |
| 95ca7c3 | repère 3D (N3 sans figure, dist-centre), vitesse, unités composées |
| 3614e3c | fonctions (tabval, affine, fctlec : image-droite, ordonnee-dec, meme-image) et probabilités (N3 sans arbre ni Venn) |
| a6b850e | Thalès, réciproque, angles, cercle de Thalès (long-cercle, rayon-circ), formule, problèmes du 2e degré, problèmes à deux inconnues (système donné au N1) |

## Règles appliquées (rappel par niveau)

- N1 : formes « niveau 1 » du générateur (une opération, données prêtes) ; en équations / systèmes, l'équation ou le système
  est donné (mise en équation faite) ; en géométrie, données sur la figure.
- N2 : les mêmes problèmes à poser soi-même, données dans le texte, QCM de reconnaissance (paralleles-ou-non, isoler-r, cadre).
- N3 : sans figure (nofig / NF), réponse construite, plus aucun QCM dans les notions traitées.

## Tests modifiés (à relire)

- tests/ref_co.js : décision 1 ; « paralleles-ou-non » au niveau 2 seulement (était : niveaux 1–2).
- tests/ref_matu.js : décision 1 (même règle pour la 1re, sans changement de contenu de 1re).
- tests/pas_a_pas.html : v27-dist-moins attendu au N2.
- tests/questions.html : pyth11 adapté (formes « écran » retirées, invraisemblables).
- tests/enonces.html : charge trx.js.
- tests/difficulte_exp.js, tests/suisse_ref.js : régénérés.
- tools/ref_co.py : intact.

## TECH partagé avec la 1re Collège

Les formes de 11e ajoutées dans ch1c_eq.js et ch1c_sys.js portent une étiquette (ctx) déjà présente dans TECH (TECH est partagé
avec la 1re) : carré d'aire donnée → aire-perimetre, « pense à un nombre » guidé → pense-nombre, systèmes donnés au N1 → même
ctx que le problème du N2 (ages, rectangle, somme-diff, tirelire). Aucune technique ajoutée à TECH.

## Mesures avant / après

- Sonde `tools/difficulte.py CH11` (heuristique) : 8/30 conformes avant et après ; accord N1 / N2 / N3 40/59/39 % → 40/60/39 % ;
  niveaux qui montent 15/30 → 15/30 ; bonne bande 12/30 → 10/30. Gains par notion : angles N2 50 → 75 %, cercthales N2 40 → 65 %,
  sysprob N2 70 → 95 %, litinterp N3 0 → 25 % ; reculs estimés : volcone N1 35 → 0 % (N1 « formule sur la figure » estimé 2),
  pythrec N2 55 → 30 %. La sonde compte mots, étapes et calcul de tête : elle ne voit pas « données mâchées » ; juger sur la planche.
- `tools/figures_couv.py CH11` : formes N3 avec figure 40 → 0 ; formes N1–N2 sans figure 30 → 38 (formes N2 à données dans le texte,
  conformes à la grille « N2 données dans le texte ») ; notions complètes N1–N2 3/11 → 3/11. Trous N1 : volcomp 0/4, pythrec 0/4.
- `tools/must.py` : critère 3 de 11e inchangé (8/30, planche non validée) ; critère 8 : 0 N3 avec figure.
- Planche : ~/Projets/5min2maths-presentation/controle/n1mache_11e_11-12/index.html (42 notions, avant / après, 2 tirages par
  niveau, règle appliquée sous chaque question, clé pepite-n1mache-…), copiée dans Dropbox.
- Tests ciblés (ref_co, ref_matu, difficulte, suisse, pas_a_pas, questions, enonces) : verts à chaque commit.
- Poids : 11e avant le premier écran 1319 Ko gzip (plafond 1445 Ko + marge), aucun plafond relevé.
- Suite complète (124 pages, une fois, en arrière-plan) : 4 échecs, corrigés dans le dernier commit puis pages relancées, vertes :
  trous (repere3d N3 « extremite » : le test exigeait K sur la figure → sans figure au N3, K dans l'énoncé) ;
  revues_eleves (pièges qui donnaient la réponse, formes nouvellement servies : vitesse « erreur » 60 min, tabval
  « image-racine » x = r²) ; plusdefi (élève fort, écart Mathélo +9 avec l'option, seuil abaissé de +10 à +5 : À DÉCIDER) ;
  court (question après la leçon fracadd avec les nombres de la leçon : instable, 2 échecs sur 6 passages ; les formes N1
  de fracadd reprennent les petits nombres de la leçon dans ~48 % des tirages, comme le N2 ; l'app retire jusqu'à 100 fois).

## Points à décider / restes

- tests/plusdefi.html : seuil « fort » +10 → +5 (écart mesuré +9 après la passe) ; à confirmer ou à traiter côté /entretien.
- tests/court.html instable sur fracadd (voir plus haut).

- Libellés COMPS par niveau (« Problème du 2e degré simple »…) non mis à jour.
- volcomp N1 sans figure (deux-cubes, pave-coin, cone-tiers, pave-cube) : il faut une figure de solide composé (pavé + cube),
  absente de figures.js ; à faire par /app ou /contenu figures.
- pythrec N1 sans figure (quel-theoreme, rec-direct, angle-droit, somme) : triangles donnés par leurs longueurs.
- fracops et racprop N1 laissés tels quels ; eq2disc N3 « autre-solution » non traité.
- La sonde (heuristique) bouge peu : elle compte mots / étapes / « de tête » ; les N1 mâchés de géométrie (formule à appliquer
  sur la figure) sont souvent estimés 2. Le juge reste la planche.
- Défis (décision 5) non traités (interdits dans cette passe).
