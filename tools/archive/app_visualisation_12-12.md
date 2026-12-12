# /app — visualisations au centre, bilan, rappel (12.12)

Mission : ETAT, file des agents « 0 ter », points (a) à (n) validés par l'enseignant le 12.12. Branche agent/app (worktree app2).
Planche : ~/Projets/5min2maths-presentation/controle/app_12-12/index.html (copie Dropbox). Captures : tests/_shots/app/visualisation_12-12/.

## Fait (4 commits)

1. **Bilan à une seule carte de proposition (m)** : `bilanProps` (src/app.js). Priorité installer > envoyer à un copain (moment de
   fierté) > Plus de défi > Me tester > bonus (trésor ou histoire) ; les autres sous « Autres propositions (N) », replié.
   - **(j) Plus de défi** : les 3 derniers jours de pratique et la séance à 85 % au moins (3 questions au moins), pas en grande
     difficulté, au plus tous les 3 jours ; Oui = réglage existant `profile.plusDefi` ; Non = `state.plusDefiNon`, plus jamais.
   - **(k) Me tester** : notion de la séance réussie mais pas maîtrisée (ok ≥ 2, m ≥ 0,5), au plus tous les 3 jours ; la ligne
     « Je sais… » n'est cherchée qu'au toucher (« Je sais… » est lent, ETAT n° 3) ; sinon 3 questions de la notion.
   - **(l) Envoyer Pépite² à un copain** : nouveau grade, minéral trouvé (`session.minFresh` ; les géodes n'existent pas dans
     src/, le minéral en tient lieu), Jour J ≥ 80 %. `navigator.share`, sinon lien copié, sinon lien affiché. Lien `…/?p=1`
     SANS identifiant. Arrivée : `UI.viaP = 1`, adresse nettoyée ; envoyé UNE fois, champ `via: "partage"` du prochain
     ping « open » (seulement si l'élève a accepté les statistiques). Serveurs : `tools/votes.gs` et `tools/serveur/collecte.php`
     rangent « partage » dans la colonne format de la ligne « open » (aucune colonne ni table nouvelle). **À redéployer** (Apps
     Script) par l'enseignant pour que ce soit compté.
2. **Rappel de cours allégé (n)** : `lessonBody(id, true)` : intro (et figure de la leçon s'il y en a) + « 👁 Voir la
   visualisation » + Retiens ; plus de « Manipule ». La leçon garde Devine / 👁 Visualise / Manipule / Retiens (d).
3. **Plein écran (b, c)** : `visuFull` : page (séance) ou calque par-dessus l'écran (rappel, « Je sais… ») ; on ne voit que le
   titre, la phrase et la visualisation ; Fermer / Échap. Localisation France comme dans la leçon (€, ×). 👁 sur les lignes
   « Je sais… » de Ma progression qui ont une visualisation (≥ 44 × 44 px). Chaque visualisation vue est notée
   (`state.visus[nom] = jour`, champ facultatif de l'état ; aucune clé m2m-* touchée), aussi depuis la leçon.
4. **Séance « 👁 Visualisation » (a, e, f, i)** : `FORMATS.visu` (3 créneaux, WEEK 1) ; `Engine.visuPick` : notions ouvertes
   déjà travaillées (ou du chapitre en classe), visualisation de `VISU.FORMAT` non vue depuis 14 jours et différente de la
   dernière séance de ce format (`state.visuLast` : visualisations partagées, ex. tuyaux) ; ordre en classe > ratée ces
   7 jours > moins récemment vue. Rotation : jamais sans candidate, jamais le jour du positionnement ; +1,5 la première
   semaine d'un chapitre en classe, +1 après un échec ; sinon ≈ 0,75 fois par semaine (simulation). Annoncée la veille au bilan
   (« Demain : 👁 Visualisation ») ; si plus rien à montrer le jour venu, autre format. 🔁 Changer la propose (masquée sans
   candidate). Séance : étape 1 = visualisation seule (« À moi : 3 questions »), puis niveaux 1, 2, 3 sur sa notion, sans leçon ;
   élève en grande difficulté : 2 questions (« Une animation, puis 2 questions. »).
5. **Contrôle de chaque visualisation (g)** : `tests/visu_plein.html` (360 × 640 et 1440 × 900 : débordement, zones ≥ 44 px,
   hauteur ; ÉCHEC si une visualisation activée ne passe pas). Corrigé en passant : boutons des visualisations < 44 px de large
   (balance, pizza, ensembles, eˣ, |a|…) et menus de « patates » (19 px) → 44 px (CSS). Puis regard sur les 246 captures
   (planches contact, 11e et 1re Collège d'abord) : **102 activées, 21 écartées** (premier écran presque vide ou figure trop
   petite en plein écran) : agrand, cone, arbre, trigsim, exactes, sci, tableau, moities, quarts, expolin, bayes, roue, calque,
   pctsucc, propor, euclide, deroule, kashi, horaire, diagpave, barres. Limite : regard à l'échelle des planches contact ;
   la planche (section 4) donne à l'enseignant l'avis OK / À revoir pour chacune.

## Notions de l'année avec / sans visualisation (format), par classe

CH9 : 21 notions de l'année avec visualisation activée (aire1, aire2, angtri, arith, decarr, deccomp, diagr, ensco, fracadd, fracconv, fracper, fracsimp, perim, premiers, quadri, reladd, solides, symetries, uaire, uvol, volpave) ; écartées (à revoir) : agrand, fctlec, prop, proptab ; sans visualisation 24/49 : prio valnum decread ordgr decadd dec10 decmul decdiv decprob pow9 tradexpr multdiv divcrit relrep fracrep fractout ulong utemps aire3 change litelab angtype isom numer
CH10 : 16 notions de l'année avec visualisation activée (affine, disque, echelle, eq1, eqverif, fracmul, pct, pente, polyreg, puiss, pyth, rac, reduire, rel, sci, vol) ; écartées (à revoir) : airelat, pctvar, probeq, pythfig, rotation, tabval, vitesse ; sans visualisation 11/34 : distrib grandmanq fracops voldecomp carres racenc scicalc monomes repere eqfrac litconv
CH11 : 22 notions de l'année avec visualisation activée (airepyr, angles, cercthales, demoalg, denombr, eq2, eq2disc, eq2fact, factor, formule, gquot, idrem, litequiv, litinterp, proba, pythrec, racprop, simil, sys2, sysprob, thales, volcone) ; écartées (à revoir) : — ; sans visualisation 8/30 : volcomp volmanq ucomp parenth probeq2 thalesrec litecr repere3d
CH12 : 18 notions de l'année avec visualisation activée (absval, domaine, droitesrem, eqirr, eqspec, euclide, f2, f2formes, fimg, graphefct, implication, ineq, ineq2, inter, racinv, sysineq, transf, trigo) ; écartées (à revoir) : trigexact ; sans visualisation 23/42 : polyop factor2 eq3 sys3 f2expr ensembles ratden trinfact exactes sysgraph optim bicarre lectgraph affzero f2trois interpar modaff geocomb ineqfrac morceaux trigrel tradalg contrex
CH13 : 14 notions de l'année avec visualisation activée (bijection, cart, cercle, compo, droites, eqrat, ineqgraph, log, recip, trigassoc, trigcercle, trigeq, trigfn, vecteurs) ; écartées (à revoir) : expo, modexp, sinlaw, triaire ; sans visualisation 16/34 : polydiv polyfact fracrat homog valint fracetage probrat decomp polyexpr homogrec trigeq2 logbase droitesinter cercletan expfrac ineqpoly
CH14 : 7 notions de l'année avec visualisation activée (derivth, limites, limitinf, nbderive, probaxiomes, tangente, tauxvar) ; écartées (à revoir) : — ; sans visualisation 18/25 : derivref derivregles derivprodquot derivcomp variations optimderiv asymptotes continuite etudefct combi probarbre vect3d droite3d plans posrel pscal3d distances sphere
CH15 : 11 notions de l'année avec visualisation activée (appllin, binomiale, integrale, lnexp, matrices, normale, primitives, statdesc, translin, varalea, volrev) ; écartées (à revoir) : bayes, condbayes, croissance ; sans visualisation 5/19 : aireint etudelnexp syslin bases geoesp
FR6 : 13 notions de l'année avec visualisation activée (aire1, angtri, cercle6, decarr, deccomp, echelle6, fracadd, fracconv, fracsimp, pct, perim, uaire, volpave) ; écartées (à revoir) : disque, prop, proptab ; sans visualisation 20/36 : decread ordgr decadd dec10 decmul decdiv decprob multdiv fracrep fractout ulong utemps angtype motifs automat symax mediatrice proba6 bissec6 filtre6
FR7 : 15 notions de l'année avec visualisation activée (aire2, angles, diagr, eq1, eqverif, hauteurs5, proba, progcalc, quadri, reduire, reladd, statfreq, symetries, uvol, vol) ; écartées (à revoir) : probeq, vitesse ; sans visualisation 15/32 : prio valnum pow9 tradexpr divcrit relrep aire3 litelab distrib repere factor parenth structexpr empil tabform5
FR8 : 11 notions de l'année avec visualisation activée (echelle, fracmul, premiers, puiss, pyth, pythrec, quartiles, rel, sci, solides, volcone) ; écartées (à revoir) : agrand, pythfig ; sans visualisation 10/23 : fracops carres racenc monomes eqfrac ucomp lectgraph ratio cos4e thales4e
FR9 : 9 notions de l'année avec visualisation activée (eq2, eq2fact, fimg, gquot, idrem, rac, simil, thales, trigo) ; écartées (à revoir) : pctvar, rotation, tabval ; sans visualisation 8/20 : affine scicalc volcomp thalesrec modaff proba2 linfn autodnb
FR10 : 5 notions de l'année avec visualisation activée (absval, cart, droites, formule, stats) ; écartées (à revoir) : — ; sans visualisation 11/16 : ensembles affzero droitesinter tabsignes tauxevol vect3e fref probcond algopy tabvar compdiff
FR11 : 9 notions de l'année avec visualisation activée (cercle, eq2disc, f2, f2formes, ineq2, inter, nbderive, tangente, tauxvar) ; écartées (à revoir) : condbayes ; sans visualisation 20/30 : trinfact optim suitedef suitearith suitegeo suitesomme expfn pscal vaesp derivref derivregles derivprodquot variations optimderiv probarbre expderiv trigrad droitenorm posrelc autoea
FR12 : 10 notions de l'année avec visualisation activée (binomiale, compo, denombr, derivseconde, eqdiff, integrale, limites, limitinf, lnexp, primitives) ; écartées (à revoir) : croissance ; sans visualisation 23/34 : suitelim derivcomp asymptotes continuite etudefct combi vect3d colin droite3d plans posrel pscal3d distances aireint intparties etudelnexp lnfr trigfr tvi sommeva recurrence intmaj suiteint

Aucune classe sans visualisation activée : le format n'est masqué que pour un élève qui n'a encore rien travaillé, ou tout vu
depuis moins de 14 jours.

## Tests

Nouveaux : tests/visu_seance.html (43 contrôles : choix de la notion, rotation, 🔁, élève faible, séance, rappel, calque,
« Je sais… », bilan, Plus de défi Oui / Non, Me tester, partage, jamais dans une question), tests/visu_plein.html.
tests/ecrans.html : modes de capture seulement (#cap=bilanplein, bilanfier, bilanpd, bilanct, rappel, visu, vzcalque,
progvisu, accueilvisu, seancevisu), contrôles inchangés. Aucun seuil changé, aucun plafond de poids relevé.
seance.html : une fois rouge (section remed, tirage), verte en la relançant (aléatoire, sans lien avec ce lot).
Suite complète (12.12) : 126 pages ; plusdefi rouge comme sur master, valeurs identiques (2e : +37 < +40 ; 11e fort +6 < +10 ; non touché) ;
act_access et explo adaptés au Rappel allégé (plus de Manipule ; mise à jour du 👁 à l'arrivée des visualisations, testée dans
visu_seance), verts. Le reste vert.

## Libellés proposés (à valider sur la planche)

« 👁 Visualisation » (validé) · « Une animation, puis 3 questions. » · « À moi : 3 questions » · « 👁 Voir la visualisation » ·
« Fermer » · « Autres propositions (N) » · « Ça a l'air facile pour toi. Tu veux plus de défi ? » · « Tu y es presque : … » /
« 3 questions pour vérifier ce que tu sais faire. » · « Envie de partager ? Pépite² peut aider un copain ou une copine aussi. » ·
« 📤 Envoyer Pépite² à un copain » · message : « Je m'entraîne en maths avec Pépite² : quelques minutes par jour, gratuit et sans compte. »

## Reste / à décider

- Avis de l'enseignant sur la planche (section 4) : retirer du format les « À revoir », réactiver éventuellement des écartées
  après correction de leur premier écran (agrand, cone, trigsim… : figure trop petite au départ).
- Redéployer votes.gs (Apps Script) pour compter les arrivées par partage ; collecte.php au déménagement.
- Constaté en passant (contenu, pas touché) : le Retiens de eq2 coupe « Un facteur qui ne s'annule jamais (3 / x² + 1) ne donne
  pas de solution » en deux puces (colonBreak / sentences sur « (3 ».
- MP : non contrôlé par classe (mêmes visualisations que le Collège).
