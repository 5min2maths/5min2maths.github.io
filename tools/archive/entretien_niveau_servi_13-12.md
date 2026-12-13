# /entretien — niveau servi ≠ niveau affiché (13.12)

Signalement (agent figures, 13.12) : en 10e CO, angtri demandé au N3 sert parfois une forme du N2 (angle extérieur, avec figure)
étiquetée N3 (8 fois sur 1 500). Grave avec les règles « N3 = sans figure » et « N1 = automatisme ».

## 1. Cause (src/engine.js, Engine.make, chemin de séance sans graine)

- La boucle de tirage refait toute forme hors programme de la classe (`horsCO` : q.co / q.mp / q.fr d'une autre classe, HORS_CO,
  HORS_FR, HORS_MP, HORS_MA1). Après **15 refus de suite** (`t % 15 === 0 && !lastOk`), elle **descendait d'un niveau** (`lv -= 1`),
  repli prévu le 26.11 pour les niveaux réellement vides (quartiles en 4e FR).
- Puis `keep()` réécrivait `q.d = asked` : la question du niveau inférieur portait l'étiquette du niveau demandé (le code, lui,
  disait la vérité : `angtri-2-…`).
- 15 refus ne prouvent pas que le niveau est vide. angtri N3 en 10e : 3 tirages sur 4 sont des formes de 9e
  (`VA("angtri", 3, [9], …)` de src/variantes.js pose q.co = [9] sur la question, pas f.co sur la fonction : build ne les écarte pas,
  make les refuse une à une). 0,72^15 ≈ 0,5 % de descentes accidentelles.
- Les replis des banques (`return GEN[id](lv)` après 14 à 30 essais, `old()` → null) restent au MÊME niveau : ils ne changent pas
  l'étiquette (c'est le contrôle des formes de tests/difficulte.html qui les surveille, classes de DIFF_EXP).

## 2. Ampleur (sonde non commitée tests/_niveau_servi.html, 30 tirages par notion du catalogue et niveau 1–3)

Source des formes déclarées : **le niveau de construction lu dans le code de la question** (`id-niveau-graine`), comparé au niveau
où make a commencé à tirer (après les remontées voulues UP11 / UPMP / UPC / UPFR). C'est la seule source uniforme pour les
18 profils : les registres T9 / T12 / C12L groupent par thème, pas par niveau ; add() / FN10 / L10 sont dans des fermetures ;
DIFF_EXP (tests/difficulte_exp.js, validé) ne couvre que CH9–CH15. En complément : ctx servi absent des formes du niveau
(DIFF_EXP, sinon 120 tirages Engine.build au niveau) mais présent à un autre niveau.

| Profil | Tirages | Descente étiquetée faux | % |
|---|---|---|---|
| CH9 / CH10 | 4 410 / 7 470 | 0 / 0 (angtri 10e : 4 sur 1 500 en ciblé) | 0 |
| CH11 – CH15 | 81 360 | 48 | 0,06 |
| MP12 – MP15 | 53 640 | 43 | 0,08 |
| FR6 – FR9 | 27 540 | 0 | 0 |
| FR10 – FR12 | 42 660 | 23 | 0,05 |
| **Total** | **217 080** | **114** | **0,05** |

Notions touchées (descente du N demandé) : **eqverif N2** (de loin la plus fréquente : 11e, Collège, MP), angtri N2–N3, prio N3,
distrib N2–N3, eq1 N1–N3, probeq N2–N3, valnum N3, litelab N2, pythfig N1–N3, quadri N3, eqfrac N2 ; côté FR 2nde–Tle, des notions
analogues (liste brute dans la sortie de la sonde). Aucun niveau n'est réellement vide : après correction, le recensement des 18
classes × notions du catalogue × N1–N3 (40 graines) trouve **0 niveau sans forme du programme**.
Mesure « ctx d'un autre niveau sans descente » : 0 en CH et MP ; 19 en FR8–FR9 (prop, sci, ucomp, fracadd, factor…) : formes bien
tirées par la banque du niveau (code au bon niveau), rares au niveau et présentes aussi à un autre : bruit d'échantillon ou ctx
partagé entre niveaux, pas une fausse étiquette (à regarder par /contenu lors du passage des classes FR à la grille).

## 3. Correction appliquée (src/engine.js seulement ; aucun fichier de /contenu touché)

- `Engine.levelForm(state, id, lv, bad)` : une question du programme de la classe au niveau lv (graines 1 à 40), ou null ;
  mémorisé par classe, notion, niveau (et défi court) ; appelé **seulement après 15 refus de suite** (rare) : rien au chargement.
- make : après 15 refus, **on ne descend que si levelForm est null** (niveau vraiment vide) ; sinon on continue au même niveau
  (budget de 60 essais ; au pire, la question à graine fixe du niveau).
- keep : si la question vient quand même d'un niveau plus bas (niveau vide), **q.d = niveau réellement servi**, décalé comme la
  remontée (`asked − (level − niveau servi)`, au moins 1). Remontées voulues inchangées.
- Pourquoi ce choix : corriger seulement l'étiquette aurait laissé l'élève qui demande N3 recevoir du N2 (0,05 % des tirages) ;
  corriger le repli supprime la cause sans changer le tirage normal (rejet = même loi que le filtrage). Les questions à graine
  (codes, carnet, références figées) ne passent pas par ce chemin : codes inchangés.

## 4. Contrôle automatique (tests/difficulte.html, bloc « niveau servi », + 12 s)

(1) repli forcé (20 refus au N3, angtri 10e) → reste N3 ; (2) N3 entièrement hors programme → N2 étiqueté N2 ; (3) recensement
des niveaux vides, 18 classes : liste `NIV_VIDE` = cas connus (vide aujourd'hui), qui ne peut que diminuer (nouveau cas = ÉCHEC,
cas résolu = à retirer) ; (4) 14 000 tirages make (2 par notion et niveau, 18 classes) : **seuil 0 % d'étiquette fausse**.
Vérifié : sur l'ancien moteur, (1) et (2) échouent. Sonde après correction : **0 descente sur 217 080 tirages** (angtri 10e
ciblé : 0 sur 1 500) ; ctx « autre niveau » 24 (CH10 diagr, FR8–FR9), même bruit qu'avant. Références suisses et françaises :
0 notion changée (1 632 + 780) ; test_nom ok. src/engine.js → difficulte ajoutée dans tools/tests_rapides.txt.

## 5. À décider (pas fait : touche le tirage et les codes)

- Marquer f.co sur les fonctions VA(…, [9], …) / VA(…, [g], …) de src/variantes.js (comme NO12 / PRET12) : build les écarterait
  d'emblée au lieu de les refuser une à une (moins d'essais), mais les graines des autres classes donneraient d'autres
  questions → codes et références à régénérer. Même loi de tirage ; gain = vitesse seulement.
- eqverif N2 (11e, Collège, MP) : ≈ 82 % des tirages sont hors programme de la classe : niveau pauvre en formes (à /contenu).
