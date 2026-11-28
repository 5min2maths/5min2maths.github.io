# /app mine — « Creuser encore » dans La mine (28.11)

Décision de l'enseignant (28.11) : une fois le problème de la semaine fait, « Creuser encore » dans la mine (problèmes des
semaines passées, grands problèmes des chapitres récents) ; pépites normales (plafond du jour), +30 seulement pour celui de
la semaine ; facultatif, hors séance. Branche `agent/app3` (non fusionnée). Moteur (`Engine.dig*`) non touché.

## Écrans (`src/app.js`, `src/style.css`)

- **Mine avant le problème** : même contenu, carte mise en avant (bord cuivre `--d-prob`), « 4 parties · ≈ 10 min » et
  pastille dorée « +30 pépites ».
- **Mine après** : carte « ✓ Problème de la semaine trouvé » (+ « Le refaire », discret), puis carte « ⛏️ Creuser encore » :
  4 lignes visibles, le reste replié (« N autres problèmes ») ; une ligne = début de l'énoncé (formules aplaties, indices
  ₁ ₂), chapitre (`nLabel`, donc libellé du profil), « 4 parties · ≈ 10 min », « semaine du jj.mm » pour une ancienne
  semaine, « déjà fait ✓ ». Un appui lance le problème (`startDig` → `Engine.digQuestion`).
- **Problème creusé** : en-tête « La mine · creuser encore » ; aide des faibles comme pour la semaine. Fin : `Engine.digNote`,
  pépites ordinaires (plafond), **pas** de `finishDay` (ni filon ni historique du jour), pas de « séance faite », pas de +10
  de séance, pas de reprise de séance, pas de leçon.
- **Bilan d'un problème creusé** (léger) : résultat (« Problème résolu ! » / « 3 parties justes sur 4 »), « +N pépites »
  (« plafond du jour atteint, reviens demain » s'il l'est), grade / niveau / badge comme ailleurs, « ⛏️ Encore un ? » = la
  ligne du problème suivant (un appui), « Retour à la mine ».
- **Bilan du problème de la semaine** : carte « ⛏️ Creuser encore » (vers la mine) sous le score.
- **« Refaire avec d'autres valeurs »** d'un grand problème (semaine ou creusé) : `probAgain` = le même problème (même
  forme / contexte, même sorte), d'autres nombres, aide comprise ; sans autre version : « Pas d'autre version… on continue ».
  Avant : un problème de niveau 4 au hasard (court pour un faible). Ni pépites ni bonus en « Refaire » (inchangé).
- **Styles** `.aid-plan` (encadré ambre, plan en une phrase) et `details.aid` (« 💡 Coup de pouce » repliable, ≥ 44 px),
  lisibles à 360 px et en sombre.
- Univers : aucun mot nouveau hormis « Creuser encore » (validé) et « Encore un ? » ; ni boutique, ni coffre, ni monnaie.
  Animations existantes réutilisées (pépite qui s'envole dans `renderProblem`, `ypCount` au bilan, étincelles des grands
  moments), rien de dupliqué.

## Tests

`tests/probleme_semaine.html`, section 8 : mine avant / après, 4 lignes visibles + repli, libellés sans TeX, « semaine
du », ≥ 44 px ; un appui lance le problème ; fin = digNote, filon / historique / séance du jour / bonus de la semaine
inchangés ; bilan, « Encore un ? » lance le suivant ; plafond signalé ; retour à la mine ; « Refaire » = même problème
(4 cas) et bouton dans l'app ; profil France (3e) : libellés `nLabel`, aucun terme romand. Pages interface, seance,
fumee, ecrans, probleme_semaine vertes ; suite rapide : 49 pages vertes ; poids.py ordre en échec
seulement parce que docs/ n'est pas reconstruit (vert après un build local, docs/ remis).

## Captures

`tests/_shots/app/mine/voir_mine.html` (8 scénarios × 360×640 / 1440×900 × clair / sombre), régénérer :
`~/.venvs/cfpt/bin/python tests/_shots_mine.py` (sonde `tests/_probe_mine.html`, MathJax et polices locales de docs/vendor).

## À décider (enseignant)

1. Libellé de la ligne : début de l'énoncé (choix actuel) ou seulement le chapitre ?
2. « Encore un ? » au bilan : garder (un geste) ou seulement « Retour à la mine » ?
