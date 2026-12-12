# Lot /app du 09.12 (branche agent/app-0912, depuis master fb198ee) — rapport

Décisions de l'enseignant du 08.12 (1, 5, 6, 7, 8), rapports de testeurs du 08.12 soir, élèves faibles (décisions 3 et 5).
Un commit par point (6 et 7 ensemble : même écran, fonction sameAge commune). Tests : tests/lot_09_12.html (nouvelle, une
section par point, #section=… possible), tests/poids.html (plafond « tous chapitres vus »), libellés mis à jour et datés dans
ergo, interface, grades_annee, explo. Captures avant / après : tests/_shots/app/lot_09-12/ ; planche :
~/Projets/5min2maths-presentation/controle/lot_09-12/index.html (copiée dans Dropbox).

## Fait
1. **« Ton point de départ »** : barres par thème retirées (Engine.themeLevels moyenne toutes les notions, testées ou non :
   toujours au milieu). Phrase vraie construite sur les réponses du positionnement (compteurs n / ok / dk dans
   state.placement, repli sur les notions marquées placed) : « Tu as réussi 2 questions sur 5 ; tu as répondu « Je ne sais
   pas » à une, 2 étaient fausses. C'est noté : … » ; « solides bases » seulement si tout est réussi. Puis « Ta première
   séance » : les 2–3 notions nommées (une seule si la séance n'en a qu'une, cas de la 9e). La séance annoncée est celle
   servie (firstPlan, repris par startSession le même jour, même format, même élève). themeBars supprimée (plus utilisée).
   **Remarque** : Mon butin n'a jamais eu de barres themeLevels ; les thèmes y sont dans la carte de progression
   (« n / N maîtrisées » par thème). Le texte de l'écran renvoie à Mon butin.
2. **Vocabulaire** : GRADES[0] = « ⛏️ Prospecteur » ; SEANCE_LABEL « Ma fouille du jour », « Ta fouille du jour » ;
   écran des trésors (« Fais ta fouille du jour »), Mes grades, visite guidée. Aucune clé changée : state.gradeNo n'a jamais
   de numéro au palier 0 (rien enregistré sous « Pousse »). Grep avant / après : plus aucun « Pousse » ni « récolte » de
   l'univers dans src/ et tests/ (restent les récoltes réelles des énoncés : sel, blé, riz, verger, association qui récolte).
   Présentation (presentation.typ, vue-ensemble.html) mise à jour (voir plus bas).
3. **Touches trigonométriques dans le pas à pas** : Engine.finalize met spec.trigKeys sur une étape d'une question de
   trigonométrie en degrés dont l'énoncé ou le corrigé contient sin, cos ou tan (mêmes exclusions : valeur exacte, racine, π,
   choix) ; l'étape garde alors le pavé de calcul (au lieu de « résultat seul ») et lit sin en degrés. CSS : touches lisibles
   à 360 px dans l'étape.
4. **Jours de pratique / séance faite = règle du filon** : history[jour].t = 1 au premier essai vérifié, 0 si seules des
   questions passées sans essai ; Engine.practiced (entrées d'avant le 09.12 sans t : comptées comme avant). Utilisé par
   Engine.week (jours actifs, bilan), carte « Ta semaine dernière », rappel de sauvegarde, sessDone, page parents, accueil
   (« séance faite », « Encore une séance »). Code de sauvegarde : 4e valeur 0 pour un jour sans essai (anciens codes lisibles).
5. **Plafond « tous chapitres vus »** = mesure du 08.12 (master fb198ee, mesurée sur ce commit) + 15 Ko : 11e 1'450,
   1re 1'565, 2e 1'637, 3e 1'757, 4e 1'873, MP 1re 1'513, MP 2e 1'499, MP 3e 1'894, MP 4e 2'009 (+ 15). tests/poids.html
   (PLAFOND_TV_KO), tools/poids.md. 9e, 10e, France : aucun chapitre différé.
6. **Changement de pays** : classe présélectionnée du même âge (sameAge, harmos : 11e → 3e, 9e → 5e, 3e FR → 11e, Tle → 3e
   sec. II, 6e → 9e). Avertissement (carte orangée) dès que le pays ou la classe change pour un élève inscrit, vérifié dans
   setProfile et ypSync : repartent notions, filon, pépites à polir, badges, niveau ; pépites de l'année mises de côté et
   rendues au retour dans la classe la même année ; gardés : minéraux, réglages de lecture, notes de compétences.
7. **Suisse / France une seule fois** : le pays choisi sur l'accueil (« Commencer ») n'est plus redemandé (« Ton école »
   masqué, lien « Changer de pays ») ; sans classe choisie, classe du même âge (France : 3e).
8. **Série d'automatismes** : libellé « 6 questions rapides, enchaînées. » (toutes ne sont pas des calculs) ; à la séance,
   créneau drill = niveau 1 (déjà) et question rapide (Engine.isDrill, 20 tirages au plus). Contrôle sur 36 séances simulées
   (6 profils, avec et sans chapitre en classe) : toutes de niveau 1 et rapides, et le nombre annoncé = nombre servi.
9. **« Je ne sais pas » sur fond neutre** : .fb.idk (fond de carte, bord, texte normal) pour la question, le positionnement et
   le problème passé sans essai ; une vraie erreur reste rouge.
10. **QCM** : chaque mauvais choix a une explication : diagnostic du piège s'il existe, sinon qcmWhy (opposé, × 10, double,
    moitié, inverse, une unité près, tout près, trop grand / petit), jamais une cause inventée. idrem (2a − 2b)² : pièges
    « double produit oublié » et « double produit sans le 2 » ; (bx + a)² : « double produit sans le 2 ». Tirages inchangés.
11. **« Terminer ici »** : vrai bouton bordé, 44 px au moins, contraste ≥ 4,5 (contrôlé).
12. **Visite guidée** : plus juste après le positionnement ; à la 2e ouverture (positionnement fini un autre jour) ou après
    la première séance (un jour avec essai).
13. **« section de un cône »** : source NON retrouvée (grep des sources et contrôle de toutes les questions tirées, 9 profils,
    niveaux 1–3, 6 tirages : aucun « de un » / « de une »). Section deun de tests/lot_09_12.html en garde.
14. **Élèves faibles** : Engine.autoAcquis = notion pas encore consolidée, réussie du premier coup au niveau 1 sur au moins
    2 jours différents, dernière tentative pas ratée. Affiché : carte de progression (« automatisme acquis »), Ma semaine
    (« N automatismes acquis », ⚙️), bilan de la semaine. Retour après ≥ 3 jours : « Content de te revoir ! Tu as gardé tes
    N pépites et M pépites à polir. Ton filon… ». Moteur (retour en douceur) non touché : /contenu.

## À décider
- **Badges au changement de classe** : ils repartent à zéro (nouvel état), alors que « Mes grades » dit qu'un badge gagné
  ne se perd jamais. Les garder comme les minéraux ? (l'avertissement dit aujourd'hui la vérité : « badges … recommencent »).
- **Grade « Apprenti » en France** : frLocal remplace « apprenti » par « élève » sur tout l'écran : en France le grade
  s'affiche « Élève » (bug existant, vu sur les captures). Exclure les noms de grades de frLocal ?
- Point 13 : demander au testeur l'écran exact (code de la question) de « la section de un cône ».
- 6 et 7 dans un seul commit (même écran).

## Reste
- Rien du lot. Suite complète : voir tools/ETAT.md.
