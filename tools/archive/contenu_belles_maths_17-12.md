# Belles maths partout (/contenu, 17.12 soir et nuit, branche agent/contenu-maths)

Demande de l'enseignant (17.12) : « dans les leçons les maths sont parfois écrites en texte, par exemple 1/x écrit
tel quel ; on n'arrive pas à écrire tout en belles maths partout ? » Ordre suivi : 9e, 10e, 11e, puis 1re C, puis 2e C,
puis ce qui était partagé avec la France.

## Contrôle automatique

- Détecteur `tests/belles_maths.js` (BelleMaths). Il lit tous les textes visibles par l'élève, avec des tirages réels aux
  niveaux 1–4 et les graines 1–3 :
  - énoncés, corrigés, pas à pas, pièges, indices ;
  - leçons, Retiens, défis de leçon, « Devine » ;
  - rappels de chapitre.
- Il retire ce qui est déjà en `\( \)` et compte ce qui reste en maths brutes, par type :
  - fraction `a/b`, puissance `^`, exposant `²`, racine `√` ;
  - `f(x) =`, `f'(x)`, `x ↦` ;
  - opération `· × ÷` entre lettres ;
  - calcul en clair (`x + 3`, `x = 2`, `n > 4`).
- Liste blanche : unités (m², cm³, km/h, L/min), dimensions, lettres d'unité après un nombre, « a », « à », « y ».
- Section `tests/enonces.html#section=maths_texte` (page de thème existante, environ 50 s) :
  - elle donne le compte par classe : 9e, 10e, 11e, 1re C, 2e C, FR 6e → Tle ;
  - elle met **ÉCHEC** dès qu'un cas apparaît dans une classe nettoyée (`NETTES` = 9e, 10e, 11e, 1re C, 2e C) hors des exceptions justifiées une à une (`EXC_BM`) ;
  - pour les autres classes, elle affiche seulement le compte ;
  - elle signale aussi une exception qui n'est plus relevée (« la retirer »).
  Elle tourne dans la suite complète, avec la page enonces.

## Comptes avant / après

Même détecteur, mêmes graines. « Avant » = base 8c1555da. Unité : cas (forme × champ × type).

| Classe | Avant | Après | Reste |
|---|---:|---:|---|
| 9e | 39 | **0** | — |
| 10e | 175 | **1** | exception : touche « 10^3 » |
| 11e | 380 | **3** | exceptions : « 10^3 », « (A)^(1/3) » ×2 |
| 1re C | 784 | **3** | exceptions : consignes « x > 2 », « x > 4 », « 10^3 » |
| 2e C | 981 | **7** | exceptions : consignes « x > 4 », « x = 2 », « 10^3 » |
| FR 6e | 17 | 9 | non nettoyée (France) |
| FR 5e | 87 | 32 | idem |
| FR 4e | 170 | 41 | idem |
| FR 3e | 308 | 76 | idem |
| FR 2nde | 389 | 113 | idem |
| FR 1re | 768 | 385 | idem |
| FR Tle | 1'228 | 807 | idem |

- La France baisse sans y avoir travaillé directement. Les générateurs suisses partagés (ch1c_*, riche_*, defis, engine) y sont aussi servis.
- Le dernier lot (b2e4666b) a corrigé les pièges partagés vus en France.
- Les fichiers `fr_*.js` n'ont pas été touchés.

## Exemples avant → après (rendu MathJax)

1. Défi 1re C (conjugué) : « Donc 1/x = p − √q : multiplie le numérateur et le dénominateur de 1/x par le conjugué. Élève x + 1/x au carré : (x + 1/x)² = x² + 2 + 1/x² » (p, q tirés) → \(\frac{1}{x} = p - \sqrt{q}\), \(\left(x + \frac{1}{x}\right)^2 = x^2 + 2 + \frac{1}{x^2}\).
2. Indice 2e C (travail en commun) : « 1/x + 1/(x + 4) = 1/T, avec T en heures (24/5) » → \(\frac{1}{x} + \frac{1}{x + 4} = \frac{1}{T}\), \(T = \frac{24}{5}\).
3. Leçon active 2e C, « Devine » : « 9^(1/2) · 9^(1/2) = 9^(1/2 + 1/2) = 9¹ = 9 » → \(9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}} = 9^{\frac{1}{2} + \frac{1}{2}} = 9^1 = 9\).
4. Indice exposants fractionnaires : « la racine n-ième de x^p vaut x^(p/n) » → \(\sqrt[n]{x^p} = x^{p/n}\).
5. Leçon cercle : « (x + 3)² + (y − 2)² = 16 a pour centre et pour rayon… » → \((x + 3)^2 + (y - 2)^2 = 16\).
6. Rappel trigonométrie : « Sinus : a/sin α = b/sin β = c/sin γ ; Cosinus : c² = a² + b² − 2ab cos γ » → \(\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma}\), \(c^2 = a^2 + b^2 - 2ab\cos\gamma\).
7. Indice exposant négatif : « a⁻ⁿ = 1 ÷ aⁿ » → \(a^{-n} = \frac{1}{a^n}\).
8. Leçon 9e : « Pour faire disparaître les fractions de x/2 + x/3 = 5… » → \(\frac{x}{2} + \frac{x}{3} = 5\).
9. Défaut corrigé au passage : « Pose X = cos x : 2X² + 1X − 3 = 0 » → \(2X^2 + X - 3 = 0\). Même chose pour « x² + 1x + k = 0 » dans eq2disc.
10. Défaut corrigé au passage : « On ne peut pas multiplier par x − -3 » → « par \(x + 3\) ».

