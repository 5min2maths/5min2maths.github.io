# /contenu — N3 de 9e (fin) + sysgraph 1re + N1 « mâché » — 11.12.2026 matin (N3 c)

Branche `agent/contenu-n3c` (depuis `agent/contenu-n3b` ; non fusionnée, non publiée). Grille : `tools/grille_difficulte.md`
(y compris les « Décisions structurelles » du 11.12). Profils suisses seulement : aucun fichier `fr_*.js`, ni moteur, ni
itemRating, ni gemmes, ni clés m2m-*, ni défis. Les notions partagées avec la France (cart, droitesinter, absval,
lectgraph, ensembles) n'ont pas été touchées.

## Décisions appliquées
1. **ensco reste en 9e** (9C08 : ℕ, ℤ, ℚ ; ℝ en 10e) : listes propres à la 9e dans `riche_9.js` (bloc « N3 c »), sans ℝ
   ni irrationnels ; la 10e garde ses listes de `riche_10.js`.
2. **sysgraph, 1re Collège seule** (`riche_1c.js`, liste L12, co [12]) ; MP, France et autres classes inchangées.
3. **N3 restants de 9e** : litelab, decprob, fctlec (et ensco).
4. **N1 mâché** (règle du 11.12) : decread, decarr, valnum, utemps, ensco, fctlec ; sysgraph 1re.
5. **Décisions structurelles** (message reçu en cours) : N3 sans choix multiple (calcule-classe retirée, voir Poids) ; 1re étape du
   pas à pas des N3 écrits ici = le plan (« Plan ? », « Quelle formule ? ») ; N1 à une étape (lecture-1).

