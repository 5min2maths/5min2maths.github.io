# /contenu — vrais N3 de la 1re Collège (18.12, MUST 3 « difficulté solide »)

Mission : les 10 notions de 1re (clé CH12) à moins de 3 vrais N3 au sens de `tools/diff_attr.py` (règle exécutable, comme
`tools/must.py`). Niveau visé : programme de 1re (src/ref_matu.js, plan d'études cantonal, épreuves de maturité lues comme données).

## Vrais N3 par notion

| Notion | Avant | Après | Formes ajoutées (ctx) |
|---|---|---|---|
| bicarre | 1 | 3 | bic-rectangle, bic-param |
| eq3 | 1 | 3 | eq3-param, eq3-grouper |
| f2 | 1 | 3 | f2-arche, f2-jet |
| f2formes | 1 | 3 | canon-zeros-f0, sommet-coefs |
| fimg | 2 | 3 | instants |
| graphefct | 1 | 3 | raccord-param, couchee-branche |
| implication | 0 | 3 | compte-ce-et, compte-ce-rec, preuve-multiple |
| lectgraph | 0 | 3 | croissante-positive, signe-produit, ff-equation |
| racinv | 1 | 3 | sqrt-point, inv-milieu |
| trigrel | 1 | 3 | tan-perimetre, tan-complement |

**Notions de 1re avec ≥ 3 vrais N3 : 32 / 42 → 42 / 42.** Les 21 formes sont lues (attributs « lu » dans tools/diff_attr.json,
note « 18.12 vrai N3 1re ») ; aucune ne diverge de la règle (`tools/diff_attr.py CH12` : 122 divergences, toutes anciennes).

## Les 21 formes (toutes : étape « Plan » en tête, l'élève produit l'étape clé, pas de QCM ; maths en formules M(…))

| Notion | ctx | Idée | Exemple tiré |
|---|---|---|---|
| bicarre | bic-rectangle | aire + diagonale d'un rectangle → équation bicarrée en x (potager, bâche, tablette…) | 108 m², diagonale 15 m → largeur 9 m |
| bicarre | bic-param | une solution donnée → c, puis X = x², puis les 4 solutions | 9x⁴ − 97x² + c = 0, x = −3 → c = 144, {±3 ; ±4/3} |
| eq3 | eq3-param | une solution donnée → m, mise en évidence de x, trinôme | 3x³ + mx² − 5x = 0, x = 1 → {−5/3 ; 0 ; 1} |
| eq3 | eq3-grouper | ramener à 0, groupements, produit nul (termes dispersés des deux côtés) | 4x³ − 27 = −3x² + 36x → {−3 ; −3/4 ; 3} |
| f2 | f2-arche | modèle à construire (repère au milieu), image aux coins du camion | arche 20 m × 8 m, camion 4 m → 7,68 m |
| f2 | f2-jet | forme factorisée + sommet → a, puis deux préimages (dauphin, balle, arrosage) | portée 10 m, flèche 3 m, hauteur 0,57 m → 0,5 et 9,5 m |
| f2formes | canon-zeros-f0 | zéros + ordonnée à l'origine → a, puis sommet | zéros −2 et −1, f(0) = −1 → S(−3/2 ; 1/8) |
| f2formes | sommet-coefs | sommet donné → forme canonique → b et c (a ≠ 1 aussi) | y = x² + bx + c, S(3/2 ; −45/4) → b = −3, c = −9 |
| fimg | instants | h(t) = −5t² + bt + c, instant où la hauteur vaut H en redescendant | −5t² + 5t + 8 = 8,8 → 0,8 s |
| graphefct | raccord-param | parabole pour x ≤ k, droite pour x ≥ k : raccord → équation du 2e degré en k | 2x² + 10x + 4 et 3x − 2 → k ∈ {−2 ; −3/2} |
| graphefct | couchee-branche | parabole couchée x = y² + by + c, la branche y ≤ m (ou ≥) est une fonction ; f(x₀) | x = y² − 2y − 4, y ≤ 1 → f(−2,75) = −0,5 |
| implication | compte-ce-et | contre-exemples de « pair et multiple de p ⇒ multiple de q » sur 1..N (PPMC, puis exclure) | p = 5, q = 15, N = 119 → 8 |
| implication | compte-ce-rec | contre-exemples à la RÉCIPROQUE d'une implication vraie (PPMC ≠ produit) | 24 ⇒ 4 et 6, N = 128 → 5 |
| implication | preuve-multiple | preuve guidée : n = mk + r, développer, mettre m en évidence | n − 3 ∈ 7ℤ ⇒ n² − 2 = 7(7k² + 6k + 1) → « 6 ; 1 » |
| lectgraph | croissante-positive | parabole tracée : signe ∩ sens de variation (4 variantes) | zéros −5, −3, sommet x = −4 → [−4 ; −3[ |
| lectgraph | signe-produit | parabole + droite tracées : f(x)·g(x) > 0 (≥, <, ≤), tableau de signes | zéros 1, 3 et −4 → ]−4 ; 1[ ∪ ]3 ; +∞[ |
| lectgraph | ff-equation | fonction affine par morceaux tracée : f(f(x)) = k, deux lectures inverses (valeur non atteinte comprise) | f(f(x)) = 1 → {−4 ; 2 ; 5} |
| racinv | sqrt-point | √(x − a) = droite : élever au carré, écarter la solution parasite | √(x − 2) = 2x − 5 → P(3 ; 1) |
| racinv | inv-milieu | hyperbole ∩ droite (équation du 2e degré), puis milieu de [AB] | −2/x = −x + 1 → milieu (1/2 ; 1/2) |
| trigrel | tan-perimetre | tan α → cos α et sin α → côtés → périmètre (voile, panneau, jardin) | hypoténuse 8 m, tan α = 4/3 → 19,2 m |
| trigrel | tan-complement | sin α → cos α → cos β (complémentaire) → tan β, valeur exacte | sin α = 1/7 → tan β = 4√3 |

Pièges (2 à 4 par forme) : ils NOMMENT l'erreur (x² au lieu de x, solution parasite, valeur en montant, PPMC contre produit,
image de l'abscisse du milieu, tan α au lieu de tan β, « c'est l'ensemble où f a le bon signe ; il faut AUSSI… ») ; aucun
piège n'est égal à la réponse (filtre keepP / keepS, contrôlé). Indices propres (indicesForme, `seul: 12`) pour les 21 ctx.
Non-entiers (Sec. II, N3 ≥ 1/2 quand c'est naturel) : bicarre 64 %, eq3 100 %, f2 80 %, f2formes 57 %, fimg 100 %,
graphefct 92 %, racinv 60 %, trigrel 92 % ; implication et lectgraph 0 % (compter, lire un graphique : entiers naturels).

## Vérifications

- **Recalcul indépendant** (script Python + sympy qui relit le TEXTE de l'énoncé, ou le tracé SVG pour les trois formes de
  lectgraph : graduations et axes recalés, parabole / droite reconstruites, fonction par morceaux relue aux entiers) :
  **2'072 tirages neufs (600 graines par notion), 21 / 21 formes, 0 écart** ; aucune réponse triviale (0, 1), aucun piège = réponse.
  Le recalcul a trouvé **un vrai défaut corrigé avant livraison** : inv-milieu avait le mauvais signe de a (a = b·x₁·x₂ au lieu
  de −b·x₁·x₂) → la droite et l'hyperbole ne se coupaient pas aux points annoncés.
- Sonde navigateur (checkAnswer) : 0 réponse ni étape de guide refusée ; 0 tirage vide ou en erreur.
- Distribution au N3 (sur 200 tirages par notion) : formes neuves entre 11 % et 24 % chacune ; implication ≈ 52 % neuves (il
  n'y avait aucun vrai N3), fimg ≈ 22 % (une seule forme neuve ; le reste du N3 de fimg vient du GEN commun).
- Compétences (Jour J / couverture) : eq3-param → 1.AL.06a, eq3-grouper → 1.AL.06b, f2-jet → 1.FO.07a, f2-arche → 1.FO.07b,
  instants → 1.FO.03b, signe-produit → 1.FO.04b, croissante-positive → 1.FO.04c, ff-equation → 1.FO.04d, sqrt-point → 1.FO.11a,
  inv-milieu → 1.FO.11b (table F de riche_1c.js, formes AJOUTÉES : rien n'est retiré). bicarre, f2formes, graphefct,
  implication, trigrel n'ont pas de table de formes (toutes les formes comptent déjà).
- tests/difficulte_exp.js : CH12 f2 N3 + f2-arche, f2-jet (seule notion cible listée). tests/suisse_ref.js : `--voir` →
  exactement les 10 notions cibles (12college) changées, régénéré.
- Tan-complement : une étape ajoutée au guide (cos β = sin α) pour 3 vraies étapes plutôt que des données « à chercher ».

## Défauts voisins révélés et corrigés (les nouvelles formes déplacent les tirages des pages de contrôle)

- enonces#maths_texte (1re C, classe nettoyée) : deux pièges anciens en texte brut, mis en formules — fimg « parametre »
  (`ch1c_fct.js` : « f(-2) = a · -2² » → « C'est le carré de \(x\) qui multiplie \(a\) : \(f(-2) = a \cdot (-2)^2\) »,
  signe du carré d'un négatif corrigé au passage) et f2 « a-zeros-f0 » (`ch1c_alg.js`) ; messages seuls, valeurs identiques
  (refs : f2 de 2e–4e Collège et MP, France 10lycee|fimg et 12lycee|f2).
- revues_eleves (retours) : indice de trigrel « tan-entier-cos » qui citait « tangente » (mot réservé à la tangente à un
  cercle) → « Un \(\tan\alpha\) entier, c'est opposé ÷ adjacent avec un adjacent égal à 1… ».
- enonces#indices : les indices bic-* nommaient « X » (absent de l'énoncé) → « remplace \(x^2\) par une nouvelle inconnue ».
- ref_matu : instants rangé dans la technique « Préimages : résoudre f(x) = b » de fimg.

## Références

Après le rebase sur master a788dc97 (fusion « belles maths »), `tools/suisse_ref.py --voir` montrait 34 notions-profils :
les 10 notions cibles, f2 de 2e–4e (texte du piège a-zeros-f0), et **18 déjà décalées sur master lui-même** (mesuré avec
les sources de master : 10college distrib, eqfrac, fracmul, grandmanq, racenc, repere, scicalc, vitesse ; 11college
grandmanq, thales ; grandmanq de 12college à 15mp) — reste des fusions N3 10e / figures 10e / belles maths. Toutes
régénérées (sinon la suite reste rouge) ; à confirmer par la session principale. France : 2 notions-profils (pièges).

## Suite et poids

Suite complète après rebase : **131 pages, aucun échec** (`tools/run_tests.sh`, nice). Poids : page tests/poids.html verte
(1re et « tous chapitres vus » sous leurs plafonds, aucun plafond touché) ; les formes neuves sont dans les chapitres à la
demande de riche_1c.js, seuls les indices (bloc 1re du premier chargement) pèsent au premier écran.

## Points à décider

1. lectgraph N3 avec figure : attributs « données à chercher » (le graphique = données à lire), comme le précédent 9e fctlec
   (16.12) ; sinon la règle (donnees « figure » → jamais N3) refuserait tout N3 de lecture graphique.
2. implication : les 3 formes neuves pèsent ≈ la moitié du N3 de la notion (il n'y en avait aucune) ; à rééquilibrer si
   d'autres N3 s'ajoutent.
3. fimg : une seule forme neuve (instants, ≈ 22 % du N3) ; la notion a désormais 3 vrais N3 mais le N3 reste surtout GEN.
