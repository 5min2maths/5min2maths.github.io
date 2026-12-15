# /app commentaires de l'auteur du 15.12 — grands thèmes et libellés propres à la classe

Branche `agent/app3` (worktree `../5min2maths-wt/app3`), depuis master c41f23c7. Captures 360 × 640 avant / après :
`tests/_shots/app/commentaires_15-12/` (page de capture locale `tests/_app3_cap.html`, non suivie).

## 1. « Ma progression » rangée par grands thèmes

- Thèmes repliables (`details.pg-th`), chapitres repliables dedans (`details.pg-ch`, sans cadre, séparés par un trait).
  Seul le thème du chapitre en cours est ouvert (sinon celui du premier chapitre travaillé, règle d'avant) ; résumé du
  thème : barre, « N chapitres · x / y consolidés ». Thème d'un seul chapitre : le chapitre s'ouvre avec le thème (un geste).
- Thème d'un chapitre (`chTheme`, src/app.js) = domaine majoritaire des codes officiels de ses « Je sais… » (maquette
  jsSpec ; égalité : le premier code) :
  - **CO 9e–11e** : 5 domaines du PER par le préfixe du code (NO, GM, FA, ES, DO), dans cet ordre.
    « 3D : espace, grandeurs et mesures » : Espace en 9e (3 codes ES contre 1 GM), Grandeurs et mesures en 10e et 11e
    (majorité GM). Pythagore et Thalès : Grandeurs et mesures (codes GM).
  - **Collège** : thèmes du référentiel, « Algèbre » et « Fonctions » réunis en **« Algèbre et fonctions »** (« Degrés 0
    et 1 » est à égalité AL / FO, « Degré 2 » majoritairement FO : séparés, c'était bancal). 1re : chapitres sans code
    (Nombres, Ensembles, Argumenter) → **« Nombres et raisonnement »** (mot nouveau, à valider). 2e : Géométrie (équations
    cartésiennes, trigonométrie, géométrie vectorielle) et Algèbre et fonctions.
  - **France** : domaines du programme (REF_FR) ; les automatismes ne votent pas, sauf chapitre « Automatismes… »
    (thème « Automatismes ») ; 2nde « Triangles : Pythagore, Thalès » (codes AU seulement) → Géométrie (thème des notions).
    4e : « Théorème de Pythagore » tombe dans Nombres et calculs (5 codes NC racines / carrés contre 2 EG) : fidèle aux
    codes, discutable.
  - **Pas de regroupement** (liste gardée) : MP (un thème = un semestre = un chapitre) et toute classe de moins de 8
    chapitres (Collège 3e–4e : 5 à 7 chapitres, presque un domaine par chapitre).
- Titres de chapitre sans numéro (`chNu`, défini à l'identique de la modification non commitée du worktree `correctifs`,
  même endroit, pour limiter les conflits).

## 2. « Ça ressemble à quoi en classe »

Mêmes thèmes, mêmes chapitres (cartes avec exemple) dans chaque thème. Thème replié : sa ligne liste ses chapitres en
petit (on reconnaît son chapitre sans ouvrir). Seul le thème du chapitre actuel est ouvert ; sans chapitre en cours,
tout est replié (5 lignes à 360 px au lieu de ≈ 12 cartes avec exercice). Texte : « Ouvre le grand thème, puis touche ton
chapitre en classe ». Chapitres des années précédentes : repliés à part, comme avant.

## 3. Libellé général d'une notion à la place du libellé de la classe

- Cause du cas signalé (« Se repérer dans le plan » sur une question de fonctions de 11e, étiquette et bilan) : la version
  **publiée est celle du 11.12** ; `nLabel` lit le libellé propre à la classe (TXT_CO) depuis le 12.12 seulement. En
  source, étiquette et bilan affichent déjà « Points et courbes d'une fonction » (vérifié).
- Règle unique `nLabelP(profil, id)` (src/engine.js) : TXT_CO, puis labelG / labelFR (France), puis libellé général ;
  utilisée par Engine.catalog, nLabel, et désormais aussi : Problèmes à creuser (digMore), Ma semaine (repli sans COMPS),
  page parents (Parents.label), compsOf (repli), démonstration de l'accueil et des présentations (étiquette « Essaie · … »).
- Contrôle automatique : `tests/chapitre_classe.html#section=libelles` — pour chaque classe et chaque notion à libellé
  propre (5 : classes 10, 11, 12), nLabel, catalogue, parents, étiquette de la question, bilan de séance et Problèmes à
  creuser ne montrent jamais le libellé général.

## Tests

- Nouvelles sections `themes` (9e, 10e, 11e, 1re Collège, 4e et 2nde FR ; MP 1re et Collège 3e en liste) et `libelles`
  dans tests/chapitre_classe.html.
- Adaptés (15.12, commentés) : chapitre_classe#progression (chapitre visible = ouvert dans un thème ouvert, titre sans
  numéro), entete_360 (thèmes dépliés), comps_cycle (chapitres dans les thèmes), defis9 et badges-screen (cartes par
  data-i : l'ordre du DOM suit les thèmes).

## À décider (enseignant)

1. « Nombres et raisonnement » (1re Collège, chapitres sans code) et « Algèbre et fonctions » (Collège) : noms à valider.
2. 3D en 9e sous Espace, en 10e–11e sous Grandeurs et mesures (majorité des codes) : garder, ou forcer un seul thème ?
3. France 4e : Pythagore sous Nombres et calculs (codes) : forcer Espace et géométrie ?
4. Fusion : conflits probables avec les modifications non commitées du worktree `correctifs` (mêmes lignes : titre des
   chapitres de Ma progression et des cartes « en classe ») ; garder la version de cette branche (elle contient chNu).
