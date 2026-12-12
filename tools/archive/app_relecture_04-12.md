# /app — relecture du 04.12 (Visualise après Devine, commentaires de l'enseignant, parcours avec erreurs)

Branche `agent/app`, à fusionner. Aucune publication.

## 1. « 👁 Visualise » APRÈS « Devine » (décision de l'enseignant du 04.12)

`src/active.js` (`activeLesson`) : l'étape Visualise est placée entre « 1 Devine » et l'étape 2 (Manipule / Essaie sur la
figure / À toi), cachée (`#s1v hidden`) et **non montée** tant que la prédiction n'est pas faite (le paquet « v » n'est même
pas chargé avant). Au premier choix de Devine : la visualisation est montée et affichée, l'écran défile jusqu'à elle
(et non plus jusqu'aux défis ou à Retiens, qui s'ouvrent en dessous sans défilement).

- Ordre obtenu : Devine → Visualise → Manipule / défis → Retiens (parcours complet, relecture depuis Mes compétences).
- Leçon dans une séance (`short`) : Devine → Visualise → Retiens (+ défis facultatifs, bouton discret) ; l'écran va sur la
  visualisation, Retiens et « J'ai compris » sont juste en dessous.
- Devine n'a pas de bouton « passer » : la visualisation ne peut donc pas précéder la prédiction.
- Lien direct `…/#v-<nom>` inchangé (écran de visualisation seul).

Test `tests/visu.html` : toutes les leçons à visualisation (54 entrées) ouvertes par `SL(id)` : Visualise cachée et non
montée avant la prédiction, visible après, ordre des étapes visibles Devine → Visualise → … ; vérification de la position
inversée (« après Devine ») ; cplxtrig et appllin en séance (short), cplxalg et integrale en relecture (review).

## 2. Commentaires de l'enseignant (04.12, écrans)

- **08:38 page-accueil, « Bonus : trésor caché » alors que les trésors du jour étaient faits** : `curBonus()` (bilan) ne
  propose le trésor que si `dailyLeft("cur")` ; sinon « 📜 Bonus : une histoire de Chercheurs d'or » si `dailyLeft("hist")` ;
  sinon aucun bouton. Test : `seance#section=carnet` (bouchons si le paquet x n'est pas chargé).
- **08:24 lecon-ensco, « Z doit être renvoyé à la ligne dans À retenir »** : la règle de la leçon (Rappel de cours, leçon
  non active, relecture) écrivait « ℕ : les entiers naturels 0, 1, 2, 3… ℤ : … » : « … » ne termine pas la phrase, donc ℕ et
  ℤ étaient dans la même puce. Désormais « (0, 1, 2, 3…). » : ℕ, ℤ, ℚ, ℝ chacun dans sa puce, avec la coupure « : » (vérifié
  par sonde). Le Retiens propre à la leçon active (`act.retiens`, chaîne ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ en une formule) est inchangé.
  Fichier `src/perco.js` (texte de leçon : une ligne, à signaler à /contenu).
- **08:19 app, « pas encore vu en classe » dans un thème** : NON codé, proposition ci-dessous (§ 4).

## 3. Parcours avec erreurs (revue des élèves Claude du 04.12, élève qui se trompe beaucoup)

Trace rejouée : `tests/_trace.html#eleve=lea&jours=2&jour0=2027-05-10&graine=611`.

- **n° 3, pépite « polie » par la question rejouée juste après l'erreur** : en grande difficulté, une réussite du premier
  coup en séance ordinaire polit les erreurs de la notion (règle du 27.11) ; elle ne compte plus pour la reprise
  (« nouvelles valeurs », `redo`), la question rejouée (`replayAt`) ni une erreur rangée pendant la même séance
  (`session.carnetNew`). Après correction, la trace de Léa : décread ratée (2/4), reprise réussie → toujours « à refaire »,
  bilan « 1 question réussie » sans « 1 pépite polie ». Test `seance#section=carnet` (1 bis), vérifié par mutation (le test
  échoue sans la correction).
- **n° 6, en-tête qui change pour la même question** : « Nouvelle notion · 2 sur 4 » devenait « 🧠 Révision · 2 sur 4 ·
  nouvelles valeurs » (newNotion devient faux dès la première réponse). La notion de la leçon garde « Nouvelle notion » pour
  toute la séance (`session.newLab`) : trace : « NOUVELLE NOTION · ÉTAPE 1 SUR 4 » → « · 2 SUR 4 » → « · 2 SUR 4 · NOUVELLES
  VALEURS » → « · 3 SUR 4 » (même notion) → « 🧠 RÉVISION · 4 SUR 4 » (autre notion). Choix : on garde la décision du 26.11
  (« Nouvelle notion » pour la question qui suit la leçon) plutôt que la correction proposée par la revue (format de la
  séance dès la fin de la leçon) ; l'en-tête change seulement quand la notion change.
- **Promesses non tenues** : le bonus trésor (§ 2) ; « Pour polir une pépite : une réussite du premier coup, ici ou dans tes
  séances » reste vrai (une séance suivante polit toujours). Restent connus et non traités ici : « Demain : ⚡ Série
  d'automatismes » alors que le lendemain est le test complet (29.11 n° 1), défi du jour sur une notion nouvelle (n° 7,
  moteur, /contenu ou /entretien).

