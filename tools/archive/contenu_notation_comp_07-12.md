# /contenu 07.12 nuit — notation (^ _), sujets riches suisses en France, formes 10FA1.05 et 1.FO.04a, liens 1re par formes

Branche agent/contenu (base master cfb4691), non publiée. Points 4 à 7 des décisions de l'enseignant du 07.12 soir.

## 1. « ^ » et « _ » visibles seulement dans les formules (commit 598e6dc)
- Exposants et indices écrits en \( … \) À LA SOURCE (pas de passe globale), dans les textes communs CH/FR, pièges et indices :
  ch4c_ana, ch3c_*, ch11_*, ch1c_*, riche_*, gen3, variantes, generators, engine, defis*, fr_*, ch_mp3/4.
- Sonde (hors suite, 14 graines) : 0 texte visible avec « ^ » ou « _ » hors formule sur 134 232 tirages
  (CH 9e–4e Collège, MP, FR 6e–Tle), aucune formule déséquilibrée.
- Changement suisse voulu (référence régénérée en fin de lot).

## 2. Sujets riches suisses « (9e) », « (10e) » en France (commit bfe3343)
- Crochet `richFn` (src/sujet.js) → `frRichEx` (src/fr_college.js, paquet frx, France seulement) : rien ne change en Suisse.
- Francisés (maths au programme de la classe FR) : CHF → €, « au franc » → « à l'euro », PPMC → plus petit multiple commun,
  rabais → remise, course d'école → sortie scolaire, lieux suisses → français ; énoncés propres : altitudes (Chamonix, mont Blanc…),
  TVA 20 % HT/TTC, notes sur 20 (diagrammes).
- Retirés en France (maths pas encore au programme ; 26 paires classe × exercice) :
  - 6e : dec9 E2/R1, frac10 E1/E2/R1, frac9 E1/E3/R0, geo9 E2/R1 ;
  - 5e : diagr E1/R0, frac10 E1/E2/R1, frac9 E3, rel10 E1, transf9 E1/E2/E3/R1 ;
  - 4e : prop10 E3, prop9 E3, transf10 E1/E3/R0.
- Bug corrigé au passage (riche_10, « Les soldes ») : article « du / des / de la » selon l'objet.

## 3. Formes de l'année pour 10FA1.05 (10e) et 1.FO.04a (1re Collège)
- 10FA1.05 (litconv, riche_10.js, paquet 10s) : 2 → 5 formes — interp-prog (programme de calcul ↔ expression),
  interp-lettre (que représente x, 2x, (x + n)/e en situation), interp-struct (somme, différence, produit, quotient, carré).
  Liens : src/ref_co.js et tools/ref_co.py.
- 1.FO.04a (fimg, riche_1c.js, paquet 12o) : 2 → 5 formes — nb-preimages (0, 1 ou 2 antécédents, choix), lire-toutes-preimages
  (ensemble des antécédents sur une parabole), lire-vocab (image / antécédent / point du graphe). Une seule entrée VARX par
  niveau, repli sur GEN.fimg une fois sur deux (les nouvelles formes ne dominent pas les tirages).
- tools/volumes.py : 10e « compétences < 3 formes » 1 → 0 (formes 1051 → 1056) ; 1re Collège 1 → 0 (1140 → 1144) ; à préciser 0.

## 4. 1re Collège : liens de compétence par FORMES
- REF_MATU.q : les 19 liens « id@niveau » deviennent « id » (riche_1c.js, commentaire daté) ; formes ajoutées dans la table F :
  1.FO.04a, 1.AL.02a (identités), 1.FO.07b (sommet lu / forme canonique), 1.FO.09d (inéquations du 2e degré), 1.GE.03c (similitude, aires et volumes).
- Notes de compétence de 1re modifiées (voulu : l'enseignant est seul utilisateur). Tests qui figeaient les anciens liens mis à jour
  avec commentaire daté : tests/lot_26_11.html (factor, fimg, fimg, inter, angles + liste de formes obligatoire), tests/ref_matu.js
  (erreurs enregistrées par forme, plan du testeur factor|1–3).

## Poids (premier chargement, Ko gzip, plafonds inchangés)
- Compensation : défis de niveau 4 morts retirés (PROBS des chapitres remplacés par DEFIS, src/defis.js chargé après) :
  ch4c_ana (12, point 1), ch1c_no (5), ch1c_geo (5), ch11_no2 (5).
- Après le lot : 9e 1124,97 (reste 8,03) ; 10e 1340,68 (7,32) ; 11e 1451,62 (8,38) ; 1re 1563,00 (1,00) ; 2e 1630,76 (4,24) ;
  3e 1760,34 (2,66) ; 4e 1875,22 (3,78) ; nouveau 729,31 (7,69) ; MP 12 1506,58 (4,42), 13 1491,94 (4,06), 14 1885,74 (4,26), 15 2000,30 (4,70) ;
  FR 6e 1285,81 (384,19), 5e 1588,78 (115,22), 4e 1637,82 (97,18), 3e 1716,95 (43,05), 2nde 2015,14 (50,86), 1re 2001,57 (54,43), Tle 2018,63 (30,37).

## Reste
- Faux positifs de la sonde France (cornet de glace, lancer franc, « la 10e » ordinal) : rien à faire.
- 1re Collège : marge de poids 1 Ko, la plus serrée.
