# /contenu — lecture critique du 10.12 (11e CO, ch. 5 Calcul littéral) — 10.12.2026

Source : `suivi/lectures/2026-12-10.md` (10 remarques, 2 graves), dossier `suivi/lectures/dossier_11_ch5.txt`.
Chaque remarque vérifiée dans le code avant correction ; dossier régénéré dans le worktree (`tests/_lecture.html#classe=11&chap=5`) pour contrôle.

## Graves (un commit chacune)
1. **q-reduire-3-3** (vrai) : « dénominateur commun le plus petit » = p · q (24 pour 4 et 6). Corrigé : ppmc (12), numérateurs
   amplifiés en conséquence, fraction finale sans « 1x ». Contrôle : `pas_a_pas.html` (ch11, 400 tirages, ppmc et corrigé).
2. **q-litequiv-2-2** (vrai) : « essaie x = 0 » ne départageait pas l'intrus x² − 2ax − a² (−a² des deux côtés). Corrigé :
   « pour x = 1, elle vaut … et les autres … » (sans deux-points, qui devenaient un retour à la ligne). Contrôle : `perco.html`
   (intrus non équivalent, autres équivalentes, valeurs de l'essai recalculées).

## Moyennes
3. demoalg 1-1 / 1-2 : pièges propres à chaque forme (le « + 1 » seulement pour les formes impaires ; 4km + 1 → « il manque 2k
   et 2m »). litequiv compte-carre et litinterp compte-justes : `q.compte = true` (mécanisme existant du moteur, expr.js) → plus
   de « pas le signe » sur un comptage. Pas de correctif général du moteur (pas nécessaire).
4. Pièges sans la réponse : idrem 1-1 et 1-3 (variantes.js), factor 3-1 (un seul message par valeur, filtre), demoalg 3-1,
   parenth 3-2, litequiv 3-2 (cst, cstp), litecr 3-1 / 3-3 (même défaut, non listé).
5. Indices par forme (HINT_VAR_X, choisi par ctx) : litelab (9 formes), litinterp (11), distrib (7), demoalg (6, ch1c_arg.js).
   Contrôle : `pas_a_pas.html` (10 formes, jamais l'indice général).
9. distrib N2 « double » : (px + a)(x + b), p = 2–4, au moins un signe − (≠ niveau 1). litinterp sens-age : expressions
   composées (2(n + k), 2n + k, n + m + 2k, m − 2n, 2(m − j)). litequiv intrus : équivalentes à développer (dont des termes en x
   qui s'annulent), intrus développé ou factorisé. valnum N3 « carre » : (a − 2b)² − ab, b < 0.
10. Pas à pas : litecr monômes (« Coefficient : 2³ = ? »), valnum fraction (étape −3x ajoutée), reduire N2 (étape des termes
   en x), litequiv trouve-k (« Réduis : … il reste ? »), demoalg (« c = 100 », « c = 8 », un nombre).
6–8. Leçons (resserrer, aucune visualisation créée) :
   - factor : Retiens + identités ; défis courts x² − 25 et (11e+) x² + 5x + 6 ; exemples 3x² − 12 = 3(x − 2)(x + 2).
   - Visualise « tuyaux » déplacé de valnum / reduire vers litequiv ; défi 1 de litequiv changé ((x + 2)² − (x² + 4) pour x = 3)
     pour que la visualisation n'affiche pas sa réponse.
   - valnum (11e+) : exemples et défis courts x = −2/3 et deux lettres ; reduire (11e+) : x/2 + x/3 = 5x/6 ; idrem : 51².
   - litelab (11e+) : défi court « aire x(x + 3) = x² + kx » ; demoalg (11e et 1re) : questions « 2n + (2n + 2) = 2(2n + c) » et
     « n(n + 10) + 25 = (n + c)² » au lieu de la vérification sur n = 12 (que le piège déclare sans valeur de preuve).
   Ajouts de 11e gardés par `g11()` (grade ≥ 11, comme prio11) : leçons de 9e / 10e / France collège inchangées.

## Tests
`tests/visu.html` : charge maintenant `src/trx.js` (litequiv vient du paquet 11FA2) ; branchement litequiv → tuyaux.
Pages : perco, pas_a_pas, visu, act_retiens, actives_11, actives, act_perco, revues_eleves, corrige_valeur, questions, guides,
guide + séparation / profils (voir ETAT). Suite complète : voir ETAT.

## À décider
- Règle « Retiens limité à ce que présentent les défis » (15.11) : respectée par des défis courts `plus` ; la leçon demoalg garde
  le format court (2 questions) : « trouver b » ((n − a)(n + a) + b = n²) n'est pas préparé dans la leçon (seulement l'indice).
- Visualise tuyaux retiré de valnum et reduire en 9e et 10e aussi (pas seulement en 11e).
- Indices des défis de litelab (N4) qui donnent les expressions (« Périmètre : 4x + 6 ; aire : x(x + 3) ») : non signalés, laissés.

## Faux signaux
Aucun : les 10 remarques étaient fondées.
