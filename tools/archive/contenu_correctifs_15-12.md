# /contenu — correctifs du 15.12 (branche agent/contenu)

## Commentaires d'auteur du 14.12

- **racinv-3 (valeurs entières dans les problèmes de fonctions, 1re)** : ampleur mesurée sur 7 notions (120 tirages par niveau).
  Nouveau `QUOTA_FCT` (engine.js) : cibles « au moins » 25 / 33 / 50 % de réponses non entières, régénération dans la MÊME forme
  (ctx conservé, pas de dérive des parts de formes). Formes enrichies : fimg N3 (préimage à racine fractionnaire, paramètre
  demi-entier), optim (sommet demi-entier, somme impaire, mur 4k+2), inter N2 (racines p et n/2), tangente-h (b impair).
  Avant → après (% non entiers N1/N2/N3) : racinv 18/10/40 → 22/27/64 ; fimg 0/0/0 → 0/0/36 ; optim 0/0/23 → 33/16/13 ;
  inter 0/10/10 → 0/25/40 ; affzero → 51/100/53 ; tabval 3/0/15 → 6/0/51 ; f2 0/18/40 → 0/0/35.
  Planchers (mesure − 10) dans tests/difficulte.html (PLANCHER_FCT).
- **rac-1 (« 0.5 refusé »)** : NON REPRODUIT (2e fois). Version publiée du 11.12, code exact : 0.5, 0,5 et 1/2 acceptés ; seul 4/8
  refusé (non simplifié). Balayage CH11 + CH12 (3'352 valeurs) : aucun décimal exact refusé, sauf image-rat (énoncé qui demande
  explicitement « fraction irréductible », voulu). Contrôle « décimal exact accepté » étendu aux notions de fonctions.
- **polyreg-2 (figure)** : nouvelle `FIG.polyAngles(n)` (gen2.js) — polygone convexe non régulier, un arc par angle, ni triangles
  ni valeurs (ne donne pas la méthode). Captures 360 px : tests/_shots/contenu/polyreg2_s3.png (11 côtés), polyreg2_s9.png (7 côtés).
- **volcone-1 (« Manipule » sans geste)** : l'en-tête 🖐 venait du rappel de cours (retiré depuis le 12.12). Généralisé : hunt
  (act_sys1c : sysprob, sys3, sysgraph, affzero) toujours en saisie ; icône 🖐 seulement en mode manip (active.js, app.js) ;
  contrôle tests/actives.html : aucune leçon « manip » avec une saisie. Signal volcone N2 (75 % d'échecs) : correcteur sain
  (formes π, décimaux, unités acceptés) ; probablement difficulté N2 + petit échantillon.

## Lecture critique 2026-12-15 (11e ch. 3)

- n° 1, 2, 5, 7 faits : indice cornet-pct neutre ; pièges cyl-k et pyramide inverse réflexifs ; virgules décimales (aires des faces,
  persp-reel) ; parenthèse en trop ; aireprisme (forme du N2) retirée du N3 ; triplet 3-4-5 exclu (patron-hauteur, aire-vol) ; pièges de perspective sans la réponse
  (ellipses, 2πd) ; message volmanq sans la formule ; Retiens volmanq en \sqrt{\frac{…}{…}}.
- Non faits (temps) : n° 3 (reclassement repere3d), n° 4 (volmanq entonnoir), n° 6 (lignes des Retiens), n° 8 (airepyr-3-1 pas à
  pas), n° 9 (message de signe distance), reste du n° 10 (retour à la ligne Échelle, volcomp-3-3 deux questions).
- Contrôle : tests/enonces.html#section=lecture_11_3d.

## Rapport du robot du 15.12

- 2 GRAVES corrigés : intparties-1 (valeur exacte en e^/ln non forcée en « résultat seul », finalize) ; trigfn-2 periode-rad
  (corrigé et canon simplifiés, π/2). Contrôle tests/calculatrice.html.
- 2 valeurs triviales : interpar meme-a (réponse 1), eq1 identites MP (s = 1).
- 16 étiquettes coupées : 15 = LESSON_FIGS.inter (placement FIG.plot sensible à la largeur de l'étiquette), 1 = simil-2 (GEO : sommet
  écarté du centre de SON polygone). Sonde : 0 défaut sur 286 tracés et 617 figures CH9–CH15 ; figs_extremes 848 figures sans défaut.

## Poids

Suite complète : tests/poids.html rouge pour la 11e « tous chapitres vus » (1'483,2 Ko > plafond 1'482). Plafond non relevé : nouvelle
forme N3 aireprisme-inv (aire totale connue → longueur du prisme) écrite, compactée, puis RETIRÉE ; messages de piège raccourcis.
Mesure finale 1'482,49 Ko (arrondi 1'482) : marge 11e ≈ 0 Ko, 1re 1'605,9 / 1'606. Le code de la forme inverse est en fin de rapport,
à remettre si l'enseignant accorde ≈ 0,5 Ko.

## À décider (enseignant)

0. Poids 11e à 0 Ko de marge : accorder ≈ 0,5 Ko pour aireprisme-inv (problème inverse au N3 de vol), ou alléger ailleurs (/entretien).

1. Cases de fonctions encore à 0 % non entiers (lecture de graphe, automatismes somme-produit) : enrichir d'autres formes ou admettre.
2. polyreg : remettre la triangulation (FIG.polyTri élaguée le 28.11 car elle donnait la méthode) au N1 seulement ?
3. Leçons en mode « manip » avec seulement des boutons +/− (prio, divcrit, premiers, eq2, puiss…) : geste suffisant ou relabelliser ?
4. Canons d'affichage en TeX (puiss lettres, reduire, milieu-inter) signalés « invalides » par le balayage : non traités (affichage).

### Code de la forme retirée (à replacer avant cylDiam dans src/riche_11c.js, puis aireprismeInv dans add("vol", 3, …), ctx dans T.vol et un indice de forme)

```js
  const aireprismeInv = () => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), L = pk([7, 9, 11, 12, 14, 18, 25]), B2 = a * b, R = (a + b + c) * L, At = B2 + R, p = a + b + c;
    return Qv(pk(["Une boîte de chocolats", "Un présentoir", "Un serre-livres"]) + " a la forme d'un prisme droit à base triangle rectangle de cathètes " + U(a, "cm") + " et " + U(b, "cm") + ". Son aire totale est de " + U(At, "cm²") + ". Quelle est la longueur du prisme (en cm) ?", L,
      "Hypoténuse " + M(c) + " cm ; deux bases : " + M(B2) + " cm² ; rectangles : " + M(At + " - " + B2 + " = " + R) + " cm², donc " + M("L = " + R + " : " + p + " = " + L) + " cm.",
      { ctx: "aireprisme-inv", guide: [GS("Hypoténuse (Pythagore) ?", c, M(c) + " cm."), GS("Aire des deux bases ?", B2, M(B2) + " cm²."), GS("Aire des trois rectangles ?", R, M(R) + " cm²."), GS("Longueur ?", L, M(R + " : " + p + " = " + L) + " cm.")],
        traps: [TR(At / p, "As-tu retiré les deux bases ?"), TR((At - B2 / 2) / p, "Combien le prisme a-t-il de bases ?"), TR(R / (a + b), "As-tu compté le rectangle sur l'hypoténuse ?")] }); };
```
