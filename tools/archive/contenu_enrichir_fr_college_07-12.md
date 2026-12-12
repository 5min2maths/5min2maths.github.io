# 07.12 — Enrichissement France collège (6e → 3e), agent /contenu

Branche `agent/contenu` (base master 452924e), non publiée. Profils FR seulement : aucune forme nouvelle n'est servie à un
profil romand (tests/separation : formes q.fr = [6], [7], [8], [9] jamais servies ailleurs).

## Décisions de l'enseignant du 07.12 (un commit chacune)

- (a) 3e, eq2 niveau 3 : « (x + 3)(x + 5) = 35 » (pas-zero) retiré, remplacé par « facteur commun puis produit nul »
  ((x + a)(bx + c) ± (x + a)(dx + e) = 0, 3e.NC.12). Commit 00bc73f.
- (b) Vérifiés au BO (tools/referentiels_fr.json : cycle 3 2025, cycle 4 2026) et sur les sites de référence :
  - angles opposés par le sommet, adjacents, supplémentaires : 5e.EG.18 → hors de la 6e, retirés de la 6e (maths-et-tiques
    les met encore en 6e : ancien programme) ;
  - secteur de disque : absent de la 5e (seulement « aire du disque ») → filtré avant la 3e (HORS_FR_TXT, leçon et indice du
    disque) ; diagrammes circulaires et patron du cône gardés ;
  - 2³ en 6e : puissances (carré, cube) en 5e.NC.49–52 → hors de la 6e ; venait du récit « Quatre couleurs suffisent »
    (produit écrit sans exposant en 6e française, Suisse inchangée).
