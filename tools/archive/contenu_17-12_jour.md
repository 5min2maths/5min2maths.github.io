# /contenu 17.12 jour : indices N3 9e, ordgr N3 10e, figures utiles 10e (agent/contenu)

Trois missions validées par l'enseignant le 17.12. Tirages RÉELS (Engine.make / Engine.build, profils CH 9e et 10e collège,
150 à 300 graines par cas ; sondes non commitées tests/_sonde.html, tests/_figchk10.html, tests/_capfig10.html).

## 1. Indices du N3 en 9e : un indice propre à chaque forme (deccomp, tradexpr, prio)

src/riche_9.js (bloc des indices 9e, paquet 9s, `{ seul: 9 }`). Un indice = le premier pas de CETTE question, sans la
réponse ni l'astuce toute faite.

| notion · forme | avant | après |
|---|---|---|
| prio · cinema | « Écris tout en une ligne : des parenthèses autour de ce qui se partage, se retire ou vaut pour chacun. » (le même pour 3 formes) | « Cherche d'abord le prix d'une place enfant, puis le prix de toutes les places ; le bon vient en dernier. » |
| prio · partage-gateau | idem | « Que coûtent les boissons ? Puis : quelle est la dépense totale, avant de partager ? » |
| prio · rendu-monnaie | idem | « Combien Noé dépense-t-il en tout (cahiers et stylos) ? C'est cette dépense qu'on retire du billet. » |
| prio · sortie-classe | déjà propre | inchangé |
| deccomp · classement, milieu, ecritures, chiffre-manquant, droite-cm, droite-reperes | « Écris les nombres avec autant de décimales (3,7 = 3,70) : tu peux alors les comparer rang par rang, les ranger ou calculer leur écart (370 centièmes − 365 centièmes). » (général, 6 formes) | classement « Range les sauts du plus long au plus court : compare les unités, puis les dixièmes, puis les centièmes. » ; milieu « Écris les deux nombres avec un chiffre de plus après la virgule : quel nombre est à mi-chemin ? » ; ecritures « Écris d'abord chacun des quatre nombres en nombre décimal, avec trois chiffres après la virgule. » ; chiffre-manquant « Les unités sont les mêmes : compare les dixièmes ; s'ils sont égaux, ce sont les centièmes qui décident. » ; droite-cm « Quel est l'écart entre les deux nombres ? Combien de dixièmes contient-il ? » ; droite-reperes « Compte les intervalles entre les deux nombres écrits : que vaut un seul intervalle ? » |
| tradexpr · programme-inverse | « Le premier mot de la phrase dit l'opération faite en dernier : « le double de la somme » = 2 · (… + …). » (indice général, hors sujet pour un programme de calcul) | « Pars du nombre obtenu à la fin : quel nombre avait-on juste avant la dernière opération ? Remonte ainsi le programme. » |
| tradexpr · phrase-inverse / phrase-quotient | « Défais les opérations en commençant par la dernière. » (le même) | phrase-inverse « Dans la phrase, quelle opération est faite en premier, laquelle en dernier ? Commence par défaire la dernière. » ; phrase-quotient « On calcule d'abord la différence, puis on la divise : que valait la différence avant la division ? » |
| tradexpr · deux-phrases | déjà propre | inchangé |

Au passage (même défaut, 9e et 10e) : ordgr « fois-decimal » avait l'indice « Multiplier par un quart, c'est diviser par 4. »
sur des questions × 0,98, × 1,02, × 0,09 → « Arrondis le second nombre à la centaine, puis multiplie-le par l'arrondi donné ;
un facteur plus petit que 1 donne un résultat plus petit. »

Contrôle : tests/enonces.html, section indices, nouveau profil « CH 9e CO, N3 » (deccomp, prio, tradexpr, N3 seulement) :
pas d'indice général, pas le même indice pour toutes les formes, ni la réponse ni un nombre absent de l'énoncé. Vert
(un premier jet « Combien de fois 0,1 » avait été refusé : 0,1 absent du texte → « dixièmes »).

## 2. ordgr 10e N3 : vrais problèmes d'estimation en plusieurs étapes

