# /app — six visualisations ★★ du Collège 3e–4e (04.12, branche agent/app, non publié)

Mission : tools/visualisations.md n° 16 à 21, dans l'ordre, une visualisation par commit (finie, testée, commitée avant la
suivante). Code des animations dans le paquet « v » (chargé à la demande), nouveau bloc en fin de src/visu.js ; leçons dans
la table `// @paquet 14` (chargée en 3e–4e Collège, MP 3e–4e et France), juste sous la table existante (débit, rotation,
dérivée).

| Commit | Lien(s) | Leçons | Contenu |
|---|---|---|---|
| 8a44ab6 | #v-limite, #v-limiteinf | limites ; limitinf (départ « Vers l'infini ») | zoom de 0 à 3 décades. **Trou** : f(x) = (x² − x − 2) ÷ (x − 2), cercle vide en (2 ; 3), f(2 ± h) = 3 ± h pour h = 1, 0,1, 0,01, 0,001. **Asymptote** : g(x) = (2x − 1) ÷ (x − 1), g(1 ± h) = 2 ± 1/h (12, 102, 1'002 ; −8, −98, −998) ; au zoom × 1'000 la courbe a quitté la fenêtre (« ↑ la courbe est plus haut »). **Vers l'infini** : dézoom, g(1 ± 10ⁿ) = 2 ± 10⁻ⁿ, asymptotes en pointillé. Conclusion ④ (et le « pourquoi » : factorisation, g = 2 + 1 ÷ (x − 1)) à partir du zoom × 100 seulement |
| d7a0129 | #v-galton, #v-cloche | binomiale ; normale (départ sur la cloche) | **Planche** : 8 rangées (36 clous), gauche / droite avec 1/2, 0 à 400 billes (série à graine fixe), chemin de la dernière bille (D G D …) et sa case, barres = billes comptées, traits = N × C(8 ; k) ÷ 256, C(8 ; k) sous les cases ; ③ B(8 ; 1/2) ; ④ à partir de 100 billes. **Cloche** : B(n ; 1/2), n de 1 à 40, dessinée à l'échelle d'un écart-type (barres de largeur 1/σ, hauteur σ · P), courbe de la loi normale de même μ et σ ; μ et σ marqués ; ④ à partir de n = 20 |
| bceab3b | #v-riemann | integrale (deux visualisations : « Débit » puis « Rectangles ») | y = x² ÷ 4 sur [0 ; 6], aire exacte 6³ ÷ 12 = 18 ; 4, 8, 16 rectangles, hauteur au bord gauche (sous la courbe) ou droit (au-dessus) ; sommes 11,81 / 14,77 / 16,35 et 25,31 / 21,52 / 19,72 ; écart affiché, « divisé par 2 environ » à 16 |
| f867463 | #v-foisi | cplxalg, cplxtrig, cplxeq | 1 (or) et z = 3 + i (bleu) multipliés par i de 0 à 4 fois (curseur continu, en degrés) : iz = −1 + 3i, −z = −3 − i, −iz = 1 − 3i ; cercle pointillé (même distance à O), angle droit z / iz ; ③ « 1 → i → −1 : voilà pourquoi i² = −1 » ; ⑤ i⁴ = 1 |
| be74e53 | #v-matrice | matrices, translin, appllin | M(t) = (1 − t) I + t A : quadrillage transformé (traits coupés au cadre), carré unité pointillé → parallélogramme, e₁ (bleu) et e₂ (or) → colonnes de A (colonnes colorées dans la matrice dessinée) ; **Étire** (2 1 ; 1 2) det 3, **Glisse** (1 2 ; 0 1) det 1, **Miroir** (1 2 ; 2 1) det −3 (figure retournée), **Écrase** (2 1 ; 2 1) det 0 (tout sur y = x, pas d'inverse) ; ④ aire = |det A| à la fin seulement |
| 886e9f4 | #v-bayes | condbayes, bayes | carré d'aire 1 : malades p (curseur 2 à 50 %, départ 10 %) / sains ; test positif chez 80 % des malades, 10 % des sains ; aires = produits (0,08 et 0,09) ; ③ les « − » s'effacent ; ④ P(M sachant +) = bleu ÷ (bleu + or) ≈ 47 %, barre des positifs, effectifs sur 1'000 (80 vrais, 90 faux positifs) ; conclusion « moins / plus d'une chance sur deux » (bascule entre 11 et 12 %) |
| (dernier) | — | — | test_paquets (élève de 4e Collège : leçon binomiale → Galton), liste, planche, rapport, ETAT |

## Règles de l'enseignant appliquées
- **Étapes explicites** : ①…④ (⑤ pour i) qui arrivent avec le curseur ; les conclusions n'apparaissent qu'au bout (limite :
  zoom × 100 ; Galton : 100 billes ; cloche : n = 20 ; matrice : 100 % ; Bayes : étape 300 ; i : 2 et 4 quarts de tour).
