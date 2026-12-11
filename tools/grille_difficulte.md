# Grille de difficulté des niveaux (validée par l'enseignant le 10.12.2026)

Constat du 10.12 : les niveaux 1–3 étaient des étiquettes posées notion par notion, sans règle commune ; une sonde
(note structurelle) les trouvait plats ou inversés pour environ la moitié des notions de l'année (11e : 18/30 ;
2nde FR de même). Commentaires de l'enseignant : « difficulté 3 ?? » (pow9 2nde, structexpr Tle), « ça me pose
souvent question ». Le défi (niveau 4) se détachait bien.

Chaque niveau se lit **dans la classe où la notion est au programme** (une notion d'une année précédente affiche
« Rappel de 5e », pas de gemmes). Une question doit remplir les critères de son niveau sur **les trois axes**.

| Niveau | Calcul / raisonnement | Consigne | De tête ou sur papier (ajout de l'enseignant, 10.12) |
|---|---|---|---|
| **1** | une étape, application directe, nombres simples | courte et simple | l'élève doit pouvoir répondre facilement de tête |
| **2** | deux étapes, OU nombres moins sympathiques (fractions, négatifs, décimaux), OU un petit contexte | un peu moins courte et simple | pas toujours de tête |
| **3** | plusieurs étapes, problème inverse, transfert ; niveau d'une vraie évaluation | il faut comprendre un énoncé | papier-crayon quasiment obligatoire |
| **4 (défi)** | inchangé : problème riche, au-delà d'une question d'évaluation ordinaire | | papier-crayon |

**Niveau 1 précisé par l'enseignant (11.12, planche 11e, volcone « revol-diametre ») :** « le niveau 1 doit vraiment être :
voilà les données complètement mâchées, applique simplement ». Donc au N1 : les données sont **directement celles de la
formule** (le rayon, pas le diamètre ; les mêmes unités ; la hauteur, pas la génératrice), **aucune notion à interpréter**
(pas de « solide de révolution » à se représenter, pas de figure à décoder), une seule application de la règle.
Tout ce qui demande de passer du diamètre au rayon, de convertir, de se représenter la situation ou de choisir la formule
va au **N2** au minimum. Quand il y a une figure, **les données sont sur la figure et la question tient en une ligne**, sans phrase qui
redit la figure (11.12, simil « rapport-dist » : « trop de texte pour du niveau 1 — mettre tout sur la figure et poser une
question simple et directe »). Cette règle est **obligatoire** (4e axe) et explique une bonne part des N1 jugés trop lourds.

Les trois axes du tableau, plus la règle du N1 ci-dessus, sont **obligatoires**. Les critères suivants (validés le 10.12) servent d'**indicateurs**, pour
départager un cas douteux, sans obligation :

| Indicateur | Niveau 1 | Niveau 3 |
|---|---|---|
| Choix de la méthode | la consigne dit quoi faire (« avec une identité remarquable ») | l'élève doit reconnaître seul la méthode |
| Données | toutes données directement | à chercher dans un texte ou une figure, parfois une donnée inutile ou à déduire |
| Changement de registre | aucun | texte → expression, graphique ou figure → calcul |
| Pièges | aucun piège classique | un piège de signe, d'unité ou de priorité est normal |

**Durée du N3 (enseignant, 11.12)** : un N3 peut être un vrai problème de plus de 5 min — « le concept c'est de faire des
maths, pas 5 minutes vite faits par jour pour s'illusionner qu'on en fait » ; ne jamais raccourcir ni déclasser un N3 pour sa
durée.

**Contrôle sur les données réelles (janvier 2027)** : temps cible ≈ moins de 30 s au niveau 1, ≈ 1 min au niveau 2,
pas de plafond au niveau 3 ; comparé aux temps médians et aux taux de réussite des élèves.

## Problèmes de géométrie : la figure règle le niveau (enseignant, 11.12) — OBLIGATOIRE

| Niveau | Figure | Données | Question |
|---|---|---|---|
| **1** | figure fournie | toutes les données (simples) clairement indiquées sur la figure | directe et simple |
| **2** | figure fournie | pas forcément sur la figure : l'élève les extrait du texte | peut être moins directe |
| **3** | **pas de figure** | dans le texte | demande une vraie compréhension de l'énoncé pour **faire un croquis**, puis résoudre |

Conséquences : au N3 de géométrie, l'absence de figure est **voulue** (le MUST 8 « figures sur tout le programme » porte
sur les N1–N2 ; un N3 avec figure est à revoir, sa figure peut passer au N2) ; au N1, aucune donnée seulement dans le texte.

## Application
1. Sonde automatique (à partir de `tests/_diff_sonde.html`, 10.12) : pour chaque notion × niveau, tirages réels →
   nombre d'étapes du corrigé, types de nombres, présence d'un contexte, longueur et nature de la consigne, calcul faisable de tête ou non (taille des nombres, nombre d'opérations intermédiaires à retenir) ;
   signale les questions qui ne respectent pas la grille et les niveaux plats ou inversés.
2. Agent /contenu, une classe à la fois (11e et 1re Collège d'abord, puis 2nde FR, puis les autres) : réordonner
   les formes entre niveaux, réécrire ce qui manque (souvent le niveau 3 : problème inverse, énoncé à comprendre).
   Garder ≥ 3 formes par niveau, le niveau = plan d'études, pas de trivialité.
3. Planche de contrôle à l'enseignant par classe (modèle : controle/difficulte_10-12/).
4. Janvier 2027 (ouverture aux élèves) : calibrage entre notions par les taux de réussite et les temps réels.