- (c) angles adjacents / opposés / supplémentaires de la 6e déplacés en 5e (reprise d'angtype en 5e).
  **Conflit à confirmer** : la somme des angles d'un triangle est explicitement au programme de 6e 2025 (6e.EG.15–16) :
  angtri reste en 6e (sans « alignés » ni angles adjacents) ; démonstration de la somme (alternes-internes) ajoutée en 5e.

## Références consultées (données, rien de recopié ni de sauvegardé dans le dépôt)

- maths-et-tiques (Yvan Monka) : https://www.maths-et-tiques.fr/index.php/cours-maths et les pages de niveau 6e, 5e, 4e, 3e
  (découpage des notions, vocabulaire, types d'exercices).
- Sésamath : https://manuel.sesamath.net/ et https://manuel.sesamath.net/numerique/?ouvrage=cycle4_2016 (CC-BY-SA, partage
  à l'identique incompatible avec le dépôt : comparaison seulement).
- Coopmaths / MathALÉA : https://coopmaths.fr/alea/ ; catalogue lu sur https://forge.apps.education.fr/coopmaths/mathalea
  (arborescence src/json : 6emeAvecSousTheme(s).json, 5e…, 4e…, 3e…, exercicesList.json, allExercice.json) — utilisé
  surtout pour les AUTOMATISMES (séries de calcul mental « CAN » par classe, automatismes du brevet), comparés à notre niveau 1.

## Types présents chez les références et absents (ou rares) dans l'app

- Coopmaths, séries CAN : Yohaku (additif, multiplicatif) — absent ; pyramide multiplicative (ajoutée 07.12), complément à 1
  (ajouté), × 5 astucieux (ajouté) ; reste d'une division par 3 par la somme des chiffres (absent, proche de divcrit) ;
  « compter les cubes manquants » (1 seule occurrence) ; ± 99 / ± 999 présents.
- Sésamath cycle 4 : inéquations (retirées en 3e par choix, FR_HIDE).
- maths-et-tiques : angles opposés / adjacents en 6e (ancien programme, non suivi : BO 2025 = 5e).

## Observations à signaler (non corrigées)

- Simulation de 4e : aire1 niveau 1 ≈ 14 % des questions (377 / 2'977). Piste : hauteurs5 → aire1 dans PREREQ (remobilisation
  quand hauteurs5 est raté) et aire1 repris en 5e et en 4e (fr_college : aire1 [6, [7, 8]]). À examiner (/entretien ou /contenu) ;
  peut être un artefact de la simulation.
- 3e statfreq niveau 4 du générateur : « Sondage auprès de 80 apprentis », « apprentis d'une classe » (contexte suisse) servis
  en France (formes old() du générateur, 5e et 3e) : à traduire à la source.
- 3e quartiles niveau 1 : « étendue » très fréquente (65 / 120) ; 3e fracops niveau 1 : « balle qui rebondit » 74 / 120.
- 6e cercle6 (servi 46 fois dans la simulation, 3 contextes au niveau 1) : pas de formes propres à la 6e (générateur commun) ;
  à faire comme notion complète (3 niveaux, 3 techniques) plutôt que par ajout ponctuel.

## Notions enrichies (formes propres à la classe, profils FR seulement)

- **6e (17)** : angtype (rapporteur : lecture, erreur ; aiguilles ; fraction de tour ; nature d'un double), angtri (triangle
  constructible ?), deccomp (+ un dixième / centième), decprob (« de plus / de moins »), fracrep (combien > 1), fracsimp (l'intrus),
  proptab (addition de colonnes), aire1 (carreaux et demi-carreaux, comparer deux aires), multdiv (critères 2, 5, 10), automat
  (pyramide additive directe et à trou, pyramide multiplicative, complément à 1, × 5 astucieux), prop (prix d'un objet, recette),
  perim (côté d'un polygone régulier), ulong (comparer m / cm / mm), dec10 (« 100 fois plus petit », prix d'un lot), decmul (ordre
  de grandeur), fractout (moitié, tiers, quart, cinquième, dixième), decread (écrire en chiffres u + dixièmes / centièmes).
- **5e (16)** : angtype (angles adjacents, opposés, supplémentaires : décision c), angtri (démonstration de la somme), prio (somme
  ou produit ?), eq1 (3n = 24, que vaut n + 1 ?), divcrit (prochain multiple de 3 ou 9), aire2 (parallélogramme et rectangle de
  même base et hauteur), hauteurs5 (définition de la hauteur), vol (aquarium en litres), statfreq (effectif depuis la fréquence),
  diagr (secteur en %), reladd (pyramide de relatifs), eqverif (pour quelle valeur ?), structexpr (traduire une phrase, choix),
  parenth (signe d'une somme sans calculer), valnum (3x² pour x donné), prop (recette sans décimal illimité) ; + 5 notions de 6e
  reprises avec formes françaises (decarr, decread, utemps, deccomp, ordgr).
- **4e (7)** : fracops (inverse ; même dénominateur avec relatifs), cos4e (quel rapport ; cos 60°), quartiles (rang de la médiane),
  thales4e (égalités de Thalès), agrand (× k² pour les aires), pythrec (lequel des trois triangles est rectangle ; étagère à longueurs
  vraisemblables), fracsimp (fractions égales par produits en croix) ; + 33 notions de 5e / 6e reprises avec formes françaises.
- **3e (11)** : eq2 (facteur commun, décision a), prio (erreur de priorité, carré), rel (signe d'un produit), fracmul (fraction de
  fraction), monomes (aire et volume en monômes ; monôme égal à ax²), pythrec (longueurs décimales), idrem (double produit), linfn
  (reconnaître une fonction linéaire), carres ((−a)² et −a²), agrand (× k³), eq1 (tester une solution, ax + b = c négatif, « je
  pense à un nombre ») ; + 46 notions reprises avec formes françaises (dont eqfrac, racenc, pythfig).

## Mesure avant → après

Sonde non suivie (tests/_enr_fr_col.html) : 200 tirages par notion et niveau ; simulation de 36 semaines, 3 profils d'élèves, par classe.

Couples notion-niveau servis dont le nombre de contextes augmente : 6e 18 / 120, 5e 29 / 215, 4e 42 / 153, 3e 50 / 167.

Les 10 couples les plus servis (avant) — contextes avant → après, contexte dominant :
| classe | notion, niveau | servis avant | contextes | contexte dominant |
|---|---|---|---|---|
| 4e | aire1, 1 | 377 | 6 → 6 | 36 % → 36 % (non touché, voir anomalie) |
| 3e | eq1, 1 | 143 | 6 → 9 | 64 % → 28 % |
| 3e | ucomp, 1 | 142 | 20 → 20 | 27 % (déjà varié) |
| 3e | fracsimp, 1 | 122 | 6 → 6 | 47 % (non touché : « Rends la fraction irréductible » domine) |
| 3e | prio, 1 | 121 | 6 → 5 (clés 6 → 12) | 29 % → 27 % |
| 3e | rel, 1 | 109 | 6 → 6 (clés 8 → 10) | 27 % → 21 % |
| 3e | fracmul, 1 | 100 | 5 → 7 (clés 5 → 18) | 35 % → 22 % |
| 3e | pythrec, 1 | 100 | 3 → 5 | 42 % → 37 % |
| 3e | distrib, 1 | 99 | 9 → 9 | 68 % (non touché : (x + a)(x + b) domine) |
| 6e | decadd, 1 | 96 | 5 → 5 | 28 % (non touché) |

Plus servis par classe (contextes au niveau 1, avant → après) : 6e deccomp 4→5, dec10 3→5, aire1 4→6, multdiv 4→5, decmul
4→5, fracrep 4→5, proptab 4→5, decread 4→5, fractout 4→5, prop 4→6, decprob 4→5, automat 6→8, perim 4→5, ulong 4→5 ;
5e prio 7→8, reladd 6→7, structexpr 4→5, parenth 4→5, divcrit 4→5, valnum 4→5, eq1 4→5, diagr 4→5, aire2 4→5, eqverif
4→5 ; 4e aire3 1→4, aire2 1→4, divcrit 3→5, uvol 1→4, parenth 2→4 (reprises), fracops, cos4e, quartiles, thales4e, agrand,
pythrec, fracsimp (niveau 1 : + 1 ou 2 formes chacun) ; 3e eq1 6→9, fracmul 5→7, pythrec 3→5, monomes 3→5, eqfrac 4→5,
agrand 5→6, racenc 4→6.

Régression évitée : la reprise générique réduisait vitesse (11 → 5 contextes), symax (11 → 4), echelle6 (12 → 8) en 4e et
3e, et fracconv en 3e ; ces notions sont sorties des reprises génériques (commit b622952).

## Exemples de nouveaux énoncés

- 6e : « Sans calculer exactement, de quel nombre le produit 2,02 × 101 est-il le plus proche ? 20 / 200 / 2 000 » (ordre de grandeur).
- 5e : « Pour quelle valeur de x l'égalité 6x + 2 = 2x + 14 est-elle vraie ? x = 2 / 3 / 4 ».
- 4e : « Le triangle SRT est rectangle en R. Que vaut cos RST ? SR/RT, ST/SR, RT/ST, SR/ST » (quel rapport).
- 3e : « Le nombre −5 est-il solution de l'équation x² + 2x − 15 = 0 ? » ; « Quand on développe (x + 10)², quel est le coefficient de x ? ».

## Tests

- tests/separation, tests/france, tests/enonces, tests/variete_niveaux : verts après chaque lot.
- Suisse inchangée : 9'324 tirages (CH 9e, 10e, 11e, 12e collège, 12e MP ; toutes les notions, 3 niveaux, 6 graines,
  énoncé + corrigé + contexte) identiques à master 452924e ; tests/france : « profils suisses inchangés ».
- Suite complète (tools/run_tests.sh, 119 pages, après le dernier commit a110a72) : tout vert sauf
  - tests/plusdefi : échec déjà présent sur master (« 9e : plan du jour pas plus haut »), sans lien avec ce lot ;
  - tests/poids : premier chargement au-dessus des plafonds. Déjà le cas sur master 6cf54a9 pour la Suisse (9 : 1127 Ko
    > 1119, idem 10 à 15, nouveau, 13mp ; Suisse + 0 à 1 Ko avec ce lot). Ce lot ajoute en France : fr6 + 8 Ko, fr7 + 11,
    fr8 + 15, fr9 + 20 Ko gzip (formes de fr_act.js). Plafonds NON relevés : à arbitrer (/entretien poids) ;
  - tools/poids.py ordre : un échec dans la série (9, empreinte différente), non reproduit : relancé seul
    (--profils 9, toutes les notions, et --rapide 7 toutes les classes) → vert ; probablement la charge de la machine.
- Corrigés pour la suite : visu_fr (leçon active du disque sans secteur en France : filtre act.defis, actOf dans app.js),
  revues_eleves (piège de eq2 en 3e), defis9 (rappel « aires et volumes » pour agrand × k³), recalcul_fr (oracle bissec6).

## Décisions à soumettre

1. angtri en 6e : la somme des angles d'un triangle est au BO 2025 de 6e (6e.EG.15–16) ; gardée en 6e. Confirmer que (c) ne
   visait que les angles adjacents / opposés / supplémentaires.
2. 3e fracsimp et distrib niveau 1 : une forme fait la moitié des tirages (« irréductible » 47 %, (x + a)(x + b) 68 %) ; diluer ?
3. Anomalie 4e aire1 (14 % des questions simulées) : à expliquer avant de l'enrichir.
4. Yohaku (CAN 6e) : à ajouter comme nouveau type d'automatisme ?
