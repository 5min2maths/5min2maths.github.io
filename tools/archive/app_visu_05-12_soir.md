# /app 05.12 (soir) — visualisations validées par l'enseignant le 05.12

Mission : construire les idées validées le 05.12 et pas encore faites (tools/visualisations.md, « Validées le 05.12 »),
11e d'abord, et vérifier les quatre « déjà faites ». Code : `src/visu.js`, bloc « 05.12 soir » en fin de fichier (paquet
« v », chargé à la demande) ; aucune règle CSS ajoutée (styles en ligne). L'élève MANIPULE (boutons, curseur, toucher,
poignées) ; pas de ▶ ; une phrase-titre par visualisation. Une visualisation par commit (branche agent/app).

## Les huit faites

| N° | Lien | Phrase-titre | Manipulation | Leçons | Commit |
|---|---|---|---|---|---|
| 12 | #v-paralleles | Avec deux parallèles, la sécante fait des angles jumeaux : alternes-internes et correspondants ont toujours la même mesure. | sécante à tourner (curseur, poignée dorée) ; modes Alternes-internes / Correspondants / Tous ; toucher un angle → son jumeau s'allume, même mesure ; « Pencher d₂ » → plus de jumeaux | angles (11e, Collège, MP) | 8009017 |
| 17 | #v-film | Multiplier par un négatif, c'est renverser : la marche (vers la gauche) ou le film (à l'envers). Deux renversements, et on revient à l'endroit. | marche → / ←, film endroit / envers, « ▶ Projeter » ; il regarde toujours dans le sens de SA marche (à l'envers, on le voit reculer) ; tableau des signes rempli au fil des cas ; 🎲 | rel (choix après « Tir à la corde ») | f6186af |
| 20 | #v-rubans | Diviser par une fraction, c'est compter combien de morceaux de cette taille il y a dans le ruban. | « ✂ Couper » (ou toucher le ruban) : 2 ÷ 1/4 = 8, 2 ÷ 2/3 = 3, 3 ÷ 3/4 = 4, 2 ÷ 3/4 = 8/3 (morceau partiel) ; compter les 1/q puis grouper par p = multiplier par l'inverse | fracmul | cf32f12 |
| 11 | #v-roue | Une roue qui fait un tour avance de son périmètre : un peu plus de 3 diamètres. Ce nombre, c'est π. | roue peinte (60 ou 40 cm), curseur ou roue à glisser ; la peinture se dépose sur un sol gradué en diamètres ; un tour = 3 d + un petit bout, ≈ 3,14 | disque (« Périmètre (roue) » puis « Aire (parts) ») | 7f15aa8 |
| 14 | #v-calque | Une rotation, c'est un papier calque qui tourne autour d'une punaise : chaque point tourne autour du centre O, du même angle. | « Décalquer », « Planter la punaise en O », tourner (curseur ou doigt) ; arc A → A', OA = OA', angle signé ; punaise à côté ou au pied du drapeau ; sans punaise : refus | rotation (isom : pas de leçon active) | 21086ad |
| 15 | #v-taxi | Le compteur du taxi est une fonction affine : la prise en charge, c'est l'ordonnée à l'origine ; le prix au km, c'est la pente. | « Roule » (km), « Prise en charge », « Prix au km » ; compteur, point et droite, marche +1 km → +a | affine (« Taxi » puis « Escalier ») | 2d77a74 |
| 18 | #v-pctsucc | Un pourcentage se calcule toujours sur le montant du moment : après une hausse puis une baisse du même pourcentage, on ne revient pas au départ. | hausse et baisse dans l'ordre choisi : 150 → 180 → 144 ou 150 → 120 → 144 ; × 0,96 ; curseur 10 à 50 % (de 10 en 10) | pctvar | a8fb1e5 |
| 19 | #v-equilibre | La moyenne est le point d'équilibre : posée sur la moyenne, la règle tient en équilibre, les écarts à gauche et à droite se compensent. | pivot à déplacer (curseur, triangle) ; la règle penche ; équilibre en 6 pour 3, 4, 4, 9, 10 ; toucher la règle : + un cube, toucher une pile : − un cube | diagr (9e–10e), stats (MP), statdesc (4e Collège) | 187a4f6 |

N° 19 : la mission disait « seulement si une notion de statistiques existe pour une classe » : **elle existe au CO**,
`diagr` « Diagrammes et moyennes » (9e, reprise en 10e, leçon active avec Devine « moyenne de 6 ; 6 ; 3 »). La note de
tools/visualisations.md (« pas de notion de statistiques au CO ») était fausse. La médiane (« élèves rangés par taille »)
n'est pas faite (stats MP en suspens).

