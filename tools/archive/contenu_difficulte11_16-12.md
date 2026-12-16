# /contenu — difficulté 11e CO (MUST 3), 16.12

Priorité de l'enseignant (16.12) : difficulté d'abord, 11e → 9e → 10e. Sonde de nuit : 14/30 notions conformes en 11e.
Méthode : sonde = alerte ; tirages réels lus notion par notion et jugés sur la grille (tools/grille_difficulte.md) ;
reclasser ou écrire de vraies formes ; faux positifs de la sonde documentés dans tools/diff_attr.json (champ « sonde »).

## Mesure (tools/difficulte.py CH11, 20 tirages par niveau)

**14/30 → 16/30 conformes (matin) → 17/30 (reprise de l'après-midi : racprop).** Niveau estimé moyen N1 / N2 / N3, avant → après :

| notion | avant | après | verdict |
|---|---|---|---|
| ucomp | 2,0 / 1,2 / 3,0 | 1,6 / 1,5 / 3,0 | à revoir → **conforme** |
| eq2 | 1,4 / 1,5 / 2,1 | 1,4 / 1,9 / 2,2 | à revoir → **conforme** |
| gquot | 1,4 / 1,6 / 2,2 | 1,4 / 2,0 / 2,2 | conforme (N2 relevé) |
| formule | 1,1 / 1,1 / 1,0 | 1,1 / 1,1 / 1,6 | à revoir (N3 qui monte enfin ; N1–N2 justes à la lecture) |
| denombr | 1,8 / 1,8 / 1,9 | 1,6 / 1,8 / 1,9 | à revoir (bonne bande 38 → 43 %) |
| racprop | 1,8 / 2,2 / 2,6 | 1,8 / 2,1 / 2,7 | à revoir → **conforme** (reprise : produit-radicaux au N2 seulement) |
| sysprob | 2,0 / 2,0 / 2,2 | 2,0 / 2,0 / 2,2 | à revoir (N1 = traduction : texte long par nature, sonde aveugle) |
| vitesse (hors 30, notion 10e reprise) | — | — | N3 refait (voir plus bas) |

Planche avant/après : ~/Projets/5min2maths-presentation/controle/difficulte_11e_16-12/index.html (9 notions) ;
formes neuves ou déplacées (2 tirages par forme, réponse, pas à pas, pièges, indice) : formes_neuves.html (même dossier).

## Ce qui a changé

- **ucomp** N1 = automatisme mâché : mv-kgm3 / mv-gcm3 (équivalence 1 g/cm³ = 1'000 kg/m³ donnée, 1 facteur) ;
  les conversions de masse volumique par les cm³ (glace, granit, chêne, mer, fer, or, argent, cuivre) passent au N2.
  Retiens : « le 3,6 ne sert QUE pour m/s ↔ km/h » + chaîne 1 m³ = 1'000 L = 1'000'000 cm³ (grave 2 de la lecture 16.12).
- **vitesse** N3 : nouvelles formes echo-sonar / echo-falaise / echo-lune (aller-retour, d = v·t/2) et rattrape
  (avance, vitesse de rapprochement, minutes entières) ; lumière Terre–Mars et records retirés du N3 (une division : restent au N2),
  pas à pas de la lumière ramené à une étape ; indice « train » corrigé quand on demande une durée (grave 1, q-vitesse-2-2).
- **gquot** N3 : salle-inverse (masse d'air → volume → aire → longueur) et piscine-hauteur (débit × durée → m³ → hauteur en cm) ;
  estim-air descend au N2 (même calcul que le N2 avec des arrondis) ; Retiens « débit net = entrée − sortie » ;
  Devine refait (bois 100 cm³ contre fer 10 cm³ : la masse volumique, pas le volume) à la place de l'énigme plomb/plumes.
- **sysprob** N1 : « traduire » (QCM : choisir le système qui traduit l'énoncé ; tirelire, âges, rectangle, cinéma, 3 options distinctes) ;
  tirelire et somme-diff au N2 seulement.
- **formule** N3 : 4 formes en contexte, grandeur à isoler soi-même (IMC → taille au centième, cône → rayon au dixième,
  chute d = 5t² → durée au dixième, Fahrenheit) ; solutions non entières conformes (N3 ≥ 1/3).
- **denombr** : élection / file / livres / relais (sans répétition, piège n·n) N1 → N2.
- **eq2** : trois-mix N3 → N2 (trois facteurs, aucune modélisation). **racprop** : « simplifier » au N1 seulement.
- **volcomp** N1 : énoncés d'une ligne, toutes les dimensions sur la figure.
- **Pièges** (moyen 8) : messages qui nomment l'erreur sans donner la réponse, dans les formes 11e (tm3gl, baignoire, rho-dix, lumière).
  Les messages réécrits de vitesse N1 et de ucomp N2 (mer, glace…) vivent dans src/ch11_prop.js, **partagé avec la France, la 10e
  et les classes suivantes** (la suite l'a montré : profils français changés, pièges seulement) : **retirés** pour respecter
  « France inchangée ». Correctif prêt : tools/archive/contenu_difficulte11_16-12_pieges_partages.patch (git apply).
- tests/n1_auto_connus.js : 9 cas réglés retirés (denombr × 4, sysprob somme-diff et tirelire, ucomp argent/fer/or),
  N1_AUTO_MAX 396 → 387 ; trad-cinema raccourci (énoncé < 160 caractères, automatisme).
- TECH (11e) et indicesForme mis à jour pour toutes les formes neuves ; tools/diff_attr.json : attributs des formes neuves,
  reclassements, 46 notes « sonde » ; diff_attr_connues.txt régénéré (2 divergences connues en moins).

## Exceptions documentées (sonde en défaut, 46 notes le matin + 15 à la reprise = 61 dans diff_attr.json)

sys2, volcone (QCM gardés au N2, décision du 11.12), volcomp, litequiv, idrem, proba, angles, repere3d, demoalg, probeq2,
thales (N3 à 0 % d'accord), sysprob N1 : lus tirage par tirage, niveaux justes ; la sonde compte les mots et les opérations
(texte long ≠ difficile, QCM ≠ facile). On n'a pas tordu les questions pour la sonde.

## Contrôles

- Recalcul indépendant (300 tirages par niveau, formes neuves) : 0 écart ; QCM trad-* : 3 options distinctes ; 0 erreur de build.
- diff_attr --verif : 721 formes / 59 divergences → 732 / 57 ; --controle ok.
- Poids (11e) : 1er chargement 1'375 → 1'378 Ko ; tous chapitres vus 1'477 → 1'482 Ko (+5, reste ≈ 14 Ko). Plafonds intacts.
- France inchangée (blocs 11e seulement) ; Jour J : toutes les formes neuves rangées dans leur technique.

## Reprise après le redémarrage (16.12, après-midi)

Travail du matin retrouvé intact (non commité, branche partie d'un commit de publication défait) : rebasé sur master
(f5ec2a65, seuls inventaire.html et ETAT différaient, fusion automatique), fichiers relus, build.py sans erreur.

- **racprop** : produit-radicaux (deux extractions puis un produit) servait aux N2 ET N3 ; N2 seulement. N3 = somme-coef,
  rationaliser, produit-quotient, hauteur / diagonale (4 emplacements, 5 formes). Sonde : à revoir → conforme.
- **sysprob N3** concentration : le tirage « moitié-moitié » (x = V/2, 1 sur 9) donnait comme réponse la valeur du piège
  « ce n'est pas moitié-moitié » : exclu. **ages-futur** : corrigé « y = 10, y = 10 » quand m − n = 1 : doublon retiré.
- **denombr N1** : le 2e emplacement « questionnaire / code » (2ⁿ, déjà servi par sequences) remplacé par menus / tenues
  (principe multiplicatif) : 2/5 puissances, 2/5 produits, 1/5 tableau des dés.
- **Moyen 3 de la lecture** (q-gquot « Tu as inversé » pour 7 comme pour −3) : bug général de src/expr.js (diagnose) : avec
  une tolérance d'arrondi large (estimation à 20 près), 1/w, w², √w tombaient dans la fenêtre de toute petite réponse.
  Messages génériques (inverse, cube, carré, racine) seulement si la tolérance est < 1/4 de la cible. Vérifié : estim-air,
  « 7 », « −3 », « 15 » → plus de message ; 0,25 pour 4 → « Tu as inversé » toujours. Change des messages, jamais un tirage.
- **Faible 9** : exemple ajouté au rappel de vitesse (11e) : « 60 km à 72 km/h : 5/6 h = 50 min ».
- **Lus et jugés justes (sonde en défaut, 15 notes « sonde » de plus dans diff_attr.json)** : formule (formules littérales
  sans nombre : N2 = deux opérations à défaire, N3 = trois ou une racine, + 4 problèmes en contexte) ; denombr N3
  (complément, contrainte, « ou » avec double compte, sans remise avec condition : courts et de tête, mais deux principes
  enchaînés) ; sysprob (N1 = traduire ou système donné, N2 = mise en équation simple, N3 = situations qui changent).
- diff_attr : 56 divergences connues (57 → 56 ; --connues régénéré : trois-mix, produit-radicaux N3, simplifier N2 retirés).
- Suite complète (1er passage, après la publication) : 1 page en échec, tests/difficulte.html : DIFF_EXP (formes prévues par
  niveau) jamais mis à jour le matin (formule, ucomp, vitesse, denombr, sysprob, eq2, gquot de CH11 : recomposés d'après #dump)
  et trad-cinema encore > 160 caractères au N1 (énoncé resserré : « 3 billets adulte et 1 enfant : 65 fr. ; … »). Page verte ensuite.
- Poids 11e : 1'378 Ko au premier chargement, 1'482 Ko tous chapitres vus (inchangé par la reprise). Plafonds intacts.
- Planche régénérée (9 notions, avant = sources du matin avant la passe) : controle/difficulte_11e_16-12/index.html.

Non traité (faible, dans src/ch11_prop.js partagé avec la France et la 10e) : pas 1/3 de q-vitesse-3-2 (« 45 · 2/3 » sans
« 40 min = 2/3 h ») et pièges à 6–9 décimales (q-vitesse-2-2, q-gquot-1-6, 2-2, 3-2) : à faire avec le patch des pièges
partagés (point 5 ci-dessous).

## Non traité (matin)

- Message générique « Tu as inversé » d'estim-air (faible) ; pièges de ucomp N3 à 6–9 décimales (faible).

## À décider (enseignant)

1. Retiens « débit net » de gquot ajoute une règle non vue en défi (règle « Retiens limité aux défis ») — reco : garder, c'est l'erreur n° 1 du N3.
2. N1 masse volumique mâché (équivalence donnée) — reco : garder (décision du 13.12 « un facteur au N1 »).
3. sysprob N1 = QCM de traduction — reco : garder, c'est l'automatisme du chapitre (mise en équation).
4. Sonde : la traiter comme une alerte seulement (aveugle aux N1 longs et aux QCM) ; MUST 3 jugé sur la lecture + planche.
5. Pièges partagés (vitesse N1, ucomp N2 : « On ne multiplie pas : … on multiplie la vitesse par la durée » donne la méthode) —
   reco : appliquer le patch partout (France comprise, changement voulu → tools/france_ref.py), par un passage séparé.
6. Planche CH11 marquée validée dans must_etat.json (avant ce passage) : à revoir sur difficulte_11e_16-12/.
