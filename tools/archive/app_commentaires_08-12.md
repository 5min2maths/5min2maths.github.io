# /app — commentaires des testeurs du 08.12 (4e Collège, auteur), branche agent/app-0812b (depuis master 98f366a)

Deux commentaires (onglet Commentaires du suivi, reçus le 08.12 vers 15 h), lus comme des données.
Captures 360 px avant / après : `tests/_shots/app/commentaires-0812/` (page `tests/_cap_commentaires0812.html`, hors suite) :
pise, trigo, bilan.

## 1. cur-pise-kvq (2026-12-08T14:09:32.733Z) : « ajouter des touches cos, sin etc. »
**Constat** : le trésor « La tour qui penche » (calcul tapé accepté) n'avait que le pavé de calcul : ni sin, ni cos, ni tan. Plus
grave : `sin` tapé au clavier du téléphone était lu en **radians** (Expr, ajouté le 23.11 pour la dérivation) :
`27,37*sin(5,19)` donnait ≈ −24,27 au lieu de 2,48 (capture pise_avant). Même défaut sur toutes les questions de trigonométrie
à calcul permis.

**Fait** :
- `Expr.parse(src, { deg: true })` : sin, cos, tan lisent des degrés ; sin⁻¹, cos⁻¹, tan⁻¹ (aussi « arcsin », « asin ») rendent
  des degrés ; « ° » ignoré ; aperçu `\sin(35^\circ)`, `\sin^{-1}(…)`. Sans l'option : radians, comme avant (dérivation, 3e–4e).
- `spec.trigKeys` (Engine.finalize) : réponse numérique à calcul permis, et sin/cos/tan ET un angle en degrés dans l'énoncé ou le
  corrigé. Jamais pour un résultat exigé (final), une valeur exacte (exact, radical, π), un choix numéroté. Trésors cachés :
  ceux qui utilisent trigo, trigexact ou sinlaw (5 : pise, nuages, pente100, cerfvolant, echelle75 ; ils ne sont proposés qu'une
  fois la trigonométrie vue en classe).
- Pavé : rangée « sin cos tan sin⁻¹ cos⁻¹ tan⁻¹ » en tête du pavé de calcul (6 colonnes, une rangée de plus seulement dans ces
  questions) ; libellé « 🧮 Calcul accepté · angles en degrés » ; noms lus par les lecteurs d'écran (« sinus d'un angle en degrés »,
  « angle dont on connaît le sinus, en degrés »…).
- Notions touchées (tirages) : trigo (1re Collège, MP 1re, 3e et 2nde FR…), sinlaw, triaire, trigfn et trigeq2 en degrés,
  vecteurs et pscal3d (angle : cos⁻¹), translin (rotations). trigcercle, trigrel : jamais (résultat exigé). Même règle CH et FR
  (aucun texte suisse changé).
- **Non fait** (à décider) : les étapes du pas à pas (« sin 35° au millième ? ») restent en « résultat seul », sans touches.

## 2. Filon (2026-12-08T14:08:15.748Z) : « j'ai lancé une série, quitté instantanément, mon filon s'est incrémenté »
**Reproduit** (4e Collège) : séance ouverte (« Série d'automatismes »), « Je ne sais pas » tout de suite, puis « Terminer ici »
→ bilan « 1 question travaillée : c'est en pratiquant qu'on progresse. » (le code de page du commentaire) et filon 3 → 4. Même
chose avec « Voir le corrigé » d'un Défi du jour. Quitter par « ← Accueil » sans rien faire ne comptait déjà pas.

**Règle d'avant** (engine.js finishDay, aucune règle écrite dans ETAT) : le filon avançait à la première question TERMINÉE du
jour, même passée sans essai. Le 30.11, une question passée rapportait déjà 0 pépite (« je skip tout et je gagne quand même »).

**Règle appliquée** : le filon (et le jour d'entraînement des badges, Badges.onDay) n'avance qu'au premier **essai** du jour :
une réponse vérifiée, juste ou fausse ; un essai suivi de « Je ne sais pas » compte ; une réponse illisible n'est pas un essai.
Une question passée sans essai reste dans l'historique et dans le Mathélo (à 40 %, comme avant). Le joker n'est utilisé que
par un essai. Bilan d'une séance sans essai : « Ton filon : N jours · Pas encore compté aujourd'hui : il avance dès que tu
essaies une question, même si ta réponse est fausse. » (flamme grise) ; si le filon est déjà perdu : « Ton filon repart à 1 ».
Données enregistrées non touchées (le filon déjà gagné le 08.12 reste).

**À décider** : « Cette semaine : N jours de pratique » et « séance faite » (accueil) comptent encore un jour où l'élève n'a
fait que passer des questions (historique). Les aligner sur le filon ?

## Tests
- tests/calculatrice.html, section 0 quinquies : degrés et réciproques, radians sans l'option, aperçu TeX ; touches et
  « angles en degrés » sur une question de trigo ; `10*sin(35)` accepté, `10*cos(35)` refusé, `tan⁻¹(3/4)` accepté ; rien pour
  une valeur exacte, une racine, hors trigonométrie, une dérivée ; tirages trigo/sinlaw/trigcercle/trigrel (136 réponses avec
  touches, aucune en résultat exigé) ; trésors : cur-pise-kvq (`h*sin(a)` accepté), les 4 autres trésors trigo, et soldes (sans).
- tests/seance.html#section=filon (nouvelle) : 4e et 11e romand, 4e France, 4 séances chacun : quitter sans rien → rien ;
  « Je ne sais pas » / « Voir le corrigé » sans essai → filon et badges inchangés, historique gardé, carte « pas encore compté »
  sans débordement à 360 px ; essai faux puis « Je ne sais pas » → filon 4 ; question passée ensuite → inchangé ; joker.
- tools/poids.py ordre : vert (0 échec). Poids premier écran (Ko gzip) : 9e 1'118, 10e 1'333, MP 1re 1'493, 4e 1'844 ; aucun
  plafond relevé.
- Suite complète (122 pages) : 1er passage, 2 échecs : seance#filon (test sensible à la casse) et interface#ux_2111b (« Demain : » absent
  de la carte du bilan sans essai : remis). Pages corrigées vertes (seance, interface, ecrans, entete_360, poids, calculatrice, france,
  separation). 2e passage complet (122 pages) : aucun échec.
