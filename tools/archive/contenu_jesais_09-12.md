# /contenu — maquettes « Je sais… » des 14 classes restantes (09.12)

Maquettes seulement : aucune modification de l'app (src/, tests, build). Dossier :
`~/Projets/5min2maths-presentation/controle/je_sais_09-12/` (copié dans Dropbox) : une page par classe et `index.html` (récapitulatif).
Specs : `_outils/spec_<classe>.py` (format de spec_11 / spec_1c) ; régénérer tout : `cd _outils && python mk_index.py`.
Le générateur vérifie que chaque code du référentiel est rattaché une seule fois (aucun code manquant, en double ou inconnu).

## Classes faites (« Je sais… » comptés hors « en classe »)
| Classe | Je sais | ≥ 3 formes | < 3 | bientôt | en classe | révision |
|---|---|---|---|---|---|---|
| 9e CO | 68 | 62 | 0 | 6 | 14 | 0 (1re année du CO) |
| 10e CO | 102 | 98 | 1 | 3 | 2 | 14 (9e) |
| 2e Collège | 87 | 85 | 0 | 2 | 4 | 14 (1re) |
| 3e Collège MA1 / MA2 | 66 / 76 | 61 / 70 | 1 / 1 | 4 / 5 | 2 / 3 | 8 (2e) |
| 4e Collège MA1 / MA2 | 60 / 91 | 60 / 89 | 0 | 0 / 2 | 1 / 3 | 11 / 12 (3e) |
| MP1 | 77 | 73 | 0 | 4 | 0 | 8 (11e) |
| FR 6e / 5e / 4e / 3e | 65 / 94 / 77 / 66 | 65 / 89 / 70 / 61 | 0 / 0 / 5 / 2 | 0 / 5 / 2 / 3 | 9 / 14 / 6 / 2 | 0 / 25 / 18 / 20 |
| FR 2nde / 1re / Tle | 81 / 60 / 59 | 75 / 60 / 58 | 0 | 6 / 0 / 1 | 3 / 1 / 0 | 9 / 15 / 9 |
Révision = lignes reprises mot pour mot de la maquette de la classe précédente (FR 1re : les 2 chapitres d'automatismes ; FR 3e : automatismes du brevet).

## Programmes France 2026-27 (vérifié)
- 6e : programme 2025 (cycle 3). 5e : nouveau programme de cycle 4 (2026). **4e et 3e : encore programme 2020 + attendus 2019** (le nouveau entre en 4e en 2027-28 et en 3e en 2028-29) : le référentiel de l'app est donc le bon.
- 2nde et 1re : programmes 2026 dès la rentrée 2026. Tle : programme 2019 jusqu'en 2027-28.
- Sources : [BO n° 10 du 5 mars 2026](https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A), [BO n° 14 du 2 avril 2026](https://www.education.gouv.fr/bo/2026/Hebdo14), [éduscol cycle 4](https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4), [éduscol voie GT](https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt), [SNES](https://www.snes.edu/article/nouveaux-programmes-de-cycle-4-ils-sont-parus-au-boen/).

## Écarts notables (cours et évaluations réels ↔ référentiel), en liseré doré
- 9e : trapèze, distance d'un point à une droite, représentation graphique de la proportionnalité (cours d'un collègue) ; divisibilité par 6 (travail individuel de 9e) et par 50 ; rotations (MER 9e) ; périodique → fraction seulement tiers / neuvièmes (TI).
- 10e : équations impossibles / infinité de solutions (@eqspec), vocabulaire du monôme, arrondi ≠ troncature / valeur de π ; ℝ et irrationnels (MER 10e).
- 2e Collège : vecteurs (épreuve commune de 2e MA1, @vecteurs) ; polynôme défini par des conditions (@?) ; solutions sur le cercle trigonométrique et vrai/faux à pièges (épreuve commune de 2e MA2).
- 3e Collège : lim sin x / x, position courbe / asymptote, tangente de pente donnée, arcsin (MA2) : @? ; asymptote oblique en MA1 (épreuve commune et oral de 3e MA1).
- 4e Collège : l'épreuve commune reprend l'analyse de 3e (section Révision) ; MA2 : fonction définie par une intégrale, EDO linéaire non séparable (xy′ − 3y) : @?.
- MP1 : arc et secteur, coordonnées géographiques (@?), compléter une identité, factoriser au maximum, somme de racines, calcul en notation scientifique.
- FR : DNB 2027 partie 1 = automatismes ; rosace, patrons et script en 3e « bientôt » ; suite arithmético-géométrique (EAM 2026, @suitedef) ; Bienaymé (bac 2026, @sommeva) ; systèmes absents du texte de 2nde 2026 (gardés @?).

## Couverture réelle PAR CODE (première mesure) — 11e et 1re Collège
Sonde : `_outils/couverture_sonde.py` (Chromium sans tête, lecture seule de src/) puis `couverture_classe.py` → `couverture_11e_1c.txt`.
Solide = ≥ 3 formes, niveaux 1-2-3 servis, notions « au niveau » dans tools/niveau.json, présent au Jour J. Vide = 0 forme ou absent du Jour J.
- **11e (86 codes)** : 23 solides, 47 solides mais niveau non audité (notions absentes de niveau.json), 11 fragiles, 5 vides.
  Fragiles : probabilités 11DO1.02–03 (niveaux 1–2 seulement), cylindre 11ES1.02–03 (développement, perspective : 1–3 formes),
  similitude 11ES3.04 (niveau 3 seulement), grandeurs quotients 11FA1.05 (niveau 3 seulement), mise en évidence 11FA2.12, équation
  du 1er degré 11FA3.01 (niveaux 1–2), tracés 11FA5.03–04, calcul mental fractions 11NO1.05 (niveau 1).
  Vides : tangente au cercle 11ES2.04, conventions d'écriture 11FA2.01, interpréter une expression 11FA2.04, expressions équivalentes 11FA2.05, calculatrice 11NO1.11.
- **1re Collège (98 codes)** : 71 solides, 16 fragiles, 11 vides.
  Fragiles surtout par niveaux manquants : fonctions (1.FO.03a, 04a–b, 05a, 07a niveau 1 seul, 09d, 12c–d), factorisation par
  groupements / complète (1.AL.03d–e), systèmes 1.AL.07a, trigonométrie 1.GE.05a–b, triangles semblables 1.GE.03a.
  Vides : énoncés et démonstrations (1.GE.02a–d, 04a, 01e, 1.FO.02a : surtout en classe), tracés (1.FO.07d, 10a–b) et
  **1.FO.06c (droites parallèles) : 10 formes mais notion `droites` hors de l'année → absente du Jour J**.

## Questions pour l'enseignant (groupées)
1. Trapèze : en 9e (cours) ou seulement en révision de 10e ? Divisibilité par 6 et 50 à ajouter au référentiel 9e ?
2. Réciproque de Pythagore : 10e (anciennes évals) ou 11e (référentiel actuel) ? Gardée en 11e.
3. Ancien oral de 3e MA2 : suites, séries et complexes, aujourd'hui en 4e MA2 → laisser en 4e ?
4. 2nde FR : garder un chapitre « Droites et systèmes » alors que le texte 2026 n'a plus les systèmes ?
5. Chapitres sans numéro (MP1, France, « Algorithmique » sans chapitre dans l'app) : le compteur « avant » du générateur affiche 0 (ne compte que les chapitres numérotés), sans incidence sur les lignes.
6. 1.FO.06c : remettre `droites` dans l'année de 1re Collège ?

## Reste à faire
- Passer les maquettes dans l'app (src/) après validation, classe par classe.
- Couverture par code des autres classes (la sonde prend la liste CL en tête) ; auditer le niveau des 47 codes « non audités » de 11e.

## Incident
Une commande pdftotext a tourné par erreur sur des PDF d'un dossier de Dropbox (chemin en Unicode NFD mal résolu). Les sorties ont été supprimées aussitôt, sans être ouvertes : seuls des décomptes de mots-clés ont été affichés.