## 4. Proposition « Pas encore vu en classe » (commentaire du 04.12 08:19, à décider)

**Constat.** Le bouton existe déjà : menu « ⋯ » d'une question de séance → « Pas encore vu en classe »
(`Engine.notYet` : notion `nonvu` pendant 21 jours, sans pénalité ; seulement avant toute réponse). Mais :
1. il est caché dans « ⋯ » ; 2. il n'est **pas proposé** dans la révision d'évaluation (`session.prep`), À polir et la mine
(`onNotYet: null`) ; 3. choisir un chapitre (« En ce moment en classe », `Engine.setNow`) ou cocher « Tout le chapitre » pour
une évaluation **rouvre** la notion (`delete n.retry`, statut `encours`) ; 4. il agit sur la notion entière : suffisant quand
le 2e degré est une notion à part, pas si une notion mêle des formes vues et pas vues (à vérifier par /contenu).

**Proposition (coût ≈ une demi-journée, notion seulement).**
- Bouton discret sous la question (lien texte, pas dans « ⋯ ») : « Pas encore vu en classe », avant la première réponse
  seulement, sur les notions de l'année de l'élève seulement.
- Séance ordinaire, chapitre en classe : comme aujourd'hui (`notYet`, 21 jours) ; `setNow` ne rouvre plus une notion marquée
  depuis moins de 21 jours (elle est cochée mais grisée « pas encore vu », un toucher la rouvre).
- Révision d'évaluation / Jour J : la notion sort de `state.prep.ids` (rangée dans `state.prep.pasVu`), toast « Retirée de
  ton évaluation · Annuler » ; le programme, le test complet et le sujet blanc l'écartent ; le bilan de Jour J dit « non
  préparée : … » (règle du 28.11 : pas de fausse impression d'être prêt).
- Carnet (`state.notions[id]`) : rien ne change ; Mes compétences montre l'étiquette « pas encore vu en classe » (existe déjà,
  `statusTag`).
- **Variante « forme »** (+ 1 jour) : écarter une forme (`formKey` / variante du générateur) au lieu de la notion, dans
  `state.formNo[id]`, `Engine.make` retire jusqu'à 30 fois. Plus précis pour « Équations » (2e degré), mais les clés de forme
  changent quand /contenu retouche un générateur (la mise à l'écart se perd sans bruit).

**Risques pour l'adaptation.** Évitement (l'élève écarte ce qui est difficile) : limiter à avant la 1re réponse, aux notions
jamais réussies, compter les mises à l'écart dans la page parents et dans les stats auteur ; Mathélo inchangé (aucune
réponse enregistrée) ; une notion écartée reste écartée même si la classe l'a vue entre-temps → retour automatique à 21 jours
(déjà le cas) et rouverte par le choix du chapitre après confirmation.

## Tests

visu, seance (dont carnet), interface, ergo, revues_eleves, pages des leçons actives (actives, actives_11, act_*,
manip, act_retiens), perco ; `tools/test_nom.py`. Résultats : voir `tools/ETAT.md` (section /app 04.12 relecture).