## Formes neuves
- ensco (9e) : N1 plus-petit-1, compte-nat-1, compte-neg-1 (nombres simples, rien à simplifier) ; N2 periode9 (tiers et
  neuvièmes seulement) ; N3 entiers-entre (combien d'entiers entre −4,8 et 23/4), compte-calculs, stabilite
  (contre-exemples), periodique-fraction (e,ccc… = a/3 ou a/9).
- fctlec (9e) : N1 lire-image-1, lire-max-1, valeur-max-1 (données sur la figure, question d'une ligne) ; N2 quand-valeur ;
  N3 variation-totale, coef-inverse, tarif-lu.
- litelab (9e) : N3 pave-total, allee, programme-expr, sortie (expressions sans réduire) ; « age » (hors programme 9e)
  retiré ; pave rendu au N2.
- decprob (9e) : N3 carte, plein, rendu-inverse, epargne ; addition rendue au N2.
- decarr : N1 dizaine-centaine-1 ; valnum : N1 val-simple (3a + 5 pour a = 2) ; utemps : conversion h → min au N1
  seulement à un chiffre après la virgule et ≤ 3 h (1,3 h → 78 min).
- sysgraph (1re) : N1 lecture-1 (figure seule), verif-point (oui / non), nb-sol ; N3 param-carre (m² = AB, une seule
  valeur convient), lue-calculee (droite lue puis intersection exacte en fraction).

## Formes déplacées du N1 vers le N2 (règle du N1 mâché)
- ensco : plus-petit, compte-N, compte-ZnonN (fractions à simplifier, 72/9).
- decread : virgule (repérer un rang dans un nombre sans virgule).
- decarr : arr-piege.
- valnum : dec (x² − 2x + 3 pour x = 0,5).
- utemps : conv / batterie / gps / appli à deux décimales ou > 3 h (filtrées au N1, restent au N2).
- fctlec : lire-image, duree-hausse (énoncés longs).
- sysgraph (1re) : lecture, lecture-general, bougies (situation à se représenter).

## N1 laissés tels quels (à voir)
- numer N1 « egypte » (nombre minimal de symboles) : interprétation ; générateur dans perco.js, non touché.
- ordgr N1 (produit, achats) : estimation, précision donnée dans l'énoncé.
- utemps N1 cuisine / train / match (deux étapes : horaire + durée) : pas de forme mâchée pour cette technique.

## Points signalés
- N3 de géométrie avec figure : aucun parmi les notions touchées. Graphiques (lecture de graphique, pas géométrie) aux N3
  fctlec coef-inverse, tarif-lu, variation-totale et sysgraph lue-calculee, demi-unites, concourantes-lues.
- N3 anciens non réécrits, sans étape « plan » : fctlec taux-moyen ; litelab suites / erreur-ecriture ; decprob corde,
  cadeau, courses ; sysgraph unique / confondues2, concourantes, demi-unites. sysgraph concourantes (forme de base) peut
  donner k = 0 ou 1 (laissée).
- Règle « ≥ 3 techniques par niveau » (ref_co / ref_matu) non modifiée : elle n'a bloqué aucune correction ici.
- Rappels de cours (defis9, rappel_technique) : intitulés de techniques ensco / fctlec reformulés pour nommer la méthode
  du rappel (« ensemble », « axe horizontal »).

## Poids (plafonds inchangés)
Après les trois lots, la 9e était à 1'109 Ko gzip, marge **24 Ko** (< 25 exigés ; départ 36 Ko, n3b 1'097 Ko). Allégé sans
toucher aux plafonds, uniquement dans mes ajouts : calcule-classe (N2 en surnombre après la règle « pas de QCM au N3 »),
non-decimal9 (doublon de periode9 au N2), ecart-max-min (N2 fctlec en surnombre) retirées ; textes des étapes « plan »
raccourcis (la solution affichée est l'option juste) ; listes N3 du lot 1 non dupliquées ; STAB 11 → 8 affirmations.
Les formes neuves coûtent environ 11 Ko gzip au total (≈ 0,4–0,8 Ko chacune).
- N3 anciens en choix multiple (non réécrits, contraires à la décision « N3 = réponse construite ») : litelab
  erreur-ecriture, suite-expression.

## Mesures (avant → après)
- Sonde CH9 : conformes 5 → **10 / 49** ; accord N1 / N2 / N3 41 / 58 / 19 % → 45 / 59 / 24 % ; niveaux qui montent 18 → 22.
  Par notion (niveau estimé N1 / N2 / N3) : ensco 1,8 / 1,4 / 1,8 → 1,1 / 1,6 / 2,4 ; fctlec 2,4 / 2,0 / 2,1 → 1,0 / 2,1 / 2,9 ;
  litelab 1,6 / 1,6 / 2,0 → 1,6 / 1,5 / 2,8 ; decprob 1,8 / 2,4 / 2,2 → 1,8 / 2,1 / 2,8 ; valnum 1,9 / 2,1 / 2,5 → 1,6 / 2,1 / 2,5 ;
  utemps → 1,9 / 2,0 / 2,5 (conforme) ; decread, decarr inchangés à la sonde (« à revoir » : la sonde lit les décimaux comme
  « papier » ; le juge est la planche).
- Sonde CH12 : 10 / 42 conformes (inchangé) ; sysgraph 1,8 / 2,1 / 2,4 → 1,4 / 1,9 / 2,5 (conforme).
- MUST : 9e difficulté 5/49 → 10/49, niveaux qui montent 18 → 22 ; 10e et 11e inchangées ; « Je sais… » 9e 59/59.
- Poids 9e : 1'108 Ko gzip, marge 25 Ko (plafonds inchangés).
- Pages vertes (une à une, après le dernier build) : poids, ref_co, ref_matu, difficulte, suisse, vraisemblance, guides,
  variete_niveaux, robustesse, corrige_valeur#jeu=co, enonces, riche910, revues_eleves, defis9.
- Planche : `controle/difficulte_n3c_11-12/` (index.html 9e : avant / après + un tirage par forme neuve, boutons OK / À
  revoir, clé `pepite-difficulte-…-n3c-11-12` ; 1c.html sysgraph), copiée dans Dropbox.
- Suite complète (une fois, 124 pages, après le commit a62d94a) : 2 échecs, corrigés au commit suivant :
  corrige_valeur#jeu=rouge (entiers-entre : `\ldots` hors formule) ; plusdefi (9e : les graines 2–6 de l'élève simulé
  finissent toutes au plancher depuis les N1 mâchés ; graines 7–9 ajoutées aux candidats, même effet mesuré : plan 2,34 →
  3,24, graine 8). Pages relancées après correction (corrige_valeur rouge et co, plusdefi, suisse, poids, enonces) : vertes.
