# Découpage France par classe (07.12 soir, agent /entretien, branche agent/entretien)

Décision de l'enseignant (07.12 soir) : corriger le poids en priorité en découpant les fichiers fr_* par classe, sur le
modèle du découpage suisse du 02.12 ; aucun plafond relevé ; profils suisses identiques (empreinte, tests/suisse.html).
Décision complémentaire du même soir : marge provisoire France +15 Ko jusqu'au 20.12 si le découpage sûr ne suffit pas
→ **non utilisée** (toutes les classes françaises passent sans elle). Noté pour plus tard : découper le paquet x
(histoires, curieux) pour ne charger que les récits de la période (tools/poids.md).

## Résultat (premier chargement, Ko gzip ; master 7caa9b7 → après)

| Classe | master | après | plafond | reste |
|---|---|---|---|---|
| Nouvel élève | 734,4 | 729,1 | 737 | 8 |
| 9e / 10e / 11e | 1131,1 / 1346,7 / 1458,5 | 1125,8 / 1341,3 / 1453,2 | 1133 / 1348 / 1460 | 7 / 7 / 7 |
| 1re / 2e / 3e / 4e Collège | 1564,5 / 1633,9 / 1763,4 / 1879,2 | 1562,9 / 1632,3 / 1761,8 / 1878,6 | 1564 / 1635 / 1763 / 1879 | 1 / 3 / 1 / 0 (0,4 exact) |
| MP 1re / 2e / 3e / 4e | 1509,7 / 1495,1 / 1888,7 / 2004,2 | 1508,1 / 1493,5 / 1887,1 / 2003,6 | 1511 / 1496 / 1890 / 2005 | 3 / 3 / 3 / 1 |
| France 6e / 5e / 4e / 3e | 1658,7 / 1696,9 / 1730,7 / 1763,5 | 1283,8 / 1587,3 / 1636,5 / 1715,6 | 1670 / 1704 / 1735 / 1760 | 386 / 117 / 99 / 44 |
| France 2nde / 1re / Tle | 2060,9 / 2065,1 / 2064,4 | 2014,9 / 2001,3 / 2018,4 | 2066 / 2056 / 2049 | 51 / 55 / 31 |

Objectif (≥ 15 Ko de marge par classe française) atteint ; Suisse : −0,6 à −5 Ko, jamais plus lourde qu'avant.

## Ce qui a été fait

1. **fr_2nde.js, fr_fin.js, fr_3e.js** découpés en IIFE successives partageant leurs noms par un objet global
   (`FR2NDE`, `FRFIN`, `FR3E`) ; morceaux du lycée (`@1`) hors du collège français. Enregistrement tolérant à un
   morceau absent (`if (!lv) continue`, `.filter((d) => d.g)`).
2. **ch4c_ana.js** (4e Collège, chargé par le lycée français) : morceau `@1` = générateurs et défis des 15 notions sans
   place en France (volrev, normale, matrices, translin, appllin, intsubst, statdesc, bayes, syslin, bases, cplxalg,
   cplxtrig, cplxeq, suitegeom, serie), hors de toute la France (−48 Ko au lycée). Leçons, indices et compétences de ces
   notions restent dans le premier morceau (NEW d'origine sans `lv`) : la 4e Collège ne paie que ≈ 1 Ko de découpage.
3. **Morceaux d'autres classes, segments ENTIERS seulement** (`RETIRE_FR_CLASSE`) : 6e −23, 5e −5, 4e −3, 1re −fr_tle.js.
   Un premier essai fichier par fichier (listes plus longues) coûtait +3 à +10 Ko à la Suisse (segments coupés) : abandonné.
   Refusés par l'empreinte : sujets RICH (riche_2c, riche_col34, riche_sys1c) au lycée et en 3e, defis_sec2 en 5e
   (PROBX), tout morceau du lycée en 2nde (écran « Mes compétences », lignes 2nde.AU).
4. **Compensations suisses** : REF_FORMES découpé (MATU → paquet de ref_matu.js, FR → paquet de ref_fr.js) ; chargeur de
   index.html minifié (tools/minijs.py, −0,8 Ko pour chaque classe) ; table S = nombre de segments (−0,2 Ko).
   tools/poids.py (chargeur(), page_docs()) lit les deux formes.

## Méthode et contrôles

- Crible (outil de travail, hors dépôt) : empreinte de tools/poids.py (questions à **10 graines**, niveaux 1–4, leçons,
  catalogue, registres de la classe, sujets RICH) + **écran « Mes compétences »** (lignes, liens, formes sur 30 graines).
- Sources découpées vs sources de master : IDENTIQUE pour les 18 profils (9e–11e, 1re–4e Collège, MP 1re–4e, France 6e–Tle).
- Listes par classe : IDENTIQUE (fr6, fr7, fr8, fr11).
- `tools/poids.py ordre` seul après build neuf, tests/suisse.html, suite complète : voir ETAT.md (07.12 soir).

## Reste

- Suisse toujours serrée (1re, 3e, 4e Collège < 1,5 Ko) : la piste est « chapitres à la demande » (tools/poids.md).
- 2nde française : rien de plus à retirer sans toucher l'écran « Mes compétences » (catalogue de toutes les années).
- Paquet x par période (histoires, curieux) : chantier noté.
