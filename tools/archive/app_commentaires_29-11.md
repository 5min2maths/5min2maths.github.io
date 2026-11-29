# /app commentaires — 29.11.2026

Branche `agent/app` (worktree `../5min2maths-wt/app`). Captures 360 × 640 (et tablette / ordinateur pour le brouillon) :
`tests/_shots/app/commentaires/` (hors git), page de capture `tests/_cap_commentaires.html#cap=<écran>`,
animations figées par `tests/_probe_anim.html#a=splash|nug&t=MS` (GIF : `tests/_gif_animations.py 7_ouverture 1_pepite_envol`).

## 1. Prise en main (3 commentaires de l'auteur, 28–29.11) — À VALIDER SUR CAPTURES

`screenTuto(done, from)` (src/app.js), 4 cartes, ≈ 20 s chacune, vrai pavé (keypadHtml / bindKeypad), vraie saisie
(checkAnswer), vrai brouillon (scratchHtml). Au premier lancement, après le choix de la classe et AVANT la première
question du positionnement (`startPlacement`), une fois par appareil (`UI.tuto` dans m2m-ui ; les élèves déjà inscrits
ne la voient pas). « Passer » en haut à droite à chaque carte, « Suivant » toujours actif (jamais bloquant), « ← Retour ».
Rejouable : Réglages → « 🧭 Prendre en main (pavé, brouillon) ».

1. **Le pavé de l'app** : « Tape √36 » (exige la touche √ ; « 6 » → « Bonne valeur ! Mais ici, on essaie la touche √ »),
   puis « Tape x² + 6x + 9 » (exige ^ ; l'aperçu sous le champ est montré).
2. **Calcul ou valeur seule ?** : « 🧮 Ici, tu peux taper le calcul » 3,45 · 11 (× en France, € / fr.) ; puis « 🎯 Ici, on
   veut la valeur seule » : 10/16 en fraction irréductible ; 10/16 → « C'est la bonne valeur, mais simplifie la
   fraction » ; 0,625 → « écris-la sous forme de fraction irréductible » (messages réels de l'app, jamais compté faux).
   Le retour dit comment reconnaître les deux cas : pavé avec ( ), × et ^ = calcul accepté ; pavé à chiffres et « / »
   seulement = résultat attendu. (Exemple 10/16 plutôt que 6/8 : le message « par exemple 3/4 » aurait donné la réponse.)
3. **Expressions et équations** : « Tape y = 3x + 5 » (« 3x + 5 » accepté avec le conseil ; pas de × entre 3 et x).
4. **De tête ou sur papier ?** : 🧠 « 25 % de 80 » (de tête) ; 📝 « Résous 3(x − 2) = 2x + 5 » (étapes sur une feuille,
   on tape x = 11) ; brouillon ✏️ à essayer.

Questions à l'enseignant : (a) d'accord pour la placer AVANT le positionnement (premier jour ≈ 1 min 20 de plus, mais
passable) ? (b) garder « Passer » visible dès la 1re carte ? (c) les 4 cartes, ou fusionner 1 et 3 ?

## 2. Affichage des questions curieuses
- cur-carre50 : le retour du pari (« La bonne réponse : « \((30 + 2)^2 = …\) » ») n'était pas composé (typeset sur
  `#cfb` manquant) → corrigé pour toutes les questions curieuses ; le pari choisi n'est plus échappé (comme le bouton).
  Histoires vérifiées : `screenHistory` et `histStep` composaient déjà leurs retours.
- cur-tva : encart « 📌 Énoncé » collé en haut au défilement (`qrecap` + `bindRecap`, comme les problèmes), toutes les
  questions curieuses.

## 3. Animations
- Écran d'ouverture (app installée) : ralenti (cercle 1,1 s, reflet, étincelles), 4,5 s en tout, un appui le ferme.
  **La pépite grossit** (demande de l'enseignant, 29.11) : un seul objet (disque + cercle + pépite + étincelles) mis à
  l'échelle par `transform` sur leur conteneur `.splash-ring`, depuis l'image exacte de l'écran de lancement Android
  (172 px, centrée) jusqu'à 60 % de la largeur (300 px au plus), d'un mouvement continu (0,5 → 2 s) ; aucun fondu, aucun
  saut, SVG net. « Pépite² » et le slogan apparaissent ensuite dessous ; `showSplash()` calcule l'échelle et la montée
  pour que le texte ne chevauche jamais le disque (vérifié 360 × 640, 390 × 844, 640 × 360 paysage). Mouvement réduit :
  image finale fixe. Captures `zoom_<l>x<h>_<t>.png` (t = 0, 1250, 4000 ms) et `planche_zoom.png`.
- Pépite qui s'envole : 60 × 40, « +N » 1,75 rem, halo doré, contour sombre, 4 étincelles au départ, temps d'arrêt
  (≈ 0,35 s) puis montée, 1,1 s (avant 0,7 s) ; `pointer-events: none`, rien en mouvement réduit : la séance n'est pas
  rallongée.

## 4. Libellé de la séance : « Ma récolte du jour » (décision de l'enseignant, 29.11)
Constantes uniques `SEANCE_LABEL` / `SEANCE_LABEL_TU` (src/curriculum.js) : grand bouton (classe et libre), titre de
séance libre (« Ma récolte du jour · 1 sur 5 »), visite guidée (« Ta récolte du jour »), présentation #decouvrir.
Page parents : ne citait pas le libellé. PDF de présentation : texte modifié dans `presentation.typ`, PDF NON recompilés
(leurs captures montrent encore l'ancien bouton : à refaire au prochain passage `/app présentations`).
Tests mis à jour (commentés « 29.11 ») : interface, ergo, seance.

## 5. Commentaires ajoutés en cours de route
- « zone de brouillon plus grande sur ordi ou tablette » : 380 px tablette, min(440 px, 55 vh) ordinateur (240 au
  téléphone, inchangé) ; en deux colonnes, le brouillon s'ouvre dans la colonne de l'énoncé (place libre), le bouton reste
  à droite.
- factor-2-sel « pas possible de stopper et de revenir à l'accueil » : la sortie n'apparaissait qu'après une réponse
  (`session.answered > 0`). Sortie commune `sessStopHtml` / `sessStop` : « ← Accueil » (« ← La mine » pour le problème)
  dès la 1re question, puis « Terminer ici » (bilan) ; ajoutée aussi aux leçons et leçons actives de séance (aucune
  sortie avant). Autres activités vérifiées : test rapide, sujet, curieux, histoires, prise en main ont déjà « Retour »
  ou « Passer » ; positionnement (`single`) : pas de sortie (inchangé, il reprend où on l'a laissé).

## Tests
Suite complète (102 pages) : 4 pages en échec, dont 3 déjà en échec sur master (vérifié dans une copie de master) :
questions (section qcm), stockage (mentions légales : nom absent), separation (intitulés FR 3e / Tle) ; la 4e
(chapitre_classe, p4_26_11 : positionnement qui tombait sur la prise en main) corrigée ensuite (UI.tuto = 1), comme
interface (ux_2111, placement_type), parcours. Nouvelle section interface#prise_en_main (16 contrôles). `tests/_trace.html`
(élèves Claude) : la prise en main est montrée carte par carte (≈ 20 s chacune) avant le positionnement.