Valeurs jamais celles des Devine / défis : angles 58° (leçon : 70°) ; rel (−3)(−4) exclu ; fracmul 3/4 ÷ 1/8 et 2/3 ÷ 4/9
exclus ; roue 60 et 40 cm (leçon : 70 cm, rayon 6) ; rotation sans cible (défis 90°, −60°, −120°) ; taxi 6 CHF + 2,50 CHF/km
(défis : pentes 2, 3, −0,5) ; pctvar 150 CHF, 20 % (Devine 10 %, défis 80, 50, 40) ; moyenne 3, 4, 4, 9, 10.

## Les quatre « déjà faites » (vérifiées)
- n° 8 **#v-agrand** : couvre l'idée (k = 2 : pavé quadrillé, 2 × 2 × 2 = 8 petits pavés ; aires × k², volumes × k³). Rien à changer.
- n° 9 **#v-pyrcube** : couvre le ⅓ (3 pyramides remplissent le cube) ; le versement est dans #v-archimede (cône → cylindre).
  « Sable versé 3 fois dans un prisme » non fait : pas nécessaire.
- n° 10 **#v-disque** : couvre exactement l'idée (parts tête-bêche → πr × r).
- n° 16 **#v-pente** : l'escalier oui, mais pas de curseurs m et p. Ils sont dans #v-taxi, proposé avant l'escalier dans la leçon
  affine : ajustement jugé inutile (si l'enseignant le veut quand même : un mode « À toi » avec deux curseurs, ≈ 15 lignes).

## Bug trouvé et corrigé : texte invisible dans les SVG (typographie du 05.12)
`nobrPunct` (src/app.js, commits typographie du 05.12, non publiés) entourait « mot : » d'un `<span>` HTML, y compris dans les
`<text>` des SVG : un élément HTML dans un `<text>` n'est pas dessiné → l'étiquette disparaît après la mise en forme
(« arbre : ? m » de #v-ombre, « f ∘ g : g d'abord » (act_2c), « → en haut à droite : … » (act_col34)…). Les tests ne le
voyaient pas (textContent inchangé). Corrigé : jamais dans un `svg` (commit dc5cef2), test ajouté (#v-ombre après la mise en forme).

## Pour /entretien : faux vert de run_tests.sh
Une erreur de syntaxe dans le script d'une page de test (ici `const PA` déclaré deux fois dans tests/visu.html) empêche
`Lot.lance()` : la page n'écrit aucun résultat, et run_tests.sh la compte « ok (page d'aperçu, sans résultat écrit) ».
La page visu.html entière passait donc pour verte. Piste : un résultat vide n'est « ok » que si la page est déclarée aperçu
(ou lire la console : « Uncaught » → échec).

## Technique
- Registre : TITRES (8), COURT (taxi, pente « Escalier », film, roue « Périmètre (roue) », disque « Aire (parts) ») ; VISU.lesson :
  paquet « 11 » angles, rel = [corde, film], fracmul, stats ; « cos » disque = [roue, disque], rotation, affine = [taxi, pente],
  pctvar, diagr ; « 14 » statdesc.
- Outils communs du bloc : `poignees` (glisser une poignée [data-h]), `secteur` (secteur angulaire), `TC` (texte coloré).
- Tests `tests/visu.html` : mesures portées par le dessin (angles data-deg, peinture data-l, morceaux data-w, barres, point du
  taxi, rotation du calque, inclinaison de la règle), refus (sans punaise, angle extérieur), 20 séries aléatoires (équilibre),
  30 tirages (film), étiquettes sans chevauchement (`chev`), 360 px, leçons (Devine → Visualise), choix des leçons à deux
  visualisations, liens #v-….
- Captures : `~/Projets/5min2maths-presentation/controle/visu_05-12_soir/` (25 png, 360 px de large, hauteur 640 ou 900 pour
  voir le résultat), planche `index.html`.

## Tests et poids
- visu, actives, seance : verts. Suite rapide (`run_tests.sh --rapide`, 34 pages) : verte sauf **tests/poids.html** : 13 (1604 > 1603 Ko), fr8 (1705 > 1704), fr9 (1731 > 1730), fr12 (2007 > 2006) — classes pile au plafond avant, le registre (titres, tables de leçons) ajoute < 1 Ko gzip même compacté ; plafonds non relevés (consigne), à trancher à la fusion. test_nom : ok.
- Poids (tools/poids.py taille) : premier écran +0 à +1 Ko gzip (11e 1429 Ko avant et après ; 13, fr9, fr11 : +1 Ko) ;
  paquet « v » (à la demande) 232 466 → 278 378 octets brut, 67 740 → 80 462 gzip. Plafonds non touchés.

## Reste
- **Montrer la planche à l'enseignant avant publication.**
- n° 16 : trancher (curseurs m, p dans #v-pente ou non).
- Médiane (« élèves rangés par taille ») si stats MP reprend.
