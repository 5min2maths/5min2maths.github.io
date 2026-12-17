# /contenu — attributs de difficulté de la 10e, lus forme par forme (17.12, agent/entretien)

MUST 3 (« difficulté solide »), classe 10e : même travail que pour la 11e le 12.12 (modèle : `contenu_attributs11_12-12.md`).
Outils : `tools/diff_attr.py` (règle, --maj, --verif, --controle, --connues), `tools/diff_attr.json`, `tools/diff_attr_connues.txt`,
`tools/grille_difficulte.md`. Sonde jetable non commitée (profil 10e, 2 tirages par forme et par niveau, 780 formes × niveau, 34 notions).

## Mesures

| | avant (master 82751a95) | après lecture | après déplacements et N3 neufs |
|---|---|---|---|
| formes de 10e lues | 34 / 753 | 753 / 753 | 761 / 761 |
| divergences avec la règle | 334 (pré-remplies) | 130 (toutes expliquées dans la note) | 129 |
| notions à ≥ 3 vrais N3 | 34 / 34 (attributs automatiques, non fiables) | 28 / 34 | 34 / 34 |

Notions sous 3 vrais N3 après lecture : racenc (1), vitesse (1), distrib (2), eqfrac (2), fracmul (2), repere (2).

## Conventions de lecture (10e)

- Résoudre une équation du 1er degré = 1 étape ; développer = +1 ; réduire après développer = +1 (technique du chapitre),
  mais pas dans une forme qui ne fait que réduire ; « ordonner » n'est pas une étape ; une même vérification répétée = 1.
- Géométrie sans figure → `a_chercher` (croquis) ; données dans la phrase avec une figure → `texte` ; lire sur la figure n'est pas une étape ;
  appliquer Pythagore = 1 étape (la demi-base comprise) ; la dimension manquante standard (grandmanq) n'est pas « inverse » ;
  la fraction α/360 ne compte comme étape que si elle n'est pas immédiate ; traduire un contexte mot à mot reste `texte`.

## Les 129 divergences (expliquées dans la note de chaque forme)

- N2 que la règle classe N1 (62) : une seule étape, mais nombres moins sympathiques, contexte ou piège classique (R1 et R5 refusées le 12.12 :
  ces N2 restent au N2).
- N3 que la règle classe N2 (49) : « N3 modestes » — deux étapes de calcul sans vrai problème (fracmul etagee / parendiv / priofrac,
  vitesse records en km/h, distrib troisdev / dec-deux / deuxlettres, eq1 paren3 / decparen, rac meme-aire-*, echelle maquette-n /
  echelle-agrandi, …) ; trois N3 avec figure (tabval prolonger, antecedent-hors, affine expression-fraction) où le plafond « figure → N2 »
  de la règle est trop grossier. Gardés : chaque notion a maintenant ses 3 vrais N3, et retirer ces formes ferait tomber le N3 sous 4 formes.
- N2 que la règle classe N3 (12) : problèmes types d'évaluation de 10e gardés au N2 (probeq entrees / ferme / tirelire / fractions / notes,
  pctvar retour, disque coins / rayon-aire, voldecomp trou / escalier / piscine-l, fracops reservoir) — **à trancher** (voir plus bas).
- Doublons N2 / N3 (même forme aux deux niveaux, la règle dit N1 ou N2) : litconv test-valeur, pct pct-comparer, puiss puiss-frac,
  pythfig cyl-baton (4).
- N1 plus durs que l'automatisme (2) : probeq perim-guide (N1 guidé, 2x + 2(x + 5) sans l'aide), puiss signe (certains tirages −4⁴).

## Déplacements (10e seulement, `src/riche_10.js`)

- scicalc dechets N1 → N2 : 8 · 4 = 32 à renormaliser, compétence de prod-renorm (déjà au N2) ; N1 garde 3 emplacements (prod, quot, problèmes).
- racenc dixieme et ranger-eval : retirés du N3 (même forme qu'au N2) ; le N3 = plus-grand-n, deux N3 neufs, compte-n, entre-racines (5 formes).

## Vrais N3 neufs (8 formes, plan d'abord, pièges qui nomment l'erreur, indice, sans figure)

- racenc **pelouse-min** : aire minimale → encadrer √A → plus petit côté entier (arrondir au-dessus) → bordure.
- racenc **multiples-entre** : multiples de m avec a < √n < b (élever au carré, inégalités strictes).
- vitesse **vitesse-a-tenir** : vitesse à tenir sur la fin d'une étape (inverse).
- vitesse **deux-trajets** : vélo / bus avec attente, écart des durées en minutes. (La vitesse moyenne sur deux trajets est hors 10e :
  `HORS_CO[10].vitesse`, 11e ; une première version « moyenne-deux » a été retirée pour cette raison.)
- distrib **achats-dev** : prix total avec rabais, écrit avec une parenthèse, développé et réduit.
- eqfrac **deux-programmes** : (x + a) ÷ b = (x − c) ÷ d en mots, supprimer les dénominateurs, développer, résoudre.
- fracmul **recette-bouteilles** : quantité adaptée, division par 1/k, arrondir au-dessus.
- repere **triangle-inverse** : ordonnée d'un sommet connaissant l'aire (base, hauteur, ordonnée).

Attributs « lu » écrits ; groupes de compétences (T10) complétés ; 1re étape « Plan ? » (choix parmi trois, modèle ordgr du 17.12).

## Suite

- `tools/run_tests.sh` : `diff_attr.py CH10 --controle` ajouté dans la suite complète (ligne à part, après CH11 et CH12 ; l'autre agent
  branche CH9 au même endroit : conflit simple, garder les deux).
- `tools/must.py` et `tools/robustesse.py` mesurent la 10e (relu 761/761, vrais N3 34/34).
- Rebasé sur master f6a5c648 (attributs 9e fusionnés) : conflit run_tests.sh résolu en gardant CH9 et CH10 ; `tests/suisse_ref.js`
  régénérée après le rebase : 7 notions-profils changées sur 1632, toutes de 10e et voulues (distrib, eqfrac, fracmul, racenc, repere,
  scicalc, vitesse). Contrôles CH9 / CH10 / CH11 / CH12 verts.
- Remarque pour la session principale : sur master, la ligne CH11 / CH12 / CH9 de run_tests.sh enchaîne `… ) R=$(…` sans « ; » avant
  le troisième `R=` (deux affectations dans la même commande : bash les fait de gauche à droite, ça marche, mais un « ; » serait plus sûr).

## À décider (enseignant)

1. Les 12 N2 que la règle classe N3 (problèmes types d'évaluation : probeq, pctvar retour, disque, voldecomp) : les laisser au N2
   (lecture actuelle) ou les monter au N3 ?
2. puiss signe au N1 : garder −4⁴ (convention, piège) ou seulement (−3)³ au N1 ?
3. probeq perim-guide au N1 : guidé par l'aide ; sans l'aide, c'est un N2.
4. Doublons N2 / N3 restants (litconv test-valeur, pct pct-comparer / pct-de-pct / erreur, puiss manquant / puiss-frac, pythfig cyl-baton,
   voldecomp bassin / maison / boite-aux-lettres / hauteur-eau, racenc compte-n / entre-racines) : retirer du N3 quand chaque notion a
   assez de vrais N3 de remplacement.
5. grandmanq para-meme-aire : réponse non entière (2,777778) à revoir (vraisemblance).
6. vitesse vitesse-a-tenir : une étape en deux parties, mais la vitesse demandée vient d'un seul d ÷ t (pas une moyenne sur deux trajets) ;
   à confirmer qu'elle reste au programme de 10e.
