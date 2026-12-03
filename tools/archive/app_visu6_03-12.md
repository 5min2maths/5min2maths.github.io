# /app — six visualisations animées (03.12 soir, branche agent/app)

Principe de l'enseignant : « visualiser pour comprendre ». Même socle que les quatre premières (src/visu.js, VISU._h :
▶ / pause + curseur, mouvement réduit = curseur seul, SVG maison, 360 px, valeurs différentes des défis).

| # | Visualisation | Lien | Leçons actives | Paquet | Commit |
|---|---|---|---|---|---|
| 1 | agrand : triangle agrandi depuis A (Thalès), pavé 2 × 1 × 1 ; rapports = k, aire × k², volume × k³ ; k entier : k³ petits pavés | #v-agrand | thales, simil, agrand | cos (9e–11e) | 45d0bf3 |
| 2 | pyrcube : trois pyramides égales (sommet commun) s'assemblent en cube d'arête 6 ; 216 ÷ 3 = 72 = ⅓ × 36 × 6 | #v-pyrcube | volcone | cos | ac3b666 |
| 3 | pente : M glisse sur y = 1,5x − 1 ou y = −0,75x + 2 ; marche +1 / +a, escaliers laissés à chaque abscisse entière | #v-pente | affine, pente | cos | c75eecb |
| 4 | deriv : f(x) = 0,5x², a = 1,5 ou −1 ; sécante (AB), h de 2 à 0,002 (2 chiffres significatifs), pente a + h ÷ 2 → tangente de pente a | #v-deriv | nbderive, tangente | 14 (3e–4e Collège, MP, France) | 65c9978 |
| 5 | disque : r = 3, 8 / 16 / 32 parts rangées tête-bêche (moitié haute / basse) ; bande de n/2 cordes → 3π, hauteur → 3 ; πr × r = πr² | #v-disque | disque | cos | 6c76a51 |
| 6 | balance : 3x + 2 = x + 10 → − x → − 2 → ÷ 2 → x = 4, toujours en équilibre ; case « Et si on ne le fait qu'à gauche ? » : elle penche | #v-balance | eq1, eqverif | cos | 1365356 |

## Tests
- `tests/visu.html` (vert) : agrand (3 rapports = k, aire du triangle dessiné = 6k², volume 2k³, 5 valeurs de k, décompte k³),
  pyrcube (sommets dans le cube, ⅓ B h = 72, 3000 points tirés : chacun dans exactement une pyramide), pente (marche lue sur le
  dessin = 1 / a, 2 droites × 5 positions, Δy affiché), deriv (pente de la sécante dessinée et affichée = a + h/2, h affiché
  exact et décroissant, tangente de pente a), disque (somme des parts = 9π, parts alternées sans trou ni chevauchement, longueur
  croissante → 3π à 0,02 près), balance (4 étapes : contenu des plateaux, mêmes poids, équation affichée, équilibre à mi-étape,
  penche d'un seul côté) ; 16 leçons actives et 10 liens directs à 360 px.
- `tests/poids.html` : plafonds 9e 1094 → 1100, 10e 1307 → 1314, 11e 1408 → 1415 (morceau « cos » : ≈ 6 Ko gzip pour 5
  visualisations), 3e Collège 1716 → 1717 et Tle FR 1989 → 1990 (dérivée, morceau 14) ; autres classes inchangées.
  « nouveau » 701 > 700 : DÉJÀ ROUGE sur master 5252109 (sans mes changements), non touché.
- `tools/test_nom.py` ok.
- Planche : `~/Projets/5min2maths-presentation/controle/visu_6/index.html` (26 captures 360 px) ; copies dans `tests/_shots/app/visu6/`.

## À décider (enseignant)
- airepyr (aire latérale) et vol (prismes, cylindres) : pas de visualisation pyramide (hors sujet) ; seulement volcone.
- repere (coordonnées) : pas de pente ; litelab (traduire en expression) : pas de balance. tauxvar (3e) : pas de dérivée.
- Dérivée : au catalogue, elle est en 3e Collège (nbderive, tangente, M3C03), pas en 1re–2e : mise dans le morceau 14.
- Poids : +6 à +7 Ko au premier chargement de 9e–11e. Si c'est trop, charger les visualisations à l'ouverture de la leçon
  (paquet à la demande, comme « x ») : décision /entretien.
- Balance : la case « d'un seul côté » affiche les poids avec x = 4 (la solution de la visualisation, pas d'un défi).