- **Jamais la réponse d'un défi** (contrôlé dans tests/visu.html) : limite ≠ (x² − 9) ÷ (x − 3), (x² + x − 6) ÷ (x − 2),
  (6x² + x − 1) ÷ (2x² + 5), (3x − 4) ÷ (4x + 7) ; Galton toujours p = 1/2 (défi B(5 ; 0,3)) ; cloche **sans aucun
  pourcentage 68 / 95 / 99,7** (défis et prédiction de normale) ; Riemann ≠ 2x, x − 2, x², x² − 2x (aire 18, pas 8) ;
  z = 3 + i (défis 2 + 3i, 1 − i, 3 + 4i, 1 + i, 5 + 5i…) ; matrices ≠ les 9 des défis de matrices / translin / appllin ;
  Bayes 80 % / 10 % (défis 99 % / 5 %, 90 % / 5 %, 1 %, seuil 5 %).
- **Pas de valeur qui se confond avec une constante** : rien près de π ou e ; limite 3 et 2, aire 18, z = 3 + i.
- **Pas d'affichage numérique inutile** : pas de module ni d'argument chiffrés pour i ; Galton sans effectifs par case (les
  barres et les C(8 ; k) suffisent) ; Riemann à 2 décimales ; Bayes en produits à 2 décimales et en %.
- **360 px** : toutes les leçons et tous les modes aux valeurs extrêmes (dans360) ; quadrillage de la matrice coupé à la main
  (Liang-Barsky) : un trait masqué par une découpe SVG garde sa largeur et faisait déborder la page (436 px).
- **Calculs vérifiés sur le dessin** (tests/visu.html, sections 2 quatervicies à 2 novovicies) : limite (chaque point des
  courbes sur f dans 7 fenêtres × 3 situations, trou placé, aucun trait à travers x = 1, valeurs du tableau, ④ au bon
  moment) ; Galton (cases = billes comptées, hauteur à l'échelle, traits attendus, chemin de la dernière bille rebond par
  rebond, 400 billes à moins de 4 points de B(8 ; 1/2)) ; cloche (hauteurs σ · P, positions (k − μ) ÷ σ, aire des barres
  = 1, courbe = φ, écart qui diminue de n = 4 à 40) ; Riemann (largeurs, hauteurs au bon bord, sous / au-dessus de la
  courbe, sans trou ni chevauchement, somme des aires = somme affichée, gauche < 18 < droite) ; i (point = z · (cos ; sin),
  distance à O, positions exactes, angle droit, textes au bon quart) ; matrice (sommets = M(t) · carré, aire dessinée =
  |det M(t)|, sens = signe du det, flèches = colonnes, traits du quadrillage sur les images des droites, dans le cadre) ;
  Bayes (morceaux qui pavent le carré, aires = produits, « − » effacés à l'étape ③, barre = bleu ÷ (bleu + or), effectifs).

## Contrôles
- `tests/visu.html` vert (16 ancres de leçons et 8 liens de plus à 360 px, choix « Rectangles » dans la leçon integrale).
- `tools/poids.py ordre` : 39 ok (docs/ reconstruit par build.py, non commité)
- `tools/test_paquets.py` : 25 ok (+ élève de 4e Collège : leçon binomiale → planche de Galton, paquet v à la demande)
- `tests/poids.html` : vert. Premier écran inchangé : 3e Collège 1'711, 4e 1'828, 9e 1'093, Tle FR 1'985 Ko gzip (seuls les titres du registre et la table « 14 » sont au premier écran ; le code est dans le paquet v)
- `tools/test_nom.py` ok à chaque commit.

Captures : `tests/_shots/app/visucol34/` (26) ; planche `~/Projets/5min2maths-presentation/controle/visu_col34/index.html`.

## À décider (enseignant)
- **Visualisation avant « Devine »** : pour cplxtrig (« multiplier par i, c'est… tourner d'un quart de tour ») et cplxalg
  (« i² = ? »), la visualisation, placée avant la prédiction, en donne la réponse si l'élève la regarde jusqu'au bout. Même
  chose, avec d'autres nombres, pour appllin (« Écrase » : tout sur une droite) et, en esprit, limites / limitinf / Bayes.
  Garder, retirer la visualisation de cplxalg / cplxtrig, ou la placer après « Devine » pour ces leçons ?
- **Aire = |det|** montrée avec d'autres matrices : c'est la méthode du défi de translin (aire de l'image du carré unité
  pour (2 1 ; 1 3), triangle d'aire 4 pour (1 3 ; 2 −1)), pas sa réponse.
- **Galton** : p = 1/2 seulement (une planche penchée, p ≠ 1/2, pourrait venir à part).
- **Cloche** : sans pourcentages ; une version « 68 % entre μ − σ et μ + σ » pourrait venir après la prédiction de normale.
- **Riemann** : bords gauche / droit seulement (pas de point milieu) ; aireint sans visualisation.
- **Bayes** : test fixe 80 % / 10 % (curseur sur la proportion de malades seulement).
