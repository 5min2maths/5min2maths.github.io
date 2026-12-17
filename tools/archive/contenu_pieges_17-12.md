# /contenu 17.12 : pièges et indices qui donnent la réponse (passe globale 9e–10e–11e)

But : un message de piège (traps .m, pièges des étapes du pas à pas) ou un indice **nomme l'erreur** et oriente vers l'étape,
sans résultat à recopier ni désignation de la bonne proposition d'un QCM.

## Méthode

- Sonde (non suivie, `tests/_pieges.html` + `tests/_pieges_det.js`) : tirages réels `Engine.make` + `Engine.finalize`,
  profils CH 9e / 10e / 11e, toutes les notions du catalogue, niveaux 1–4. Relève dans un message :
  - **réponse** : la valeur attendue (hors valeurs triviales 0, ±1, 2, 10, 100, 1000, 0,5, hors nombres de l'énoncé, hors valeur du piège lui-même) ;
  - **réponse-expr** : une formule équivalente (Expr.equivalent) à l'expression attendue, absente de l'énoncé ;
  - **qcm-num / qcm-texte** : le numéro ou le texte de la bonne proposition (et d'elle seule) ;
  - **étape** : le résultat d'une étape du pas à pas (≥ 3, absent de l'énoncé), pour les pièges.
- Correction **dans les générateurs** (232 lignes de messages, 20 fichiers src), jamais sur les tirages.
- Contrôle : énoncés, solutions, contextes, réponses et **valeurs** de pièges identiques avant / après (empreinte sans les
  messages : 1'632 notions-profils suisses et 780 françaises, 0 écart). Seuls les textes changent ; refs suisse 489/1632 et
  France 166/780 régénérées (messages et indices seulement).

## Avant / après (formes touchées, sonde à 40 graines × niveaux 1–4)

| Classe | Tirages | Formes | Avant | Après | dont « réponse / QCM » avant → après |
|---|---|---|---|---|---|
| 9e | 7'840 | 1'128 | 132 | 82 | 34 → 18 |
| 10e | 13'280 | 1'673 | 179 | 93 | 53 → 26 |
| 11e | 18'080 | 1'960 | 271 | 136 | 105 → 40 |

À 150 graines (29'400 / 49'800 / 67'800 tirages) : 119 / 122 / 171 formes touchées. Ce qui reste est relu : constantes de
méthode (360°, 180°, 60 min, 3'600 s, facteur 3 du cône, 6 faces, « 5 ou plus »), exemples fixes des indices (√50, 0,333…,
−7 < −3), données reprises de l'énoncé, ou coïncidences (un nombre de la méthode égal à la réponse). Aucune de ces lignes ne
donne le calcul à recopier.

## Contrôle durable

`tests/enonces.html#section=pieges_reponse` (dans la suite) : 19'600 tirages 9e–11e (20 graines, niveaux 1–4), types
réponse / réponse-expr / qcm, **seuil 0 nouveau cas** ; 37 cas connus justifiés dans `CONNUS` (clé id|ctx|type).
Les pièges qui citent une étape (≈ 207) sont comptés en info seulement : la plupart sont des constantes de méthode.

## Exemples (avant → après)

- sys / eq (INV) : « Fraction à l'envers : 4x = 12 donne x = 12/4 (…), pas 4/12 » → « Fraction à l'envers : pour isoler x dans « a·x = b », on divise b par le coefficient a de x, pas a par b. »
- probeq entrées : « Il faut des parenthèses : 25(112 − x) = 2800 − 25x, pas 2800 − x » → « Tu n'as multiplié que 112 par 25 : le facteur 25 multiplie aussi x. »
- repere longueur-lue : « Soustrais les ordonnées : 5 − (−4) = 5 + 4 » → « Tu as soustrait sans tenir compte du signe : soustraire un nombre négatif, c'est ajouter son opposé. »
- isom axes-figure : « … il y en a 3. » → « … tu en as oublié ou compté un de trop. »
- proba nombres-proba : « Avec remise : 9 choix à chaque tirage, 729 nombres. » → « Tu as compté sans répétition : avec remise, un chiffre peut revenir, le nombre de choix ne diminue pas. »
- litelab terrasse : « 3² = 3 · 3 = 9, pas 6 » → « Tu as calculé 3² comme 2 · 3 : un carré, c'est le nombre multiplié par lui-même. »
- racprop extraire-cubique : « On cherche un cube parfait (20 · 20 · 20) » → « Tu as cherché un carré : ici, on cherche un cube parfait (…) ».
- tabval racine-dec : « Attention à la virgule : 1,2² = 1,44 » → « Attention à la virgule : vérifie en élevant ta réponse au carré. »
- Indices : racprop encadrer-cubique (repères 4³ = 64 à côté de 70 retirés), dec10 (« multiplier par 0,1 » quand la réponse est 0,1).
- Cas « aucune / tous » (équations) : le message ne dit plus la solution, il renvoie à l'égalité qui reste.

## Reste (non bloquant)

- « étape » : quelques messages citent encore un résultat intermédiaire de méthode (« 1 vaut 4/4 », « il faut 4 chiffres après
  la virgule », dénominateur commun « on multiplie par 18 ») : ils nomment l'erreur et ne donnent pas la réponse finale.
- France : touchée seulement par les générateurs partagés ; pas de passe propre aux classes françaises.
