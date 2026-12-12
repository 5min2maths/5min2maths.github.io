# /app 10.12 au soir — visualisations, lot 9 (branche agent/app-visu9)

Demande de l'enseignant (10.12 au soir) : « tu nous fais des petites visu ? ». Inventaire des trous par une sonde non commitée
(`tests/_trous_visu.html`, sources dans l'ordre de build.py) : 11e CO, puis 1re Collège, puis 10e, puis 9e. Un commit par
visualisation, branchée sur sa leçon (après « Devine »). Détail : tools/visualisations.md § « Lot 9 ».

## Fait (7 visualisations, l'élève manipule)
| Lien | Notion (classes) | Ce que l'élève manipule |
|---|---|---|
| #v-allumettes | litinterp (11e CO, Collège, MP) | n au curseur, motif carrés / triangles, il allume chaque morceau de 3n + 1 ou 4n − (n − 1) |
| #v-niveler | demoalg (11e, 1re Collège) | 3, 4, 5 consécutifs ou 2 impairs : « Ranger », puis n (et m) au curseur |
| #v-semblables | reduire (10e–11e, Collège, MP ; 5e–3e France) | choix de la somme et de la fusion, x au curseur |
| #v-diagpave | pythfig (10e–11e, Collège ; 4e France) | rotation, a, b, c au curseur, étapes sol / debout / les deux |
| #v-patates | implication (1re Collège) | P et Q au choix, toucher un nombre, ⇄ réciproque, contraposée |
| #v-branche | eqirr (1re Collège) | équation au choix, x au curseur, « Élever au carré » |
| #v-membres | eqspec (1re Collège, MP) | m et p au curseur |

Calcul littéral de 11e : litequiv (tuyaux), distrib, factor, idrem déjà couverts ; ajoutés litinterp, demoalg, reduire ;
valnum, parenth, litecr écartés (drill habillé ou geste déjà fait par le Manipule). Aucun générateur ni niveau touché.

## Règles tenues
Valeurs jamais celles du Devine ni des défis (liste dans visualisations.md) ; aucun <span> dans un texte de SVG ; cercle de
toucher 18 px (pas de poignée nouvelle : curseurs et boutons) ; tout le code dans le paquet « v », registre (titres, tables) au
premier écran. France : seulement reduire et pythfig (notions françaises, mêmes leçons) ; litinterp, demoalg, implication,
eqirr, eqspec ne sont pas françaises (test dans visu_fr).

## Défauts trouvés en capture et corrigés
Figures trop petites (allumettes, cubes, tuiles, pavé) ; vide au-dessus des carrés ; « 1x » dans membres ; pavé vu en enfilade
(diagonale du sol de l'avant vers le fond) → coin de gauche vers coin de droite, élévation 32° ; contraposée : Q éteint.

## À montrer
Planche : `5min2maths-presentation/controle/visu_10-12_lot9/index.html`.