src/riche_10.js. Avant (200 tirages) : partage 55, **arrondir-dec 41** (« Arrondis 2,2985 au centième. », une étape),
fois-decimal 51, quotient 53. Après (300 tirages) : partage 63, quotient 56, fois-decimal 69 et deux problèmes neufs
(plan à choisir en 1re étape, pas à pas, 4 pièges qui nomment l'erreur, indice) :
- **carburant-trajet** 60 : « Pour partir en vacances, la famille de Noé roule 459 km. Sa voiture consomme 6,6 L d'essence
  aux 100 km et l'essence coûte 1,74 CHF le litre. Estime le coût de l'essence pour ce trajet (en CHF) : arrondis la distance à
  la centaine, la consommation et le prix à l'unité. → 70 » (500 km = 5 × 100 km ; 7 · 5 = 35 L ; 35 · 2 = 70). Pièges :
  oublier les 100 km (7'000), s'arrêter aux litres (35), calcul exact, coût de 100 km seulement.
- **economies** 52 : « Noé veut s'offrir un téléphone à 427,50 CHF. Il a déjà 127 CHF de côté et économise 16,40 CHF par
  semaine. Environ combien de semaines doit-il encore économiser ? Estime en arrondissant le prix et la somme déjà économisée
  à la centaine, et l'économie de la semaine à la dizaine. → 15 » ((400 − 100) ÷ 20). Pièges : oublier ce qui est déjà
  économisé (20), s'arrêter à ce qui manque (300), ajouter au lieu de retirer (25), multiplier (6'000).
- **arrondir-dec** au N2 seulement (une fois sur deux les arrondis délicats « 2,2985 → 2,30 », sinon les ordinaires).
- N3 = 5 formes. Libellés : TECH 10e + « Problèmes d'estimation en plusieurs étapes » ; niveaux « Estimer un prix, vérifier,
  arrondis délicats » (N2), « Estimer un quotient, problèmes en plusieurs étapes » (N3).

Contrôle : tests/difficulte.html (j) : pas d'arrondir-dec au N3, ≥ 4 formes dont les deux problèmes, 1re étape = le plan,
estimation recalculée depuis l'énoncé avec les arrondis demandés. Vert.

## 3. Figures utiles de 10e (MUST 8)

Bloc à la fin de src/riche_10.js (morceau 10s : 10e seule), même principe que les figures de N1 du 16.12, étendu au N2 : la
figure est posée sur la question en 10e seulement, aux N1–N2, si la forme n'en a pas ; cotes = nombres de l'énoncé avec leur
unité, inconnue en « ? », la valeur cherchée sert seulement aux proportions (jamais écrite) ; N3 sans figure.
Outils existants (GF.rightTri, GF.rect, GF.para, GF.losange, GF.clock, FIG.disk, FIG.cylinder, FIG.box, FIG.cube, FIG.prism,
FIG.trapezoid, FIG.pipeSection, FIG.cubeHole) et 4 petits dessins GEO (secteur coté, polygone inscrit, demi-disque, pizza).

37 formes figurées : pyth (echelle, echelle-fenetre, toboggan, rampe, rampe-sol, ecran-h), disque (c-diam N2, roue,
demi-disque, parts, arc-rayon, arc-fraction), polyreg (hexagone-perimetre, hexagone-diametre, carre-diagonale), grandmanq
(trap-haut, para-base, rect-perim, rect-double), airelat (etiquette, cyl-lat-d, cyl-tot-d, murs, peinture, rouleau,
cyl-lat-h), voldecomp (cyl-creux, perce, hauteur-eau, citerne, robinet), vol (tente, pave-dim, trapeze), pythfig
(losange-panneau, cyl-baton), rotation (minutes : horloge, aiguille sur le nombre d'arrivée).

Couverture (tools/figures_couv.py CH10 --n 40) : formes N1–N2 de géométrie sans figure **93 → 56** ; notions complètes
**0/9 → 1/9** (grandmanq) ; N2 avec figure : pyth 4 → 10/15, disque 7 → 13/18, polyreg 3 → 6/10, grandmanq 1 → 5/5,
airelat 2 → 9/10, voldecomp 1 → 6/11, vol 8 → 11/12, pythfig 8 → 10/12. Restent sans figure, volontairement : QCM de
formules et de vocabulaire (formule-perim, hyp-nom, rot-proprietes…), formes où la figure donnerait la réponse (hyp-longueurs,
angle-droit, rot180-sym), formes de calcul pur (rayon-aire, a-double, c-inverse).

Captures 360 px : tests/_shots/contenu/figures/ (pyth.png, pyth2.png, disque.png, polyreg_grandmanq.png, airelat.png,
volumes.png, lot2.png, retouches*.png). Retouches après lecture : écran (une seule diagonale, cote hors du trait),
carré inscrit (rayon vers un autre sommet, « ? » lisible), pizza (part colorée), arc-fraction (périmètre écrit sous le cercle),
chambre (longueur devant), trapèzes (grande base en bas même si l'énoncé la donne en second).

Contrôle : tests/enonces.html, nouvelle section **figs_10e** : figure présente aux N1–N2 en 10e ; chaque nombre écrit sur la
figure est dans l'énoncé ; jamais la réponse ; FigCheck (chevauchements, hors cadre) ; aucune figure ajoutée en 9e, en 11e
ni au N3. Vert.

## Poids (gzip, premier écran)
| | avant | après | plafond |
|---|---|---|---|
| 9e | 1'128,19 | 1'128,59 (+0,40) | 1'138 |
| 10e | 1'327,70 | 1'331,04 (+3,34) | 1'348 |

## Références et suite
- tests/suisse_ref.js régénéré : 5 notions-profils changées sur 1632 (10college|ordgr, 9college|deccomp, 9college|ordgr,
  9college|prio, 9college|tradexpr), toutes voulues (indices, ordgr). Les figures ne changent pas la référence.
- tests/france_ref.js : 0 changement sur 780 (non régénéré).

## À décider (recommandation entre crochets)
1. 11e : les mêmes formes de Pythagore au N2 (echelle, rampe, toboggan) sont sans figure en 11e (marge 11e trop faible,
   aucun morceau réservé à la 11e). [les laisser ainsi tant que la 11e n'a pas de marge ; à rouvrir avec /entretien poids]
2. 10e, figures restantes utiles mais plus coûteuses (dessins neufs) : crayon (prisme hexagonal), trou (bloc percé carré),
   escalier, maison, boîte aux lettres, armoire, poutre, accolés. [en faire 3–4 (maison, escalier, accolés, trou) avec
   FIG.solComp étendu, ≈ 2 Ko, après validation des captures du jour]
3. ordgr 10e N3 : partage, quotient et fois-decimal restent des estimations en deux étapes guidées (arrondis dits).
   [les garder : le N3 a maintenant 2 vrais problèmes ; à revoir avec la planche si l'enseignant les juge trop faciles]
