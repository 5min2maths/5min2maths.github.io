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

## Vérifications
(voir ETAT.md et la fin de ce rapport)
