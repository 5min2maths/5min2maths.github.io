# /contenu faibles — diagnostic et propositions (08.12 soir)

Mode faibles : **diagnostiquer et proposer, rien décidé**. Aucun changement dans `src/`, **aucun commit** (pas de bug avéré dans l'app).
Point de départ : rapport de simulation transmis par l'enseignant le 08.12 au soir (données, reproduites avant d'y croire).

**À garder en tête partout** : la simulation est pessimiste (apprentissage ≈ moitié de la littérature, pas d'effet « exemple
résolu », pas d'oubli, et l'échelle `itemRating` sert À LA FOIS au moteur et de « vérité » à l'élève simulé). Elle dit si le
moteur fait ce qu'il peut ; elle ne dit pas la vraie réussite. **La validation viendra des données de la classe pilote.**

## Outils (hors suite, non commités, préfixe `_`)

- `tests/_f08.html` (liste de scripts reprise de `build.py`, celle de `_adapt_mesure.html` est en retard) ;
  `tests/_f08_sim.js` = copie étendue de `simulateClass` : mêmes 10 élèves, même modèle, mêmes graines ;
  en plus : `Math.random` du moteur graîné, un tirage propre à chaque élève (`own=1` : sinon le changement de parcours d'un
  élève décale le hasard des suivants, d'où un bruit de ±30 points sur 5 graines), et un mode **fidèle** (`fid=1`) qui suit
  l'app : positionnement, « Je ne sais pas » à 40 % au Mathélo, rejouer / remédiation / allègement.
  `tests/_f08_var.js` = variantes (monkeypatch). `#prof=FR6,CH9,CH11,FR9&fid=1&graines=1,…,20&v=place`.
- Mesures en plus : Mathélo semaine par semaine, **Mathélo − niveau réel** de l'élève simulé en fin de période, **écart
  question − niveau réel** (questions au-dessus de son niveau ?), réussite prévue, part de niveau 1 et de notions
  antérieures, notions maîtrisées (`Engine.mastered`, ce que l'app appelle « consolidées »), séances sans aucune
  réussite, réussite de la première séance après ≥ 3 jours d'absence.
- Chiffres : 20 graines (1–20), 28 jours dès le lundi 07.12, profils FR 6e, CH 9e, CH 11e, FR 3e.

## 1. Reproduction

`simulateClass` d'origine (5 graines, 28 jours) : **reproduit** le rapport (Lucas 27–28 % en FR 6e / CH 9e, −113 / −141 ;
Sarah 27–30 %, −165 / −171 ; Yanis 16–19 % ; forts et moyens en hausse ; séances 2,3–4,1 min).

## 2. Diagnostic

### a) « Le faible régulier perd des points chaque semaine » : surtout un artefact de mesure, puis une convergence

1. **Le script du testeur compte « Je ne sais pas » comme un échec plein au Mathélo ; l'app le compte à 40 %**
   (`src/app.js`, onDone, `w = res.dontKnow ? 0.4 : 1`, décision du 25.11). Sarah (30 % de « je ne sais pas ») :

   | Δ Mathélo de Sarah (28 j) | FR 6e | CH 9e | CH 11e | FR 3e |
   |---|---|---|---|---|
   | script du testeur | −108 | −133 | −235 | −275 |
   | déroulé de l'app (fidèle) | **−69** | **−79** | **−140** | **−162** |
   | fidèle mais JNSP compté plein | −124 | −148 | −225 | −291 |

   La moitié de la « régression » de Sarah vient du script, pas de l'app. Le script ne fait pas non plus le positionnement.
2. **Le Mathélo qui baisse est le moteur qui rejoint le vrai niveau.** Le script définit Lucas à **250 points sous le
   Mathélo de départ de sa classe** (Sarah −150). Tout moteur bien réglé doit donc faire baisser son Mathélo. En fin de
   période, Lucas est encore **+105 à +170 au-dessus de son vrai niveau** (fidèle) : la baisse n'est pas finie, elle n'est
   pas « trop forte ». Elle s'éteint en 3 semaines : Lucas CH 11e −62 / −33 / −26 / **0** ; FR 6e −26 / −29 / −5 / **+4**.
   Le positionnement ne fait que −23 à −29 (il s'arrête après 3 ratés, 1re question au niveau 1 plafonnée à −15) : le
   reste de l'écart se rattrape séance après séance, d'où l'impression de régression hebdomadaire.
3. Réponse aux trois questions de la consigne :
   - *Le Mathélo d'un faible servi au bon niveau doit-il baisser ?* Oui tant qu'il est au-dessus de son niveau ; non ensuite.
     Le Mathélo est caché (Mon butin seulement) ; l'élève voit ses pépites, qui montent toujours.
   - *« Je ne sais pas » = échec plein ?* Au Mathélo, **non** dans l'app (40 %), **oui** au positionnement
     (`placementResult`, null → score 0, poids 1), oui pour la maîtrise (m × 0,6, boîte 0, journal 0) et pour `adapt`.
   - *Questions au-dessus de son niveau ?* **Oui en FR 6e et CH 9e, et c'est le plancher** : questions **+130 à +145**
     au-dessus du niveau réel de Lucas (réussite prévue 31–33 %), alors que **97–98 % sont déjà au niveau 1**. En CH 11e et
     FR 3e : −59 (réussite prévue 57–58 %), grâce aux notions des années d'avant (15–24 % des questions).

### b) « Départ trop haut en 6e FR et 9e CH » : le plancher des classes d'entrée

Pas de notion plus facile que le niveau 1 de l'année en FR 6e ; en CH 9e, seulement les automatismes de primaire
(PRIM, élève en grande difficulté). Même l'élève **moyen** y est à 56 % au 1er essai et à 92 % de niveau 1 (11e : 68 %).
Yanis (11–14 %) : surtout son profil (40 % de « je ne sais pas », 30 % de « trop facile », 3 jours, donc presque tout au
positionnement) ; sa réussite prévue est 50 % en 6e / 9e contre 67–74 % en 11e / 3e : le même plancher.
Effet mesuré de PRIM en CH 9e (variante `noprim`) : Lucas 28 → **33 %**, séances sans réussite 40 → 31 %. C'est le seul
levier qui passe le plancher ; il n'existe pas pour la France (pas de notions de CM2).
Changer `itemRating` (échelle) ferait « monter » la réussite simulée mécaniquement (l'élève simulé lit la même échelle) :
**inutile de le tester en simulation**, seules les données de la classe pilote peuvent recaler l'échelle.

### c) Peu de notions consolidées

« Consolidée » dans l'app = `Engine.mastered` : 3 réussites du 1er coup sur 2 jours, dont **une au niveau 2 ou plus**, sans
échec dans les 3 dernières (« Je ne sais pas » compte comme échec). Lucas : 0 à 0,9 en 28 jours (boîte ≥ 3 du testeur :
0,2 à 5,4). Deux freins :
- la réussite (30 % en 6e / 9e) : 3 réussites sans échec intercalé, c'est rare ; aucune règle de séance n'y change grand-chose ;
- **le niveau 2 exigé** : en classe d'entrée, l'élève moyen reçoit 92 % de niveau 1. Emma FR 6e : 1,6 notion maîtrisée,
  mais **3,7** qui rempliraient la règle sans l'exigence du niveau 2 (CH 9e : 1,4 contre 4,0). Pour Lucas, sans effet
  (0,3) : c'est la réussite qui manque.

### d) Décrochage sans relance

Les arrêts d'Inès, Chloé, Tom sont écrits dans le script (fonction `days`) : aucune règle ne peut les changer en simulation.
Ce qu'on peut mesurer : la **première séance au retour** (≥ 3 jours sans séance). Aujourd'hui l'app ne change rien à la
séance du retour (seulement « Content de te revoir ! Ton filon de N jours s'est arrêté… ») : Chloé réussit 37–47 % de
cette séance en 11e / 3e, 20–22 % en 6e / 9e.

## 3. Propositions (essayées en simulation fidèle, 20 graines, mêmes graines avant / après)

Écart de moins de 3 points de réussite ou de 15 points de Mathélo = bruit.

| # | Proposition | Effet mesuré (faibles) | Moyens et forts | Risque | À décider |
|---|---|---|---|---|---|
| 0 | **Corriger l'outil** : « Je ne sais pas » à 40 % au Mathélo et positionnement dans `tests/_simulation_testeur.js` (option, défaut = l'app) | Sarah −235 → −140 (CH 11e), −275 → −162 (FR 3e) : les rapports de testeurs diront la même chose que l'app | aucun (outil) | nul (l'app ne change pas) | **oui** : le script a été « déposé tel quel » par un testeur ; le modifier ou le doubler par `_f08_sim.js` ? |
| 1 | **Calibrage du positionnement** (`place`) : positionnement fini avec 0 ou 1 réussite → Mathélo au plus départ −200 / −150 | **plus de baisse semaine après semaine** : Lucas FR 6e +21 / −7 / +5 / +7 (avant −26 / −29 / −5 / +4), Sarah CH 11e +10 / −3 / −12 / +3 (avant −42 / −38 / −13 / −8), FR 3e +6 / −15 / −7 / −3 ; réussite inchangée (plancher) | Léa identique ; Emma ±10 ; Tom −3 à −7 ; **Hugo (moyen irrégulier) −16 à −21** sur 28 j quand son positionnement tombe mal (semaines toutes positives ensuite) | moyen : un élève moyen malchanceux au positionnement part plus bas (il remonte, K = 48 au début) ; Chloé / Yanis : baisse concentrée au départ (−155 à −170 au total) | **oui** (règle de calibrage) |
| 2 | **« Je ne sais pas » à 20 % au Mathélo** au lieu de 40 % (`dkw=0.2`) | Sarah −140 → −101 (CH 11e), −162 → −115 (FR 3e), −79 → −47 (CH 9e) ; Yanis −67 → −39 ; réussite inchangée | aucun écart | moyen : un élève qui ne sait vraiment pas est repéré plus lentement (questions un peu plus dures plus longtemps) | **oui** (barème, décision du 25.11 à revoir) |
| 3 | **Retour en douceur** (`retour`) : 1re séance après ≥ 3 jours sans séance = 3 questions au plus, notions déjà réussies, niveau 1, sans leçon | réussite de la séance du retour : Chloé CH 11e 45 → **56 %**, FR 3e 37 → **50 %** ; séances sans réussite de Chloé 41 → 29 % (11e), 46 → 36 % (3e) ; Hugo 68 → 74 %, 61 → 73 % ; 6e / 9e : rien (plancher) | Emma CH 9e 56 → 66 % au retour ; forts : rien | faible ; la séance du retour avance moins (pas de notion nouvelle ce jour-là) | **oui** (règle de séance) ; texte du retour à revoir par /app : commencer par ce qui est gardé (pépites, À polir), pas par le filon perdu |
| 4 | **Classes d'entrée sous le plancher** : CM2 (France) pour la 6e en grande difficulté, comme PRIM en 9e ; PRIM plus tôt (seuils relevés, `primplus`) | PRIM en CH 9e vaut +5 points (28 → 33 %) et −9 points de séances sans réussite : ordre de grandeur attendu pour la 6e FR ; seuils PRIM relevés : **aucun effet** (32 %) | aucun | faible pour le moteur ; travail de contenu (≈ 8 notions de CM2 à contextes français, séparation FR / CH) | **oui** (contenu ; déjà prévu « CM1–CM2 » après la France, ROADMAP § 5 : l'avancer pour la seule remédiation 6e ?) |
| 5 | **Consolidation visible au niveau 1** : afficher « automatisme acquis » (règle de maîtrise sans le niveau 2) à côté de « consolidée » | non simulable (affichage) ; volume : Emma FR 6e 1,6 → 3,7 notions, CH 9e 1,4 → 4,0 ; Lucas 0,3 (rien) | les forts aussi (Léa 8,1 → 9,0) | faible (la règle de maîtrise ne change pas) | **oui** (écran, /app) |
| 6 | **Palier vers le niveau 2** (`palier`) : notion réussie au niveau 1 deux jours, sans échec récent → une question au niveau 2 | maîtrisées : +0,1 à +0,7 (Lucas FR 3e 0,9 → 1,6) ; réussite −1 point | Emma +0,3 à +0,4 en 6e / 9e | faible | **non recommandé** seul : effet presque nul |

Essayé sans effet : PRIM avec seuils relevés (n° 4) ; palier (n° 6). Recommandation :
1. **0** d'abord (sinon chaque nouveau rapport redira « régression » à cause du script) ;
2. **1** et **3** : ce sont elles qui touchent ce qu'on voulait (pas de baisse semaine après semaine pour un régulier ;
   un retour qui commence par des réussites), sans toucher aux forts ;
3. **2** seulement si l'on veut que « Je ne sais pas » pèse encore moins (Sarah) ; **5** à voir sur captures ;
4. **4** est le seul levier pour la réussite des faibles en 6e FR ; il demande du contenu ;
5. ne pas recaler l'échelle (`itemRating`, ELO_REF) sur la simulation : attendre la réussite au 1er essai au niveau 1 par
   tranche de Mathélo dans les données de la classe pilote.

## Garde-fous vérifiés

Forts et moyens en hausse dans toutes les variantes (Léa +290 à +305, Emma +56 à +98, Tom +128 à +159 en fidèle) ; séances
2,5–3,3 min pour ceux qui réussissent, 3,3–4,0 min pour les faibles ; aucune erreur de moteur (`errors` vide) ; rien n'a
été changé dans `src/` : empreinte suisse intacte, `tests/suisse.html` non lancé (sans objet). Si **1**, **2** ou **3** sont
retenues, l'empreinte suisse ne change pas (règles de Mathélo et de séance, pas de génération de questions) ; **4** ajoute
des notions françaises seulement.

## Correctifs

Aucun : pas de bug dans l'app. Le seul calcul faux est dans l'outil de mesure (proposition 0), à valider avant de toucher
un fichier déposé par un testeur. Suite complète non lancée (rien à fusionner).
