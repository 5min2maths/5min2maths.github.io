# /contenu — lignes « Je sais… » « bientôt » des classes de France (10.12.2026)

Branche `agent/contenu` (base master f849fb7), non publiée, non fusionnée. Mission : les 23 lignes « bientôt » de France
(6e : 9, 2nde : 7, 3e : 3, Tle : 2, 5e : 1, 4e : 1), même méthode que le lot suisse : rattacher si une notion couvre vraiment ;
sinon créer des formes au standard (3 niveaux, ≥ 3 formes par niveau, pas à pas, pièges, contextes variés, figures sans la
réponse) ; sinon « en classe ». **Résultat : plus aucune ligne « bientôt » en France** (tools/jesais.py : 0 dans les 7 classes).
Séparation complète : formes et rappels dans les blocs français (src/fr_act.js, `RAPX.fr`) ; tests/suisse.html vert SANS
régénérer la référence (empreinte suisse inchangée).

## Commits
- 530e041 — 2nde : logique (∈, ⊂, implication, contre-exemple), somme de vecteurs, P(A ∪ B), arbre depuis un texte, types / tests / boucles Python
- 8f87be1 — 6e : double / tiers / quart, « n fois plus / moins », horloge à aiguilles, unités de durée, années et siècles, quarts d'heure, codage d'une figure
- 94353e9 — 5e : patron du cube (pliage simulé), perspective cavalière
- 889464e — 4e : translations dans une frise ; 3e : rotations dans une rosace, liens 3e.EG.04
- a7b53b5 — Tle : taille d'échantillon par Bienaymé-Tchebychev
- 9a814c6 — 6e / Tle : formes distinctes pour les lignes à moins de 3 formes (quarts d'heure, millénaire, année bissextile, codage seul ; précision garantie)
- bc0bd28 — 6e : horloge et quarts d'heure aussi au niveau 2
- 8675da5 — src/jesais.js régénéré (mesure du worktree)
- 043bbc1 — rappels propres aux techniques nouvelles (tests/defis9 rappel_technique)
- 80c5281 — `\lt` dans les implications, accord « une année »

## Ligne par ligne
| Classe | Ligne | Décision | Où (notion : formes) |
|---|---|---|---|
| 6e | double, moitié, triple, tiers, quadruple, quart (6e.PF.06) | créée | prop : relation-mult, relation-inverse, relation-chaine |
| 6e | « 4 fois plus », « 5 fois moins » (6e.PF.07) | créée | prop : fois-plus, fois-moins, fois-inverse, fois-calcul |
| 6e | lire l'heure (6e.GM.15) | créée | utemps : horloge-lire, horloge-digital, horloge-angle (figure cadran) |
| 6e | placer les aiguilles (6e.GM.16) | créée | utemps : horloge-grande, horloge-digital, horloge-petite |
| 6e | unités de durée (6e.GM.17) | créée + liens | utemps : unites-duree (+ conv, conv-s, hms existantes) |
| 6e | jours d'une année, années d'un siècle (6e.GM.18) | créée | utemps : annee-jours, annee-bissextile, siecle, millenaire |
| 6e | demi-heure, quart d'heure (6e.GM.19) | créée | utemps : quart-heure, quart-heure-fin, quart-heure-fois |
| 6e | reconnaître carré, rectangle, triangle (6e.EG.24) | créée | angtri : codage-triangle ; symax : codage-nature, codage-nature-seul |
| 6e | lire le codage d'une figure (6e.EG.23) | créée | angtri : codage-triangle, codage-angle ; symax : codage-nature(-seul), codage-axes |
| 5e | cube, pavé en perspective, patron de cube (5e.EG.07/08) | créée | empil : patron-cube-lequel, patron-cube-combien, patron-oppose(-plier), cavaliere-nature, cavaliere-arete |
| 4e | translations dans des frises (4e.EG.09) | créée | symetries : frise-transfo, frise-image, frise-compte |
| 3e | rotations et homothéties, rosace (3e.EG.06) | créée + rattachée | rotation : rosace-angle, rosace-image (+ rot-polygone) ; simil : hom-k, hom-kneg |
| 3e | perspective, vues, patrons, sections (3e.EG.04) | rattachée | solides : section, cone-patron ; volcone : section-forme, section-rayon, section-distance, coupe-axiale |
| 3e | compléter un script Scratch (3e.PI.*) | en classe | blocs Scratch, logiciel : pas de saisie fidèle dans l'app (comme en 6e) |
| 2nde | ∈, ⊂, « et », « ou », implication, contre-exemple | créée, `@ensembles*` | ensembles : inclusion, implication, contre-exemple (logique : partie transversale, sans code) |
| 2nde | représenter la somme de deux vecteurs (2nde.GE.01) | créée | vect3e : somme-meme-origine (figure), somme-point |
| 2nde | système de deux équations | rattachée, `@droitesinter` | « au-delà » (hors texte 2026) : **à trancher** |
| 2nde | P(A ∪ B), P(A ∩ B) | créée, `@proba*` | proba : p-union, p-incompatibles, p-inter-union, p-union-cartes |
| 2nde | arbre pondéré depuis un texte (2nde.SP.10) | créée | probcond : arbre-texte, arbre-traduire |
| 2nde | type d'une variable, affectation, test (2nde.AP.01/02) | créée | algopy : type-variable, completer-test |
| 2nde | boucle bornée ou non (2nde.AP.04) | créée | algopy : completer-range, completer-while |
| Tle | Bienaymé-Tchebychev, taille d'échantillon (Tle.SP.08) | créée | sommeva : taille-echantillon, precision-echantillon (+ concentration-n) |
| Tle | listes Python (Tle.AP.*) | en classe | pas de chapitre Python en Tle dans l'app |

Rappels propres (src/lessons2.js, paquet frx) : relation-*, fois-*, horloge-*, années / siècles, patron-* (empil),
P(A ∪ B), logique. Specs des maquettes (spec_fr2nde, spec_fr3, spec_frtle) et notion_formes.json à jour (hors dépôt) ;
maquettes FR régénérées (JESAIS_VOL du worktree).

## Exemples (calculs refaits)
- relation-mult : « 12 est … de 36 » → le tiers (36 = 3 × 12) ; « 88 est … de 22 » → le quadruple.
- relation-chaine : le quart du double de 48 → 96 ÷ 4 = 24 ; le quart du triple de 72 → 216 ÷ 4 = 54.
- fois-moins / fois-inverse : scooter 480 €, vélo 4 fois moins cher → 120 € ; Léa a 5 fois plus de cartes que Tom, 195 → 39.
- fois-calcul : Paris–Marseille ≈ 775 km, 6 fois plus long que Paris–Orléans → 775 ÷ 6 ≈ 130 km (QCM du calcul).
- horloge-digital / horloge-grande : 13:35 → grande aiguille sur le 7 ; 6 h 15 → sur le 3.
- horloge-angle : 11 h 00 → 30° ; 9 h 30 → 3,5 × 30° = 105°.
- horloge-petite : 6 h 50 → entre le 6 et le 7, plus près du 7 ; 4 h 00 → exactement sur le 4.
- unites-duree : 3 semaines = 3 × 168 = 504 h ; 2 jours = 2 × 1 440 = 2 880 min.
- annee-jours / annee-bissextile : 2030 à 2032 → 2 × 365 + 366 = 1 096 j ; 1er janvier → 31 mars 2032 → 31 + 29 + 31 = 91 j.
- siecle / millenaire : 7 siècles et 3 décennies = 730 ans ; 2 millénaires et demi = 25 siècles.
- quart-heure(-fin, -fois) : demi-heure + quart d'heure = 45 min ; 10 h 40 + trois quarts d'heure = 11 h 25 ; 5 × 45 = 225 min.
- codage-angle : isocèle en C, Â = 61° → Ĉ = 180 − 122 = 58° ; B̂ = 38° → Ĉ = 104°.
- codage-nature-seul : 4 côtés codés égaux, aucun angle droit codé (figure qui a l'air d'un carré) → on peut seulement affirmer losange.
- cavaliere-arete : cube de 5 cm, coefficient 0,6 → 3 cm ; fuyantes de 2 cm, coefficient 0,5 → profondeur 4 cm.
- patron-oppose : rangée de 3 carrés, le 1er et le 3e sont opposés (pliage simulé pour les autres cas).
- frise-image : translation motif 1 → motif 3, le motif 4 va sur le 6 ; frise-compte : frise alternée, 2 autres images du motif 6.
- rosace-angle : 8 motifs, 1 → 5 : 4 × 45° = 180° ; 5 motifs, 1 → 5 : plus petit angle 72°.
- rosace-image : 6 motifs, 3 → 1 (4 crans, 240°) : le 6 va sur le 4.
- inclusion : seule vraie parmi 4 : [0 ; 3] ⊂ [−1 ; 3] ; 11 ∈ [4 ; 11].
- contre-exemple : « si x < 3 alors x² < 9 » → −4 ; « si x² > 25 alors x > 5 » → −6.
- somme-point : A(1 ; 3), B(−2 ; 3), C(3 ; 4) → E = B + C − A = (0 ; 4) ; A(2 ; 2), B(6 ; 5), C(−1 ; 6) → (3 ; 9).
- p-union : 0,26 + 0,28 − 0,09 = 0,45 ; p-union-cartes (32 cartes) : cœur ou figure → (8 + 12 − 3)/32 = 17/32.
- p-inter-union : 0,51 + 0,34 − 0,63 = 0,22 ; p-incompatibles : 0,16 + 0,42 = 0,58.
- arbre-texte : 20 % carte, 45 % parmi eux → branche F → Ā : 0,55 ; 75 % parmi les autres → F̄ → Ā : 0,25.
- arbre-traduire : « parmi ceux qui ont la carte, 24 % … » → P_F(A) = 0,24 ; « 42 % … et … » → P(D ∩ S) = 0,42.
- type-variable : x = "12" → str ; x = a / 2 avec a = 7 → float (3.5).
- completer-range : somme 1 + … + 24 → range(1, 25) (affiche 300) ; completer-while : seuil 5 000 → while c <= 5000.
- taille-echantillon : p = 0,1, δ = 0,1, risque 0,05 → n ≥ 0,09 / (0,05 × 0,01) = 180.
- precision-echantillon : p = 0,2, n = 10 000, risque 0,04 → δ² = 0,16 / 400 = 0,0004, δ = 0,02 ; n = 400 → δ = 0,1.

## Tests
Ciblés (après chaque lot) : suisse (référence NON régénérée), separation, france, ref_fr, chapitre_classe, poids, plusdefi,
pas_a_pas, corrige_valeur, revues_eleves, variete_fr, vraisemblance, frcollege, frlycee : verts. Aucun plafond relevé.
Suite complète n° 1 (123 pages, après 8675da5) : 2 échecs — defis9 rappel_technique (14 techniques nouvelles sans rappel
adapté → corrigé par 043bbc1) et parcours#section=r27 (navigateur sorti sans résultat, vert relancé). Suite complète n° 2 (123 pages, après 80c5281) : **aucun échec**.

## À décider
1. Système 2×2 (2nde) : rattaché à `@droitesinter` sans étoile, donc « au-delà » (liseré doré, non montré comme attendu)
   parce que le texte 2026 ne le cite pas ; s'il est au programme de votre progression, passer en `@droitesinter*`.
2. P(A ∪ B) et la logique (∈, ⊂, implication) sont attachés par `@proba*` / `@ensembles*` (notion entière) : granularité notion,
   pas forme ; « Me tester » sert toute la notion. Si on veut un lien précis, il faut un code (absent du référentiel extrait).
3. Mesure « formes par compétence » = borne basse sur 30 graines : 6e.GM.16 et 6e.GM.19 restent à « 2 formes » mesurées alors
   que 3 formes existent (les tirages 1–30 n'en voient que 2) ; 2nde.AP.01 (type d'une variable) n'a qu'une forme (la ligne
   est « ok » grâce à 2nde.AP.02) ; 5e.EG.07 : 2 formes (cavalière). Rien de bloquant.
4. En classe : 3e Scratch (3e.PI.*) et Tle listes Python (Tle.AP.*) ; à revoir si un éditeur de code arrive dans l'app.
