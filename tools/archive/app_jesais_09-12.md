# « Je sais… » validés dans l'app (/app, 09.12 après-midi, branche agent/app depuis master 162d219) — rapport

Mission : faire passer dans l'app les « Je sais… » validés par l'enseignant le 09.12 (maquettes des 16 classes, + 3e/4e
Collège MA1 et MA2 séparés = 17 clés), à la place des lignes de « Ma progression » et de la grille du Jour J.
Planche avant / après (360 px ; 11e, 1re Collège, 9e, 3e FR, MP 1re ; Ma progression haut, chapitre en cours, bas de
l'écran, Jour J) : `~/Projets/5min2maths-presentation/controle/jesais_app_09-12/index.html` (copiée dans Dropbox).
Captures : `tests/_shots/app/jesais/{avant,apres}/` ; harnais `tests/_cap_jesais.html` (#cap=prog|prog2|rev|jj-co11|col1|co9|fr3|mp1).

## Données
- `tools/jesais.py` relit À CHAQUE LANCEMENT les maquettes hors dépôt (`…/controle/je_sais_09-12/_outils/spec_*.py`) et écrit
  `src/jesais.js` (commité) : `JESAIS[clé] = [[chapitre, [[id, texte, codes, état(, 1)], …], 1 si révision], …]`.
  Clé = jsKey(profil) : 9, 10, 11, 1C, 2C, 3C1/3C2, 4C1/4C2 (MA1/MA2), MP1, FR6 … FR12. id = 5 caractères (empreinte classe + texte,
  stable tant que le texte ne change pas). État : « » questions, « b » bientôt, « c » en classe (règle de je_sais_gen.py :
  formes des codes + des @notion, toutes classes ; 0 forme → en classe si marqué 'classe', sinon bientôt). 5e champ 1 = au-delà
  du programme (que des @notion, hors @? ; `CODE*` et `@notion*` = officiels, étoile retirée, jamais « au-delà »). Pas affiché
  à l'élève pour l'instant (pas de liseré doré dans l'app).
  `python3 tools/jesais.py --verif` : dit si src/jesais.js est à jour des maquettes.
- Poids : ≈ 115 Ko bruts en tout, UN morceau `// @paquet` PAR CLASSE (9s, 10s, 11o, 12o, 13o, 14o, 15o, mp, fr6 … fr12) :
  2 à 3 Ko gzip par classe chargée. Un premier découpage par système (cos / 12s / frx) dépassait de 1 Ko le plafond « tous
  chapitres vus » en 12, 13, 14, 15 et 12mp (tests/poids.html) : découpé par classe au lieu de relever le plafond. Aucun plafond relevé ;
  tools/poids.py ordre vert.

## Règles (à valider)
- **Couples d'une ligne** : ceux de chacun de ses codes officiels (Referentiel.plan, code par code, formes retenues comprises)
  et de ses @notion (tous niveaux). Code par code : une notion d'une autre année rattachée à un seul code n'est plus écartée par
  les notions de l'année des autres codes de la ligne.
- **État d'un « Je sais… »** (4 états, règle d'avant gardée) : consolidé si TOUTES ses notions sont consolidées ; automatisme
  acquis si toutes au moins en automatisme ; en cours dès qu'une est commencée ; sinon à découvrir. Note (CH) / niveau (FR) :
  les 8 dernières réponses de toutes ses questions (Referentiel.note sur la ligne entière).
- **Lignes grises** : « bientôt » (aucune question) et « en classe » : texte gris, étiquette, pas de « Me tester », hors décompte.
  Une ligne « questions » dans la maquette mais sans aucun couple dans l'app devient « bientôt » (liste ci-dessous).
- **Révision** : en bas de l'écran, repliée : « Révision : ce que tu as appris avant (N « Je sais… ») — Pas compté dans ton
  année », avec états et « Me tester », sans « Préparer mon évaluation ». Remplace « Chapitres des années précédentes » et
  « Autres compétences du programme » (chaque code est dans un « Je sais… ») pour les classes qui ont une maquette.
- **Jour J** d'un chapitre entier : toutes les lignes testables du chapitre (tous leurs couples), ordre de la maquette ; les
  notions de prérequis du chapitre de l'app sans ligne de l'année ne sont plus testées (ex. « Priorités » de 9e dans
  « 1. Nombres et opérations » de 11e) ; jamais de ligne de révision. Sélection partielle (notions cochées à la main) : lignes de
  l'année qui touchent ces notions, puis révision, puis lignes propres des notions (comme avant). JJ_V 2 → 3 (grilles rebâties).
- Classes sans maquette (MP 2e–4e) : rien ne change.

## Question n° 5 (droites, 1re Collège) — 1.FO.06c testé au Jour J, notion PAS déplacée (à décider)
- Fait : les couples d'une ligne sont résolus code par code ; 1.FO.06c (« trouver l'équation d'une droite, repérer des
  parallèles ») porte les questions de `droites` et sort au Jour J de « 5. Degrés 0 et 1 » (test : chapitre_classe#section=progression).
- Déplacement de `droites` en 1re (curriculum CH: [12] + ORDRE_THEME.MATU_ALT M1C05 + ORDRE.MATU 31.5 + SESA_ALSO) ESSAYÉ puis
  RETIRÉ (pas sûr, demandé par l'enseignant mais 4 effets en chaîne) :
  1. tools/poids.py ordre rouge en 1re : la leçon active (act_mp2.js, paquet 13n) et les registres HINTS / HINTS_EXTRA / formes de
     2e de droites (riche_2c.js, chapitre 1, paquet 13o = 2e seule) ne sont pas chargés en 1re ; 13n ajouté (ACTIVE réglé) mais
     13o = toute la banque riche de 2e (≈ 335 Ko bruts) : hors plafond ; il faut découper le chapitre 1 de riche_2c (/entretien poids) ;
  2. 2e Collège : droites devient « vu » (prérequis de 1re) au lieu de « à venir » ; l'élève moyen simulé de 2e (plusdefi.html,
     graine 3) passe « en grande difficulté » ;
  3. empreintes des catalogues suisses 12–15 (france.html) et référence suisse (suisse_ref.py) à régénérer ;
  4. niveau des formes de 2e servies en 1re (formes VARX de 2e « prête pour le test ») à auditer (/contenu niveau).
  → à confier à /contenu + /entretien en un lot (placement + découpage de riche_2c + empreintes), si l'enseignant le maintient.

## Ce que la maquette dit et que l'app ne peut pas (encore) servir — à signaler à /contenu
- Lignes « questions » dans la maquette mais sans aucun couple dans l'app → « bientôt » à l'exécution : 2e Collège « tracer une
  fonction et sa réciproque » (2.FO.03b) ; 5e FR « réfuter … contre-exemple » (5e.NC.66) ; 9e « ensembles de nombres » ;
  10e : 6 lignes (dont 10FA1.01, 10FA1.05, 10FA1.06, 10FA4.05).
- 6e FR : 19 lignes grises (les 12 nouveaux codes 6e de master c16d97e n'ont encore aucune forme) ; Tle.SP.08 idem.
- Verbes vagues : 6 lignes de 3e / 4e Collège (maquettes communes `_c3.py` / `_c4.py`, absentes de la liste des maquettes
  réécrites) commencent encore par connaître / savoir. Le test (chapitre_classe#section=jesais) les interdit partout, avec une
  liste d'attente de ces 6 textes exacts : à vider dès leur réécriture (une nouvelle ligne vague fait échouer le test).

## Décisions à soumettre (groupées)
1. Règle d'état d'une ligne (toutes ses notions) et note sur la ligne entière (ci-dessus).
2. Automatismes de l'année que la maquette range en Révision (5e : 33 codes ; 2nde : 9 codes AU) : hors du décompte « prêt »
   de l'année et hors Jour J. Garder ou remonter dans l'année ?
3. 3e Collège « 1. Prérequis » : chapitre de l'année (compté, au Jour J) comme dans la maquette. Garder ?
4. Liseré doré « au-delà du programme » : donnée présente (5e champ), pas affichée. L'afficher ?
5. `droites` en 1re Collège : voir Q5 (1.FO.06c testé au Jour J sans déplacer la notion) ; déplacement = lot /contenu + /entretien.

## Conflits avec master
Aucun : master c16d97e (13 codes France) fusionné en avance rapide sur agent/app ; seuls tests/ref_fr.js (décomptes 6e 106,
Tle 53, REF_FR 578) et le générateur (codes nouveaux acceptés s'ils sont dans src/ref_*.js) ont dû suivre.

## Tests et état final (09.12, 15 h 40)
- Suite complète verte (123 pages, aucun échec) sur les données finales (régénérées juste avant le commit, identiques).
- Nouveaux : chapitre_classe#section=progression (réécrite : 9e, 11e, 1re Collège, MP 1re, 3e FR, 2nde FR ; 1.FO.06c au Jour J)
  et #section=jesais (17 maquettes : ordre, ids uniques, codes connus, pas de verbe vague). ref_co / ref_fr / ref_matu / ref_mp
  adaptés (changements datés). 360 px, zones ≥ 44 px, contrastes : entete_360 / ecrans verts.
- Non publié ; docs/ non commité.

## Reste à faire
- Réécriture des 6 lignes vagues de _c3/_c4 (puis vider ATTENTE dans tests/chapitre_classe.html).
- Formes pour les 12 codes 6e + Tle.SP.08 et pour les lignes passées « bientôt » (/contenu).
- `droites` en 1re si maintenu (lot /contenu + /entretien, voir Q5).
- MP 2e–4e : pas de maquette, rien de changé.
- Relancer `python3 tools/jesais.py` à chaque changement de maquette (`--verif` pour contrôler).
