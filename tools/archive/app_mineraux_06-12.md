# /app 06.12 — collection de minéraux rares (partie 1 du plan « côté fun » du 03.12)

Demande de l'enseignant : « lance /app sur la collection de minéraux ». Branche agent/app (recréée depuis master 0bab912).
Rien de publié.

## Fait
- 19 minéraux, règles et garde-fous : tools/mineraux.md (**règles à valider**).
- src/mineraux.js : règles et compteurs (code commun, 1,3 Ko gzip minifié) ; dessin SVG, vitrine et message (paquet « x »).
- src/app.js : vitrine dans Mon butin (place réservée remplie à l'arrivée du paquet x), minAward() à la fin de séance
  (compteurs pépites polies et problème de la semaine, un seul message), trésor caché juste compté, vitrine gardée au
  changement de classe. src/backup.js : champ facultatif `mi`.
- tests/mineraux.html : chaque règle au seuil (et seulement elle), jamais deux fois, jamais perdu, ancienne sauvegarde et
  code sans minéraux, vitrine à 360 px (débordement, cibles ≥ 44 px, silhouettes grises, règle en clair), France / Suisse
  (règle du lapis-lazuli, dates, ni € ni CHF, aucun « × » parasite après la localisation française), un seul message par
  séance, jamais bloquant.
- Défaut trouvé en capture et corrigé : « difficulté 3 · 0 / 10 » devenait « 3 × 0 » en France (localisation du produit) :
  la progression est sur sa propre ligne ; contrôle ajouté au test.

## Version 2 (06.12, décision de l'enseignant)
« Pas de recoupement avec les badges », « durs dès le début », « les badges pour le facile, les minéraux pour le travail dur
et régulier ». Règles faciles retirées (3 jours, 3 pépites, 3 trésors, filon 3 / 7, jours au total, histoires, un sujet de
préparation). Nouvelles mesures : série de 10 difficultés 3 d'affilée du premier coup, tests complets réussis à plusieurs
évaluations, compétences remontées plusieurs fois, semaines à 3 jours d'entraînement (10 / 20 / 30). Table et contrôle des
recoupements badge par badge : tools/mineraux.md. Test « A bis » : tous les badges faciles → aucun minéral. Vitrine vide :
phrase sobre proposée (« Les minéraux récompensent le travail régulier : le premier demande quelques semaines… »).

## Version 3 (06.12, « on pourrait le faire exprès »)
Audit de chaque règle contre l'erreur volontaire : retirés les pépites polies (quartz 30, tourmaline 100) et les
compétences remontées (topaze 3, lapis-lazuli 8). Nouveaux : quartz = retenir 5 notions (réussie du premier coup 4 semaines
après la maîtrise), lapis-lazuli = retenir 20 notions, topaze = difficulté 3 du premier coup dans 15 notions différentes,
tourmaline = 8 compétences tenues à 5 ou plus (FR : bien maîtrisées) 4 semaines de suite ; turquoise = 40 trésors
DIFFÉRENTS. Test « G » : 35 jours simulés, l'élève qui rate exprès gagne un sous-ensemble de ce que gagne l'honnête (il perd
l'agate et la tourmaline). Table : tools/mineraux.md.

## Poids
Premier écran : +5 Ko brut, +1 à 2 Ko gzip par classe (ex. 11e CO 1434 → 1436 Ko gzip), même nombre de segments ;
paquet x : +13 Ko brut / 5 Ko gzip. Plafonds non relevés.

## Plus tard (pas fait, hors partie 1)
La mine qui se creuse, les surprises de la semaine, les outils du mineur.
