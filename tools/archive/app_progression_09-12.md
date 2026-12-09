# « Ma progression » (/app, 09.12, branche agent/app-progression depuis master c5fb4d6) — rapport

Décision de l'enseignant du 09.12 : une seule structure partout, chapitres → « Je sais… » → questions ; 4 états
(à découvrir · en cours · automatisme acquis · consolidé) ; un seul écran « Ma progression » qui remplace la carte de
progression (themeMapCard) et « Mes compétences » (screenComps, screenCompsRef, compsCard) ; Jour J sur les mêmes « Je sais… ».
Captures avant / après : tests/_shots/app/progression/{avant,apres}/ ; planche :
~/Projets/5min2maths-presentation/controle/progression_09-12/index.html (copiée dans Dropbox).

## Forme retenue pour « Je sais… »
En-tête « Je sais… » (petites capitales) au-dessus des lignes, puis l'intitulé court à l'infinitif, exactement celui de la
grille du Jour J (jjLabel) et des champs papier. Une ligne « Je sais… » = une ligne de la grille du Jour J (jjPer) :
- CO (9e–11e) et France (6e → Tle) : une compétence officielle (référentiel du cycle / attendus) ; code officiel en petit ;
- Collège et MP : une technique de la grille (TECH / COMPS) ; les compétences officielles du chapitre (référentiel genevois,
  plan d'études MP) sont repliées dessous (« Compétences officielles du chapitre (n) »), avec note et « Me tester ».

## Écran par écran
- **Ma progression** (screenProgress ; screenComps et screenCompsRef = alias) : en-tête classe + « N / M consolidés cette
  année », barre (consolidé vert, automatisme acquis or), légende des 4 états, « Comment ça marche ? » replié (note 1–6 en
  Suisse, niveau de maîtrise en France). Chapitres = nowChapters() (même ordre, mêmes intitulés que « En ce moment en
  classe »), repliables, celui en cours ouvert (« en ce moment ») ; par chapitre barre + « x / y consolidés ». Lignes : état
  en toutes lettres, ce qui manque (masteryGap), note (CH) ou niveau LSU (FR) en petit à droite, code officiel discret,
  « Me tester ». « 📅 Préparer mon évaluation » par chapitre de l'année (→ Jour J avec ce chapitre présélectionné). En bas :
  « Autres compétences / attendus du programme » (compétences rattachées à aucun chapitre : rien de perdu ; sans question =
  « travaillée en classe »), « Chapitres des années précédentes (n) » replié, badges.
- **Mon butin** : la carte de cases (themeMapCard) et la carte « Mes compétences » remplacées par une carte-lien
  « 📈 Ma progression » (N / M, chapitre en cours, « Voir ma progression »).
- **Me tester** (jsTest) : 3 questions sur la ligne ; bilan « Je sais… », note, état (avant : …), « Retour à ma progression »
  qui rouvre le même chapitre.
- **Jour J** : la grille reprend les mêmes « Je sais… » (mêmes intitulés), dans l'ordre des chapitres de Ma progression
  (jjSort ; une grille dont seul l'ordre change est gardée : jjSame). Toujours 8 lignes au plus par test rapide (rotation
  inchangée). Préparation : notions enregistrées dans l'ordre des chapitres ; textes « chapitre » (plus de « notions »).
  Les réponses du test rapide et du test complet mettent à jour les états (Engine.recordTest = recordComp + journal de la
  notion) ; bouton « 📈 Voir ces « Je sais… » dans Ma progression ».
- **En ce moment** : précision par « Je sais… » (cartes « Je sais… » + intitulé + exemple), « Années précédentes » ;
  libellé du chapitre sans numéro (« (en partie) ») sur l'accueil et la carte.
- **Ma semaine / bilan / page parents** : « N notes ont monté » (FR : niveaux de maîtrise), « N parties de chapitre
  consolidées », « Consolidé cette semaine », « Automatisme acquis cette semaine ».
- **Visite guidée, aide des portes, sauvegarde, changement de pays** : « Ma progression », « « Je sais… » et notes ».
- **Présentations** (presentation.typ et page de présentation de l'app) : section 7 (Ma progression + lien Jour J),
  diapositive Jour J (chapitre), profils CO / Collège / MP / France (par chapitre), captures refaites.

- **Bilans du Jour J en positif** (décision de l'enseignant transmise le 09.12) : test complet « 6 sur 8 : tu peux aller
  plus loin », « Pour aller plus loin » (ex « À revoir »), « Tu sais où progresser » (ex « Tu sais maintenant quoi réviser ») ;
  « où tu peux encore progresser » au lieu de « ce qui reste à revoir / à travailler ». Libellés des notions non touchés.

## Corrections en route
- jjSort : un « Je sais… » présent dans plusieurs notions prenait sa dernière place (Map) au lieu de la première → grille
  du Jour J dans le désordre en France ; une petite grille (≤ 8 lignes) n'était pas triée. Corrigé.
- Collège et MP : les chapitres du CO (domaines du PER) ne sont pas listés parmi les années précédentes (séparation) ;
  les notions restent dans l'état.
- Sans chapitre « en ce moment » : le premier chapitre de l'année déjà travaillé est ouvert (sinon le premier).

## Vérifications
- Suite rapide verte (45 pages) au commit 669a158 ; suite complète (123 pages) : 2 échecs corrigés (ecrans : codes à 11,5 px → 12,5 px ; parcours r27 : navigateur sorti, vert à la reprise), pages relancées vertes.
- Nouvelle section tests/chapitre_classe.html#section=progression (11e CO, 1re Collège, MP 1re, 3e FR, 2nde FR) : chapitres
  = nowChapters, années précédentes repliées, un seul chapitre ouvert, 4 états seulement, aucun ancien nom (badges à part),
  en-tête N / M, vocabulaire du système, tout le référentiel de l'année présent, « Préparer mon évaluation » → chapitre
  coché, grille du Jour J ⊆ « Je sais… » du chapitre, mêmes intitulés et même ordre, test rapide → états mis à jour (un
  échec retire « consolidé »), retour sur le chapitre.
- 360 px : entete_360 (zones de toucher ≥ 44 px de Ma progression, 11e et 4e), ecrans ; contraste des pastilles d'état
  (couleurs de l'app : encre sur fond clair).
- Poids : + 7 Ko de sources non minifiées (app.js + 2,5, qcm.js + 2,0, style.css + 1,2, engine.js + 0,7, presente.js
  + 0,6) ; tools/poids.py ordre vert ; aucun plafond relevé.
- Présentations recompilées (36 p. et 33 p.), verif_pdf : 0 erreur ; copiées dans ~/Dropbox/Projets/5min2maths-presentation/.
  Captures refaites : comps, comps_ref, co1_comps_ref, mp2_comps_ref, fr_comps_ref, fr_prog, prog, prep, qcm, nowpick
  (anciennes dans archives/captures_avant_progression0912/) ; harnais sc/compsref.js et shots.json (comps, comps_ref :
  chapitre en cours et réponses simulées) mis à jour.

## À soumettre à l'enseignant
1. Collège et MP : « Je sais… » = lignes TECH du Jour J ; compétences officielles repliées dessous. Certains intitulés
   TECH sont identiques à des intitulés d'un autre référentiel (ex. « Multiplier des monômes ») : le contrôle de séparation
   ne porte plus que sur les compétences officielles (lot suivant : « Je sais… » réécrits depuis les référentiels).
2. Le Jour J écrit maintenant le journal des notions (masteryLog) : une réussite du premier coup compte comme preuve, un
   échec retire « consolidé ». Mathélo, répétition espacée et seuils inchangés.
3. Codes officiels visibles en petit (avant : au toucher seulement).
4. Listes du référentiel des années précédentes remplacées par les chapitres des années précédentes (repliés).
5. Noms de badges et de minéraux avec « maîtrisée » (« Notion maîtrisée », « bien maîtrisées ») : gardés, à renommer ?
6. Jour J : toujours 8 lignes au plus par test rapide (rotation) : sous-ensemble des « Je sais… » du chapitre, même ordre.
7. « Nouvelle notion » gardé dans les séances ; « parties de chapitre » pour les notions dans « Je prépare » et Ma semaine.
8. CO 11e : un chapitre montre aussi des lignes du référentiel de 9e–10e (grille du Jour J du CO, inchangée).