## Sécurité de la passe

- Testeur avant/après :
  - 108'574 questions (18 classes, graines 1–10, niveaux 1–4, plus les leçons) ;
  - 40'592 textes reformés ;
  - **aucune réponse attendue (spec), aucune valeur de piège, aucune étape changée** ;
  - 340 « texte changé » relus : écarts de normalisation (\gamma, \circ, \vec), « 1x » → « x », les retours à la ligne colonBreak (« : » après une formule), et deux reformulations voulues (« 2e − 1re » → « 2e équation moins la 1re », « (écart horizontal)² = 4 » → « le carré de l'écart horizontal, 4 ») ;
  - 6 « signes changés » : tous des « x − -3 » → « x + 3 ».
- Compilation MathJax (page de test) : 2'806 formules nouvelles, 0 erreur.
- Jamais transformés :
  - les chaînes qui servent de réponse attendue ou de clé de comparaison ;
  - aria / title ;
  - le texte SVG et le texte des boutons.
  - Les `choices` des leçons actives ne sont qu'affichées, avec l'index `good` : elles ont été converties.
- Défauts déjà présents, corrigés au passage :
  - TeX brut affiché dans deux pièges de riche_1c (construire-frac, rampe-norme) ;
  - « 1X », « x − -2 » ;
  - « D is not defined » évité dans defis_sec2 (factor N4).

## Ce qui reste, et pourquoi

- **Consignes de saisie** (10 exceptions, `EXC_BM`). « Réponds par exemple « x > 4 » », « tape 10^3 », « (A)^(1/3) » montrent ce qu'il faut TAPER au clavier : l'écriture simple est voulue.
- **Messages des manipulations** (closures `miss` / `wins` / `show` des act_*.js). Ils sont écrits par `textContent` / `plain()` et ne sont pas mis en forme par MathJax. Les convertir demanderait de changer le moteur des manipulations (chantier /app). Ils ne sont pas lus par le détecteur.
- **Lettres isolées dans le texte courant** (« le coefficient a », « résous en x »). Elles sont souvent mises en `\( \)` dans les textes touchés, mais pas cherchées partout : le détecteur ne les compte pas (trop de faux positifs).
- **France** (`fr_*.js`) : non nettoyée, compte seulement.
  - FR 6e–3e : 158 cas, dont fr_act 64 textes.
  - FR 2nde–Tle : 1'305 cas.
  - Prochaine passe possible : `fr_act`, `fr_college`, `fr_trous`, `fr_3e`.
- **3e–4e Collège et MP** : pas de section dédiée. Les fichiers partagés avec la 1re–2e C sont nettoyés ; ch3c_*, ch4c_*, act_col34*, act_mp34 restent.

## Références, poids, suite

- Références `tests/suisse_ref.js` et `tools/france_ref.py` :
  - `--voir` lancé d'abord : seuls les textes changent ; régénération finale : 991 / 1'632 notions-profils suisses (39'168 tirages), 267 / 780 françaises (18'720 tirages) ;
  - régénérées pour ce changement voulu, dans le commit final ;
  - les réponses sont identiques (testeur ci-dessus).
- Poids (tools/poids.py, gzip) :
  - 9e : 1'136 Ko au premier écran (plafond 1'138, il reste 2 Ko) ;
  - 10e : 1'337 Ko (plafond 1'348) ;
  - 11e « tous chapitres » : 1'482 Ko (plafond 1'496).
- Suite complète (`tools/run_tests.sh`, 18.12) : **130 pages, aucun échec** ; enonces.html 264 s (sous la limite de 400 s).
- Le premier passage de la suite a révélé 8 échecs, tous liés à la mise en formule :
  - **Trois vrais défauts, corrigés.** Ils étaient déjà là, mais invisibles pour les contrôles tant que les maths étaient en texte brut : des indices ou pièges qui donnaient la réponse (« l'entier suivant est n + 1 », « 2n et 2n + 2 », « Un carré a deux racines : 7 et −7 »). Ils nomment maintenant la méthode.
  - **Filtre France 4e–3e.** « zéros → antécédents de 0 » ne reconnaissait pas « les zéros (\\(f(x) = 0\\)) » : il a été étendu.
  - **Contrôles textuels adaptés à la notation `\\( \\)`, sans rien relâcher :**
    - lot_26_11 : l'exposant `^2` est ignoré, comme `²` l'était ;
    - lecture_11_3d : « × k^2 », « V \\times 3 » ;
    - lecture_11_5 : choix « \\(5x + 8\\) » ;
    - questions pyth11 : « 6 \\cdot 8 = 48 ».
  - **Un faux positif connu, ajouté avec sa raison** (pas_a_pas_maches, litinterp compte-justes-prix). Les valeurs de test fixes \\(c = 3\\), \\(s = 2\\) coïncident avec le nombre d'expressions justes. Point à valider par l'enseignant.
